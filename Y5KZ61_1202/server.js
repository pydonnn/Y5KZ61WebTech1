const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.mp4':'video/mp4'};
http.createServer((req,res)=>{
 try {
  const url = new URL(req.url,'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  if (pathname === '/' || pathname === '/Y5KZ61WebTech') {
   res.writeHead(302, {'Location': '/Y5KZ61WebTech/'});
   return res.end();
  }
  const file = path.resolve(root, '.' + (pathname === '/Y5KZ61WebTech/' ? '/Y5KZ61WebTech/index.html' : pathname));
  if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden');}
  if(!types[path.extname(file)]){res.writeHead(404);return res.end('Not found');}
  const stat=fs.statSync(file); if(!stat.isFile())throw Error();
  const headers={'Content-Type':types[path.extname(file)],'Accept-Ranges':'bytes'};
  const range=req.headers.range;
  if(range){const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(!m){res.writeHead(416);return res.end();}const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),stat.size-1):stat.size-1;if(start>end||start>=stat.size){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`});return res.end();}res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${stat.size}`,'Content-Length':end-start+1});fs.createReadStream(file,{start,end}).pipe(res);}
  else{res.writeHead(200,{...headers,'Content-Length':stat.size});fs.createReadStream(file).pipe(res);}
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000'));
