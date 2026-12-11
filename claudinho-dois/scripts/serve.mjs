// Servidor estático mínimo (Node puro) para testar o Claudinho Dois na máquina.
// Uso: node claudinho-dois/scripts/serve.mjs [porta]
// Serve a raiz do repositório para que /claudinho-dois/ funcione igual ao GitHub Pages.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const porta = Number(process.argv[2] || process.env.PORT || 8765);

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

export function criarServidor() {
  return http.createServer((req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let arquivo = path.normalize(path.join(raiz, decodeURIComponent(url.pathname)));
      if (!arquivo.startsWith(raiz)) {
        res.writeHead(403).end();
        return;
      }
      if (fs.existsSync(arquivo) && fs.statSync(arquivo).isDirectory()) {
        arquivo = path.join(arquivo, 'index.html');
      }
      if (!fs.existsSync(arquivo)) {
        res.writeHead(404).end('404');
        return;
      }
      res.writeHead(200, {
        'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(arquivo).pipe(res);
    } catch (_) {
      res.writeHead(500).end();
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  criarServidor().listen(porta, () => {
    console.log(`Claudinho Dois em http://localhost:${porta}/claudinho-dois/`);
  });
}
