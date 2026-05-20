const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 3033;
const dir = path.join(__dirname, 'public');
http.createServer((req, res) => {
  if (req.url === '/favicon.ico') { res.writeHead(204); res.end(); return; }
  let file = req.url === '/' ? '/index.html' : req.url;
  let fp = path.join(dir, file);
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end('not found'); return; }
  let ext = path.extname(fp);
  let types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain', 'Content-Security-Policy': "default-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data:; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:;" });
  fs.createReadStream(fp).pipe(res);
}).listen(PORT, '0.0.0.0');
console.log('BMO Stadium: http://localhost:' + PORT);