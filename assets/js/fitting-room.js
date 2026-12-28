/* ==========================================================================
   PrimeBazaar AI Fitting Room Controller — Faithful Reference 4 ("RUSH") UI
   - Photorealistic studio model & clean isolated original outfit cutouts
   - ZERO cartoon SVG mannequins, ZERO tinting of human skin/hair/backdrop
   - Soft-blue PrimeBazaar palette (Image 3) & Image 1 typography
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

    // Map of clean studio transparent-PNG cutouts for isolated hanger & stage rendering
    const CUTOUT_FILES = {
      'prod-fashion-03': 'assets/images/cutouts/prod-fashion-03.png',
      'prod-fashion-08': 'assets/images/cutouts/prod-fashion-08.png',
      'prod-fsh-10': 'assets/images/cutouts/prod-fsh-10.png',
      'prod-fsh-11': 'assets/images/cutouts/prod-fsh-11.png',
      'prod-fsh-12': 'assets/images/cutouts/prod-fsh-12.png',
      'prod-fsh-13': 'assets/images/cutouts/prod-fsh-13.png',
      'prod-fsh-14': 'assets/images/cutouts/prod-fsh-14.png',
      'prod-fsh-15': 'assets/images/cutouts/prod-fsh-15.png',
      'prod-fsh-16': 'assets/images/cutouts/prod-fsh-16.png',
      'prod-fsh-17': 'assets/images/cutouts/prod-fsh-17.png',
      'prod-fsh-18': 'assets/images/cutouts/prod-fsh-18.png',
      'prod-fsh-19': 'assets/images/cutouts/prod-fsh-19.png',
      'prod-fsh-20': 'assets/images/cutouts/prod-fsh-20.png',
      'prod-fsh-21': 'assets/images/cutouts/prod-fsh-21.png',
      'prod-fsh-22': 'assets/images/cutouts/prod-fsh-22.png',
      'prod-fsh-23': 'assets/images/cutouts/prod-fsh-23.png',
      'prod-fsh-24': 'assets/images/cutouts/prod-fsh-24.png',
      'prod-fsh-25': 'assets/images/cutouts/prod-fsh-25.png',
      'prod-fsh-26': 'assets/images/cutouts/prod-fsh-26.png',
      'prod-fsh-27': 'assets/images/cutouts/prod-fsh-27.png',
      'prod-fsh-28': 'assets/images/cutouts/prod-fsh-28.png',
      'prod-fsh-29': 'assets/images/cutouts/prod-fsh-29.png',
      'prod-fsh-30': 'assets/images/cutouts/prod-fsh-30.png'
    };

    const frState = PB.store.getState().fittingRoom || {};
    let params = Object.assign({ chest: 88, waist: 68, hips: 94, height: 168 }, frState.params || {});
    let selections = Object.assign({}, frState.selections || {});

    // Default to our photorealistic full-body Girl lookbook model (model-fitting-alt.jpg = prod-fashion-01)
    let wornIds = (frState.wornIds || []).filter(id => outfits.some(o => o.id === id));
    if (requestedId && outfits.some(o => o.id === requestedId)) {
      wornIds = [requestedId].concat(wornIds.filter(id => id !== requestedId)).slice(0, 3);
    } else if (!wornIds.length) {
      wornIds = ['prod-fashion-01', 'prod-fashion-09', 'prod-fsh-15'].filter(id => outfits.some(o => o.id === id));
    }
    let selectedId = requestedId && wornIds.includes(requestedId) ? requestedId : wornIds[0];

    let zoomLevel = 1;
    let viewIdx = 0; // 0 = primary view, 1 = studio look/model alt, 2 = detail crop
    let userPhotoUrl = null;
    let consentChecked = false;
    let hangerQuery = '';

    const modelImg = PB.qs('#fr-model-img');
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

    function thumbFor(prod) {
      return CUTOUT_FILES[prod.id] || prod.image;
    }

    function recommendSize(p, prod) {
      const chest = Number(p.chest) || 88;
      const isMale = prod && prod.gender === 'male';
      const order = ['XS', 'S', 'M', 'L', 'XL'];
      const chart = isMale ? [90, 96, 102, 109, 117] : [81, 87, 93, 100, 108];
      let best = 'M', diff = 999;
      order.forEach((sz, idx) => {
        if (prod && prod.sizes && prod.sizes.length && !prod.sizes.includes(sz)) return;
        const d = Math.abs(chart[idx] - (chest + 3));
        if (d < diff) { diff = d; best = sz; }
      });
      return best;
    }

    function ensureSelection(prod) {
      if (!selections[prod.id]) {
        selections[prod.id] = {
          color: (prod.colors && prod.colors[0]) ? prod.colors[0].name : 'Default',
          size: recommendSize(params, prod)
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

    // Applies isolated color tint ONLY to transparent garment PNG cutouts (never to human photos!)
    function cutoutTint(prod, colorObj) {
      if (!CUTOUT_FILES[prod.id] || !prod.colors || !prod.colors[0] || !colorObj) return 'none';
      if (colorObj.name === prod.colors[0].name) return 'none';
      const b = hexToRgb(prod.colors[0].hex), t = hexToRgb(colorObj.hex);
      const bh = rgbToHsl(b.r, b.g, b.b), th = rgbToHsl(t.r, t.g, t.b);
      if (th.s < 0.08 && th.l < 0.28) return 'grayscale(0.95) brightness(0.62) contrast(1.15)';
      if (th.s < 0.08 && th.l > 0.78) return 'grayscale(0.8) brightness(1.18)';
      if (bh.s < 0.14) return `sepia(0.5) hue-rotate(${Math.round(th.h - 38)}deg) saturate(${Math.min(2.3, 1.1 + th.s).toFixed(2)}) brightness(${Math.max(0.6, Math.min(1.2, 0.65 + th.l * 0.55)).toFixed(2)})`;
      return `hue-rotate(${Math.round(((th.h - bh.h + 540) % 360) - 180)}deg) saturate(${Math.max(0.68, Math.min(1.5, 0.85 + (th.s - bh.s) * 0.8)).toFixed(2)}) brightness(${Math.max(0.68, Math.min(1.24, 0.96 + (th.l - bh.l) * 0.5)).toFixed(2)})`;
    }

    function sizeScale(prod, size) {
      const order = { XS: 0.92, S: 0.96, M: 1.0, L: 1.05, XL: 1.10 };
      // Only resize isolated garment cutouts subtly (keep full human portraits naturally framed!)
      return CUTOUT_FILES[prod.id] ? (order[size] || 1.0) : 1.0;
    }

    function getActive() {
      return outfits.find(o => o.id === selectedId) || outfits.find(o => wornIds.includes(o.id)) || outfits[0];
    }

    function flashLoading(msg) {
      loadingEl.classList.add('is-visible');
      const t = PB.qs('#fr-loading-text');
      if (t) t.textContent = msg || 'Updating preview...';
      setTimeout(() => loadingEl.classList.remove('is-visible'), 220);
    }

    function persist() {
      PB.store.saveFittingRoom({ params, wornIds, selectedId, selections });
    }

    function renderStage() {
      const active = getActive();
      if (!active) return;
      const sel = ensureSelection(active);
      const colorObj = (active.colors || []).find(c => c.name === sel.color) || (active.colors && active.colors[0]);
      if (backLink) backLink.href = `product.html?id=${encodeURIComponent(active.id)}`;

      // Update circular fabric detail loupe
      loupeImg.src = PB.asset(active.fabricImage || active.image);

      if (userPhotoUrl && consentChecked) {
        modelImg.src = userPhotoUrl;
        modelImg.className = 'rush-model-img is-photo';
        modelImg.style.filter = 'none';
        modelImg.style.transform = `scale(${zoomLevel})`;
        hotspotsEl.innerHTML = '';
        stageNotice.innerHTML = `<strong>Local preview only:</strong> Photo stays strictly inside your browser (never uploaded). No real AI warping is performed.`;
        return;
      }

      const isCutout = Boolean(CUTOUT_FILES[active.id]);
      const views = isCutout
        ? [
            { src: CUTOUT_FILES[active.id], mode: 'cutout' },
            { src: active.image, mode: 'photo' },
            { src: active.gender === 'female' ? 'assets/images/model-fitting-alt.jpg' : active.image, mode: 'photo' }
          ]
        : [
            { src: active.id === 'prod-fashion-01' ? 'assets/images/model-fitting-alt.jpg' : active.image, mode: 'photo' },
            { src: active.id === 'prod-fashion-01' ? 'assets/images/models/girl-studio-2.jpg' : active.image, mode: 'photo' },
            { src: active.gallery && active.gallery[1] ? active.gallery[1] : active.image, mode: 'photo' }
          ];

      const view = views[viewIdx % views.length];
      modelImg.src = PB.asset(view.src);

      if (view.mode === 'cutout') {
        modelImg.className = 'rush-model-img is-cutout';
        modelImg.style.filter = cutoutTint(active, colorObj);
        modelImg.style.transform = `scale(${(zoomLevel * sizeScale(active, sel.size)).toFixed(3)})`;
        hotspotsEl.innerHTML = '';
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Original garment cutout preview (colour updates garment only). Full photorealistic AI body try-on requires a live VTON API.`;
      } else {
        modelImg.className = 'rush-model-img is-photo';
        // Never tint human model skin/hair/backdrop!
        modelImg.style.filter = 'none';
        modelImg.style.transform = `scale(${zoomLevel})`;
        // Show subtle translucent hotspot dots on our signature full-body studio look
        if (view.src.includes('model-fitting-alt.jpg') && active.hotspots) {
          hotspotsEl.innerHTML = active.hotspots.map(h => `
            <button type="button" class="rush-hotspot" style="left:${h.x}%;top:${h.y}%" data-hs="${PB.esc(h.targetId)}" title="${PB.esc(h.label)}" aria-label="Inspect ${PB.esc(h.label)}"></button>
          `).join('');
        } else {
          hotspotsEl.innerHTML = '';
        }
        stageNotice.innerHTML = `<strong>UI Prototype:</strong> Studio outfit preview (skin &amp; colours kept natural). Production AI garment try-on requires an approved API integration.`;
      }
    }

    function renderHanger() {
      const q = hangerQuery.trim().toLowerCase();
      // Put photorealistic studio looks first, then all real transparent cutouts
      const sorted = outfits.slice().sort((a, b) => {
        const score = x => x.id === 'prod-fashion-01' ? 0 : (x.id === 'prod-fashion-09' ? 1 : (CUTOUT_FILES[x.id] ? 2 : 3));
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
        wornDetail.innerHTML = `<p class="text-xs muted">Select an outfit from <strong>On a hanger</strong> to inspect details.</p>`;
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

    /* ---------- Events ---------- */
    PB.qs('#fr-params-form').addEventListener('submit', e => {
      e.preventDefault();
      params = {
        chest: Math.max(65, Math.min(138, Number(PB.qs('#fr-chest').value) || 88)),
        waist: Math.max(52, Math.min(128, Number(PB.qs('#fr-waist').value) || 68)),
        hips: Math.max(70, Math.min(148, Number(PB.qs('#fr-hips').value) || 94)),
        height: Math.max(140, Math.min(212, Number(PB.qs('#fr-height').value) || 168))
      };
      const active = getActive();
      const rec = recommendSize(params, active);
      wornIds.forEach(id => {
        const p = outfits.find(o => o.id === id);
        if (p) selections[id] = Object.assign({}, ensureSelection(p), { size: recommendSize(params, p) });
      });
      fitNote.textContent = `Recommended size: ${rec} (applied to worn items)`;
      persist();
      renderWearing();
      renderStage();
      PB.toast(`Fit confirmed — recommended size ${rec}.`);
    });

    hangerRail.addEventListener('click', e => {
      const btn = e.target.closest('[data-hanger]');
      if (!btn) return;
      const id = btn.dataset.hanger;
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
        selections[a.id] = Object.assign({}, ensureSelection(a), { color: col.dataset.color });
        persist();
        renderWearing();
        renderStage();
        return;
      }
      const sz = e.target.closest('[data-size]');
      if (sz) {
        const a = getActive();
        selections[a.id] = Object.assign({}, ensureSelection(a), { size: sz.dataset.size });
        persist();
        renderWearing();
        renderStage();
      }
    });

    hotspotsEl.addEventListener('click', e => {
      const hs = e.target.closest('[data-hs]');
      if (!hs) return;
      const tid = hs.dataset.hs;
      if (outfits.some(o => o.id === tid)) {
        if (!wornIds.includes(tid)) wornIds = [tid].concat(wornIds).slice(0, 3);
        selectedId = tid;
        viewIdx = 0;
        persist();
        renderHanger();
        renderWearing();
        renderStage();
      }
    });

    PB.qs('#fr-zoom-in').addEventListener('click', () => { zoomLevel = Math.min(1.4, +(zoomLevel + 0.12).toFixed(2)); renderStage(); });
    PB.qs('#fr-zoom-out').addEventListener('click', () => { zoomLevel = Math.max(0.88, +(zoomLevel - 0.12).toFixed(2)); renderStage(); });
    PB.qs('#fr-angle-prev').addEventListener('click', () => { viewIdx = (viewIdx + 2) % 3; renderStage(); });
    PB.qs('#fr-angle-next').addEventListener('click', () => { viewIdx = (viewIdx + 1) % 3; renderStage(); });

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
