import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const htmlFiles=fs.readdirSync(root).filter(file=>file.endsWith('.html'));
const failures=[];
for(const file of htmlFiles){
  const source=fs.readFileSync(path.join(root,file),'utf8');
  if(!/<title>.+<\/title>/is.test(source))failures.push(`${file}: missing title`);
  if(!/name=["']viewport["']/i.test(source))failures.push(`${file}: missing viewport`);
  if(!/name=["']description["']/i.test(source)&&file!=='offline.html'&&file!=='404.html')failures.push(`${file}: missing description`);
  if(!/<h1\b/i.test(source)&&!['offline.html','mmm-demo.html','diagnostics-demo.html'].includes(file))failures.push(`${file}: missing h1`);
  if(!/rel=["']canonical["']/i.test(source)&&!['offline.html','404.html','mmm-demo.html','diagnostics-demo.html'].includes(file))failures.push(`${file}: missing canonical`);
  if(/<img\b/i.test(source)&&!/<img\b[^>]*\balt=["'][^"']*["']/i.test(source))failures.push(`${file}: image missing alt text`);
  const ids=[...source.matchAll(/\bid=["']([^"']+)["']/gi)].map(match=>match[1]);
  for(const id of new Set(ids)){if(ids.filter(value=>value===id).length>1)failures.push(`${file}: duplicate id ${id}`)}
  for(const match of source.matchAll(/(?:href|src)=["']([^"'#?]+)["']/gi)){
    const target=match[1];
    if(/^(?:https?:|mailto:|tel:|data:|javascript:|\/)/i.test(target))continue;
    const local=path.resolve(root,target);
    if(!fs.existsSync(local))failures.push(`${file}: missing ${target}`);
  }
}
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
for(const icon of manifest.icons||[]){if(!fs.existsSync(path.join(root,icon.src)))failures.push(`manifest: missing ${icon.src}`)}
if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log(`Checked ${htmlFiles.length} pages: all local links and required metadata are valid.`);
