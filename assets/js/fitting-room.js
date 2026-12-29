/* ==========================================================================
   PrimeBazaar AI Virtual Fitting Room — Frontend-Only UI Prototype
   --------------------------------------------------------------------------
   - Runs 100% client-side with zero external AI services or API credentials.
   - Strictly restricted to eligible Fashion & Clothing outfits (`isOutfit: true`).
   - All non-fashion product IDs redirect back to standard `product.html`.
   - Honest UX workflow:
       1. Customer uploads their own photo (validated locally, EXIF stripped,
          previewed inside browser only — never uploaded anywhere).
       2. Customer browses & filters real PrimeBazaar outfits.
       3. Customer selects colour, size & views live garment cutout preview
          (plus optional Three.js 3D parametric mannequin).
       4. Customer clicks "Try On (Demo Preview)" -> shows processing state ->
          displays a clearly labelled side-by-side Demo Preview (unmodified
          customer photo + selected garment sample — NEVER fake AI output!).
       5. Customer can try another outfit, upload a new photo, add to bag, or
          close the fitting room.
   ========================================================================== */
(function () {
  'use strict';

  const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  const DEMO_PROCESS_MS = 1150;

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

    const frState = PB.store.getState().fittingRoom || {};
    let gender = frState.gender === 'male' ? 'male' : 'female';

    let wornIds = (frState.wornIds || []).filter(id => outfits.some(o => o.id === id));
    if (requestedId && outfits.some(o => o.id === requestedId)) {
      const reqProd = outfits.find(o => o.id === requestedId);
      if (reqProd.gender === 'male' || reqProd.gender === 'female') gender = reqProd.gender;
      wornIds = [requestedId].concat(wornIds.filter(id => id !== requestedId)).slice(0, 3);
    } else if (!wornIds.length) {
      wornIds = ['prod-fsh-16', 'prod-fashion-03', 'prod-fsh-10'].filter(id => outfits.some(o => o.id === id));
    }
    let selectedId = requestedId && wornIds.includes(requestedId) ? requestedId : wornIds[0];

    const defaultP = (M3D && M3D.DEFAULT_PARAMS)
      ? M3D.DEFAULT_PARAMS
      : { female: { chest: 88, waist: 68, hips: 94, height: 168 }, male: { chest: 98, waist: 82, hips: 96, height: 178 } };

    let params = Object.assign({}, defaultP[gender], frState.params || {});
    let selections = Object.assign({}, frState.selections || {});

    // Ephemeral in-memory state (personal photos are NEVER stored in localStorage)
    let personPhotoDataUri = null;
    let personPhotoMeta = '';
    let consentChecked = false;
    let demoResult = null; // { productId, colorName, size }
    let stageView = 'garment'; // 'result' | 'before' | 'garment'
    let isProcessing = false;
    let demoTimerId = null;

    const host3d = PB.qs('#fr-3d-host');
    const studioRig = PB.qs('#fr-studio-rig');
    const stageBadge = PB.qs('#fr-stage-badge');
    const demoPreviewEl = PB.qs('#fr-demo-preview');
    const demoPersonImg = PB.qs('#fr-demo-person-img');
    const demoGarmentImg = PB.qs('#fr-demo-garment-img');
    const demoGarmentMeta = PB.qs('#fr-demo-garment-meta');
    const stage3d = (M3D && host3d) ? M3D.createStageController(host3d) : null;
    const frAmbient = typeof PB.createAmbientBackdrop === 'function' ? PB.createAmbientBackdrop(PB.qs('#fr-ambient')) : { set() {} };

    let mode = 'photo'; // 'photo' (garment / photo / demo preview) | '3d' (optional prototype)
    let zoomLevel = 1;
    let hangerQuery = '';
    let hangerCat = 'all';
    let renderToken = 0;
    let lastStageProdId = null;
    let lastStageColor = null;
    let pendingPopSwatches = false;

    // DOM refs
    const modelImg = PB.qs('#fr-model-img');
    const modeBtn = PB.qs('#fr-mode-toggle');
    const arcPrev = PB.qs('#fr-angle-prev');
    const arcNext = PB.qs('#fr-angle-next');
    const loupeImg = PB.qs('#fr-loupe-img');
    const hangerRail = PB.qs('#fr-hanger-rail');
    const searchInput = PB.qs('#fr-hanger-search');
    const wornThumbs = PB.qs('#fr-worn-thumbs');
    const wornDetail = PB.qs('#fr-worn-detail');
    const tryOnBtn = PB.qs('#fr-tryon-btn');
    const addBagBtn = PB.qs('#fr-add-bag');
    const fitNote = PB.qs('#fr-fit-note');
    const backLink = PB.qs('#fr-back-link');
    const closeLink = PB.qs('#fr-close-link');
    const loadingEl = PB.qs('#fr-loading');
    const loadingText = PB.qs('#fr-loading-text');
    const loadingSub = PB.qs('#fr-loading-sub');
    const cancelJobBtn = PB.qs('#fr-cancel-job');
    const stageNotice = PB.qs('#fr-stage-notice');
    const photoInput = PB.qs('#fr-photo-input');
    const photoThumb = PB.qs('#fr-photo-thumb');
    const uploadCopy = PB.qs('#fr-upload-copy');
    const uploadBtnText = PB.qs('#fr-upload-btn-text');
    const resetPhotoBtn = PB.qs('#fr-reset-photo');
    const fileMeta = PB.qs('#fr-file-meta');
    const fileErr = PB.qs('#fr-file-err');
    const consentBox = PB.qs('#fr-privacy-consent');
    const resultActions = PB.qs('#fr-result-actions');
    const btnViewResult = PB.qs('#fr-view-result');
    const btnViewBefore = PB.qs('#fr-view-before');
    const btnViewGarment = PB.qs('#fr-view-garment');
    const tryAnotherBtn = PB.qs('#fr-try-another');
    const newPhotoBtn = PB.qs('#fr-new-photo-btn');
    const errorBanner = PB.qs('#fr-error-banner');
    const errorTitle = PB.qs('#fr-error-title');
    const errorMsg = PB.qs('#fr-error-msg');
    const retryBtn = PB.qs('#fr-retry-btn');
    const dismissErrBtn = PB.qs('#fr-dismiss-err');
    const genderBtns = PB.qsa('[data-fr-gender]');
    const catPillBtns = PB.qsa('[data-hanger-cat]');
    const stepItems = PB.qsa('#fr-stepper li');

    if (!stage3d && modeBtn) {
      modeBtn.disabled = true;
      modeBtn.title = 'WebGL unavailable on this browser';
    }

    function thumbFor(prod) {
      return CUTOUT_FILES[prod.id] || prod.image;
    }

    function bestGarmentImage(prod) {
      if (!prod) return '';
      return CUTOUT_FILES[prod.id] || prod.image;
    }

    function categoryKeyFor(prod) {
      if (!prod) return 'upper_body';
      if (prod.tryonCategory && /^(dresses|upper_body|lower_body|overall)$/.test(prod.tryonCategory)) {
        return prod.tryonCategory;
      }
      const slot = String(prod.garmentSlot || '').toLowerCase();
      if (slot === 'dress') return 'dresses';
      if (slot === 'bottom') return 'lower_body';
      if (slot === 'full') return 'overall';
      return 'upper_body';
    }

    function formatCategorySpec(prod) {
      if (!prod) return '';
      const slotMap = { dress: 'One-Piece Dress', top: 'Top / Shirt', bottom: 'Trousers', full: 'Co-ord Set' };
      const parts = [slotMap[prod.garmentSlot] || 'Outfit'];
      if (prod.garmentLength) parts.push(prod.garmentLength.replace('-', ' '));
      if (prod.sleeves && prod.sleeves !== 'none') parts.push(prod.sleeves.replace('-', ' '));
      return parts.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' · ');
    }

    function recSizeFor(p, prod) {
      const g = (prod && (prod.gender === 'male' || prod.gender === 'female')) ? prod.gender : gender;
      return (M3D && M3D.recommendSize) ? M3D.recommendSize(g, p, prod && prod.sizes) : 'M';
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

    function getActive() {
      return outfits.find(o => o.id === selectedId) || outfits.find(o => wornIds.includes(o.id)) || null;
    }

    function persist() {
      PB.store.saveFittingRoom({ gender, params, wornIds, selectedId, selections });
    }

    function hasActiveDemoForCurrent() {
      const active = getActive();
      if (!active || !demoResult || !personPhotoDataUri) return false;
      const sel = ensureSelection(active);
      return demoResult.productId === active.id && demoResult.colorName === sel.color && demoResult.size === sel.size;
    }

    function setStageBadge(label, variant) {
      if (!stageBadge) return;
      if (!label) { stageBadge.hidden = true; stageBadge.textContent = ''; return; }
      stageBadge.hidden = false;
      stageBadge.dataset.variant = variant || 'neutral';
      stageBadge.textContent = label;
    }

    function updateStepper() {
      const hasPhoto = Boolean(personPhotoDataUri);
      const hasActive = Boolean(getActive());
      const hasDemo = hasActiveDemoForCurrent();
      stepItems.forEach(li => {
        const n = Number(li.dataset.step);
        li.classList.toggle('is-done',
          (n === 1 && hasPhoto) ||
          (n === 2 && hasPhoto && hasActive) ||
          (n === 3 && hasDemo)
        );
        li.classList.toggle('is-active',
          (n === 1 && !hasPhoto) ||
          (n === 2 && hasPhoto && !hasActive) ||
          (n === 3 && hasPhoto && hasActive && !hasDemo) ||
          (n === 4 && hasDemo)
        );
      });
    }

    function updateTryOnButtonState() {
      const active = getActive();
      if (isProcessing) {
        tryOnBtn.disabled = true;
        tryOnBtn.textContent = 'Preparing preview…';
        return;
      }
      if (!active) {
        tryOnBtn.disabled = true;
        tryOnBtn.textContent = 'Select an outfit first';
        return;
      }
      if (!personPhotoDataUri) {
        tryOnBtn.disabled = false;
        tryOnBtn.textContent = 'Upload photo to Try On';
        return;
      }
      if (!consentChecked) {
        tryOnBtn.disabled = false;
        tryOnBtn.textContent = 'Confirm notice to Try On';
        return;
      }
      tryOnBtn.disabled = false;
      tryOnBtn.textContent = hasActiveDemoForCurrent()
        ? 'Refresh Demo Preview'
        : 'Try On (Demo Preview)';
    }

    function updateFitNote(active, sel) {
      if (!active || !sel || !M3D || !M3D.computeFitMetrics) { fitNote.textContent = ''; return; }
      const m = M3D.computeFitMetrics(gender, params, sel.size, active.garmentSlot || 'top');
      const sign = m.primaryEase >= 0 ? '+' : '';
      const metric = active.garmentSlot === 'bottom'
        ? `Waist ${m.garmentWaistCm} vs ${m.userWaistCm} cm`
        : `Chest ${m.garmentChestCm} vs ${m.userChestCm} cm`;
      fitNote.textContent = `Size ${m.size} · ${metric} (${sign}${m.primaryEase} cm · ${m.label})`;
      fitNote.dataset.tone = m.tone;
    }

    function hideError() {
      errorBanner.hidden = true;
      errorMsg.textContent = '';
    }

    function showError(title, message, actionLabel, showAction) {
      errorTitle.textContent = title || 'Action needed';
      errorMsg.textContent = message || 'Please complete the required step to continue.';
      retryBtn.textContent = actionLabel || 'OK';
      retryBtn.hidden = showAction === false;
      errorBanner.hidden = false;
    }

    function showLoading(msg, sub) {
      loadingText.textContent = msg || 'Preparing demo preview…';
      loadingSub.textContent = sub || 'Frontend UI prototype only — no external AI service called';
      cancelJobBtn.hidden = false;
      loadingEl.classList.add('is-visible');
    }

    function hideLoading() {
      loadingEl.classList.remove('is-visible');
      cancelJobBtn.hidden = true;
    }

    function cancelProcessing() {
      if (demoTimerId !== null) {
        clearTimeout(demoTimerId);
        demoTimerId = null;
      }
      isProcessing = false;
      hideLoading();
      updateTryOnButtonState();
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

    // Isolated colour preview STRICTLY for transparent garment cutouts (never applied to human photos!)
    function cutoutTint(prod, colorObj) {
      if (!prod || !CUTOUT_FILES[prod.id] || !prod.colors || !prod.colors[0] || !colorObj) return 'none';
      if (colorObj.name === prod.colors[0].name) return 'none';
      const b = hexToRgb(prod.colors[0].hex), t = hexToRgb(colorObj.hex);
      const bh = rgbToHsl(b.r, b.g, b.b), th = rgbToHsl(t.r, t.g, t.b);
      if (th.s < 0.08 && th.l < 0.28) return 'grayscale(0.95) brightness(0.62) contrast(1.15)';
      if (th.s < 0.08 && th.l > 0.78) return 'grayscale(0.8) brightness(1.18)';
      if (bh.s < 0.14) return `sepia(0.52) hue-rotate(${Math.round(th.h - 38)}deg) saturate(${Math.min(2.3, 1.1 + th.s).toFixed(2)}) brightness(${Math.max(0.62, Math.min(1.2, 0.65 + th.l * 0.55)).toFixed(2)})`;
      return `hue-rotate(${Math.round(((th.h - bh.h + 540) % 360) - 180)}deg) saturate(${Math.max(0.68, Math.min(1.5, 0.85 + (th.s - bh.s) * 0.8)).toFixed(2)}) brightness(${Math.max(0.68, Math.min(1.24, 0.96 + (th.l - bh.l) * 0.5)).toFixed(2)})`;
    }

    function sizeScaleForCutout(sizeLabel) {
      return { XS: 0.84, S: 0.92, M: 1.0, L: 1.06, XL: 1.12 }[sizeLabel] || 1.0;
    }

    function commitImage(url, className, altText, token, filterCss, motionMode) {
      if (token !== renderToken) return;
      modelImg.hidden = false;
      modelImg.alt = altText || 'Fitting stage preview';
      modelImg.className = className;
      const resolved = /^(data:|https?:|blob:)/i.test(url) ? url : PB.asset(url);
      if (modelImg.getAttribute('src') === resolved) {
        if (motionMode === 'swatch' && typeof PB.swapImageWithMotion === 'function') {
          PB.swapImageWithMotion(modelImg, resolved, {
            mode: 'swatch',
            alt: altText || 'Fitting stage preview',
            onSwap: () => { if (token === renderToken) modelImg.style.filter = filterCss || 'none'; }
          });
        } else {
          modelImg.style.filter = filterCss || 'none';
        }
        return;
      }
      if (motionMode && typeof PB.swapImageWithMotion === 'function') {
        PB.swapImageWithMotion(modelImg, resolved, {
          mode: motionMode,
          alt: altText || 'Fitting stage preview',
          onSwap: () => {
            if (token === renderToken) {
              modelImg.style.filter = filterCss || 'none';
              modelImg.style.opacity = '1';
            }
          }
        });
        return;
      }
      modelImg.style.filter = filterCss || 'none';
      modelImg.style.opacity = '0.2';
      modelImg.onload = () => { if (token === renderToken) modelImg.style.opacity = '1'; };
      modelImg.onerror = () => { if (token === renderToken) modelImg.style.opacity = '1'; };
      modelImg.src = resolved;
    }

    function updateResultToolbar() {
      const hasDemo = hasActiveDemoForCurrent();
      resultActions.hidden = !hasDemo;
      if (!hasDemo) return;
      btnViewResult.classList.toggle('is-active', stageView === 'result');
      btnViewBefore.classList.toggle('is-active', stageView === 'before');
      btnViewGarment.classList.toggle('is-active', stageView === 'garment');
    }

    function updateArcsVisibility() {
      if (!arcPrev || !arcNext) return;
      const canCycle = (mode === '3d' && Boolean(stage3d)) || Boolean(personPhotoDataUri) || hasActiveDemoForCurrent();
      arcPrev.hidden = !canCycle;
      arcNext.hidden = !canCycle;
    }

    function renderStage() {
      const token = ++renderToken;
      const active = getActive();
      const sel = active ? ensureSelection(active) : null;
      const colorObj = active ? ((active.colors || []).find(c => c.name === sel.color) || (active.colors && active.colors[0])) : null;
      const isProdChange = Boolean(active && lastStageProdId && active.id !== lastStageProdId);
      const isColorChange = Boolean(active && sel && lastStageProdId === active.id && lastStageColor && sel.color !== lastStageColor);
      if (active) {
        frAmbient.set(PB.asset(bestGarmentImage(active)), colorObj ? colorObj.hex : '#AFC9D8');
        lastStageProdId = active.id;
        lastStageColor = sel ? sel.color : null;
      }
      const exitHref = active ? `product.html?id=${encodeURIComponent(active.id)}` : 'category-fashion.html';
      if (backLink) backLink.href = exitHref;
      if (closeLink) closeLink.href = exitHref;
      if (active) loupeImg.src = PB.asset(active.fabricImage || bestGarmentImage(active));
      updateFitNote(active, sel);
      genderBtns.forEach(btn => btn.classList.toggle('is-active', btn.dataset.frGender === gender));
      updateStepper();
      updateTryOnButtonState();
      updateResultToolbar();
      updateArcsVisibility();

      // Optional 3D parametric mannequin preview
      if (mode === '3d' && stage3d) {
        host3d.hidden = false;
        studioRig.hidden = true;
        demoPreviewEl.hidden = true;
        resultActions.hidden = true;
        hideError();
        setStageBadge('3D Parametric Prototype · Demo Only', 'neutral');
        if (modeBtn) modeBtn.setAttribute('aria-pressed', 'true');
        stage3d.update({
          gender,
          params,
          entry: active ? { product: active, size: sel.size, colorObj } : null
        });
        stageNotice.innerHTML = `<strong>3D Parametric Prototype:</strong> Drag to rotate 360°. Toggle <strong>3D</strong> off to return to photo &amp; demo preview mode.`;
        return;
      }

      if (host3d) host3d.hidden = true;
      studioRig.hidden = false;
      studioRig.style.transform = 'none';
      if (modeBtn) modeBtn.setAttribute('aria-pressed', 'false');

      // 1. Clearly labelled Side-by-Side Demo Preview (NOT fake AI transformation!)
      if (hasActiveDemoForCurrent() && stageView === 'result') {
        studioRig.classList.remove('is-garment-only');
        modelImg.hidden = true;
        demoPreviewEl.hidden = false;
        demoPreviewEl.style.transform = `scale(${Math.min(1.12, zoomLevel).toFixed(3)})`;
        demoPersonImg.src = personPhotoDataUri;
        demoGarmentImg.src = PB.asset(bestGarmentImage(active));
        demoGarmentImg.alt = active.name;
        const isCutout = Boolean(CUTOUT_FILES[active.id]);
        const tintCss = isCutout ? cutoutTint(active, colorObj) : 'none';
        demoGarmentImg.style.filter = tintCss === 'none' ? 'none' : tintCss;
        demoGarmentMeta.textContent = `${active.name} · Size ${sel.size} · ${sel.color}`;
        setStageBadge('Demo Preview · Not Real AI Output', 'live');
        stageNotice.innerHTML = `<strong>Demo Preview (UI Prototype):</strong> Shows your unmodified photo beside the selected garment sample. No real AI transformation was performed.`;
        return;
      }

      demoPreviewEl.hidden = true;

      // 2. Customer Uploaded Photo Preview (local browser only)
      if (personPhotoDataUri && (stageView === 'before' || !active)) {
        studioRig.classList.remove('is-garment-only');
        modelImg.style.transform = `scale(${zoomLevel.toFixed(3)})`;
        setStageBadge('Your Uploaded Photo · Local Browser Only', 'model');
        commitImage(personPhotoDataUri, 'rush-studio-base is-uploaded', 'Your uploaded photograph', token);
        stageNotice.innerHTML = active
          ? `<strong>Photo Ready:</strong> Tick the demo notice and click <strong>Try On (Demo Preview)</strong> to preview <strong>${PB.esc(active.name)}</strong> beside your photo.`
          : `<strong>Photo Ready:</strong> Now select any fashion outfit from <strong>On a hanger</strong> below.`;
        return;
      }

      // 3. Exact Selected Catalog Garment View (isolated colour & size preview)
      if (active) {
        studioRig.classList.add('is-garment-only');
        const isCutout = Boolean(CUTOUT_FILES[active.id]);
        const fitMeta = (M3D && M3D.computeFitMetrics)
          ? M3D.computeFitMetrics(gender, params, sel.size, active.garmentSlot || 'top')
          : null;
        const sizeTag = fitMeta ? ` · Size ${sel.size} (${fitMeta.label})` : ` · Size ${sel.size}`;
        setStageBadge(formatCategorySpec(active) + sizeTag, 'neutral');
        modelImg.style.transform = isCutout
          ? `scale(${(zoomLevel * sizeScaleForCutout(sel.size)).toFixed(3)})`
          : `scale(${zoomLevel.toFixed(3)})`;
        const tintCss = isCutout ? cutoutTint(active, colorObj) : 'none';
        const finalFilter = tintCss === 'none'
          ? 'none'
          : `${tintCss} drop-shadow(0 20px 26px rgba(23, 25, 28, 0.14))`;
        commitImage(
          bestGarmentImage(active),
          isCutout ? 'rush-studio-base is-solo-garment' : 'rush-studio-base is-catalog-photo',
          active.name,
          token,
          finalFilter,
          isProdChange ? 'arc' : (isColorChange ? 'swatch' : null)
        );
        stageNotice.innerHTML = !personPhotoDataUri
          ? `<strong>Garment Preview (${PB.esc(sel.size)} · ${PB.esc(sel.color)}):</strong> Size &amp; colour update this cutout live. Upload your photo to launch the <strong>Demo Preview</strong>, or toggle <strong>3D</strong>.`
          : `<strong>Ready for Demo Preview:</strong> Click <strong>Try On (Demo Preview)</strong> to view your photo alongside <strong>${PB.esc(active.name)}</strong>.`;
        return;
      }

      // Empty state (no outfit selected)
      studioRig.classList.remove('is-garment-only');
      modelImg.hidden = true;
      setStageBadge('No outfit selected', 'neutral');
      showError('Select an Outfit', 'Choose any fashion outfit from the hanger bar below to preview it.', 'Dismiss', false);
      stageNotice.innerHTML = `<strong>Empty State:</strong> Select an eligible fashion outfit from <strong>On a hanger</strong> below.`;
    }

    // Validate & resize customer photo locally (strips EXIF/GPS metadata automatically)
    function preparePersonPhoto(file) {
      return new Promise((resolve, reject) => {
        if (!file || !ALLOWED_TYPES.includes(file.type)) {
          return reject(new Error('Please choose a JPEG, PNG, or WebP image file.'));
        }
        if (file.size > MAX_UPLOAD_BYTES) {
          return reject(new Error('Image exceeds 8 MB. Please choose a smaller photograph.'));
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the selected image file.'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('File could not be decoded as a valid image.'));
          img.onload = () => {
            if (img.naturalWidth < 300 || img.naturalHeight < 300) {
              return reject(new Error('Photo resolution is too low (minimum 300 × 300 px).'));
            }
            const maxDim = 1280;
            let w = img.naturalWidth, h = img.naturalHeight;
            if (w > maxDim || h > maxDim) {
              const s = maxDim / Math.max(w, h);
              w = Math.round(w * s);
              h = Math.round(h * s);
            }
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            const dataUri = canvas.toDataURL('image/jpeg', 0.88);
            const approxKb = Math.round((dataUri.length * 0.75) / 1024);
            resolve({ dataUri, width: w, height: h, approxKb });
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    // Frontend-only Demo Try-On trigger (NO backend/API calls!)
    function triggerDemoTryOn() {
      hideError();
      const active = getActive();
      if (!active) {
        showError('Select an Outfit', 'Please select a fashion outfit from On a hanger before clicking Try On.', 'OK', false);
        PB.toast('Please select an outfit first.', 'error');
        return;
      }
      if (!personPhotoDataUri) {
        fileErr.textContent = 'Please upload your photograph first.';
        fileErr.hidden = false;
        showError('Upload Required', 'Step 1: Upload your photograph (JPEG, PNG, or WebP, max 8 MB) to run the demo preview.', 'Upload Photo', true);
        PB.toast('Upload your photo first.', 'error');
        return;
      }
      if (!consentChecked) {
        showError('Confirm Prototype Notice', 'Please tick the checkbox acknowledging this is a frontend-only demo preview.', 'OK', false);
        consentBox.focus();
        PB.toast('Please confirm the prototype notice first.', 'error');
        return;
      }

      const sel = ensureSelection(active);
      mode = 'photo';
      isProcessing = true;
      updateTryOnButtonState();
      showLoading('Preparing demo preview…', 'Frontend UI prototype only — no external AI service called');

      demoTimerId = setTimeout(() => {
        demoTimerId = null;
        isProcessing = false;
        hideLoading();
        demoResult = { productId: active.id, colorName: sel.color, size: sel.size };
        stageView = 'result';
        renderStage();
        PB.toast('Demo preview ready (no real AI transformation performed).');
      }, DEMO_PROCESS_MS);
    }

    function renderHanger() {
      const q = hangerQuery.trim().toLowerCase();
      const orderRank = x => {
        if (x.id === 'prod-fsh-16') return 0;
        if (x.id === 'prod-fashion-03') return 1;
        if (x.id === 'prod-fsh-15') return 2;
        if (x.id === 'prod-fsh-10') return 3;
        if (x.id === 'prod-fsh-29') return 4;
        if (x.id === 'prod-fashion-08') return 5;
        if (CUTOUT_FILES[x.id]) return 6;
        return 7;
      };
      const sorted = outfits.slice()
        .sort((a, b) => orderRank(a) - orderRank(b))
        .filter(o => {
          if (hangerCat !== 'all') {
            const c = categoryKeyFor(o);
            if (hangerCat === 'upper_body' && c !== 'upper_body' && c !== 'overall') return false;
            if (hangerCat !== 'upper_body' && c !== hangerCat) return false;
          }
          if (!q) return true;
          return [o.name, o.brand, o.gender, o.garmentSlot, o.garmentType, o.garmentLength].join(' ').toLowerCase().includes(q);
        });

      hangerRail.innerHTML = sorted.map(o => `
        <button type="button" class="rush-hanger-item ${o.id === selectedId ? 'is-active' : ''}" data-hanger="${PB.esc(o.id)}" title="${PB.esc(o.name)} — ${PB.esc(formatCategorySpec(o))}">
          <img src="${PB.asset(thumbFor(o))}" alt="${PB.esc(o.name)}" loading="lazy">
        </button>
      `).join('') || `<span class="text-xs muted" style="padding:0 0.5rem">No matching outfits</span>`;
    }

    function renderWearing() {
      const wornProds = wornIds.map(id => outfits.find(o => o.id === id)).filter(Boolean);
      const total = wornProds.reduce((s, p) => s + p.price, 0);
      addBagBtn.disabled = wornProds.length === 0;
      addBagBtn.textContent = `Add to bag (${wornProds.length})` + (wornProds.length ? ` · ${PB.formatPrice(total)}` : '');

      if (!wornProds.length) {
        wornThumbs.innerHTML = '';
        wornDetail.innerHTML = `<p class="text-xs muted">Select an outfit from <strong>On a hanger</strong> to preview it.</p>`;
        return;
      }

      wornThumbs.innerHTML = wornProds.map(p => `
        <div class="rush-worn-thumb ${p.id === selectedId ? 'is-active' : ''}" data-pick-worn="${PB.esc(p.id)}" title="${PB.esc(p.name)}">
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
          <strong id="fr-active-name" class="pb-mask-block">${PB.esc(active.name)}</strong>
          <div id="fr-active-spec" class="rush-garment-spec pb-mask-block">${PB.esc(formatCategorySpec(active))}</div>
          <div class="rush-prod-meta">
            <span id="fr-active-price" class="price-data pb-mask-wipe">${PB.formatPrice(active.price)}</span>
            <span class="muted">Ref. ${PB.esc(active.sku)}</span>
          </div>
        </div>
        <div class="rush-opt-block">
          <div class="rush-opt-label">Color</div>
          <div class="rush-swatch-row">${swatches}</div>
          <div class="rush-color-name pb-mask-wipe" id="fr-active-color">${PB.esc(sel.color)}</div>
        </div>
        <div class="rush-opt-block">
          <div class="rush-opt-label">Size</div>
          <div class="rush-size-row">${sizes}</div>
        </div>
        <div class="rush-accordions">
          <div class="accordion-item">
            <button type="button" class="accordion-trigger rush-acc-btn" aria-expanded="false">Garment details &amp; care ${PB.icon('chevronDown')}</button>
            <div class="accordion-panel"><div class="accordion-content rush-acc-body">${PB.esc(active.garmentDetails || active.materialsNote || active.description)}</div></div>
          </div>
          <div class="accordion-item">
            <button type="button" class="accordion-trigger rush-acc-btn" aria-expanded="false">Deliveries and returns ${PB.icon('chevronDown')}</button>
            <div class="accordion-panel"><div class="accordion-content rush-acc-body">${PB.esc(active.deliveryNote || 'Free 30-day size exchanges.')}</div></div>
          </div>
        </div>
      `;
      PB.bindAccordions(wornDetail);
      if (pendingPopSwatches && typeof PB.popSwatches === 'function') {
        PB.popSwatches(wornDetail, '.rush-swatch');
        pendingPopSwatches = false;
      }
    }

    function renderParams() {
      PB.qs('#fr-chest').value = params.chest;
      PB.qs('#fr-waist').value = params.waist;
      PB.qs('#fr-hips').value = params.hips;
      PB.qs('#fr-height').value = params.height;
    }

    function selectProduct(id) {
      if (!id) return;
      const picked = outfits.find(o => o.id === id);
      if (!picked) return;
      cancelProcessing();
      hideError();

      if ((picked.gender === 'male' || picked.gender === 'female') && picked.gender !== gender) {
        gender = picked.gender;
        params = Object.assign({}, defaultP[gender]);
        renderParams();
      }
      if (!wornIds.includes(id)) {
        wornIds.unshift(id);
        if (wornIds.length > 3) wornIds.pop();
      }
      selectedId = id;
      pendingPopSwatches = true;
      stageView = hasActiveDemoForCurrent() ? 'result' : 'garment';
      persist();
      renderHanger();
      renderWearing();
      renderStage();
      if (typeof PB.maskSwapText === 'function') {
        PB.maskSwapText(PB.qs('#fr-active-name'), picked.name, { tone: 'dark', block: true, force: true, duration: 420 });
        PB.maskSwapText(PB.qs('#fr-active-spec'), formatCategorySpec(picked), { tone: 'muted', block: true, force: true, duration: 430, delay: 40 });
        PB.maskSwapText(PB.qs('#fr-active-price'), PB.formatPrice(picked.price), { tone: 'dark', force: true, duration: 380, delay: 55 });
      }
    }

    /* ---------- Event Wiring (single binding per element) ---------- */
    photoInput.addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      fileErr.hidden = true;
      hideError();
      try {
        const prepared = await preparePersonPhoto(file);
        personPhotoDataUri = prepared.dataUri;
        personPhotoMeta = `Loaded locally · ${prepared.width}×${prepared.height} JPEG · ${prepared.approxKb} KB (EXIF stripped)`;
        demoResult = null;
        stageView = 'before';
        photoThumb.src = personPhotoDataUri;
        photoThumb.hidden = false;
        uploadCopy.hidden = true;
        uploadBtnText.textContent = 'Replace Photo';
        resetPhotoBtn.hidden = false;
        fileMeta.textContent = personPhotoMeta;
        renderStage();
      } catch (err) {
        fileErr.textContent = err && err.message ? err.message : 'Invalid image file.';
        fileErr.hidden = false;
        photoInput.value = '';
      }
    });

    resetPhotoBtn.addEventListener('click', () => {
      cancelProcessing();
      personPhotoDataUri = null;
      personPhotoMeta = '';
      demoResult = null;
      stageView = 'garment';
      photoInput.value = '';
      photoThumb.removeAttribute('src');
      photoThumb.hidden = true;
      uploadCopy.hidden = false;
      uploadBtnText.textContent = 'Upload Photo';
      resetPhotoBtn.hidden = true;
      fileMeta.textContent = '';
      fileErr.hidden = true;
      hideError();
      renderStage();
    });

    consentBox.addEventListener('change', () => {
      consentChecked = consentBox.checked;
      updateTryOnButtonState();
    });

    tryOnBtn.addEventListener('click', triggerDemoTryOn);
    retryBtn.addEventListener('click', () => {
      hideError();
      if (!personPhotoDataUri) photoInput.click();
    });
    dismissErrBtn.addEventListener('click', hideError);
    cancelJobBtn.addEventListener('click', () => {
      cancelProcessing();
      PB.toast('Demo preview cancelled.');
    });

    btnViewResult.addEventListener('click', () => { stageView = 'result'; renderStage(); });
    btnViewBefore.addEventListener('click', () => { stageView = 'before'; renderStage(); });
    btnViewGarment.addEventListener('click', () => { stageView = 'garment'; renderStage(); });
    tryAnotherBtn.addEventListener('click', () => {
      const card = PB.qs('.rush-hanger-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      searchInput.classList.add('is-open');
      searchInput.focus();
      PB.toast('Pick another outfit from On a hanger.');
    });
    newPhotoBtn.addEventListener('click', () => photoInput.click());

    hangerRail.addEventListener('click', e => {
      const btn = e.target.closest('[data-hanger]');
      if (btn) selectProduct(btn.dataset.hanger);
    });
    catPillBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        hangerCat = btn.dataset.hangerCat;
        catPillBtns.forEach(b => b.classList.toggle('is-active', b === btn));
        renderHanger();
      });
    });

    PB.qs('#fr-hanger-prev').addEventListener('click', () => hangerRail.scrollBy({ left: -240, behavior: 'smooth' }));
    PB.qs('#fr-hanger-next').addEventListener('click', () => hangerRail.scrollBy({ left: 240, behavior: 'smooth' }));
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
        stageView = hasActiveDemoForCurrent() ? 'result' : 'garment';
        persist();
        renderHanger();
        renderWearing();
        renderStage();
        return;
      }
      const pick = e.target.closest('[data-pick-worn]');
      if (pick) selectProduct(pick.dataset.pickWorn);
    });

    wornDetail.addEventListener('click', e => {
      const col = e.target.closest('[data-color]');
      if (col) {
        const a = getActive();
        if (!a) return;
        const nextColor = col.dataset.color;
        selections[a.id] = Object.assign({}, ensureSelection(a), { color: nextColor });
        stageView = hasActiveDemoForCurrent() ? 'result' : 'garment';
        persist();
        // Update swatch active state in-place so the Kalli concentric ripple ring completes cleanly!
        PB.qsa('.rush-swatch', wornDetail).forEach(s => s.classList.toggle('is-active', s === col));
        if (typeof PB.triggerSwatchRipple === 'function') PB.triggerSwatchRipple(col);
        if (typeof PB.maskSwapText === 'function') {
          PB.maskSwapText(PB.qs('#fr-active-color'), nextColor, { tone: 'muted', duration: 340 });
        } else {
          const cLbl = PB.qs('#fr-active-color');
          if (cLbl) cLbl.textContent = nextColor;
        }
        renderStage();
        return;
      }
      const sz = e.target.closest('[data-size]');
      if (sz) {
        const a = getActive();
        if (!a) return;
        selections[a.id] = Object.assign({}, ensureSelection(a), { size: sz.dataset.size });
        stageView = hasActiveDemoForCurrent() ? 'result' : 'garment';
        persist();
        PB.qsa('.rush-size', wornDetail).forEach(s => s.classList.toggle('is-active', s === sz));
        renderStage();
      }
    });

    function readLiveParams() {
      const def = defaultP[gender];
      params = {
        chest: Math.max(68, Math.min(136, Number(PB.qs('#fr-chest').value) || def.chest)),
        waist: Math.max(52, Math.min(126, Number(PB.qs('#fr-waist').value) || def.waist)),
        hips:  Math.max(72, Math.min(146, Number(PB.qs('#fr-hips').value) || def.hips)),
        height: Math.max(142, Math.min(208, Number(PB.qs('#fr-height').value) || def.height))
      };
    }
    ['#fr-chest', '#fr-waist', '#fr-hips', '#fr-height'].forEach(sel => {
      const el = PB.qs(sel);
      if (!el) return;
      el.addEventListener('input', () => {
        if (!Number.isFinite(Number(el.value)) || Number(el.value) < 40) return;
        readLiveParams(); persist(); renderStage();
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
      persist(); renderParams(); renderWearing(); renderStage();
      PB.toast(`Recommended size ${rec} applied.`);
    });
    genderBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const next = btn.dataset.frGender === 'male' ? 'male' : 'female';
        if (next === gender) return;
        gender = next;
        params = Object.assign({}, defaultP[gender]);
        renderParams(); persist(); renderStage();
      });
    });

    if (modeBtn && stage3d) {
      modeBtn.addEventListener('click', () => {
        mode = mode === '3d' ? 'photo' : '3d';
        renderStage();
      });
    }

    PB.qs('#fr-zoom-in').addEventListener('click', () => {
      if (mode === '3d' && stage3d) stage3d.zoomBy(-0.35);
      else { zoomLevel = Math.min(1.4, +(zoomLevel + 0.12).toFixed(2)); renderStage(); }
    });
    PB.qs('#fr-zoom-out').addEventListener('click', () => {
      if (mode === '3d' && stage3d) stage3d.zoomBy(0.35);
      else { zoomLevel = Math.max(0.88, +(zoomLevel - 0.12).toFixed(2)); renderStage(); }
    });
    PB.qs('#fr-angle-prev').addEventListener('click', () => {
      if (mode === '3d' && stage3d) { stage3d.rotateBy(-Math.PI / 3); return; }
      const order = hasActiveDemoForCurrent() ? ['result', 'before', 'garment'] : (personPhotoDataUri ? ['before', 'garment'] : ['garment']);
      stageView = order[(order.indexOf(stageView) + order.length - 1) % order.length];
      renderStage();
    });
    PB.qs('#fr-angle-next').addEventListener('click', () => {
      if (mode === '3d' && stage3d) { stage3d.rotateBy(Math.PI / 3); return; }
      const order = hasActiveDemoForCurrent() ? ['result', 'before', 'garment'] : (personPhotoDataUri ? ['before', 'garment'] : ['garment']);
      stageView = order[(order.indexOf(stageView) + 1) % order.length];
      renderStage();
    });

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
