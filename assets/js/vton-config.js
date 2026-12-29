/* ==========================================================================
   PrimeBazaar Public Virtual Try-On Configuration (ZERO SECRETS!)
   --------------------------------------------------------------------------
   Paste ONLY your deployed Cloudflare Worker HTTPS URL below after running:
     cd worker && npx wrangler secret put FASHN_API_KEY && npx wrangler deploy

   NEVER put your private FASHN API key in this file or any frontend JS file!
   Leave workerUrl empty ('') until deployed so the UI shows setup steps
   honestly instead of faking AI results.
   ========================================================================== */
(function (global) {
  'use strict';

  global.PB = global.PB || {};
  global.PB.VTON_CONFIG = {
    workerUrl: '',            // e.g. 'https://primebazaar-vton-proxy.<subdomain>.workers.dev'
    provider: 'fashn',
    modelName: 'tryon-v1.6',  // 1 credit ($0.075) per completed output; failed jobs = 0 credits
    mode: 'balanced',         // 'performance' (~7s) | 'balanced' (~10s) | 'quality' (~19s)
    pollIntervalMs: 2000,
    maxPollMs: 90000
  };
})(window);
