/* =========================================================
   IELTS Reading Test Lab — Static Web Server + Scores API
   Port: 6868 (override via PORT env var)
   Zero-dependency Node.js server
   ========================================================= */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 6868;
const ROOT_DIR = __dirname;
const SCORES_FILE = path.join(ROOT_DIR, 'scores.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function readScores() {
  try {
    if (!fs.existsSync(SCORES_FILE)) return [];
    const raw = fs.readFileSync(SCORES_FILE, 'utf8').trim();
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Error reading scores.json:', err.message);
    return [];
  }
}

function writeScores(scores) {
  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2), 'utf8');
}

function sendJSON(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function collectRequestBody(req, maxBytes = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleApi(req, res, pathname) {
  // GET /api/health
  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJSON(res, 200, { ok: true, port: PORT, count: readScores().length });
  }

  // GET /api/scores
  if (pathname === '/api/scores' && req.method === 'GET') {
    return sendJSON(res, 200, readScores());
  }

  // POST /api/scores
  if (pathname === '/api/scores' && req.method === 'POST') {
    try {
      const raw = await collectRequestBody(req);
      const record = JSON.parse(raw);
      if (!record || typeof record !== 'object') {
        return sendJSON(res, 400, { error: 'Dữ liệu điểm không hợp lệ.' });
      }
      const testerName = String(record.testerName || '').trim() || 'Ẩn danh';
      const entry = Object.assign({}, record, {
        id: record.id || ('att-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7)),
        testerName,
        savedAt: new Date().toISOString()
      });
      const scores = readScores();
      const idx = scores.findIndex((s) => s.id === entry.id);
      if (idx >= 0) scores[idx] = entry;
      else scores.unshift(entry);
      writeScores(scores);
      return sendJSON(res, 201, entry);
    } catch (err) {
      return sendJSON(res, 400, { error: 'Không thể lưu điểm: ' + err.message });
    }
  }

  // DELETE /api/scores
  if (pathname === '/api/scores' && req.method === 'DELETE') {
    writeScores([]);
    return sendJSON(res, 200, { ok: true });
  }

  // PATCH or DELETE /api/scores/:id
  const idMatch = pathname.match(/^\/api\/scores\/([^/]+)$/);
  if (idMatch) {
    const id = decodeURIComponent(idMatch[1]);
    const scores = readScores();
    const idx = scores.findIndex((s) => s.id === id);
    if (idx < 0) return sendJSON(res, 404, { error: 'Không tìm thấy lượt làm bài.' });

    if (req.method === 'PATCH') {
      try {
        const raw = await collectRequestBody(req);
        const body = JSON.parse(raw);
        const newName = String(body.testerName || '').trim();
        if (!newName) {
          return sendJSON(res, 400, { error: 'Tên người test không được để trống.' });
        }
        scores[idx].testerName = newName;
        writeScores(scores);
        return sendJSON(res, 200, scores[idx]);
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    if (req.method === 'DELETE') {
      scores.splice(idx, 1);
      writeScores(scores);
      return sendJSON(res, 200, { ok: true });
    }
  }

  return sendJSON(res, 404, { error: 'API endpoint không tồn tại.' });
}

function serveStatic(req, res, pathname) {
  let reqPath = pathname === '/' ? '/index.html' : pathname;
  reqPath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT_DIR, reqPath);

  // Prevent directory traversal outside ROOT_DIR
  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  if (pathname.startsWith('/api/')) {
    handleApi(req, res, pathname);
  } else {
    serveStatic(req, res, pathname);
  }
});

server.listen(PORT, () => {
  console.log(`IELTS Reading Test Lab đang chạy tại: http://localhost:${PORT}`);
  console.log(`Lưu điểm người test tại: ${SCORES_FILE}`);
});
