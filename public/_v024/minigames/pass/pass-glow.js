// 通行证背后的光和飘动的光点。素面只有一圈柔光；普通特殊款式按官方星级模板（pass-traits.js 的 FINISHES：1–3 星共用 / 4 星 / 5 星 / 6 星统一）各有四种样子；大隐藏猩红/殿堂用基础光效。
// 检视和开盒亮相共用。
import * as THREE from './vendor/three.module.min.js';

const FLAT_VERTEX = 'varying vec2 coord; void main() { coord = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const AURA_FRAGMENT = `
uniform vec3 tint; uniform float tier, finish, prism, time, power, burst; varying vec2 coord;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 71.7))) * 4375.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
vec3 rainbow(float t) { return .5 + .5 * cos(6.2831853 * (t + vec3(.1, .39, .67))); }
void main() {
  vec2 p = (coord - .5) * 2.;
  float far = length(p), angle = atan(p.y, p.x);
  float soft = pow(max(0., 1. - far), 2.2);
  vec3 color = mix(tint, vec3(1.), .25 * soft);
  float glow = soft * (tier > 2.5 ? .6 : tier > 1.5 ? .5 : .3);
  if (finish > .5 && tier > 2.5) {
    if (finish < 1.5) {
      // 星轨：倾斜轨道的光弧与光珠
      vec2 q = mat2(.9, -.44, .44, .9) * p * vec2(1., .62);
      float ring = 1. - smoothstep(0., .045, abs(length(q) - .62));
      float bead = 1. - smoothstep(0., .12, length(q - vec2(cos(time * .9), sin(time * .9)) * .62));
      glow += (ring * .45 + bead * .4) * soft;
      color = mix(color, vec3(1., .86, .5), (ring + bead) * .45);
    } else if (finish < 2.5) {
      // 镜湖：下半部暗金水面的波光
      float lake = smoothstep(-.2, .9, p.y);
      float ripple = .5 + .5 * sin(p.y * 16. - time * 1.3 + p.x * 4.);
      glow += lake * (.22 + .3 * ripple) * soft;
      color = mix(color, vec3(1., .86, .52), lake * .3);
    } else if (finish < 3.5) {
      // 引力：环形空间折射的光晕
      float ring = exp(-pow((far - .62 - .04 * sin(time * .7)) * 11., 2.));
      glow += ring * soft * .9;
      color = mix(color, vec3(.62, .78, 1.), ring * .5);
    } else {
      // 熔金：一圈圈往外荡开的金环
      float ring = pow(.5 + .5 * sin(far * 24. - time * 1.5 + noise(p * 3. + time * .2) * 3.), 9.);
      glow += ring * soft * 1.1;
      color = mix(color, vec3(1., .9, .55), ring * .6);
    }
  } else if (finish > .5 && tier > 1.5) {
    if (finish < 1.5) {
      // 极光：竖着飘的光幕
      float veil = pow(.5 + .5 * sin(p.x * 13. + noise(vec2(p.x * 3., time * .3)) * 7. + time * .5), 3.);
      glow = soft * .32 + veil * (1. - smoothstep(.2, .95, far)) * .4;
      color = mix(vec3(.24, 1., .76), tint, smoothstep(-.4, .5, p.y));
    } else if (finish < 2.5) {
      // 星河：慢慢转的旋臂
      glow = soft * .4 + pow(.5 + .5 * sin(angle * 2. - far * 9. + time * .35), 4.) * soft * .6;
      color = mix(vec3(.36, .5, 1.), tint, smoothstep(0., .6, far));
    } else if (finish < 3.5) {
      // 碎冰：冰晶般的分叉光
      float shard = pow(abs(cos(angle * 4. + far * 7. - time * .5)), 10.);
      glow += shard * soft * .7;
      color = mix(color, vec3(.78, .92, 1.), shard * .55);
    } else {
      // 虹彩：旋转的彩环
      float swirl = .5 + .5 * sin(angle * 3. + far * 11. - time * .8);
      color = mix(color, rainbow(angle / 6.2832 + far * .8 - time * .06), .72);
      glow += pow(swirl, 3.) * soft * .75;
    }
  }
  if (prism > .5) color = mix(rainbow(angle / 6.2832 + far * .7 - time * .05), vec3(1.), (finish < .5 ? .72 : .45) + .25 * soft);
  else if (tier > 3.5) {
    float heat = max(color.r, max(color.g, color.b));
    color = mix(vec3(1., .05, .04), vec3(1., .62, .45), heat * heat * soft);
  }
  // 亮相的一瞬间：中心一闪，光环往外荡开，史诗和传说再甩出一圈光芒。
  float left = 1. - burst, reach = 1. - left * left * left;
  float ring = exp(-pow((far - reach * .95) * 13., 2.)) + .6 * exp(-pow((far - reach * .7) * 30., 2.));
  float spike = tier > 1.5 ? pow(.5 + .5 * sin(angle * (tier > 2.5 ? 22. : 14.) + reach * 1.5), 9.) * max(0., 1. - far / (.3 + reach)) : 0.;
  float hit = left * (ring * .8 + spike * 1.5 + pow(max(0., 1. - far * 1.15), 1.5) * left * 1.5) * (.35 + .28 * tier);
  gl_FragColor = vec4(mix(mix(color, tint, clamp(hit * 2., 0., 1.)), vec3(1.), clamp(hit * .6, 0., .8)), clamp(glow * power + hit, 0., 1.));
}`;
// flow：0 往上飘，1 往下落，2 绕着卡转，3 火星，往上窜得快。
const MOTE_VERTEX = `
attribute vec4 born; uniform float time, scale, flow, burst; varying float life, own;
void main() {
  own = born.z;
  float t = fract(time * born.w * (flow > 2.5 ? 2.6 : 1.) + born.z);
  life = sin(t * 3.1416) * (.55 + .45 * sin(time * 3. + born.z * 40.));
  float sway = .16 * sin(time * (flow > 2.5 ? 2.4 : .6) + born.z * 20.);
  vec3 at = vec3(born.x + sway, born.y + (flow > .5 && flow < 1.5 ? .75 - t * 1.5 : t * 1.5 - .75), position.z);
  if (flow > 2.5) at.y = -2.6 + t * 5.2;
  if (flow > 1.5 && flow < 2.5) {
    float turn = time * (.16 + born.w) + born.z * 6.2832, wide = 1.3 + abs(born.x) * .42;
    at = vec3(cos(turn) * wide, born.y * .8, sin(turn) * wide * .8);
  }
  float left = pow(1. - burst, 3.);
  at.xy *= 1. - .92 * left;
  life = mix(life, 1., left);
  vec4 place = modelViewMatrix * vec4(at, 1.);
  gl_Position = projectionMatrix * place;
  gl_PointSize = scale * (.5 + born.z) * (1. + 1.4 * (1. - burst)) / -place.z;
}`;
const MOTE_FRAGMENT = `
uniform vec3 tint; uniform float power, prism; varying float life, own;
void main() {
  vec2 p = abs(gl_PointCoord - .5) * 2.;
  float star = max(0., 1. - length(p)) * .5 + pow(max(0., 1. - p.x), 9.) * (1. - p.y) + pow(max(0., 1. - p.y), 9.) * (1. - p.x);
  vec3 color = prism > .5 ? .5 + .5 * cos(6.2832 * (own + vec3(.1, .39, .67))) : tint;
  gl_FragColor = vec4(mix(color, vec3(1.), .5), clamp(star * life * power, 0., 1.));
}`;
const FLOW = { 2: [0, 1, 0, 2, 0], 3: [0, 0, 1, 3, 2], 4: [0, 0, 1, 3, 2] };

/** 一张卡的背景光。art 来自 passArt()，color 是品质色；普通的素面卡没有，返回 null。用完要 dispose()。 */
export function makeGlow({ tier, finish, prism }, color) {
  if (!tier && !finish) return null;
  const group = new THREE.Group();
  const tint = { value: new THREE.Color(color).convertLinearToSRGB() };
  const time = { value: 0 };
  const power = { value: 1 };
  const burst = { value: 1 };
  const glowing = (vertexShader, fragmentShader, extra) => new THREE.ShaderMaterial({
    uniforms: { tint, time, power, burst, prism: { value: prism ? 1 : 0 }, ...extra }, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const aura = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), glowing(FLAT_VERTEX, AURA_FRAGMENT, { tier: { value: tier }, finish: { value: finish } }));
  aura.position.z = -1.6;
  group.add(aura);
  if (tier > 1 && finish) {
    const count = tier > 2 ? 120 : 52;
    const position = new Float32Array(count * 3);
    const born = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      position[i * 3 + 2] = -1 + Math.random() * 2.2;
      born.set([(Math.random() - 0.5) * 4.4, (Math.random() - 0.5) * 5, Math.random(), 0.05 + Math.random() * 0.1], i * 4);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
    geometry.setAttribute('born', new THREE.BufferAttribute(born, 4));
    const motes = new THREE.Points(geometry, glowing(MOTE_VERTEX, MOTE_FRAGMENT, { scale: { value: tier > 2 ? 110 : 84 }, flow: { value: FLOW[tier][finish] } }));
    motes.frustumCulled = false;
    group.add(motes);
  }
  return {
    group,
    /** 每帧调用：now 是秒，level 是亮度 0–1，flash 是亮相闪光放到哪了，1 表示放完。 */
    tick(now, level = 1, flash = 1) {
      time.value = now;
      burst.value = flash;
      power.value = level;
    },
    dispose() {
      group.removeFromParent();
      for (const { geometry, material } of group.children) {
        geometry.dispose();
        material.dispose();
      }
    },
  };
}
