/* ==========================================================================
   PrimeBazaar FASHN AI Virtual Try-On Service Adapter (PB.VTONService)
   --------------------------------------------------------------------------
   Connects the static GitHub Pages frontend to the Cloudflare Worker proxy
   (`worker/src/index.js`) which holds `FASHN_API_KEY` securely as a secret.

   Official FASHN AI v1 workflow (https://docs.fashn.ai/):
     - Submit: POST {workerUrl}/api/tryon   -> { id, status: "starting" }
     - Poll:   GET  {workerUrl}/api/status/{id}
               states: starting -> in_queue -> processing -> completed | failed
     - Output: output[0] (actual generated HTTPS image URL from FASHN CDN)

   STRICT HONESTY:
     - Never returns a static model photo, CSS overlay, or mock image as an
       AI-generated result.
     - If `workerUrl` is empty or unconfigured, reports `not_configured` clearly.
     - Uses AbortController cancellation so switching outfits immediately drops
       any stale in-flight poll and never displays a previous garment.
   ========================================================================== */
(function (global) {
  'use strict';

  global.PB = global.PB || {};

  // Public runtime settings loaded from assets/js/vton-config.js (zero secrets!)
  function getConfig() {
    const cfg = global.PB.VTON_CONFIG || {};
    return {
      workerUrl: String(cfg.workerUrl || '').trim().replace(/\/+$/, ''),
      provider: String(cfg.provider || 'fashn'),
      modelName: String(cfg.modelName || 'tryon-v1.6'),
      mode: ['performance', 'balanced', 'quality'].includes(cfg.mode) ? cfg.mode : 'balanced',
      pollIntervalMs: Math.max(1000, Number(cfg.pollIntervalMs) || 2000),
      maxPollMs: Math.max(15000, Number(cfg.maxPollMs) || 90000)
    };
  }

  // Verified catalog studio model photos (NOT fake AI try-on outputs — strictly the actual
  // photographed product image, e.g. model-fitting-alt.jpg IS prod-fashion-01).
  const TRYON_LOOKS = {
    'prod-fashion-01': {
      gender: 'female',
      category: 'overall',
      baseColorOnly: true,
      verified: true,
      src: 'assets/images/model-fitting-alt.jpg',
      source: 'catalog-model-photo'
    }
  };

  // In-memory session cache only (never persists personal photos in localStorage!)
  const resultCache = new Map();
  let activeController = null;
  let activeRequestSeq = 0;

  // Map PrimeBazaar product metadata -> internal category & exact FASHN v1.6 category
  function mapVtonCategory(product) {
    if (!product) return 'upper_body';
    if (product.tryonCategory && /^(dresses|upper_body|lower_body|overall)$/.test(product.tryonCategory)) {
      return product.tryonCategory;
    }
    const slot = String(product.garmentSlot || '').toLowerCase();
    const type = String(product.garmentType || '').toLowerCase();
    if (slot === 'dress' || /\b(dress|gown|frock|skirt|maxi|midi|sheath|tartan|chambray)\b/i.test(type)) return 'dresses';
    if (slot === 'bottom' || /\b(trouser|trousers|pant|pants|jogger|joggers|jean|jeans|shorts)\b/i.test(type)) return 'lower_body';
    if (slot === 'full' || /\b(set|suit|jumpsuit|romper)\b/i.test(type)) return 'overall';
    return 'upper_body';
  }

  // Exact FASHN tryon-v1.6 category values: "auto" | "tops" | "bottoms" | "one-pieces"
  function mapFashnCategory(product) {
    const internal = mapVtonCategory(product);
    if (internal === 'dresses') return 'one-pieces';
    if (internal === 'lower_body') return 'bottoms';
    if (internal === 'upper_body') return 'tops';
    return 'auto';
  }

  // Exact FASHN garment_photo_type values: "auto" | "flat-lay" | "model"
  function mapGarmentPhotoType(product, hasCutout) {
    if (!product) return 'auto';
    if (product.id === 'prod-fashion-01' || product.id === 'prod-fashion-03' || product.id === 'prod-fashion-08') {
      return 'model';
    }
    if (hasCutout) return 'flat-lay';
    return 'auto';
  }

  function getTryonLook(productId) {
    return TRYON_LOOKS[productId] || null;
  }

  function getStatus() {
    const cfg = getConfig();
    return {
      apiConfigured: Boolean(cfg.workerUrl),
      workerUrl: cfg.workerUrl,
      provider: cfg.provider,
      modelName: cfg.modelName,
      mode: cfg.mode
    };
  }

  function configure(opts) {
    global.PB.VTON_CONFIG = Object.assign({}, getConfig(), opts || {});
    return getStatus();
  }

  function cancelPending() {
    activeRequestSeq += 1;
    if (activeController) {
      try { activeController.abort(); } catch (_err) {}
      activeController = null;
    }
  }

  // Fast non-cryptographic fingerprint so cache keys distinguish uploaded photos
  // without storing raw base64 strings as Map keys.
  function fingerprintString(str) {
    let h = 2166136261;
    const s = String(str || '');
    const step = Math.max(1, Math.floor(s.length / 2048));
    for (let i = 0; i < s.length; i += step) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `${s.length}-${(h >>> 0).toString(36)}`;
  }

  function makeCacheKey(product, colorName, photoDataUri, modeName) {
    const pid = product ? product.id : 'none';
    const col = colorName || 'default';
    return `${pid}|${col}|${modeName || 'balanced'}|${fingerprintString(photoDataUri)}`;
  }

  function delay(ms, signal) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => {
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      function onAbort() {
        clearTimeout(t);
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      }
      if (signal) {
        if (signal.aborted) return onAbort();
        signal.addEventListener('abort', onAbort, { once: true });
      }
    });
  }

  // Health check against deployed Cloudflare Worker (0 FASHN credits!)
  async function checkWorkerHealth() {
    const cfg = getConfig();
    if (!cfg.workerUrl) {
      return { reachable: false, configured: false, reason: 'No workerUrl set in assets/js/vton-config.js' };
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(`${cfg.workerUrl}/api/health`, { method: 'GET', signal: ctrl.signal });
      clearTimeout(timer);
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) return { reachable: false, configured: false, reason: `HTTP ${res.status}` };
      return {
        reachable: true,
        configured: Boolean(data.configured),
        model: data.model || cfg.modelName,
        provider: data.provider || cfg.provider,
        reason: data.configured ? 'Connected' : 'Worker reachable, but FASHN_API_KEY secret is not set'
      };
    } catch (err) {
      return { reachable: false, configured: false, reason: err && err.message ? err.message : 'Network error' };
    }
  }

  /**
   * Run a REAL asynchronous FASHN AI tryon-v1.6 generation through the Cloudflare Worker.
   * NEVER falls back to static model images, CSS overlays, or mock results.
   */
  async function runFashnTryOn(req, onProgress) {
    cancelPending();
    const seq = activeRequestSeq;
    const cfg = getConfig();
    const product = req.product;
    const fashnCategory = mapFashnCategory(product);
    const garmentPhotoType = mapGarmentPhotoType(product, Boolean(req.hasCutout));

    if (!cfg.workerUrl) {
      return {
        mode: 'not_configured',
        category: fashnCategory,
        message: 'FASHN AI Worker endpoint is not configured yet. Deploy worker/ and set workerUrl in assets/js/vton-config.js (zero API keys in frontend).'
      };
    }

    if (req.consent !== true) {
      return { mode: 'error', code: 'ConsentRequired', category: fashnCategory, message: 'Please confirm consent before processing your photograph.' };
    }

    if (!req.personDataUri || !req.garmentDataUri) {
      return { mode: 'error', code: 'MissingImages', category: fashnCategory, message: 'Both a customer photograph and a selected garment image are required.' };
    }

    const runMode = req.mode && ['performance', 'balanced', 'quality'].includes(req.mode) ? req.mode : cfg.mode;
    const cacheKey = makeCacheKey(product, req.colorName, req.personDataUri, runMode);
    if (!req.forceRefresh && resultCache.has(cacheKey)) {
      const cached = resultCache.get(cacheKey);
      return Object.assign({}, cached, { fromCache: true });
    }

    const ctrl = new AbortController();
    activeController = ctrl;
    const startedAt = Date.now();

    try {
      if (onProgress) onProgress({ stage: 'submitting', message: 'Sending request securely to FASHN Worker...' });

      const startRes = await fetch(`${cfg.workerUrl}/api/tryon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consent: true,
          model_image: req.personDataUri,
          garment_image: req.garmentDataUri,
          category: fashnCategory,
          garment_photo_type: garmentPhotoType,
          mode: runMode,
          product_id: product ? product.id : '',
          color: req.colorName || ''
        }),
        signal: ctrl.signal
      });

      const startData = await startRes.json().catch(() => null);
      if (seq !== activeRequestSeq) return { mode: 'stale', stale: true };

      if (!startRes.ok || !startData || !startData.id) {
        return {
          mode: 'error',
          code: (startData && startData.code) || `HTTP_${startRes.status}`,
          status: startRes.status,
          category: fashnCategory,
          message: (startData && startData.message) || `Failed to start FASHN try-on (HTTP ${startRes.status}).`
        };
      }

      const jobId = String(startData.id);
      if (onProgress) onProgress({ stage: 'starting', jobId, message: `Job queued (${jobId.slice(0, 8)}…) — waiting for FASHN AI…` });

      // Asynchronous status polling (0 credits per poll)
      while (Date.now() - startedAt < cfg.maxPollMs) {
        await delay(cfg.pollIntervalMs, ctrl.signal);
        if (seq !== activeRequestSeq) return { mode: 'stale', stale: true };

        const pollRes = await fetch(`${cfg.workerUrl}/api/status/${encodeURIComponent(jobId)}`, {
          method: 'GET',
          signal: ctrl.signal
        });
        const pollData = await pollRes.json().catch(() => null);
        if (seq !== activeRequestSeq) return { mode: 'stale', stale: true };

        if (!pollRes.ok || !pollData) {
          return {
            mode: 'error',
            jobId,
            code: (pollData && pollData.code) || `HTTP_${pollRes.status}`,
            category: fashnCategory,
            message: (pollData && pollData.message) || `Status check failed (HTTP ${pollRes.status}).`
          };
        }

        const st = String(pollData.status || 'processing');
        if (st === 'starting' || st === 'in_queue' || st === 'processing') {
          const secs = Math.round((Date.now() - startedAt) / 1000);
          const label = st === 'in_queue'
            ? `In queue (${secs}s) — FASHN AI`
            : `Generating outfit (${secs}s) — ${fashnCategory}`;
          if (onProgress) onProgress({ stage: st, jobId, elapsedSec: secs, message: label });
          continue;
        }

        if (st === 'completed') {
          const outUrl = Array.isArray(pollData.output) && pollData.output[0] ? String(pollData.output[0]) : '';
          if (!outUrl || !/^(https:\/\/|data:image\/)/i.test(outUrl)) {
            return {
              mode: 'error',
              jobId,
              code: 'EmptyOutput',
              category: fashnCategory,
              message: 'FASHN reported completion but returned no output image URL.'
            };
          }
          const result = {
            mode: 'api_live',
            jobId,
            src: outUrl,
            category: fashnCategory,
            garmentPhotoType,
            runMode,
            modelName: cfg.modelName,
            elapsedSec: Math.round((Date.now() - startedAt) / 1000),
            cacheKey
          };
          resultCache.set(cacheKey, result);
          return result;
        }

        // st === 'failed' (0 credits charged by FASHN!)
        const errInfo = pollData.error;
        const errMsg = (errInfo && typeof errInfo === 'object' && errInfo.message)
          ? errInfo.message
          : (typeof errInfo === 'string' ? errInfo : 'Generation failed on FASHN AI (0 credits charged).');
        const errCode = (errInfo && typeof errInfo === 'object' && errInfo.name) ? errInfo.name : 'GenerationFailed';
        return {
          mode: 'error',
          jobId,
          code: errCode,
          category: fashnCategory,
          message: errMsg
        };
      }

      return {
        mode: 'error',
        code: 'Timeout',
        category: fashnCategory,
        message: `Generation timed out after ${Math.round(cfg.maxPollMs / 1000)}s. Please retry.`
      };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { mode: 'stale', stale: true };
      }
      return {
        mode: 'error',
        code: 'NetworkError',
        category: fashnCategory,
        message: `Could not reach Cloudflare Worker (${err && err.message ? err.message : 'network error'}). Check workerUrl & CORS ALLOWED_ORIGINS.`
      };
    } finally {
      if (activeController === ctrl) activeController = null;
    }
  }

  function clearResultCache() {
    resultCache.clear();
  }

  global.PB.VTONService = {
    TRYON_LOOKS,
    getConfig,
    getStatus,
    configure,
    mapVtonCategory,
    mapFashnCategory,
    mapGarmentPhotoType,
    getTryonLook,
    checkWorkerHealth,
    cancelPending,
    runFashnTryOn,
    clearResultCache
  };
})(window);
