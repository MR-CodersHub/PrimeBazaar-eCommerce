/* ==========================================================================
   PrimeBazaar AI Fitting Room Controller — Faithful Reference 4 ("RUSH") UI
   - Default: Photorealistic matching Girl & Boy studio base models seamlessly
     blended on cool-grey atelier stage + real transparent garment PNG overlays
     aligned to shoulder/waist/hip landmarks (garment-only color tint & size fit)
   - One-click toggle to interactive Three.js 3D parametric Boy/Girl mannequin
     (vertex-level body morphing + radial XS–XL garment shell ease + 360° drag)
   - Outfits only: redirects non-outfit product IDs back to product.html
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page !== 'fitting-room') return;
    PB.ensureOverlays();
    PB.syncHeaderCounts();
    PB.store.subscribe(() => PB.syncHeaderCounts());

    const requestedId = PB.getParam('id');
    const outfits = PB.store.getOutfits();

    // GUARD: Strictly fashion outfits only
    if (requestedId) {
      const target = PB.store.getProductById(requestedId);
      if (target && !target.isOutfit) {
        window.location.replace(`product.html?id=${encodeURIComponent(requestedId)}`);
        return;
      }
    }

    const M3D = PB.Mannequin3D || null;
    const CUTOUT_FILES = (M3D && M3D.CUTOUT_FILES) ? M3D.CUTOUT_FILES : {};

    const BASE_MODELS = {
      female: 'assets/images/models/rush-girl-base.jpg',
      male:   'assets/images/models/rush-boy-base.jpg'
    };

    const frState = PB.store.getState().fittingRoom || {};
    let gender = frState.gender === 'male' ? 'male' : 'female';

    let wornIds = (frState.wornIds || []).filter(id => outfits.some(o => o.id === id));
    if (requestedId && outfits.some(o => o.id === requestedId)) {
      const reqProd = outfits.find(o => o.id === requestedId);
      if (reqProd.gender === 'male' || reqProd.gender === 'female') gender = reqProd.gender;
      wornIds = [requestedId].concat(wornIds.filter(id => id !== requestedId)).slice(0, 3);
    } else if (!wornIds.length) {
      wornIds = ['prod-fsh-15', 'prod-fsh-13', 'prod-fsh-29'].filter(id => outfits.some(o => o.id === id));
    }
    let selectedId = requestedId && wornIds.includes(requestedId) ? requestedId : wornIds[0];

    const defaultP = (M3D && M3D.DEFAULT_PARAMS)
      ? M3D.DEFAULT_PARAMS
      : { female: { chest: 88, waist: 68, hips: 94, height: 168 }, male: { chest: 98, waist: 82, hips: 96, height: 178 } };

    let params = Object.assign({}, defaultP[gender], frState.params || {});
    let selections = Object.assign({}, frState.selections || {});

    const host3d = PB.qs('#fr-3d-host');
    const studioRig = PB.qs('#fr-studio-rig');
    const garmentOverlay = PB.qs('#fr-garment-overlay');
    const stage3d = (M3D && host3d) ? M3D.createStageController(host3d) : null;

    // Default to photorealistic RUSH studio model ('photo'); one click toggles '3d' parametric mannequin
    let mode = 'photo';
    let zoomLevel = 1;
    let viewIdx = 0; // 0 = model + try-on overlay, 1 = clean base model, 2 = isolated garment cutout
    let userPhotoUrl = null;
    let consentChecked = false;
    let hangerQuery = '';

    const modelImg = PB.qs('#fr-model-img');
    const modeBtn = PB.qs('#fr-mode-toggle');
    const loupeImg = PB.qs('#fr-loupe-img');
    const hotspotsEl = PB.qs('#fr-hotspots');
    const hangerRail = PB.qs('#fr-hanger-rail');
    const searchInput = PB.qs('#fr-hanger-search');
    const wornThumbs = PB.qs('#fr-worn-thumbs');
    const wornDetail = PB.qs('#fr-worn-detail');
    const addBagBtn = PB.qs('#fr-add-bag');
    const fitNote = PB.qs('#fr-fit-note');
    const backLink = PB.qs('#fr-back-link');
    const loadingEl = PB.qs('#fr-loading');
    const stageNotice = PB.qs('#fr-stage-notice');
    const genderBtns = PB.qsa('[data-fr-gender]');

    if (!stage3d && modeBtn) {
      modeBtn.disabled = true;
      modeBtn.title = 'WebGL unavailable on this browser';
    }

    function thumbFor(prod) {
      return CUTOUT_FILES[prod.id] || prod.image;
    }

    function recSizeFor(p, prod) {
      const g = (prod && (prod.gender === 'male' || prod.gender === 'female')) ? prod.gender : gender;
      if (M3D && M3D.recommendSize) return M3D.recommendSize(g, p, prod && prod.sizes);
      return 'M';
    }

    function ensureSelection(prod) {
      if (!selections[prod.id]) {
        selections[prod.id] = {
          color: (prod.colors && prod.colors[0]) ? prod.colors[0].name : 'Default',
          size: recSizeFor(params, prod)
        };
      } else if (prod.colors && prod.colors.length && !prod.colors.some(c => c.name === selections[prod.id].color)) {
        selections[prod.id].color = prod.colors[0].name;
      }
      return selections[prod.id];
    }

    function hexToRgb(hex) {
      const c = String(hex || '#AFC9D8').replace('#', '');
      const full = c.length === 3 ? c.split('').map(x => x + x).join('') : c.padEnd(6, '0').slice(0, 6);
      const n = parseInt(full, 16);
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;
      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
      }
      return { h, s, l };
    }

    // Isolated garment-only tint filter (never applied to human skin/hair/face!)
    function cutoutTint(prod, colorObj) {
      if (!CUTOUT_FILES[prod.id] || !prod.colors || !prod.colors[0] || !colorObj) return 'none';
      if (colorObj.name === prod.colors[0].name) return 'none';
      const b = hexToRgb(prod.colors[0].hex), t = hexToRgb(colorObj.hex);
      const bh = rgbToHsl(b.r, b.g, b.b), th = rgbToHsl(t.r, t.g, t.b);
      if (th.s < 0.08 && th.l < 0.28) return 'grayscale(0.95) brightness(0.62) contrast(1.15)';
      if (th.s < 0.08 && th.l > 0.78) return 'grayscale(0.8) brightness(1.18)';
      if (bh.s < 0.14) return `sepia(0.52) hue-rotate(${Math.round(th.h - 38)}deg) saturate(${Math.min(2.3, 1.1 + th.s).toFixed(2)}) brightness(${Math.max(0.62, Math.min(1.2, 0.65 + th.l * 0.55)).toFixed(2)})`;
      return `hue-rotate(${Math.round(((th.h - bh.h + 540) % 360) - 180)}deg) saturate(${Math.max(0.68, Math.min(1.5, 0.85 + (th.s - bh.s) * 0.8)).toFixed(2)}) brightness(${Math.max(0.68, Math.min(1.24, 0.96 + (th.l - bh.l) * 0.5)).toFixed(2)})`;
    }

    // Compute exact shoulder/torso/hem overlay geometry on the 832x1248 twin studio models
    function getOverlayPlacement(prod, g, sizeLabel) {
      const slot = prod.garmentSlot || 'top';
      const type = prod.garmentType || 'tshirt';
      const isMale = g === 'male';
      const sizeStep = { XS: -2, S: -1, M: 0, L: 1, XL: 2 }[sizeLabel] || 0;
      const wScale = 1 + sizeStep * 0.055;
      const hScale = 1 + sizeStep * 0.032;

      if (slot === 'dress') {
        const isLong = /(gown|summer-dress|gray-dress|sheath-dress)/i.test(type);
        const topPct = isMale ? 20.5 : 22.0;
        const baseW = isLong ? 42 : 46;
        const baseH = isLong ? 67 : 54;
        return {
          top: `${topPct}%`,
          width: `${(baseW * wScale).toFixed(1)}%`,
          height: `${(baseH * hScale).toFixed(1)}%`
        };
      }
      if (slot === 'bottom') {
        return {
          top: `${isMale ? 50.0 : 41.0}%`,
          width: `${((isMale ? 34 : 33) * wScale).toFixed(1)}%`,
          height: `${((isMale ? 41 : 49) * hScale).toFixed(1)}%`
        };
      }
      if (slot === 'full') {
        return {
          top: `${isMale ? 20.5 : 22.2}%`,
          width: `${((isMale ? 42 : 36) * wScale).toFixed(1)}%`,
          height: `${((isMale ? 68 : 66) * hScale).toFixed(1)}%`
        };
      }
      // Tops / Shirts / Jackets / Trench
      const isTrench = type === 'trench';
      const isShort = /(short-shirt|tshirt|graphic-tee|boatneck|raglan)/i.test(type);
      const topPct = isMale ? 20.4 : 22.4;
      const baseW = isMale ? (isShort ? 43 : 48) : (isShort ? 36 : 42);
      const baseH = isTrench ? 52 : (isMale ? 31.5 : 25.5);
      return {
        top: `${topPct}%`,
        width: `${(baseW * wScale).toFixed(1)}%`,
        height: `${(baseH * hScale).toFixed(1)}%`
      };
    }

    function getActive() {
      return outfits.find(o => o.id === selectedId) || outfits.find(o => wornIds.includes(o.id)) || null;
    }

    function flashLoading(msg) {
      loadingEl.classList.add('is-visible');
      const t = PB.qs('#fr-loading-text');
      if (t) t.textContent = msg || 'Updating preview...';
      setTimeout(() => loadingEl.classList.remove('is-visible'), 180);
    }

    function persist() {
      PB.store.saveFittingRoom({ gender, params, wornIds, selectedId, selections });
    }

    function updateGenderButtons() {
      genderBtns.forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.frGender === gender);
      });
    }

    function updateFitNote(active, sel) {
      if (!active || !sel || !M3D || !M3D.computeFitMetrics) {
        fitNote.textContent = '';
        return;
      }
      const m = M3D.computeFitMetrics(gender, params, sel.size, active.garmentSlot || 'top');
      const sign = m.primaryEase >= 0 ? '+' : '';
      const metricLabel = active.garmentSlot === 'bottom'
        ? `Waist ${m.garmentWaistCm} cm vs ${m.userWaistCm} cm`
        : `Chest ${m.garmentChestCm} cm vs ${m.userChestCm} cm`;
      fitNote.textContent = `Size ${m.size} · ${metricLabel} (${sign}${m.primaryEase} cm · ${m.label})`;
      fitNote.dataset.tone = m.tone;
    }

    function renderStage() {
      const active = getActive();
      const sel = active ? ensureSelection(active) : null;
      const colorObj = active ? ((active.colors || []).find(c => c.name === sel.color) || (active.colors && active.colors[0])) : null;
      if (backLink && active) backLink.href = `product.html?id=${encodeURIComponent(active.id)}`;
      if (active) loupeImg.src = PB.asset(active.fabricImage || active.image);
      updateFitNote(active, sel);
      updateGenderButtons();

      // Local user photo overrides both studio model & 3D strictly inside browser
      if (userPhotoUrl && consentChecked) {
        if (host3d) host3d.hidden = true;
        studioRig.hidden = false;
        studioRig.classList.remove('is-cutout-solo');
        modelImg.src = userPhotoUrl;
        modelImg.className = 'rush-studio-base is-uploaded';
        modelImg.style.transform = 'none';
        garmentOverlay.hidden = true;
        studioRig.style.transform = `scale(${zoomLevel.toFixed(3)})`;
        hotspotsEl.innerHTML = '';
        stageNotice.innerHTML = `<strong>Local preview only:</strong> Photo stays strictly inside your browser (never uploaded). Real AI warping requires a live VTON API.`;
        return;
      }

      if (mode === '3d' && stage3d) {
        host3d.hidden = false;
        studioRig.hidden = true;
        hotspotsEl.innerHTML = '';
        if (modeBtn) {
          modeBtn.textContent = '3D';
          modeBtn.setAttribute('aria-pressed', 'true');
        }
        stage3d.update({
          gender,
          params,
          entry: active ? { product: active, size: sel.size, colorObj } : null
        });
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Drag to rotate 360°. 3D mannequin morphs live with Chest/Waist/Hips/Height; sizes adjust garment ease independently.`;
        return;
      }

      // Default Studio Model mode (faithful to RUSH!)
      if (host3d) host3d.hidden = true;
      studioRig.hidden = false;
      if (modeBtn) {
        modeBtn.textContent = '3D';
        modeBtn.setAttribute('aria-pressed', 'false');
      }

      const hasCutout = active && Boolean(CUTOUT_FILES[active.id]);
      const step = viewIdx % 3;

      if (step === 2 && hasCutout) {
        // Isolated original garment cutout view
        studioRig.classList.add('is-cutout-solo');
        modelImg.src = PB.asset(CUTOUT_FILES[active.id]);
        modelImg.className = 'rush-studio-base is-solo-garment';
        modelImg.style.filter = cutoutTint(active, colorObj);
        garmentOverlay.hidden = true;
        studioRig.style.transform = `scale(${zoomLevel.toFixed(3)})`;
        hotspotsEl.innerHTML = '';
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Original garment cutout view (colour updates garment only). Click curved arrows for studio model.`;
        return;
      }

      // Clean twin Girl / Boy studio base model (exact RUSH aesthetic!)
      studioRig.classList.remove('is-cutout-solo');
      modelImg.src = PB.asset(BASE_MODELS[gender] || BASE_MODELS.female);
      modelImg.className = 'rush-studio-base';
      modelImg.style.filter = 'none';
      studioRig.style.transform = `scale(${zoomLevel.toFixed(3)})`;

      if (step === 0 && hasCutout) {
        // Overlay real transparent outfit PNG onto shoulders/torso/hips (garment-only tint & size fit!)
        const place = getOverlayPlacement(active, gender, sel.size);
        garmentOverlay.src = PB.asset(CUTOUT_FILES[active.id]);
        garmentOverlay.alt = active.name;
        garmentOverlay.hidden = false;
        garmentOverlay.style.top = place.top;
        garmentOverlay.style.width = place.width;
        garmentOverlay.style.height = place.height;
        garmentOverlay.style.filter = cutoutTint(active, colorObj) === 'none'
          ? 'drop-shadow(0 10px 18px rgba(23,25,28,0.16))'
          : `${cutoutTint(active, colorObj)} drop-shadow(0 10px 18px rgba(23,25,28,0.16))`;
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Studio ${gender === 'male' ? 'Boy' : 'Girl'} model with original outfit overlay (skin &amp; face never tinted). Toggle <strong>3D</strong> to morph body measurements.`;
      } else {
        // Pure clean studio base model (no overlay)
        garmentOverlay.hidden = true;
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Studio ${gender === 'male' ? 'Boy' : 'Girl'} base model. Click any outfit on the hanger to try it on, or toggle <strong>3D</strong> to morph body measurements.`;
      }
      hotspotsEl.innerHTML = '';
    }

    function renderHanger() {
      const q = hangerQuery.trim().toLowerCase();
      const sorted = outfits.slice().sort((a, b) => {
        const score = x => x.id === 'prod-fsh-15' ? 0 : (x.id === 'prod-fsh-13' ? 1 : (CUTOUT_FILES[x.id] ? 2 : 3));
        return score(a) - score(b);
      }).filter(o => !q || [o.name, o.brand, o.gender, o.garmentSlot].join(' ').toLowerCase().includes(q));

      hangerRail.innerHTML = sorted.map(o => `
        <button type="button" class="rush-hanger-item ${o.id === selectedId ? 'is-active' : ''}" data-hanger="${PB.esc(o.id)}" title="${PB.esc(o.name)}">
          <img src="${PB.asset(thumbFor(o))}" alt="${PB.esc(o.name)}" loading="lazy">
        </button>
      `).join('');
    }

    function renderWearing() {
      const wornProds = wornIds.map(id => outfits.find(o => o.id === id)).filter(Boolean);
      const total = wornProds.reduce((s, p) => s + p.price, 0);
      addBagBtn.disabled = wornProds.length === 0;
      addBagBtn.textContent = `Add to bag (${wornProds.length})` + (wornProds.length ? ` · ${PB.formatPrice(total)}` : '');

      if (!wornProds.length) {
        wornThumbs.innerHTML = '';
        wornDetail.innerHTML = `<p class="text-xs muted">Select an outfit from <strong>On a hanger</strong> to try on the model.</p>`;
        return;
      }

      wornThumbs.innerHTML = wornProds.map(p => `
        <div class="rush-worn-thumb ${p.id === selectedId ? 'is-active' : ''}" data-pick-worn="${PB.esc(p.id)}">
          <img src="${PB.asset(thumbFor(p))}" alt="${PB.esc(p.name)}">
          ${p.id === selectedId ? `<button type="button" class="rush-thumb-x" data-rem-worn="${PB.esc(p.id)}" aria-label="Remove ${PB.esc(p.name)}">×</button>` : ''}
        </div>
      `).join('');

      const active = getActive();
      const sel = ensureSelection(active);
      const swatches = (active.colors || []).map(c => `
        <button type="button" class="rush-swatch ${sel.color === c.name ? 'is-active' : ''}"
          data-color="${PB.esc(c.name)}" title="${PB.esc(c.name)}" aria-label="${PB.esc(c.name)}">
          <span style="background:${c.hex}"></span>
        </button>
      `).join('');

      const sizes = (active.sizes || ['XS', 'S', 'M', 'L', 'XL']).map(sz => `
        <button type="button" class="rush-size ${sel.size === sz ? 'is-active' : ''}" data-size="${PB.esc(sz)}">${PB.esc(sz)}</button>
      `).join('');

      wornDetail.innerHTML = `
        <div class="rush-prod-head">
          <strong>${PB.esc(active.name)}</strong>
          <div class="rush-prod-meta">
            <span class="price-data">${PB.formatPrice(active.price)}</span>
            <span class="muted">Ref. ${PB.esc(active.sku)}</span>
          </div>
        </div>

        <div class="rush-opt-block">
          <div class="rush-opt-label">Color</div>
          <div class="rush-swatch-row">${swatches}</div>
          <div class="rush-color-name">${PB.esc(sel.color)}</div>
        </div>

        <div class="rush-opt-block">
          <div class="rush-opt-label">Size</div>
          <div class="rush-size-row">${sizes}</div>
        </div>

        <div class="rush-accordions">
          <div class="accordion-item">
            <button type="button" class="accordion-trigger rush-acc-btn" aria-expanded="false">Materials, care and source ${PB.icon('chevronDown')}</button>
            <div class="accordion-panel"><div class="accordion-content rush-acc-body">${PB.esc(active.materialsNote || active.description)}</div></div>
          </div>
          <div class="accordion-item">
            <button type="button" class="accordion-trigger rush-acc-btn" aria-expanded="false">In-store availability ${PB.icon('chevronDown')}</button>
            <div class="accordion-panel"><div class="accordion-content rush-acc-body">${PB.esc(active.storeAvailability || 'Available online.')}</div></div>
          </div>
          <div class="accordion-item">
            <button type="button" class="accordion-trigger rush-acc-btn" aria-expanded="false">Deliveries and returns ${PB.icon('chevronDown')}</button>
            <div class="accordion-panel"><div class="accordion-content rush-acc-body">${PB.esc(active.deliveryNote || 'Free 30-day size exchanges.')}</div></div>
          </div>
        </div>
      `;
      PB.bindAccordions(wornDetail);
    }

    function renderParams() {
      PB.qs('#fr-chest').value = params.chest;
      PB.qs('#fr-waist').value = params.waist;
      PB.qs('#fr-hips').value = params.hips;
      PB.qs('#fr-height').value = params.height;
    }

    function readLiveParams() {
      const def = defaultP[gender];
      params = {
        chest: Math.max(68, Math.min(136, Number(PB.qs('#fr-chest').value) || def.chest)),
        waist: Math.max(52, Math.min(126, Number(PB.qs('#fr-waist').value) || def.waist)),
        hips:  Math.max(72, Math.min(146, Number(PB.qs('#fr-hips').value) || def.hips)),
        height: Math.max(142, Math.min(208, Number(PB.qs('#fr-height').value) || def.height))
      };
    }

    /* ---------- Events ---------- */
    ['#fr-chest', '#fr-waist', '#fr-hips', '#fr-height'].forEach(sel => {
      const el = PB.qs(sel);
      if (!el) return;
      el.addEventListener('input', () => {
        const raw = Number(el.value);
        if (!Number.isFinite(raw) || raw < 40) return;
        readLiveParams();
        persist();
        renderStage();
      });
    });

    PB.qs('#fr-params-form').addEventListener('submit', e => {
      e.preventDefault();
      readLiveParams();
      const active = getActive();
      const rec = recSizeFor(params, active);
      wornIds.forEach(id => {
        const p = outfits.find(o => o.id === id);
        if (p) selections[id] = Object.assign({}, ensureSelection(p), { size: recSizeFor(params, p) });
      });
      persist();
      renderParams();
      renderWearing();
      renderStage();
      PB.toast(`Fit confirmed — recommended size ${rec}.`);
    });

    genderBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.frGender === 'male' ? 'male' : 'female';
        if (next === gender) return;
        gender = next;
        params = Object.assign({}, defaultP[gender]);
        renderParams();
        persist();
        renderStage();
      });
    });

    if (modeBtn && stage3d) {
      modeBtn.addEventListener('click', () => {
        mode = mode === '3d' ? 'photo' : '3d';
        renderStage();
      });
    }

    hangerRail.addEventListener('click', e => {
      const btn = e.target.closest('[data-hanger]');
      if (!btn) return;
      const id = btn.dataset.hanger;
      const picked = outfits.find(o => o.id === id);
      if (picked && (picked.gender === 'male' || picked.gender === 'female') && picked.gender !== gender) {
        gender = picked.gender;
        params = Object.assign({}, defaultP[gender]);
        renderParams();
      }
      if (!wornIds.includes(id)) {
        wornIds.unshift(id);
        if (wornIds.length > 3) wornIds.pop();
      }
      selectedId = id;
      viewIdx = 0;
      persist();
      flashLoading('Switching outfit...');
      renderHanger();
      renderWearing();
      renderStage();
    });

    PB.qs('#fr-hanger-prev').addEventListener('click', () => { hangerRail.scrollBy({ left: -240, behavior: 'smooth' }); });
    PB.qs('#fr-hanger-next').addEventListener('click', () => { hangerRail.scrollBy({ left: 240, behavior: 'smooth' }); });
    PB.qs('#fr-search-toggle').addEventListener('click', () => {
      searchInput.classList.toggle('is-open');
      if (searchInput.classList.contains('is-open')) searchInput.focus();
    });
    searchInput.addEventListener('input', e => { hangerQuery = e.target.value; renderHanger(); });

    wornThumbs.addEventListener('click', e => {
      const rem = e.target.closest('[data-rem-worn]');
      if (rem) {
        e.stopPropagation();
        const id = rem.dataset.remWorn;
        wornIds = wornIds.filter(x => x !== id);
        if (selectedId === id) selectedId = wornIds[0] || null;
        persist();
        renderHanger();
        renderWearing();
        renderStage();
        return;
      }
      const pick = e.target.closest('[data-pick-worn]');
      if (pick) {
        selectedId = pick.dataset.pickWorn;
        const p = outfits.find(o => o.id === selectedId);
        if (p && (p.gender === 'male' || p.gender === 'female') && p.gender !== gender) {
          gender = p.gender;
          params = Object.assign({}, defaultP[gender]);
          renderParams();
        }
        viewIdx = 0;
        persist();
        renderHanger();
        renderWearing();
        renderStage();
      }
    });

    wornDetail.addEventListener('click', e => {
      const col = e.target.closest('[data-color]');
      if (col) {
        const a = getActive();
        if (!a) return;
        selections[a.id] = Object.assign({}, ensureSelection(a), { color: col.dataset.color });
        persist();
        renderWearing();
        renderStage();
        return;
      }
      const sz = e.target.closest('[data-size]');
      if (sz) {
        const a = getActive();
        if (!a) return;
        selections[a.id] = Object.assign({}, ensureSelection(a), { size: sz.dataset.size });
        persist();
        renderWearing();
        renderStage();
      }
    });

    PB.qs('#fr-zoom-in').addEventListener('click', () => {
      if (mode === '3d' && stage3d && !(userPhotoUrl && consentChecked)) {
        stage3d.zoomBy(-0.35);
      } else {
        zoomLevel = Math.min(1.4, +(zoomLevel + 0.12).toFixed(2));
        renderStage();
      }
    });
    PB.qs('#fr-zoom-out').addEventListener('click', () => {
      if (mode === '3d' && stage3d && !(userPhotoUrl && consentChecked)) {
        stage3d.zoomBy(0.35);
      } else {
        zoomLevel = Math.max(0.88, +(zoomLevel - 0.12).toFixed(2));
        renderStage();
      }
    });
    PB.qs('#fr-angle-prev').addEventListener('click', () => {
      if (mode === '3d' && stage3d && !(userPhotoUrl && consentChecked)) {
        stage3d.rotateBy(-Math.PI / 3);
      } else {
        viewIdx = (viewIdx + 2) % 3;
        renderStage();
      }
    });
    PB.qs('#fr-angle-next').addEventListener('click', () => {
      if (mode === '3d' && stage3d && !(userPhotoUrl && consentChecked)) {
        stage3d.rotateBy(Math.PI / 3);
      } else {
        viewIdx = (viewIdx + 1) % 3;
        renderStage();
      }
    });

    const consentBox = PB.qs('#fr-privacy-consent');
    const photoInput = PB.qs('#fr-photo-input');
    const uploadLbl = PB.qs('#fr-upload-lbl');
    const resetBtn = PB.qs('#fr-reset-photo');
    consentBox.addEventListener('change', () => {
      consentChecked = consentBox.checked;
      photoInput.disabled = !consentChecked;
      uploadLbl.style.opacity = consentChecked ? '1' : '0.45';
      uploadLbl.style.pointerEvents = consentChecked ? 'auto' : 'none';
      if (!consentChecked) { userPhotoUrl = null; resetBtn.style.display = 'none'; }
      renderStage();
    });
    photoInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const r = new FileReader();
      r.onload = () => { userPhotoUrl = r.result; resetBtn.style.display = 'inline-block'; renderStage(); };
      r.readAsDataURL(file);
    });
    resetBtn.addEventListener('click', () => { userPhotoUrl = null; photoInput.value = ''; resetBtn.style.display = 'none'; renderStage(); });

    addBagBtn.addEventListener('click', () => {
      let count = 0;
      wornIds.forEach(id => {
        const p = outfits.find(o => o.id === id);
        if (p && p.inStock) {
          const s = ensureSelection(p);
          if (PB.store.addToCart(p.id, { size: s.size, color: s.color, silent: true })) count++;
        }
      });
      if (count) { PB.toast(`Added ${count} item${count > 1 ? 's' : ''} to your bag.`); PB.openMiniCart(); }
      else PB.toast('Selected items are currently out of stock.', 'error');
    });

    renderParams();
    renderHanger();
    renderWearing();
    renderStage();
  });
})();
