// Local preview adapter. Production calls the same Worker with Cloudflare D1.
import http from 'node:http';
import { Readable } from 'node:stream';
import { createReadStream } from 'node:fs';
import { readFile, stat, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';

const base = fileURLToPath(new URL('../', import.meta.url));
const root = path.join(base, 'frontend');
const state = path.join(base, '.local');
await mkdir(state, { recursive: true });
const sqlite = new DatabaseSync(path.join(state, 'mukti.sqlite'));
sqlite.exec(await readFile(path.join(base, 'migrations/0001_initial.sql'), 'utf8'));

try { process.loadEnvFile(path.join(base, '.dev.vars')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }

const DB = {
  prepare(sql) {
    return {
      bind(...values) {
        return { async first() { return sqlite.prepare(sql).get(...values) ?? null; } };
      }
    };
  }
};
const mime = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.webp':'image/webp', '.pdf':'application/pdf'
};
const ASSETS = {
  async fetch(request) {
    if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed', {status:405});
    try {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!file.startsWith(root + path.sep) || !mime[path.extname(file)]) return new Response('Not found', {status:404});
      const info = await stat(file);
      if (!info.isFile()) return new Response('Not found', {status:404});
      return new Response(request.method === 'HEAD' ? null : Readable.toWeb(createReadStream(file)), {
        headers: {'Content-Type':mime[path.extname(file)],'Content-Length':String(info.size),'X-Content-Type-Options':'nosniff'}
      });
    } catch {
      return new Response('Not found', {status:404});
    }
  }
};
const env = {...process.env, DB, ASSETS};
const port = Number(process.env.PORT || 4173);
const server = http.createServer(async (req, res) => {
  try {
    const init = {method:req.method, headers:req.headers};
    if (!['GET','HEAD'].includes(req.method)) {
      init.body = Readable.toWeb(req);
      init.duplex = 'half';
    }
    const response = await worker.fetch(new Request('http://' + req.headers.host + req.url, init), env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) Readable.fromWeb(response.body).pipe(res);
    else res.end();
  } catch {
    res.writeHead(500);
    res.end('Server unavailable');
  }
});
server.listen(port, '127.0.0.1', () => console.log('Mukti: http://127.0.0.1:' + port));
