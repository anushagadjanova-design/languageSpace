import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const distDirectory = resolve(process.cwd(), 'dist');
const port = Number.parseInt(process.env.PORT ?? '10000', 10);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

async function sendFile(response, filePath, method = 'GET') {
  const file = await readFile(filePath);
  response.writeHead(200, {
    'Content-Type': contentTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': file.length,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': filePath.includes(`${sep}assets${sep}`)
      ? 'public, max-age=31536000, immutable'
      : 'no-cache',
  });
  response.end(method === 'HEAD' ? undefined : file);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method Not Allowed');
    return;
  }

  try {
    const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const pathname = decodeURIComponent(requestUrl.pathname);
    const requestedPath = resolve(distDirectory, `.${pathname}`);

    // Prevent requests from escaping the built frontend directory.
    if (requestedPath !== distDirectory && !requestedPath.startsWith(`${distDirectory}${sep}`)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    try {
      const fileInfo = await stat(requestedPath);
      if (fileInfo.isFile()) {
        await sendFile(response, requestedPath, request.method);
        return;
      }
      if (fileInfo.isDirectory()) {
        const indexPath = resolve(requestedPath, 'index.html');
        await sendFile(response, indexPath, request.method);
        return;
      }
    } catch {
      // A missing client-side route falls through to the SPA entry point.
    }

    // Do not disguise missing static assets as HTML.
    if (extname(pathname)) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not Found');
      return;
    }

    await sendFile(response, resolve(distDirectory, 'index.html'), request.method);
  } catch (error) {
    console.error('Request failed:', error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Internal Server Error');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Language Space is listening on port ${port}`);
});
