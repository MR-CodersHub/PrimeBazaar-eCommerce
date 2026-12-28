/* ==========================================================================
   PrimeBazaar Studio Mannequin ("Bommai") & Layered Garment Engine
   - Separate anatomically proportioned Boy (male) & Girl (female) mannequins
   - Garment layers render ABOVE the mannequin body: changing dress swaps
     actual silhouette/cut/pattern; changing colour ONLY updates garment fills
     (skin, face, hair, shoes and backdrop are NEVER tinted).
   - Garment scale & hem length visibly resize relative to body parameters
     whenever Size (XS-XL) or measurements (Chest/Waist/Hips/Height) change.
   ========================================================================== */
(function (global) {
  'use strict';

  global.PB = global.PB || {};

  const SIZE_CHARTS = {
    female: {
      chest: { XS: 80, S: 86, M: 92, L: 99, XL: 108 },
      waist: { XS: 62, S: 68, M: 74, L: 81, XL: 90 },
      hips:  { XS: 88, S: 94, M: 100, L: 107, XL: 116 }
    },
    male: {
      chest: { XS: 88, S: 94, M: 100, L: 108, XL: 116 },
      waist: { XS: 74, S: 80, M: 86, L: 94, XL: 102 },
      hips:  { XS: 89, S: 95, M: 101, L: 108, XL: 115 }
    }
  };

  const DEFAULT_PARAMS = {
    female: { chest: 88, waist: 68, hips: 94, height: 168 },
    male:   { chest: 98, waist: 82, hips: 96, height: 178 }
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#AFC9D8').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function shade(hex, delta) {
    const { r, g, b } = hexToRgb(hex);
    const fn = v => clamp(Math.round(v + (delta * 255)), 0, 255);
    return `rgb(${fn(r)}, ${fn(g)}, ${fn(b)})`;
  }

  function isLightHex(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 195;
  }

  function computeFitMetrics(gender, params, sizeLabel, slot) {
    const g = gender === 'male' ? 'male' : 'female';
    const chart = SIZE_CHARTS[g];
    const base = DEFAULT_PARAMS[g];
    const sz = chart.chest[sizeLabel] !== undefined ? sizeLabel : 'M';

    const userChest = clamp(Number(params.chest) || base.chest, 65, 138);
    const userWaist = clamp(Number(params.waist) || base.waist, 52, 128);
    const userHips  = clamp(Number(params.hips) || base.hips, 70, 148);
    const userHeight = clamp(Number(params.height) || base.height, 140, 212);

    const gChest = chart.chest[sz];
    const gWaist = chart.waist[sz];
    const gHips = chart.hips[sz];

    const chestEase = gChest - userChest;
    const waistEase = gWaist - userWaist;
    const hipEase = gHips - userHips;

    // Primary ease metric depends on slot
    const primaryEase = slot === 'bottom' ? Math.round((waistEase + hipEase) / 2) : chestEase;

    let label = 'Perfect Fit';
    let tone = 'success';
    let gaugePct = 50; // 0 = very tight, 50 = perfect, 100 = oversized
    let tip = 'Balanced drape across shoulders and torso.';

    if (primaryEase <= -5) {
      label = 'Too Tight';
      tone = 'danger';
      gaugePct = 10;
      tip = `Consider sizing up (+1 or +2 sizes). ${slot === 'bottom' ? 'Waist/hips' : 'Chest'} runs ${Math.abs(primaryEase)} cm snug.`;
    } else if (primaryEase <= -1) {
      label = 'Snug / Fitted';
      tone = 'warning';
      gaugePct = 28;
      tip = 'Close body-skimming fit; may feel firm over inner layers.';
    } else if (primaryEase <= 6) {
      label = 'Perfect Fit';
      tone = 'success';
      gaugePct = 52;
      tip = `Ideal studio fit with +${primaryEase} cm ease for easy movement.`;
    } else if (primaryEase <= 12) {
      label = 'Relaxed Fit';
      tone = 'info';
      gaugePct = 74;
      tip = `Roomy contemporary drape (+${primaryEase} cm ease) great for layering.`;
    } else {
      label = 'Oversized';
      tone = 'info';
      gaugePct = 92;
      tip = `Generous oversized silhouette (+${primaryEase} cm ease); size down for a closer cut.`;
    }

    // Visual garment transforms relative to mannequin anchor (VERY clearly visible!)
    const sizeOrder = { XS: -2, S: -1, M: 0, L: 1, XL: 2 };
    const relStep = (sizeOrder[sz] !== undefined ? sizeOrder[sz] : 0);
    // Combine actual ease + discrete size step so changing XS->S->M->L->XL ALWAYS visibly resizes!
    const rawEaseFactor = clamp(primaryEase / 100, -0.09, 0.16);
    const sx = clamp(1 + rawEaseFactor + relStep * 0.025, 0.89, 1.22);
    const sy = clamp(1 + rawEaseFactor * 0.65 + relStep * 0.022, 0.91, 1.15);

    // Body silhouette scale (subtle realistic calibration)
    const bodySX = clamp(1 + (userChest - base.chest) * 0.0042, 0.90, 1.13);
    const bodySY = clamp(1 + (userHeight - base.height) * 0.0030, 0.92, 1.07);

    return {
      size: sz,
      chestEase,
      waistEase,
      hipEase,
      primaryEase,
      label,
      tone,
      gaugePct,
      tip,
      sx: Number(sx.toFixed(3)),
      sy: Number(sy.toFixed(3)),
      bodySX: Number(bodySX.toFixed(3)),
      bodySY: Number(bodySY.toFixed(3)),
      isTight: primaryEase <= -2,
      isOversized: primaryEase >= 11
    };
  }

  function recommendSize(gender, params, availableSizes) {
    const g = gender === 'male' ? 'male' : 'female';
    const chart = SIZE_CHARTS[g];
    const chest = Number(params.chest) || DEFAULT_PARAMS[g].chest;
    const target = chest + 3; // comfortable ~3 cm ease
    const order = ['XS', 'S', 'M', 'L', 'XL'];
    let best = 'M';
    let bestDiff = 999;
    order.forEach(sz => {
      if (availableSizes && availableSizes.length && !availableSizes.includes(sz)) return;
      const diff = Math.abs(chart.chest[sz] - target);
      if (diff < bestDiff) { bestDiff = diff; best = sz; }
    });
    return best;
  }

  /* ---------- Build Fabric Pattern Definitions (colored ONLY by active garment hex!) ---------- */
  function buildGarmentPatterns(uid, type, baseHex, accentHex) {
    const dark = shade(baseHex, -0.22);
    const deeper = shade(baseHex, -0.34);
    const light = shade(baseHex, 0.14);
    const acc = accentHex || (isLightHex(baseHex) ? '#58798C' : '#F0ECE3');

    const grad = `
      <linearGradient id="g-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${dark}"/>
        <stop offset="22%" stop-color="${baseHex}"/>
        <stop offset="50%" stop-color="${light}"/>
        <stop offset="78%" stop-color="${baseHex}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
      <linearGradient id="g-${uid}-v" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${light}"/>
        <stop offset="55%" stop-color="${baseHex}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
    `;

    let pat = '';
    if (type === 'check-shirt' || type === 'plaid-shirt') {
      pat = `
        <pattern id="p-${uid}" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="${baseHex}"/>
          <rect x="0" y="0" width="9" height="18" fill="${dark}" opacity="0.32"/>
          <rect x="0" y="0" width="18" height="9" fill="${dark}" opacity="0.32"/>
          <line x1="0" y1="9" x2="18" y2="9" stroke="${deeper}" stroke-width="0.9" opacity="0.65"/>
          <line x1="9" y1="0" x2="9" y2="18" stroke="${deeper}" stroke-width="0.9" opacity="0.65"/>
          <line x1="0" y1="0" x2="18" y2="0" stroke="${acc}" stroke-width="0.6" opacity="0.5"/>
          <line x1="0" y1="0" x2="0" y2="18" stroke="${acc}" stroke-width="0.6" opacity="0.5"/>
        </pattern>`;
    } else if (type === 'tartan-dress') {
      pat = `
        <pattern id="p-${uid}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="22" height="22" fill="${baseHex}"/>
          <rect x="0" y="0" width="6" height="22" fill="${deeper}" opacity="0.48"/>
          <rect x="0" y="0" width="22" height="6" fill="${deeper}" opacity="0.48"/>
          <line x1="14" y1="0" x2="14" y2="22" stroke="${acc}" stroke-width="1" opacity="0.72"/>
          <line x1="0" y1="14" x2="22" y2="14" stroke="${acc}" stroke-width="1" opacity="0.72"/>
        </pattern>`;
    } else if (type === 'polka-frock') {
      pat = `
        <pattern id="p-${uid}" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="${baseHex}"/>
          <circle cx="7" cy="7" r="4.3" fill="${acc}" opacity="0.88"/>
          <circle cx="19" cy="18" r="3.4" fill="${shade(acc, 0.16)}" opacity="0.75"/>
          <circle cx="20" cy="5" r="2.2" fill="${shade(acc, -0.1)}" opacity="0.6"/>
        </pattern>`;
    } else if (type === 'fair-isle') {
      pat = `
        <pattern id="p-${uid}" width="24" height="30" patternUnits="userSpaceOnUse">
          <rect width="24" height="30" fill="${baseHex}"/>
          <rect x="0" y="6" width="24" height="5" fill="#F1ECE2" opacity="0.85"/>
          <rect x="0" y="18" width="24" height="4" fill="${deeper}" opacity="0.65"/>
          <polygon points="12,1 16,6 12,11 8,6" fill="${dark}" opacity="0.8"/>
          <polygon points="0,12 4,17 0,22" fill="#F1ECE2" opacity="0.7"/>
          <polygon points="24,12 20,17 24,22" fill="#F1ECE2" opacity="0.7"/>
        </pattern>`;
    } else if (type === 'knit' || type === 'knit-set') {
      pat = `
        <pattern id="p-${uid}" width="6" height="8" patternUnits="userSpaceOnUse">
          <rect width="6" height="8" fill="${baseHex}"/>
          <line x1="2" y1="0" x2="2" y2="8" stroke="${dark}" stroke-width="0.9" opacity="0.32"/>
          <line x1="4.8" y1="0" x2="4.8" y2="8" stroke="${light}" stroke-width="0.7" opacity="0.35"/>
        </pattern>`;
    } else if (type === 'summer-dress') {
      pat = `
        <pattern id="p-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="${baseHex}"/>
          <circle cx="6" cy="7" r="2.2" fill="#FFFFFF" opacity="0.72"/>
          <circle cx="18" cy="17" r="2.6" fill="${shade(baseHex, -0.25)}" opacity="0.38"/>
          <circle cx="17" cy="6" r="1.4" fill="#FFFFFF" opacity="0.65"/>
        </pattern>`;
    } else if (type === 'moto-jacket' || type === 'hooded-moto' || type === 'corset-leather') {
      pat = `
        <linearGradient id="p-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${shade(baseHex, 0.14)}"/>
          <stop offset="32%" stop-color="${baseHex}"/>
          <stop offset="52%" stop-color="${light}"/>
          <stop offset="76%" stop-color="${baseHex}"/>
          <stop offset="100%" stop-color="${deeper}"/>
        </linearGradient>`;
    }

    const fillRef = pat ? `url(#p-${uid})` : `url(#g-${uid})`;
    return { defs: grad + pat, fillRef, dark, deeper, light, stroke: shade(baseHex, -0.32), hasPattern: Boolean(pat) };
  }

  /* ---------- Mannequin Base SVG (Girl vs Boy — NEVER tinted by garments!) ---------- */
  function renderMannequinBody(gender) {
    const isMale = gender === 'male';
    const skinDefs = `
      <linearGradient id="pb-skin" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#D4B8A0"/>
        <stop offset="30%" stop-color="#ECD7C4"/>
        <stop offset="55%" stop-color="#F2E1D1"/>
        <stop offset="100%" stop-color="#D1B399"/>
      </linearGradient>
      <linearGradient id="pb-hair" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3E3028"/>
        <stop offset="55%" stop-color="#281F1A"/>
        <stop offset="100%" stop-color="#191310"/>
      </linearGradient>
      <linearGradient id="pb-base-cloth" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#CFD7DE"/>
        <stop offset="50%" stop-color="#E4E9EE"/>
        <stop offset="100%" stop-color="#C8D1D9"/>
      </linearGradient>
    `;

    if (isMale) {
      // BOY / MALE ARTICULATED STUDIO MANNEQUIN
      return {
        defs: skinDefs,
        backHair: `<ellipse cx="180" cy="54" rx="25" ry="26" fill="url(#pb-hair)"/>`,
        body: `
          <!-- Legs -->
          <path d="M132,300 L176,300 L174,432 L169,550 L146,550 L140,432 Z" fill="url(#pb-skin)"/>
          <path d="M184,300 L228,300 L220,432 L214,550 L191,550 L186,432 Z" fill="url(#pb-skin)"/>
          <!-- Knees subtle shading -->
          <ellipse cx="158" cy="430" rx="10" ry="7" fill="#C9AA90" opacity="0.28"/>
          <ellipse cx="202" cy="430" rx="10" ry="7" fill="#C9AA90" opacity="0.28"/>
          <!-- Sneakers -->
          <path d="M140,545 L172,545 L175,568 Q175,574 166,574 L138,574 Q130,574 132,566 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
          <path d="M132,568 L175,568" stroke="#AFC9D8" stroke-width="2.6"/>
          <path d="M188,545 L220,545 L228,566 Q230,574 222,574 L194,574 Q185,574 185,568 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
          <path d="M185,568 L228,568" stroke="#AFC9D8" stroke-width="2.6"/>
          <!-- Arms & Hands -->
          <path d="M108,132 Q100,136 96,158 L84,234 L82,316 L98,316 L108,236 L118,162 Z" fill="url(#pb-skin)"/>
          <path d="M252,132 Q260,136 264,158 L276,234 L278,316 L262,316 L252,236 L242,162 Z" fill="url(#pb-skin)"/>
          <ellipse cx="89" cy="332" rx="8" ry="16" fill="url(#pb-skin)"/>
          <ellipse cx="271" cy="332" rx="8" ry="16" fill="url(#pb-skin)"/>
          <!-- Neck & Athletic Torso -->
          <path d="M165,86 L195,86 L198,118 Q180,126 162,118 Z" fill="url(#pb-skin)"/>
          <path d="M110,128 Q180,114 250,128 L238,200 L226,246 L230,296 L130,296 L134,246 L122,200 Z" fill="url(#pb-skin)"/>
          <!-- Subtle collarbones -->
          <path d="M142,136 Q160,141 174,137 M218,136 Q200,141 186,137" fill="none" stroke="#BA997D" stroke-width="1.3" opacity="0.5"/>
          <!-- Modest Studio Base Tank & Shorts (ALWAYS neutral!) -->
          <path d="M132,126 Q180,140 228,126 L236,200 L225,256 L135,256 L124,200 Z" fill="url(#pb-base-cloth)" stroke="#BCC6CE" stroke-width="0.8"/>
          <path d="M133,254 L227,254 L230,334 L184,334 L180,298 L176,334 L130,334 Z" fill="#CBD3DA" stroke="#B7C1C9" stroke-width="0.8"/>
        `,
        head: `
          <!-- Ears -->
          <ellipse cx="155" cy="64" rx="4" ry="7" fill="#DEC3AC"/>
          <ellipse cx="205" cy="64" rx="4" ry="7" fill="#DEC3AC"/>
          <!-- Face -->
          <path d="M156,52 Q156,34 180,34 Q204,34 204,52 L203,70 Q201,92 180,94 Q159,92 157,70 Z" fill="url(#pb-skin)"/>
          <!-- Crisp Boy Hair -->
          <path d="M154,54 Q154,28 180,27 Q206,28 206,54 Q202,42 191,40 Q180,38 167,42 Q158,44 154,54 Z" fill="url(#pb-hair)"/>
          <path d="M156,53 L154,44 Q165,30 183,31 Q199,32 206,44 L204,53 Q197,46 186,44 Q173,42 156,53 Z" fill="url(#pb-hair)"/>
          <!-- Subtle minimal atelier features -->
          <path d="M164,58 Q170,56 174,58 M186,58 Q190,56 196,58" fill="none" stroke="#3B2E26" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="170" cy="64" r="1.9" fill="#2A211C"/>
          <circle cx="190" cy="64" r="1.9" fill="#2A211C"/>
          <path d="M180,64 L179,74 Q181,76 183,74" fill="none" stroke="#B8967B" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M172,82 Q180,85 188,82" fill="none" stroke="#A87A67" stroke-width="1.5" stroke-linecap="round"/>
        `,
        shadow: `<ellipse cx="180" cy="579" rx="92" ry="10" fill="rgba(23,25,28,0.12)"/>`
      };
    }

    // GIRL / FEMALE ARTICULATED STUDIO MANNEQUIN
    return {
      defs: skinDefs,
      backHair: `
        <path d="M148,54 Q146,24 180,24 Q214,24 212,54 L217,120 Q206,134 196,128 L164,128 Q154,134 143,120 Z" fill="url(#pb-hair)"/>
      `,
      body: `
        <!-- Legs -->
        <path d="M133,294 L176,294 L172,430 L166,548 L149,548 L142,430 Z" fill="url(#pb-skin)"/>
        <path d="M184,294 L227,294 L218,430 L211,548 L194,548 L188,430 Z" fill="url(#pb-skin)"/>
        <ellipse cx="157" cy="428" rx="9" ry="7" fill="#C9AA90" opacity="0.28"/>
        <ellipse cx="203" cy="428" rx="9" ry="7" fill="#C9AA90" opacity="0.28"/>
        <!-- White Minimal Sneakers -->
        <path d="M143,544 L170,544 L172,567 Q172,573 163,573 L140,573 Q133,573 135,565 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
        <path d="M135,567 L172,567" stroke="#AFC9D8" stroke-width="2.6"/>
        <path d="M190,544 L217,544 L225,565 Q227,573 220,573 L197,573 Q188,573 188,567 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
        <path d="M188,567 L225,567" stroke="#AFC9D8" stroke-width="2.6"/>
        <!-- Slender Articulated Arms & Hands -->
        <path d="M123,134 Q115,138 112,158 L100,228 L96,306 L110,306 L120,230 L132,162 Z" fill="url(#pb-skin)"/>
        <path d="M237,134 Q245,138 248,158 L260,228 L264,306 L250,306 L240,230 L228,162 Z" fill="url(#pb-skin)"/>
        <ellipse cx="102" cy="322" rx="7" ry="15" fill="url(#pb-skin)"/>
        <ellipse cx="258" cy="322" rx="7" ry="15" fill="url(#pb-skin)"/>
        <!-- Neck & Graceful Contoured Torso -->
        <path d="M169,90 L191,90 L194,122 Q180,129 166,122 Z" fill="url(#pb-skin)"/>
        <path d="M124,132 Q180,118 236,132 L226,184 Q212,216 213,234 Q230,262 229,294 L131,294 Q130,262 147,234 Q148,216 134,184 Z" fill="url(#pb-skin)"/>
        <!-- Collarbone subtle contour -->
        <path d="M148,139 Q164,144 176,140 M212,139 Q196,144 184,140" fill="none" stroke="#BA997D" stroke-width="1.2" opacity="0.5"/>
        <!-- Modest Studio Base Tank & Shorts (ALWAYS neutral!) -->
        <path d="M144,128 L153,128 Q180,148 207,128 L216,128 L224,182 Q212,216 213,234 L147,234 Q148,216 136,182 Z" fill="url(#pb-base-cloth)" stroke="#BCC6CE" stroke-width="0.8"/>
        <path d="M147,233 L213,233 Q230,262 229,316 L184,316 L180,290 L176,316 L131,316 Q130,262 147,233 Z" fill="#CBD3DA" stroke="#B7C1C9" stroke-width="0.8"/>
      `,
      head: `
        <!-- Ears -->
        <ellipse cx="157" cy="68" rx="3.5" ry="6" fill="#DEC3AC"/>
        <ellipse cx="203" cy="68" rx="3.5" ry="6" fill="#DEC3AC"/>
        <!-- Soft Oval Face -->
        <path d="M158,58 Q158,37 180,37 Q202,37 202,58 L201,72 Q199,93 180,96 Q161,93 159,72 Z" fill="url(#pb-skin)"/>
        <!-- Front Soft-Wave Hair Framing -->
        <path d="M152,66 Q150,30 180,29 Q210,30 208,66 Q204,48 188,43 Q166,41 152,66 Z" fill="url(#pb-hair)"/>
        <!-- Minimalist Editorial Face Features -->
        <path d="M165,61 Q170,58.5 175,60.5 M185,60.5 Q190,58.5 195,61" fill="none" stroke="#3B2E26" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="170" cy="66.5" r="1.8" fill="#2A211C"/>
        <circle cx="190" cy="66.5" r="1.8" fill="#2A211C"/>
        <path d="M180,66 L179,75.5 Q181,77 182.5,75.5" fill="none" stroke="#B8967B" stroke-width="1" stroke-linecap="round"/>
        <path d="M173,83.5 Q180,87 187,83.5" fill="none" stroke="#B57574" stroke-width="1.5" stroke-linecap="round"/>
      `,
      shadow: `<ellipse cx="180" cy="578" rx="84" ry="10" fill="rgba(23,25,28,0.12)"/>`
    };
  }

  /* ---------- Render Individual Garment SVG Shapes ---------- */
  function renderBottomSvg(uid, gender, type, hex) {
    const isMale = gender === 'male';
    const p = buildGarmentPatterns(uid, 'woven', hex);
    if (type === 'joggers') {
      const topY = isMale ? 246 : 236;
      return {
        defs: p.defs,
        svg: `
          <path d="M${isMale ? 132 : 145},${topY} L${isMale ? 228 : 215},${topY} Q232,272 229,330 L216,522 L192,522 L184,322 L180,308 L176,322 L168,522 L144,522 L131,330 Q128,272 ${isMale ? 132 : 145},${topY} Z"
            fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
          <!-- Elastic Waistband & Ankle Cuffs -->
          <rect x="${isMale ? 132 : 145}" y="${topY}" width="${isMale ? 96 : 70}" height="12" rx="4" fill="${p.dark}" stroke="${p.stroke}" stroke-width="0.9"/>
          <rect x="142" y="518" width="28" height="14" rx="5" fill="${p.dark}"/>
          <rect x="190" y="518" width="28" height="14" rx="5" fill="${p.dark}"/>
          <!-- Patch Pockets -->
          <rect x="136" y="318" width="22" height="28" rx="3" fill="${p.dark}" opacity="0.28"/>
          <rect x="202" y="318" width="22" height="28" rx="3" fill="${p.dark}" opacity="0.28"/>
        `
      };
    }
    // Tailored wide-leg pleated trousers (default / knit-set / suit)
    const waistL = isMale ? 132 : 144;
    const waistR = isMale ? 228 : 216;
    const topY = isMale ? 244 : 232;
    return {
      defs: p.defs,
      svg: `
        <path d="M${waistL},${topY} L${waistR},${topY} Q236,274 235,332 L222,542 L186,542 L181,322 L179,322 L174,542 L138,542 L125,332 Q124,274 ${waistL},${topY} Z"
          fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
        <!-- Center Pleat Creases -->
        <line x1="156" y1="${topY + 14}" x2="155" y2="538" stroke="${p.dark}" stroke-width="1.1" opacity="0.45"/>
        <line x1="204" y1="${topY + 14}" x2="205" y2="538" stroke="${p.dark}" stroke-width="1.1" opacity="0.45"/>
        <!-- Tailored Waistband -->
        <rect x="${waistL}" y="${topY}" width="${waistR - waistL}" height="12" rx="2" fill="${p.dark}" stroke="${p.stroke}" stroke-width="0.9"/>
        <circle cx="180" cy="${topY + 6}" r="2.2" fill="#FFFFFF" opacity="0.85"/>
      `
    };
  }

  function renderTopSvg(uid, gender, type, hex, accentHex) {
    const isMale = gender === 'male';
    const sxL = isMale ? 108 : 122;
    const sxR = isMale ? 252 : 238;
    const armOutL = isMale ? 80 : 94;
    const armOutR = isMale ? 280 : 266;
    const hemY = isMale ? 268 : 254;
    const p = buildGarmentPatterns(uid, type, hex, accentHex);

    // 1. HOODIE
    if (type === 'hoodie') {
      return {
        defs: p.defs,
        svg: `
          <!-- Hood back -->
          <path d="M150,118 Q180,98 210,118 L220,136 L140,136 Z" fill="${p.dark}" stroke="${p.stroke}" stroke-width="1.2"/>
          <!-- Long Boxy Hoodie Body & Sleeves -->
          <path d="M${sxL - 4},134 L${sxR + 4},134 L${armOutR + 2},296 L${armOutR - 22},302 L${sxR - 4},182 L${sxR - 8},${hemY + 16} L${sxL + 8},${hemY + 16} L${sxL + 4},182 L${armOutL + 22},302 L${armOutL - 2},296 Z"
            fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Ribbed Hem & Cuffs -->
          <rect x="${sxL + 8}" y="${hemY + 6}" width="${(sxR - sxL) - 16}" height="12" rx="3" fill="${p.dark}" opacity="0.78"/>
          <!-- Kangaroo Pocket -->
          <path d="M148,${hemY - 38} L212,${hemY - 38} L218,${hemY + 2} L142,${hemY + 2} Z" fill="${p.dark}" opacity="0.22" stroke="${p.stroke}" stroke-width="1"/>
          <!-- Drawstrings -->
          <path d="M170,132 L168,176 M190,132 L192,176" stroke="${isLightHex(hex) ? '#6B737A' : '#FFFFFF'}" stroke-width="2" stroke-linecap="round"/>
        `
      };
    }

    // 2. SHORT-SLEEVE TEES / GRAPHIC / RAGLAN / BOATNECK / SHORT SHIRT
    if (type === 'tshirt' || type === 'graphic-tee' || type === 'boatneck' || type === 'raglan' || type === 'short-shirt') {
      const neckCurve = type === 'boatneck' ? 'Q180,135 207,124' : 'Q180,148 202,126';
      const neckStart = type === 'boatneck' ? 153 : 158;
      const sleeveEndY = isMale ? 204 : 194;
      const sleeveFill = type === 'raglan' ? (accentHex || '#20242A') : p.fillRef;
      const extraDetail = type === 'graphic-tee'
        ? `<polygon points="180,164 198,196 162,196" fill="none" stroke="${isLightHex(hex) ? '#58798C' : '#AFC9D8'}" stroke-width="2.4"/>
           <line x1="164" y1="205" x2="196" y2="205" stroke="${isLightHex(hex) ? '#58798C' : '#AFC9D8'}" stroke-width="2"/>`
        : (type === 'short-shirt'
          ? `<path d="M162,122 L180,142 L198,122" fill="none" stroke="${p.stroke}" stroke-width="1.3"/>
             <line x1="180" y1="142" x2="180" y2="${hemY}" stroke="${p.stroke}" stroke-width="1"/>
             ${[156,178,200,222,244].map(y => `<circle cx="180" cy="${y}" r="2" fill="${isLightHex(hex) ? '#58798C' : '#FFFFFF'}"/>`).join('')}`
          : (type === 'raglan'
            ? `<path d="M164,126 L180,144 L196,126 M180,144 L180,168" fill="none" stroke="${sleeveFill}" stroke-width="1.6"/>`
            : ''));
      return {
        defs: p.defs,
        svg: `
          <!-- Body -->
          <path d="M${sxL},134 L${neckStart},126 ${neckCurve} L${sxR},134 L${sxR - 4},182 L${sxR - 10},${hemY} L${sxL + 10},${hemY} L${sxL + 4},182 Z"
            fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.1"/>
          <!-- Left & Right Short Sleeves -->
          <path d="M${sxL},134 L${armOutL + 8},${sleeveEndY} L${armOutL + 28},${sleeveEndY + 8} L${sxL + 14},178 Z"
            fill="${sleeveFill}" stroke="${p.stroke}" stroke-width="1.1"/>
          <path d="M${sxR},134 L${armOutR - 8},${sleeveEndY} L${armOutR - 28},${sleeveEndY + 8} L${sxR - 14},178 Z"
            fill="${sleeveFill}" stroke="${p.stroke}" stroke-width="1.1"/>
          <!-- Neck Rib -->
          <path d="M${neckStart},126 ${neckCurve}" fill="none" stroke="${p.dark}" stroke-width="4" stroke-linecap="round"/>
          ${extraDetail}
        `
      };
    }

    // 3. LONG-SLEEVE SHIRTS (check-shirt, plaid-shirt, long-tee, knit, fair-isle)
    if (type === 'check-shirt' || type === 'plaid-shirt' || type === 'long-tee' || type === 'knit' || type === 'fair-isle') {
      const isButton = type === 'check-shirt' || type === 'plaid-shirt';
      const detail = isButton
        ? `<path d="M160,121 L180,138 L200,121 L194,142 L180,136 L166,142 Z" fill="${p.light}" stroke="${p.stroke}" stroke-width="1.1"/>
           <line x1="180" y1="138" x2="180" y2="${hemY + 4}" stroke="${p.deeper}" stroke-width="1.3"/>
           ${[152,174,196,218,240].map(y => `<circle cx="180" cy="${y}" r="2.1" fill="#FFFFFF" stroke="${p.deeper}" stroke-width="0.6"/>`).join('')}
           <rect x="140" y="168" width="22" height="22" rx="2" fill="none" stroke="${p.deeper}" stroke-width="1" opacity="0.65"/>`
        : `<path d="M158,124 Q180,143 202,124" fill="none" stroke="${p.dark}" stroke-width="5.5" stroke-linecap="round"/>
           ${type === 'knit' || type === 'fair-isle' ? `<rect x="${sxL + 10}" y="${hemY - 8}" width="${(sxR - sxL) - 20}" height="10" rx="2" fill="${p.dark}" opacity="0.6"/>` : ''}`;
      return {
        defs: p.defs,
        svg: `
          <path d="M${sxL},132 L158,124 Q180,140 202,124 L${sxR},132 L${armOutR + 2},298 L${armOutR - 18},302 L${sxR - 4},180 L${sxR - 10},${hemY + 4} L${sxL + 10},${hemY + 4} L${sxL + 4},180 L${armOutL + 18},302 L${armOutL - 2},298 Z"
            fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.15" stroke-linejoin="round"/>
          ${detail}
        `
      };
    }

    // 4. TRENCH COAT (long double-breasted + striped inner lining)
    if (type === 'trench') {
      return {
        defs: p.defs + `<pattern id="st-${uid}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#FFFFFF"/><rect width="3.5" height="8" fill="#AFC9D8"/></pattern>`,
        svg: `
          <path d="M${sxL - 3},130 L156,120 L180,144 L204,120 L${sxR + 3},130 L${armOutR + 2},302 L${armOutR - 20},306 L${sxR - 2},182 L${sxR + 14},422 L188,422 L180,262 L172,422 L${sxL - 14},422 L${sxL + 2},182 L${armOutL + 20},306 L${armOutL - 2},302 Z"
            fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
          <!-- Open striped inner lapel lining -->
          <path d="M162,128 L180,196 L198,128 L192,122 L180,152 L168,122 Z" fill="url(#st-${uid})" opacity="0.92"/>
          <!-- Belt & Buttons -->
          <rect x="${sxL + 8}" y="226" width="${(sxR - sxL) - 16}" height="10" rx="2" fill="${p.dark}"/>
          <rect x="172" y="224" width="16" height="14" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
          ${[168,196,256,288].map(y => `<circle cx="164" cy="${y}" r="2.6" fill="#2B333C"/><circle cx="196" cy="${y}" r="2.6" fill="#2B333C"/>`).join('')}
        `
      };
    }

    // 5. BLAZER / MOTO JACKET / HOODED MOTO / BOMBER / FIELD JACKET
    const isLong = type === 'blazer' || type === 'field-jacket';
    const isHooded = type === 'hooded-moto';
    const coatHem = isLong ? hemY + 26 : hemY - 2;
    const metalStroke = isLightHex(hex) ? '#58798C' : '#CBD5DE';
    return {
      defs: p.defs,
      svg: `
        ${isHooded ? `<path d="M148,118 Q180,96 212,118 L222,138 L138,138 Z" fill="${p.dark}" stroke="${p.stroke}" stroke-width="1.1"/>` : ''}
        <!-- Inner White Teepeek -->
        <path d="M164,126 L196,126 L192,202 L168,202 Z" fill="#F4F6F8"/>
        <!-- Jacket Outer Shell -->
        <path d="M${sxL - 3},131 L160,122 L176,188 L176,${coatHem} L${sxL + 8},${coatHem} L${sxL + 4},182 L${armOutL + 18},302 L${armOutL - 2},298 Z"
          fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
        <path d="M${sxR + 3},131 L200,122 L184,188 L184,${coatHem} L${sxR - 8},${coatHem} L${sxR - 4},182 L${armOutR - 18},302 L${armOutR + 2},298 Z"
          fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
        <!-- Sharp Lapels / Collar -->
        <path d="M160,122 L144,158 L173,190 M200,122 L216,158 L187,190" fill="${p.dark}" opacity="0.28" stroke="${p.stroke}" stroke-width="1.1"/>
        ${(type === 'moto-jacket' || type === 'hooded-moto' || type === 'bomber')
          ? `<line x1="176" y1="158" x2="176" y2="${coatHem}" stroke="${metalStroke}" stroke-width="1.8"/>
             <line x1="146" y1="${coatHem - 28}" x2="164" y2="${coatHem - 18}" stroke="${metalStroke}" stroke-width="1.4"/>`
          : `<circle cx="180" cy="212" r="3" fill="${p.deeper}" stroke="${metalStroke}" stroke-width="0.9"/>
             <rect x="138" y="${coatHem - 32}" width="26" height="5" rx="2" fill="${p.deeper}" opacity="0.5"/>
             <rect x="196" y="${coatHem - 32}" width="26" height="5" rx="2" fill="${p.deeper}" opacity="0.5"/>`}
        ${type === 'bomber' ? `<rect x="${sxL + 8}" y="${coatHem - 8}" width="${(sxR - sxL) - 16}" height="9" rx="2" fill="${p.dark}"/>` : ''}
      `
    };
  }

  /* ---------- Render Full Dresses (Female Silhouette) ---------- */
  function renderDressSvg(uid, type, hex, accentHex) {
    const p = buildGarmentPatterns(uid, type, hex, accentHex);
    const hemY = type === 'gown' ? 548 : (type === 'short-frock' || type === 'summer-dress' ? 378 : 446);
    const flare = type === 'gown' ? 258 : (type === 'polka-frock' || type === 'short-frock' || type === 'tartan-dress' ? 254 : 238);
    const flareL = 360 - flare;

    // Sleeveless vs Short cap vs Long sleeve
    const sleeveless = type === 'summer-dress' || type === 'gown' || type === 'corset-skirt';
    const sleeves = sleeveless ? '' : `
      <path d="M124,132 L106,184 L124,192 L136,162 Z" fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.1"/>
      <path d="M236,132 L254,184 L236,192 L224,162 Z" fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.1"/>
    `;

    // Corset + Skirt two-tone support!
    if (type === 'corset-skirt') {
      const skirtHex = accentHex || '#1D2025';
      const sp = buildGarmentPatterns(uid + 's', 'moto-jacket', skirtHex);
      return {
        defs: p.defs + sp.defs,
        svg: `
          <!-- Sweetheart Corset Bodice -->
          <path d="M144,148 Q162,140 180,152 Q198,140 216,148 L212,238 L148,238 Z" fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
          <line x1="162" y1="149" x2="164" y2="236" stroke="${p.dark}" stroke-width="1" opacity="0.5"/>
          <line x1="198" y1="149" x2="196" y2="236" stroke="${p.dark}" stroke-width="1" opacity="0.5"/>
          <!-- Straps -->
          <line x1="150" y1="128" x2="150" y2="148" stroke="${p.dark}" stroke-width="3.2"/>
          <line x1="210" y1="128" x2="210" y2="148" stroke="${p.dark}" stroke-width="3.2"/>
          <!-- Flared Skirt -->
          <path d="M146,236 L214,236 L248,412 Q180,424 112,412 Z" fill="${sp.fillRef}" stroke="${sp.stroke}" stroke-width="1.2"/>
        `
      };
    }

    const shirtDetail = type === 'chambray-dress'
      ? `<path d="M162,124 L180,144 L198,124" fill="none" stroke="${p.stroke}" stroke-width="1.4"/>
         <line x1="180" y1="144" x2="180" y2="${hemY}" stroke="${p.deeper}" stroke-width="1.1"/>
         ${[160,188,216,254,290,326,362].map(y => `<circle cx="180" cy="${y}" r="2.2" fill="#FFFFFF" opacity="0.88"/>`).join('')}
         <rect x="145" y="228" width="70" height="9" rx="2" fill="${p.dark}"/>`
      : `<rect x="147" y="228" width="66" height="6" rx="2" fill="${p.dark}" opacity="0.45"/>`;

    return {
      defs: p.defs,
      svg: `
        ${sleeves}
        ${sleeveless ? `<line x1="148" y1="128" x2="148" y2="152" stroke="${p.dark}" stroke-width="3"/><line x1="212" y1="128" x2="212" y2="152" stroke="${p.dark}" stroke-width="3"/>` : ''}
        <!-- Bodice -->
        <path d="${sleeveless ? 'M144,148 Q180,162 216,148' : 'M124,132 L156,125 Q180,142 204,125 L236,132'} L214,234 L146,234 Z"
          fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
        <!-- Skirt -->
        <path d="M146,232 L214,232 Q${flare - 8},330 ${flare},${hemY} Q180,${hemY + 14} ${flareL},${hemY} Q${flareL + 8},330 146,232 Z"
          fill="${p.fillRef}" stroke="${p.stroke}" stroke-width="1.2"/>
        <!-- Soft Fold Highlights -->
        <path d="M164,236 L148,${hemY} M196,236 L212,${hemY}" fill="none" stroke="${p.dark}" stroke-width="1.2" opacity="0.28"/>
        ${shirtDetail}
      `
    };
  }

  /* ---------- Public Renderer: Full Articulated Mannequin + Garment Layers ---------- */
  PB.Mannequin = {
    DEFAULT_PARAMS,
    computeFitMetrics,
    recommendSize,

    renderSvg(opts) {
      const gender = opts.gender === 'male' ? 'male' : 'female';
      const params = opts.params || DEFAULT_PARAMS[gender];
      const showGuides = Boolean(opts.showGuides);
      const topItem = opts.topItem || null;         // { product, colorObj, size }
      const bottomItem = opts.bottomItem || null;   // { product, colorObj, size }
      const dressItem = opts.dressItem || null;     // { product, colorObj, size }
      const fullItem = opts.fullItem || null;       // { product, colorObj, size }

      const primary = fullItem || dressItem || topItem || bottomItem;
      const primaryFit = primary
        ? computeFitMetrics(gender, params, primary.size, primary.product.garmentSlot)
        : computeFitMetrics(gender, params, 'M', 'top');

      const body = renderMannequinBody(gender);
      let defs = body.defs;
      let garmentLayers = '';
      let tensionGuides = '';

      // Helper to render tension / oversized guide lines on canvas
      function fitIndicator(fit, yLine) {
        if (!fit) return '';
        if (fit.isTight) {
          return `<line x1="128" y1="${yLine}" x2="232" y2="${yLine}" stroke="#A63A44" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.72"/>
                  <text x="242" y="${yLine + 4}" font-size="10" font-weight="700" fill="#A63A44">SNUG</text>`;
        }
        if (fit.isOversized) {
          return `<line x1="102" y1="${yLine}" x2="258" y2="${yLine}" stroke="#58798C" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.75"/>
                  <text x="262" y="${yLine + 4}" font-size="10" font-weight="700" fill="#58798C">LOOSE</text>`;
        }
        return '';
      }

      // 1. Full 2-piece Outfit Set (e.g., Knit & Trouser Set OR Marni Suit)
      if (fullItem) {
        const fit = computeFitMetrics(gender, params, fullItem.size, 'full');
        const c = fullItem.colorObj || {};
        const topHex = c.topHex || c.hex || '#DED5C7';
        const botHex = c.bottomHex || shade(c.hex || '#AFC9D8', -0.14);
        const topType = fullItem.product.garmentType === 'suit' ? 'blazer' : 'knit';
        const botSvg = renderBottomSvg('fb', gender, 'trousers', botHex);
        const topSvg = renderTopSvg('ft', gender, topType, topHex);
        defs += botSvg.defs + topSvg.defs;
        garmentLayers += `<g class="pb-garment-layer" style="transform-origin:180px 240px;transform:scale(${fit.sx},${fit.sy})">${botSvg.svg}</g>`;
        garmentLayers += `<g class="pb-garment-layer" style="transform-origin:180px 132px;transform:scale(${fit.sx},${fit.sy})">${topSvg.svg}</g>`;
        tensionGuides += fitIndicator(fit, 178);
      } else if (dressItem) {
        // 2. Full Dress / Frock / Gown / Corset+Skirt
        const fit = computeFitMetrics(gender, params, dressItem.size, 'dress');
        const c = dressItem.colorObj || {};
        const dSvg = renderDressSvg('dr', dressItem.product.garmentType, c.hex || '#AFC9D8', c.bottomHex || c.accentHex);
        defs += dSvg.defs;
        garmentLayers += `<g class="pb-garment-layer" style="transform-origin:180px 132px;transform:scale(${fit.sx},${fit.sy})">${dSvg.svg}</g>`;
        tensionGuides += fitIndicator(fit, 178);
      } else {
        // 3. Independent Bottom + Top Layering (default crisp studio trousers when wearing only a top!)
        if (bottomItem) {
          const bFit = computeFitMetrics(gender, params, bottomItem.size, 'bottom');
          const bHex = (bottomItem.colorObj && bottomItem.colorObj.hex) || '#AFC9D8';
          const bSvg = renderBottomSvg('bt', gender, bottomItem.product.garmentType, bHex);
          defs += bSvg.defs;
          garmentLayers += `<g class="pb-garment-layer" style="transform-origin:180px 240px;transform:scale(${bFit.sx},${bFit.sy})">${bSvg.svg}</g>`;
          tensionGuides += fitIndicator(bFit, 276);
        } else if (topItem) {
          // Neutral studio denim/trousers so Boy & Girl look stylish wearing just a shirt/jacket!
          const neutralPantHex = gender === 'male' ? '#36414C' : '#586776';
          const bSvg = renderBottomSvg('bn', gender, 'trousers', neutralPantHex);
          defs += bSvg.defs;
          garmentLayers += `<g class="pb-garment-layer">${bSvg.svg}</g>`;
        }

        if (topItem) {
          const tFit = computeFitMetrics(gender, params, topItem.size, 'top');
          const c = topItem.colorObj || {};
          const tSvg = renderTopSvg('tp', gender, topItem.product.garmentType, c.hex || '#AFC9D8', c.accentHex);
          defs += tSvg.defs;
          garmentLayers += `<g class="pb-garment-layer" style="transform-origin:180px 132px;transform:scale(${tFit.sx},${tFit.sy})">${tSvg.svg}</g>`;
          tensionGuides += fitIndicator(tFit, 178);
        }
      }

      // Optional Body Measurement Guide Overlay
      const measureOverlay = showGuides ? `
        <g opacity="0.85">
          <line x1="88" y1="178" x2="272" y2="178" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="20" y="182" font-size="10" font-weight="600" fill="#3B5666">Chest ${params.chest}cm</text>
          <line x1="100" y1="234" x2="260" y2="234" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="20" y="238" font-size="10" font-weight="600" fill="#3B5666">Waist ${params.waist}cm</text>
          <line x1="94" y1="282" x2="266" y2="282" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="20" y="286" font-size="10" font-weight="600" fill="#3B5666">Hips ${params.hips}cm</text>
          <line x1="330" y1="36" x2="330" y2="572" stroke="#58798C" stroke-width="1" stroke-dasharray="3 3"/>
          <text x="292" y="30" font-size="10" font-weight="600" fill="#3B5666">${params.height} cm</text>
        </g>` : '';

      return `
        <svg viewBox="0 0 360 600" class="pb-mannequin-svg" role="img" aria-label="${gender === 'male' ? 'Boy' : 'Girl'} mannequin wearing selected outfit">
          <defs>${defs}</defs>
          ${body.shadow}
          <!-- Whole Figure Scales Subtly With Your Parameters; Garments Resize Independently Inside! -->
          <g class="pb-mannequin-figure" style="transform-origin:180px 574px;transform:scale(${primaryFit.bodySX},${primaryFit.bodySY})">
            ${body.backHair}
            ${body.body}
            ${garmentLayers}
            ${body.head}
          </g>
          ${tensionGuides}
          ${measureOverlay}
        </svg>
      `;
    }
  };
})(window);
