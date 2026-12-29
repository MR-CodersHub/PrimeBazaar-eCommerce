/* ==========================================================================
   PrimeBazaar Parametric 3D Mannequin & Draped Garment Engine (Three.js r128)
   - True vertex-level anatomical body morphing from Chest / Waist / Hips / Height
     (NOT image scaling: waist expands only waist rings, chest only chest, etc.)
   - True 3D garment shells draped radially OUTSIDE the body rings:
     changing XS -> S -> M -> L -> XL recomputes garment ease, flare, shoulder
     width, sleeve fullness & hem drop while keeping the mannequin inside intact!
   - Maps the REAL ORIGINAL outfit PNG cutouts onto the 3D garment shells via
     seamless row-padded textures (zero see-through gaps) + cropped fabric patches
     for sleeves, with isolated garment-only color updates.
   - Interactive 360° drag rotation + curved arrows + camera zoom.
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

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function hexToRgb(hex) {
    const c = String(hex || '#AFC9D8').replace('#', '');
    const full = c.length === 3 ? c.split('').map(x => x + x).join('') : c.padEnd(6, '0').slice(0, 6);
    const n = parseInt(full, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  // Convert circumference (cm) to elliptical half-widths (rx, rz) in meters given depth ratio k = rz/rx
  function circToRadii(cm, k) {
    const c = (Number(cm) || 88) / 100;
    const rx = c / (Math.PI * Math.sqrt(2 * (1 + k * k)));
    return { rx, rz: rx * k };
  }

  // Compute exact anatomical radii & vertical landmarks from user body measurements
  function getBodyProfile(gender, params) {
    const isMale = gender === 'male';
    const base = DEFAULT_PARAMS[isMale ? 'male' : 'female'];
    const chestCm  = clamp(Number(params && params.chest)  || base.chest,  68, 136);
    const waistCm  = clamp(Number(params && params.waist)  || base.waist,  52, 126);
    const hipsCm   = clamp(Number(params && params.hips)   || base.hips,   72, 146);
    const heightCm = clamp(Number(params && params.height) || base.height, 142, 208);

    const H = heightCm / 100;
    const chest = circToRadii(chestCm, isMale ? 0.72 : 0.78);
    const waist = circToRadii(waistCm, isMale ? 0.74 : 0.70);
    const hips  = circToRadii(hipsCm,  isMale ? 0.70 : 0.76);

    const shoulderRx = chest.rx * (isMale ? 1.32 : 1.16);
    const neckRx = isMale ? 0.055 : 0.047;
    const headR  = isMale ? 0.097 : 0.092;

    // Floor-anchored proportional vertical heights (y=0 at floor)
    const yAnkle    = H * 0.045;
    const yKnee     = H * 0.275;
    const yCrotch   = H * 0.465;
    const yHip      = H * 0.525;
    const yWaist    = H * 0.618;
    const yChest    = H * 0.735;
    const yShoulder = H * 0.818;
    const yNeckTop  = H * 0.875;
    const yHeadMid  = H * 0.936;

    return {
      gender: isMale ? 'male' : 'female',
      isMale, H, chestCm, waistCm, hipsCm, heightCm,
      chest, waist, hips, shoulderRx, neckRx, headR,
      yAnkle, yKnee, yCrotch, yHip, yWaist, yChest, yShoulder, yNeckTop, yHeadMid
    };
  }

  // Smooth sample of torso cross-section (rx, rz, fz) at height y
  function sampleTorso(p, y) {
    const pts = [
      { y: p.yCrotch - 0.01,                 rx: p.hips.rx * 0.90, rz: p.hips.rz * 0.84, fz: -0.004 },
      { y: p.yHip,                           rx: p.hips.rx,        rz: p.hips.rz,        fz: -0.010 },
      { y: lerp(p.yHip, p.yWaist, 0.55),     rx: lerp(p.hips.rx, p.waist.rx, 0.58), rz: lerp(p.hips.rz, p.waist.rz, 0.55), fz: 0.0 },
      { y: p.yWaist,                         rx: p.waist.rx,       rz: p.waist.rz,       fz: 0.005 },
      { y: lerp(p.yWaist, p.yChest, 0.52),   rx: lerp(p.waist.rx, p.chest.rx, 0.62), rz: lerp(p.waist.rz, p.chest.rz, 0.56), fz: 0.012 },
      { y: p.yChest,                         rx: p.chest.rx,       rz: p.chest.rz,       fz: p.isMale ? 0.013 : 0.025 },
      { y: lerp(p.yChest, p.yShoulder, 0.62),rx: lerp(p.chest.rx, p.shoulderRx, 0.72), rz: p.chest.rz * 0.82, fz: 0.004 },
      { y: p.yShoulder,                      rx: p.shoulderRx * 0.92, rz: p.chest.rz * 0.64, fz: 0.0 },
      { y: p.yShoulder + 0.032,              rx: p.neckRx * 1.15,  rz: p.neckRx * 1.05,  fz: 0.0 },
      { y: p.yNeckTop,                       rx: p.neckRx * 0.96,  rz: p.neckRx * 0.92,  fz: 0.0 }
    ];

    if (y <= pts[0].y) return pts[0];
    if (y >= pts[pts.length - 1].y) return pts[pts.length - 1];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (y >= a.y && y <= b.y) {
        const t = smoothstep(a.y, b.y, y);
        return {
          rx: lerp(a.rx, b.rx, t),
          rz: lerp(a.rz, b.rz, t),
          fz: lerp(a.fz, b.fz, t)
        };
      }
    }
    return pts[0];
  }

  // Parametric lofted tube generator with OUTWARD normals & seamless front/back mirrored UVs
  function buildLoftGeometryData(stations, radialSegs, opts) {
    opts = opts || {};
    const rows = stations.length;
    const cols = radialSegs + 1;
    const positions = new Float32Array(rows * cols * 3);
    const uvs = new Float32Array(rows * cols * 2);
    const indices = [];

    for (let r = 0; r < rows; r++) {
      const st = stations[r];
      const v = rows > 1 ? r / (rows - 1) : 0; // 0 = bottom, 1 = top
      const uHalfSpan = (typeof st.uSpan === 'number') ? st.uSpan : (opts.uSpan || 0.48);
      for (let c = 0; c <= radialSegs; c++) {
        // Angle theta: 0 at back (-Z), PI at front (+Z)
        const u = c / radialSegs;
        const theta = u * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = -Math.cos(theta); // -1 at back (-Z), +1 at front (+Z)

        let ripple = 1;
        if (st.pleatAmp) {
          ripple += Math.sin(theta * (st.pleatFreq || 10)) * st.pleatAmp;
        }
        const x = (st.cx || 0) + sinT * st.rx * ripple;
        const z = (st.fz || 0) + cosT * st.rz * ripple;
        const y = st.y;

        const idx = r * cols + c;
        positions[idx * 3]     = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;

        // Left-to-right mapping on BOTH front (+Z) and back (-Z): x=-rx -> 0.5-span, x=+rx -> 0.5+span
        uvs[idx * 2]     = opts.mirrorBackUV ? clamp(0.5 + sinT * uHalfSpan, 0.01, 0.99) : u;
        uvs[idx * 2 + 1] = v;
      }
    }

    // Winding verified outward: at front (+Z), (e-a) x (b-a) = (+Y) x (-X) = (+Z)
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < radialSegs; c++) {
        const a = r * cols + c;
        const b = a + 1;
        const d = (r + 1) * cols + c;
        const e = d + 1;
        indices.push(a, e, b);
        indices.push(a, d, e);
      }
    }

    return { positions, uvs, indices };
  }

  function buildLoftGeometry(stations, radialSegs, opts) {
    const data = buildLoftGeometryData(stations, radialSegs, opts);
    const geo = new global.THREE.BufferGeometry();
    geo.setAttribute('position', new global.THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute('uv', new global.THREE.BufferAttribute(data.uvs, 2));
    geo.setIndex(data.indices);
    geo.computeVertexNormals();
    return geo;
  }

  function computeFitMetrics(gender, params, sizeLabel, slot) {
    const g = gender === 'male' ? 'male' : 'female';
    const chart = SIZE_CHARTS[g];
    const base = DEFAULT_PARAMS[g];
    const sz = chart.chest[sizeLabel] !== undefined ? sizeLabel : 'M';

    const userChest = clamp(Number(params && params.chest) || base.chest, 68, 136);
    const userWaist = clamp(Number(params && params.waist) || base.waist, 52, 126);
    const userHips  = clamp(Number(params && params.hips)  || base.hips,  72, 146);

    const gChest = chart.chest[sz];
    const gWaist = chart.waist[sz];
    const gHips  = chart.hips[sz];

    const chestEase = gChest - userChest;
    const waistEase = gWaist - userWaist;
    const hipEase   = gHips - userHips;
    const primaryEase = slot === 'bottom' ? Math.round((waistEase + hipEase) / 2) : chestEase;

    let label = 'Perfect Fit';
    let tone = 'success';
    if (primaryEase <= -5)      { label = 'Too Tight';     tone = 'danger'; }
    else if (primaryEase <= -1) { label = 'Snug / Fitted'; tone = 'warning'; }
    else if (primaryEase <= 6)  { label = 'Perfect Fit';   tone = 'success'; }
    else if (primaryEase <= 12) { label = 'Relaxed Fit';   tone = 'info'; }
    else                        { label = 'Oversized';     tone = 'info'; }

    // Real radial ease (meters) added OUTSIDE the unchanged mannequin rings — NOT image scaling!
    // Guaranteed strictly monotonic across XS -> S -> M -> L -> XL for every body profile.
    const sizeOrder = { XS: -2, S: -1, M: 0, L: 1, XL: 2 };
    const step = sizeOrder[sz] !== undefined ? sizeOrder[sz] : 0;
    const idx0 = step + 2; // 0..4
    const chestEaseM  = Math.max(0.006 + idx0 * 0.006, clamp(0.038 + step * 0.014 + clamp(chestEase, -12, 24) * 0.0005, 0.006, 0.088));
    const waistEaseM  = Math.max(0.007 + idx0 * 0.007, clamp(0.042 + step * 0.017 + clamp(waistEase, -12, 24) * 0.0005, 0.007, 0.098));
    const hipEaseM    = Math.max(0.007 + idx0 * 0.007, clamp(0.042 + step * 0.016 + clamp(hipEase,   -12, 24) * 0.0005, 0.007, 0.095));
    const hemDropM    = clamp(step * 0.030 + clamp(chestEase, -12, 24) * 0.0005, -0.068, 0.078);
    const sleeveEaseM = clamp(0.022 + step * 0.009, 0.004, 0.044);

    return {
      size: sz,
      garmentChestCm: gChest, userChestCm: userChest,
      garmentWaistCm: gWaist, userWaistCm: userWaist,
      garmentHipsCm: gHips,   userHipsCm: userHips,
      chestEase, waistEase, hipEase, primaryEase, label, tone,
      chestEaseM, waistEaseM, hipEaseM, hemDropM, sleeveEaseM
    };
  }

  function recommendSize(gender, params, availableSizes) {
    const g = gender === 'male' ? 'male' : 'female';
    const chart = SIZE_CHARTS[g];
    const target = (Number(params && params.chest) || DEFAULT_PARAMS[g].chest) + 3;
    let best = 'M', bestDiff = 999;
    ['XS', 'S', 'M', 'L', 'XL'].forEach(sz => {
      if (availableSizes && availableSizes.length && !availableSizes.includes(sz)) return;
      const diff = Math.abs(chart.chest[sz] - target);
      if (diff < bestDiff) { bestDiff = diff; best = sz; }
    });
    return best;
  }

  /* ---------- Seamless Row-Padded Cutout Texture Builder ---------- */
  // Eliminates transparent side holes on 3D shells by horizontally bleeding the
  // nearest opaque garment pixel across transparent margins + extracting a clean
  // cropped torso swatch texture for sleeves. Also supports garment-only recolor.
  function createPaddedCanvasTextures(img, fallbackHex, tintHex, recolor, opts) {
    opts = opts || {};
    const W = 512, H = 512;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const fb = hexToRgb(fallbackHex || '#AFC9D8');
    ctx.fillStyle = `rgb(${fb.r},${fb.g},${fb.b})`;
    ctx.fillRect(0, 0, W, H);

    // Optional bottom crop (e.g. prod-fashion-08 joggers have baked-in ankles/heels at bottom)
    const cropBot = clamp(opts.cropBottomFrac || 0, 0, 0.35);
    const srcW = img.naturalWidth || 1;
    const srcH = Math.max(1, Math.round((img.naturalHeight || 1) * (1 - cropBot)));

    const aspect = srcW / srcH;
    let dw = W, dh = H;
    if (aspect > 1) dh = Math.round(W / aspect);
    else dw = Math.round(H * aspect);
    const dx = Math.round((W - dw) / 2);
    const dy = Math.round((H - dh) / 2);

    const tmp = document.createElement('canvas');
    tmp.width = W; tmp.height = H;
    const tctx = tmp.getContext('2d');
    tctx.drawImage(img, 0, 0, srcW, srcH, dx, dy, dw, dh);

    let pixelsOk = false;
    let avgR = fb.r, avgG = fb.g, avgB = fb.b;
    try {
      const id = tctx.getImageData(0, 0, W, H);
      const d = id.data;

      // Optional strip of baked-in outer human arm skin tones (e.g. prod-fashion-03 denim shirt dress)
      if (opts.stripOuterSkin) {
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            if (d[i + 3] < 120) continue;
            const r = d[i], g = d[i + 1], b = d[i + 2];
            const isWarmSkin = (r > g + 14) && (g > b + 6) && (r > 125) && (b / Math.max(1, r) < 0.78);
            const isEdgeBand = x < W * 0.32 || x > W * 0.68 || y > H * 0.85;
            if (isWarmSkin && isEdgeBand) {
              d[i + 3] = 0;
            }
          }
        }
      }

      // Average opaque color from center bodice region
      let sr = 0, sg = 0, sb = 0, sc = 0;
      for (let y = Math.floor(H * 0.25); y < Math.floor(H * 0.72); y += 4) {
        for (let x = Math.floor(W * 0.34); x < Math.floor(W * 0.66); x += 4) {
          const i = (y * W + x) * 4;
          if (d[i + 3] > 200) { sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; sc++; }
        }
      }
      if (sc > 20) {
        avgR = Math.round(sr / sc);
        avgG = Math.round(sg / sc);
        avgB = Math.round(sb / sc);
      }

      // Row-by-row horizontal bleed for transparent side margins
      let lastRowColor = [avgR, avgG, avgB];
      for (let y = 0; y < H; y++) {
        let firstX = -1, lastX = -1;
        for (let x = 0; x < W; x++) {
          if (d[(y * W + x) * 4 + 3] > 180) {
            if (firstX === -1) firstX = x;
            lastX = x;
          }
        }
        if (firstX === -1) {
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            d[i] = lastRowColor[0]; d[i + 1] = lastRowColor[1]; d[i + 2] = lastRowColor[2]; d[i + 3] = 255;
          }
          continue;
        }
        const fi = (y * W + firstX) * 4;
        const li = (y * W + lastX) * 4;
        lastRowColor = [d[fi], d[fi + 1], d[fi + 2]];
        for (let x = 0; x < firstX; x++) {
          const i = (y * W + x) * 4;
          d[i] = d[fi]; d[i + 1] = d[fi + 1]; d[i + 2] = d[fi + 2]; d[i + 3] = 255;
        }
        for (let x = lastX + 1; x < W; x++) {
          const i = (y * W + x) * 4;
          d[i] = d[li]; d[i + 1] = d[li + 1]; d[i + 2] = d[li + 2]; d[i + 3] = 255;
        }
        // Fill any small interior transparent pixels by repeating left neighbor
        for (let x = firstX; x <= lastX; x++) {
          const i = (y * W + x) * 4;
          if (d[i + 3] < 200) {
            const prev = Math.max(firstX, x - 1);
            const pi = (y * W + prev) * 4;
            d[i] = d[pi]; d[i + 1] = d[pi + 1]; d[i + 2] = d[pi + 2]; d[i + 3] = 255;
          } else {
            d[i + 3] = 255;
          }
        }
      }

      // If user picked an alternate color swatch, recolor luminance cleanly (preserving weave, folds, buttons & dots!)
      if (recolor && tintHex) {
        const tgt = hexToRgb(tintHex);
        const avgLum = Math.max(18, 0.299 * avgR + 0.587 * avgG + 0.114 * avgB);
        for (let i = 0; i < d.length; i += 4) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          // Relative shading ratio keeps crisp folds, plaid contrast, and dot prints
          const ratio = clamp(lum / avgLum, 0.32, 1.52);
          d[i]     = clamp(Math.round(tgt.r * ratio), 0, 255);
          d[i + 1] = clamp(Math.round(tgt.g * ratio), 0, 255);
          d[i + 2] = clamp(Math.round(tgt.b * ratio), 0, 255);
        }
      }

      ctx.putImageData(id, 0, 0);
      pixelsOk = true;
    } catch (_err) {
      // file:// CORS taint fallback — draw raw image on solid fallback canvas
      ctx.fillStyle = `rgb(${fb.r},${fb.g},${fb.b})`;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    // Extract clean cropped fabric patch from the bodice center for sleeves (no collar/gap!)
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 256; sCanvas.height = 256;
    const sctx = sCanvas.getContext('2d');
    if (pixelsOk) {
      const sx = Math.round(W * 0.34), sy = Math.round(H * 0.36);
      const sw = Math.round(W * 0.32), sh = Math.round(H * 0.32);
      sctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, 256, 256);
    } else {
      const sc = recolor && tintHex ? tintHex : (fallbackHex || '#AFC9D8');
      sctx.fillStyle = sc;
      sctx.fillRect(0, 0, 256, 256);
    }

    const bodyTex = new global.THREE.CanvasTexture(canvas);
    bodyTex.encoding = global.THREE.sRGBEncoding;
    bodyTex.anisotropy = 4;

    const sleeveTex = new global.THREE.CanvasTexture(sCanvas);
    sleeveTex.encoding = global.THREE.sRGBEncoding;
    sleeveTex.wrapS = global.THREE.RepeatWrapping;
    sleeveTex.wrapT = global.THREE.RepeatWrapping;
    sleeveTex.repeat.set(1.2, 1.2);
    sleeveTex.anisotropy = 4;

    return { bodyTex, sleeveTex, avgHex: `#${[avgR, avgG, avgB].map(v => v.toString(16).padStart(2, '0')).join('')}` };
  }

  /* ---------- Three.js Scene Manager ---------- */
  function createStageController(container) {
    if (!global.THREE || !container) return null;
    const THREE = global.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_err) {
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
    // Floor-anchored fixed camera so changing Height visibly makes mannequin grow taller!
    const baseCamY = 0.98;
    const baseLookY = 0.92;
    camera.position.set(0, baseCamY, 3.88);
    camera.lookAt(0, baseLookY, 0);

    // 3-Point Soft-Blue Atelier Studio Lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc3d4e0, 0.96));

    const key = new THREE.DirectionalLight(0xfffaf4, 0.88);
    key.position.set(2.2, 3.4, 3.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 4;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xafc9d8, 0.72);
    rim.position.set(-2.5, 2.2, -2.0);
    scene.add(rim);

    const fill = new THREE.DirectionalLight(0xf3f7fa, 0.42);
    fill.position.set(-2.2, 1.2, 2.2);
    scene.add(fill);

    // Matte studio shadow floor disc + faint subtle ring marker
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(0.66, 56),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0.002;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const pedestalRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.292, 64),
      new THREE.MeshBasicMaterial({ color: 0x58798c, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
    );
    pedestalRing.rotation.x = -Math.PI / 2;
    pedestalRing.position.y = 0.003;
    scene.add(pedestalRing);

    const turntable = new THREE.Group();
    scene.add(turntable);

    // Cache decoded cutout HTMLImageElement & processed CanvasTexture pairs
    const rawImgCache = new Map();
    const texPairCache = new Map();
    let lastOpts = null;

    function getCutoutTextures(url, fallbackHex, tintHex, recolor, texOpts) {
      const cacheKey = `${url}|${recolor ? tintHex : 'ORIG'}|${texOpts && texOpts.stripOuterSkin ? 'NS' : ''}${texOpts && texOpts.cropBottomFrac ? 'CB' : ''}`;
      if (texPairCache.has(cacheKey)) return texPairCache.get(cacheKey);

      const raw = rawImgCache.get(url);
      if (raw && raw.complete && raw.naturalWidth > 0) {
        const pair = createPaddedCanvasTextures(raw, fallbackHex, tintHex, recolor, texOpts);
        texPairCache.set(cacheKey, pair);
        return pair;
      }

      if (!raw) {
        const img = new Image();
        if (global.location && global.location.protocol !== 'file:') {
          img.crossOrigin = 'anonymous';
        }
        img.onload = () => {
          rawImgCache.set(url, img);
          if (lastOpts) buildAll(lastOpts);
        };
        img.onerror = () => { rawImgCache.set(url, { complete: false, failed: true }); };
        img.src = url;
        rawImgCache.set(url, img);
      }
      return null;
    }

    // Shared neutral mannequin materials (NEVER altered by dress colour!)
    const skinMat        = new THREE.MeshStandardMaterial({ color: 0xe6d2c1, roughness: 0.50, metalness: 0.02 });
    const hairMat        = new THREE.MeshStandardMaterial({ color: 0x2c221d, roughness: 0.68, metalness: 0.04 });
    const lipMat         = new THREE.MeshStandardMaterial({ color: 0xc99c8c, roughness: 0.55 });
    const baseTankMat    = new THREE.MeshStandardMaterial({ color: 0xdce4ea, roughness: 0.80, metalness: 0.0 });
    const defaultPantMat = new THREE.MeshStandardMaterial({ color: 0x35404b, roughness: 0.78, metalness: 0.02 });
    const shoeMat        = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.36, metalness: 0.03 });
    const soleMat        = new THREE.MeshStandardMaterial({ color: 0xafc9d8, roughness: 0.54 });
    const featureMat     = new THREE.MeshStandardMaterial({ color: 0x2b211c, roughness: 0.45 });

    let currentGroup = null;
    let targetRotY = 0;
    let currentRotY = 0;
    let targetZoomZ = 3.88;
    let currentZoomZ = 3.88;
    let isDragging = false;
    let lastX = 0;
    let rafId = null;

    function disposeGroup(grp) {
      if (!grp) return;
      grp.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material.userData && obj.material.userData.dynamic) {
          obj.material.dispose();
        }
      });
    }

    function buildArm(side, p) {
      const grp = new THREE.Group();
      const sX = side * (p.shoulderRx * 0.96);
      const upperR = p.isMale ? 0.046 : 0.038;
      const elbowR = p.isMale ? 0.038 : 0.031;
      const wristR = p.isMale ? 0.029 : 0.023;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sX, p.yShoulder - 0.015, 0),
        new THREE.Vector3(side * (p.shoulderRx + 0.038), lerp(p.yShoulder, p.yWaist, 0.58), -0.012),
        new THREE.Vector3(side * (p.shoulderRx + 0.052), p.yHip + 0.01, 0.018)
      ]);
      const armSegs = 20;
      const geo = new THREE.TubeGeometry(curve, armSegs, upperR, 14, false);
      const pos = geo.attributes.position;
      const ringSize = 15;
      for (let i = 0; i < pos.count; i++) {
        const segIdx = Math.min(armSegs, Math.floor(i / ringSize));
        const t = segIdx / armSegs;
        const center = curve.getPoint(t);
        const scaleR = t < 0.48
          ? lerp(1.0, elbowR / upperR, t / 0.48)
          : lerp(elbowR / upperR, wristR / upperR, (t - 0.48) / 0.52);
        pos.setXYZ(i,
          center.x + (pos.getX(i) - center.x) * scaleR,
          center.y + (pos.getY(i) - center.y) * scaleR,
          center.z + (pos.getZ(i) - center.z) * scaleR
        );
      }
      geo.computeVertexNormals();
      const armMesh = new THREE.Mesh(geo, skinMat);
      armMesh.castShadow = true;
      grp.add(armMesh);

      const shCap = new THREE.Mesh(new THREE.SphereGeometry(upperR * 1.04, 16, 12), skinMat);
      shCap.position.set(sX, p.yShoulder - 0.018, 0);
      grp.add(shCap);

      const endPt = curve.getPoint(1);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(wristR * 1.15, 14, 12), skinMat);
      hand.scale.set(0.75, 1.85, 0.55);
      hand.position.set(endPt.x, endPt.y - wristR * 1.5, endPt.z + 0.004);
      grp.add(hand);

      return { group: grp, curve, upperR, elbowR, wristR };
    }

    function buildLeg(side, p, mat) {
      const hipX = side * (p.hips.rx * 0.48);
      const thighR = p.hips.rx * 0.44;
      const kneeR  = p.isMale ? 0.056 : 0.049;
      const calfR  = p.isMale ? 0.052 : 0.046;
      const ankleR = p.isMale ? 0.036 : 0.030;

      const pts = [];
      for (let i = 0; i <= 22; i++) {
        const y = lerp(p.yAnkle, p.yCrotch + 0.025, i / 22);
        const t = (y - p.yAnkle) / (p.yCrotch + 0.025 - p.yAnkle);
        let r;
        if (t < 0.28) r = lerp(ankleR, calfR, smoothstep(0, 0.28, t));
        else if (t < 0.52) r = lerp(calfR, kneeR, smoothstep(0.28, 0.52, t));
        else r = lerp(kneeR, thighR, smoothstep(0.52, 1, t));
        const cx = lerp(side * 0.068, hipX, smoothstep(0.1, 0.92, t));
        pts.push({ y, cx, rx: r * 0.96, rz: r * 1.04, fz: t > 0.15 && t < 0.45 ? -0.008 : 0.004 });
      }
      const legMesh = new THREE.Mesh(buildLoftGeometry(pts, 22), mat);
      legMesh.castShadow = true;
      return legMesh;
    }

    function buildSneaker(side) {
      const grp = new THREE.Group();
      const x = side * 0.068;

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.050, 20, 14), shoeMat);
      body.scale.set(0.92, 0.62, 2.02);
      body.position.set(x, 0.042, 0.045);
      body.castShadow = true;

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 0.046, 18), shoeMat);
      cuff.position.set(x, 0.068, -0.008);
      cuff.castShadow = true;

      const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.050, 0.018, 22), soleMat);
      sole.scale.set(0.96, 1.0, 2.18);
      sole.position.set(x, 0.010, 0.046);
      sole.receiveShadow = true;

      grp.add(body, cuff, sole);
      return grp;
    }

    function buildHeadAndHair(p) {
      const grp = new THREE.Group();
      const head = new THREE.Mesh(new THREE.SphereGeometry(p.headR, 30, 24), skinMat);
      head.scale.set(p.isMale ? 0.87 : 0.82, 1.08, 0.94);
      head.position.set(0, p.yHeadMid, 0.004);
      head.castShadow = true;
      grp.add(head);

      // Subtle sculpted atelier ears
      [-1, 1].forEach(side => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10), skinMat);
        ear.scale.set(0.45, 1.1, 0.72);
        ear.position.set(side * p.headR * (p.isMale ? 0.84 : 0.79), p.yHeadMid - 0.006, 0.0);
        grp.add(ear);
      });

      // Delicate nose bridge hint + eyes + soft lips (minimalist studio look)
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.028, 10), skinMat);
      nose.rotation.x = Math.PI * 0.25;
      nose.position.set(0, p.yHeadMid - 0.008, p.headR * 0.94);
      grp.add(nose);

      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 10, 8), featureMat);
      const eyeR = eyeL.clone();
      eyeL.position.set(-0.026, p.yHeadMid + 0.008, p.headR * 0.85);
      eyeR.position.set(0.026, p.yHeadMid + 0.008, p.headR * 0.85);
      grp.add(eyeL, eyeR);

      const browGeo = new THREE.BoxGeometry(0.021, 0.0032, 0.004);
      const browL = new THREE.Mesh(browGeo, hairMat);
      const browR = browL.clone();
      browL.position.set(-0.026, p.yHeadMid + 0.022, p.headR * 0.85);
      browR.position.set(0.026, p.yHeadMid + 0.022, p.headR * 0.85);
      browL.rotation.z = p.isMale ? -0.05 : 0.06;
      browR.rotation.z = p.isMale ? 0.05 : -0.06;
      grp.add(browL, browR);

      const lip = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 8), lipMat);
      lip.scale.set(1.15, 0.28, 0.45);
      lip.position.set(0, p.yHeadMid - 0.036, p.headR * 0.81);
      grp.add(lip);

      if (p.isMale) {
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(p.headR * 1.04, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
          hairMat
        );
        cap.scale.set(0.89, 1.05, 0.98);
        cap.position.set(0, p.yHeadMid + 0.012, -0.004);
        cap.rotation.x = -0.18;
        cap.castShadow = true;
        const backHair = new THREE.Mesh(new THREE.SphereGeometry(p.headR * 0.94, 20, 14), hairMat);
        backHair.scale.set(0.86, 0.82, 0.72);
        backHair.position.set(0, p.yHeadMid - 0.005, -0.026);
        grp.add(cap, backHair);
      } else {
        const crown = new THREE.Mesh(new THREE.SphereGeometry(p.headR * 1.06, 26, 20), hairMat);
        crown.scale.set(0.90, 1.06, 0.98);
        crown.position.set(0, p.yHeadMid + 0.014, -0.014);
        crown.castShadow = true;
        const backFlow = new THREE.Mesh(
          new THREE.CylinderGeometry(p.headR * 0.86, p.headR * 1.02, p.headR * 2.45, 24),
          hairMat
        );
        backFlow.scale.set(0.98, 1.0, 0.58);
        backFlow.position.set(0, p.yHeadMid - p.headR * 0.90, -p.headR * 0.54);
        backFlow.castShadow = true;
        grp.add(crown, backFlow);
      }
      return grp;
    }

    function buildGarmentMaterialPair(prod, colorObj, fallbackHex) {
      const cutoutPath = CUTOUT_FILES[prod.id];
      const baseColor = prod.colors && prod.colors[0] ? prod.colors[0] : null;
      const isFirst = !baseColor || !colorObj || colorObj.name === baseColor.name;
      const hex = (colorObj && colorObj.hex) || fallbackHex || (baseColor && baseColor.hex) || '#AFC9D8';

      // Per-product texture cleanup rules verified against actual PNG contents
      const texOpts = {
        stripOuterSkin: prod.id === 'prod-fashion-03',
        cropBottomFrac: prod.id === 'prod-fashion-08' ? 0.14 : 0
      };

      // Colorblock maxi dress (prod-fsh-24): preserve exact burgundy body + magenta right sleeve + cream left sleeve
      if (prod.garmentType === 'colorblock-maxi' && isFirst) {
        const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#4D0812'), roughness: 0.78, side: THREE.DoubleSide });
        const rightSleeveMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#C80D68'), roughness: 0.78, side: THREE.DoubleSide });
        const leftSleeveMat  = new THREE.MeshStandardMaterial({ color: new THREE.Color('#D8D4CC'), roughness: 0.78, side: THREE.DoubleSide });
        bodyMat.userData.dynamic = true;
        rightSleeveMat.userData.dynamic = true;
        leftSleeveMat.userData.dynamic = true;
        return { bodyMat, sleeveMat: rightSleeveMat, leftSleeveMat, rightSleeveMat, collarHex: '#DFC2A2' };
      }

      // Raglan two-tone henley (prod-fsh-30): preserve heather body + black sleeves on base color
      if (prod.garmentType === 'raglan' && isFirst) {
        const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#D0D5DA'), roughness: 0.78, side: THREE.DoubleSide });
        const sleeveMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#1E2228'), roughness: 0.78, side: THREE.DoubleSide });
        bodyMat.userData.dynamic = true;
        sleeveMat.userData.dynamic = true;
        return { bodyMat, sleeveMat, collarHex: '#1E2228' };
      }

      if (cutoutPath && prod.id !== 'prod-fashion-08') {
        const url = global.PB.asset ? global.PB.asset(cutoutPath) : '../' + cutoutPath;
        const pair = getCutoutTextures(url, baseColor ? baseColor.hex : hex, hex, !isFirst, texOpts);
        if (pair) {
          const bodyMat = new THREE.MeshStandardMaterial({
            map: pair.bodyTex,
            roughness: 0.78,
            metalness: 0.02,
            side: THREE.DoubleSide
          });
          const sleeveMat = new THREE.MeshStandardMaterial({
            map: pair.sleeveTex,
            roughness: 0.78,
            metalness: 0.02,
            side: THREE.DoubleSide
          });
          bodyMat.userData.dynamic = true;
          sleeveMat.userData.dynamic = true;
          return { bodyMat, sleeveMat };
        }
      }

      const solidMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(hex),
        roughness: 0.76,
        metalness: 0.02,
        side: THREE.DoubleSide
      });
      solidMat.userData.dynamic = true;
      return { bodyMat: solidMat, sleeveMat: solidMat };
    }

    function build3DSleeve(curve, p, fit, sleeveEndFrac, mat) {
      const rBase = (p.isMale ? 0.049 : 0.041) + fit.sleeveEaseM;
      const rEnd = lerp(rBase, (p.isMale ? 0.036 : 0.030) + fit.sleeveEaseM * 0.88, sleeveEndFrac);
      const pts = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) pts.push(curve.getPoint((i / steps) * sleeveEndFrac));
      const subCurve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(subCurve, 16, rBase, 16, false);
      const pos = geo.attributes.position;
      const ringSize = 17;
      for (let i = 0; i < pos.count; i++) {
        const idx = Math.min(16, Math.floor(i / ringSize));
        const t = idx / 16;
        const c = subCurve.getPoint(t);
        const sr = lerp(1.0, rEnd / rBase, t);
        pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * sr, c.y + (pos.getY(i) - c.y) * sr, c.z + (pos.getZ(i) - c.z) * sr);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      return mesh;
    }

    function buildTrouserTube(side, p, fit, wide, mat) {
      const hipX = side * (p.hips.rx * 0.5);
      const topR = p.hips.rx * 0.5 + fit.hipEaseM * 0.65;
      const hemR = (wide ? 0.104 : 0.072) + fit.hipEaseM * 0.55;
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const y = lerp(clamp(p.yAnkle + 0.012 - Math.max(0, fit.hemDropM * 0.35), 0.028, p.yKnee - 0.04), p.yWaist + 0.015, t);
        const cx = lerp(side * 0.072, hipX, smoothstep(0.15, 0.92, t));
        const r = lerp(hemR, topR, smoothstep(0, 0.95, t));
        pts.push({ y, cx, rx: r * 0.96, rz: r * 0.98, fz: 0 });
      }
      const m = new THREE.Mesh(buildLoftGeometry(pts, 22), mat);
      m.castShadow = true;
      return m;
    }

    function buildHemTrim(y, rx, rz, fz, hex) {
      const trimMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(hex || '#17191C').multiplyScalar(0.75),
        roughness: 0.72
      });
      trimMat.userData.dynamic = true;
      const pts = [
        { y: y - 0.004, rx: rx + 0.002, rz: rz + 0.002, fz },
        { y: y + 0.004, rx: rx + 0.002, rz: rz + 0.002, fz }
      ];
      return new THREE.Mesh(buildLoftGeometry(pts, 36), trimMat);
    }

    function buildGarmentMeshes(entry, p, armCurves) {
      const grp = new THREE.Group();
      const prod = entry.product;
      const slot = prod.garmentSlot || 'top';
      const type = prod.garmentType || 'tshirt';
      const lengthKind = prod.garmentLength || (slot === 'dress' ? 'knee' : 'hip');
      const sleeveKind = prod.sleeves || 'short-sleeve';
      const neckKind   = prod.neckline || 'crew';
      const fit = computeFitMetrics(p.gender, { chest: p.chestCm, waist: p.waistCm, hips: p.hipsCm, height: p.heightCm }, entry.size, slot);
      const mats = buildGarmentMaterialPair(prod, entry.colorObj);
      const accentHex = (entry.colorObj && entry.colorObj.hex) || '#58798C';
      const leftSlvMat  = mats.leftSleeveMat  || mats.sleeveMat;
      const rightSlvMat = mats.rightSleeveMat || mats.sleeveMat;

      if (slot === 'full') {
        const topHex = (entry.colorObj && entry.colorObj.topHex) || accentHex;
        const botHex = (entry.colorObj && entry.colorObj.bottomHex) || '#AFC9D8';
        const topMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(topHex), roughness: 0.78, side: THREE.DoubleSide });
        const botMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(botHex), roughness: 0.80, side: THREE.DoubleSide });
        topMat.userData.dynamic = true; botMat.userData.dynamic = true;

        const yBot = clamp(p.yHip + 0.015 - fit.hemDropM, 0.25, p.yWaist + 0.02);
        const topStations = [];
        for (let i = 0; i <= 18; i++) {
          const y = lerp(yBot, p.yShoulder + 0.012, i / 18);
          const s = sampleTorso(p, Math.max(p.yCrotch - 0.01, y));
          const rad = lerp(fit.waistEaseM, fit.chestEaseM, smoothstep(p.yWaist, p.yChest, y));
          topStations.push({ y, rx: s.rx + rad, rz: s.rz + rad * 0.88, fz: s.fz, uSpan: 0.34 });
        }
        const topMesh = new THREE.Mesh(buildLoftGeometry(topStations, 36, { mirrorBackUV: true }), topMat);
        topMesh.castShadow = true;
        grp.add(topMesh);
        grp.add(build3DSleeve(armCurves.left, p, fit, 0.92, topMat));
        grp.add(build3DSleeve(armCurves.right, p, fit, 0.92, topMat));
        [-1, 1].forEach(side => grp.add(buildTrouserTube(side, p, fit, true, botMat)));
        return grp;
      }

      if (slot === 'dress') {
        // Explicit silhouette & length mapping from verified product metadata (NEVER trousers!)
        let yHemBase = p.yKnee + 0.01;
        if (lengthKind === 'mini') yHemBase = p.yKnee + 0.14;
        else if (lengthKind === 'midi') yHemBase = lerp(p.yAnkle, p.yKnee, 0.44);
        else if (lengthKind === 'maxi') yHemBase = p.yAnkle + 0.015;
        const yHem = clamp(yHemBase - fit.hemDropM * 1.05, 0.035, p.yCrotch - 0.02);

        const isStrapless = neckKind === 'strapless';
        const isOffShoulder = neckKind === 'off-shoulder';
        const yTop = isStrapless ? p.yChest + 0.026 : (isOffShoulder ? p.yChest + 0.048 : p.yShoulder + 0.014);

        const isFlared = /(polka-frock|chambray-dress|plaid-mini-dress|strapless-mini-dress|strapless-polka-midi)/i.test(type);
        const flareExtra = (type === 'colorblock-maxi' ? 0.09 : (lengthKind === 'maxi' ? 0.15 : (isFlared ? 0.19 : 0.12))) + fit.hipEaseM * 0.72;
        const pleatAmpBase = type === 'colorblock-maxi' ? 0.012 : (isFlared ? 0.048 : 0.028);

        const stations = [];
        for (let i = 0; i <= 30; i++) {
          const y = lerp(yHem, yTop, i / 30);
          if (y >= p.yWaist) {
            const s = sampleTorso(p, y);
            const ease = lerp(fit.waistEaseM * 0.68, fit.chestEaseM * 0.92, smoothstep(p.yWaist, p.yChest, y));
            stations.push({ y, rx: s.rx + ease, rz: s.rz + ease * 0.86, fz: s.fz, uSpan: type === 'chambray-dress' ? 0.22 : 0.28 });
          } else {
            const tSkirt = (p.yWaist - y) / Math.max(0.05, p.yWaist - yHem);
            const wBase = sampleTorso(p, p.yWaist);
            const hBase = sampleTorso(p, p.yHip);
            const rx = lerp(wBase.rx + fit.waistEaseM * 0.72, hBase.rx + fit.hipEaseM * 0.95 + flareExtra, Math.pow(tSkirt, 0.82));
            const rz = lerp(wBase.rz + fit.waistEaseM * 0.68, hBase.rz + fit.hipEaseM * 0.85 + flareExtra * 0.78, Math.pow(tSkirt, 0.82));
            stations.push({ y, rx, rz, fz: 0, pleatAmp: pleatAmpBase * tSkirt, pleatFreq: 10, uSpan: lerp(0.24, type === 'chambray-dress' ? 0.34 : 0.44, tSkirt) });
          }
        }
        const mesh = new THREE.Mesh(buildLoftGeometry(stations, 46, { mirrorBackUV: true }), mats.bodyMat);
        mesh.castShadow = true;
        grp.add(mesh);

        // Waist seam / belt accent for structured shirt-dresses, frocks, midi & bow dresses
        if (type !== 'colorblock-maxi') {
          const wSt = sampleTorso(p, p.yWaist);
          grp.add(buildHemTrim(p.yWaist, wSt.rx + fit.waistEaseM * 0.72, wSt.rz + fit.waistEaseM * 0.68, wSt.fz, accentHex));
        }

        // Collared neckline band (e.g. prod-fashion-03 chambray shirt dress) or colorblock collar
        if (neckKind === 'collared' || mats.collarHex) {
          const nSt = sampleTorso(p, p.yShoulder + 0.022);
          grp.add(buildHemTrim(p.yShoulder + 0.022, nSt.rx + 0.012, nSt.rz + 0.010, nSt.fz, mats.collarHex || accentHex));
        }

        // Product-specific sleeve lengths (NEVER generic!)
        if (sleeveKind === 'long-sleeve') {
          grp.add(build3DSleeve(armCurves.left, p, fit, clamp(0.90 + fit.hemDropM * 0.5, 0.80, 0.96), leftSlvMat));
          grp.add(build3DSleeve(armCurves.right, p, fit, clamp(0.90 + fit.hemDropM * 0.5, 0.80, 0.96), rightSlvMat));
        } else if (sleeveKind === 'short-sleeve') {
          grp.add(build3DSleeve(armCurves.left, p, fit, 0.34, leftSlvMat));
          grp.add(build3DSleeve(armCurves.right, p, fit, 0.34, rightSlvMat));
        } else if (sleeveKind === 'cap-sleeve') {
          grp.add(build3DSleeve(armCurves.left, p, fit, 0.24, leftSlvMat));
          grp.add(build3DSleeve(armCurves.right, p, fit, 0.24, rightSlvMat));
        } else if (sleeveKind === 'off-shoulder') {
          // Subtle off-shoulder strap bands on upper arms
          const bandMat = mats.bodyMat;
          grp.add(build3DSleeve(armCurves.left, p, fit, 0.22, bandMat));
          grp.add(build3DSleeve(armCurves.right, p, fit, 0.22, bandMat));
        }
        return grp;
      }

      if (slot === 'bottom') {
        // Fitted trousers/joggers (waist -> ankle) + clean white fitted studio tee on top
        [-1, 1].forEach(side => grp.add(buildTrouserTube(side, p, fit, type !== 'joggers', mats.sleeveMat)));
        const wSt = sampleTorso(p, p.yWaist);
        const hSt = sampleTorso(p, p.yHip);
        const band = new THREE.Mesh(buildLoftGeometry([
          { y: p.yHip + 0.01, rx: hSt.rx + fit.hipEaseM * 0.65, rz: hSt.rz + fit.hipEaseM * 0.62, fz: hSt.fz },
          { y: p.yWaist + 0.018, rx: wSt.rx + fit.waistEaseM * 0.60, rz: wSt.rz + fit.waistEaseM * 0.56, fz: wSt.fz }
        ], 32), mats.sleeveMat);
        band.castShadow = true;
        grp.add(band);

        // Clean fitted neutral white crew tee on upper body
        const teeMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.80, side: THREE.DoubleSide });
        teeMat.userData.dynamic = true;
        const teeStations = [];
        for (let i = 0; i <= 14; i++) {
          const y = lerp(p.yWaist + 0.01, p.yShoulder + 0.01, i / 14);
          const s = sampleTorso(p, y);
          teeStations.push({ y, rx: s.rx + 0.012, rz: s.rz + 0.010, fz: s.fz });
        }
        grp.add(new THREE.Mesh(buildLoftGeometry(teeStations, 30), teeMat));
        grp.add(build3DSleeve(armCurves.left, p, { sleeveEaseM: 0.008 }, 0.34, teeMat));
        grp.add(build3DSleeve(armCurves.right, p, { sleeveEaseM: 0.008 }, 0.34, teeMat));
        return grp;
      }

      // TOP / SHIRT / JACKET / TRENCH
      const isOuter = /(trench|field-jacket|hooded-moto|moto-jacket|bomber|blazer)/i.test(type);
      const yBotBase = lengthKind === 'mid-thigh'
        ? p.yKnee + 0.08
        : (lengthKind === 'low-hip' ? p.yHip - 0.05 : p.yHip + 0.015);
      const yBot = clamp(yBotBase - fit.hemDropM, 0.24, p.yWaist + 0.02);
      const outerBoost = isOuter ? 0.010 : 0;

      const stations = [];
      for (let i = 0; i <= 22; i++) {
        const y = lerp(yBot, p.yShoulder + 0.012, i / 22);
        const s = sampleTorso(p, Math.max(p.yCrotch - 0.01, y));
        const tWaist = smoothstep(p.yWaist, p.yChest, y);
        const ease = lerp(fit.waistEaseM, fit.chestEaseM, tWaist) + outerBoost;
        const flare = type === 'trench' && y < p.yHip ? (p.yHip - y) * 0.26 : 0;
        stations.push({ y, rx: s.rx + ease + flare, rz: s.rz + ease * 0.88 + flare * 0.65, fz: s.fz, uSpan: 0.30 });
      }
      const torsoMesh = new THREE.Mesh(buildLoftGeometry(stations, 38, { mirrorBackUV: true }), mats.bodyMat);
      torsoMesh.castShadow = true;
      grp.add(torsoMesh);

      const botSt = stations[0];
      grp.add(buildHemTrim(botSt.y, botSt.rx, botSt.rz, botSt.fz, accentHex));

      if (neckKind === 'collared' || neckKind === 'stand-collar' || mats.collarHex) {
        const nSt = sampleTorso(p, p.yShoulder + 0.024);
        grp.add(buildHemTrim(p.yShoulder + 0.024, nSt.rx + 0.014, nSt.rz + 0.012, nSt.fz, mats.collarHex || accentHex));
      }

      const sleeveFrac = sleeveKind === 'long-sleeve'
        ? clamp(0.88 + fit.hemDropM * 0.68, 0.78, 0.98)
        : (sleeveKind === 'three-quarter' ? 0.62 : 0.36);
      grp.add(build3DSleeve(armCurves.left, p, fit, sleeveFrac, leftSlvMat));
      grp.add(build3DSleeve(armCurves.right, p, fit, sleeveFrac, rightSlvMat));
      return grp;
    }

    function buildAll(opts) {
      lastOpts = opts;
      if (currentGroup) {
        turntable.remove(currentGroup);
        disposeGroup(currentGroup);
      }
      const p = getBodyProfile(opts.gender, opts.params);
      const grp = new THREE.Group();

      // 1. Vertex-morphed Torso (Chest, Waist, Hips, Shoulders, Height!)
      const torsoStations = [];
      for (let i = 0; i <= 34; i++) {
        const y = lerp(p.yCrotch - 0.01, p.yNeckTop, i / 34);
        const s = sampleTorso(p, y);
        torsoStations.push({ y, rx: s.rx, rz: s.rz, fz: s.fz });
      }
      const torsoMesh = new THREE.Mesh(buildLoftGeometry(torsoStations, 36), skinMat);
      torsoMesh.castShadow = true;
      torsoMesh.receiveShadow = true;
      grp.add(torsoMesh);

      // Modest neutral studio inner base ONLY on tops/full/empty (NEVER poking above strapless/scoop dresses!)
      const wornSlot = opts.entry ? (opts.entry.product.garmentSlot || 'top') : 'top';
      if (wornSlot !== 'dress') {
        const tankTopY = wornSlot === 'bottom' ? p.yWaist + 0.04 : p.yChest + 0.025;
        const baseStations = [];
        for (let i = 0; i <= 18; i++) {
          const y = lerp(p.yCrotch, tankTopY, i / 18);
          const s = sampleTorso(p, y);
          baseStations.push({ y, rx: s.rx + 0.0025, rz: s.rz + 0.0025, fz: s.fz });
        }
        grp.add(new THREE.Mesh(buildLoftGeometry(baseStations, 30), baseTankMat));
      }

      // 2. Sculpted Arms attached to LIVE shoulder coordinates
      const armL = buildArm(-1, p);
      const armR = buildArm(1, p);
      grp.add(armL.group, armR.group);

      // 3. Sculpted Legs & White Studio Sneakers
      const showDefaultPants = wornSlot === 'top';
      grp.add(buildLeg(-1, p, showDefaultPants ? defaultPantMat : skinMat));
      grp.add(buildLeg(1, p, showDefaultPants ? defaultPantMat : skinMat));
      grp.add(buildSneaker(-1));
      grp.add(buildSneaker(1));

      // 4. Sculpted Head & Hair (Boy vs Girl)
      grp.add(buildHeadAndHair(p));

      // 5. Draped Parametric 3D Garment Layer (recomputed per size XS–XL!)
      if (opts.entry) {
        grp.add(buildGarmentMeshes(opts.entry, p, { left: armL.curve, right: armR.curve }));
      }

      currentGroup = grp;
      turntable.add(grp);
      renderer.render(scene, camera);
    }

    function resize() {
      const w = Math.max(200, container.clientWidth);
      const h = Math.max(300, container.clientHeight);
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    function animate() {
      rafId = requestAnimationFrame(animate);
      currentRotY += (targetRotY - currentRotY) * 0.14;
      currentZoomZ += (targetZoomZ - currentZoomZ) * 0.14;
      turntable.rotation.y = currentRotY;
      camera.position.z = currentZoomZ;
      renderer.render(scene, camera);
    }

    // 360° Pointer Drag Rotation
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', e => {
      isDragging = true;
      lastX = e.clientX;
      renderer.domElement.style.cursor = 'grabbing';
      try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_err) {}
    });
    renderer.domElement.addEventListener('pointermove', e => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.012;
    });
    function endDrag() {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    }
    renderer.domElement.addEventListener('pointerup', endDrag);
    renderer.domElement.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', resize);
    resize();
    animate();

    return {
      update: buildAll,
      rotateBy(rad) { targetRotY += rad; },
      zoomBy(deltaZ) { targetZoomZ = clamp(targetZoomZ + deltaZ, 2.35, 5.05); },
      resetView() { targetRotY = 0; targetZoomZ = 3.88; },
      destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        disposeGroup(currentGroup);
        texPairCache.forEach(pair => {
          if (pair.bodyTex) pair.bodyTex.dispose();
          if (pair.sleeveTex) pair.sleeveTex.dispose();
        });
        texPairCache.clear();
        renderer.dispose();
      }
    };
  }

  global.PB.Mannequin3D = {
    DEFAULT_PARAMS,
    CUTOUT_FILES,
    getBodyProfile,
    computeFitMetrics,
    recommendSize,
    buildLoftGeometryData,
    createStageController
  };
})(window);
