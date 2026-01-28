import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;

    // Handle clean URLs (without .html extension)
    if (req.url === '/catalogo') filePath = '/catalogo.html';

    // Remove query strings
    filePath = filePath.split('?')[0];

    // Serve .well-known files from public folder (for ACME/SSL verification)
    let fullPath;
    if (filePath.startsWith('/.well-known/')) {
        fullPath = path.join(__dirname, 'public', filePath);
    } else {
        fullPath = path.join(__dirname, filePath);
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'text/plain';

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Arquivo não encontrado</h1>');
            } else {
                res.writeHead(500);
                res.end('Erro interno do servidor');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`
🧁 DoceSabor - Servidor Local
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 App:      http://localhost:${PORT}/
📱 Catálogo: http://localhost:${PORT}/catalogo.html
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Pressione Ctrl+C para parar o servidor
    `);
});
