const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8900);

const MIME = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
};

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';

/* Serve a remote image through this origin so the page is not blocked by CORS.
   curl is used as the fetcher: some image hosts reject plain node TLS. */
function proxyImage(target, depth, res, attempt = 0) {
  if (depth > 5) {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    return res.end('too many redirects');
  }
  let parsed;
  try {
    parsed = new URL(target);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    return res.end('bad url');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    return res.end('bad protocol');
  }

  const { spawn } = require('child_process');
  const args = [
    '-sSL',
    '--max-time', '20',
    '-A', UA,
    '-e', 'https://x.com/',
    '-H', 'Accept: image/avif,image/webp,image/*,*/*;q=0.8,application/json;q=0.9',
    '-w', '\\n%{content_type}',
    parsed.href,
  ];
  const child = spawn('curl', args);
  const chunks = [];
  child.stdout.on('data', (c) => chunks.push(c));
  child.stderr.on('data', () => {});
  child.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end('proxy error');
  });
  child.on('close', () => {
    const buf = Buffer.concat(chunks);
    const sep = buf.lastIndexOf(0x0a);
    if (sep < 0) {
      res.writeHead(502, { 'Content-Type': 'text/plain' });
      return res.end('proxy error');
    }
    const type = buf.slice(sep + 1).toString().trim().split(';')[0] || 'image/jpeg';
    const body = buf.slice(0, sep);
    const isJson = type.includes('json');
    const isImage = type.startsWith('image/');
    if ((!isJson && !isImage) || !body.length) {
      // These hosts are flaky here, so a couple of retries often succeed.
      if (attempt < 2) {
        return setTimeout(() => proxyImage(target, depth, res, attempt + 1), 400);
      }
      res.writeHead(415, { 'Content-Type': 'text/plain' });
      return res.end('unsupported content');
    }
    res.writeHead(200, {
      'Content-Type': type,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=86400',
    });
    res.end(body);
  });
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (url.pathname === '/proxy') {
      return proxyImage(url.searchParams.get('u') || '', 0, res);
    }

    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT)) {
      res.writeHead(403);
      return res.end('forbidden');
    }
    fs.readFile(file, (err, buf) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 ' + rel);
      }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      res.end(buf);
    });
  })
  .listen(PORT, () => console.log(`serving ${ROOT} on http://127.0.0.1:${PORT}`));
