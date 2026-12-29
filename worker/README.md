# PrimeBazaar — FASHN AI Cloudflare Worker Setup & Pricing Guide

PrimeBazaar is deployed as a **static frontend on GitHub Pages** (`HTML`, `CSS`, `Vanilla JS`). Because browsers cannot safely hold private API keys, this folder contains a **single stateless Cloudflare Worker** (`src/index.js`) that keeps `FASHN_API_KEY` securely in Cloudflare Secrets and forwards authenticated try-on requests to **FASHN AI v1** (`https://docs.fashn.ai/`).

---

## 1. FASHN AI Account, Pricing & Credit Transparency

Per official FASHN API documentation (`https://docs.fashn.ai/`):

| Item | Details |
| --- | --- |
| **Pricing Model** | Pay-as-you-go (no required monthly subscription) |
| **Unit Cost** | **$0.075 per credit** |
| **Minimum Top-Up** | **$7.50 for 100 credits** (valid for 12 months) |
| **Virtual Try-On (`tryon-v1.6`)** | **1 credit per output image** (`$0.075` per generated result) |
| **Failed Predictions** | **0 credits** (failed jobs are not charged) |
| **Status Polling (`GET /v1/status/{id}`)** | **0 credits** |
| **Health / Balance Checks (`GET /v1/credits`)** | **0 credits** |
| **Output Resolution (`tryon-v1.6`)** | Native `864 × 1296` |
| **Typical Speed** | `performance` (~7s) · `balanced` (~10s, default) · `quality` (~19s) |
| **Base64 Privacy** | FASHN stores base64 inputs privately during processing and deletes them automatically after the job ends |

> **Important:** No paid API requests are made until **you** create a FASHN account, purchase credits, deploy the Worker, configure `FASHN_API_KEY`, and click **Try On with FASHN AI**.

### Account Setup Steps
1. Sign up at [https://app.fashn.ai/](https://app.fashn.ai/) and open **API / Billing**.
2. Purchase a credit pack (minimum `$7.50` / 100 credits).
3. Create an API key and store it safely — **do NOT paste it into any file in this repository**.

---

## 2. Deploy the Cloudflare Worker (Free Tier Compatible)

Requirements: Node.js (`npm`/`npx`) installed locally and a free Cloudflare account.

```bash
cd worker
npx wrangler login
npx wrangler secret put FASHN_API_KEY
# Paste your FASHN API key when prompted (stored encrypted in Cloudflare, never in Git)

npx wrangler deploy
```

Wrangler will print your deployed Worker URL, e.g.:
```text
https://primebazaar-vton-proxy.<your-subdomain>.workers.dev
```

### Verify Deployment (0 credits)
Open in your browser or run:
```bash
curl https://primebazaar-vton-proxy.<your-subdomain>.workers.dev/api/health
```
Expected response:
```json
{ "ok": true, "provider": "fashn", "model": "tryon-v1.6", "configured": true }
```

### Update Allowed Origins (CORS)
Edit `ALLOWED_ORIGINS` in [wrangler.toml](wrangler.toml) so it includes your exact published GitHub Pages origin (e.g. `https://mr-codershub.github.io`) and any local preview origin you use (e.g. `http://127.0.0.1:5500`), then re-run `npx wrangler deploy`.

---

## 3. Connect the GitHub Pages Frontend (No Secret!)

Open [assets/js/vton-config.js](../assets/js/vton-config.js) and set **only** the public Worker URL:

```js
window.PB.VTON_CONFIG = {
  workerUrl: 'https://primebazaar-vton-proxy.<your-subdomain>.workers.dev',
  provider: 'fashn',
  modelName: 'tryon-v1.6',
  mode: 'balanced',
  pollIntervalMs: 2000,
  maxPollMs: 90000
};
```

Commit and push `assets/js/vton-config.js` to GitHub Pages. No secret is exposed.

---

## 4. Production Security Hardening (Recommended)

- This Worker includes: strict `ALLOWED_ORIGINS` CORS, `no-store` cache headers, explicit `consent: true` check, base64/HTTPS image validation, SSRF private-IP blocking, job ID regex check, timeouts, and basic in-memory per-IP soft rate limits (`10` try-ons/min, `60` status polls/min).
- For a high-traffic public store, enable **Cloudflare Rate Limiting Rules** and/or **Cloudflare Turnstile** in front of `POST /api/tryon` so automated bots cannot drain your FASHN credits.
- Never commit `.dev.vars`, `.env`, or API keys to Git.

---

## 5. Real-World Acceptance Test Checklist

After deploying and connecting `workerUrl`, test on `pages/fitting-room.html`:

1. Upload a clear, front-facing, well-lit customer photo (JPEG/PNG/WebP ≤ 8 MB) and tick consent.
2. Select a **long dress** (e.g. `prod-fsh-16` or `prod-fsh-20`) → click **Try On with FASHN AI** → confirm the customer photo is used and the full dress renders cleanly (`category: "one-pieces"`).
3. Select a **shirt dress** (`prod-fashion-03`) → generate again → confirm the new result replaces the previous dress completely.
4. Select a **shirt** (`prod-fsh-10` or `prod-fsh-13`, `category: "tops"`), a **top** (`prod-fsh-29`, `category: "tops"`), and **trousers** (`prod-fashion-08`, `category: "bottoms"`).
5. Test **Before / After** toggle, **Change Outfit**, **Retry / Generate Another**, **Add to Bag**, **Replace Photo**, and **Remove Photo**.
6. Test error states (remove consent, invalid file type, file > 8 MB, out-of-credits or offline Worker).
