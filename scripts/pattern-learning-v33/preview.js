"use strict";
// Local physician preview only. No production routes, case dumps or arbitrary file server.
const http=require("node:http"), fs=require("node:fs");
const data=require("./build")();
const files={
  "/":"pattern-learning-v33/index.html","/app.js":"pattern-learning-v33/app.js",
  "/terms.js":"pattern-learning-v33/terms.js","/draft.js":"pattern-learning-v33/draft.js","/style.css":"pattern-learning-v33/style.css",
  "/image-viewer.js":"image-viewer.js","/academy.css":"academy.css","/image-quarantine.js":"image-quarantine.js"
};
const port=Number(process.argv[2]||8333);
http.createServer((req,res)=>{
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Content-Security-Policy","default-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'");
  const url=req.url;
  if (req.headers.host!=="127.0.0.1:"+port || req.method!=="GET") return res.writeHead(403).end();
  if (url==="/queue") {
    const rows=data.queue.map(q=>{
      const {revision,source,license,licenseUrl,credit,annotations}=data.rows.find(r=>r.assetId===q.assetId);
      return {...q,revision,source,license,licenseUrl,credit,annotations};
    });
    return res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({
      rows,terms:data.coverage.map(c=>c.pattern),pairs:data.contrasts
    }));
  }
  const r=data.rows.find(r=>r.eligible && url==="/photo/"+r.assetId);
  const path=r?.src || (Object.hasOwn(files,url)&&files[url]);
  if (!path) return res.writeHead(404).end();
  const mime={css:"text/css",html:"text/html",js:"text/javascript",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",png:"image/png"};
  res.setHeader("Content-Type",mime[path.split(".").pop()]||"application/octet-stream");
  fs.createReadStream(path).on("error",()=>res.destroy()).pipe(res);
}).listen(port,"127.0.0.1",()=>console.log("http://127.0.0.1:"+port));
