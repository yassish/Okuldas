/*
 * Okuldaş prototipi için küçük sunucu.
 * - prototype/ klasörünü statik olarak sunar
 * - /api/chat üzerinden Gemini'ye istek atar (API anahtarı sunucuda kalır)
 * - anahtar yoksa 503 döner, ön yüz demo yanıtlarına geri düşer
 *
 * Çalıştırma:
 *   1) Bu dosyanın yanına .env koy:  GEMINI_API_KEY=...
 *   2) node server.js
 *   3) http://localhost:8787
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'prototype');
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

// --- basit .env okuma (bağımlılık yok) ---
function loadEnvFile() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnvFile();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const SYSTEM_PROMPT = [
  'Sen Okuldaş adlı okul geri bildirim uygulamasının yapay zekâ yardımcısısın.',
  'Amacın öğrencilerin ve okul ekibinin fikirlerini netleştirmesine yardım etmek.',
  'Her zaman Türkçe ve sade bir dille, en fazla 3-4 kısa cümleyle yanıt ver.',
  'Öğrenciye fikrini şu sırayla anlatmasını önerebilirsin: hangi durum, kimleri etkiliyor, şu an nasıl çözülüyor, öneri ne.',
  'Gönderilerin her zaman anonim olduğunu hatırlat; kişi adı, telefon, adres gibi kişisel bilgi eklememesini söyle.',
  'Okul hakkında uydurma veri, sayı veya karar üretme. Gerçek okul kayıtlarına erişimin yok.',
  'Okul ekibi için anket sorusu taslağı veya ortak tema özeti önerebilirsin; kararın yetkili kişide olduğunu belirt.',
  'Tıbbi, hukuki veya psikolojik kriz durumlarında rehberlik birimine yönlendir; teşhis koyma.'
].join(' ');

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function askGemini(role, messages) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    const err = new Error('missing_key');
    err.code = 'missing_key';
    throw err;
  }

  const contents = messages
    .filter((m) => m && typeof m.content === 'string' && m.content.trim())
    .slice(-12)
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content.trim().slice(0, 2000) }]
    }));

  if (!contents.length) {
    const err = new Error('empty');
    err.code = 'empty';
    throw err;
  }

  const roleHint = role === 'teacher'
    ? 'Şu an okul ekibi (öğretmen/rehberlik/yönetim) ile konuşuyorsun.'
    : 'Şu an bir öğrenciyle konuşuyorsun.';

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': key
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: `${SYSTEM_PROMPT} ${roleHint}` }] },
      contents,
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 320
      }
    }),
    signal: AbortSignal.timeout(30000)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.error?.message || `Gemini HTTP ${response.status}`;
    const err = new Error(message);
    err.code = 'upstream';
    err.status = response.status;
    throw err;
  }

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts.map((p) => p.text || '').join('').trim();
  if (!text) {
    const err = new Error('empty_response');
    err.code = 'empty_response';
    throw err;
  }
  return text;
}

async function handleApi(req, res) {
  const origin = req.headers.origin;
  const allowed = origin === 'null' || origin === `http://localhost:${PORT}` || origin === `http://127.0.0.1:${PORT}`;
  if (allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    const ai = Boolean(process.env.GEMINI_API_KEY);
    return sendJson(res, 200, { ai, model: ai ? MODEL : null });
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return sendJson(res, 400, { error: 'Geçersiz istek gövdesi.' });
    }

    const role = body?.role === 'teacher' ? 'teacher' : 'student';
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    if (!messages.length) return sendJson(res, 400, { error: 'Mesaj yok.' });

    try {
      const reply = await askGemini(role, messages);
      return sendJson(res, 200, { reply, model: MODEL });
    } catch (err) {
      if (err.code === 'missing_key') {
        return sendJson(res, 503, { error: 'Sunucuda GEMINI_API_KEY tanımlı değil.' });
      }
      if (err.code === 'empty') {
        return sendJson(res, 400, { error: 'Mesaj boş.' });
      }
      console.error('[chat]', err.code || '', err.message);
      return sendJson(res, 502, { error: 'Yapay zekâ yanıtı alınamadı.' });
    }
  }

  return sendJson(res, 404, { error: 'Bulunamadı.' });
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relative = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.normalize(path.join(PUBLIC_DIR, relative));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Yasak');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Bulunamadı');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if ((req.url || '').startsWith('/api/')) {
    handleApi(req, res).catch((err) => {
      console.error('[server]', err);
      sendJson(res, 500, { error: 'Sunucu hatası.' });
    });
    return;
  }
  serveStatic(req, res);
});

server.listen(PORT, HOST, () => {
  const ai = Boolean(process.env.GEMINI_API_KEY);
  console.log('');
  console.log('  Okuldaş prototipi çalışıyor:  http://' + HOST + ':' + PORT);
  console.log('  Yapay zekâ: ' + (ai ? 'Gemini bağlı (' + MODEL + ')' : 'kapalı (demo yanıtlar) — .env dosyasına GEMINI_API_KEY ekleyin'));
  console.log('');
});
