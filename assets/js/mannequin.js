/* ==========================================================================
   PrimeBazaar Studio Mannequin ("Bommai") & Real Original Outfit Engine
   - Boy (male) & Girl (female) sculpted studio mannequins (NEVER color-tinted!)
   - Overlays the EXACT ORIGINAL transparent PNG outfit cutout inside the same
     360x600 coordinate space so collars, shoulders, sleeves & hems align to the
     bommai seamlessly.
   - Colour swatch changes apply an isolated CSS filter ONLY on the transparent
     garment <image> cutout (skin, face, hair, shoes & backdrop stay untouched).
   - Size (XS-XL) and body parameters visibly resize the garment relative to
     the mannequin body with live ease cm readout & tension/drape indicators.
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

  // Exact auto-cropped transparent cutout PNGs mapped to the 360x600 mannequin coordinate space
  // Aspects match measured PNG pixel ratios so zero garments ever distort or stretch!
  // Anchor: cx = 180, male shoulders y=126 w=144 (wrists y=316), female shoulders y=130 w=116, bust y=148, waist y=232
  const REAL_CUTOUTS = {
    // --- BOY / MALE OUTFITS ---
    'prod-fsh-10': { file: 'assets/images/cutouts/prod-fsh-10.png', male: { y: 112, w: 204, h: 274 }, female: { y: 118, w: 172, h: 232 }, anchorY: 132 }, // Blue Check Shirt
    'prod-fsh-11': { file: 'assets/images/cutouts/prod-fsh-11.png', male: { y: 120, w: 200, h: 215 }, female: { y: 124, w: 172, h: 184 }, anchorY: 134 }, // Aorus White Tee
    'prod-fsh-12': { file: 'assets/images/cutouts/prod-fsh-12.png', male: { y: 112, w: 206, h: 273 }, female: { y: 118, w: 176, h: 234 }, anchorY: 132 }, // Red Plaid Shirt
    'prod-fsh-13': { file: 'assets/images/cutouts/prod-fsh-13.png', male: { y: 114, w: 208, h: 259 }, female: { y: 120, w: 178, h: 223 }, anchorY: 132 }, // Blue Tropical Shirt
    'prod-fsh-14': { file: 'assets/images/cutouts/prod-fsh-14.png', male: { y: 112, w: 206, h: 271 }, female: { y: 118, w: 176, h: 234 }, anchorY: 132 }, // Teal Check Shirt
    'prod-fsh-25': { file: 'assets/images/cutouts/prod-fsh-25.png', male: { y: 112, w: 214, h: 238 }, female: { y: 120, w: 184, h: 204 }, anchorY: 134 }, // Field Sand Jacket
    'prod-fsh-26': { file: 'assets/images/cutouts/prod-fsh-26.png', male: { y: 120, w: 202, h: 258 }, female: { y: 125, w: 174, h: 222 }, anchorY: 134 }, // Slate Long-Sleeve Tee
    'prod-fsh-30': { file: 'assets/images/cutouts/prod-fsh-30.png', male: { y: 119, w: 198, h: 264 }, female: { y: 124, w: 170, h: 227 }, anchorY: 134 }, // Raglan Henley

    // --- GIRL / FEMALE OUTFITS ---
    'prod-fashion-03': { file: 'assets/images/cutouts/prod-fashion-03.png', female: { y: 124, w: 226, h: 240 }, anchorY: 138 }, // Chambray Shirt Dress
    'prod-fashion-08': { file: 'assets/images/cutouts/prod-fashion-08.png', female: { y: 234, w: 194, h: 329 }, anchorY: 244, slot: 'bottom' }, // Blush Joggers
    'prod-fsh-15':     { file: 'assets/images/cutouts/prod-fsh-15.png', female: { y: 128, w: 224, h: 298 }, anchorY: 142 }, // Blue Polka Frock
    'prod-fsh-16':     { file: 'assets/images/cutouts/prod-fsh-16.png', female: { y: 126, w: 142, h: 432 }, anchorY: 142 }, // Palm Leaf Maxi Dress
    'prod-fsh-17':     { file: 'assets/images/cutouts/prod-fsh-17.png', female: { y: 126, w: 146, h: 392 }, anchorY: 140 }, // Gray Linen Button Dress
    'prod-fsh-18':     { file: 'assets/images/cutouts/prod-fsh-18.png', female: { y: 154, w: 204, h: 306 }, anchorY: 160 }, // Sage Bow Short Frock
    'prod-fsh-19':     { file: 'assets/images/cutouts/prod-fsh-19.png', female: { y: 128, w: 208, h: 304 }, anchorY: 140 }, // B&W Tartan Bow Dress
    'prod-fsh-20':     { file: 'assets/images/cutouts/prod-fsh-20.png', female: { y: 136, w: 192, h: 424 }, anchorY: 148 }, // Black Floral Gown
    'prod-fsh-21':     { file: 'assets/images/cutouts/prod-fsh-21.png', female: { y: 152, w: 152, h: 400 }, anchorY: 158 }, // Red Leather Corset Dress
    'prod-fsh-22':     { file: 'assets/images/cutouts/prod-fsh-22.png', female: { y: 152, w: 152, h: 400 }, anchorY: 158 }, // Black Leather Corset Dress
    'prod-fsh-23':     { file: 'assets/images/cutouts/prod-fsh-23.png', female: { y: 150, w: 206, h: 334 }, anchorY: 158 }, // White/Red Polka Dress
    'prod-fsh-24':     { file: 'assets/images/cutouts/prod-fsh-24.png', female: { y: 126, w: 180, h: 396 }, anchorY: 136 }, // Maroon Colorblock Dress
    'prod-fsh-27':     { file: 'assets/images/cutouts/prod-fsh-27.png', female: { y: 112, w: 184, h: 269 }, anchorY: 132 }, // Hooded Noir Moto Jacket
    'prod-fsh-28':     { file: 'assets/images/cutouts/prod-fsh-28.png', female: { y: 112, w: 196, h: 326 }, anchorY: 132 }, // Coastal Navy Trench
    'prod-fsh-29':     { file: 'assets/images/cutouts/prod-fsh-29.png', female: { y: 124, w: 168, h: 214 }, anchorY: 134 }  // Draped White Boatneck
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

  // Isolated CSS filter for changing ONLY the transparent real garment PNG colour!
  // Swatch index 0 (Original photo colour) -> ZERO filter ('none') so the exact real photo shows!
  function buildGarmentOnlyFilter(baseHex, targetHex, isFirstSwatch) {
    if (isFirstSwatch || !targetHex) return 'none';
    const bRgb = hexToRgb(baseHex || '#8FB1C6');
    const tRgb = hexToRgb(targetHex);
    const bH = rgbToHsl(bRgb.r, bRgb.g, bRgb.b);
    const tH = rgbToHsl(tRgb.r, tRgb.g, tRgb.b);
    if (tH.s < 0.08 && tH.l < 0.25) return 'grayscale(0.95) brightness(0.62) contrast(1.18)';
    if (tH.s < 0.08 && tH.l > 0.78) return 'grayscale(0.85) brightness(1.22) contrast(0.94)';
    if (tH.s < 0.14) return `grayscale(0.78) brightness(${clamp(0.75 + tH.l * 0.55, 0.65, 1.25).toFixed(2)})`;
    // If original base is nearly achromatic (white/black/grey), inject subtle sepia tint before rotating!
    if (bH.s < 0.14) {
      const hueShift = Math.round(tH.h - 38); // sepia baseline ~38deg
      const bri = clamp(0.62 + tH.l * 0.62, 0.55, 1.22).toFixed(2);
      const sat = clamp(1.1 + tH.s * 1.4, 1.1, 2.5).toFixed(2);
      return `sepia(0.55) hue-rotate(${hueShift}deg) saturate(${sat}) brightness(${bri})`;
    }
    const hueDelta = Math.round(((tH.h - bH.h + 540) % 360) - 180);
    const satRatio = clamp(0.82 + (tH.s - bH.s) * 0.85, 0.65, 1.55).toFixed(2);
    const briRatio = clamp(0.96 + (tH.l - bH.l) * 0.55, 0.62, 1.26).toFixed(2);
    return `hue-rotate(${hueDelta}deg) saturate(${satRatio}) brightness(${briRatio})`;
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
    const primaryEase = slot === 'bottom' ? Math.round((waistEase + hipEase) / 2) : chestEase;

    let label = 'Perfect Fit';
    let tone = 'success';
    let gaugePct = 52;
    let tip = `Ideal studio fit with +${primaryEase} cm ease for easy movement.`;

    if (primaryEase <= -5) {
      label = 'Too Tight'; tone = 'danger'; gaugePct = 10;
      tip = `Consider sizing up. ${slot === 'bottom' ? 'Waist/hips' : 'Chest'} runs ${Math.abs(primaryEase)} cm snug.`;
    } else if (primaryEase <= -1) {
      label = 'Snug / Fitted'; tone = 'warning'; gaugePct = 28;
      tip = 'Close body-skimming fit; feels fitted across chest and shoulders.';
    } else if (primaryEase <= 6) {
      label = 'Perfect Fit'; tone = 'success'; gaugePct = 52;
      tip = `Ideal studio fit with +${primaryEase} cm ease for easy movement.`;
    } else if (primaryEase <= 12) {
      label = 'Relaxed Fit'; tone = 'info'; gaugePct = 74;
      tip = `Roomy contemporary drape (+${primaryEase} cm ease) great for layering.`;
    } else {
      label = 'Oversized'; tone = 'info'; gaugePct = 92;
      tip = `Generous oversized silhouette (+${primaryEase} cm ease); size down for a closer fit.`;
    }

    const sizeOrder = { XS: -2, S: -1, M: 0, L: 1, XL: 2 };
    const relStep = sizeOrder[sz] !== undefined ? sizeOrder[sz] : 0;
    const rawEaseFactor = clamp(primaryEase / 115, -0.06, 0.10);
    // Unmistakable visual garment scaling across XS -> S -> M -> L -> XL
    const sx = clamp(1 + relStep * 0.085 + rawEaseFactor * 0.5, 0.80, 1.28);
    const sy = clamp(1 + relStep * 0.055 + rawEaseFactor * 0.35, 0.86, 1.18);

    // Unmistakable live mannequin ("bommai") body scaling from Chest / Waist / Hips / Height!
    const dChest = userChest - base.chest;
    const dWaist = userWaist - base.waist;
    const dHips  = userHips - base.hips;
    const dHeight = userHeight - base.height;
    const bodySX = clamp(1 + dChest * 0.0082 + dWaist * 0.0028 + dHips * 0.0028, 0.80, 1.32);
    const bodySY = clamp(1 + dHeight * 0.0055, 0.84, 1.18);

    return {
      size: sz, chestEase, waistEase, hipEase, primaryEase,
      garmentChestCm: gChest, userChestCm: userChest,
      label, tone, gaugePct, tip,
      sx: Number(sx.toFixed(3)), sy: Number(sy.toFixed(3)),
      bodySX: Number(bodySX.toFixed(3)), bodySY: Number(bodySY.toFixed(3)),
      isTight: primaryEase <= -2, isOversized: primaryEase >= 11
    };
  }

  function recommendSize(gender, params, availableSizes) {
    const g = gender === 'male' ? 'male' : 'female';
    const chart = SIZE_CHARTS[g];
    const target = (Number(params.chest) || DEFAULT_PARAMS[g].chest) + 3;
    let best = 'M', bestDiff = 999;
    ['XS', 'S', 'M', 'L', 'XL'].forEach(sz => {
      if (availableSizes && availableSizes.length && !availableSizes.includes(sz)) return;
      const diff = Math.abs(chart.chest[sz] - target);
      if (diff < bestDiff) { bestDiff = diff; best = sz; }
    });
    return best;
  }

  function hasRealCutout(productId) {
    return Boolean(REAL_CUTOUTS[productId]);
  }

  /* ---------- Sculpted Neutral Studio Mannequin ("Bommai" — NEVER tinted!) ---------- */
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
      return {
        defs: skinDefs,
        backHair: `<ellipse cx="180" cy="54" rx="25" ry="26" fill="url(#pb-hair)"/>`,
        body: `
          <path d="M132,300 L176,300 L174,432 L169,550 L146,550 L140,432 Z" fill="url(#pb-skin)"/>
          <path d="M184,300 L228,300 L220,432 L214,550 L191,550 L186,432 Z" fill="url(#pb-skin)"/>
          <ellipse cx="158" cy="430" rx="10" ry="7" fill="#C9AA90" opacity="0.28"/>
          <ellipse cx="202" cy="430" rx="10" ry="7" fill="#C9AA90" opacity="0.28"/>
          <path d="M140,545 L172,545 L175,568 Q175,574 166,574 L138,574 Q130,574 132,566 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
          <path d="M132,568 L175,568" stroke="#AFC9D8" stroke-width="2.6"/>
          <path d="M188,545 L220,545 L228,566 Q230,574 222,574 L194,574 Q185,574 185,568 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
          <path d="M185,568 L228,568" stroke="#AFC9D8" stroke-width="2.6"/>
          <path d="M108,132 Q100,136 96,158 L84,234 L82,316 L98,316 L108,236 L118,162 Z" fill="url(#pb-skin)"/>
          <path d="M252,132 Q260,136 264,158 L276,234 L278,316 L262,316 L252,236 L242,162 Z" fill="url(#pb-skin)"/>
          <ellipse cx="89" cy="332" rx="8" ry="16" fill="url(#pb-skin)"/>
          <ellipse cx="271" cy="332" rx="8" ry="16" fill="url(#pb-skin)"/>
          <path d="M165,86 L195,86 L198,118 Q180,126 162,118 Z" fill="url(#pb-skin)"/>
          <path d="M110,128 Q180,114 250,128 L238,200 L226,246 L230,296 L130,296 L134,246 L122,200 Z" fill="url(#pb-skin)"/>
          <path d="M132,126 Q180,140 228,126 L236,200 L225,256 L135,256 L124,200 Z" fill="url(#pb-base-cloth)" stroke="#BCC6CE" stroke-width="0.8"/>
          <!-- Default clean charcoal studio trousers on Boy bommai -->
          <path d="M131,254 L229,254 L231,334 L220,542 L187,542 L181,316 L179,316 L173,542 L140,542 L129,334 Z" fill="#323C46" stroke="#222A32" stroke-width="0.8"/>
          <rect x="131" y="254" width="98" height="12" rx="2" fill="#232A32"/>
        `,
        head: `
          <ellipse cx="155" cy="64" rx="4" ry="7" fill="#DEC3AC"/>
          <ellipse cx="205" cy="64" rx="4" ry="7" fill="#DEC3AC"/>
          <path d="M156,52 Q156,34 180,34 Q204,34 204,52 L203,70 Q201,92 180,94 Q159,92 157,70 Z" fill="url(#pb-skin)"/>
          <path d="M154,54 Q154,28 180,27 Q206,28 206,54 Q202,42 191,40 Q180,38 167,42 Q158,44 154,54 Z" fill="url(#pb-hair)"/>
          <path d="M156,53 L154,44 Q165,30 183,31 Q199,32 206,44 L204,53 Q197,46 186,44 Q173,42 156,53 Z" fill="url(#pb-hair)"/>
          <path d="M164,58 Q170,56 174,58 M186,58 Q190,56 196,58" fill="none" stroke="#3B2E26" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="170" cy="64" r="1.9" fill="#2A211C"/>
          <circle cx="190" cy="64" r="1.9" fill="#2A211C"/>
          <path d="M180,64 L179,74 Q181,76 183,74" fill="none" stroke="#B8967B" stroke-width="1.1" stroke-linecap="round"/>
          <path d="M172,82 Q180,85 188,82" fill="none" stroke="#A87A67" stroke-width="1.5" stroke-linecap="round"/>
        `,
        shadow: `<ellipse cx="180" cy="579" rx="92" ry="10" fill="rgba(23,25,28,0.12)"/>`
      };
    }

    return {
      defs: skinDefs,
      backHair: `<path d="M148,54 Q146,24 180,24 Q214,24 212,54 L217,120 Q206,134 196,128 L164,128 Q154,134 143,120 Z" fill="url(#pb-hair)"/>`,
      body: `
        <path d="M133,294 L176,294 L172,430 L166,548 L149,548 L142,430 Z" fill="url(#pb-skin)"/>
        <path d="M184,294 L227,294 L218,430 L211,548 L194,548 L188,430 Z" fill="url(#pb-skin)"/>
        <ellipse cx="157" cy="428" rx="9" ry="7" fill="#C9AA90" opacity="0.28"/>
        <ellipse cx="203" cy="428" rx="9" ry="7" fill="#C9AA90" opacity="0.28"/>
        <path d="M143,544 L170,544 L172,567 Q172,573 163,573 L140,573 Q133,573 135,565 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
        <path d="M135,567 L172,567" stroke="#AFC9D8" stroke-width="2.6"/>
        <path d="M190,544 L217,544 L225,565 Q227,573 220,573 L197,573 Q188,573 188,567 Z" fill="#FFFFFF" stroke="#CFD5DC" stroke-width="1.3"/>
        <path d="M188,567 L225,567" stroke="#AFC9D8" stroke-width="2.6"/>
        <path d="M123,134 Q115,138 112,158 L100,228 L96,306 L110,306 L120,230 L132,162 Z" fill="url(#pb-skin)"/>
        <path d="M237,134 Q245,138 248,158 L260,228 L264,306 L250,306 L240,230 L228,162 Z" fill="url(#pb-skin)"/>
        <ellipse cx="102" cy="322" rx="7" ry="15" fill="url(#pb-skin)"/>
        <ellipse cx="258" cy="322" rx="7" ry="15" fill="url(#pb-skin)"/>
        <path d="M169,90 L191,90 L194,122 Q180,129 166,122 Z" fill="url(#pb-skin)"/>
        <path d="M124,132 Q180,118 236,132 L226,184 Q212,216 213,234 Q230,262 229,294 L131,294 Q130,262 147,234 Q148,216 134,184 Z" fill="url(#pb-skin)"/>
        <path d="M148,139 Q164,144 176,140 M212,139 Q196,144 184,140" fill="none" stroke="#BA997D" stroke-width="1.2" opacity="0.5"/>
        <!-- Modest neutral studio tank & shorts (never tinted!) -->
        <path d="M144,128 L153,128 Q180,148 207,128 L216,128 L224,182 Q212,216 213,234 L147,234 Q148,216 136,182 Z" fill="url(#pb-base-cloth)" stroke="#BCC6CE" stroke-width="0.8"/>
        <path d="M147,233 L213,233 Q230,262 229,316 L184,316 L180,290 L176,316 L131,316 Q130,262 147,233 Z" fill="#CFD7DE" stroke="#B7C1C9" stroke-width="0.8"/>
      `,
      head: `
        <ellipse cx="157" cy="68" rx="3.5" ry="6" fill="#DEC3AC"/>
        <ellipse cx="203" cy="68" rx="3.5" ry="6" fill="#DEC3AC"/>
        <path d="M158,58 Q158,37 180,37 Q202,37 202,58 L201,72 Q199,93 180,96 Q161,93 159,72 Z" fill="url(#pb-skin)"/>
        <path d="M152,66 Q150,30 180,29 Q210,30 208,66 Q204,48 188,43 Q166,41 152,66 Z" fill="url(#pb-hair)"/>
        <path d="M165,61 Q170,58.5 175,60.5 M185,60.5 Q190,58.5 195,61" fill="none" stroke="#3B2E26" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="170" cy="66.5" r="1.8" fill="#2A211C"/>
        <circle cx="190" cy="66.5" r="1.8" fill="#2A211C"/>
        <path d="M180,66 L179,75.5 Q181,77 182.5,75.5" fill="none" stroke="#B8967B" stroke-width="1" stroke-linecap="round"/>
        <path d="M173,83.5 Q180,87 187,83.5" fill="none" stroke="#B57574" stroke-width="1.5" stroke-linecap="round"/>
      `,
      shadow: `<ellipse cx="180" cy="578" rx="84" ry="10" fill="rgba(23,25,28,0.12)"/>`
    };
  }

  function renderRealCutoutLayer(entry, gender, params, assetResolver) {
    const prod = entry.product;
    const spec = REAL_CUTOUTS[prod.id];
    if (!spec) return null;
    const box = spec[gender] || spec.female || spec.male;
    if (!box) return null;

    const fit = computeFitMetrics(gender, params, entry.size, prod.garmentSlot);
    const x = 180 - box.w / 2;
    const y = box.y;
    const anchorY = spec.anchorY || (y + 20);
    const baseColor = prod.colors && prod.colors[0] ? prod.colors[0] : null;
    const isFirstSwatch = !baseColor || !entry.colorObj || entry.colorObj.name === baseColor.name;
    const filterCss = buildGarmentOnlyFilter(baseColor ? baseColor.hex : '#AFC9D8', entry.colorObj ? entry.colorObj.hex : '', isFirstSwatch);
    const href = assetResolver ? assetResolver(spec.file) : ('../' + spec.file);

    const svg = `
      <g class="pb-garment-layer" data-garment-id="${prod.id}" style="transform-box:view-box;transform-origin:180px ${anchorY}px;transform:scale(${fit.sx},${fit.sy})">
        <image href="${href}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${box.w}" height="${box.h}"
          preserveAspectRatio="xMidYMin meet"
          style="filter:${filterCss};transition:filter 220ms ease" />
      </g>
    `;
    return { svg, fit, guideY: spec.slot === 'bottom' ? 276 : 178 };
  }

  PB.Mannequin = {
    DEFAULT_PARAMS,
    REAL_CUTOUTS,
    hasRealCutout,
    buildGarmentOnlyFilter,
    computeFitMetrics,
    recommendSize,

    renderSvg(opts) {
      const gender = opts.gender === 'male' ? 'male' : 'female';
      const params = opts.params || DEFAULT_PARAMS[gender];
      const showGuides = Boolean(opts.showGuides);
      const assetResolver = opts.assetResolver || (p => PB.asset ? PB.asset(p) : '../' + p);

      const topItem = opts.topItem || null;
      const bottomItem = opts.bottomItem || null;
      const dressItem = opts.dressItem || null;
      const fullItem = opts.fullItem || null;

      const primary = fullItem || dressItem || topItem || bottomItem;
      const primaryFit = primary
        ? computeFitMetrics(gender, params, primary.size, primary.product.garmentSlot)
        : computeFitMetrics(gender, params, 'M', 'top');

      const body = renderMannequinBody(gender);
      let garmentLayers = '';
      let tensionGuides = '';

      function fitIndicator(fit, yLine) {
        if (!fit) return '';
        if (fit.isTight) {
          return `<line x1="120" y1="${yLine}" x2="240" y2="${yLine}" stroke="#A63A44" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8"/>
                  <text x="246" y="${yLine + 4}" font-size="10" font-weight="700" fill="#A63A44">SNUG</text>`;
        }
        if (fit.isOversized) {
          return `<line x1="92" y1="${yLine}" x2="268" y2="${yLine}" stroke="#58798C" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.8"/>
                  <text x="272" y="${yLine + 4}" font-size="10" font-weight="700" fill="#58798C">LOOSE</text>`;
        }
        return '';
      }

      // Render REAL ORIGINAL garment cutout(s) directly onto the Boy/Girl mannequin!
      const ordered = [];
      if (fullItem) ordered.push(fullItem);
      else if (dressItem) ordered.push(dressItem);
      else {
        if (bottomItem) ordered.push(bottomItem);
        if (topItem) ordered.push(topItem);
      }

      let renderedReal = 0;
      ordered.forEach(entry => {
        const res = renderRealCutoutLayer(entry, gender, params, assetResolver);
        if (res) {
          garmentLayers += res.svg;
          tensionGuides = fitIndicator(res.fit, res.guideY);
          renderedReal++;
        }
      });

      const measureOverlay = showGuides ? `
        <g opacity="0.88" id="pb-measure-guides">
          <line x1="88" y1="178" x2="272" y2="178" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text id="pb-txt-chest" x="14" y="182" font-size="10.5" font-weight="700" fill="#3B5666">Chest ${params.chest}cm</text>
          <line x1="100" y1="234" x2="260" y2="234" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text id="pb-txt-waist" x="14" y="238" font-size="10.5" font-weight="700" fill="#3B5666">Waist ${params.waist}cm</text>
          <line x1="94" y1="282" x2="266" y2="282" stroke="#58798C" stroke-width="1" stroke-dasharray="4 4"/>
          <text id="pb-txt-hips" x="14" y="286" font-size="10.5" font-weight="700" fill="#3B5666">Hips ${params.hips}cm</text>
          <line x1="332" y1="36" x2="332" y2="572" stroke="#58798C" stroke-width="1" stroke-dasharray="3 3"/>
          <text id="pb-txt-height" x="288" y="30" font-size="10.5" font-weight="700" fill="#3B5666">${params.height} cm</text>
        </g>` : '';

      return `
        <svg viewBox="0 0 360 600" class="pb-mannequin-svg" role="img" aria-label="${gender === 'male' ? 'Boy' : 'Girl'} mannequin wearing selected original outfit" data-real-layers="${renderedReal}" data-gender="${gender}" style="overflow:visible">
          <defs>${body.defs}</defs>
          ${body.shadow}
          <g class="pb-mannequin-figure" id="pb-mannequin-figure" style="transform-box:view-box;transform-origin:180px 574px;transform:scale(${primaryFit.bodySX},${primaryFit.bodySY})">
            ${body.backHair}
            ${body.body}
            ${garmentLayers}
            ${body.head}
          </g>
          <g id="pb-tension-layer">${tensionGuides}</g>
          ${measureOverlay}
        </svg>
      `;
    }
  };
})(window);
