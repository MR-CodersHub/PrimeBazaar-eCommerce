/* ==========================================================================
   PrimeBazaar Page Controllers (all 14 SRS pages + supporting views)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'fitting-room') return; // handled by fitting-room.js
    PB.initShell();

    const routes = {
      home: initHome,
      about: initAbout,
      shop: () => initCatalogue(null),
      category: () => initCatalogue(document.body.dataset.category),
      categories: initCategories,
      product: initProduct,
      cart: initCart,
      checkout: initCheckout,
      'order-confirmation': initOrderConfirmation,
      account: initAccount,
      login: initLogin,
      signup: initSignup,
      'forgot-password': initForgotPassword,
      wishlist: initWishlist,
      offers: initOffers,
      blog: initBlog,
      'blog-detail': initBlogDetail,
      reviews: initReviews,
      support: initSupport,
      contact: initContact,
      admin: initAdmin
    };

    if (routes[page]) routes[page]();
    PB.observeReveals();
  });

  /* ==================== 1. HOME ==================== */
  function initHome() {
    const all = PB.store.getAllProducts();
    const catHost = PB.qs('#home-categories');
    if (catHost) {
      if (typeof PB.initCategoryArcCarousel === 'function') PB.initCategoryArcCarousel('home-categories');
      else catHost.innerHTML = PB.categoryCircleGridHtml();
    }

    const bestHost = PB.qs('#home-bestsellers');
    if (bestHost) {
      bestHost.innerHTML = all.filter(p => p.bestseller).slice(0, 8).map(PB.productCardHtml).join('');
    }

    const newHost = PB.qs('#home-new-arrivals');
    if (newHost) {
      newHost.innerHTML = all.filter(p => p.isNew).slice(0, 4).map(PB.productCardHtml).join('');
    }

    const testHost = PB.qs('#home-testimonials');
    if (testHost) {
      testHost.innerHTML = PB.DATA.reviews.map(r => testimonialCardHtml(r)).join('');
      PB.initCarousel('home-carousel');
    }

    if (typeof PB.initSpotlight === 'function') {
      PB.initSpotlight('home-spotlight');
    }

    if (typeof PB.initOrbitalShowcase === 'function') {
      PB.initOrbitalShowcase('home-orb-stage', [
        {
          image: 'assets/images/hero-headphones-cut.png',
          alt: 'Aero Studio Wireless ANC Headphones',
          title: 'Aero Studio ANC',
          caption: 'Aero ANC Headphones · ₹8,999',
          href: 'pages/product.html?id=prod-elec-01',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 72% 46%, #FFFFFF 0%, #EDF3F7 42%, #D4E2EC 100%)'
        },
        {
          image: 'assets/images/hero-smartwatch-cut.png',
          alt: 'Pulse Minimal Aluminum Smartwatch',
          title: 'Pulse Smartwatch',
          caption: 'Pulse Smartwatch · ₹6,499',
          href: 'pages/product.html?id=prod-elec-02',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 72% 46%, #FFFFFF 0%, #E7F0F6 44%, #C7DAE7 100%)'
        },
        {
          image: 'assets/images/cutouts/prod-fsh-28.png',
          alt: 'Coastal Striped-Lining Rain Trench',
          title: 'Coastal Trench',
          caption: 'Coastal Rain Trench · ₹3,999',
          href: 'pages/product.html?id=prod-fsh-28',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 72% 46%, #FFFFFF 0%, #EEF1F4 44%, #CFDCE5 100%)'
        },
        {
          image: 'assets/images/cutouts/prod-fsh-16.png',
          alt: 'Girl Summer Botanical Maxi Dress',
          title: 'Girl Summer Dress',
          caption: 'Summer Maxi Dress · ₹1,699',
          href: 'pages/product.html?id=prod-fsh-16',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 72% 46%, #FFFFFF 0%, #F0F3F6 46%, #DCE4EA 100%)'
        }
      ], {
        bgHostId: 'home-orb-bg',
        dotsHostId: 'home-orb-dots',
        captionId: 'home-orb-caption',
        intervalMs: 3800
      });
    }

    // Next-level Kinetic Editorial Banner (#home-promo-slider)
    const kbHost = PB.qs('#home-promo-slider');
    if (kbHost) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const DUR = 5600;
      kbHost.innerHTML = `
        <div class="kb-shell" id="kb-shell" style="--kb-dur:${DUR}ms" role="region" aria-roledescription="carousel" aria-label="Seasonal editorial highlights" tabindex="0">
          <div class="kb-stage" id="kb-stage">
            <!-- Slide 1: Artisan Pantry (Fanned 3-card depth stack) -->
            <article class="kb-slide is-active" data-kb-light="0" style="--kb-bg:linear-gradient(128deg, #1B1511 0%, #3A2A20 56%, #6B503B 100%);--kb-glow:rgba(218,186,156,0.28);--kb-dot:#DFC1A6;--kb-cta-bg:#DFC1A6;--kb-cta-fg:#17191C">
              <div class="kb-spot" aria-hidden="true"></div>
              <div class="kb-mesh" aria-hidden="true"></div>
              <div class="kb-copy">
                <span class="kb-eyebrow"><span class="kb-eyebrow-dot"></span> Artisan Roast &middot; Pantry</span>
                <h2 class="kb-title">Fresh small<span>batch roasts.</span></h2>
                <p class="kb-desc">Single-origin highland whole beans, ceremonial Uji matcha and raw wildflower honey packed fresh weekly.</p>
                <div class="kb-actions">
                  <a href="pages/category-grocery.html" class="kb-btn is-primary">Shop Pantry &rarr;</a>
                  <button type="button" class="kb-btn is-ghost" data-kb-copy="PRIME10">Use PRIME10</button>
                </div>
              </div>
              <div class="kb-visual">
                <div class="kb-pantry-fan" aria-hidden="true">
                  <div class="kb-pf-card is-side-l"><img src="assets/images/prod-groc-matcha.jpg" alt="" loading="lazy"></div>
                  <div class="kb-pf-card is-main"><img src="assets/images/prod-groc-coffee.jpg" alt="Highland whole bean coffee" loading="lazy"></div>
                  <div class="kb-pf-card is-side-r"><img src="assets/images/extra-honey.jpg" alt="" loading="lazy"></div>
                </div>
                <span class="kb-float-pill">Small Batch &middot; Roasted Weekly</span>
              </div>
            </article>

            <!-- Slide 2: Quiet Tech (Orbital rings + levitating cutout) -->
            <article class="kb-slide" data-kb-light="0" style="--kb-bg:linear-gradient(128deg, #111519 0%, #1F3240 56%, #416175 100%);--kb-glow:rgba(175,201,216,0.3);--kb-dot:#AFC9D8;--kb-cta-bg:#AFC9D8;--kb-cta-fg:#17191C">
              <div class="kb-spot" aria-hidden="true"></div>
              <div class="kb-mesh" aria-hidden="true"></div>
              <div class="kb-copy">
                <span class="kb-eyebrow"><span class="kb-eyebrow-dot"></span> Quiet Tech &middot; Electronics</span>
                <h2 class="kb-title">Sound built<span>for deep focus.</span></h2>
                <p class="kb-desc">Over-ear ANC headphones, minimal aluminum smartwatches and clean desk essentials with verified specs.</p>
                <div class="kb-actions">
                  <a href="pages/category-electronics.html" class="kb-btn is-primary">Explore Tech &rarr;</a>
                  <a href="pages/offers.html" class="kb-btn is-ghost">View Offers</a>
                </div>
              </div>
              <div class="kb-visual">
                <div class="kb-cutout-wrap">
                  <svg class="kb-orbit" viewBox="0 0 310 310" fill="none" aria-hidden="true">
                    <circle class="r1" cx="155" cy="155" r="144" stroke="rgba(175,201,216,0.28)" stroke-width="1" stroke-dasharray="6 9"/>
                    <circle class="r2" cx="155" cy="155" r="106" stroke="rgba(227,237,243,0.22)" stroke-width="1" stroke-dasharray="3 7"/>
                  </svg>
                  <img class="kb-cutout-img" src="assets/images/hero-headphones-cut.png" alt="Aero Studio Wireless ANC Headphones" loading="lazy">
                </div>
                <span class="kb-float-pill">40h Battery &middot; Hybrid ANC</span>
              </div>
            </article>

            <!-- Slide 3: Soft Blue Fashion (Frost luminous studio stage) -->
            <article class="kb-slide is-light" data-kb-light="1" style="--kb-bg:linear-gradient(128deg, #F8FBFD 0%, #E4EFF6 56%, #BDD3E2 100%);--kb-glow:rgba(255,255,255,0.68);--kb-dot:#58798C;--kb-cta-bg:#17191C;--kb-cta-fg:#FFFFFF">
              <div class="kb-spot" aria-hidden="true"></div>
              <div class="kb-mesh" aria-hidden="true"></div>
              <div class="kb-copy">
                <span class="kb-eyebrow"><span class="kb-eyebrow-dot"></span> Soft Blue Edit &middot; Fashion</span>
                <h2 class="kb-title">Tailored layers<span>ready to try on.</span></h2>
                <p class="kb-desc">Explore outerwear, ribbed knits and dresses with our outfit-only AI Fitting Room UI prototype.</p>
                <div class="kb-actions">
                  <a href="pages/fitting-room.html?id=prod-fsh-28" class="kb-btn is-primary">Try Fitting Room &rarr;</a>
                  <a href="pages/category-fashion.html" class="kb-btn is-ghost">Browse Fashion</a>
                </div>
              </div>
              <div class="kb-visual">
                <div class="kb-cutout-wrap">
                  <svg class="kb-orbit" viewBox="0 0 310 310" fill="none" aria-hidden="true">
                    <circle class="r1" cx="155" cy="155" r="144" stroke="rgba(59,86,102,0.22)" stroke-width="1" stroke-dasharray="6 9"/>
                    <circle class="r2" cx="155" cy="155" r="106" stroke="rgba(88,121,140,0.22)" stroke-width="1" stroke-dasharray="3 7"/>
                  </svg>
                  <img class="kb-cutout-img" src="assets/images/cutouts/prod-fsh-28.png" alt="Coastal rain trench coat" loading="lazy">
                </div>
                <span class="kb-float-pill">AI Fitting Room &middot; Fashion Only</span>
              </div>
            </article>
          </div>

          <div class="kb-controls">
            <div class="kb-progress-dots" role="tablist" aria-label="Choose featured slide">
              <button type="button" class="kb-dot is-active" role="tab" aria-selected="true" aria-label="Slide 1: Artisan Pantry" data-kb-go="0"><i></i></button>
              <button type="button" class="kb-dot" role="tab" aria-selected="false" aria-label="Slide 2: Quiet Tech" data-kb-go="1"><i></i></button>
              <button type="button" class="kb-dot" role="tab" aria-selected="false" aria-label="Slide 3: Soft Blue Fashion" data-kb-go="2"><i></i></button>
            </div>
            <div class="kb-arrows">
              <button type="button" class="kb-arrow" data-kb-prev aria-label="Previous highlight">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button type="button" class="kb-arrow" data-kb-next aria-label="Next highlight">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;

      const shell = PB.qs('#kb-shell');
      const stage = PB.qs('#kb-stage');
      const slides = PB.qsa('.kb-slide', shell);
      const dots = PB.qsa('.kb-dot', shell);
      let idx = 0;
      let timer = null;
      let paused = false;
      let touchX = null;

      const resetProgressAnim = (dot) => {
        const bar = dot && dot.querySelector('i');
        if (!bar) return;
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      };

      const go = (next) => {
        const target = ((next % slides.length) + slides.length) % slides.length;
        if (target === idx) return;
        const prev = slides[idx];
        prev.classList.remove('is-active');
        prev.classList.add('is-exit');
        setTimeout(() => prev.classList.remove('is-exit'), 820);
        idx = target;
        slides[idx].classList.add('is-active');
        shell.classList.toggle('is-light-mode', slides[idx].dataset.kbLight === '1');
        dots.forEach((d, i) => {
          d.classList.toggle('is-active', i === idx);
          d.setAttribute('aria-selected', String(i === idx));
        });
        resetProgressAnim(dots[idx]);
        restart();
      };

      const restart = () => {
        if (timer) clearInterval(timer);
        if (reduced) return;
        timer = setInterval(() => { if (!paused) go(idx + 1); }, DUR);
      };

      shell.addEventListener('click', (e) => {
        if (e.target.closest('[data-kb-prev]')) { go(idx - 1); return; }
        if (e.target.closest('[data-kb-next]')) { go(idx + 1); return; }
        const dot = e.target.closest('[data-kb-go]');
        if (dot) { go(parseInt(dot.dataset.kbGo, 10) || 0); return; }
        const copyBtn = e.target.closest('[data-kb-copy]');
        if (copyBtn) {
          const code = copyBtn.dataset.kbCopy;
          navigator.clipboard?.writeText(code).catch(() => {});
          copyBtn.textContent = `Copied ${code} ✓`;
          PB.toast(`Coupon ${code} copied to clipboard!`);
          setTimeout(() => { copyBtn.textContent = `Use ${code}`; }, 2200);
        }
      });

      shell.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      });

      shell.addEventListener('pointerenter', () => { paused = true; shell.classList.add('is-paused'); });
      shell.addEventListener('pointerleave', () => {
        paused = false;
        shell.classList.remove('is-paused');
        stage.style.setProperty('--kb-rx', '0deg');
        stage.style.setProperty('--kb-ry', '0deg');
      });
      shell.addEventListener('focusin', () => { paused = true; shell.classList.add('is-paused'); });
      shell.addEventListener('focusout', () => { paused = false; shell.classList.remove('is-paused'); });

      if (!reduced) {
        shell.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'touch') return;
          const r = shell.getBoundingClientRect();
          const px = (e.clientX - r.left) / Math.max(1, r.width);
          const py = (e.clientY - r.top) / Math.max(1, r.height);
          shell.style.setProperty('--kb-mx', (px * 100).toFixed(1) + '%');
          shell.style.setProperty('--kb-my', (py * 100).toFixed(1) + '%');
          stage.style.setProperty('--kb-ry', ((px - 0.5) * 6).toFixed(2) + 'deg');
          stage.style.setProperty('--kb-rx', ((0.5 - py) * 4).toFixed(2) + 'deg');
        });
      }

      shell.addEventListener('touchstart', (e) => { touchX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
      shell.addEventListener('touchend', (e) => {
        if (touchX === null || !e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? idx + 1 : idx - 1);
      }, { passive: true });

      restart();
    }

    if (typeof PB.initFannedDeck === 'function') {
      const cats = PB.DATA.categories || [];
      PB.initFannedDeck('home-collections-fan', cats.slice(0, 6).map(c => ({
        label: c.shortName || c.name,
        image: c.image,
        href: PB.pageUrl(c.page)
      })), {
        eyebrow: 'The Ultimate',
        title: 'COLLECTIONS',
        sub: 'Six curated departments fanning out from everyday wardrobes to quiet tech, pantry staples and calm living.',
        ctaLabel: 'Browse All Categories',
        ctaHref: 'pages/categories.html'
      });
    }

    if (typeof PB.initCurvedShowcase === 'function') {
      PB.initCurvedShowcase('home-curved-ribbon', {
        title: 'Express Your Identity with',
        lightLine: 'Our Curated Style',
        sub: 'Thoughtfully paired wardrobes, quiet hardware, skincare and home pieces crafted for calm daily living.',
        cards: [
          { label: 'Fashion Edit', image: 'assets/images/model-fitting-alt.jpg', href: 'pages/category-fashion.html' },
          { label: 'Tailored Layers', image: 'assets/images/extra-blazer.jpg', href: 'pages/product.html?id=prod-fashion-09' },
          { label: 'Active Lifestyle', image: 'assets/images/prod-sport-sneakers.jpg', href: 'pages/category-sports.html' },
          { label: 'Quiet Spaces', image: 'assets/images/prod-home-chair2.jpg', href: 'pages/category-home.html' }
        ],
        statValue: '3K+ Reviews',
        statLabel: 'Customers are satisfied',
        statHref: 'pages/reviews.html',
        exploreLabel: 'See Reviews',
        scrollTarget: '#home-reviews-section',
        sealText: 'BEST DESIGN • TRUSTED QUALITY • '
      });
    }

    const primeCopyBtn = PB.qs('#home-copy-prime10');
    if (primeCopyBtn) {
      primeCopyBtn.addEventListener('click', () => {
        const code = primeCopyBtn.dataset.copyPrime || 'PRIME10';
        navigator.clipboard?.writeText(code).catch(() => {});
        PB.toast(`Copied coupon ${code}!`);
      });
    }
  }

  function testimonialCardHtml(r) {
    const prod = PB.store.getProductById(r.productId);
    const initials = (r.author || 'PB').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
    return `
      <div class="testimonial-card">
        <div class="flex items-center justify-between">
          ${PB.starsHtml(r.rating)}
          ${r.verified ? `<span class="badge badge-success">Verified Demo</span>` : `<span class="badge badge-grey">Customer</span>`}
        </div>
        <strong style="font-family:var(--font-display);font-size:0.98rem">${PB.esc(r.title)}</strong>
        <blockquote>“${PB.esc(r.text)}”</blockquote>
        <div class="testimonial-author">
          <span class="avatar-circle">${initials}</span>
          <div style="min-width:0">
            <strong style="display:block;font-size:0.86rem">${PB.esc(r.author)}</strong>
            <span class="text-xs muted">${PB.esc(r.city || 'India')}${prod ? ' · ' + PB.esc(prod.name.split(' ').slice(0, 3).join(' ')) : ''}</span>
          </div>
        </div>
      </div>`;
  }

  /* ==================== 2. ABOUT (Kinetic Editorial Experience) ==================== */
  function initAbout() {
    const statCount = PB.qs('#about-prod-count');
    if (statCount) statCount.textContent = PB.store.getAllProducts().length + '+';

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Opening vertical curtain wipe reveal
    const curtain = PB.qs('#sp-curtain');
    if (curtain) {
      if (reduced) {
        curtain.classList.add('is-open');
      } else {
        setTimeout(() => curtain.classList.add('is-open'), 260);
      }
    }

    // 2. Slanted 6-department horizontal controls + pointer drag-to-scroll
    const viewport = PB.qs('#sp-dept-viewport');
    const prevBtn = PB.qs('#sp-dept-prev');
    const nextBtn = PB.qs('#sp-dept-next');
    if (viewport) {
      const stepPx = () => Math.max(260, Math.round(viewport.clientWidth * 0.62));
      if (prevBtn) prevBtn.addEventListener('click', () => viewport.scrollBy({ left: -stepPx(), behavior: 'smooth' }));
      if (nextBtn) nextBtn.addEventListener('click', () => viewport.scrollBy({ left: stepPx(), behavior: 'smooth' }));

      let down = false, startX = 0, startLeft = 0, moved = false;
      viewport.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        down = true; moved = false;
        startX = e.clientX; startLeft = viewport.scrollLeft;
        viewport.classList.add('is-dragging');
      });
      viewport.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        viewport.scrollLeft = startLeft - dx;
      });
      const release = () => { down = false; viewport.classList.remove('is-dragging'); };
      viewport.addEventListener('pointerup', release);
      viewport.addEventListener('pointerleave', release);
      viewport.addEventListener('pointercancel', release);
      viewport.addEventListener('click', (e) => {
        if (moved && e.target.closest('a')) { e.preventDefault(); moved = false; }
      }, true);
    }

    // 3. Staggered reveal for the 5 metric tiles
    const factsRow = PB.qs('#sp-facts-row');
    if (factsRow) {
      if (reduced || !('IntersectionObserver' in window)) {
        factsRow.classList.add('is-visible');
      } else {
        const io = new IntersectionObserver((entries) => {
          if (entries.some(en => en.isIntersecting)) {
            factsRow.classList.add('is-visible');
            io.disconnect();
          }
        }, { threshold: 0.1 });
        io.observe(factsRow);
      }
    }

    // 4. Interactive Brand Ethos overlapping tilted cards
    const ethosCards = PB.qsa('#sp-ethos-cards .sp-ethos-card');
    if (ethosCards.length) {
      const activateCard = (target) => {
        ethosCards.forEach(c => c.classList.toggle('is-active', c === target));
      };
      ethosCards.forEach(card => {
        card.addEventListener('mouseenter', () => activateCard(card));
        card.addEventListener('focus', () => activateCard(card));
        card.addEventListener('click', (e) => {
          if (!e.target.closest('a')) activateCard(card);
        });
      });
    }

    // 5. Scroll-driven choreography: hero parallax, manifesto word illumination, circular aperture & closing cutout rise
    const floats = PB.qsa('[data-sp-parallax]');
    const words = PB.qsa('#sp-manifesto-copy [data-sp-word]');
    const manifesto = PB.qs('#sp-manifesto');
    const aperture = PB.qs('#sp-aperture');
    const closing = PB.qs('#sp-closing');
    const closingCut = PB.qs('#sp-closing-cut');

    if (reduced) {
      words.forEach(w => { w.style.opacity = '1'; });
      return;
    }

    let rafId = 0;
    const clamp01 = (v) => v < 0 ? 0 : (v > 1 ? 1 : v);

    const updateScrollFx = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const sy = window.scrollY || window.pageYOffset || 0;

      // Hero floating items parallax
      floats.forEach(el => {
        const factor = parseFloat(el.getAttribute('data-sp-parallax')) || 0;
        const baseRot = parseFloat(el.getAttribute('data-sp-rot')) || 0;
        el.style.setProperty('--sp-py', (sy * factor).toFixed(1) + 'px');
        el.style.setProperty('--sp-r', (baseRot + sy * factor * 0.04).toFixed(2) + 'deg');
      });

      // Manifesto progressive word-by-word illumination
      if (manifesto && words.length) {
        const mr = manifesto.getBoundingClientRect();
        const prog = clamp01((vh * 0.85 - mr.top) / Math.max(1, mr.height * 0.72));
        const activeSpan = prog * (words.length + 1.4);
        words.forEach((w, i) => {
          const op = 0.22 + 0.78 * clamp01(activeSpan - i);
          w.style.opacity = op.toFixed(2);
        });
      }

      // Circular aperture expansion + image un-zoom
      if (aperture) {
        const ar = aperture.getBoundingClientRect();
        const p = clamp01((vh - ar.top) / (vh * 0.78));
        aperture.style.setProperty('--sp-ap-r', (22 + p * 28).toFixed(1) + '%');
        aperture.style.setProperty('--sp-ap-s', (1.22 - p * 0.2).toFixed(3));
      }

      // Closing rising cutout
      if (closing && closingCut) {
        const cr = closing.getBoundingClientRect();
        const p = clamp01((vh - cr.top) / (vh * 0.75));
        closingCut.style.setProperty('--sp-rise', (64 - p * 64).toFixed(1) + 'px');
      }
    };

    const scheduleFx = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollFx);
    };

    window.addEventListener('scroll', scheduleFx, { passive: true });
    window.addEventListener('resize', scheduleFx, { passive: true });
    updateScrollFx();
  }

  /* ==================== 3 & 5. SHOP / CATEGORY CATALOGUE (Image 2 Layout!) ==================== */
  function initCatalogue(fixedCategory) {
    const allProducts = PB.store.getAllProducts();
    const basePool = fixedCategory ? allProducts.filter(p => p.category === fixedCategory) : allProducts;

    const state = {
      q: PB.getParam('q') || '',
      category: fixedCategory || PB.getParam('cat') || 'all',
      brand: 'all',
      priceBand: 'all', // under1500 | 1500-4000 | 4000-10000 | over10000
      color: 'all',
      size: 'all',
      minRating: 0,
      inStockOnly: false,
      sort: 'popular'
    };

    const grid = PB.qs('#cat-product-grid');
    const countEl = PB.qs('#cat-result-count');
    const sortSel = PB.qs('#cat-sort');
    const searchInp = PB.qs('#cat-search');
    const activeChipsHost = PB.qs('#cat-active-filters');
    const desktopFilterHost = PB.qs('#filter-sidebar-desktop');
    const mobileFilterHost = PB.qs('#filter-drawer-body');
    const filterDrawer = PB.qs('#filter-drawer');
    const filterBackdrop = PB.qs('#filter-drawer-backdrop');

    if (searchInp && state.q) searchInp.value = state.q;

    const priceBands = [
      { id: 'under1500', label: 'Under ₹1.5k', test: p => p.price < 1500 },
      { id: '1500-4000', label: '₹1.5k – ₹4k', test: p => p.price >= 1500 && p.price <= 4000 },
      { id: '4000-10000', label: '₹4k – ₹10k', test: p => p.price > 4000 && p.price <= 10000 },
      { id: 'over10000', label: 'Over ₹10k', test: p => p.price > 10000 }
    ];

    const brandFreq = {};
    basePool.forEach(p => { brandFreq[p.brand] = (brandFreq[p.brand] || 0) + 1; });
    const brands = Object.keys(brandFreq).sort((a, b) => brandFreq[b] - brandFreq[a] || a.localeCompare(b)).slice(0, 12);
    const colors = [];
    const seenHex = new Set();
    basePool.forEach(p => (p.colors || []).forEach(c => {
      if (!seenHex.has(c.hex)) { seenHex.add(c.hex); colors.push(c); }
    }));
    const sizes = Array.from(new Set(basePool.flatMap(p => p.sizes || []))).slice(0, 10);

    function buildFilterHtml() {
      const catCounts = {};
      allProducts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
      const maxBandCount = Math.max(1, ...priceBands.map(b => basePool.filter(b.test).length));
      const inStockCnt = basePool.filter(p => p.inStock).length;

      return `
        <div class="filter-head">
          <span class="filter-title">Filters</span>
          <button type="button" class="filter-reset" data-filter-reset>Reset all</button>
        </div>

        ${!fixedCategory ? `
        <div class="filter-group">
          <div class="filter-group-title">Category</div>
          <div class="filter-chips">
            <button type="button" class="chip ${state.category === 'all' ? 'is-active' : ''}" data-f-cat="all">All <span class="chip-count">${allProducts.length}</span></button>
            ${PB.DATA.categories.map(c => `
              <button type="button" class="chip ${state.category === c.id ? 'is-active' : ''}" data-f-cat="${c.id}">
                ${PB.esc(c.shortName)} <span class="chip-count">${catCounts[c.id] || 0}</span>
              </button>`).join('')}
          </div>
        </div>` : ''}

        <div class="filter-group">
          <div class="filter-group-title">Price</div>
          <div class="price-bars">
            ${priceBands.map(b => {
              const cnt = basePool.filter(b.test).length;
              const pct = Math.round((cnt / maxBandCount) * 100);
              return `
                <button type="button" class="price-bar-btn ${state.priceBand === b.id ? 'is-active' : ''}" data-f-price="${b.id}">
                  <span>${b.label}</span>
                  <span class="price-bar-track"><span class="price-bar-fill" style="width:${pct}%"></span></span>
                  <span class="price-bar-count">${cnt}</span>
                </button>`;
            }).join('')}
          </div>
        </div>

        <div class="filter-group">
          <div class="filter-group-title">Brand</div>
          <div class="filter-chips">
            <button type="button" class="chip ${state.brand === 'all' ? 'is-active' : ''}" data-f-brand="all">Any</button>
            ${brands.map(br => `<button type="button" class="chip ${state.brand === br ? 'is-active' : ''}" data-f-brand="${PB.esc(br)}">${PB.esc(br)}</button>`).join('')}
          </div>
        </div>

        ${colors.length > 1 ? `
        <div class="filter-group">
          <div class="filter-group-title">Colour</div>
          <div class="swatch-row">
            ${colors.slice(0, 8).map(c => `
              <button type="button" class="swatch-dot ${state.color === c.name ? 'is-active' : ''}"
                style="background:${c.hex}" data-f-color="${PB.esc(c.name)}" title="${PB.esc(c.name)}" aria-label="${PB.esc(c.name)}"></button>`).join('')}
          </div>
        </div>` : ''}

        ${sizes.length > 1 ? `
        <div class="filter-group">
          <div class="filter-group-title">Size / Option</div>
          <div class="filter-chips">
            ${sizes.slice(0, 8).map(sz => `<button type="button" class="chip ${state.size === sz ? 'is-active' : ''}" data-f-size="${PB.esc(sz)}">${PB.esc(sz)}</button>`).join('')}
          </div>
        </div>` : ''}

        <div class="filter-group">
          <div class="filter-group-title">Rating</div>
          <div class="filter-chips">
            ${[0, 4.5, 4.8].map(r => `<button type="button" class="chip ${state.minRating === r ? 'is-active' : ''}" data-f-rating="${r}">${r === 0 ? 'All' : r + '★+'}</button>`).join('')}
          </div>
        </div>

        <div class="filter-group">
          <div class="flex items-center justify-between">
            <div>
              <div class="filter-group-title" style="margin:0">Availability</div>
              <span class="text-xs muted">In stock only (${inStockCnt})</span>
            </div>
            <label class="toggle" aria-label="In stock only">
              <input type="checkbox" data-f-instock ${state.inStockOnly ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      `;
    }

    function applyAndRender(useSkeleton) {
      const html = buildFilterHtml();
      if (desktopFilterHost) desktopFilterHost.innerHTML = html;
      if (mobileFilterHost) mobileFilterHost.innerHTML = html;

      let list = basePool.slice();
      if (!fixedCategory && state.category !== 'all') list = list.filter(p => p.category === state.category);
      if (state.brand !== 'all') list = list.filter(p => p.brand === state.brand);
      if (state.priceBand !== 'all') {
        const b = priceBands.find(x => x.id === state.priceBand);
        if (b) list = list.filter(b.test);
      }
      if (state.color !== 'all') list = list.filter(p => (p.colors || []).some(c => c.name === state.color));
      if (state.size !== 'all') list = list.filter(p => (p.sizes || []).includes(state.size));
      if (state.minRating > 0) list = list.filter(p => p.rating >= state.minRating);
      if (state.inStockOnly) list = list.filter(p => p.inStock);
      if (state.q.trim()) {
        const q = state.q.trim().toLowerCase();
        list = list.filter(p => [p.name, p.brand, p.category, p.meta, (p.tags || []).join(' ')].join(' ').toLowerCase().includes(q));
      }

      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.reviewsCount - a.reviewsCount);
      else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      else list.sort((a, b) => b.reviewsCount - a.reviewsCount);

      if (countEl) countEl.textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;

      // Active filter pills
      if (activeChipsHost) {
        const pills = [];
        if (state.q.trim()) pills.push({ key: 'q', label: `“${state.q.trim()}”` });
        if (!fixedCategory && state.category !== 'all') pills.push({ key: 'category', label: state.category });
        if (state.brand !== 'all') pills.push({ key: 'brand', label: state.brand });
        if (state.priceBand !== 'all') pills.push({ key: 'priceBand', label: priceBands.find(x => x.id === state.priceBand).label });
        if (state.color !== 'all') pills.push({ key: 'color', label: state.color });
        if (state.size !== 'all') pills.push({ key: 'size', label: 'Size ' + state.size });
        if (state.minRating > 0) pills.push({ key: 'minRating', label: state.minRating + '★+' });
        if (state.inStockOnly) pills.push({ key: 'inStockOnly', label: 'In stock' });
        activeChipsHost.innerHTML = pills.map(pl => `
          <button type="button" class="chip is-active" data-clear-pill="${pl.key}">${PB.esc(pl.label)} ×</button>
        `).join('');
      }

      const paint = () => {
        if (!list.length) {
          grid.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
              <div class="empty-state-icon">${PB.icon('search')}</div>
              <strong>No matching products</strong>
              <p class="text-sm muted">Try adjusting your filters or clearing your search query.</p>
              <button type="button" class="btn btn-primary btn-sm" data-filter-reset>Reset Filters</button>
            </div>`;
        } else {
          grid.innerHTML = list.map(PB.productCardHtml).join('');
        }
        PB.observeReveals();
      };

      if (useSkeleton) {
        grid.innerHTML = PB.skeletonGridHtml(Math.min(8, Math.max(4, list.length || 4)));
        setTimeout(paint, 160);
      } else {
        paint();
      }
    }

    function resetAll() {
      state.q = '';
      state.category = fixedCategory || 'all';
      state.brand = 'all';
      state.priceBand = 'all';
      state.color = 'all';
      state.size = 'all';
      state.minRating = 0;
      state.inStockOnly = false;
      if (searchInp) searchInp.value = '';
      applyAndRender(true);
    }

    function handleFilterClick(e) {
      if (e.target.closest('[data-filter-reset]')) { resetAll(); return; }
      const cBtn = e.target.closest('[data-f-cat]');
      if (cBtn) { state.category = cBtn.dataset.fCat; applyAndRender(true); return; }
      const bBtn = e.target.closest('[data-f-brand]');
      if (bBtn) { state.brand = bBtn.dataset.fBrand; applyAndRender(true); return; }
      const pBtn = e.target.closest('[data-f-price]');
      if (pBtn) { state.priceBand = state.priceBand === pBtn.dataset.fPrice ? 'all' : pBtn.dataset.fPrice; applyAndRender(true); return; }
      const colBtn = e.target.closest('[data-f-color]');
      if (colBtn) { state.color = state.color === colBtn.dataset.fColor ? 'all' : colBtn.dataset.fColor; applyAndRender(true); return; }
      const szBtn = e.target.closest('[data-f-size]');
      if (szBtn) { state.size = state.size === szBtn.dataset.fSize ? 'all' : szBtn.dataset.fSize; applyAndRender(true); return; }
      const rBtn = e.target.closest('[data-f-rating]');
      if (rBtn) { state.minRating = Number(rBtn.dataset.fRating); applyAndRender(true); return; }
      const pill = e.target.closest('[data-clear-pill]');
      if (pill) {
        const k = pill.dataset.clearPill;
        if (k === 'q') { state.q = ''; if (searchInp) searchInp.value = ''; }
        else if (k === 'minRating') state.minRating = 0;
        else if (k === 'inStockOnly') state.inStockOnly = false;
        else state[k] = 'all';
        applyAndRender(true);
      }
    }

    document.addEventListener('click', handleFilterClick);
    document.addEventListener('change', e => {
      if (e.target.matches('[data-f-instock]')) {
        state.inStockOnly = e.target.checked;
        applyAndRender(true);
      }
    });
    if (sortSel) sortSel.addEventListener('change', () => { state.sort = sortSel.value; applyAndRender(true); });
    if (searchInp) searchInp.addEventListener('input', () => { state.q = searchInp.value; applyAndRender(false); });

    // Mobile Filter Drawer
    const openBtn = PB.qs('[data-open-filters]');
    const closeDrawer = () => {
      if (!filterDrawer) return;
      filterDrawer.classList.remove('is-open');
      filterBackdrop.classList.remove('is-open');
      if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
    };
    if (openBtn && filterDrawer) {
      openBtn.addEventListener('click', () => {
        filterDrawer.classList.add('is-open');
        filterBackdrop.classList.add('is-open');
        if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
      });
      PB.qsa('[data-close-filters]').forEach(b => b.addEventListener('click', closeDrawer));
      if (filterBackdrop) filterBackdrop.addEventListener('click', closeDrawer);
    }

    applyAndRender(false);

    if (fixedCategory === 'electronics' && typeof PB.initOrbitalShowcase === 'function') {
      PB.initOrbitalShowcase('elec-orb-stage', [
        {
          image: 'assets/images/hero-headphones-cut.png',
          alt: 'Aero Studio Wireless ANC Headphones',
          title: 'Aero Studio ANC',
          caption: 'Aero Studio ANC · ₹8,999',
          href: 'product.html?id=prod-elec-01',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 75% 48%, #FFFFFF 0%, #E7F0F6 44%, #C7DCE9 100%)'
        },
        {
          image: 'assets/images/hero-smartwatch-cut.png',
          alt: 'Pulse Minimal Aluminum Smartwatch',
          title: 'Pulse Smartwatch',
          caption: 'Pulse Smartwatch · ₹6,499',
          href: 'product.html?id=prod-elec-02',
          isCutout: true,
          bgGradient: 'radial-gradient(circle at 75% 48%, #FFFFFF 0%, #EBF0F4 44%, #CFD8E1 100%)'
        },
        {
          image: 'assets/images/extra-airpods.jpg',
          alt: 'Nimbus Pro True Wireless Earbuds',
          title: 'Nimbus Pro Earbuds',
          caption: 'Nimbus Pro Earbuds · ₹4,999',
          href: 'product.html?id=prod-elec-03',
          isCutout: false,
          bgGradient: 'radial-gradient(circle at 75% 48%, #FFFFFF 0%, #F1F5F8 44%, #DCE6EE 100%)'
        },
        {
          image: 'assets/images/prod-elec-earbuds2-chk.jpg',
          alt: 'Arcadia Studio Over-Ear Headset',
          title: 'Arcadia Headset',
          caption: 'Arcadia Headset · ₹7,299',
          href: 'product.html?id=prod-elec-04',
          isCutout: false,
          bgGradient: 'radial-gradient(circle at 75% 48%, #FFFFFF 0%, #E6EEF3 44%, #BBD0DE 100%)'
        }
      ], {
        bgHostId: 'elec-orb-bg',
        dotsHostId: 'elec-orb-dots',
        captionId: 'elec-orb-caption',
        intervalMs: 3600
      });
    }

    if (fixedCategory === 'electronics' && typeof PB.initPerspectiveStack === 'function') {
      const spec = [
        { id: 'prod-elec-03', title: 'NIMBUS PRO\nEARBUDS', sub: ['POCKET', 'ANC', 'WIRELESS'], note: ['QUIET', 'ON', 'THE', 'MOVE'] },
        { id: 'prod-elec-05', title: 'SOUNDCUBE\nSPEAKER', sub: ['ROOM', 'FILLING', 'ACOUSTICS'], note: ['WARM', 'BALANCED', 'OPEN', 'SOUND'] },
        { id: 'prod-elec-01', title: 'AERO STUDIO\nWIRELESS', sub: ['QUIET', 'DEPTH', 'PRECISION'], note: ['BUILT', 'FOR', 'DEEP', 'FOCUS'] },
        { id: 'prod-elec-06', title: 'SLATE PRO\nTABLET', sub: ['CREATOR', 'GLASS', 'WORKFLOW'], note: ['CLEAN', 'CANVAS', 'ALL', 'DAY'] },
        { id: 'prod-elec-07', title: 'TYPEONE\nKEYBOARD', sub: ['TACTILE', 'COMPACT', 'CALM'], note: ['CRISP', 'FEEL', 'ZERO', 'NOISE'] }
      ];
      const items = spec.map(s => {
        const p = PB.store.getProductById(s.id);
        return p ? {
          title: s.title,
          subtitleLines: s.sub,
          noteLines: s.note,
          image: p.image,
          alt: p.name,
          priceBadge: PB.formatPrice(p.price),
          primaryLabel: 'View Specs →',
          primaryHref: `product.html?id=${encodeURIComponent(p.id)}`
        } : null;
      }).filter(Boolean);
      PB.initPerspectiveStack('elec-perspective-stack', items, {
        ariaLabel: 'Flagship Electronics Editorial Stack',
        initialIndex: 2,
        leftTop: ['SOUND', 'CRAFT', 'FOCUS', 'POWER'],
        rightTop: ['EST.', '2026'],
        rightBottom: ['AUDIO', 'DESK', 'MOBILE', 'DAILY']
      });
    }

    if (fixedCategory === 'beauty' && typeof PB.initPillFrameSlider === 'function') {
      PB.initPillFrameSlider('beauty-pill-hero', [
        {
          eyebrow: 'Beauty & Personal Care · Trio',
          title: 'Barrier Repair Ritual',
          desc: 'pH-balanced cleansers, calming peptides and lipid creams formulated for dry, sensitive everyday skin.',
          image: 'assets/images/prod-beauty-cleanser-chk.jpg',
          backdrop: 'assets/images/extra-skincare.jpg',
          alt: 'Barrier Repair Daily Skincare Trio',
          priceBadge: '₹1,899 · Trio',
          bgColor: '#567488',
          orbColor: 'rgba(207, 224, 234, 0.22)',
          primaryLabel: 'Shop Trio',
          primaryHref: 'product.html?id=prod-beauty-01',
          secondaryLabel: 'Browse All',
          secondaryHref: '#cat-product-grid'
        },
        {
          eyebrow: 'Hydration Serum · 30 ml',
          title: 'HydraDrop Multi-Weight',
          desc: 'Featherlight hyaluronic moisture serum absorbing smoothly without stickiness under SPF or makeup.',
          image: 'assets/images/prod-beauty-cream2-chk.jpg',
          backdrop: 'assets/images/extra-sunscreen.jpg',
          alt: 'HydraDrop Multi-Weight Hyaluronic Serum',
          priceBadge: '₹1,299 · 30 ml',
          bgColor: '#765D69',
          orbColor: 'rgba(242, 223, 230, 0.2)',
          primaryLabel: 'Shop Serum',
          primaryHref: 'product.html?id=prod-beauty-02',
          secondaryLabel: 'Skincare Guide',
          secondaryHref: 'blog-detail.html?id=blog-3'
        },
        {
          eyebrow: 'Clean Fragrance · 50 ml',
          title: 'Aura Mist White Tea',
          desc: 'Crisp bergamot, white tea leaves and soft cedar musk housed in minimal recyclable glass.',
          image: 'assets/images/prod-beauty-perfume-chk.jpg',
          backdrop: 'assets/images/extra-cleanser.jpg',
          alt: 'Aura Mist White Tea Eau de Parfum',
          priceBadge: '₹2,899 · 50 ml',
          bgColor: '#365060',
          orbColor: 'rgba(175, 201, 216, 0.2)',
          primaryLabel: 'Shop Parfum',
          primaryHref: 'product.html?id=prod-beauty-05',
          secondaryLabel: 'Browse All',
          secondaryHref: '#cat-product-grid'
        }
      ], {
        ariaLabel: 'Featured Beauty & Personal Care Editions',
        headingTag: 'h1',
        breadcrumbHtml: '<nav class="breadcrumb"><a href="../index.html">Home</a><span class="sep">/</span><a href="categories.html">Categories</a><span class="sep">/</span><span class="current">Beauty &amp; Personal Care</span></nav>',
        intervalMs: 5600
      });
    }

    if (fixedCategory === 'home' && typeof PB.initPillFrameSlider === 'function') {
      PB.initPillFrameSlider('home-pill-hero', [
        {
          eyebrow: 'Living Room Seating',
          title: 'Nordic Accent Chair',
          desc: 'Sculptural ivory linen upholstery over kiln-dried oak legs — tailored for calm reading corners.',
          image: 'assets/images/prod-home-chair2.jpg',
          backdrop: 'assets/images/extra-store.jpg',
          alt: 'Nordic Tufted Accent Lounge Chair',
          priceBadge: '₹14,999',
          bgColor: '#4F6E82',
          orbColor: 'rgba(207, 224, 234, 0.22)',
          primaryLabel: 'Shop Chair',
          primaryHref: 'product.html?id=prod-home-01',
          secondaryLabel: 'Browse Pieces',
          secondaryHref: '#cat-product-grid'
        },
        {
          eyebrow: 'Warm Ambient Lighting',
          title: 'Horizon Matte Pendant',
          desc: 'Spun matte steel dome diffuser casting soft glare-free warmth across dining tables and desks.',
          image: 'assets/images/prod-home-lamp2.jpg',
          backdrop: 'assets/images/prod-home-lamp.jpg',
          alt: 'Horizon Matte Dome Pendant Lamp',
          priceBadge: '₹3,499',
          bgColor: '#293944',
          orbColor: 'rgba(175, 201, 216, 0.18)',
          primaryLabel: 'Shop Pendant',
          primaryHref: 'product.html?id=prod-home-03',
          secondaryLabel: 'Interiors Guide',
          secondaryHref: 'blog-detail.html?id=blog-4'
        },
        {
          eyebrow: 'Artisan Tableware',
          title: 'Glaze Ceramic Plates',
          desc: 'Hand-dipped powder-blue speckled stoneware plates built for quiet meals and easy stacking.',
          image: 'assets/images/prod-home-vase2.jpg',
          backdrop: 'assets/images/prod-home-chair2.jpg',
          alt: 'Glaze Artisan Ceramic Plate Set',
          priceBadge: '₹2,199 · Set of 4',
          bgColor: '#668496',
          orbColor: 'rgba(227, 237, 243, 0.22)',
          primaryLabel: 'Shop Plates',
          primaryHref: 'product.html?id=prod-home-04',
          secondaryLabel: 'Browse Pieces',
          secondaryHref: '#cat-product-grid'
        }
      ], {
        ariaLabel: 'Featured Home & Furniture Editions',
        headingTag: 'h1',
        breadcrumbHtml: '<nav class="breadcrumb"><a href="../index.html">Home</a><span class="sep">/</span><a href="categories.html">Categories</a><span class="sep">/</span><span class="current">Home &amp; Furniture</span></nav>',
        intervalMs: 5800
      });
    }

    if (fixedCategory === 'grocery' && typeof PB.initPillFrameSlider === 'function') {
      PB.initPillFrameSlider('grocery-pill-showcase', [
        {
          eyebrow: 'Signature Roast · 250 g',
          title: 'Highland Whole Bean',
          desc: 'Small-batch single-origin Arabica roasted weekly for notes of cocoa nibs, caramel and soft citrus.',
          image: 'assets/images/prod-groc-coffee.jpg',
          backdrop: 'assets/images/prod-groc-coffee2-chk.jpg',
          alt: 'Single-Origin Highland Whole Bean Coffee',
          priceBadge: '₹649 · 250 g',
          bgColor: '#4B3E36',
          orbColor: 'rgba(232, 214, 198, 0.16)',
          primaryLabel: 'Shop Coffee',
          primaryHref: 'product.html?id=prod-groc-01',
          secondaryLabel: 'Pantry Guide',
          secondaryHref: 'blog-detail.html?id=blog-5'
        },
        {
          eyebrow: 'Ceremonial Uji · 60 g',
          title: 'Silky Uji Matcha',
          desc: 'First-harvest stone-milled green tea powder for velvety whisked lattes and steady morning focus.',
          image: 'assets/images/prod-groc-matcha.jpg',
          backdrop: 'assets/images/prod-groc-tea-chk.jpg',
          alt: 'Ceremonial Uji Matcha Green Tea Tin',
          priceBadge: '₹1,199 · Tin',
          bgColor: '#3D5748',
          orbColor: 'rgba(205, 226, 212, 0.18)',
          primaryLabel: 'Shop Matcha',
          primaryHref: 'product.html?id=prod-groc-03',
          secondaryLabel: 'See Pantry',
          secondaryHref: '#cat-product-grid'
        },
        {
          eyebrow: 'Cold-Extracted · Glass Jar',
          title: 'Raw Wildflower Honey',
          desc: 'Unheated single-harvest amber honey rich in floral aroma for teas, warm toast and granola.',
          image: 'assets/images/extra-honey.jpg',
          backdrop: 'assets/images/prod-groc-oliveoil.jpg',
          alt: 'Raw Wildflower Amber Honey',
          priceBadge: '₹599 · Jar',
          bgColor: '#6E553A',
          orbColor: 'rgba(245, 224, 191, 0.2)',
          primaryLabel: 'Shop Honey',
          primaryHref: 'product.html?id=prod-groc-05',
          secondaryLabel: 'See Pantry',
          secondaryHref: '#cat-product-grid'
        }
      ], {
        ariaLabel: 'Signature Pantry & Brews Edit',
        intervalMs: 5600
      });
    }

    if (fixedCategory === 'grocery' && typeof PB.initParallaxSlider === 'function') {
      PB.initParallaxSlider('grocery-hero-slider', [
        {
          eyebrow: 'Artisan Roast · 250 g',
          title: 'HIGHLAND',
          lightLine: 'WHOLE BEAN.',
          desc: 'Small-batch single-origin Arabica beans roasted weekly for cocoa sweetness and crisp crema.',
          image: 'assets/images/prod-groc-coffee.jpg',
          alt: 'Single-Origin Highland Whole Bean Coffee',
          bgStyle: 'linear-gradient(125deg, #1E1712 0%, #4E3726 56%, #8C6749 100%)',
          isDark: true,
          primaryLabel: 'Shop Coffee · ₹649',
          primaryHref: 'product.html?id=prod-groc-01',
          secondaryLabel: 'Pantry Guide',
          secondaryHref: 'blog-detail.html?id=blog-5'
        },
        {
          eyebrow: 'Ceremonial Grade · Uji',
          title: 'SILKY UJI',
          lightLine: 'MATCHA TIN.',
          desc: 'First-harvest stone-milled green tea powder for vibrant lattes and calm morning focus.',
          image: 'assets/images/prod-groc-matcha.jpg',
          alt: 'Ceremonial Uji Matcha Green Tea Tin',
          bgStyle: 'linear-gradient(125deg, #213026 0%, #45604D 56%, #84A08A 100%)',
          isDark: true,
          primaryLabel: 'Shop Matcha · ₹1,199',
          primaryHref: 'product.html?id=prod-groc-03',
          secondaryLabel: 'Copy PRIME10',
          secondaryCopy: 'PRIME10'
        },
        {
          eyebrow: 'Velvet Body · Ground',
          title: 'MORNING',
          lightLine: 'ESPRESSO.',
          desc: 'Balanced medium-dark espresso grind built for moka pots, AeroPress and home espresso bars.',
          image: 'assets/images/prod-groc-coffee2-chk.jpg',
          alt: 'Morning Crema Ground Espresso Blend',
          bgStyle: 'linear-gradient(125deg, #26221F 0%, #5B4A3E 56%, #A68F7A 100%)',
          isDark: true,
          primaryLabel: 'Shop Espresso · ₹549',
          primaryHref: 'product.html?id=prod-groc-02',
          secondaryLabel: 'All Pantry',
          secondaryHref: '#cat-product-grid'
        },
        {
          eyebrow: 'First Cold Press',
          title: 'RESERVE',
          lightLine: 'OLIVE OIL.',
          desc: 'Dark-bottled extra virgin olive oil for dressings, finishing drizzles and everyday cooking.',
          image: 'assets/images/prod-groc-oliveoil.jpg',
          alt: 'Cold-Pressed Reserve Extra Virgin Olive Oil',
          bgStyle: 'linear-gradient(125deg, #F6F4ED 0%, #E7E5D8 55%, #C9CBB5 100%)',
          isDark: false,
          primaryLabel: 'Shop Olive Oil · ₹949',
          primaryHref: 'product.html?id=prod-groc-04',
          secondaryLabel: 'View Offers',
          secondaryHref: 'offers.html'
        }
      ], { label: 'Grocery featured pantry slides', intervalMs: 4600 });
    }

    if (fixedCategory === 'fashion' && typeof PB.initLookbookSlider === 'function') {
      const lookIds = ['prod-fashion-01', 'prod-fsh-28', 'prod-fashion-09', 'prod-fashion-02'];
      const lookMeta = {
        'prod-fashion-01': { watermark: 'Knitwear', barColor: '#3B5666', swatchName: 'Slate Ribbed Knit' },
        'prod-fsh-28': { watermark: 'Outerwear', barColor: '#2E465E', swatchName: 'Coastal Navy Trench' },
        'prod-fashion-09': { watermark: 'Tailored', barColor: '#1E242B', swatchName: 'Atelier Charcoal Blazer' },
        'prod-fashion-02': { watermark: 'Essentials', barColor: '#58798C', swatchName: 'Frost Blue Fleece' }
      };
      const lookSlides = lookIds.map(id => {
        const p = PB.store.getProductById(id);
        if (!p) return null;
        const m = lookMeta[id] || {};
        return {
          brand: (p.brand || 'PRIMEBAZAAR').toUpperCase(),
          title: p.name,
          desc: p.meta || p.description,
          priceText: `${PB.formatPrice(p.price)} INR`,
          image: p.image,
          sizes: p.sizes || ['XS', 'S', 'M', 'L', 'XL'],
          isOutfit: p.isOutfit === true,
          tryonHref: `fitting-room.html?id=${encodeURIComponent(p.id)}`,
          viewHref: `product.html?id=${encodeURIComponent(p.id)}`,
          watermark: m.watermark || 'Fashion Edit',
          barColor: m.barColor || '#2E465E',
          swatchName: m.swatchName || ((p.colors && p.colors[0] && p.colors[0].name) || '')
        };
      }).filter(Boolean);
      PB.initLookbookSlider('fashion-lookbook', lookSlides);
    }

    if (fixedCategory === 'fashion' && typeof PB.initPerspectiveStack === 'function') {
      const fspec = [
        { id: 'prod-fashion-02', title: 'CLOUD\nHOODIE', sub: ['HEAVY', 'COTTON', 'LOUNGE'], note: ['SOFT', 'FORM', 'DAILY', 'WEAR'] },
        { id: 'prod-fashion-04', title: 'NOIR MOTO\nJACKET', sub: ['SHARP', 'CITY', 'LAYER'], note: ['BOLD', 'LINES', 'QUIET', 'EDGE'] },
        { id: 'prod-fashion-09', title: 'URBAN\nTAILORING', sub: ['STREET', 'LIFESTYLE', 'WORLDWIDE'], note: ['MORE', 'THAN', 'A', 'LOOK'] },
        { id: 'prod-fashion-07', title: 'UTILITY\nBOMBER', sub: ['CLEAN', 'OUTER', 'EDITION'], note: ['MOVE', 'LIGHT', 'STAY', 'WARM'] },
        { id: 'prod-fashion-08', title: 'SCULPTED\nTROUSERS', sub: ['DRAPE', 'TAILORED', 'COMFORT'], note: ['FLUID', 'FIT', 'ALL', 'SEASON'] }
      ];
      const fitems = fspec.map(s => {
        const p = PB.store.getProductById(s.id);
        return p ? {
          title: s.title,
          subtitleLines: s.sub,
          noteLines: s.note,
          image: p.image,
          alt: p.name,
          priceBadge: PB.formatPrice(p.price),
          primaryLabel: 'View Outfit →',
          primaryHref: `product.html?id=${encodeURIComponent(p.id)}`,
          secondaryLabel: 'Try On Outfit',
          secondaryHref: p.isOutfit ? `fitting-room.html?id=${encodeURIComponent(p.id)}` : ''
        } : null;
      }).filter(Boolean);
      PB.initPerspectiveStack('fashion-perspective-stack', fitems, {
        ariaLabel: 'Urban Culture Fashion Lookbook Stack',
        initialIndex: 2,
        leftTop: ['STYLE', 'PLACES', 'STORIES', 'CRAFT'],
        rightTop: ['EST.', '2026'],
        rightBottom: ['OUTFITS', 'MOVE', 'IDEAS', 'STAY']
      });
    }

    if (fixedCategory === 'beauty' && typeof PB.initFannedDeck === 'function') {
      const ids = ['prod-beauty-01', 'prod-beauty-02', 'prod-beauty-03', 'prod-beauty-04', 'prod-beauty-05'];
      const cards = ids.map(id => {
        const p = PB.store.getProductById(id);
        return p ? { label: p.name.split(' ').slice(0, 2).join(' '), image: p.image, href: `product.html?id=${encodeURIComponent(p.id)}` } : null;
      }).filter(Boolean);
      PB.initFannedDeck('beauty-collections-fan', cards, {
        eyebrow: 'Daily Rituals',
        title: 'GENTLE CARE',
        sub: 'Barrier-friendly cleansers, multi-weight serums and clean botanical scents curated for sensitive routines.',
        ctaLabel: 'Jump to Catalogue',
        ctaHref: '#cat-product-grid'
      });
    }

    if (fixedCategory === 'beauty' && typeof PB.initConveyorCarousel === 'function') {
      const ids = ['prod-beauty-01', 'prod-beauty-02', 'prod-beauty-03', 'prod-beauty-04', 'prod-beauty-05'];
      const items = ids.map(id => {
        const p = PB.store.getProductById(id);
        return p ? { title: p.name, desc: p.meta || p.description, image: p.image, href: `product.html?id=${encodeURIComponent(p.id)}`, ctaLabel: `Shop · ${PB.formatPrice(p.price)}` } : null;
      }).filter(Boolean);
      PB.initConveyorCarousel('beauty-conveyor', items, {
        eyebrow: 'Go Gentle',
        title: 'The world of skincare',
        sub: 'Barrier-friendly cleansers, multi-weight serums and clean fragrances gliding into your daily ritual.',
        queueLabel: 'Top 5 of the week'
      });
    }

    if (fixedCategory === 'home' && typeof PB.initFannedDeck === 'function') {
      const ids = ['prod-home-01', 'prod-home-02', 'prod-home-03', 'prod-home-04'];
      const cards = ids.map(id => {
        const p = PB.store.getProductById(id);
        return p ? { label: p.name.split(' ').slice(0, 2).join(' '), image: p.image, href: `product.html?id=${encodeURIComponent(p.id)}` } : null;
      }).filter(Boolean);
      cards.push({ label: 'Showroom Edit', image: 'assets/images/extra-store.jpg', href: '#cat-product-grid' });
      PB.initFannedDeck('home-room-fan', cards, {
        eyebrow: 'Quiet Living',
        title: 'HOME FORMS',
        sub: 'Sculptural lounge seating, matte task lamps and glazed stoneware crafted to calm everyday rooms.',
        ctaLabel: 'Explore All Pieces',
        ctaHref: '#cat-product-grid'
      });
    }

    if (fixedCategory === 'home' && typeof PB.initConveyorCarousel === 'function') {
      const ids = ['prod-home-01', 'prod-home-02', 'prod-home-03', 'prod-home-04'];
      const items = ids.map(id => {
        const p = PB.store.getProductById(id);
        return p ? { title: p.name, desc: p.meta || p.description, image: p.image, href: `product.html?id=${encodeURIComponent(p.id)}`, ctaLabel: `Shop · ${PB.formatPrice(p.price)}` } : null;
      }).filter(Boolean);
      items.push({ title: 'Curated Concept Showroom', desc: 'Explore cohesive calm seating, soft-blue glazes and warm ambient lighting.', image: 'assets/images/extra-store.jpg', href: 'about.html', ctaLabel: 'Our Story' });
      PB.initConveyorCarousel('home-conveyor', items, {
        eyebrow: 'Quiet Spaces',
        title: 'Calm living picks',
        sub: 'Click any piece in the queue to preview its proportions and finish up close.',
        queueLabel: 'Top 5 home pieces'
      });
    }

    if (fixedCategory === 'sports' && typeof PB.initCurvedShowcase === 'function') {
      PB.initCurvedShowcase('sports-curved-hero', {
        breadcrumbHtml: '<nav class="breadcrumb" style="justify-content:center;margin-bottom:0.5rem"><a href="../index.html">Home</a><span class="sep">/</span><a href="categories.html">Categories</a><span class="sep">/</span><span class="current">Sports &amp; Accessories</span></nav>',
        title: 'Move With Clarity',
        lightLine: 'Built for Daily Motion',
        sub: 'Insulated steel hydration, natural rubber mats, commuter packs and minimal court sneakers.',
        cards: [
          { label: 'Steel Flask', image: 'assets/images/prod-sport-bottle.jpg', href: 'product.html?id=prod-sport-01' },
          { label: 'Yoga Mat', image: 'assets/images/prod-sport-mat.jpg', href: 'product.html?id=prod-sport-02' },
          { label: 'Day Backpack', image: 'assets/images/prod-sport-duffel.jpg', href: 'product.html?id=prod-sport-03' },
          { label: 'Court Sneakers', image: 'assets/images/prod-sport-sneakers.jpg', href: 'product.html?id=prod-sport-04' }
        ],
        statValue: '3K+ Reviews',
        statLabel: 'Everyday athletes love it',
        statHref: 'reviews.html',
        exploreLabel: 'Explore Gear',
        scrollTarget: '#sports-catalogue',
        sealText: 'ACTIVE DESIGN • BUILT TO LAST • '
      });

      if (typeof PB.initSplitAccordion === 'function') {
        PB.initSplitAccordion('sports-split-accordion', [
          { eyebrow: '01 · Hydration', title: 'ThermoLite Flask', sub: 'Double-wall insulated stainless steel', image: 'assets/images/prod-sport-bottle.jpg', bg: '#5C7382', href: 'product.html?id=prod-sport-01' },
          { eyebrow: '02 · Studio', title: 'GripFlow Mat', sub: 'Natural wet-grip rubber cushion', image: 'assets/images/prod-sport-mat.jpg', bg: '#1D2630', href: 'product.html?id=prod-sport-02' },
          { eyebrow: '03 · Carry', title: 'Transit Backpack', sub: 'Weatherproof daily commuter pack', image: 'assets/images/prod-sport-duffel.jpg', bg: '#B8CCD9', isLight: true, href: 'product.html?id=prod-sport-03' },
          { eyebrow: '04 · Footwear', title: 'Court Sneakers', sub: 'Minimalist breathable everyday stride', image: 'assets/images/prod-sport-sneakers.jpg', bg: '#3B5666', href: 'product.html?id=prod-sport-04' }
        ]);
      }
    }

    if (!fixedCategory && typeof PB.initCurvedShowcase === 'function') {
      PB.initCurvedShowcase('shop-curved-hero', {
        breadcrumbHtml: '<nav class="breadcrumb" style="justify-content:center;margin-bottom:0.5rem"><a href="../index.html">Home</a><span class="sep">/</span><span class="current">Shop All Products</span></nav>',
        title: 'Six Curated Worlds',
        lightLine: 'Filter & Compare Easily',
        sub: '180+ studio-photographed essentials across fashion, electronics, beauty, home, pantry and sports.',
        cards: [
          { label: 'Fashion', image: 'assets/images/model-fitting-alt.jpg', href: 'category-fashion.html' },
          { label: 'Electronics', image: 'assets/images/prod-elec-headphones.jpg', href: 'category-electronics.html' },
          { label: 'Beauty & Care', image: 'assets/images/prod-beauty-cleanser-chk.jpg', href: 'category-beauty.html' },
          { label: 'Home & Living', image: 'assets/images/prod-home-vase2.jpg', href: 'category-home.html' }
        ],
        statValue: `${PB.store.getAllProducts().length}+ Items`,
        statLabel: 'Synchronized across pages',
        statHref: 'categories.html',
        exploreLabel: 'Explore Catalogue',
        scrollTarget: '#shop-collections-bar',
        sealText: 'EASY SHOPPING • TRUSTED GOODS • '
      });

      if (typeof PB.initLiveSearchDemo === 'function') {
        PB.initLiveSearchDemo('shop-live-search-demo', [
          { query: 'Headphones', name: 'Aero Studio ANC Headphones', priceText: '₹8,999', image: 'assets/images/prod-elec-headphones.jpg', href: 'product.html?id=prod-elec-01' },
          { query: 'Knit Set', name: 'Atelier Ribbed Knit Set', priceText: '₹4,999 · Outfit', image: 'assets/images/model-fitting-alt.jpg', href: 'product.html?id=prod-fashion-01' },
          { query: 'Matcha', name: 'Ceremonial Uji Matcha Tin', priceText: '₹1,199', image: 'assets/images/prod-groc-matcha.jpg', href: 'product.html?id=prod-groc-03' },
          { query: 'Serum', name: 'HydraDrop Hyaluronic Serum', priceText: '₹1,299', image: 'assets/images/prod-beauty-cream2-chk.jpg', href: 'product.html?id=prod-beauty-02' }
        ]);
      }
    }
  }

  /* ==================== 4. CATEGORIES HUB ==================== */
  function initCategories() {
    const host = PB.qs('#categories-hub-grid');
    if (!host) return;
    const all = PB.store.getAllProducts();
    host.innerHTML = PB.DATA.categories.map(c => {
      const items = all.filter(p => p.category === c.id);
      const minP = items.length ? Math.min(...items.map(i => i.price)) : 0;
      return `
        <article class="card reveal" style="display:flex;flex-direction:column;gap:1rem">
          <a href="${PB.pageUrl(c.page)}" style="display:block;border-radius:var(--radius-md);overflow:hidden;aspect-ratio:16/10;background:var(--color-grey-100)">
            <img src="${PB.asset(c.image)}" alt="${PB.esc(c.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center top" loading="lazy">
          </a>
          <div style="flex:1;display:flex;flex-direction:column;gap:0.5rem">
            <div class="flex items-center justify-between gap-2">
              <span class="badge badge-blue">${items.length} products</span>
              <span class="text-xs muted">From ${PB.formatPrice(minP)}</span>
            </div>
            <h2 style="font-family:var(--font-display);font-size:1.25rem;font-weight:700">${PB.esc(c.name)}</h2>
            <p class="text-sm muted" style="flex:1">${PB.esc(c.subtitle)}</p>
            <div class="flex flex-wrap gap-2 mt-2">
              ${c.highlights.map(h => `<span class="badge badge-grey">${PB.esc(h)}</span>`).join('')}
            </div>
            <a href="${PB.pageUrl(c.page)}" class="btn btn-primary btn-sm mt-2" style="width:fit-content;margin-top:0.65rem">Explore ${PB.esc(c.shortName)} ${PB.icon('arrowRight')}</a>
          </div>
        </article>`;
    }).join('');

    if (typeof PB.initParallaxSlider === 'function') {
      PB.initParallaxSlider('categories-hero-slider', [
        {
          eyebrow: 'Department 01 · Outfit Try-On',
          title: 'Fashion &',
          lightLine: 'Clothing.',
          desc: 'Tailored knitwear, coats and casual essentials — each outfit unlocks our interactive AI Fitting Room prototype.',
          image: 'assets/images/cutouts/prod-fsh-28.png',
          alt: 'Coastal Rain Trench',
          isCutout: true,
          bgStyle: 'linear-gradient(125deg, #FFFFFF 0%, #E5EFF5 56%, #BFD5E4 100%)',
          isDark: false,
          primaryLabel: 'Explore Fashion',
          primaryHref: 'category-fashion.html',
          secondaryLabel: 'Try Fitting Room',
          secondaryHref: 'fitting-room.html?id=prod-fsh-28'
        },
        {
          eyebrow: 'Department 02 · Quiet Hardware',
          title: 'Electronics &',
          lightLine: 'Gadgets.',
          desc: 'Studio wireless audio, smart wearables and aluminum desk essentials with verified specs.',
          image: 'assets/images/hero-headphones-cut.png',
          alt: 'Aero Studio Headphones',
          isCutout: true,
          bgStyle: 'linear-gradient(125deg, #17191C 0%, #2D4454 58%, #58798C 100%)',
          isDark: true,
          primaryLabel: 'Explore Electronics',
          primaryHref: 'category-electronics.html',
          secondaryLabel: 'All Products',
          secondaryHref: 'shop.html'
        },
        {
          eyebrow: 'Department 03 · Small Batch',
          title: 'Grocery &',
          lightLine: 'Essentials.',
          desc: 'Single-origin coffee, ceremonial matcha, olive oil and herbal pantry favourites.',
          image: 'assets/images/prod-groc-coffee.jpg',
          alt: 'Highland Whole Bean Coffee',
          bgStyle: 'linear-gradient(125deg, #2C2119 0%, #5A412E 58%, #9A7456 100%)',
          isDark: true,
          primaryLabel: 'Explore Grocery',
          primaryHref: 'category-grocery.html',
          secondaryLabel: 'Pantry Guide',
          secondaryHref: 'blog-detail.html?id=blog-5'
        },
        {
          eyebrow: 'Department 04 · Calm Interiors',
          title: 'Home &',
          lightLine: 'Furniture.',
          desc: 'Sculptural seating, ceramic glazes and warm ambient task lighting for restful rooms.',
          image: 'assets/images/prod-home-chair2.jpg',
          alt: 'Nordic Tufted Accent Chair',
          bgStyle: 'linear-gradient(125deg, #F5F7F9 0%, #E7EDF1 55%, #C7D7E2 100%)',
          isDark: false,
          primaryLabel: 'Explore Home',
          primaryHref: 'category-home.html',
          secondaryLabel: 'View Offers',
          secondaryHref: 'offers.html'
        }
      ], { label: 'Department spotlight slider', intervalMs: 4800 });
    }

    if (typeof PB.initSplitAccordion === 'function') {
      PB.initSplitAccordion('categories-split-accordion', [
        { eyebrow: 'Fashion · 30 items', title: 'Clothing & Outfits', sub: 'Includes AI Fitting Room prototype', image: 'assets/images/model-fitting-alt.jpg', bg: '#3B5666', href: 'category-fashion.html' },
        { eyebrow: 'Tech · 30 items', title: 'Electronics', sub: 'ANC audio, wearables & desk gear', image: 'assets/images/hero-headphones-cut.png', isCutout: true, bg: '#1D2630', href: 'category-electronics.html' },
        { eyebrow: 'Beauty · 30 items', title: 'Skin & Care', sub: 'Barrier-friendly gentle routines', image: 'assets/images/prod-beauty-cleanser-chk.jpg', bg: '#B8CCD9', isLight: true, href: 'category-beauty.html' },
        { eyebrow: 'Sports · 30 items', title: 'Active Lifestyle', sub: 'Hydration, mats, packs & sneakers', image: 'assets/images/prod-sport-sneakers.jpg', bg: '#5C7382', href: 'category-sports.html' }
      ]);
    }

    if (typeof PB.initReelStrip === 'function') {
      PB.initReelStrip('categories-world-reel', [
        { title: 'Fashion Edit', badge: '30 items', image: 'assets/images/extra-fashion-hero.jpg', href: 'category-fashion.html' },
        { title: 'Audio & Tech', badge: '30 items', image: 'assets/images/prod-elec-headphones.jpg', href: 'category-electronics.html' },
        { title: 'Beauty Rituals', badge: '30 items', image: 'assets/images/extra-skincare.jpg', href: 'category-beauty.html' },
        { title: 'Home Living', badge: '30 items', image: 'assets/images/prod-home-chair2.jpg', href: 'category-home.html' },
        { title: 'Pantry & Brews', badge: '30 items', image: 'assets/images/prod-groc-coffee.jpg', href: 'category-grocery.html' },
        { title: 'Active Gear', badge: '30 items', image: 'assets/images/prod-sport-sneakers.jpg', href: 'category-sports.html' }
      ], { ariaLabel: 'Highlights across all six departments', durationSec: 36 });
    }
  }

  /* ==================== 5. PRODUCT DETAILS (STANDARD vs OUTFIT AI ENTRY!) ==================== */
  function initProduct() {
    const id = PB.getParam('id') || 'prod-elec-01';
    const prod = PB.store.getProductById(id) || PB.store.getAllProducts()[0];
    if (!prod) return;

    const catObj = PB.DATA.categories.find(c => c.id === prod.category) || PB.DATA.categories[0];
    const disc = PB.discountPercent(prod.price, prod.mrp);
    let selColor = prod.colors && prod.colors[0] ? prod.colors[0].name : 'Default';
    let selColorHex = prod.colors && prod.colors[0] ? prod.colors[0].hex : '#AFC9D8';
    let selSize = prod.sizes && prod.sizes[0] ? prod.sizes[0] : 'Standard';
    let qty = 1;
    let activeGalIdx = 0;
    const gallery = prod.gallery && prod.gallery.length ? prod.gallery : [prod.image];
    const pdpAmbient = PB.createAmbientBackdrop(PB.qs('#pdp-ambient'));
    pdpAmbient.set(PB.asset(gallery[0]), selColorHex);

    document.title = `${prod.name} — PrimeBazaar`;

    const crumb = PB.qs('#pdp-breadcrumb');
    if (crumb) {
      crumb.innerHTML = `
        <a href="../index.html">Home</a><span class="sep">/</span>
        <a href="${catObj.page}">${PB.esc(catObj.name)}</a><span class="sep">/</span>
        <span class="current">${PB.esc(prod.name)}</span>
      `;
    }

    // STRICT RULE: Render AI Fitting Room box ONLY if prod.isOutfit === true!
    const aiFittingBox = prod.isOutfit === true
      ? `<div class="pdp-ai-entry">
          <div>
            <h4>${PB.icon('hanger')} Try this outfit in AI Fitting Room</h4>
            <p>Preview fit parameters, shades &amp; hanger pairings (interactive UI prototype).</p>
          </div>
          <a href="fitting-room.html?id=${encodeURIComponent(prod.id)}" class="btn btn-primary btn-sm">Open Fitting Room ${PB.icon('arrowRight')}</a>
        </div>`
      : '';

    const mainHost = PB.qs('#pdp-main');
    mainHost.innerHTML = `
      <div class="pdp-gallery">
        <div class="pdp-main-img-wrap" id="pdp-zoom-wrap" title="Click to toggle zoom">
          <img id="pdp-main-img" src="${PB.asset(gallery[0])}" alt="${PB.esc(prod.name)}">
        </div>
        <div class="pdp-thumbs">
          ${gallery.map((src, i) => `
            <button type="button" class="pdp-thumb ${i === 0 ? 'is-active' : ''}" data-pdp-thumb="${i}" aria-label="View image ${i + 1}">
              <img src="${PB.asset(src)}" alt="${PB.esc(prod.name)} view ${i + 1}">
            </button>`).join('')}
        </div>
        ${gallery.length > 1 ? `
        <div class="pdp-stage-nav">
          <div class="kalli-nav-group">
            <button type="button" class="pdp-stage-arrow" id="pdp-gal-prev" aria-label="Previous image">←</button>
            <button type="button" class="pdp-stage-arrow" id="pdp-gal-next" aria-label="Next image">→</button>
          </div>
          <div class="kalli-pager">
            <span id="pdp-gal-counter" class="pb-mask-wipe">01</span>
            <div class="kalli-pager-segs" id="pdp-gal-segs">
              ${gallery.map((_, i) => `<button type="button" class="kalli-seg ${i === 0 ? 'is-active' : ''}" data-pdp-seg="${i}" aria-label="Go to image ${i + 1}"></button>`).join('')}
            </div>
            <span class="kalli-pager-total">${String(gallery.length).padStart(2, '0')}</span>
          </div>
        </div>` : ''}
      </div>

      <div class="pdp-info">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <span class="eyebrow"><span class="eyebrow-dot"></span> ${PB.esc(prod.brand)} · ${PB.esc(catObj.shortName)}</span>
          <span class="text-xs muted">SKU: ${PB.esc(prod.sku)}</span>
        </div>

        <h1 class="display-md">${PB.esc(prod.name)}</h1>

        <div class="flex items-center flex-wrap gap-3">
          ${PB.starsHtml(prod.rating)}
          <span class="text-sm" style="font-weight:600">${prod.rating.toFixed(1)}</span>
          <a href="#reviews-section" class="text-sm muted" style="text-decoration:underline">${prod.reviewsCount} reviews</a>
          <span class="badge ${prod.inStock ? 'badge-success' : 'badge-danger'}">${prod.inStock ? 'In Stock' : 'Out of Stock'}</span>
        </div>

        <div class="pdp-price-row">
          <span class="pdp-price price-data">${PB.formatPrice(prod.price)}</span>
          ${disc > 0 ? `<span class="pdp-mrp price-data">${PB.formatPrice(prod.mrp)}</span><span class="badge badge-blue">Save ${disc}%</span>` : ''}
        </div>

        <p class="muted" style="line-height:1.68">${PB.esc(prod.description)}</p>

        ${aiFittingBox}

        ${prod.colors && prod.colors.length ? `
        <div>
          <div class="pdp-option-label"><span>Colour</span><span class="muted pb-mask-wipe" id="pdp-color-val">${PB.esc(selColor)}</span></div>
          <div class="swatch-row">
            ${prod.colors.map((c, i) => `
              <button type="button" class="swatch-dot ${i === 0 ? 'is-active' : ''}" style="background:${c.hex};width:32px;height:32px"
                data-pdp-color="${PB.esc(c.name)}" data-pdp-hex="${PB.esc(c.hex)}" aria-label="${PB.esc(c.name)}" title="${PB.esc(c.name)}"></button>`).join('')}
          </div>
        </div>` : ''}

        ${prod.sizes && prod.sizes.length ? `
        <div>
          <div class="pdp-option-label"><span>Option / Size</span><span class="muted" id="pdp-size-val">${PB.esc(selSize)}</span></div>
          <div class="size-pill-row">
            ${prod.sizes.map((s, i) => `<button type="button" class="size-pill ${i === 0 ? 'is-active' : ''}" data-pdp-size="${PB.esc(s)}">${PB.esc(s)}</button>`).join('')}
          </div>
        </div>` : ''}

        <div class="flex items-center gap-3">
          <span class="text-xs" style="font-weight:600">Quantity</span>
          <div class="qty-control" style="height:42px">
            <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>
            <span id="pdp-qty-val">1</span>
            <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="icon-btn ${PB.store.isWishlisted(prod.id) ? 'is-active' : ''}" data-wish-toggle="${PB.esc(prod.id)}" aria-label="Save to wishlist">
            ${PB.icon('heart')}
          </button>
        </div>

        <div class="pdp-cta-group">
          <button type="button" class="btn btn-primary btn-lg" id="pdp-add-cart" ${prod.inStock ? '' : 'disabled'}>
            ${PB.icon('bag')} ${prod.inStock ? 'Add to Bag' : 'Out of Stock'}
          </button>
          <button type="button" class="btn btn-blue btn-lg" id="pdp-buy-now" ${prod.inStock ? '' : 'disabled'}>
            Buy Now ${PB.icon('arrowRight')}
          </button>
        </div>

        <div class="card-soft pdp-trust-strip">
          <div class="pdp-trust-item">${PB.icon('truck')}<span>Free delivery &gt; ₹1,499</span></div>
          <div class="pdp-trust-item">${PB.icon('rotate')}<span>Easy 14–30 day returns</span></div>
          <div class="pdp-trust-item">${PB.icon('shield')}<span>Quality assured</span></div>
        </div>
      </div>
    `;

    // Gallery switching & click-zoom (Kalli arc swap on arrows, settle swap on thumbs)
    const mainImg = PB.qs('#pdp-main-img');
    const zoomWrap = PB.qs('#pdp-zoom-wrap');
    const galCounter = PB.qs('#pdp-gal-counter');
    let zoomed = false;

    function resetZoom() {
      zoomed = false;
      zoomWrap.classList.remove('is-zoomed');
      mainImg.style.transform = 'scale(1)';
    }

    function showGalleryAt(nextIdx, motionMode) {
      const wrapped = (nextIdx + gallery.length) % gallery.length;
      if (wrapped === activeGalIdx && motionMode !== 'force') return;
      activeGalIdx = wrapped;
      resetZoom();
      PB.qsa('[data-pdp-thumb]').forEach((b, i) => b.classList.toggle('is-active', i === activeGalIdx));
      PB.qsa('[data-pdp-seg]').forEach((s, i) => s.classList.toggle('is-active', i === activeGalIdx));
      if (galCounter) {
        PB.maskSwapText(galCounter, String(activeGalIdx + 1).padStart(2, '0'), { tone: 'dark', duration: 360 });
      }
      const nextUrl = PB.asset(gallery[activeGalIdx]);
      PB.swapImageWithMotion(mainImg, nextUrl, { mode: motionMode === 'arc' ? 'arc' : 'swatch', alt: `${prod.name} view ${activeGalIdx + 1}` });
      pdpAmbient.set(nextUrl, selColorHex);
    }

    PB.qsa('[data-pdp-thumb]').forEach(btn => {
      btn.addEventListener('click', () => showGalleryAt(+btn.dataset.pdpThumb, 'swatch'));
    });
    PB.qsa('[data-pdp-seg]').forEach(btn => {
      btn.addEventListener('click', () => showGalleryAt(+btn.dataset.pdpSeg, 'arc'));
    });
    const galPrev = PB.qs('#pdp-gal-prev');
    const galNext = PB.qs('#pdp-gal-next');
    if (galPrev) galPrev.addEventListener('click', () => showGalleryAt(activeGalIdx - 1, 'arc'));
    if (galNext) galNext.addEventListener('click', () => showGalleryAt(activeGalIdx + 1, 'arc'));

    zoomWrap.addEventListener('click', () => {
      zoomed = !zoomed;
      zoomWrap.classList.toggle('is-zoomed', zoomed);
      mainImg.style.transform = zoomed ? 'scale(1.65)' : 'scale(1)';
    });
    zoomWrap.addEventListener('mousemove', e => {
      if (!zoomed) return;
      const r = zoomWrap.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      mainImg.style.transformOrigin = `${x}% ${y}%`;
    });

    // Options (Kalli swatch ripple + block-mask label wipe + ambient tint crossfade)
    PB.qsa('[data-pdp-color]').forEach(btn => btn.addEventListener('click', () => {
      selColor = btn.dataset.pdpColor;
      selColorHex = btn.dataset.pdpHex || selColorHex;
      PB.qsa('[data-pdp-color]').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      PB.triggerSwatchRipple(btn);
      PB.maskSwapText(PB.qs('#pdp-color-val'), selColor, { tone: 'muted', duration: 360 });
      pdpAmbient.set(PB.asset(gallery[activeGalIdx]), selColorHex);
    }));
    PB.qsa('[data-pdp-size]').forEach(btn => btn.addEventListener('click', () => {
      selSize = btn.dataset.pdpSize;
      PB.qs('#pdp-size-val').textContent = selSize;
      PB.qsa('[data-pdp-size]').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    }));
    PB.qs('#pdp-qty-inc').addEventListener('click', () => { qty = Math.min(10, qty + 1); PB.qs('#pdp-qty-val').textContent = qty; });
    PB.qs('#pdp-qty-dec').addEventListener('click', () => { qty = Math.max(1, qty - 1); PB.qs('#pdp-qty-val').textContent = qty; });
    PB.qs('#pdp-add-cart').addEventListener('click', () => {
      if (PB.store.addToCart(prod.id, { color: selColor, size: selSize, qty })) PB.openMiniCart();
    });
    PB.qs('#pdp-buy-now').addEventListener('click', () => {
      if (PB.store.addToCart(prod.id, { color: selColor, size: selSize, qty, silent: true })) {
        window.location.href = 'checkout.html';
      }
    });

    // Specifications
    const specHost = PB.qs('#pdp-specs');
    if (specHost) {
      specHost.innerHTML = Object.entries(prod.specs || {}).map(([k, v]) => `<tr><th>${PB.esc(k)}</th><td>${PB.esc(v)}</td></tr>`).join('');
    }

    // Reviews (balanced summary + stacked cards beside sticky Write a Review form)
    const revHost = PB.qs('#pdp-reviews-list');
    const revSummary = PB.qs('#pdp-reviews-summary');
    function paintReviews() {
      const revs = PB.store.getReviewsForProduct(prod.id);
      if (revSummary) {
        const dist = [84, 11, 3, 1, 1];
        if (revs.length >= 2) {
          const counts = [0, 0, 0, 0, 0];
          revs.forEach(r => { const idx = Math.max(0, Math.min(4, 5 - Math.round(r.rating || 5))); counts[idx]++; });
          dist.forEach((_, i) => { dist[i] = Math.round((counts[i] / revs.length) * 100); });
        }
        revSummary.innerHTML = `
          <div class="pdp-rating-summary">
            <div class="pdp-rating-big">
              <strong>${prod.rating.toFixed(1)}</strong>
              <div class="mt-2">${PB.starsHtml(prod.rating)}</div>
              <span class="text-xs muted" style="display:block;margin-top:0.3rem">${prod.reviewsCount} catalog ratings · ${revs.length} written</span>
            </div>
            <div class="pdp-rating-bars" aria-label="Rating breakdown">
              ${[5, 4, 3, 2, 1].map((stars, i) => `
                <div class="pdp-rbar-row">
                  <span>${stars}★</span>
                  <div class="pdp-rbar-track"><span class="pdp-rbar-fill" style="width:${dist[i]}%"></span></div>
                  <span style="text-align:right">${dist[i]}%</span>
                </div>`).join('')}
            </div>
          </div>`;
      }
      if (!revs.length) {
        revHost.innerHTML = `<div class="notice-banner">${PB.icon('star')}<span>No written reviews yet — share the first impression on the right!</span></div>`;
        return;
      }
      revHost.innerHTML = revs.map(r => testimonialCardHtml(r)).join('');
    }
    paintReviews();

    const revForm = PB.qs('#pdp-review-form');
    if (revForm) {
      revForm.addEventListener('submit', e => {
        e.preventDefault();
        const author = PB.qs('#rev-author').value.trim();
        const title = PB.qs('#rev-title').value.trim();
        const text = PB.qs('#rev-text').value.trim();
        const rating = Number(PB.qs('#rev-rating').value) || 5;
        if (!author || !title || !text) {
          PB.toast('Please fill out name, headline and review.', 'error');
          return;
        }
        PB.store.addReview({ productId: prod.id, author, title, text, rating, city: 'Verified Buyer (Demo)' });
        revForm.reset();
        paintReviews();
        PB.toast('Thank you! Your review has been posted locally.');
      });
    }

    // Related Products
    const relHost = PB.qs('#pdp-related');
    if (relHost) {
      const rel = PB.store.getAllProducts().filter(p => p.id !== prod.id && (p.category === prod.category || p.featured)).slice(0, 4);
      relHost.innerHTML = rel.map(PB.productCardHtml).join('');
    }
  }

  /* ==================== 6. SHOPPING CART ==================== */
  function initCart() {
    const itemsHost = PB.qs('#cart-items-list');
    const summaryHost = PB.qs('#cart-summary-card');
    const recHost = PB.qs('#cart-recommendations');

    function render() {
      const { items, subtotal, mrpTotal, productDiscount, couponDiscount, appliedCoupon, shipping, total } = PB.store.getCartTotals();
      if (!items.length) {
        itemsHost.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${PB.icon('bag')}</div>
            <h2 style="font-family:var(--font-display);font-size:1.35rem">Your shopping bag is empty</h2>
            <p class="text-sm muted">Explore curated outfits, tech, beauty, home and daily essentials.</p>
            <a href="shop.html" class="btn btn-primary mt-2">Start Shopping</a>
          </div>`;
        summaryHost.innerHTML = `<div class="text-sm muted">Add products to calculate shipping, coupons and order totals.</div>`;
        return;
      }

      const freeShipGap = Math.max(0, 1499 - (subtotal - couponDiscount));
      const progressPct = Math.min(100, Math.round(((subtotal - couponDiscount) / 1499) * 100));

      itemsHost.innerHTML = `
        <div class="notice-banner mb-4">
          ${PB.icon('truck')}
          <div style="flex:1">
            ${freeShipGap === 0 ? '<strong>Unlocked!</strong> You qualify for free standard shipping.' : `Add <strong>${PB.formatPrice(freeShipGap)}</strong> more to unlock free standard shipping.`}
            <div class="price-bar-track mt-2" style="margin-top:0.45rem;background:var(--color-white)">
              <div class="price-bar-fill" style="width:${progressPct}%"></div>
            </div>
          </div>
        </div>
        <div class="flex-col gap-3" style="display:flex;flex-direction:column;gap:0.9rem">
          ${items.map(item => `
            <div class="cart-item-card">
              <a href="product.html?id=${encodeURIComponent(item.id)}">
                <img class="cart-item-img" src="${PB.asset(item.product.image)}" alt="${PB.esc(item.product.name)}">
              </a>
              <div style="min-width:0">
                <a href="product.html?id=${encodeURIComponent(item.id)}" style="font-family:var(--font-display);font-weight:700;font-size:1rem">${PB.esc(item.product.name)}</a>
                <div class="text-xs muted mt-2" style="margin-top:0.2rem">${PB.esc(item.product.brand)} · ${PB.esc(item.color)} · ${PB.esc(item.size)}</div>
                <div class="flex items-center flex-wrap gap-3 mt-2" style="margin-top:0.65rem">
                  <div class="qty-control">
                    <button type="button" data-c-dec="${item.idx}" aria-label="Decrease">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-c-inc="${item.idx}" aria-label="Increase">+</button>
                  </div>
                  <button type="button" class="text-xs muted" data-c-save="${item.idx}" style="text-decoration:underline">Save to Wishlist</button>
                  <button type="button" class="text-xs" data-c-del="${item.idx}" style="color:var(--color-danger)">Remove</button>
                </div>
              </div>
              <div class="cart-item-end text-right">
                <div class="price-data" style="font-size:1.08rem">${PB.formatPrice(item.lineTotal)}</div>
                ${item.lineMrp > item.lineTotal ? `<div class="product-mrp">${PB.formatPrice(item.lineMrp)}</div>` : ''}
                <div class="text-xs muted">${PB.formatPrice(item.product.price)} each</div>
              </div>
            </div>`).join('')}
        </div>`;

      summaryHost.innerHTML = `
        <h2 style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;margin-bottom:0.85rem">Order Summary</h2>
        <div class="summary-row"><span>MRP Total</span><strong>${PB.formatPrice(mrpTotal)}</strong></div>
        <div class="summary-row"><span>Catalog Savings</span><strong style="color:var(--color-success)">−${PB.formatPrice(productDiscount)}</strong></div>
        <div class="summary-row"><span>Bag Subtotal</span><strong>${PB.formatPrice(subtotal)}</strong></div>
        ${appliedCoupon ? `<div class="summary-row"><span>Coupon (${PB.esc(appliedCoupon.code)}) <button type="button" id="cart-remove-coupon" class="text-xs" style="color:var(--color-danger);margin-left:4px">Remove</button></span><strong style="color:var(--color-success)">−${PB.formatPrice(couponDiscount)}</strong></div>` : ''}
        <div class="summary-row"><span>Estimated Shipping</span><strong>${shipping === 0 ? 'Free' : PB.formatPrice(shipping)}</strong></div>
        <div class="summary-row total"><span>Total Payable</span><span>${PB.formatPrice(total)}</span></div>

        <form id="cart-coupon-form" class="mt-4">
          <label for="coupon-inp" class="text-xs" style="font-weight:600;display:block;margin-bottom:0.4rem">Have a Coupon Code?</label>
          <div class="flex gap-2">
            <input id="coupon-inp" class="input" placeholder="e.g. PRIME10" value="${appliedCoupon ? PB.esc(appliedCoupon.code) : ''}" style="text-transform:uppercase">
            <button type="submit" class="btn btn-soft">Apply</button>
          </div>
          <p id="coupon-msg" class="text-xs mt-2 muted">Try: <strong>PRIME10</strong>, <strong>WELCOME200</strong>, <strong>STYLE15</strong></p>
        </form>

        <a href="checkout.html" class="btn btn-primary btn-lg btn-block mt-6">Proceed to Checkout ${PB.icon('arrowRight')}</a>
        <p class="text-xs muted text-center mt-2">Estimated delivery: 3–5 business days · Demo checkout</p>
      `;

      PB.qsa('[data-c-inc]').forEach(b => b.addEventListener('click', () => { PB.store.updateCartQty(+b.dataset.cInc, 1); render(); }));
      PB.qsa('[data-c-dec]').forEach(b => b.addEventListener('click', () => { PB.store.updateCartQty(+b.dataset.cDec, -1); render(); }));
      PB.qsa('[data-c-del]').forEach(b => b.addEventListener('click', () => { PB.store.removeCartItem(+b.dataset.cDel); render(); }));
      PB.qsa('[data-c-save]').forEach(b => b.addEventListener('click', () => {
        const it = PB.store.getState().cart[+b.dataset.cSave];
        if (it && !PB.store.isWishlisted(it.id)) PB.store.toggleWishlist(it.id);
        PB.store.removeCartItem(+b.dataset.cSave);
        render();
      }));

      const remBtn = PB.qs('#cart-remove-coupon');
      if (remBtn) remBtn.addEventListener('click', () => { PB.store.removeCoupon(); render(); });

      const cForm = PB.qs('#cart-coupon-form');
      if (cForm) cForm.addEventListener('submit', e => {
        e.preventDefault();
        const res = PB.store.applyCoupon(PB.qs('#coupon-inp').value);
        const msg = PB.qs('#coupon-msg');
        if (res.ok) { PB.toast(res.message); render(); }
        else { msg.textContent = res.message; msg.style.color = 'var(--color-danger)'; }
      });
    }

    if (recHost) {
      recHost.innerHTML = PB.store.getAllProducts().filter(p => p.featured).slice(0, 4).map(PB.productCardHtml).join('');
    }
    if (typeof PB.initReelStrip === 'function') {
      const addOnIds = ['prod-groc-01', 'prod-groc-05', 'prod-groc-06', 'prod-beauty-03', 'prod-home-02', 'prod-sport-01'];
      const addOns = addOnIds.map(id => PB.store.getProductById(id)).filter(Boolean).map(p => ({
        title: p.name.split(' ').slice(0, 2).join(' '),
        badge: PB.formatPrice(p.price),
        image: p.image,
        alt: p.name,
        href: `product.html?id=${encodeURIComponent(p.id)}`
      }));
      PB.initReelStrip('cart-quick-reel', addOns, { ariaLabel: 'Everyday studio add-ons', durationSec: 32 });
    }
    render();
  }

  /* ==================== 7. CHECKOUT & PAYMENTS ==================== */
  function initCheckout() {
    const totalsHost = PB.qs('#co-summary');
    const form = PB.qs('#checkout-form');
    const addrPicks = PB.qs('#co-saved-addrs');
    const { items } = PB.store.getCartTotals();

    if (!items.length) {
      PB.qs('#co-layout').innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-state-icon">${PB.icon('bag')}</div>
          <strong>Your bag is empty</strong>
          <p class="text-sm muted">Add items to your bag before checking out.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Browse Shop</a>
        </div>`;
      return;
    }

    let deliveryType = 'standard';
    let paymentMethod = 'UPI';

    const st = PB.store.getState();
    if (st.user) {
      PB.qs('#co-name').value = st.user.name || '';
      PB.qs('#co-email').value = st.user.email || '';
      PB.qs('#co-phone').value = st.user.phone || '';
    }
    if (addrPicks && st.addresses.length) {
      addrPicks.innerHTML = st.addresses.map(a => `
        <button type="button" class="chip" data-pick-addr="${a.id}">${PB.icon('mapPin')} ${PB.esc(a.label)}: ${PB.esc(a.city)}</button>
      `).join('');
      PB.qsa('[data-pick-addr]').forEach(btn => btn.addEventListener('click', () => {
        const a = st.addresses.find(x => x.id === btn.dataset.pickAddr);
        if (!a) return;
        PB.qs('#co-name').value = a.name;
        PB.qs('#co-phone').value = a.phone;
        PB.qs('#co-address').value = a.line1;
        PB.qs('#co-city').value = a.city;
        PB.qs('#co-state').value = a.state;
        PB.qs('#co-pin').value = a.pin;
        PB.toast(`Filled ${a.label} address.`);
      }));
    }

    function paintSummary() {
      const t = PB.store.getCartTotals();
      const shipCost = deliveryType === 'express' ? 149 : t.shipping;
      const grand = Math.max(0, t.subtotal - t.couponDiscount + shipCost);
      totalsHost.innerHTML = `
        <h2 style="font-family:var(--font-display);font-size:1.18rem;font-weight:700;margin-bottom:0.85rem">Order Review (${t.items.length})</h2>
        <div class="flex-col gap-2 mb-4" style="display:flex;flex-direction:column;gap:0.65rem;max-height:240px;overflow-y:auto">
          ${t.items.map(i => `
            <div class="flex items-center gap-3">
              <img src="${PB.asset(i.product.image)}" alt="" style="width:48px;height:48px;border-radius:10px;object-fit:cover;background:var(--color-grey-100)">
              <div style="flex:1;min-width:0">
                <div style="font-size:0.85rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${PB.esc(i.product.name)}</div>
                <div class="text-xs muted">Qty ${i.qty} · ${PB.esc(i.size)}</div>
              </div>
              <strong class="price-data text-sm">${PB.formatPrice(i.lineTotal)}</strong>
            </div>`).join('')}
        </div>
        <hr class="divider">
        <div class="summary-row"><span>Subtotal</span><strong>${PB.formatPrice(t.subtotal)}</strong></div>
        ${t.couponDiscount > 0 ? `<div class="summary-row"><span>Coupon (${PB.esc(t.appliedCoupon.code)})</span><strong style="color:var(--color-success)">−${PB.formatPrice(t.couponDiscount)}</strong></div>` : ''}
        <div class="summary-row"><span>Delivery (${deliveryType === 'express' ? 'Express 1–2d' : 'Standard'})</span><strong>${shipCost === 0 ? 'Free' : PB.formatPrice(shipCost)}</strong></div>
        <div class="summary-row total"><span>Total Payable</span><span>${PB.formatPrice(grand)}</span></div>
      `;
    }

    PB.qsa('[data-delivery-opt]').forEach(el => {
      el.addEventListener('click', () => {
        deliveryType = el.dataset.deliveryOpt;
        PB.qsa('[data-delivery-opt]').forEach(x => x.classList.toggle('is-selected', x === el));
        el.querySelector('input').checked = true;
        paintSummary();
      });
    });

    const payDetailBox = PB.qs('#co-payment-detail');
    function paintPayDetail() {
      if (paymentMethod === 'UPI') {
        payDetailBox.innerHTML = `<div class="field"><label for="co-upi">UPI ID (Demo)</label><input id="co-upi" class="input" placeholder="name@upi"><span class="field-hint">Simulated payment step — no actual UPI request is triggered.</span></div>`;
      } else if (paymentMethod === 'Card') {
        payDetailBox.innerHTML = `<div class="notice-banner warning">${PB.icon('shield')}<span><strong>Security Notice (NFR-05):</strong> Do not enter real card numbers. In production, card inputs are hosted inside a certified payment gateway iframe and never stored on the frontend.</span></div>`;
      } else if (paymentMethod === 'Net Banking') {
        payDetailBox.innerHTML = `<div class="field"><label for="co-bank">Select Bank (Demo)</label><select id="co-bank" class="select"><option>HDFC Bank</option><option>ICICI Bank</option><option>State Bank of India</option><option>Axis Bank</option></select></div>`;
      } else {
        payDetailBox.innerHTML = `<div class="notice-banner">${PB.icon('package')}<span>Pay upon delivery at your doorstep (available on eligible PIN codes).</span></div>`;
      }
    }

    PB.qsa('[data-pay-opt]').forEach(el => {
      el.addEventListener('click', () => {
        paymentMethod = el.dataset.payOpt;
        PB.qsa('[data-pay-opt]').forEach(x => x.classList.toggle('is-selected', x === el));
        el.querySelector('input').checked = true;
        paintPayDetail();
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      const checks = [
        ['co-name', v => v.length >= 2, 'Please enter full name.'],
        ['co-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email.'],
        ['co-phone', v => v.replace(/\D/g, '').length >= 10, 'Enter a 10+ digit phone number.'],
        ['co-address', v => v.length >= 6, 'Enter street address.'],
        ['co-city', v => v.length >= 2, 'Enter city.'],
        ['co-state', v => v.length >= 2, 'Enter state.'],
        ['co-pin', v => /^\d{6}$/.test(v), 'Enter 6-digit PIN code.']
      ];
      checks.forEach(([id, test, msg]) => {
        const inp = PB.qs('#' + id);
        const err = PB.qs('#' + id + '-err');
        const ok = test(inp.value.trim());
        inp.classList.toggle('is-error', !ok);
        inp.classList.toggle('is-valid', ok);
        if (err) err.textContent = ok ? '' : msg;
        if (!ok) valid = false;
      });
      if (!valid) {
        PB.toast('Please fix the highlighted checkout fields.', 'error');
        return;
      }
      const t = PB.store.getCartTotals();
      const shippingCost = deliveryType === 'express' ? 149 : t.shipping;
      const order = PB.store.placeOrder({
        name: PB.qs('#co-name').value.trim(),
        email: PB.qs('#co-email').value.trim(),
        phone: PB.qs('#co-phone').value.trim(),
        address: `${PB.qs('#co-address').value.trim()}, ${PB.qs('#co-city').value.trim()}, ${PB.qs('#co-state').value.trim()} ${PB.qs('#co-pin').value.trim()}`,
        deliveryType: deliveryType === 'express' ? 'Express (1–2 days)' : 'Standard (3–5 days)',
        paymentMethod,
        shippingCost
      });
      window.location.href = `order-confirmation.html?order=${encodeURIComponent(order.id)}`;
    });

    paintPayDetail();
    paintSummary();
  }

  /* ==================== ORDER CONFIRMATION / INVOICE ==================== */
  function initOrderConfirmation() {
    const id = PB.getParam('order') || PB.store.getState().lastOrderId || PB.store.getState().orders[0]?.id;
    const order = PB.store.getOrder(id);
    const host = PB.qs('#invoice-host');
    if (!order) {
      host.innerHTML = `<div class="empty-state"><strong>No order found</strong><a href="shop.html" class="btn btn-primary btn-sm">Continue Shopping</a></div>`;
      return;
    }
    host.innerHTML = `
      <div class="text-center mb-6">
        <div class="empty-state-icon" style="margin-inline:auto;background:var(--color-success-bg);color:var(--color-success)">${PB.icon('check')}</div>
        <h1 class="display-md mt-4" style="margin-top:1rem">Order Confirmed <span class="heading-accent">(Demo)</span></h1>
        <p class="muted text-sm mt-2">Thank you for shopping with PrimeBazaar! Order <strong>${PB.esc(order.id)}</strong> has been recorded locally for this demonstration.</p>
      </div>
      <div class="notice-banner mb-6">${PB.icon('info')}<span>Automated order confirmation emails require a live backend email service. You can print or save this invoice below.</span></div>
      <div class="flex justify-between flex-wrap gap-4 mb-6">
        <div>
          <div class="text-xs muted">Billed / Shipped To</div>
          <strong>${PB.esc(order.customerName || PB.store.getState().user.name)}</strong>
          <div class="text-sm muted">${PB.esc(order.address)}</div>
        </div>
        <div>
          <div class="text-xs muted">Invoice Details</div>
          <div><strong>ID:</strong> ${PB.esc(order.id)}</div>
          <div class="text-sm"><strong>Date:</strong> ${PB.esc(order.date)}</div>
          <div class="text-sm"><strong>Payment:</strong> ${PB.esc(order.paymentMethod)}</div>
        </div>
      </div>
      <div class="data-table-wrap mb-6">
        <table class="data-table">
          <thead><tr><th>Item</th><th>Variant</th><th>Qty</th><th>Unit Price</th><th>Amount</th></tr></thead>
          <tbody>
            ${order.items.map(i => {
              const pr = PB.store.getProductById(i.id);
              const name = i.name || (pr ? pr.name : i.id);
              return `<tr><td><strong>${PB.esc(name)}</strong></td><td>${PB.esc(i.color)} / ${PB.esc(i.size)}</td><td>${i.qty}</td><td>${PB.formatPrice(i.price)}</td><td class="price-data">${PB.formatPrice(i.price * i.qty)}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div style="max-width:300px;margin-left:auto">
        <div class="summary-row"><span>Subtotal</span><strong>${PB.formatPrice(order.subtotal)}</strong></div>
        <div class="summary-row"><span>Discount</span><strong>−${PB.formatPrice(order.discount || 0)}</strong></div>
        <div class="summary-row"><span>Shipping</span><strong>${order.shipping === 0 ? 'Free' : PB.formatPrice(order.shipping)}</strong></div>
        <div class="summary-row total"><span>Total Paid (Demo)</span><span>${PB.formatPrice(order.total)}</span></div>
      </div>
      <div class="flex flex-wrap justify-between gap-3 mt-6 no-print">
        <button type="button" class="btn btn-outline" onclick="window.print()">${PB.icon('printer')} Print Invoice</button>
        <div class="flex gap-2">
          <a href="account.html#orders" class="btn btn-soft">Track in My Account</a>
          <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
        </div>
      </div>
    `;
  }

  /* ==================== 8. ACCOUNT / CUSTOMER DASHBOARD ==================== */
  function initAccount() {
    const content = PB.qs('#acc-content');
    let tab = location.hash ? location.hash.slice(1) : 'overview';

    function render() {
      const st = PB.store.getState();
      PB.qsa('[data-acc-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.accTab === tab));

      if (!st.user.isLoggedIn) {
        content.innerHTML = `
          <div class="card" style="max-width:540px">
            <span class="badge badge-blue mb-2">Protected Customer View · Demo Mode</span>
            <h2 class="display-md mt-2">Sign in to view your dashboard</h2>
            <p class="text-sm muted mt-2">Please log in or create an account to manage your personal profile, saved addresses, order history, returns and support requests.</p>
            <div class="flex flex-wrap gap-3 mt-6" style="margin-top:1.4rem">
              <a href="login.html?next=account.html" class="btn btn-primary">Login ${PB.icon('arrowRight')}</a>
              <a href="signup.html" class="btn btn-blue">Create Account</a>
            </div>
            <p class="text-xs muted mt-4">Trouble signing in? <a href="forgot-password.html" class="auth-link">Reset your password</a></p>
          </div>`;
        return;
      }

      if (tab === 'overview') {
        content.innerHTML = `
          <div class="flex items-center justify-between flex-wrap gap-3 mb-4">
            <div><h2 class="display-md">Hello, ${PB.esc(st.user.name.split(' ')[0])}</h2><span class="text-sm muted">${PB.esc(st.user.email)} · ${PB.esc(st.user.tier)}</span></div>
            <button type="button" class="btn btn-outline btn-sm" id="acc-logout">${PB.icon('logout')} Sign Out</button>
          </div>
          <div class="kpi-grid mb-6">
            <div class="kpi-card"><span class="text-xs muted">Total Orders</span><strong>${st.orders.length}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Wishlist Items</span><strong>${st.wishlist.length}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Saved Addresses</span><strong>${st.addresses.length}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Support Tickets</span><strong>${st.supportTickets.length}</strong></div>
          </div>
          <div class="card mb-6" style="margin-bottom:1.25rem">
            <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
              <h3 style="font-family:var(--font-display);font-weight:700">Weekly Order &amp; Activity Pulse</h3>
              <span class="badge badge-blue">Demo Stats</span>
            </div>
            <div class="pb-mini-stats-bars" aria-hidden="true">
              ${[38, 66, 88, 52, 92, 60, 74].map((h, i) => `<div class="pb-mini-stats-col"><span class="pb-mini-stats-bar ${i === 2 || i === 4 ? 'is-accent' : ''}" style="--sb-h:${h};--sb-i:${i};height:${h}%"></span><span>${['M','T','W','T','F','S','S'][i]}</span></div>`).join('')}
            </div>
          </div>
          <div class="card"><h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:0.65rem">Recent Order</h3>${orderCardHtml(st.orders[0])}</div>`;
        PB.qs('#acc-logout').addEventListener('click', () => { PB.store.logoutDemo(); render(); });
      } else if (tab === 'profile') {
        content.innerHTML = `
          <div class="card" style="max-width:620px">
            <h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:1rem">Personal Profile</h2>
            <form id="acc-prof-form" class="form-grid">
              <div class="field"><label>Full Name</label><input id="pf-name" class="input" value="${PB.esc(st.user.name)}"></div>
              <div class="field"><label>Phone</label><input id="pf-phone" class="input" value="${PB.esc(st.user.phone)}"></div>
              <div class="field span-2"><label>Email</label><input id="pf-email" type="email" class="input" value="${PB.esc(st.user.email)}"></div>
              <div class="span-2"><button type="submit" class="btn btn-primary">Save Changes</button></div>
            </form>
          </div>`;
        PB.qs('#acc-prof-form').addEventListener('submit', e => {
          e.preventDefault();
          PB.store.updateProfile({ name: PB.qs('#pf-name').value.trim(), phone: PB.qs('#pf-phone').value.trim(), email: PB.qs('#pf-email').value.trim() });
          PB.toast('Profile updated locally.');
        });
      } else if (tab === 'addresses') {
        content.innerHTML = `
          <h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:1rem">Saved Delivery Addresses</h2>
          <div class="product-grid cols-3" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin-bottom:1.5rem">
            ${st.addresses.map(a => `
              <div class="card">
                <div class="flex justify-between items-center mb-2"><strong>${PB.esc(a.label)}</strong>${a.isDefault ? '<span class="badge badge-blue">Default</span>' : ''}</div>
                <div class="text-sm">${PB.esc(a.name)}</div>
                <div class="text-xs muted mt-2">${PB.esc(a.line1)}, ${PB.esc(a.city)}, ${PB.esc(a.state)} ${PB.esc(a.pin)}</div>
                <div class="text-xs muted">${PB.esc(a.phone)}</div>
                <button type="button" class="btn btn-danger-outline btn-sm mt-4" data-del-addr="${a.id}">Delete</button>
              </div>`).join('')}
          </div>
          <div class="card" style="max-width:620px">
            <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:0.85rem">Add New Address</h3>
            <form id="acc-addr-form" class="form-grid">
              <div class="field"><label>Label</label><input id="ad-label" class="input" placeholder="Home / Work" required></div>
              <div class="field"><label>Recipient Name</label><input id="ad-name" class="input" required></div>
              <div class="field span-2"><label>Street Address</label><input id="ad-line" class="input" required></div>
              <div class="field"><label>City</label><input id="ad-city" class="input" required></div>
              <div class="field"><label>PIN Code</label><input id="ad-pin" class="input" pattern="\\d{6}" placeholder="600001" required></div>
              <div class="span-2"><button type="submit" class="btn btn-primary btn-sm">Add Address</button></div>
            </form>
          </div>`;
        PB.qsa('[data-del-addr]').forEach(b => b.addEventListener('click', () => { PB.store.deleteAddress(b.dataset.delAddr); render(); }));
        PB.qs('#acc-addr-form').addEventListener('submit', e => {
          e.preventDefault();
          PB.store.addAddress({ label: PB.qs('#ad-label').value, name: PB.qs('#ad-name').value, phone: st.user.phone, line1: PB.qs('#ad-line').value, city: PB.qs('#ad-city').value, state: 'Tamil Nadu', pin: PB.qs('#ad-pin').value, isDefault: false });
          PB.toast('Address saved.');
          render();
        });
      } else if (tab === 'orders') {
        content.innerHTML = `<h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:1rem">Order History &amp; Tracking</h2>
          <div class="flex-col gap-4" style="display:flex;flex-direction:column;gap:1rem">${st.orders.map(orderCardHtml).join('')}</div>`;
        PB.qsa('[data-cancel-order]').forEach(b => b.addEventListener('click', () => {
          PB.store.updateOrderStatus(b.dataset.cancelOrder, 'Cancellation Requested (Demo)', 1);
          PB.toast('Cancellation request logged (demo).');
          render();
        }));
      } else if (tab === 'wishlist') {
        const items = st.wishlist.map(id => PB.store.getProductById(id)).filter(Boolean);
        content.innerHTML = `<h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:1rem">Saved Wishlist (${items.length})</h2>
          ${items.length ? `<div class="product-grid cols-3">${items.map(PB.productCardHtml).join('')}</div>` : '<div class="empty-state"><strong>No saved items yet</strong></div>'}`;
        PB.observeReveals();
      } else if (tab === 'support') {
        content.innerHTML = `
          <div class="card" style="max-width:640px">
            <h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin-bottom:0.85rem">Returns &amp; Support Requests</h2>
            <form id="acc-sup-form" class="flex-col gap-3" style="display:flex;flex-direction:column;gap:0.8rem">
              <div class="field"><label>Order ID (Optional)</label><input id="sup-ord" class="input" placeholder="PB-2026-8412"></div>
              <div class="field"><label>Request Type</label><select id="sup-type" class="select"><option>Size Exchange</option><option>Return / Refund</option><option>Warranty Claim</option><option>Delivery Enquiry</option></select></div>
              <div class="field"><label>Details</label><textarea id="sup-msg" class="textarea" required placeholder="Describe your request..."></textarea></div>
              <button type="submit" class="btn btn-primary btn-sm" style="width:fit-content">Submit Request (Demo)</button>
            </form>
            ${st.supportTickets.length ? `<hr class="divider"><h3 class="text-sm" style="font-weight:700;margin-bottom:0.5rem">Submitted Requests</h3>${st.supportTickets.map(t => `<div class="notice-banner mb-2" style="margin-bottom:0.5rem"><strong>${t.id}</strong> · ${PB.esc(t.type)} (${PB.esc(t.status)}) — ${PB.esc(t.message)}</div>`).join('')}` : ''}
          </div>`;
        PB.qs('#acc-sup-form').addEventListener('submit', e => {
          e.preventDefault();
          PB.store.addSupportTicket({ orderId: PB.qs('#sup-ord').value, type: PB.qs('#sup-type').value, message: PB.qs('#sup-msg').value });
          PB.toast('Support ticket created (demo).');
          render();
        });
      }
    }

    function orderCardHtml(o) {
      if (!o) return '<span class="muted text-sm">No orders yet.</span>';
      const steps = ['Order Placed', 'Packed', 'Shipped', 'Delivered'];
      return `
        <div class="card">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div><strong style="font-family:var(--font-display)">${PB.esc(o.id)}</strong><span class="text-xs muted" style="margin-left:0.5rem">${PB.esc(o.date)}</span></div>
            <span class="badge ${o.step >= 4 ? 'badge-success' : 'badge-blue'}">${PB.esc(o.status)}</span>
          </div>
          <div class="text-sm muted mt-2">${o.items.length} item(s) · ${PB.esc(o.paymentMethod)} · <strong style="color:var(--color-black)">${PB.formatPrice(o.total)}</strong></div>
          <div class="track-steps">${steps.map((s, i) => `<div class="track-step ${i + 1 <= (o.step || 1) ? 'is-done' : ''}">${s}</div>`).join('')}</div>
          <div class="flex flex-wrap gap-2 mt-4">
            <a href="order-confirmation.html?order=${encodeURIComponent(o.id)}" class="btn btn-outline btn-sm">View Invoice</a>
            ${o.step < 4 ? `<button type="button" class="btn btn-danger-outline btn-sm" data-cancel-order="${o.id}">Request Cancel</button>` : ''}
          </div>
        </div>`;
    }

    PB.qsa('[data-acc-tab]').forEach(btn => btn.addEventListener('click', () => { tab = btn.dataset.accTab; render(); }));
    render();
  }

  /* ==================== 9. WISHLIST ==================== */
  function initWishlist() {
    const host = PB.qs('#wishlist-grid');
    const recHost = PB.qs('#wishlist-recs');
    function render() {
      const ids = PB.store.getState().wishlist;
      const items = ids.map(id => PB.store.getProductById(id)).filter(Boolean);
      if (!items.length) {
        host.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-state-icon">${PB.icon('heart')}</div><strong>Your wishlist is empty</strong><p class="text-sm muted">Tap the heart icon on any product to save it here.</p><a href="shop.html" class="btn btn-primary btn-sm">Discover Products</a></div>`;
        return;
      }
      host.innerHTML = items.map(p => `
        <article class="product-card reveal">
          <button type="button" class="product-wish-btn is-active" data-wl-rem="${p.id}" aria-label="Remove">${PB.icon('close')}</button>
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-media"><img src="${PB.asset(p.image)}" alt="${PB.esc(p.name)}"></a>
          <div class="product-body">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title">${PB.esc(p.name)}</a>
            <div class="product-price-wrap mt-2"><span class="product-price">${PB.formatPrice(p.price)}</span><span class="product-stock ${p.inStock ? 'in' : ''}">${p.inStock ? 'In stock' : 'Out of stock'}</span></div>
            <button type="button" class="btn btn-primary btn-sm btn-block mt-4" data-wl-move="${p.id}" ${p.inStock ? '' : 'disabled'}>Move to Bag</button>
          </div>
        </article>`).join('');
      PB.qsa('[data-wl-move]').forEach(b => b.addEventListener('click', () => { PB.store.moveWishlistToCart(b.dataset.wlMove); render(); }));
      PB.qsa('[data-wl-rem]').forEach(b => b.addEventListener('click', () => { PB.store.toggleWishlist(b.dataset.wlRem); render(); }));
      PB.observeReveals();
    }
    if (recHost) recHost.innerHTML = PB.store.getAllProducts().filter(p => p.featured).slice(0, 4).map(PB.productCardHtml).join('');
    if (typeof PB.initReelStrip === 'function') {
      const picks = ['prod-fashion-09', 'prod-elec-02', 'prod-beauty-05', 'prod-home-04', 'prod-groc-03', 'prod-sport-02'];
      const items = picks.map(id => PB.store.getProductById(id)).filter(Boolean).map(p => ({
        title: p.name.split(' ').slice(0, 2).join(' '),
        badge: PB.formatPrice(p.price),
        image: p.image,
        alt: p.name,
        href: `product.html?id=${encodeURIComponent(p.id)}`
      }));
      PB.initReelStrip('wishlist-inspire-reel', items, { ariaLabel: 'Trending picks across PrimeBazaar', durationSec: 34 });
    }
    render();
  }

  /* ==================== 10. OFFERS & DEALS ==================== */
  function initOffers() {
    const dealHost = PB.qs('#offers-deals-grid');
    if (dealHost) {
      const deals = PB.store.getAllProducts().filter(p => PB.discountPercent(p.price, p.mrp) >= 22).slice(0, 8);
      dealHost.innerHTML = deals.map(PB.productCardHtml).join('');
    }
    const cHost = PB.qs('#offers-coupons-grid');
    if (cHost) {
      const allCoupons = PB.DATA.coupons.concat(PB.store.getState().adminAddedOffers || []);
      cHost.innerHTML = allCoupons.map(c => `
        <div class="coupon-card">
          <div>
            <div class="coupon-code">${PB.esc(c.code)}</div>
            <div class="text-sm muted mt-2" style="margin-top:0.2rem">${PB.esc(c.desc)}</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-copy-code="${PB.esc(c.code)}">${PB.icon('copy')} Copy</button>
        </div>`).join('');
      PB.qsa('[data-copy-code]').forEach(b => b.addEventListener('click', () => {
        navigator.clipboard?.writeText(b.dataset.copyCode).catch(() => {});
        PB.toast(`Copied coupon ${b.dataset.copyCode}!`);
      }));
    }
    // Live Flash Deal Countdown (8 hours rolling window)
    const end = Date.now() + 8 * 3600 * 1000 + 24 * 60 * 1000;
    function tick() {
      const diff = Math.max(0, end - Date.now());
      const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
      const hEl = PB.qs('#cd-h'), mEl = PB.qs('#cd-m'), sEl = PB.qs('#cd-s');
      if (hEl) hEl.textContent = h;
      if (mEl) mEl.textContent = m;
      if (sEl) sEl.textContent = s;
    }
    tick();
    setInterval(tick, 1000);

    if (typeof PB.initBlobShowcase === 'function') {
      PB.initBlobShowcase('offers-hero-slider', [
        {
          eyebrow: 'Flash Deal · Save 25%',
          title: 'AUDIO EDIT',
          desc: 'Aero Studio Wireless ANC Headphones with 40-hour battery life and calm slate-blue finish.',
          price: '₹8,999',
          mrp: '₹11,999',
          offLabel: '−25%',
          image: 'assets/images/hero-headphones-cut.png',
          thumb: 'assets/images/prod-elec-headphones.jpg',
          alt: 'Aero Studio Wireless ANC Headphones',
          isCutout: true,
          bgColor: '#7F9FB2',
          blobColor: '#3B5666',
          primaryLabel: 'Shop Deal · ₹8,999',
          primaryHref: 'product.html?id=prod-elec-01',
          secondaryLabel: 'Copy PRIME10',
          secondaryCopy: 'PRIME10'
        },
        {
          eyebrow: 'Outerwear Edit · Save 22%',
          title: 'COASTAL COAT',
          desc: 'Water-resistant Coastal Striped-Lining Rain Trench — eligible for AI Fitting Room UI prototype.',
          price: '₹3,999',
          mrp: '₹5,099',
          offLabel: '−22%',
          image: 'assets/images/cutouts/prod-fsh-28.png',
          thumb: 'assets/images/cutouts/prod-fsh-28.png',
          alt: 'Coastal Striped-Lining Rain Trench',
          isCutout: true,
          bgColor: '#67849A',
          blobColor: '#233647',
          primaryLabel: 'Shop Deal · ₹3,999',
          primaryHref: 'product.html?id=prod-fsh-28',
          secondaryLabel: 'Try On (Demo)',
          secondaryHref: 'fitting-room.html?id=prod-fsh-28'
        },
        {
          eyebrow: 'Bundle Offer · Save 24%',
          title: 'SKIN TRIO',
          desc: 'Barrier Repair Daily Skincare Trio — gentle cleanser, hyaluronic serum and daily cream together.',
          price: '₹1,899',
          mrp: '₹2,499',
          offLabel: '−24%',
          image: 'assets/images/prod-beauty-cleanser-chk.jpg',
          thumb: 'assets/images/prod-beauty-cleanser-chk.jpg',
          alt: 'Barrier Repair Daily Skincare Trio',
          isCutout: false,
          bgColor: '#9FBAC9',
          blobColor: '#4E6D7F',
          primaryLabel: 'Shop Trio · ₹1,899',
          primaryHref: 'product.html?id=prod-beauty-01',
          secondaryLabel: 'Copy WELCOME200',
          secondaryCopy: 'WELCOME200'
        },
        {
          eyebrow: 'Pantry Pick · Save 19%',
          title: 'ROAST EDIT',
          desc: 'Single-Origin Highland Whole Bean Coffee — small weekly roasts with cocoa notes and crisp crema.',
          price: '₹649',
          mrp: '₹799',
          offLabel: '−19%',
          image: 'assets/images/prod-groc-coffee.jpg',
          thumb: 'assets/images/prod-groc-coffee.jpg',
          alt: 'Single-Origin Highland Whole Bean Coffee',
          isCutout: false,
          bgColor: '#A68B78',
          blobColor: '#4A3528',
          primaryLabel: 'Shop Coffee · ₹649',
          primaryHref: 'product.html?id=prod-groc-01',
          secondaryLabel: 'Copy PRIME10',
          secondaryCopy: 'PRIME10'
        }
      ]);
    }

    if (typeof PB.initConveyorCarousel === 'function') {
      const topDeals = PB.store.getAllProducts().filter(p => PB.discountPercent(p.price, p.mrp) >= 22).slice(0, 5);
      PB.initConveyorCarousel('offers-conveyor', topDeals.map(p => ({
        title: p.name,
        desc: `${PB.discountPercent(p.price, p.mrp)}% off — now ${PB.formatPrice(p.price)} (MRP ${PB.formatPrice(p.mrp)}).`,
        image: p.image,
        href: `product.html?id=${encodeURIComponent(p.id)}`,
        ctaLabel: 'Claim Deal'
      })), {
        eyebrow: 'Limited Markdowns',
        title: 'Top deals of the week',
        sub: 'Click any item on the right queue to inspect the markdown before adding it to your bag.',
        queueLabel: 'Top 5 active offers'
      });
    }

    if (typeof PB.initWaveNewsletter === 'function') {
      PB.initWaveNewsletter('offers-wave-newsletter', {
        badge: 'Promo Alerts',
        title: 'Never miss a seasonal drop or coupon',
        sub: 'Join our calm monthly digest for PRIME10 updates, curated bundles and new arrivals.',
        btnLabel: 'Subscribe'
      });
    }

    // Section 4: Focus Tech Edit — 3D tilt, spotlight cursor & interactive gadget switcher
    const techCard = PB.qs('#offers-tech-edit');
    if (techCard) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const editions = [
        {
          id: 'prod-elec-01',
          off: '−25% OFF',
          desc: 'Aero Studio Wireless ANC Headphones — studio clarity, plush cushions and up to 40h battery.',
          price: '₹8,999',
          mrp: '₹11,999',
          spec: '40h Battery · Hybrid ANC',
          img: 'assets/images/hero-headphones-cut.png',
          alt: 'Aero Studio Wireless ANC Headphones',
          isCutout: true
        },
        {
          id: 'prod-elec-02',
          off: '−24% OFF',
          desc: 'Pulse Minimal Aluminum Smartwatch — crisp AMOLED dial, sleep insights and 7-day charge.',
          price: '₹6,499',
          mrp: '₹8,499',
          spec: 'AMOLED Dial · 7-Day Power',
          img: 'assets/images/hero-smartwatch-cut.png',
          alt: 'Pulse Minimal Aluminum Smartwatch',
          isCutout: true
        },
        {
          id: 'prod-elec-03',
          off: '−29% OFF',
          desc: 'Nimbus Pro True Wireless Earbuds — pocket active noise cancellation with wireless charging case.',
          price: '₹4,999',
          mrp: '₹6,999',
          spec: 'Pocket ANC · Qi Charging',
          img: 'assets/images/extra-airpods.jpg',
          alt: 'Nimbus Pro True Wireless Earbuds',
          isCutout: false
        }
      ];

      let cur = 0;
      let timer = null;
      let paused = false;

      const tabs = PB.qsa('[data-ob-idx]', techCard);
      const offEl = PB.qs('#ob-tech-off');
      const descEl = PB.qs('#ob-tech-desc');
      const priceEl = PB.qs('#ob-tech-price');
      const mrpEl = PB.qs('#ob-tech-mrp');
      const specEl = PB.qs('#ob-tech-spec');
      const visualEl = PB.qs('#ob-tech-visual');
      const imgEl = PB.qs('#ob-tech-img');
      const prodLink = PB.qs('#ob-tech-prod-link');
      const priceWrap = priceEl ? priceEl.closest('.ob-price-block') : null;

      const applyEdition = (i) => {
        const ed = editions[i];
        const href = `product.html?id=${encodeURIComponent(ed.id)}`;
        if (offEl) offEl.textContent = ed.off;
        if (descEl) descEl.textContent = ed.desc;
        if (priceEl) priceEl.textContent = ed.price;
        if (mrpEl) mrpEl.textContent = ed.mrp;
        if (specEl) specEl.textContent = ed.spec;
        if (visualEl) {
          visualEl.href = href;
          visualEl.setAttribute('aria-label', `View ${ed.alt}`);
          visualEl.classList.toggle('is-cutout', ed.isCutout);
        }
        if (imgEl) {
          imgEl.src = PB.asset(ed.img);
          imgEl.alt = ed.alt;
        }
        if (prodLink) prodLink.href = href;
        tabs.forEach((t, idx) => {
          t.classList.toggle('is-active', idx === i);
          t.setAttribute('aria-selected', String(idx === i));
        });
      };

      const switchTo = (next) => {
        const target = ((next % editions.length) + editions.length) % editions.length;
        if (target === cur) return;
        cur = target;
        if (visualEl) visualEl.classList.add('is-swapping');
        if (descEl) descEl.classList.add('is-swapping');
        if (priceWrap) priceWrap.classList.add('is-swapping');
        setTimeout(() => {
          applyEdition(cur);
          if (visualEl) visualEl.classList.remove('is-swapping');
          if (descEl) descEl.classList.remove('is-swapping');
          if (priceWrap) priceWrap.classList.remove('is-swapping');
        }, reduced ? 30 : 220);
      };

      tabs.forEach(btn => {
        btn.addEventListener('click', () => {
          switchTo(parseInt(btn.dataset.obIdx, 10) || 0);
        });
      });

      // Cursor-tracked radial spotlight + subtle 3D tilt (desktop fine pointer only)
      if (!reduced) {
        techCard.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'touch') return;
          const r = techCard.getBoundingClientRect();
          const px = (e.clientX - r.left) / Math.max(1, r.width);
          const py = (e.clientY - r.top) / Math.max(1, r.height);
          techCard.style.setProperty('--ob-mx', (px * 100).toFixed(1) + '%');
          techCard.style.setProperty('--ob-my', (py * 100).toFixed(1) + '%');
          techCard.style.setProperty('--ob-ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
          techCard.style.setProperty('--ob-rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
        });
        techCard.addEventListener('pointerleave', () => {
          paused = false;
          techCard.style.setProperty('--ob-rx', '0deg');
          techCard.style.setProperty('--ob-ry', '0deg');
        });
        techCard.addEventListener('pointerenter', () => { paused = true; });
        techCard.addEventListener('focusin', () => { paused = true; });
        techCard.addEventListener('focusout', () => { paused = false; });

        timer = setInterval(() => {
          if (!paused) switchTo(cur + 1);
        }, 4600);
      }
    }
  }

  /* ==================== 11. BLOG / GUIDES ==================== */
  function initBlog() {
    const host = PB.qs('#blog-grid');
    const railHost = PB.qs('#blog-rail-showcase');
    if (railHost && PB.DATA.blogs && PB.DATA.blogs.length) {
      const blogs = PB.DATA.blogs;
      const icons = ['hanger', 'headphones', 'sparkles', 'award', 'leaf', 'zap'];
      const barSets = [
        [0.45, 0.72, 0.94, 0.62, 0.85, 0.58],
        [0.64, 0.88, 0.76, 0.96, 0.68, 0.52],
        [0.52, 0.66, 0.84, 0.74, 0.92, 0.6],
        [0.7, 0.56, 0.82, 0.95, 0.64, 0.78],
        [0.48, 0.78, 0.9, 0.6, 0.74, 0.86],
        [0.62, 0.84, 0.68, 0.88, 0.96, 0.54]
      ];
      let gIdx = 0;

      railHost.innerHTML = `
        <div class="gr-widget" role="region" aria-label="Featured guides rail showcase">
          <div class="gr-rail" role="tablist" aria-label="Choose featured guide">
            ${blogs.map((b, i) => `
              <button type="button" class="gr-rail-btn ${i === 0 ? 'is-active' : ''}" role="tab"
                aria-selected="${i === 0}" data-gr-go="${i}" title="${PB.esc(b.category)}" aria-label="${PB.esc(b.title)}">
                ${PB.icon(icons[i % icons.length])}
              </button>
            `).join('')}
          </div>
          <div class="gr-card" id="gr-card">
            <div class="gr-left">
              <div class="gr-pop-cover"><img id="gr-cover" src="" alt=""></div>
              <div class="gr-read-meta">
                <strong id="gr-time"></strong>
                <span id="gr-cat-short"></span>
              </div>
              <div class="gr-bars" id="gr-bars" aria-hidden="true"></div>
            </div>
            <div class="gr-right">
              <div class="gr-roll">
                <span class="badge badge-blue" id="gr-badge"></span>
                <h2 class="gr-title" id="gr-title"></h2>
                <p class="text-sm muted" id="gr-excerpt" style="line-height:1.62;max-width:48ch"></p>
                <div class="gr-meta-row">
                  <span class="gr-author-av" id="gr-av"></span>
                  <strong id="gr-author" style="color:var(--color-black)"></strong>
                  <span>·</span>
                  <span id="gr-date"></span>
                </div>
                <a href="#" class="btn btn-primary btn-sm" id="gr-cta">Read Full Guide →</a>
              </div>
            </div>
          </div>
        </div>
      `;

      const cardEl = PB.qs('#gr-card', railHost);
      const coverEl = PB.qs('#gr-cover', railHost);
      const timeEl = PB.qs('#gr-time', railHost);
      const catShortEl = PB.qs('#gr-cat-short', railHost);
      const barsEl = PB.qs('#gr-bars', railHost);
      const badgeEl = PB.qs('#gr-badge', railHost);
      const titleEl = PB.qs('#gr-title', railHost);
      const excerptEl = PB.qs('#gr-excerpt', railHost);
      const avEl = PB.qs('#gr-av', railHost);
      const authEl = PB.qs('#gr-author', railHost);
      const dateEl = PB.qs('#gr-date', railHost);
      const ctaEl = PB.qs('#gr-cta', railHost);

      function applyGuide(i) {
        const b = blogs[i];
        const bars = barSets[i % barSets.length];
        coverEl.src = PB.asset(b.image);
        coverEl.alt = b.title;
        timeEl.textContent = b.readTime;
        catShortEl.textContent = b.category;
        barsEl.innerHTML = bars.map((v, bi) => `<span class="gr-bar" style="--gr-h:${v};--gr-i:${bi}"></span>`).join('');
        badgeEl.textContent = b.category;
        titleEl.textContent = b.title;
        excerptEl.textContent = b.excerpt;
        avEl.textContent = (b.author || 'PB').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
        authEl.textContent = b.author;
        dateEl.textContent = b.date;
        ctaEl.href = `blog-detail.html?id=${encodeURIComponent(b.id)}`;
        PB.qsa('[data-gr-go]', railHost).forEach((btn, bi) => {
          btn.classList.toggle('is-active', bi === i);
          btn.setAttribute('aria-selected', String(bi === i));
        });
      }

      railHost.addEventListener('click', e => {
        const btn = e.target.closest('[data-gr-go]');
        if (!btn) return;
        const next = +btn.dataset.grGo;
        if (next === gIdx) return;
        gIdx = next;
        cardEl.classList.add('is-swapping');
        setTimeout(() => {
          applyGuide(gIdx);
          cardEl.classList.remove('is-swapping');
        }, PB.prefersReducedMotion() ? 40 : 220);
      });

      applyGuide(0);
    }
    let cat = 'All';
    const cats = ['All'].concat(Array.from(new Set(PB.DATA.blogs.map(b => b.category))));
    const tabHost = PB.qs('#blog-tabs');
    if (tabHost) {
      tabHost.innerHTML = cats.map(c => `<button type="button" class="chip ${c === 'All' ? 'is-active' : ''}" data-blog-cat="${PB.esc(c)}">${PB.esc(c)}</button>`).join('');
      tabHost.addEventListener('click', e => {
        const b = e.target.closest('[data-blog-cat]');
        if (!b) return;
        cat = b.dataset.blogCat;
        PB.qsa('[data-blog-cat]').forEach(x => x.classList.toggle('is-active', x === b));
        render();
      });
    }
    function render() {
      const list = PB.DATA.blogs.filter(b => cat === 'All' || b.category === cat);
      host.innerHTML = list.map(b => `
        <article class="blog-card reveal">
          <a href="blog-detail.html?id=${encodeURIComponent(b.id)}"><img class="blog-card-img" src="${PB.asset(b.image)}" alt="${PB.esc(b.title)}" loading="lazy"></a>
          <div class="blog-card-body">
            <div class="flex items-center justify-between"><span class="badge badge-blue">${PB.esc(b.category)}</span><span class="text-xs muted">${PB.esc(b.readTime)}</span></div>
            <a href="blog-detail.html?id=${encodeURIComponent(b.id)}" style="font-family:var(--font-display);font-size:1.08rem;font-weight:700;line-height:1.3">${PB.esc(b.title)}</a>
            <p class="text-sm muted" style="flex:1">${PB.esc(b.excerpt)}</p>
            <div class="flex justify-between items-center text-xs muted mt-2"><span>By ${PB.esc(b.author)}</span><span>${PB.esc(b.date)}</span></div>
          </div>
        </article>`).join('');
      PB.observeReveals();
    }
    render();
  }

  function initBlogDetail() {
    const id = PB.getParam('id') || PB.DATA.blogs[0].id;
    const b = PB.DATA.blogs.find(x => x.id === id) || PB.DATA.blogs[0];
    document.title = `${b.title} — PrimeBazaar Guides`;
    PB.qs('#bd-content').innerHTML = `
      <span class="badge badge-blue mb-2">${PB.esc(b.category)}</span>
      <h1 class="display-lg mt-2">${PB.esc(b.title)}</h1>
      <div class="flex flex-wrap gap-3 text-sm muted mt-4 mb-6"><span>By <strong>${PB.esc(b.author)}</strong></span><span>·</span><span>${PB.esc(b.date)}</span><span>·</span><span>${PB.esc(b.readTime)}</span></div>
      <img src="${PB.asset(b.image)}" alt="${PB.esc(b.title)}" style="width:100%;max-height:460px;object-fit:cover;border-radius:var(--radius-xl);margin-bottom:2rem">
      <div style="display:flex;flex-direction:column;gap:1.15rem;font-size:1.03rem;line-height:1.8;color:var(--color-black);max-width:72ch">
        ${b.content.map(p => `<p>${PB.esc(p)}</p>`).join('')}
      </div>
    `;
    const more = PB.qs('#bd-more');
    if (more) {
      more.innerHTML = PB.DATA.blogs.filter(x => x.id !== b.id).slice(0, 3).map(x => `
        <a href="blog-detail.html?id=${encodeURIComponent(x.id)}" class="blog-card">
          <img class="blog-card-img" src="${PB.asset(x.image)}" alt="${PB.esc(x.title)}">
          <div class="blog-card-body"><span class="badge badge-blue" style="width:fit-content">${PB.esc(x.category)}</span><strong>${PB.esc(x.title)}</strong></div>
        </a>`).join('');
    }
  }

  /* ==================== 12. CUSTOMER REVIEWS ==================== */
  function initReviews() {
    if (typeof PB.initCurvedShowcase === 'function') {
      PB.initCurvedShowcase('reviews-curved-showcase', {
        title: 'Loved Across',
        lightLine: 'Every Department',
        sub: 'Demo community snapshots showcasing fit guidance, serene finishes, quick dispatch and packaging.',
        cards: [
          { label: '4.9★ Knitwear', image: 'assets/images/model-fitting-alt.jpg', href: 'product.html?id=prod-fashion-01' },
          { label: '4.9★ Audio', image: 'assets/images/prod-elec-headphones.jpg', href: 'product.html?id=prod-elec-01' },
          { label: '4.9★ Skincare', image: 'assets/images/prod-beauty-cleanser-chk.jpg', href: 'product.html?id=prod-beauty-01' },
          { label: '4.9★ Pantry', image: 'assets/images/prod-groc-coffee.jpg', href: 'product.html?id=prod-groc-01' }
        ],
        statValue: '4.8 / 5.0',
        statLabel: 'Based on 3,000+ demo ratings',
        statHref: '#all-reviews-grid',
        exploreLabel: 'Read Stories',
        scrollTarget: '#reviews-carousel-section',
        sealText: 'DEMO VERIFIED • TRUSTED RATINGS • '
      });
    }
    const car = PB.qs('#rev-carousel-track');
    if (typeof PB.initQuoteSpotlight === 'function') {
      PB.initQuoteSpotlight('reviews-quote-spotlight', (PB.store.getState().customReviews || []).concat(PB.DATA.reviews));
    }
    const allHost = PB.qs('#all-reviews-grid');
    const form = PB.qs('#global-review-form');
    const prodSel = PB.qs('#gr-product');
    if (prodSel) {
      prodSel.innerHTML = PB.store.getAllProducts().slice(0, 20).map(p => `<option value="${p.id}">${PB.esc(p.name)}</option>`).join('');
    }
    function renderAll() {
      const merged = (PB.store.getState().customReviews || []).concat(PB.DATA.reviews);
      if (car) { car.innerHTML = merged.map(testimonialCardHtml).join(''); PB.initCarousel('rev-carousel'); }
      if (allHost) allHost.innerHTML = merged.map(testimonialCardHtml).join('');
    }
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      PB.store.addReview({
        productId: prodSel.value,
        author: PB.qs('#gr-name').value.trim(),
        city: PB.qs('#gr-city').value.trim() || 'India',
        rating: Number(PB.qs('#gr-rating').value) || 5,
        title: PB.qs('#gr-title').value.trim(),
        text: PB.qs('#gr-text').value.trim()
      });
      form.reset();
      renderAll();
      PB.toast('Review submitted locally!');
    });
    renderAll();
  }

  /* ==================== 13. SUPPORT / FAQ ==================== */
  function initSupport() {
    const host = PB.qs('#faq-list');
    const search = PB.qs('#faq-search');
    function render(q) {
      const query = (q || '').trim().toLowerCase();
      const filtered = PB.DATA.faqs.filter(f => !query || (f.q + ' ' + f.a + ' ' + f.group).toLowerCase().includes(query));
      if (!filtered.length) {
        host.innerHTML = `<div class="empty-state"><strong>No FAQs match "${PB.esc(q)}"</strong></div>`;
        return;
      }
      host.innerHTML = filtered.map((f, idx) => `
        <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
          <button type="button" class="accordion-trigger" aria-expanded="${idx === 0}">
            <span><span class="badge badge-blue" style="margin-right:0.5rem">${PB.esc(f.group)}</span>${PB.esc(f.q)}</span>
            ${PB.icon('chevronDown')}
          </button>
          <div class="accordion-panel" style="${idx === 0 ? 'max-height:240px' : ''}"><div class="accordion-content">${PB.esc(f.a)}</div></div>
        </div>`).join('');
      PB.bindAccordions(host);
    }
    if (search) search.addEventListener('input', e => render(e.target.value));
    const supForm = PB.qs('#support-ticket-form');
    if (supForm) supForm.addEventListener('submit', e => {
      e.preventDefault();
      PB.store.addSupportTicket({ type: PB.qs('#st-topic').value, orderId: PB.qs('#st-order').value, message: PB.qs('#st-msg').value });
      supForm.reset();
      PB.toast('Support request saved (demo mode).');
    });
    render('');

    if (typeof PB.initRailWidget === 'function') {
      PB.initRailWidget('support-rail-widget', [
        {
          tabLabel: 'Orders',
          icon: 'package',
          metricLabel: 'Resolution SLA',
          metricValue: '< 4 hrs',
          badge: 'Orders & Tracking',
          subMeta: '4-stage live demo tracker',
          title: 'Order status, invoices & edits',
          desc: 'Follow placed, packed, shipped and delivered updates inside My Account and print itemized invoices in one click.',
          bars: [0.55, 0.72, 0.88, 0.64, 0.94, 0.68],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: 'account.html#orders',
          ctaLabel: 'Track Orders'
        },
        {
          tabLabel: 'Shipping',
          icon: 'truck',
          metricLabel: 'Free Shipping',
          metricValue: '₹1,499+',
          badge: 'Express & Standard',
          subMeta: '3–5 business days',
          title: 'Careful double-boxed dispatch',
          desc: 'Standard delivery is free above ₹1,499. Ceramics, electronics and garments ship in recyclable protective packaging.',
          bars: [0.68, 0.82, 0.78, 0.95, 0.86, 0.58],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: 'cart.html',
          ctaLabel: 'View Cart'
        },
        {
          tabLabel: 'Returns',
          icon: 'rotate',
          metricLabel: 'Exchange Window',
          metricValue: '14–30 days',
          badge: 'Hassle-Free Swaps',
          subMeta: 'Fashion 30d · Tech 14d',
          title: 'Simple size swaps & refunds',
          desc: 'Request fashion size exchanges within 30 days or unopened returns across home, beauty and electronics within 14 days.',
          bars: [0.42, 0.6, 0.52, 0.78, 0.64, 0.45],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: 'account.html#support',
          ctaLabel: 'Raise Request'
        },
        {
          tabLabel: 'Payments',
          icon: 'shield',
          metricLabel: 'Prototype Mode',
          metricValue: '100% Safe',
          badge: 'Privacy First',
          subMeta: 'No card numbers saved',
          title: 'Transparent demo checkout',
          desc: 'All UPI, card, net banking and COD options run strictly as frontend UI prototypes — no real charges or passwords are stored.',
          bars: [0.92, 0.85, 0.98, 0.88, 0.9, 0.84],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: '#policies',
          ctaLabel: 'Read Policies'
        }
      ]);
    }
  }

  /* ==================== 14. CONTACT ==================== */
  function initContact() {
    if (typeof PB.initRailWidget === 'function') {
      PB.initRailWidget('contact-rail-widget', [
        {
          tabLabel: 'Email Desk',
          icon: 'mail',
          metricLabel: 'Avg. Reply',
          metricValue: '2.4 hrs',
          badge: 'Primary Channel',
          subMeta: 'Mon–Sat · 9 AM – 7 PM IST',
          title: 'support@primebazaar.example',
          desc: 'Best for detailed order questions, warranty claims, invoice copies and partnership enquiries.',
          bars: [0.7, 0.88, 0.96, 0.82, 0.76, 0.54],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: '#contact-form',
          ctaLabel: 'Send Enquiry'
        },
        {
          tabLabel: 'Phone & WhatsApp',
          icon: 'phone',
          metricLabel: 'Peak Queue',
          metricValue: '< 3 min',
          badge: 'Direct Support',
          subMeta: 'WhatsApp placeholder ready',
          title: '+91 44 4000 1200',
          desc: 'Speak directly with our desk for urgent dispatch updates or sizing help before placing an order.',
          bars: [0.58, 0.74, 0.84, 0.92, 0.79, 0.62],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: 'support.html',
          ctaLabel: 'Help Center'
        },
        {
          tabLabel: 'Studio Hub',
          icon: 'mapPin',
          metricLabel: 'Walk-in Hours',
          metricValue: '10 AM – 6 PM',
          badge: 'Chennai HQ',
          subMeta: 'Gopalapuram · 600086',
          title: '18 Cathedral Road, Chennai',
          desc: 'Our demo studio and concept showroom coordinate pickup support, quality inspections and catalogue shoots.',
          bars: [0.46, 0.58, 0.66, 0.72, 0.9, 0.95],
          barLabels: ['M', 'T', 'W', 'T', 'F', 'S'],
          href: 'about.html',
          ctaLabel: 'About PrimeBazaar'
        }
      ]);
    }
    const form = PB.qs('#contact-form');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = PB.qs('#ct-name').value.trim();
      const email = PB.qs('#ct-email').value.trim();
      const msg = PB.qs('#ct-msg').value.trim();
      let ok = true;
      if (name.length < 2) { PB.qs('#ct-name').classList.add('is-error'); ok = false; } else PB.qs('#ct-name').classList.remove('is-error');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { PB.qs('#ct-email').classList.add('is-error'); ok = false; } else PB.qs('#ct-email').classList.remove('is-error');
      if (msg.length < 10) { PB.qs('#ct-msg').classList.add('is-error'); ok = false; } else PB.qs('#ct-msg').classList.remove('is-error');
      if (!ok) { PB.toast('Please complete name, valid email and a message (10+ chars).', 'error'); return; }
      PB.store.addEnquiry({ name, email, subject: PB.qs('#ct-subj').value.trim() || 'General Enquiry', message: msg });
      form.reset();
      PB.toast('Enquiry sent! Saved locally for this demo.');
      PB.qs('#ct-status').innerHTML = `<div class="notice-banner success mt-4">${PB.icon('check')}<span>Thank you, <strong>${PB.esc(name)}</strong>! Our support desk received your demo enquiry.</span></div>`;
    });
  }

  /* ==================== ADMIN DASHBOARD (DEMO ROLE-RESTRICTED) ==================== */
  function initAdmin() {
    const root = PB.qs('#admin-root');
    let tab = 'overview';

    function render() {
      const st = PB.store.getState();
      if (!st.adminLoggedIn) {
        root.innerHTML = `
          <div class="card" style="max-width:460px;margin:2rem auto">
            <span class="badge badge-blue">Role-Restricted Console (Demo UI)</span>
            <h1 class="display-md mt-2">Admin Sign In</h1>
            <p class="text-sm muted mt-2">Demo credentials: <strong>admin@primebazaar.demo</strong> / <strong>PrimeDemo2026</strong></p>
            <form id="adm-login" class="flex-col gap-3 mt-4" style="display:flex;flex-direction:column;gap:0.85rem">
              <div class="field"><label>Admin Email</label><input id="adm-email" class="input" value="admin@primebazaar.demo"></div>
              <div class="field"><label>Passcode</label><input id="adm-pass" type="password" class="input" value="PrimeDemo2026"></div>
              <button type="submit" class="btn btn-primary">${PB.icon('lock')} Enter Admin Console</button>
            </form>
          </div>`;
        PB.qs('#adm-login').addEventListener('submit', e => {
          e.preventDefault();
          if (PB.qs('#adm-pass').value === 'PrimeDemo2026') { PB.store.setAdminLoggedIn(true); render(); }
          else PB.toast('Invalid demo passcode.', 'error');
        });
        return;
      }

      const products = PB.store.getAllProducts();
      const revenue = st.orders.reduce((s, o) => s + o.total, 0);

      root.innerHTML = `
        <div class="dashboard-layout">
          <nav class="dash-nav">
            ${[['overview', 'dashboard', 'Overview'], ['products', 'package', 'Products'], ['orders', 'truck', 'Orders'], ['offers', 'tag', 'Offers'], ['customers', 'user', 'Customers']].map(([k, ic, label]) => `
              <button type="button" class="dash-nav-btn ${tab === k ? 'is-active' : ''}" data-adm-tab="${k}">${PB.icon(ic)} ${label}</button>`).join('')}
            <button type="button" class="dash-nav-btn" id="adm-logout">${PB.icon('logout')} Lock Console</button>
          </nav>
          <div id="adm-panel"></div>
        </div>`;

      const panel = PB.qs('#adm-panel');
      if (tab === 'overview') {
        panel.innerHTML = `
          <div class="notice-banner mb-4">${PB.icon('info')}<span><strong>Demo Admin Mode:</strong> Changes persist locally in your browser via <code>localStorage</code> and update the live storefront immediately.</span></div>
          <div class="kpi-grid mb-6">
            <div class="kpi-card"><span class="text-xs muted">Gross Order Value</span><strong>${PB.formatPrice(revenue)}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Active Products</span><strong>${products.length}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Total Orders</span><strong>${st.orders.length}</strong></div>
            <div class="kpi-card"><span class="text-xs muted">Enquiries</span><strong>${st.enquiries.length + st.supportTickets.length}</strong></div>
          </div>
          <div class="card"><h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:0.65rem">Recent Storefront Orders</h3>
            <div class="data-table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Date</th><th>Payment</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>${st.orders.map(o => `<tr><td><strong>${o.id}</strong></td><td>${o.date}</td><td>${PB.esc(o.paymentMethod)}</td><td class="price-data">${PB.formatPrice(o.total)}</td><td><span class="badge badge-blue">${PB.esc(o.status)}</span></td></tr>`).join('')}</tbody>
            </table></div>
          </div>`;
      } else if (tab === 'products') {
        panel.innerHTML = `
          <h2 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;margin-bottom:1rem">Product Management (${products.length})</h2>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Product</th><th>Category</th><th>Fitting Room</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
            <tbody>${products.map(p => `<tr>
              <td><strong>${PB.esc(p.name)}</strong><div class="text-xs muted">${p.sku}</div></td>
              <td>${PB.esc(p.category)}</td>
              <td>${p.isOutfit ? '<span class="badge badge-blue">Enabled</span>' : '<span class="badge badge-grey">Off</span>'}</td>
              <td class="price-data">${PB.formatPrice(p.price)}</td>
              <td><span class="badge ${p.inStock ? 'badge-success' : 'badge-danger'}">${p.inStock ? 'In Stock' : 'Out'}</span></td>
              <td><button type="button" class="btn btn-outline btn-sm" data-adm-stock="${p.id}">Toggle Stock</button></td>
            </tr>`).join('')}</tbody>
          </table></div>`;
        PB.qsa('[data-adm-stock]').forEach(b => b.addEventListener('click', () => {
          const p = PB.store.getProductById(b.dataset.admStock);
          PB.store.adminSaveProductOverride(p.id, { inStock: !p.inStock });
          PB.toast(`Stock updated for ${p.name}.`);
          render();
        }));
      } else if (tab === 'orders') {
        panel.innerHTML = `
          <h2 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;margin-bottom:1rem">Orders &amp; Dispatch</h2>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>${st.orders.map(o => `<tr>
              <td><strong>${o.id}</strong><div class="text-xs muted">${o.date}</div></td>
              <td>${PB.esc(o.customerName || st.user.name)}</td>
              <td class="price-data">${PB.formatPrice(o.total)}</td>
              <td><span class="badge badge-blue">${PB.esc(o.status)}</span></td>
              <td><select class="select" style="min-height:34px;font-size:0.78rem" data-adm-status="${o.id}">
                <option value="1|Placed (Demo)" ${o.step === 1 ? 'selected' : ''}>Placed</option>
                <option value="2|Packed" ${o.step === 2 ? 'selected' : ''}>Packed</option>
                <option value="3|Shipped" ${o.step === 3 ? 'selected' : ''}>Shipped</option>
                <option value="4|Delivered" ${o.step === 4 ? 'selected' : ''}>Delivered</option>
              </select></td>
            </tr>`).join('')}</tbody>
          </table></div>`;
        PB.qsa('[data-adm-status]').forEach(sel => sel.addEventListener('change', () => {
          const [step, status] = sel.value.split('|');
          PB.store.updateOrderStatus(sel.dataset.admStatus, status, +step);
          PB.toast(`Order updated to ${status}.`);
          render();
        }));
      } else if (tab === 'offers') {
        const all = PB.DATA.coupons.concat(st.adminAddedOffers || []);
        panel.innerHTML = `
          <div class="card mb-6" style="max-width:560px">
            <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:0.8rem">Create Live Coupon (Demo)</h3>
            <form id="adm-offer-form" class="form-grid">
              <div class="field"><label>Code</label><input id="ao-code" class="input" placeholder="FEST25" required></div>
              <div class="field"><label>Flat Discount (₹)</label><input id="ao-val" type="number" class="input" value="250" required></div>
              <div class="field span-2"><label>Minimum Order (₹)</label><input id="ao-min" type="number" class="input" value="1500" required></div>
              <div class="span-2"><button type="submit" class="btn btn-primary btn-sm">Add Offer</button></div>
            </form>
          </div>
          <div class="grid gap-3">${all.map(c => `<div class="coupon-card mb-2" style="margin-bottom:0.65rem"><div><strong class="coupon-code">${PB.esc(c.code)}</strong><div class="text-xs muted">${PB.esc(c.desc)}</div></div><span class="badge badge-success">Active</span></div>`).join('')}</div>`;
        PB.qs('#adm-offer-form').addEventListener('submit', e => {
          e.preventDefault();
          const code = PB.qs('#ao-code').value.trim().toUpperCase();
          const value = Number(PB.qs('#ao-val').value) || 200;
          const minOrder = Number(PB.qs('#ao-min').value) || 1000;
          PB.store.adminAddOffer({ code, type: 'flat', value, minOrder, desc: `Flat ₹${value} off orders above ₹${minOrder}.` });
          PB.toast(`Coupon ${code} published!`);
          render();
        });
      } else if (tab === 'customers') {
        panel.innerHTML = `
          <h2 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;margin-bottom:1rem">Customer Directory &amp; Messages</h2>
          <div class="data-table-wrap mb-4"><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Tier</th></tr></thead>
            <tbody><tr><td><strong>${PB.esc(st.user.name)}</strong></td><td>${PB.esc(st.user.email)}</td><td>${st.orders.length}</td><td><span class="badge badge-blue">Demo Member</span></td></tr>
            <tr><td><strong>Priya Sundaram</strong></td><td>priya.s@example.com</td><td>4</td><td><span class="badge badge-grey">Standard</span></td></tr>
            <tr><td><strong>Vikram Deshmukh</strong></td><td>vikram.d@example.com</td><td>3</td><td><span class="badge badge-grey">Standard</span></td></tr></tbody></table></div>
          ${st.enquiries.length ? `<div class="card"><h3 class="text-sm" style="font-weight:700;margin-bottom:0.5rem">Contact Enquiries (${st.enquiries.length})</h3>${st.enquiries.map(en => `<div class="text-sm muted mb-2"><strong>${PB.esc(en.name)}:</strong> ${PB.esc(en.message)}</div>`).join('')}</div>` : ''}
        `;
      }

      PB.qsa('[data-adm-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.admTab; render(); }));
      PB.qs('#adm-logout').addEventListener('click', () => { PB.store.setAdminLoggedIn(false); render(); });
    }

    render();
  }

  /* ==================== AUTHENTICATION PAGES (FRONTEND PROTOTYPE) ==================== */
  function setFieldState(id, ok, msg) {
    const inp = PB.qs('#' + id);
    const err = PB.qs('#' + id + '-err');
    if (inp) {
      inp.classList.toggle('is-error', !ok);
      inp.classList.toggle('is-valid', ok);
    }
    if (err) err.textContent = ok ? '' : msg;
    return ok;
  }

  function showAuthFeedback(el, kind, html) {
    if (!el) return;
    el.className = `notice-banner auth-feedback is-visible ${kind || ''}`;
    const iconName = kind === 'success' ? 'check' : kind === 'danger' ? 'info' : 'shield';
    el.innerHTML = `${PB.icon(iconName)}<span>${html}</span>`;
  }

  function bindPasswordToggles(root) {
    PB.qsa('[data-toggle-pw]', root || document).forEach(btn => {
      const target = PB.qs('#' + btn.dataset.togglePw);
      if (!target) return;
      btn.innerHTML = PB.icon('eye');
      btn.addEventListener('click', () => {
        const showing = target.type === 'text';
        target.type = showing ? 'password' : 'text';
        btn.innerHTML = PB.icon(showing ? 'eye' : 'eyeOff');
        btn.setAttribute('aria-pressed', String(!showing));
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      });
    });
  }

  function bindGoogleButtons(root, feedbackEl) {
    PB.qsa('[data-google-auth]', root || document).forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.googleAuth === 'signup' ? 'Google Sign-Up' : 'Google Login';
        showAuthFeedback(
          feedbackEl,
          'warning',
          `<strong>${mode} UI only:</strong> Configure a live Google OAuth 2.0 client ID and backend callback to enable Google authentication.`
        );
        PB.toast(`${mode} requires OAuth integration.`);
      });
    });
  }

  function scorePassword(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return Math.min(4, score);
  }

  function initLogin() {
    const form = PB.qs('#login-form');
    const feedback = PB.qs('#login-feedback');
    const roleBtns = PB.qsa('[data-auth-role]');
    const adminHint = PB.qs('#login-admin-hint');
    const googleWrap = PB.qs('#login-google-wrap');
    const forgotLink = PB.qs('#login-forgot-link');
    const heading = PB.qs('#login-heading');
    const submitBtn = PB.qs('#login-submit-btn');
    const demoNote = PB.qs('#login-demo-note');
    const switchLink = PB.qs('#login-switch-link');
    const emailInp = PB.qs('#login-email');
    const orbit = PB.qs('#login-visual-orbit');
    const shell = PB.qs('.auth-shell');
    let loginRole = PB.getParam('role') === 'admin' ? 'admin' : 'user';
    let redirectTimer = null;

    bindPasswordToggles(document);
    bindGoogleButtons(document, feedback);

    function pulseOrbitChips() {
      if (!orbit || (typeof PB.prefersReducedMotion === 'function' && PB.prefersReducedMotion())) return;
      orbit.classList.add('is-retracting');
      setTimeout(() => {
        orbit.classList.remove('is-retracting');
      }, 220);
    }

    if (switchLink && shell) {
      switchLink.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        e.stopPropagation();
        const dest = switchLink.getAttribute('href');
        if (typeof PB.prefersReducedMotion === 'function' && PB.prefersReducedMotion()) {
          window.location.href = dest;
          return;
        }
        shell.classList.add('is-switching');
        setTimeout(() => { window.location.href = dest; }, 230);
      });
    }

    function resetLoginBtn() {
      if (redirectTimer) { clearTimeout(redirectTimer); redirectTimer = null; }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = loginRole === 'admin' ? 'Login as Admin' : 'Login';
      }
    }

    function applyLoginRole(role, animate) {
      loginRole = role === 'admin' ? 'admin' : 'user';
      const isAdmin = loginRole === 'admin';
      roleBtns.forEach(b => {
        const active = b.dataset.authRole === loginRole;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (adminHint) adminHint.hidden = !isAdmin;
      if (googleWrap) googleWrap.hidden = isAdmin;
      if (forgotLink) forgotLink.hidden = isAdmin;
      resetLoginBtn();
      if (heading) {
        const nextHeading = isAdmin
          ? 'Admin Portal <span class="heading-light">sign in to manage store.</span>'
          : 'Welcome back <span class="heading-light">sign in to continue.</span>';
        if (animate && typeof PB.maskSwapText === 'function') {
          PB.maskSwapText(heading, nextHeading, { isHtml: true, tone: 'dark', block: true, duration: 440 });
          pulseOrbitChips();
        } else {
          heading.innerHTML = nextHeading;
        }
      }
      if (demoNote) {
        demoNote.textContent = isAdmin
          ? 'Demo note: Enter any valid email and password (6+ chars) to open the Admin Console (no server verification).'
          : 'Demo note: No password is verified on a server or stored locally. Enter any valid email and password (6+ chars) to open your customer dashboard.';
      }
      if (switchLink) switchLink.href = isAdmin ? 'signup.html?role=admin' : 'signup.html';
      if (feedback) feedback.classList.remove('is-visible');
      if (emailInp && isAdmin && !emailInp.value.trim()) emailInp.placeholder = 'admin@primebazaar.demo';
      else if (emailInp) emailInp.placeholder = 'you@example.com';
    }

    roleBtns.forEach(b => b.addEventListener('click', () => applyLoginRole(b.dataset.authRole, true)));

    // Restore button state when navigating back via browser bfcache
    window.addEventListener('pageshow', e => {
      if (shell) shell.classList.remove('is-switching');
      if (e.persisted || (submitBtn && submitBtn.disabled)) {
        resetLoginBtn();
        if (feedback) feedback.classList.remove('is-visible');
      }
    });

    // Pre-fill remembered email when returning in User mode
    const st = PB.store.getState();
    if (emailInp && loginRole === 'user' && st.user && st.user.rememberMe && st.user.email && !st.user.email.endsWith('.example')) {
      emailInp.value = st.user.email;
    }
    applyLoginRole(loginRole);

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (redirectTimer) { clearTimeout(redirectTimer); redirectTimer = null; }
      const email = PB.qs('#login-email').value.trim();
      const pw = PB.qs('#login-password').value;
      const remember = PB.qs('#login-remember').checked;

      const okEmail = setFieldState('login-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Please enter a valid email address.');
      const okPw = setFieldState('login-password', pw.length >= 6, 'Please enter your password (minimum 6 characters).');

      if (!okEmail || !okPw) {
        resetLoginBtn();
        showAuthFeedback(feedback, 'danger', 'Please correct the highlighted fields and try again.');
        return;
      }

      if (loginRole === 'admin') {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Opening Admin Console...';
        }
        try {
          PB.store.loginDemo(email, '', remember, 'admin');
          PB.store.setAdminLoggedIn(true);
        } catch (err) {
          resetLoginBtn();
          showAuthFeedback(feedback, 'danger', 'Unable to save session in this browser. Please allow local storage and try again.');
          return;
        }
        showAuthFeedback(feedback, 'success', '<strong>Admin login successful (Demo)!</strong> Redirecting to Admin Dashboard...');
        PB.toast('Signed in as Admin (Demo).');
        redirectTimer = setTimeout(() => { window.location.href = 'admin.html'; }, 650);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
      }

      let user;
      try {
        user = PB.store.loginDemo(email, '', remember, 'user');
      } catch (err) {
        resetLoginBtn();
        showAuthFeedback(feedback, 'danger', 'Unable to save session in this browser. Please allow local storage and try again.');
        return;
      }
      showAuthFeedback(
        feedback,
        'success',
        `<strong>Login successful (Demo)!</strong> Welcome back, ${PB.esc(user.name)}. Redirecting to Customer Dashboard...`
      );
      PB.toast(`Welcome back, ${user.name}!`);

      redirectTimer = setTimeout(() => { window.location.href = 'account.html'; }, 650);
    });
  }

  function initSignup() {
    const form = PB.qs('#signup-form');
    const feedback = PB.qs('#signup-feedback');
    const pwInp = PB.qs('#su-password');
    const bars = PB.qsa('#su-pw-bars .pw-strength-bar');
    const pwLabel = PB.qs('#su-pw-label');
    const roleBtns = PB.qsa('[data-su-role]');
    const adminHint = PB.qs('#signup-admin-hint');
    const adminCodeWrap = PB.qs('#su-admin-code-wrap');
    const googleWrap = PB.qs('#signup-google-wrap');
    const heading = PB.qs('#signup-heading');
    const submitBtn = PB.qs('#signup-submit-btn');
    const switchLink = PB.qs('#signup-switch-link');
    const orbit = PB.qs('#signup-visual-orbit');
    const shell = PB.qs('.auth-shell');
    let signupRole = PB.getParam('role') === 'admin' ? 'admin' : 'user';
    let redirectTimer = null;

    bindPasswordToggles(document);
    bindGoogleButtons(document, feedback);

    function pulseOrbitChips() {
      if (!orbit || (typeof PB.prefersReducedMotion === 'function' && PB.prefersReducedMotion())) return;
      orbit.classList.add('is-retracting');
      setTimeout(() => {
        orbit.classList.remove('is-retracting');
      }, 220);
    }

    if (switchLink && shell) {
      switchLink.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        e.stopPropagation();
        const dest = switchLink.getAttribute('href');
        if (typeof PB.prefersReducedMotion === 'function' && PB.prefersReducedMotion()) {
          window.location.href = dest;
          return;
        }
        shell.classList.add('is-switching');
        setTimeout(() => { window.location.href = dest; }, 230);
      });
    }

    function resetSignupBtn() {
      if (redirectTimer) { clearTimeout(redirectTimer); redirectTimer = null; }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = signupRole === 'admin' ? 'Create Admin Account (Demo)' : 'Create Account';
      }
    }

    function applySignupRole(role, animate) {
      signupRole = role === 'admin' ? 'admin' : 'user';
      const isAdmin = signupRole === 'admin';
      roleBtns.forEach(b => {
        const active = b.dataset.suRole === signupRole;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (adminHint) adminHint.hidden = !isAdmin;
      if (adminCodeWrap) adminCodeWrap.hidden = !isAdmin;
      if (googleWrap) googleWrap.hidden = isAdmin;
      resetSignupBtn();
      if (heading) {
        const nextHeading = isAdmin
          ? 'Create Admin Account <span class="heading-light">demo store management access.</span>'
          : 'Create Your Account <span class="heading-light">join PrimeBazaar today.</span>';
        if (animate && typeof PB.maskSwapText === 'function') {
          PB.maskSwapText(heading, nextHeading, { isHtml: true, tone: 'dark', block: true, duration: 440 });
          pulseOrbitChips();
        } else {
          heading.innerHTML = nextHeading;
        }
      }
      if (switchLink) switchLink.href = isAdmin ? 'login.html?role=admin' : 'login.html';
      if (feedback) feedback.classList.remove('is-visible');
    }

    roleBtns.forEach(b => b.addEventListener('click', () => applySignupRole(b.dataset.suRole, true)));
    window.addEventListener('pageshow', e => {
      if (shell) shell.classList.remove('is-switching');
      if (e.persisted || (submitBtn && submitBtn.disabled)) {
        resetSignupBtn();
        if (feedback) feedback.classList.remove('is-visible');
      }
    });
    applySignupRole(signupRole);

    const strengthLabels = [
      'Use 8+ chars with letters & numbers.',
      'Weak — add uppercase, numbers or a symbol.',
      'Fair — add a number or symbol for stronger security.',
      'Good — strong password mix.',
      'Strong — excellent password.'
    ];

    pwInp.addEventListener('input', () => {
      const val = pwInp.value;
      const sc = val ? Math.max(1, scorePassword(val)) : 0;
      bars.forEach((b, i) => {
        b.className = 'pw-strength-bar' + (i < sc ? ` lvl-${sc}` : '');
      });
      pwLabel.textContent = strengthLabels[val ? sc : 0];
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (redirectTimer) { clearTimeout(redirectTimer); redirectTimer = null; }
      const name = PB.qs('#su-name').value.trim();
      const email = PB.qs('#su-email').value.trim();
      const phone = PB.qs('#su-phone').value.trim();
      const pw = PB.qs('#su-password').value;
      const confirmPw = PB.qs('#su-confirm').value;
      const terms = PB.qs('#su-terms').checked;
      const adminCodeEl = PB.qs('#su-admin-code');
      const adminCode = adminCodeEl ? adminCodeEl.value.trim() : '';

      const okName = setFieldState('su-name', name.length >= 2, 'Please enter your full name.');
      const okEmail = setFieldState('su-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Please enter a valid email address.');
      const digits = phone.replace(/\D/g, '');
      const okPhone = setFieldState('su-phone', digits.length >= 10 && digits.length <= 15, 'Enter a valid 10–15 digit mobile number.');
      const okPw = setFieldState('su-password', pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw), 'Use at least 8 characters with letters and numbers.');
      const okConfirm = setFieldState('su-confirm', confirmPw.length > 0 && confirmPw === pw, 'Passwords do not match.');
      const okAdminCode = true;
      const termsErr = PB.qs('#su-terms-err');
      if (termsErr) termsErr.textContent = terms ? '' : 'Please accept the Terms & Conditions to continue.';

      if (!okName || !okEmail || !okPhone || !okPw || !okConfirm || !okAdminCode || !terms) {
        resetSignupBtn();
        showAuthFeedback(feedback, 'danger', 'Please review the highlighted fields before creating your account.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating account...';
      }

      if (signupRole === 'admin') {
        try {
          PB.store.registerDemo({ name, email, phone, role: 'admin', department: adminCode });
          PB.store.setAdminLoggedIn(true);
        } catch (err) {
          resetSignupBtn();
          showAuthFeedback(feedback, 'danger', 'Unable to save session in this browser. Please allow local storage and try again.');
          return;
        }
        showAuthFeedback(
          feedback,
          'success',
          `<strong>Admin account created (Demo)!</strong> Welcome, ${PB.esc(name)}. Redirecting to Admin Dashboard...`
        );
        PB.toast(`Admin access granted (Demo) for ${name}.`);
        redirectTimer = setTimeout(() => { window.location.href = 'admin.html'; }, 650);
        return;
      }

      try {
        PB.store.registerDemo({ name, email, phone, role: 'user' });
      } catch (err) {
        resetSignupBtn();
        showAuthFeedback(feedback, 'danger', 'Unable to save session in this browser. Please allow local storage and try again.');
        return;
      }
      showAuthFeedback(
        feedback,
        'success',
        `<strong>Account created (Demo)!</strong> Welcome to PrimeBazaar, ${PB.esc(name)}. Redirecting to Customer Dashboard...`
      );
      PB.toast(`Welcome to PrimeBazaar, ${name}!`);
      redirectTimer = setTimeout(() => { window.location.href = 'account.html'; }, 650);
    });
  }

  function initForgotPassword() {
    const form = PB.qs('#forgot-form');
    const feedback = PB.qs('#forgot-feedback');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = PB.qs('#fp-email').value.trim();
      const okEmail = setFieldState('fp-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Please enter a valid registered email address.');
      if (!okEmail) {
        showAuthFeedback(feedback, 'danger', 'Enter a valid email address to request a reset link.');
        return;
      }

      PB.store.requestPasswordReset(email);
      showAuthFeedback(
        feedback,
        'success',
        `<strong>Reset request confirmed (Demo):</strong> If <strong>${PB.esc(email)}</strong> exists in a live backend, a password reset link would be emailed shortly. No actual email was sent in this prototype.`
      );
      PB.toast('Password reset confirmation displayed (demo mode).');
      form.reset();
      PB.qs('#fp-email').classList.remove('is-valid');
    });
  }
})();
