/**
 * PrimeBazaar — Minimal Stateless Cloudflare Worker Proxy for FASHN AI v1
 * --------------------------------------------------------------------------
 * Keeps FASHN_API_KEY strictly in Cloudflare Worker Secrets so a static
 * GitHub Pages frontend never exposes private credentials.
 *
 * Official FASHN API v1 endpoints used (https://docs.fashn.ai/):
 *   POST https://api.fashn.ai/v1/run         (model_name: "tryon-v1.6")
 *   GET  https://api.fashn.ai/v1/status/{id}
 *
 * Routes exposed by this Worker:
 *   GET  /api/health      -> { ok, provider, model, configured }  (0 credits)
 *   POST /api/tryon       -> validates consent & inputs, submits job to FASHN
 *   GET  /api/status/:id  -> polls FASHN prediction status (0 credits)
 *
 * Privacy:
 *   - Does NOT store, cache, or log customer photos or base64 payloads.
 *   - Sets Cache-Control: no-store on all responses.
 *   - Requires explicit consent: true on POST /api/tryon.
 */

const FASHN_BASE = 'https://api.fashn.ai/v1';
const ALLOWED_CATEGORIES = new Set(['auto', 'tops', 'bottoms', 'one-pieces']);
const ALLOWED_PHOTO_TYPES = new Set(['auto', 'flat-lay', 'model']);
const ALLOWED_MODES = new Set(['performance', 'balanced', 'quality']);
const JOB_ID_RE = /^[a-zA-Z0-9_-]{8,128}$/;
const DATA_IMAGE_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/;

// Best-effort per-isolate soft rate limiting (for hard global protection,
// add a Cloudflare WAF Rate Limiting rule and/or Turnstile in dashboard).
const rateBuckets = new Map();

function checkRateLimit(key, maxHits, windowMs) {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= maxHits) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function parseAllowedOrigins(env) {
  const raw = String(env.ALLOWED_ORIGINS || '').trim();
  if (!raw) return [];
  return raw.split(',').map(s => s.trim().replace(/\/+$/, '')).filter(Boolean);
}

function corsHeadersFor(request, env) {
  const origin = (request.headers.get('Origin') || '').replace(/\/+$/, '');
  const allowed = parseAllowedOrigins(env);
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Referrer-Policy': 'no-referrer'
  };
  if (origin && allowed.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return { headers, originAllowed: !origin || allowed.includes(origin) };
}

function jsonResponse(payload, status, corsHeaders) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, corsHeaders)
  });
}

function isValidImageInput(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  const v = value.trim();
  if (DATA_IMAGE_RE.test(v)) return true;
  if (v.startsWith('https://')) {
    try {
      const u = new URL(v);
      const host = u.hostname.toLowerCase();
      // Guard against private/loopback hosts (SSRF defense)
      if (host === 'localhost' || host === '127.0.0.1' || host === '::1' ||
          /^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
          host.endsWith('.local') || host.endsWith('.internal')) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, Object.assign({}, options, { signal: ctrl.signal }));
  } finally {
    clearTimeout(timer);
  }
}

function mapFashnError(status, body) {
  const errObj = body && (body.error || body);
  const name = (typeof errObj === 'object' && errObj && errObj.name) ? String(errObj.name) : '';
  const msg = (typeof errObj === 'object' && errObj && errObj.message)
    ? String(errObj.message)
    : (typeof errObj === 'string' ? errObj : `FASHN API error (HTTP ${status})`);

  if (status === 401 || name === 'UnauthorizedAccess') {
    return { status: 502, code: 'UnauthorizedAccess', message: 'Server FASHN API key is invalid or missing. Check Cloudflare Worker secret FASHN_API_KEY.' };
  }
  if (status === 429 && name === 'OutOfCredits') {
    return { status: 402, code: 'OutOfCredits', message: 'FASHN API account is out of credits. Top up credits in the FASHN dashboard to continue.' };
  }
  if (status === 429 && name === 'ConcurrencyLimitExceeded') {
    return { status: 429, code: 'ConcurrencyLimitExceeded', message: 'Too many simultaneous try-on jobs running. Wait a few seconds and retry.' };
  }
  if (status === 429) {
    return { status: 429, code: name || 'RateLimitExceeded', message: 'FASHN API rate limit reached. Please wait a moment and try again.' };
  }
  if (status === 400 || status === 422) {
    return { status: 400, code: name || 'BadRequest', message: msg || 'Invalid image or garment parameters.' };
  }
  if (status === 404) {
    return { status: 404, code: 'NotFound', message: 'Try-on job or endpoint not found.' };
  }
  return { status: 502, code: name || 'UpstreamError', message: msg || 'FASHN AI service returned an error. Please retry.' };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { headers: cors, originAllowed } = corsHeadersFor(request, env);

    if (request.method === 'OPTIONS') {
      return originAllowed
        ? new Response(null, { status: 204, headers: cors })
        : jsonResponse({ error: 'Origin not allowed' }, 403, cors);
    }

    if (!originAllowed) {
      return jsonResponse({ error: 'OriginNotAllowed', message: 'Caller origin is not listed in ALLOWED_ORIGINS.' }, 403, cors);
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    const configured = Boolean(env.FASHN_API_KEY && String(env.FASHN_API_KEY).trim().length > 10);
    const modelName = String(env.FASHN_MODEL || 'tryon-v1.6').trim();

    // 1. Health check (0 credits, never reveals secret)
    if (request.method === 'GET' && url.pathname === '/api/health') {
      return jsonResponse({ ok: true, provider: 'fashn', model: modelName, configured }, 200, cors);
    }

    // 2. Submit virtual try-on job (consumes 1 FASHN credit ONLY if completed; failed jobs = 0 credits)
    if (request.method === 'POST' && url.pathname === '/api/tryon') {
      if (!configured) {
        return jsonResponse({
          code: 'WorkerNotConfigured',
          message: 'FASHN_API_KEY secret is not configured on this Cloudflare Worker.'
        }, 503, cors);
      }

      const rl = checkRateLimit(`tryon:${clientIp}`, 10, 60_000);
      if (!rl.allowed) {
        return jsonResponse({
          code: 'ClientRateLimited',
          message: `Too many try-on requests. Please wait ${rl.retryAfterSec}s before trying again.`
        }, 429, Object.assign({ 'Retry-After': String(rl.retryAfterSec) }, cors));
      }

      const maxBytes = Math.max(1024 * 1024, Number(env.MAX_BODY_BYTES) || 10 * 1024 * 1024);
      const declaredLen = Number(request.headers.get('Content-Length') || 0);
      if (declaredLen > maxBytes) {
        return jsonResponse({ code: 'PayloadTooLarge', message: 'Request payload exceeds allowed size limit.' }, 413, cors);
      }

      let body;
      try {
        const text = await request.text();
        if (text.length > maxBytes) {
          return jsonResponse({ code: 'PayloadTooLarge', message: 'Request payload exceeds allowed size limit.' }, 413, cors);
        }
        body = JSON.parse(text);
      } catch {
        return jsonResponse({ code: 'InvalidJSON', message: 'Request body must be valid JSON.' }, 400, cors);
      }

      if (body.consent !== true) {
        return jsonResponse({ code: 'ConsentRequired', message: 'Explicit customer consent is required before processing a photo.' }, 400, cors);
      }

      const modelImage = body.model_image;
      const garmentImage = body.garment_image;
      if (!isValidImageInput(modelImage)) {
        return jsonResponse({ code: 'InvalidModelImage', message: 'Customer photo must be a valid JPEG, PNG, or WebP data URI or HTTPS URL.' }, 400, cors);
      }
      if (!isValidImageInput(garmentImage)) {
        return jsonResponse({ code: 'InvalidGarmentImage', message: 'Garment image must be a valid JPEG, PNG, or WebP data URI or HTTPS URL.' }, 400, cors);
      }

      const category = ALLOWED_CATEGORIES.has(body.category) ? body.category : 'auto';
      const garmentPhotoType = ALLOWED_PHOTO_TYPES.has(body.garment_photo_type) ? body.garment_photo_type : 'auto';
      const mode = ALLOWED_MODES.has(body.mode) ? body.mode : 'balanced';

      const fashnPayload = {
        model_name: modelName,
        inputs: {
          model_image: modelImage,
          garment_image: garmentImage,
          category,
          garment_photo_type: garmentPhotoType,
          mode
        }
      };

      try {
        const upstream = await fetchWithTimeout(`${FASHN_BASE}/run`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${env.FASHN_API_KEY}`
          },
          body: JSON.stringify(fashnPayload)
        }, 25_000);

        const data = await upstream.json().catch(() => null);
        if (!upstream.ok || !data || !data.id) {
          const mapped = mapFashnError(upstream.status || 502, data);
          return jsonResponse({ code: mapped.code, message: mapped.message }, mapped.status, cors);
        }

        return jsonResponse({
          id: String(data.id),
          status: 'starting',
          model: modelName,
          category,
          garment_photo_type: garmentPhotoType,
          mode
        }, 202, cors);
      } catch (err) {
        const isTimeout = err && err.name === 'AbortError';
        return jsonResponse({
          code: isTimeout ? 'Timeout' : 'NetworkError',
          message: isTimeout ? 'Request to FASHN AI timed out. Please retry.' : 'Could not reach FASHN AI service.'
        }, isTimeout ? 504 : 502, cors);
      }
    }

    // 3. Poll status (0 credits)
    if (request.method === 'GET' && url.pathname.startsWith('/api/status/')) {
      if (!configured) {
        return jsonResponse({ code: 'WorkerNotConfigured', message: 'FASHN_API_KEY secret is not configured.' }, 503, cors);
      }
      const rl = checkRateLimit(`status:${clientIp}`, 60, 60_000);
      if (!rl.allowed) {
        return jsonResponse({ code: 'ClientRateLimited', message: 'Status polling rate limited briefly.' }, 429, cors);
      }
      const jobId = url.pathname.slice('/api/status/'.length).trim();
      if (!JOB_ID_RE.test(jobId)) {
        return jsonResponse({ code: 'InvalidJobId', message: 'Prediction job ID format is invalid.' }, 400, cors);
      }

      try {
        const upstream = await fetchWithTimeout(`${FASHN_BASE}/status/${encodeURIComponent(jobId)}`, {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${env.FASHN_API_KEY}` }
        }, 15_000);

        const data = await upstream.json().catch(() => null);
        if (!upstream.ok || !data) {
          const mapped = mapFashnError(upstream.status || 502, data);
          return jsonResponse({ code: mapped.code, message: mapped.message }, mapped.status, cors);
        }

        return jsonResponse({
          id: String(data.id || jobId),
          status: String(data.status || 'processing'),
          output: Array.isArray(data.output) ? data.output : [],
          error: data.error || null
        }, 200, cors);
      } catch (err) {
        const isTimeout = err && err.name === 'AbortError';
        return jsonResponse({
          code: isTimeout ? 'Timeout' : 'NetworkError',
          message: isTimeout ? 'Status check timed out.' : 'Could not poll FASHN AI status.'
        }, isTimeout ? 504 : 502, cors);
      }
    }

    return jsonResponse({ code: 'NotFound', message: 'Route not found.' }, 404, cors);
  }
};
