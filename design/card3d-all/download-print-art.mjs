import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));
const cards=JSON.parse(fs.readFileSync(path.join(root,"cards-resolved-print.json"),"utf8"));
const urls=[]; const seen=new Set();
for(const c of cards){ if(!seen.has(c.art)){seen.add(c.art); urls.push(c.art);} }
console.log({cards:cards.length, uniqueArt:urls.length});
const dir=path.join(root,"art-print"); fs.mkdirSync(dir,{recursive:true});
let next=0, done=0, failures=[]; const start=Date.now();
async function worker(){
  while(next<urls.length){
    const url=urls[next++];
    const file=path.join(dir, new URL(url).pathname.split('/').pop());
    if(fs.existsSync(file)&&fs.statSync(file).size>1000){done++;continue;}
    try{
      const r=await fetch(url,{signal:AbortSignal.timeout(120000)});
      if(!r.ok) throw new Error(String(r.status));
      const buf=Buffer.from(await r.arrayBuffer());
      if(buf.length<1000) throw new Error("empty");
      fs.writeFileSync(file,buf);
    }catch(e){failures.push({url,error:String(e)});}
    done++;
    if(done%50===0) console.log(JSON.stringify({done,total:urls.length,sec:(Date.now()-start)/1000,failures:failures.length}));
  }
}
await Promise.all(Array.from({length:32},()=>worker()));
console.log(JSON.stringify({done,total:urls.length,sec:(Date.now()-start)/1000,failures:failures.length,failuresSample:failures.slice(0,5)}));
// local data mapping
const local=cards.map(c=>{ const f=path.join(dir,new URL(c.art).pathname.split('/').pop()); return fs.existsSync(f)?{...c,art:`./art-print/${new URL(c.art).pathname.split('/').pop()}`}:c; });
fs.writeFileSync(path.join(root,"cards-resolved-print.json"),JSON.stringify(local,null,2));
fs.writeFileSync(path.join(root,"cards-resolved-print.js"),"window.CARDS = "+JSON.stringify(local)+";\n");
