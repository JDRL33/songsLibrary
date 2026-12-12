import fs from "fs";
import path from "path";
function walk(d){ let r=[]; for(const f of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,f.name); if(f.isDirectory()) r.push(...walk(p)); else if(f.name.endsWith('.cho')) r.push(p);} return r; }
const rows=[];
for(const f of walk('canciones').sort()){
  const t=fs.readFileSync(f,'utf8');
  const title=(t.match(/^\{title:\s*(.+?)\}/m)||[])[1]||path.basename(f);
  const key=(t.match(/^\{key:\s*(.+?)\}/m)||[])[1]||'';
  const cat=path.basename(path.dirname(f));
  const catName=cat.charAt(0).toUpperCase()+cat.slice(1);
  rows.push(`| ${title} | ${catName} | ${key} | \`${f.replace(/\\/g,'/')}\` |`);
}
console.log(rows.join('\n'));
