import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const root = path.dirname(fileURLToPath(import.meta.url)); const out=path.join(root,"sheets"); fs.mkdirSync(out,{recursive:true});
const cards=JSON.parse(fs.readFileSync(path.join(root,"cards-resolved-print.json"),"utf8"));
const issues=[...new Set(cards.map(c=>c.issue))].sort((a,b)=>a-b);
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
const context=await browser.newContext({viewport:{width:5200,height:800},deviceScaleFactor:2,ignoreHTTPSErrors:true});
let next=0;
async function worker(){
 while(next<issues.length){
  const issue=issues[next++];
  const page=await context.newPage();
  await page.goto(`file://${root}/render-print-sheet.html?issue=${issue}`,{waitUntil:"load",timeout:90000});
  await page.evaluate(()=>window.__cardsReady);
  await page.waitForTimeout(80);
  const rects=await page.locator(".render-card").evaluateAll(els=>els.map(e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height};}));
  const suffix=String(issue).padStart(2,"0");
  await page.screenshot({path:path.join(out,`issue-${suffix}.png`),fullPage:true,timeout:120000});
  fs.writeFileSync(path.join(out,`issue-${suffix}.json`),JSON.stringify(rects));
  console.log(`issue ${issue} captured`);
  await page.close();
 }
}
await Promise.all(Array.from({length:2},()=>worker()));
await browser.close();
