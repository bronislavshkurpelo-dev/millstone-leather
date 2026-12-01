import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT_DIR, 'data');

const PORT = Number(process.env.PORT || 3000);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Millstone#SPb26';
const TOKEN_SECRET = process.env.TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

fs.mkdirSync(DATA_DIR, { recursive: true });
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function signToken() {
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: Date.now() + TOKEN_TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7);
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'admin' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function safeComparePassword(input, expected) {
  const a = crypto.createHash('sha256').update(String(input || '')).digest();
  const b = crypto.createHash('sha256').update(String(expected || '')).digest();
  return crypto.timingSafeEqual(a, b);
}

function parseBody(req, maxBytes = 10 * 1024 * 1024) {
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
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // Healthcheck
  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, service: 'millstone-api' });
  }

  // Server-side Admin Login
  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const body = await parseBody(req, 8192);
      if (safeComparePassword(body.password, ADMIN_PASSWORD)) {
        return sendJson(res, 200, { success: true, token: signToken() });
      }
      return sendJson(res, 401, { success: false, error: 'Неверный пароль администратора' });
    } catch {
      return sendJson(res, 400, { success: false, error: 'Некорректный запрос' });
    }
  }

  // Products GET (public)
  if (req.method === 'GET' && pathname === '/api/products') {
    const products = readJson(PRODUCTS_FILE, null);
    return sendJson(res, 200, { products });
  }

  // Products SAVE (protected)
  if (req.method === 'PUT' && pathname === '/api/products') {
    if (!verifyToken(req.headers.authorization)) {
      return sendJson(res, 401, { error: 'Требуется авторизация мастера' });
    }
    try {
      const body = await parseBody(req);
      if (!Array.isArray(body.products)) {
        return sendJson(res, 400, { error: 'Ожидается массив products' });
      }
      writeJson(PRODUCTS_FILE, body.products);
      return sendJson(res, 200, { ok: true, count: body.products.length });
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  // Reviews GET (public)
  if (req.method === 'GET' && pathname === '/api/reviews') {
    const reviews = readJson(REVIEWS_FILE, {});
    return sendJson(res, 200, { reviews });
  }

  // Reviews POST (public with validation)
  if (req.method === 'POST' && pathname === '/api/reviews') {
    try {
      const body = await parseBody(req, 16384);
      const { productId, author, city, rating, text } = body;
      if (!productId || !text || !String(text).trim()) {
        return sendJson(res, 400, { error: 'Заполните текст отзыва' });
      }
      const reviewsMap = readJson(REVIEWS_FILE, {});
      const key = String(productId);
      const entry = {
        id: `srv-${Date.now()}`,
        author: String(author || 'Покупатель').trim().slice(0, 60),
        city: String(city || 'Россия').trim().slice(0, 60),
        date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }),
        rating: Math.max(1, Math.min(5, Number(rating) || 5)),
        text: String(text).trim().slice(0, 800)
      };
      reviewsMap[key] = [entry, ...(reviewsMap[key] || [])];
      writeJson(REVIEWS_FILE, reviewsMap);
      return sendJson(res, 201, { ok: true, review: entry });
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  // Static files + SPA fallback from dist/
  if (req.method === 'GET' || req.method === 'HEAD') {
    const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
    let filePath = path.join(DIST_DIR, safeRel === '/' ? 'index.html' : safeRel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST_DIR, 'index.html');
    }
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(filePath).pipe(res);
    }
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Millstone server running on http://localhost:${PORT}`);
});
