import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import worker from './worker.js';
const get=(path,method='GET')=>worker.fetch(new Request('https://portfolio.test'+path,{method}));
const home=await get('/');
assert.equal(home.status,200);
const page=await home.text();
assert.match(page,/The Data Ledger/);
assert.match(page,/theme-toggle/);
assert.match(page,/ClipKart Sales Dashboard/);
assert.match(page,/View résumé/);
assert.ok(page.indexOf('id="work"')<page.indexOf('id="experience"'));
assert.match(home.headers.get('content-security-policy'),/script-src 'self'/);
const full=await (await get('/api/projects')).json();
assert.equal(full.total,6);
assert.equal(new Set(full.projects.map(x=>x.id)).size,6);
for(const item of full.projects){
 const res=await get('/projects/'+item.id);
 assert.equal(res.status,200);
 const casePage=await res.text(); assert.match(casePage,/case-facts/); assert.match(casePage,/case-body/); assert.match(casePage,/Back to selected work/);
}
const bi=await (await get('/api/projects?type=BI+dashboards&q=power+bi')).json();
assert.deepEqual(bi.projects.map(x=>x.id),['clipkart']);
assert.equal((await (await get('/api/projects?type=Applied+AI')).json()).total,1);
const empty=await (await get('/api/projects?q=%3Cb%3E')).json();
assert.equal(empty.total,0);assert(!empty.html.includes('<b>'));
for(const [asset,mime] of [['site.css','text/css'],['site.js','text/javascript'],['portrait.webp','image/webp'],['editor-portrait.webp','image/webp'],['clipkart.webp','image/webp'],['vrinda-dashboard.png','image/png']]){
 const res=await get('/assets/'+asset);assert.equal(res.status,200);assert.match(res.headers.get('content-type'),new RegExp(mime));assert.ok((await res.arrayBuffer()).byteLength>50);
}
const vrinda=await (await get('/projects/vrinda')).text();
assert.match(vrinda,/src="\/assets\/vrinda-dashboard\.png"[^>]+width="1608" height="687"/);
assert.match(vrinda,/View full size/);
const vrindaPreview=await get('/assets/vrinda-dashboard.png');
assert.equal(vrindaPreview.headers.get('content-type'),'image/png');
assert.equal(createHash('sha256').update(Buffer.from(await vrindaPreview.arrayBuffer())).digest('hex'),'a8c688dc4ff9c99f2577125e018c978d882b688674506c6a888755aed801b1c2');
const pdf=await get('/resume.pdf'); assert.equal(pdf.headers.get('content-type'),'application/pdf');assert.equal((await pdf.text()).slice(0,5),'%PDF-');
assert.equal(pdf.headers.get('content-disposition'),'inline; filename="Anil_Yadav_Resume.pdf"');
const resume=await get('/resume'); assert.equal(resume.status,200);assert.match(await resume.text(),/Download PDF/);
const attachment=await get('/resume/download');assert.equal(attachment.headers.get('content-disposition'),'attachment; filename="Anil_Yadav_Resume.pdf"');
const bytes=await attachment.arrayBuffer();assert.equal(bytes.byteLength,Number(attachment.headers.get('content-length')));assert.equal(new TextDecoder().decode(bytes.slice(0,5)),'%PDF-');
const head=await get('/resume/download','HEAD');assert.equal(head.headers.get('content-length'),String(bytes.byteLength));assert.equal(await head.text(),'');
assert.equal((await get('/lost')).status,404);
assert.equal((await get('/api/projects','POST')).status,405);
assert.equal(await (await get('/','HEAD')).text(),'');
console.log('Passed: homepage, six case studies, API searches, assets, and request/error handling.');
