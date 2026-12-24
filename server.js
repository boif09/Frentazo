// Servidor de archivos estáticos, sin dependencias. El juego entero corre en el navegador.
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PUBLIC = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png'
};
// Solo se sirven estos archivos.
const PUBLIC_FILES = /^\/(index\.html|app\.js|words\.js|styles\.css|sw\.js|manifest\.webmanifest|icons\/[\w-]+\.png)$/;

function send(res, status, type, body) {
  // Siempre se revalida: tras un despliegue nadie se queda con una versión vieja (sobre todo sw.js).
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const pathname = req.url.split('?')[0];
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'text/plain; charset=utf-8', 'Método no permitido');
  if (pathname === '/api/health') return send(res, 200, 'application/json; charset=utf-8', '{"ok":true}');
  const file = pathname === '/' ? '/index.html' : pathname;
  if (!PUBLIC_FILES.test(file)) return send(res, 404, 'text/plain; charset=utf-8', 'No encontrado');
  try {
    return send(res, 200, CONTENT_TYPES[path.extname(file)], await fs.readFile(path.join(PUBLIC, file)));
  } catch {
    return send(res, 404, 'text/plain; charset=utf-8', 'No encontrado');
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => console.log(`Frentazo funcionando en http://localhost:${PORT}/`));
}

module.exports = { server };
