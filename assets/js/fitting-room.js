/* ==========================================================================
   PrimeBazaar AI Fitting Room Controller (Reference 4 Layout, Soft-Blue Theme)
   - Dedicated Boy & Girl articulated studio mannequins ("bommai")
   - Garment layers change independently; color swatches ONLY change the
     active garment's fabric colour (NEVER tinting skin, hair or backdrop!)
   - Changing Size (XS-XL) or body parameters visibly resizes the garment
     on the mannequin with live fit ease & tension/drape feedback.
   - STRICT RULE: Available ONLY for eligible fashion & clothing outfit products.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page !== 'fitting-room') return;
    PB.initShell();

    const requestedId = PB.getParam('id');
    const outfits = PB.store.getOutfits();

    // GUARD: Redirect non-outfit products back to standard product.html!
    if (requestedId) {
      const target = PB.store.getProductById(requestedId);
      if (target && !target.isOutfit) {
        window.location.replace(`product.html?id=${encodeURIComponent(requestedId)}`);
        return;
      }
    }

    const frState = PB.store.getState().fittingRoom || {};
    let gender = frState.gender === 'male' ? 'male' : 'female';
    let hangerFilter = 'all'; // all | female | male | unisex
    let hangerQuery = '';
    let viewMode = 'mannequin'; // mannequin | photo
    let showGuides = true;
    let zoomLevel = 1;
    let userPhotoUrl = null;
    let consentChecked = false;

    let params = Object.assign({}, PB.Mannequin.DEFAULT_PARAMS[gender], frState.params || {});
    let selections = Object.assign({}, frState.selections || {});

    // Pick initial worn stack cleanly matching requestedId (prefer real cutout outfit when opening blank!)
    let wornIds = (frState.wornIds || []).filter(id => outfits.some(o => o.id === id));
    if (requestedId) {
      const reqProd = outfits.find(o => o.id === requestedId);
      if (reqProd) {
        if (reqProd.gender === 'male') gender = 'male';
        else if (reqProd.gender === 'female') gender = 'female';
        wornIds = placeInSlots(wornIds, reqProd);
      }
    } else if (!wornIds.some(id => PB.Mannequin.hasRealCutout(id))) {
      const defaultId = gender === 'male' ? 'prod-fsh-10' : 'prod-fsh-15';
      if (outfits.some(o => o.id === defaultId)) wornIds = [defaultId];
    }
    if (!wornIds.length && outfits.length) {
      wornIds = [outfits.find(o => PB.Mannequin.hasRealCutout(o.id))?.id || outfits[0].id];
    }
    let selectedId = (requestedId && wornIds.includes(requestedId)) ? requestedId : wornIds[0];

    // DOM Elements
    const stageWrap = PB.qs('#fr-mannequin-host');
    const modelImg = PB.qs('#fr-model-img');
    const loupeImg = PB.qs('#fr-loupe-img');
    const loupeLabel = PB.qs('#fr-loupe-label');
    const loupeSwatch = PB.qs('#fr-loupe-swatch');
    const angleLabel = PB.qs('#fr-angle-label');
    const loadingOverlay = PB.qs('#fr-loading');
    const hangerRail = PB.qs('#fr-hanger-rail');
    const wornList = PB.qs('#fr-worn-list');
    const addBagBtn = PB.qs('#fr-add-bag');
    const fitBadge = PB.qs('#fr-fit-result');
    const stageNotice = PB.qs('#fr-stage-notice');
    const stageFitPill = PB.qs('#fr-stage-fit-pill');
    const backLink = PB.qs('#fr-back-link');
    const guidesBtn = PB.qs('#fr-toggle-guides');

    function placeInSlots(currentIds, prod) {
      const slot = prod.garmentSlot || 'top';
      let next = currentIds.filter(id => {
        if (id === prod.id) return false;
        const p = outfits.find(o => o.id === id);
        if (!p) return false;
        const ps = p.garmentSlot || 'top';
        // Full/Dress replaces everything on that body
        if (slot === 'full' || slot === 'dress') return false;
        // Top or Bottom clears any full/dress and replaces same slot
        if (ps === 'full' || ps === 'dress') return false;
        if (ps === slot) return false;
        return true;
      });
      next.unshift(prod.id);
      return next;
    }

    function ensureSelection(prod) {
      if (!selections[prod.id]) {
        selections[prod.id] = {
          color: (prod.colors && prod.colors[0]) ? prod.colors[0].name : 'Default',
          size: PB.Mannequin.recommendSize(gender, params, prod.sizes)
        };
      } else {
        // Validate color still exists after catalog enrichment
        const validCol = (prod.colors || []).some(c => c.name === selections[prod.id].color);
        if (!validCol && prod.colors && prod.colors[0]) {
          selections[prod.id].color = prod.colors[0].name;
        }
      }
      return selections[prod.id];
    }

    function getActiveProduct() {
      return outfits.find(o => o.id === selectedId) || outfits.find(o => wornIds.includes(o.id)) || outfits[0];
    }

    function triggerLoading(text) {
      loadingOverlay.classList.add('is-visible');
      const txt = PB.qs('#fr-loading-text');
      if (txt) txt.textContent = text || 'Updating fit on mannequin...';
      setTimeout(() => loadingOverlay.classList.remove('is-visible'), 200);
    }

    function persist() {
      PB.store.saveFittingRoom({ gender, params, wornIds, selectedId, selections });
    }

    function getSlotItems() {
      const result = { topItem: null, bottomItem: null, dressItem: null, fullItem: null };
      wornIds.forEach(id => {
        const prod = outfits.find(o => o.id === id);
        if (!prod) return;
        const sel = ensureSelection(prod);
        const colorObj = (prod.colors || []).find(c => c.name === sel.color) || (prod.colors && prod.colors[0]) || { name: 'Default', hex: '#AFC9D8' };
        const entry = { product: prod, colorObj, size: sel.size };
        const slot = prod.garmentSlot || 'top';
        if (slot === 'full') result.fullItem = entry;
        else if (slot === 'dress') result.dressItem = entry;
        else if (slot === 'bottom') result.bottomItem = entry;
        else result.topItem = entry;
      });
      return result;
    }

    function switchGender(newGender, keepCompatible) {
      gender = newGender === 'male' ? 'male' : 'female';
      // Gently reset baseline parameters when switching Boy <-> Girl so proportions fit naturally
      params = Object.assign({}, PB.Mannequin.DEFAULT_PARAMS[gender]);
      renderParams();

      if (!keepCompatible) {
        // Keep unisex items or items matching the new gender; otherwise pick a clean starter outfit!
        const compatible = wornIds.filter(id => {
          const p = outfits.find(o => o.id === id);
          return p && (p.gender === gender || p.gender === 'unisex');
        });
        if (compatible.length) {
          wornIds = compatible;
        } else {
          const starter = outfits.find(o => o.gender === gender && PB.Mannequin.hasRealCutout(o.id))
            || outfits.find(o => o.gender === gender)
            || outfits.find(o => o.gender === 'unisex')
            || outfits[0];
          wornIds = starter ? [starter.id] : [];
        }
        selectedId = wornIds[0] || null;
        // Recompute recommended sizes for the new mannequin proportions
        wornIds.forEach(id => {
          const p = outfits.find(o => o.id === id);
          if (p) selections[id] = Object.assign({}, ensureSelection(p), { size: PB.Mannequin.recommendSize(gender, params, p.sizes) });
        });
      }

      PB.qsa('[data-fr-gender]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.frGender === gender);
      });
      persist();
      renderHanger();
      renderWorn();
      renderStage();
    }

    function renderStage() {
      const active = getActiveProduct();
      if (!active) return;
      const sel = ensureSelection(active);
      const colorObj = (active.colors || []).find(c => c.name === sel.color) || (active.colors && active.colors[0]) || { name: 'Default', hex: '#AFC9D8' };
      const slots = getSlotItems();
      const fit = PB.Mannequin.computeFitMetrics(gender, params, sel.size, active.garmentSlot);

      if (backLink) backLink.href = `product.html?id=${encodeURIComponent(active.id)}`;

      // Sync gender buttons visually
      PB.qsa('[data-fr-gender]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.frGender === gender);
      });

      // Top-right Fabric Loupe ALWAYS displays real garment photo + isolated garment color dot
      loupeImg.src = PB.asset(active.fabricImage || active.image);
      loupeLabel.textContent = sel.color ? sel.color.split(' ')[0] : 'Fabric';
      if (loupeSwatch) loupeSwatch.style.background = colorObj.hex;

      // Floating Fit Pill on canvas (shows both body & garment scale context!)
      if (stageFitPill) {
        const gLabel = gender === 'male' ? 'Boy Model' : 'Girl Model';
        stageFitPill.className = `fr-stage-fit-pill tone-${fit.tone}`;
        stageFitPill.innerHTML = `<strong>${gLabel}</strong> · Size <strong>${sel.size}</strong> (${fit.garmentChestCm}cm) · ${fit.label}`;
      }

      if (userPhotoUrl && consentChecked) {
        stageWrap.style.display = 'none';
        modelImg.style.display = 'block';
        modelImg.src = userPhotoUrl;
        modelImg.style.filter = 'drop-shadow(0 18px 24px rgba(23,25,28,0.14))';
        modelImg.style.transform = `scale(${zoomLevel})`;
        angleLabel.textContent = 'Local Photo Preview';
        stageNotice.innerHTML = `${PB.icon('shield')} <span>Local preview only — photo never leaves your browser. Prototype does not perform real AI garment warping.</span>`;
        return;
      }

      const activeHasCutout = PB.Mannequin.hasRealCutout(active.id);
      const effectiveMode = (viewMode === 'photo' || !activeHasCutout) ? 'photo' : 'mannequin';

      if (effectiveMode === 'photo') {
        stageWrap.style.display = 'none';
        modelImg.style.display = 'block';
        modelImg.src = PB.asset(active.image);
        modelImg.style.filter = 'drop-shadow(0 16px 24px rgba(23,25,28,0.12))';
        const imgScale = +(zoomLevel * (activeHasCutout ? 1 : clampScale(fit.sx))).toFixed(3);
        modelImg.style.transform = `scale(${imgScale})`;
        angleLabel.textContent = activeHasCutout ? 'Catalog Photo' : 'Original Outfit Photo';
        stageNotice.innerHTML = activeHasCutout
          ? `${PB.icon('info')} <span>Showing original product photo (unmodified). Switch to <strong>Mannequin Fit</strong> to preview this exact dress on the ${gender === 'male' ? 'Boy' : 'Girl'} model.</span>`
          : `${PB.icon('info')} <span>Showing original lifestyle/flat-lay photo for <strong>${PB.esc(active.name)}</strong> (no transparent cutout for flat-lay scenes; skin/backdrop kept natural). Pick any <strong>Boy / Girl</strong> outfit cutout on the hanger to dress the mannequin.</span>`;
      } else {
        modelImg.style.display = 'none';
        stageWrap.style.display = 'flex';
        stageWrap.style.transform = `scale(${zoomLevel})`;

        // IN-PLACE DOM UPDATE so CSS transitions animate body & garment resizing smoothly!
        const renderKey = `${gender}|${wornIds.join(',')}|${showGuides ? 1 : 0}`;
        const existingSvg = PB.qs('.pb-mannequin-svg', stageWrap);
        if (!existingSvg || stageWrap.dataset.renderKey !== renderKey) {
          stageWrap.innerHTML = PB.Mannequin.renderSvg({
            gender,
            params,
            showGuides,
            topItem: slots.topItem,
            bottomItem: slots.bottomItem,
            dressItem: slots.dressItem,
            fullItem: slots.fullItem
          });
          stageWrap.dataset.renderKey = renderKey;
        } else {
          // Smoothly update mannequin body scale in-place!
          const fig = PB.qs('#pb-mannequin-figure', stageWrap);
          if (fig) {
            fig.style.transform = `scale(${fit.bodySX},${fit.bodySY})`;
          }
          // Smoothly update each worn garment's size transform & isolated colour filter in-place!
          const activeList = [slots.fullItem, slots.dressItem, slots.bottomItem, slots.topItem].filter(Boolean);
          activeList.forEach(entry => {
            const gEl = PB.qs(`[data-garment-id="${CSS.escape(entry.product.id)}"]`, stageWrap);
            if (!gEl) return;
            const gFit = PB.Mannequin.computeFitMetrics(gender, params, entry.size, entry.product.garmentSlot);
            gEl.style.transform = `scale(${gFit.sx},${gFit.sy})`;
            const imgEl = PB.qs('image', gEl);
            if (imgEl) {
              const baseColor = entry.product.colors && entry.product.colors[0] ? entry.product.colors[0] : null;
              const isFirst = !baseColor || !entry.colorObj || entry.colorObj.name === baseColor.name;
              imgEl.style.filter = PB.Mannequin.buildGarmentOnlyFilter(baseColor ? baseColor.hex : '#AFC9D8', entry.colorObj ? entry.colorObj.hex : '', isFirst);
            }
          });
          // Update measurement guide text labels live!
          const tc = PB.qs('#pb-txt-chest', stageWrap);
          const tw = PB.qs('#pb-txt-waist', stageWrap);
          const th = PB.qs('#pb-txt-hips', stageWrap);
          const tH = PB.qs('#pb-txt-height', stageWrap);
          if (tc) tc.textContent = `Chest ${params.chest}cm`;
          if (tw) tw.textContent = `Waist ${params.waist}cm`;
          if (th) th.textContent = `Hips ${params.hips}cm`;
          if (tH) tH.textContent = `${params.height} cm`;
          // Update tension / loose indicator overlay live!
          const tl = PB.qs('#pb-tension-layer', stageWrap);
          if (tl) {
            const gy = active.garmentSlot === 'bottom' ? 276 : 178;
            tl.innerHTML = fit.isTight
              ? `<line x1="120" y1="${gy}" x2="240" y2="${gy}" stroke="#A63A44" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8"/><text x="246" y="${gy + 4}" font-size="10" font-weight="700" fill="#A63A44">SNUG</text>`
              : (fit.isOversized
                ? `<line x1="92" y1="${gy}" x2="268" y2="${gy}" stroke="#58798C" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.8"/><text x="272" y="${gy + 4}" font-size="10" font-weight="700" fill="#58798C">LOOSE</text>`
                : '');
          }
        }
        angleLabel.textContent = `Original Outfit on ${gender === 'male' ? 'Boy' : 'Girl'} Model`;
        stageNotice.innerHTML = `${PB.icon('info')} <span><strong>Real Original Cutout:</strong> This exact garment photo is fitted directly onto the ${gender === 'male' ? 'Boy' : 'Girl'} mannequin. Colour swatches tint <strong>garment fabric only</strong>; changing <strong>Size XS–XL</strong> or measurements animates size live.</span>`;
      }

      function clampScale(sx) {
        return Math.max(0.84, Math.min(1.18, sx));
      }
    }

    function renderHanger() {
      const q = hangerQuery.trim().toLowerCase();
      const filtered = outfits.filter(o => {
        if (hangerFilter !== 'all' && o.gender !== hangerFilter) return false;
        if (q && ![o.name, o.brand, o.garmentSlot, o.gender, (o.tags || []).join(' ')].join(' ').toLowerCase().includes(q)) return false;
        return true;
      });
      if (!filtered.length) {
        hangerRail.innerHTML = `<div class="text-xs muted" style="padding:1rem">No matching outfit pieces found on the hanger.</div>`;
        return;
      }
      hangerRail.innerHTML = filtered.map(o => {
        const isWorn = wornIds.includes(o.id);
        const tag = o.gender === 'male' ? 'Boy' : (o.gender === 'female' ? 'Girl' : 'All');
        const imgSrc = PB.Mannequin.hasRealCutout(o.id) ? PB.Mannequin.REAL_CUTOUTS[o.id].file : o.image;
        return `
          <button type="button" class="hanger-item ${isWorn ? 'is-worn' : ''}" data-hanger-id="${PB.esc(o.id)}" title="${PB.esc(o.name)} (${tag})">
            <em class="hanger-gender-tag tag-${o.gender}">${tag}</em>
            <img src="${PB.asset(imgSrc)}" alt="${PB.esc(o.name)}" loading="lazy" style="object-fit:contain;padding:2px">
            <span>${PB.esc(o.name.split(' ')[0])}</span>
          </button>`;
      }).join('');
    }

    function renderWorn() {
      if (!wornIds.length) {
        wornList.innerHTML = `<div class="notice-banner">${PB.icon('hanger')}<span>Select any outfit from <strong>On a hanger</strong> below to dress the mannequin.</span></div>`;
        addBagBtn.disabled = true;
        addBagBtn.textContent = 'Add Outfit to Bag (0)';
        return;
      }
      addBagBtn.disabled = false;
      const wornProds = wornIds.map(id => outfits.find(o => o.id === id)).filter(Boolean);
      const total = wornProds.reduce((s, p) => s + p.price, 0);
      addBagBtn.textContent = `Add Outfit to Bag (${wornProds.length}) · ${PB.formatPrice(total)}`;

      wornList.innerHTML = wornProds.map(p => {
        const sel = ensureSelection(p);
        const isActive = p.id === selectedId;
        const fit = PB.Mannequin.computeFitMetrics(gender, params, sel.size, p.garmentSlot);
        const gText = p.gender === 'male' ? 'Boy' : (p.gender === 'female' ? 'Girl' : 'Unisex');

        const swatches = (p.colors || []).map(c => `
          <button type="button" class="swatch-dot ${sel.color === c.name ? 'is-active' : ''}"
            style="background:${c.hex}"
            data-fr-color="${PB.esc(c.name)}" data-fr-prod="${PB.esc(p.id)}"
            title="${PB.esc(c.name)}" aria-label="Color ${PB.esc(c.name)}"></button>
        `).join('');

        const sizes = (p.sizes || ['XS', 'S', 'M', 'L', 'XL']).map(sz => `
          <button type="button" class="size-pill ${sel.size === sz ? 'is-active' : ''}"
            style="min-width:38px;height:34px;font-size:0.74rem"
            data-fr-size="${PB.esc(sz)}" data-fr-prod="${PB.esc(p.id)}">${PB.esc(sz)}</button>
        `).join('');

        return `
          <div class="worn-item-row ${isActive ? 'is-active' : ''}" data-select-worn="${PB.esc(p.id)}">
            <div class="worn-thumb-wrap">
              <img src="${PB.asset(p.image)}" alt="${PB.esc(p.name)}">
              <button type="button" class="worn-remove" data-remove-worn="${PB.esc(p.id)}" aria-label="Remove ${PB.esc(p.name)}">×</button>
            </div>
            <div style="flex:1;min-width:0">
              <div class="flex justify-between items-start gap-2">
                <strong style="font-size:0.86rem;line-height:1.25">${PB.esc(p.name)}</strong>
                <span class="badge badge-grey" style="flex-shrink:0">${gText}</span>
              </div>
              <div class="flex items-center justify-between" style="margin-top:0.2rem">
                <span class="price-data text-sm">${PB.formatPrice(p.price)}</span>
                <span class="text-xs muted">${PB.esc(p.sku)}</span>
              </div>
              ${isActive ? `
                <div style="margin-top:0.65rem">
                  <div class="text-xs muted" style="margin-bottom:0.35rem">Garment colour: <strong style="color:var(--color-black)">${PB.esc(sel.color)}</strong></div>
                  <div class="swatch-row">${swatches}</div>
                </div>
                <div style="margin-top:0.7rem">
                  <div class="flex justify-between items-center" style="margin-bottom:0.35rem">
                    <span class="text-xs muted">Size: <strong style="color:var(--color-black)">${PB.esc(sel.size)}</strong></span>
                    <span class="badge badge-${fit.tone}">${fit.label}</span>
                  </div>
                  <div class="size-pill-row">${sizes}</div>
                  <!-- Live Fit Gauge Bar -->
                  <div class="fit-gauge-wrap">
                    <div class="fit-gauge-track">
                      <span class="fit-gauge-marker tone-${fit.tone}" style="left:${fit.gaugePct}%"></span>
                    </div>
                    <div class="fit-gauge-labels"><span>Tight</span><span>Perfect</span><span>Oversized</span></div>
                    <p class="text-xs muted" style="margin-top:0.25rem">${PB.esc(fit.tip)}</p>
                  </div>
                </div>
                <div class="accordion" style="margin-top:0.75rem;gap:0.4rem">
                  <div class="accordion-item">
                    <button type="button" class="accordion-trigger" style="padding:0.55rem 0.75rem;font-size:0.78rem" aria-expanded="false">
                      Materials, care and source ${PB.icon('chevronDown')}
                    </button>
                    <div class="accordion-panel"><div class="accordion-content" style="padding:0 0.75rem 0.7rem;font-size:0.76rem">${PB.esc(p.materialsNote || p.description)}</div></div>
                  </div>
                  <div class="accordion-item">
                    <button type="button" class="accordion-trigger" style="padding:0.55rem 0.75rem;font-size:0.78rem" aria-expanded="false">
                      In-store availability ${PB.icon('chevronDown')}
                    </button>
                    <div class="accordion-panel"><div class="accordion-content" style="padding:0 0.75rem 0.7rem;font-size:0.76rem">${PB.esc(p.storeAvailability || 'Available online.')}</div></div>
                  </div>
                  <div class="accordion-item">
                    <button type="button" class="accordion-trigger" style="padding:0.55rem 0.75rem;font-size:0.78rem" aria-expanded="false">
                      Deliveries and returns ${PB.icon('chevronDown')}
                    </button>
                    <div class="accordion-panel"><div class="accordion-content" style="padding:0 0.75rem 0.7rem;font-size:0.76rem">${PB.esc(p.deliveryNote || 'Free 30-day size exchanges.')}</div></div>
                  </div>
                </div>
              ` : `<div class="text-xs muted" style="margin-top:0.35rem">${PB.esc(sel.color)} · Size ${PB.esc(sel.size)} (${fit.label}) · Click to edit</div>`}
            </div>
          </div>`;
      }).join('');

      PB.bindAccordions(wornList);
    }

    function renderParams() {
      PB.qs('#fr-chest').value = params.chest;
      PB.qs('#fr-waist').value = params.waist;
      PB.qs('#fr-hips').value = params.hips;
      PB.qs('#fr-height').value = params.height;
    }

    /* ---------- Events ---------- */
    // Boy / Girl Mannequin Toggle
    PB.qsa('[data-fr-gender]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextG = btn.dataset.frGender;
        if (nextG === gender) return;
        viewMode = 'mannequin';
        triggerLoading(`Switching to ${nextG === 'male' ? 'Boy' : 'Girl'} mannequin...`);
        switchGender(nextG, false);
      });
    });

    // Hanger Gender Filter Chips
    PB.qsa('[data-hanger-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        hangerFilter = btn.dataset.hangerFilter;
        PB.qsa('[data-hanger-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderHanger();
      });
    });

    // Live parameter listeners — typing / stepping Chest, Waist, Hips, Height resizes mannequin IMMEDIATELY!
    ['fr-chest', 'fr-waist', 'fr-hips', 'fr-height'].forEach(id => {
      const inp = PB.qs('#' + id);
      if (!inp) return;
      inp.addEventListener('input', () => {
        const key = id.replace('fr-', '');
        const val = Number(inp.value);
        if (!val || isNaN(val)) return;
        const bounds = { chest: [65, 138], waist: [52, 128], hips: [70, 148], height: [140, 212] }[key];
        params[key] = Math.max(bounds[0], Math.min(bounds[1], val));
        persist();
        renderWorn();
        renderStage();
      });
    });

    // Parameters Form — also auto-recommends & applies matching size when Confirmed!
    PB.qs('#fr-params-form').addEventListener('submit', e => {
      e.preventDefault();
      params = {
        chest: Math.max(65, Math.min(138, Number(PB.qs('#fr-chest').value) || PB.Mannequin.DEFAULT_PARAMS[gender].chest)),
        waist: Math.max(52, Math.min(128, Number(PB.qs('#fr-waist').value) || PB.Mannequin.DEFAULT_PARAMS[gender].waist)),
        hips: Math.max(70, Math.min(148, Number(PB.qs('#fr-hips').value) || PB.Mannequin.DEFAULT_PARAMS[gender].hips)),
        height: Math.max(140, Math.min(212, Number(PB.qs('#fr-height').value) || PB.Mannequin.DEFAULT_PARAMS[gender].height))
      };
      const active = getActiveProduct();
      const rec = PB.Mannequin.recommendSize(gender, params, active && active.sizes);
      wornIds.forEach(id => {
        const pr = outfits.find(o => o.id === id);
        if (pr) selections[id] = Object.assign({}, ensureSelection(pr), { size: PB.Mannequin.recommendSize(gender, params, pr.sizes) });
      });
      fitBadge.innerHTML = `${PB.icon('check')} Mannequin adjusted · Recommended size: <strong>${rec}</strong>`;
      fitBadge.style.display = 'flex';
      persist();
      renderWorn();
      renderStage();
      PB.toast(`Fit updated for ${gender === 'male' ? 'Boy' : 'Girl'} model — recommended ${rec}.`);
    });

    // Selecting a Dress / Garment from "On a hanger"
    hangerRail.addEventListener('click', e => {
      const btn = e.target.closest('[data-hanger-id]');
      if (!btn) return;
      const prod = outfits.find(o => o.id === btn.dataset.hangerId);
      if (!prod) return;
      // AUTO-SWITCH BOMMAI: Boy dress -> Boy bomma, Girl dress -> Girl bomma!
      if (prod.gender === 'male' && gender !== 'male') {
        gender = 'male';
        params = Object.assign({}, PB.Mannequin.DEFAULT_PARAMS.male);
        renderParams();
      } else if (prod.gender === 'female' && gender !== 'female') {
        gender = 'female';
        params = Object.assign({}, PB.Mannequin.DEFAULT_PARAMS.female);
        renderParams();
      }
      wornIds = placeInSlots(wornIds, prod);
      selectedId = prod.id;
      viewMode = 'mannequin';
      persist();
      triggerLoading(`Dressing ${gender === 'male' ? 'Boy' : 'Girl'} model in ${prod.name.split(' ')[0]}...`);
      renderHanger();
      renderWorn();
      renderStage();
    });

    PB.qs('#fr-hanger-search').addEventListener('input', e => {
      hangerQuery = e.target.value;
      renderHanger();
    });

    // Worn list interactions (Color swatch -> garment only! Size -> visible resize!)
    wornList.addEventListener('click', e => {
      const rem = e.target.closest('[data-remove-worn]');
      if (rem) {
        e.stopPropagation();
        const id = rem.dataset.removeWorn;
        wornIds = wornIds.filter(x => x !== id);
        if (selectedId === id) selectedId = wornIds[0] || null;
        persist();
        renderWorn();
        renderHanger();
        renderStage();
        return;
      }
      const colorBtn = e.target.closest('[data-fr-color]');
      if (colorBtn) {
        e.stopPropagation();
        const pid = colorBtn.dataset.frProd;
        const p = outfits.find(o => o.id === pid);
        if (p) {
          selections[pid] = Object.assign({}, ensureSelection(p), { color: colorBtn.dataset.frColor });
          persist();
          renderWorn();
          renderStage(); // Instant isolated garment color change — ZERO body tinting!
        }
        return;
      }
      const sizeBtn = e.target.closest('[data-fr-size]');
      if (sizeBtn) {
        e.stopPropagation();
        const pid = sizeBtn.dataset.frProd;
        const p = outfits.find(o => o.id === pid);
        if (p) {
          selections[pid] = Object.assign({}, ensureSelection(p), { size: sizeBtn.dataset.frSize });
          persist();
          renderWorn();
          renderStage(); // Instant visible garment resizing on mannequin!
        }
        return;
      }
      const row = e.target.closest('[data-select-worn]');
      if (row && !e.target.closest('.accordion')) {
        selectedId = row.dataset.selectWorn;
        persist();
        renderWorn();
        renderStage();
      }
    });

    PB.qs('#fr-zoom-in').addEventListener('click', () => {
      zoomLevel = Math.min(1.42, +(zoomLevel + 0.14).toFixed(2));
      renderStage();
    });
    PB.qs('#fr-zoom-out').addEventListener('click', () => {
      zoomLevel = Math.max(0.86, +(zoomLevel - 0.14).toFixed(2));
      renderStage();
    });
    PB.qs('#fr-angle-prev').addEventListener('click', () => {
      viewMode = viewMode === 'mannequin' ? 'photo' : 'mannequin';
      renderStage();
    });
    PB.qs('#fr-angle-next').addEventListener('click', () => {
      viewMode = viewMode === 'mannequin' ? 'photo' : 'mannequin';
      renderStage();
    });
    if (guidesBtn) {
      guidesBtn.addEventListener('click', () => {
        showGuides = !showGuides;
        guidesBtn.classList.toggle('is-active', showGuides);
        renderStage();
      });
    }

    // Optional consent-gated local photo preview
    const consentBox = PB.qs('#fr-privacy-consent');
    const photoInput = PB.qs('#fr-photo-input');
    const resetPhotoBtn = PB.qs('#fr-reset-photo');
    consentBox.addEventListener('change', () => {
      consentChecked = consentBox.checked;
      photoInput.disabled = !consentChecked;
      if (!consentChecked) {
        userPhotoUrl = null;
        resetPhotoBtn.style.display = 'none';
      }
      renderStage();
    });
    photoInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        PB.toast('Please select an image file (JPG/PNG/WebP).', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        userPhotoUrl = reader.result;
        resetPhotoBtn.style.display = 'inline-flex';
        renderStage();
      };
      reader.readAsDataURL(file);
    });
    resetPhotoBtn.addEventListener('click', () => {
      userPhotoUrl = null;
      photoInput.value = '';
      resetPhotoBtn.style.display = 'none';
      renderStage();
    });

    addBagBtn.addEventListener('click', () => {
      let addedCount = 0;
      wornIds.forEach(id => {
        const p = outfits.find(o => o.id === id);
        if (p && p.inStock) {
          const sel = ensureSelection(p);
          if (PB.store.addToCart(p.id, { size: sel.size, color: sel.color, silent: true })) addedCount++;
        }
      });
      if (addedCount > 0) {
        PB.toast(`Added ${addedCount} outfit piece${addedCount > 1 ? 's' : ''} to your bag.`);
        PB.openMiniCart();
      } else {
        PB.toast('Selected items are currently out of stock.', 'error');
      }
    });

    // Initial Paint
    renderParams();
    renderHanger();
    renderWorn();
    renderStage();
  });
})();
