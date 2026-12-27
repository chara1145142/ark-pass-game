// HTML 提取器：parse5 解析（带源码位置）。内联 <script>/<style> 递归交给 JS/CSS 提取器。
import { parse } from 'parse5';
import { UnitSink, clip } from './common.mjs';
import { extractJs } from './js.mjs';
import { extractCss } from './css.mjs';

const SEMANTIC = new Set(['section', 'dialog', 'template', 'form', 'nav', 'header', 'footer', 'main', 'aside', 'article']);
const URL_ATTRS = new Set(['src', 'href', 'poster', 'action', 'srcset', 'data-src']);

export function extractHtml(file, text) {
  const sink = new UnitSink(file);
  const refs = { ids: [], classes: [], dataAttrs: [], resources: [], inlineHandlers: [], inputs: [] };
  const sub = { js: [], css: [] };
  const doc = parse(text, { sourceCodeLocationInfo: true });

  const attrsOf = (node) => Object.fromEntries((node.attrs || []).map((a) => [a.name, a.value]));
  const directText = (node) => clip((node.childNodes || []).filter((c) => c.nodeName === '#text').map((c) => c.value).join(' '), 60);

  function label(node, attrs) {
    const classes = (attrs.class || '').split(/\s+/).filter(Boolean);
    let s = node.tagName;
    if (attrs.id) s += `#${attrs.id}`;
    if (classes.length) s += `.${classes.slice(0, 3).join('.')}`;
    if (!attrs.id && !classes.length) {
      for (const k of ['name', 'rel', 'type', 'property', 'http-equiv', 'charset']) {
        if (attrs[k] !== undefined) { s += `[${k}=${clip(attrs[k], 30)}]`; break; }
      }
    }
    return s;
  }

  function walk(node, parentUnit, where) {
    for (const child of node.childNodes || []) {
      const loc = child.sourceCodeLocation;
      if (child.nodeName === '#comment') {
        if (loc && !parentUnit) sink.add({ kind: 'comment', name: clip(child.data, 50), start: loc.startLine, end: loc.endLine, describe: false });
        continue;
      }
      if (child.nodeName === '#documentType') {
        if (loc) sink.add({ kind: 'structure', name: '<!DOCTYPE>', start: loc.startLine, end: loc.endLine, describe: false });
        continue;
      }
      if (!child.tagName) continue;
      const attrs = attrsOf(child);
      const tag = child.tagName;
      if (!loc) { walk(child, parentUnit, where); continue; } // 解析器隐式补出的元素，没有源码位置

      const line = loc.startLine;
      const endLine = loc.endLine;
      const classes = (attrs.class || '').split(/\s+/).filter(Boolean);

      // 结构性标签：只登记开/闭标签所在行（但它们身上的 id / class / data-* 照常采集）
      if (tag === 'html' || tag === 'head' || tag === 'body') {
        if (attrs.id) refs.ids.push({ id: attrs.id, tag, classes, line });
        for (const c of classes) refs.classes.push({ name: c, line, tag });
        for (const [k, v] of Object.entries(attrs)) {
          if (k.startsWith('data-')) refs.dataAttrs.push({ name: k, value: clip(v, 60), tag, id: attrs.id, line });
          if (/^on[a-z]+$/.test(k)) refs.inlineHandlers.push({ attr: k, value: clip(v, 100), tag, line });
        }
        if (loc.startTag) sink.add({ kind: 'structure', name: `<${tag}>`, start: loc.startTag.startLine, end: loc.startTag.endLine, describe: false, tag, htmlId: attrs.id || undefined, classes: classes.length ? classes : undefined, attrs: Object.keys(attrs).length ? attrs : undefined });
        walk(child, null, tag === 'html' ? where : tag);
        if (loc.endTag) sink.add({ kind: 'structure', name: `</${tag}>`, start: loc.endTag.startLine, end: loc.endTag.endLine, describe: false });
        continue;
      }

      if (attrs.id) refs.ids.push({ id: attrs.id, tag, classes, line, text: directText(child) || undefined });
      for (const c of classes) refs.classes.push({ name: c, line, tag });
      for (const [k, v] of Object.entries(attrs)) {
        if (k.startsWith('data-')) refs.dataAttrs.push({ name: k, value: clip(v, 60), tag, id: attrs.id, line });
        if (/^on[a-z]+$/.test(k)) refs.inlineHandlers.push({ attr: k, value: clip(v, 100), tag, line });
        if (URL_ATTRS.has(k) && v) refs.resources.push({ tag, attr: k, url: v, rel: attrs.rel, line });
      }
      if (tag === 'meta' && attrs.content && /^(og:image|twitter:image)$/.test(attrs.property || attrs.name || '')) refs.resources.push({ tag, attr: 'content', url: attrs.content, line });
      if (['input', 'select', 'textarea', 'button'].includes(tag)) {
        refs.inputs.push({ tag, type: attrs.type, name: attrs.name, id: attrs.id, line, text: tag === 'button' ? directText(child) || undefined : undefined, autocomplete: attrs.autocomplete });
      }

      const span = endLine - line + 1;
      const isBodyChild = where === 'body' && !parentUnit;
      const isHeadChild = where === 'head' && !parentUnit;
      const isInlineScript = tag === 'script' && attrs.src === undefined;
      const isInlineStyle = tag === 'style';
      const makeUnit = isHeadChild || isBodyChild || Boolean(attrs.id) || SEMANTIC.has(tag) || isInlineScript || isInlineStyle;
      let unit = parentUnit;
      if (makeUnit) {
        let kind = 'block';
        let describe = isBodyChild || SEMANTIC.has(tag) || span >= 3;
        let name = label(child, attrs);
        if (isHeadChild) {
          kind = 'head';
          describe = false;
          name = tag === 'title' ? `title: ${directText(child)}` : tag === 'link' ? `link[rel=${attrs.rel}] ${attrs.href || ''}` : tag === 'meta' ? `meta ${attrs.name || attrs.property || attrs['http-equiv'] || (attrs.charset ? 'charset' : '')}=${clip(attrs.content || attrs.charset || '', 60)}` : tag === 'script' ? `script ${attrs.src || '(inline)'}` : name;
        }
        if (tag === 'script') { kind = 'script'; describe = isInlineScript; name = `script ${attrs.src || '(inline)'}${attrs.type ? ` [type=${attrs.type}]` : ''}`; }
        if (isInlineStyle) { kind = 'style'; describe = true; name = 'style (inline)'; }
        unit = sink.add({
          kind, name, start: line, end: endLine, parent: parentUnit ? parentUnit.id : null, describe,
          tag, htmlId: attrs.id || undefined, classes: classes.length ? classes : undefined,
          text: span === 1 ? directText(child) || undefined : undefined,
        });
      }

      const textNode = (child.childNodes || []).find((c) => c.nodeName === '#text');
      if (isInlineScript && textNode && textNode.value.trim() && (!attrs.type || /javascript|module/.test(attrs.type))) {
        const offset = textNode.sourceCodeLocation.startLine - 1;
        sub.js.push({ unit, offset, code: textNode.value });
      } else if (isInlineStyle && textNode && textNode.value.trim()) {
        const offset = textNode.sourceCodeLocation.startLine - 1;
        sub.css.push({ unit, offset, code: textNode.value });
      }

      if (tag === 'template' && child.content) walk(child.content, unit, where);
      walk(child, unit, where);
    }
  }
  walk(doc, null, 'doc');

  // 内联脚本 / 样式：递归提取，行号加上偏移，顶层单元挂到 <script>/<style> 单元下。
  const units = [...sink.units];
  const inline = { js: [], css: [] };
  for (const s of sub.js) {
    const r = extractJs(file, s.code, { lineOffset: s.offset });
    for (const u of r.units) { if (!u.parent) u.parent = s.unit.id; u.inline = 'js'; units.push(u); }
    inline.js.push({ unit: s.unit.id, refs: r.refs, strings: r.strings, mode: r.mode, error: r.error });
  }
  for (const s of sub.css) {
    const r = extractCss(file, s.code, { lineOffset: s.offset, parentId: s.unit.id });
    for (const u of r.units) { u.inline = 'css'; units.push(u); }
    inline.css.push({ unit: s.unit.id, refs: r.refs, error: r.error });
  }
  return { units, refs, inline };
}
