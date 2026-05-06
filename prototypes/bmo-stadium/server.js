const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 3033;
const dir = '/Users/mihirgrover/.openclaw/workspace/prototypes/bmo-stadium/public';
http.createServer((req, res) => {
  let file = req.url === '/' ? '/index.html' : req.url;
  let fp = path.join(dir, file);
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end('not found'); return; }
  let ext = path.extname(fp);
  let types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
  fs.createReadStream(fp).pipe(res);
}).listen(PORT, '0.0.0.0');
console.log('BMO Stadium: http://localhost:' + PORT);
