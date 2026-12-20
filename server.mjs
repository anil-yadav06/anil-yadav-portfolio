import http from 'node:http';
import {Readable} from 'node:stream';
import worker from './dist/worker.js';
const port=Number(process.env.PORT||3000);
const host=process.env.HOST||'0.0.0.0';
http.createServer(async (req,res)=>{
 try{
  const base='http://localhost:'+port;
  if(!req.url?.startsWith('/')||req.url.startsWith('//')){res.writeHead(400).end();return;}
  const result=await worker.fetch(new Request(new URL(req.url,base),{method:req.method,headers:req.headers}));
  res.writeHead(result.status,Object.fromEntries(result.headers));
  if(result.body)Readable.fromWeb(result.body).pipe(res);else res.end();
 }catch{res.writeHead(500).end('Server error');}
}).listen(port,host,()=>console.log('Local: http://localhost:'+port));
