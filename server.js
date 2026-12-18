import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const PORT = Number(process.env.PORT || 10000);
const ROOT = process.cwd();
const INDEX = resolve(ROOT, 'index.html');

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end('Method Not Allowed');
  }

  try {
    const page = await readFile(INDEX);
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': page.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    res.end(req.method === 'HEAD' ? undefined : page);
  } catch (error) {
    console.error('Could not read index.html:', error);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Language Space is not ready. Check that index.html is in the project root.');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Language Space running on port ${PORT}`);
});
