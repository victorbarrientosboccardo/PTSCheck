// Servidor local para probar PTSCheck en tu computador (sin Vercel).
// Uso: copia .env.example a .env, pon tu clave y ejecuta «npm start». Luego abre http://localhost:3000
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import claude from './api/claude.js';
import config from './api/config.js';

const root = fileURLToPath(new URL('.', import.meta.url));

// Carga .env sin dependencias externas
const envPath = join(root, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.ico': 'image/x-icon' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/claude') return claude(req, res);
  if (url.pathname === '/api/config') return config(req, res);
  let p = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
  const file = normalize(join(root, 'public', p));
  if (!file.startsWith(join(root, 'public'))) { res.statusCode = 403; return res.end(); }
  try {
    const data = await readFile(file);
    res.setHeader('Content-Type', TYPES[extname(file)] || 'application/octet-stream');
    res.end(data);
  } catch { res.statusCode = 404; res.end('No encontrado'); }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, () => console.log(`PTSCheck en http://localhost:${port}`));
