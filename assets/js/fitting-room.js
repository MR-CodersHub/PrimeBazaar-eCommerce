/* ==========================================================================
   PrimeBazaar AI Fitting Room Controller (Reference 4 Layout, Soft-Blue Theme)
   STRICT RULE: Available ONLY for eligible fashion & clothing outfit products.
   Clearly labeled as a client-side interactive UI prototype (no real AI API).
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page !== 'fitting-room') return;
    PB.initShell();

    const requestedId = PB.getParam('id');
    const outfits = PB.store.getOutfits();

    // GUARD: If user navigates to fitting room with a NON-outfit product ID, redirect immediately!
    if (requestedId) {
      const target = PB.store.getProductById(requestedId);
      if (target && !target.isOutfit) {
        window.location.replace(`product.html?id=${encodeURIComponent(requestedId)}`);
        return;
      }
    }

    const frState = PB.store.getState().fittingRoom;
    let wornIds = (frState.wornIds || []).filter(id => outfits.some(o => o.id === id));
    if (requestedId && outfits.some(o => o.id === requestedId) && !wornIds.includes(requestedId)) {
      wornIds.unshift(requestedId);
    }
    if (!wornIds.length && outfits.length) {
      wornIds = [outfits[0].id];
    }

    let selectedId = requestedId && wornIds.includes(requestedId) ? requestedId : wornIds[0];
    let params = Object.assign({ chest: 88, waist: 68, hips: 94, height: 168 }, frState.params || {});
    let selections = Object.assign({}, frState.selections || {});
    let zoomLevel = 1;
    let angleIndex = 0; // 0 Front Look, 1 Alternate Angle/Detail, 2 Studio Flat
    let userPhotoUrl = null;
    let consentChecked = false;
    let hangerQuery = '';

    const stageModelImg = PB.qs('#fr-model-img');
    const loupeImg = PB.qs('#fr-loupe-img');
    const loupeLabel = PB.qs('#fr-loupe-label');
    const angleLabel = PB.qs('#fr-angle-label');
    const loadingOverlay = PB.qs('#fr-loading');
    const hotspotsHost = PB.qs('#fr-hotspots');
    const hangerRail = PB.qs('#fr-hanger-rail');
    const wornList = PB.qs('#fr-worn-list');
    const addBagBtn = PB.qs('#fr-add-bag');
    const fitBadge = PB.qs('#fr-fit-result');
    const stageNotice = PB.qs('#fr-stage-notice');
    const backLink = PB.qs('#fr-back-link');

    function ensureSelection(prod) {
      if (!selections[prod.id]) {
        selections[prod.id] = {
          color: prod.colors && prod.colors[0] ? prod.colors[0].name : 'Default',
          size: recommendSize(params, prod)
        };
      }
      return selections[prod.id];
    }

    function recommendSize(p, prod) {
      const chest = Number(p.chest) || 88;
      const waist = Number(p.waist) || 68;
      let ideal = 'M';
      if (chest < 84 && waist < 65) ideal = 'XS';
      else if (chest < 90 && waist < 72) ideal = 'S';
      else if (chest < 97 && waist < 79) ideal = 'M';
      else if (chest < 105 && waist < 88) ideal = 'L';
      else ideal = 'XL';
      if (prod && prod.sizes && prod.sizes.length) {
        if (prod.sizes.includes(ideal)) return ideal;
        return prod.sizes[Math.min(1, prod.sizes.length - 1)];
      }
      return ideal;
    }

    function triggerSimulatedPreview(label) {
      loadingOverlay.classList.add('is-visible');
      const txt = PB.qs('#fr-loading-text');
      if (txt) txt.textContent = label || 'Updating outfit preview (UI prototype)...';
      setTimeout(() => loadingOverlay.classList.remove('is-visible'), 360);
    }

    function persist() {
      PB.store.saveFittingRoom({ params, wornIds, selectedId, selections });
    }

    function getActiveProduct() {
      return outfits.find(o => o.id === selectedId) || outfits[0];
    }

    function renderStage() {
      const active = getActiveProduct();
      if (!active) return;
      const sel = ensureSelection(active);
      const colorObj = (active.colors || []).find(c => c.name === sel.color) || (active.colors && active.colors[0]);

      if (backLink) {
        backLink.href = `product.html?id=${encodeURIComponent(active.id)}`;
      }

      const views = [
        { label: 'Front Look', img: active.fittingImage || active.image },
        { label: 'Detail Crop', img: active.gallery && active.gallery[1] ? active.gallery[1] : active.image },
        { label: 'Collection View', img: active.gallery && active.gallery[2] ? active.gallery[2] : active.image }
      ];
      const currentView = views[angleIndex % views.length];

      if (userPhotoUrl && consentChecked) {
        stageModelImg.src = userPhotoUrl;
        stageModelImg.style.filter = 'drop-shadow(0 18px 24px rgba(23,25,28,0.16))';
        angleLabel.textContent = 'Local Photo Preview';
        stageNotice.innerHTML = `${PB.icon('shield')} <span>Local preview only — photo never leaves your browser. Prototype does not perform real AI garment warping.</span>`;
      } else {
        stageModelImg.src = PB.asset(currentView.img);
        const cssFilter = colorObj && colorObj.filter && colorObj.filter !== 'none' ? colorObj.filter + ' ' : '';
        stageModelImg.style.filter = `${cssFilter}drop-shadow(0 22px 26px rgba(23,25,28,0.14))`;
        angleLabel.textContent = currentView.label;
        stageNotice.innerHTML = `${PB.icon('info')} <span><strong>UI Prototype:</strong> Simulated preview for outfit styling &amp; sizing. Production AI try-on requires an approved API &amp; privacy review.</span>`;
      }

      stageModelImg.style.transform = `scale(${zoomLevel})`;
      loupeImg.src = PB.asset(active.fabricImage || active.image);
      loupeLabel.textContent = sel.color ? sel.color.split(' ')[0] + ' Fabric' : 'Fabric Detail';

      // Interactive Hotspots (only for studio model default view)
      if (!userPhotoUrl && active.hotspots && angleIndex === 0) {
        hotspotsHost.innerHTML = active.hotspots.map(h => `
          <button type="button" class="hotspot-dot ${h.targetId === selectedId ? 'is-active' : ''}"
            style="left:${h.x}%;top:${h.y}%"
            data-hotspot-id="${PB.esc(h.targetId)}"
            title="Inspect ${PB.esc(h.label)}"
            aria-label="Inspect ${PB.esc(h.label)}"></button>
        `).join('');
      } else {
        hotspotsHost.innerHTML = '';
      }
    }

    function renderHanger() {
      const q = hangerQuery.trim().toLowerCase();
      const filtered = outfits.filter(o =>
        !q || [o.name, o.brand, o.garmentSlot, (o.tags || []).join(' ')].join(' ').toLowerCase().includes(q)
      );
      if (!filtered.length) {
        hangerRail.innerHTML = `<div class="text-xs muted" style="padding:1rem">No matching outfit pieces found on the hanger.</div>`;
        return;
      }
      hangerRail.innerHTML = filtered.map(o => {
        const isWorn = wornIds.includes(o.id);
        return `
          <button type="button" class="hanger-item ${isWorn ? 'is-worn' : ''}" data-hanger-id="${PB.esc(o.id)}" title="${PB.esc(o.name)}">
            <img src="${PB.asset(o.image)}" alt="${PB.esc(o.name)}" loading="lazy">
            <span>${PB.esc(o.name.split(' ')[0])}</span>
          </button>`;
      }).join('');
    }

    function renderWorn() {
      if (!wornIds.length) {
        wornList.innerHTML = `<div class="notice-banner">${PB.icon('hanger')}<span>Select any outfit from <strong>On a hanger</strong> below to preview it here.</span></div>`;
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
        const swatches = (p.colors || []).map(c => `
          <button type="button" class="swatch-dot ${sel.color === c.name ? 'is-active' : ''}"
            style="background:${c.hex}"
            data-fr-color="${PB.esc(c.name)}" data-fr-prod="${PB.esc(p.id)}"
            title="${PB.esc(c.name)}" aria-label="Color ${PB.esc(c.name)}"></button>
        `).join('');
        const sizes = (p.sizes || ['S', 'M', 'L']).map(sz => `
          <button type="button" class="size-pill ${sel.size === sz ? 'is-active' : ''}"
            style="min-width:36px;height:32px;font-size:0.72rem"
            data-fr-size="${PB.esc(sz)}" data-fr-prod="${PB.esc(p.id)}">${PB.esc(sz)}</button>
        `).join('');

        return `
          <div class="worn-item-row ${isActive ? 'is-active' : ''}" data-select-worn="${PB.esc(p.id)}">
            <div class="worn-thumb-wrap">
              <img src="${PB.asset(p.image)}" alt="${PB.esc(p.name)}">
              <button type="button" class="worn-remove" data-remove-worn="${PB.esc(p.id)}" aria-label="Remove ${PB.esc(p.name)}">×</button>
            </div>
            <div style="flex:1;min-width:0">
              <div class="flex justify-between items-center gap-2">
                <strong style="font-size:0.86rem;line-height:1.25">${PB.esc(p.name)}</strong>
              </div>
              <div class="flex items-center justify-between mt-2" style="margin-top:0.2rem">
                <span class="price-data text-sm">${PB.formatPrice(p.price)}</span>
                <span class="text-xs muted">${PB.esc(p.sku)}</span>
              </div>
              ${isActive ? `
                <div class="mt-2" style="margin-top:0.6rem">
                  <div class="text-xs muted mb-2" style="margin-bottom:0.35rem">Color: <strong style="color:var(--color-black)">${PB.esc(sel.color)}</strong></div>
                  <div class="swatch-row">${swatches}</div>
                </div>
                <div class="mt-2" style="margin-top:0.65rem">
                  <div class="text-xs muted mb-2" style="margin-bottom:0.35rem">Size: <strong style="color:var(--color-black)">${PB.esc(sel.size)}</strong></div>
                  <div class="size-pill-row">${sizes}</div>
                </div>
                <div class="accordion mt-2" style="margin-top:0.75rem;gap:0.4rem">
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
              ` : `<div class="text-xs muted" style="margin-top:0.35rem">${PB.esc(sel.color)} · Size ${PB.esc(sel.size)} · Click to edit</div>`}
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
    PB.qs('#fr-params-form').addEventListener('submit', e => {
      e.preventDefault();
      params = {
        chest: Math.max(60, Math.min(140, Number(PB.qs('#fr-chest').value) || 88)),
        waist: Math.max(50, Math.min(130, Number(PB.qs('#fr-waist').value) || 68)),
        hips: Math.max(65, Math.min(150, Number(PB.qs('#fr-hips').value) || 94)),
        height: Math.max(135, Math.min(215, Number(PB.qs('#fr-height').value) || 168))
      };
      const active = getActiveProduct();
      const rec = recommendSize(params, active);
      wornIds.forEach(id => {
        const pr = outfits.find(o => o.id === id);
        if (pr) {
          selections[id] = Object.assign({}, ensureSelection(pr), { size: recommendSize(params, pr) });
        }
      });
      fitBadge.innerHTML = `${PB.icon('check')} Recommended fit: <strong>Size ${rec}</strong> applied to your outfit`;
      fitBadge.style.display = 'flex';
      persist();
      triggerSimulatedPreview('Calculating fit recommendation...');
      renderWorn();
      PB.toast(`Fit updated — recommended size ${rec}.`);
    });

    hangerRail.addEventListener('click', e => {
      const btn = e.target.closest('[data-hanger-id]');
      if (!btn) return;
      const id = btn.dataset.hangerId;
      if (!wornIds.includes(id)) {
        wornIds.unshift(id);
        if (wornIds.length > 4) wornIds.pop();
      }
      selectedId = id;
      angleIndex = 0;
      persist();
      triggerSimulatedPreview('Switching garment on canvas...');
      renderHanger();
      renderWorn();
      renderStage();
    });

    PB.qs('#fr-hanger-search').addEventListener('input', e => {
      hangerQuery = e.target.value;
      renderHanger();
    });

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
          triggerSimulatedPreview('Previewing shade variation...');
          renderWorn();
          renderStage();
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
        }
        return;
      }
      const row = e.target.closest('[data-select-worn]');
      if (row && !e.target.closest('.accordion')) {
        selectedId = row.dataset.selectWorn;
        angleIndex = 0;
        persist();
        renderWorn();
        renderStage();
      }
    });

    hotspotsHost.addEventListener('click', e => {
      const dot = e.target.closest('[data-hotspot-id]');
      if (!dot) return;
      const tid = dot.dataset.hotspotId;
      if (outfits.some(o => o.id === tid)) {
        if (!wornIds.includes(tid)) wornIds.unshift(tid);
        selectedId = tid;
        persist();
        triggerSimulatedPreview('Focusing garment...');
        renderHanger();
        renderWorn();
        renderStage();
      }
    });

    PB.qs('#fr-zoom-in').addEventListener('click', () => {
      zoomLevel = Math.min(1.5, +(zoomLevel + 0.14).toFixed(2));
      renderStage();
    });
    PB.qs('#fr-zoom-out').addEventListener('click', () => {
      zoomLevel = Math.max(0.86, +(zoomLevel - 0.14).toFixed(2));
      renderStage();
    });
    PB.qs('#fr-angle-prev').addEventListener('click', () => {
      angleIndex = (angleIndex + 2) % 3;
      renderStage();
    });
    PB.qs('#fr-angle-next').addEventListener('click', () => {
      angleIndex = (angleIndex + 1) % 3;
      renderStage();
    });

    // Optional Client-Side Photo Preview + Privacy Consent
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
        triggerSimulatedPreview('Loading local photo preview...');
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
          if (PB.store.addToCart(p.id, { size: sel.size, color: sel.color, silent: true })) {
            addedCount++;
          }
        }
      });
      if (addedCount > 0) {
        PB.toast(`Added ${addedCount} outfit piece${addedCount > 1 ? 's' : ''} to your bag.`);
        PB.openMiniCart();
      } else {
        PB.toast('Selected items are currently out of stock.', 'error');
      }
    });

    // Initial render
    renderParams();
    renderHanger();
    renderWorn();
    renderStage();
  });
})();
