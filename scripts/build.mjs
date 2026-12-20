import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFile(path.join(root,p),'utf8');
const src=await Promise.all(['src/content.js','src/pages.js','src/routes.js'].map(read));
const types={'.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.pdf':'application/pdf'};
async function walk(dir,prefix=''){
 const entries=[];
 for(const d of await fs.readdir(dir,{withFileTypes:true})){
  const file=path.join(dir,d.name),url=prefix+'/'+d.name;
  if(d.isDirectory())entries.push(...await walk(file,url));
  else if(types[path.extname(file)]){
   const mime=types[path.extname(file)], buf=await fs.readFile(file);
   const data=['.css','.js','.svg'].includes(path.extname(file))?JSON.stringify(buf.toString('utf8')):'()=>Uint8Array.from(atob('+JSON.stringify(buf.toString('base64'))+'),c=>c.charCodeAt(0))';
   entries.push('['+JSON.stringify(url)+',['+JSON.stringify(mime)+','+data+']]');
  }
 }
 return entries;
}
const files=await walk(path.join(root,'public'));
await fs.mkdir(path.join(root,'dist'),{recursive:true});
await fs.writeFile(path.join(root,'dist/worker.js'),src[0]+src[1]+'\nconst staticAssets=new Map([\n'+files.join(',\n')+'\n]);\n'+src[2]);
console.log('Built dist/worker.js with '+files.length+' public assets');
