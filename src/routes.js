function makeResponse(body,type,status=200,head=false,asset=false){
 return new Response(head?null:body,{status,headers:{"Content-Type":type,"Cache-Control":asset?"private,max-age=3600":"private,no-cache","Strict-Transport-Security":"max-age=31536000","Content-Security-Policy":"default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'self' https://chatgpt.com; form-action 'self'","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Permissions-Policy":"camera=(), microphone=(), geolocation=()"}});
}
function recordPageView(request,url,path,env){
 // Count qualifying HTML navigations, never assets, API calls, prefetches or privacy opt-outs.
 const h=request.headers;
 if(!env?.PORTFOLIO_VIEWS||request.method!=="GET"||url.origin!==ORIGIN)return;
 if(h.get("sec-fetch-dest")!=="document"||h.get("DNT")==="1"||h.get("Sec-GPC")==="1")return;
 if(/prefetch|prerender/i.test((h.get("purpose")??"")+" "+(h.get("sec-purpose")??"")))return;
 if(["public-check","responsive-check","mobile-review"].some(k=>url.searchParams.has(k)))return;
 const kind=url.searchParams.has("analytics-test")?"test":"view";
 try{env.PORTFOLIO_VIEWS.writeDataPoint({indexes:["portfolio"],blobs:[path,kind],doubles:[1]});}catch{/* Analytics must never interrupt the portfolio. */}
}
export default {
 async fetch(request,env){
  const url=new URL(request.url),{pathname}=url;
  const json="application/json; charset=utf-8", html="text/html; charset=utf-8";
  const head=request.method==="HEAD";
  if(request.method!=="GET"&&!head)return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD","Content-Type":"text/plain; charset=utf-8"}});
  if(pathname==="/robots.txt")return makeResponse('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+ORIGIN+'/sitemap.xml\n',"text/plain; charset=utf-8",200,head);
   if(pathname==="/sitemap.xml"){
    const paths=["/","/resume",...projects.map(p=>"/projects/"+p.id)];
    return makeResponse('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+ORIGIN+p+'</loc></url>').join("")+'</urlset>',"application/xml; charset=utf-8",200,head);
   }
   if(pathname==="/api/health")return makeResponse('{"status":"ok"}',json,200,head);
  if(pathname==="/api/projects"){
   const q=(url.searchParams.get("q")??"").trim().toLowerCase().slice(0,100);
   const type=(url.searchParams.get("type")??"").trim();
   const tokens=q.split(/\s+/).filter(Boolean);
   const selection=projects.filter(p=>(!type||p.type===type)&&tokens.every(word=>[p.title,p.type,p.description,...p.tools].join(" ").toLowerCase().includes(word)));
   return makeResponse(JSON.stringify({total:selection.length,projects:selection,html:selection.length?selection.map(card).join(""):'<p class="empty">No matching projects. Try a different keyword or category.</p>'}),json,200,head);
  }
  if(pathname==="/"){recordPageView(request,url,"/",env);return makeResponse(home(),html,200,head); }
  if(pathname==="/resume"||pathname==="/resume/"){recordPageView(request,url,"/resume",env);return makeResponse(resumePage(),html,200,head); }
  if(pathname==="/resume.pdf"||pathname==="/resume/download"){
   const [type,data]=staticAssets.get("/resume.pdf");
   const pdf=data();
   const response=makeResponse(pdf,type,200,head);
   const mode=pathname==="/resume/download"?"attachment":"inline";
   response.headers.set("Content-Disposition",mode+'; filename="Anil_Yadav_Resume.pdf"');
   response.headers.set("Content-Length",String(pdf.byteLength));
   response.headers.set("Cache-Control","private, no-store");
   return response;
  }
  if(staticAssets.has(pathname)){
   const [type,data]=staticAssets.get(pathname);
   return makeResponse(head?null:typeof data==="function"?data():data,type,200,head,true);
  }
  const p=projects.find(p=>pathname==="/projects/"+p.id||pathname==="/projects/"+p.id+"/");
  if(p){recordPageView(request,url,"/projects/"+p.id,env);return makeResponse(detail(p),html,200,head); }
  return makeResponse(shell("Page not found | Anil Yadav","This page could not be found.",'<div class="wrap section not-found"><h1>Page not found</h1><p>That project or page doesn’t exist.</p><a class="button primary" href="/#work">Explore my work</a></div>',true,'/404'),html,404,head);
 }
};
