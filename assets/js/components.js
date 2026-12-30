/* ==========================================================================
   PrimeBazaar Reusable UI Components
   Header, Footer, Mini-Cart Drawer, Search Overlay, Product/Category Cards,
   Toasts, Accordions, Scroll Reveal, Smooth Page Transitions
   ========================================================================== */
(function (global) {
  'use strict';

  global.PB = global.PB || {};

  /* ---------- Utilities ---------- */
  PB.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  PB.qs = function (sel, root) { return (root || document).querySelector(sel); };
  PB.qsa = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };

  PB.getParam = function (name) {
    return new URLSearchParams(window.location.search).get(name);
  };

  PB.discountPercent = function (price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  };

  PB.starsHtml = function (rating) {
    const r = Math.round(Number(rating) || 0);
    let out = '<span class="stars" aria-label="' + r + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      out += PB.icon('star', i <= r ? 'is-filled' : '');
    }
    return out + '</span>';
  };

  /* ---------- Toast ---------- */
  PB.toast = function (message, type) {
    let wrap = PB.qs('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' toast-error' : '');
    el.innerHTML = `${PB.icon(type === 'error' ? 'info' : 'check')}<span>${PB.esc(message)}</span>`;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-open'));
    setTimeout(() => {
      el.classList.remove('is-open');
      setTimeout(() => el.remove(), 260);
    }, 3000);
  };

  PB.bumpCount = function (kind) {
    const sel = kind === 'cart' ? '[data-cart-count]' : '[data-wish-count]';
    PB.qsa(sel).forEach(el => {
      el.classList.remove('is-bump');
      void el.offsetWidth;
      el.classList.add('is-bump');
    });
  };

  /* ---------- Header Renderer (Image 2 Pill Nav + Soft Blue Accent Topbar) ---------- */
  PB.renderHeader = function () {
    const host = PB.qs('#site-header');
    if (!host) return;
    const active = document.body.dataset.nav || '';
    const u = PB.pageUrl;

    const allProducts = PB.store.getAllProducts();
    const catShort = {
      fashion: 'Fashion & Clothing',
      electronics: 'Electronics & Gadgets',
      beauty: 'Beauty & Personal Care',
      home: 'Home & Furniture',
      grocery: 'Grocery & Essentials',
      sports: 'Sports & Accessories'
    };
    const catHint = {
      fashion: 'Outfits & AI Try-On',
      electronics: 'Audio, watches & desk',
      beauty: 'Clean skin & scents',
      home: 'Seating, lamps & glaze',
      grocery: 'Coffee, tea & pantry',
      sports: 'Active gear & packs'
    };

    const catLinks = (PB.DATA.categories || []).map(c => {
      const count = allProducts.filter(p => p.category === c.id).length;
      const label = catShort[c.id] || c.name;
      const hint = catHint[c.id] || 'Explore collection';
      return `<a class="nav-mega-item" href="${u(c.page)}" role="menuitem">
        <span class="nav-mega-thumb"><img src="${PB.asset(c.image)}" alt="" loading="lazy"></span>
        <span class="nav-mega-info">
          <span class="nav-mega-title">${PB.esc(label)}</span>
          <span class="nav-mega-sub">${PB.esc(hint)}</span>
        </span>
        <span class="nav-mega-count">${count} items</span>
      </a>`;
    }).join('');

    host.className = 'site-header';
    host.innerHTML = `
      <div class="header-topbar">
        Free express shipping on orders over ₹1,499 &nbsp;·&nbsp; Use code <strong>PRIME10</strong> for 10% off &nbsp;·&nbsp;
        <a href="${u('offers.html')}">View Offers</a>
      </div>
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="icon-btn mobile-menu-btn" data-open-menu aria-label="Open menu">
            ${PB.icon('menu')}
          </button>
          <a href="${u('index.html')}" class="brand-logo" aria-label="PrimeBazaar Home">
            <span class="brand-mark">${PB.icon('brand')}</span>
            <span>PrimeBazaar<span class="brand-dot">.</span></span>
          </a>
        </div>

        <nav class="primary-nav" aria-label="Primary Navigation">
          <a href="${u('index.html')}" class="nav-pill ${active === 'home' ? 'is-active' : ''}">Home</a>
          <div class="nav-dropdown-wrap" id="cat-menu-wrap">
            <a href="${u('categories.html')}" class="nav-pill nav-cat-trigger ${active === 'categories' ? 'is-active' : ''}" id="cat-menu-trigger" aria-haspopup="true" aria-expanded="false">
              Categories ${PB.icon('chevronDown')}
            </a>
            <div class="nav-dropdown nav-mega" id="cat-mega-menu" role="menu" aria-label="Product categories">
              <div class="nav-mega-head">
                <span class="nav-mega-kicker">Browse 6 Curated Departments</span>
                <span class="nav-mega-total">${allProducts.length} products</span>
              </div>
              <div class="nav-mega-body">
                <div class="nav-mega-grid">
                  ${catLinks}
                </div>
                <aside class="nav-mega-side" aria-label="Featured experiences">
                  <a href="${u('fitting-room.html?id=prod-fashion-01')}" class="nav-mega-promo">
                    <span class="nav-mega-badge">Fashion Only</span>
                    <div class="nav-mega-promo-img"><img src="${PB.asset('assets/images/extra-fashion-hero.jpg')}" alt="" loading="lazy"></div>
                    <strong>AI Fitting Room</strong>
                    <span>Preview outfits &amp; sizing in our UI prototype.</span>
                    <span class="nav-mega-promo-cta">Launch Studio ${PB.icon('arrowRight')}</span>
                  </a>
                  <a href="${u('offers.html')}" class="nav-mega-offer">
                    <div>
                      <strong>Seasonal Offers</strong>
                      <span>Use code <b>PRIME10</b> &middot; 10% off</span>
                    </div>
                    ${PB.icon('arrowRight')}
                  </a>
                </aside>
              </div>
              <div class="nav-mega-foot">
                <div class="nav-mega-quick">
                  <a href="${u('shop.html')}">Shop All</a>
                  <a href="${u('blog.html')}">Buying Guides</a>
                  <a href="${u('reviews.html')}">Reviews</a>
                </div>
                <a class="nav-mega-all" href="${u('categories.html')}">
                  Explore All 6 Categories ${PB.icon('arrowRight')}
                </a>
              </div>
            </div>
          </div>
          <a href="${u('shop.html')}" class="nav-pill ${active === 'shop' ? 'is-active' : ''}">Shop</a>
          <a href="${u('offers.html')}" class="nav-pill ${active === 'offers' ? 'is-active' : ''}">Offers</a>
          <a href="${u('blog.html')}" class="nav-pill ${active === 'blog' ? 'is-active' : ''}">Guides</a>
          <a href="${u('about.html')}" class="nav-pill ${active === 'about' ? 'is-active' : ''}">About</a>
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-btn" data-open-search aria-label="Search products">
            ${PB.icon('search')}
          </button>
          <a href="${u('wishlist.html')}" class="icon-btn icon-btn-hide-xs" aria-label="Wishlist">
            ${PB.icon('heart')}
            <span class="badge-count is-empty" data-wish-count>0</span>
          </a>
          <div class="account-menu-wrap" id="account-menu-wrap">
            <button type="button" class="icon-btn" id="account-menu-btn" aria-label="Account menu" aria-haspopup="menu" aria-expanded="false">
              ${PB.icon('user')}
              <span class="account-status-dot" id="account-status-dot" style="display:none" aria-hidden="true"></span>
            </button>
            <div class="account-dropdown" id="account-dropdown" role="menu" aria-label="Account options"></div>
          </div>
          <button type="button" class="bag-pill" data-open-cart aria-label="Shopping Bag">
            ${PB.icon('bag')}
            <span class="bag-pill-label">Bag</span>
            <span class="bag-pill-count" data-cart-count>0</span>
          </button>
        </div>
      </div>
    `;

    PB.ensureOverlays();
    PB.syncHeaderCounts();
    PB.bindAccountMenu();
    if (typeof PB.bindCategoriesMenu === 'function') PB.bindCategoriesMenu();

    window.addEventListener('scroll', () => {
      host.classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive: true });
  };

  /* ---------- Footer Renderer (Image 3 Soft-Blue Textured Band) ---------- */
  PB.renderFooter = function () {
    const host = PB.qs('#site-footer');
    if (!host) return;
    const u = PB.pageUrl;
    host.className = 'site-footer';
    host.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${u('index.html')}" class="brand-logo">
              <span class="brand-mark">${PB.icon('brand')}</span>
              <span>PrimeBazaar<span class="brand-dot">.</span></span>
            </a>
            <p>Easy Shopping, Trusted Products and a Seamless Experience across fashion, electronics, beauty, home, pantry and sports essentials.</p>
            <div class="social-row">
              <a href="#" class="social-btn" aria-label="Instagram" data-social-demo>${PB.icon('instagram')}</a>
              <a href="#" class="social-btn" aria-label="X (formerly Twitter)" data-social-demo>${PB.icon('twitter')}</a>
              <a href="#" class="social-btn" aria-label="YouTube" data-social-demo>${PB.icon('youtube')}</a>
              <a href="${u('contact.html')}" class="social-btn" aria-label="WhatsApp & Contact">${PB.icon('whatsapp')}</a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">Categories</h4>
            <div class="footer-links">
              <a href="${u('category-fashion.html')}">Fashion &amp; Clothing</a>
              <a href="${u('category-electronics.html')}">Electronics &amp; Gadgets</a>
              <a href="${u('category-beauty.html')}">Beauty &amp; Personal Care</a>
              <a href="${u('category-home.html')}">Home &amp; Furniture</a>
              <a href="${u('category-grocery.html')}">Grocery &amp; Essentials</a>
              <a href="${u('category-sports.html')}">Sports &amp; Accessories</a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">Quick Links</h4>
            <div class="footer-links">
              <a href="${u('shop.html')}">All Products</a>
              <a href="${u('offers.html')}">Offers &amp; Deals</a>
              <a href="${u('blog.html')}">Shopping Guides</a>
              <a href="${u('reviews.html')}">Customer Reviews</a>
              <a href="${u('wishlist.html')}">Wishlist</a>
              <a href="${u('account.html')}">My Account</a>
              <a href="${u('login.html')}">Login</a>
              <a href="${u('signup.html')}">Create Account</a>
              <a href="${u('forgot-password.html')}">Forgot Password</a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">Support &amp; Info</h4>
            <div class="footer-links">
              <a href="${u('about.html')}">About PrimeBazaar</a>
              <a href="${u('support.html')}">FAQs &amp; Help Center</a>
              <a href="${u('contact.html')}">Contact Us</a>
              <a href="${u('cart.html')}">Shopping Cart</a>
              <a href="${u('admin.html')}">Admin Console</a>
              <a href="${u('support.html')}#policies">Shipping &amp; Privacy</a>
            </div>
          </div>

          <div class="footer-news-col">
            <h4 class="footer-heading">Stay in the Loop</h4>
            <p class="text-sm" style="color:rgba(23,25,28,0.78)">Get seasonal drops, buying guides and member-only offers — no clutter.</p>
            <form class="footer-newsletter" id="footer-newsletter-form" novalidate>
              <label for="newsletter-email" class="sr-only">Email address</label>
              <input id="newsletter-email" type="email" placeholder="you@example.com" required>
              <button type="submit" class="btn btn-primary btn-sm">Join</button>
            </form>
            <p class="text-xs mt-2" id="newsletter-msg" style="color:rgba(23,25,28,0.75);min-height:1em"></p>
          </div>
        </div>

        <div class="footer-bottom">
          <div>© 2026 <strong>PrimeBazaar</strong>. Frontend demo build aligned with SRS v1.0 · Payments &amp; AI try-on are simulated prototypes.</div>
          <div class="payment-pills" aria-label="Supported payment method UIs">
            <span class="pay-chip">UPI</span>
            <span class="pay-chip">VISA</span>
            <span class="pay-chip">MASTERCARD</span>
            <span class="pay-chip">NET BANKING</span>
            <span class="pay-chip">COD</span>
          </div>
        </div>
      </div>
    `;

    const form = PB.qs('#footer-newsletter-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const inp = PB.qs('#newsletter-email');
        const msg = PB.qs('#newsletter-msg');
        const val = inp.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg.textContent = 'Please enter a valid email address.';
          return;
        }
        PB.store.subscribeNewsletter(val);
        inp.value = '';
        msg.textContent = 'Subscribed! Welcome to PrimeBazaar (saved locally for demo).';
        PB.toast('Subscribed to PrimeBazaar updates.');
      });
    }
    PB.qsa('[data-social-demo]', host).forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        PB.toast('Social link placeholder — configure live profile URLs before launch.');
      });
    });
  };

  /* ---------- Overlays: Mobile Menu, Search Overlay, Mini-Cart Drawer ---------- */
  PB.ensureOverlays = function () {
    if (PB.qs('#pb-overlays')) return;
    const u = PB.pageUrl;
    const wrap = document.createElement('div');
    wrap.id = 'pb-overlays';
    wrap.innerHTML = `
      <div class="drawer-backdrop" id="pb-backdrop"></div>

      <!-- Mobile Navigation Drawer -->
      <aside class="drawer drawer-left" id="mobile-nav-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="drawer-head">
          <span class="brand-logo"><span class="brand-mark">${PB.icon('brand')}</span>PrimeBazaar.</span>
          <button type="button" class="icon-btn" data-close-overlays aria-label="Close menu">${PB.icon('close')}</button>
        </div>
        <div class="drawer-body">
          <nav class="mobile-nav-list">
            <a class="mobile-nav-link" href="${u('index.html')}">Home ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('shop.html')}">Shop All Products ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('categories.html')}">All Categories ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('offers.html')}">Offers &amp; Deals ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('blog.html')}">Blog &amp; Guides ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('reviews.html')}">Customer Reviews ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('about.html')}">About Us ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('support.html')}">FAQs &amp; Support ${PB.icon('chevronRight')}</a>
            <a class="mobile-nav-link" href="${u('contact.html')}">Contact Us ${PB.icon('chevronRight')}</a>
            <div class="mobile-nav-divider">Categories</div>
            ${PB.DATA.categories.map(c => `<a class="mobile-nav-link" href="${u(c.page)}">${PB.esc(c.name)} ${PB.icon('chevronRight')}</a>`).join('')}
            <div class="mobile-nav-divider">Your Account</div>
            <a class="mobile-nav-link" href="${u('login.html')}">Login ${PB.icon('arrowRight')}</a>
            <a class="mobile-nav-link" href="${u('signup.html')}">Create Account ${PB.icon('user')}</a>
            <a class="mobile-nav-link" href="${u('account.html')}">My Account ${PB.icon('dashboard')}</a>
            <a class="mobile-nav-link" href="${u('wishlist.html')}">Wishlist ${PB.icon('heart')}</a>
            <a class="mobile-nav-link" href="${u('cart.html')}">Shopping Cart ${PB.icon('bag')}</a>
            <a class="mobile-nav-link" href="${u('admin.html')}">Admin Console ${PB.icon('settings')}</a>
          </nav>
        </div>
      </aside>

      <!-- Mini-Cart Drawer -->
      <aside class="drawer drawer-right" id="mini-cart-drawer" aria-label="Shopping Bag Drawer" aria-hidden="true">
        <div class="drawer-head">
          <span class="drawer-title">Your Bag (<span data-cart-count>0</span>)</span>
          <button type="button" class="icon-btn" data-close-overlays aria-label="Close bag">${PB.icon('close')}</button>
        </div>
        <div class="drawer-body" id="mini-cart-body"></div>
        <div class="drawer-foot" id="mini-cart-foot"></div>
      </aside>

      <!-- Search Overlay -->
      <div class="search-overlay" id="search-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search Products">
        <div class="search-panel">
          <form class="search-input-bar" id="global-search-form">
            ${PB.icon('search')}
            <input type="search" id="global-search-input" placeholder="Search headphones, knit set, skincare, coffee..." autocomplete="off">
            <button type="button" class="icon-btn" data-close-overlays aria-label="Close search">${PB.icon('close')}</button>
          </form>
          <div class="search-results" id="global-search-results"></div>
        </div>
      </div>

      <!-- Mobile Account Bottom Sheet (immune to header sticky/backdrop-filter containing block) -->
      <div class="account-sheet" id="account-sheet" role="dialog" aria-modal="true" aria-label="Account menu" aria-hidden="true"></div>
    `;
    document.body.appendChild(wrap);

    const backdrop = PB.qs('#pb-backdrop');
    const menuDrawer = PB.qs('#mobile-nav-drawer');
    const cartDrawer = PB.qs('#mini-cart-drawer');
    const searchOverlay = PB.qs('#search-overlay');
    const searchInput = PB.qs('#global-search-input');
    const acctSheet = PB.qs('#account-sheet');

    function closeAll() {
      backdrop.classList.remove('is-open');
      menuDrawer.classList.remove('is-open');
      cartDrawer.classList.remove('is-open');
      searchOverlay.classList.remove('is-open');
      if (acctSheet) {
        acctSheet.classList.remove('is-open');
        acctSheet.setAttribute('aria-hidden', 'true');
      }
      menuDrawer.setAttribute('aria-hidden', 'true');
      cartDrawer.setAttribute('aria-hidden', 'true');
      searchOverlay.setAttribute('aria-hidden', 'true');
      const acct = PB.qs('#account-menu-wrap');
      if (acct) acct.classList.remove('is-open');
      const acctBtn = PB.qs('#account-menu-btn');
      if (acctBtn) acctBtn.setAttribute('aria-expanded', 'false');
      if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
    }

    PB.openMiniCart = function () {
      closeAll();
      PB.renderMiniCart();
      backdrop.classList.add('is-open');
      cartDrawer.classList.add('is-open');
      cartDrawer.setAttribute('aria-hidden', 'false');
      if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
    };

    PB.openSearch = function () {
      closeAll();
      renderSearchResults('');
      searchOverlay.classList.add('is-open');
      searchOverlay.setAttribute('aria-hidden', 'false');
      if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
      setTimeout(() => searchInput.focus(), 60);
    };

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-menu]')) {
        closeAll();
        backdrop.classList.add('is-open');
        menuDrawer.classList.add('is-open');
        menuDrawer.setAttribute('aria-hidden', 'false');
        if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
      } else if (e.target.closest('[data-open-cart]')) {
        PB.openMiniCart();
      } else if (e.target.closest('[data-open-search]')) {
        PB.openSearch();
      } else if (e.target.closest('[data-close-overlays]') || e.target === backdrop || e.target === searchOverlay) {
        closeAll();
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAll();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        PB.openSearch();
      }
    });

    function renderSearchResults(q) {
      const box = PB.qs('#global-search-results');
      const query = (q || '').trim().toLowerCase();
      if (!query) {
        const popular = ['Headphones', 'Blazer', 'Hoodie', 'Serum', 'Matcha', 'Sneakers', 'Chair'];
        box.innerHTML = `
          <div class="text-xs muted" style="font-weight:600;text-transform:uppercase;letter-spacing:0.06em">Popular Searches</div>
          <div class="search-chip-row">
            ${popular.map(t => `<button type="button" class="chip" data-quick-term="${t}">${t}</button>`).join('')}
          </div>
          <div class="text-xs muted mt-6" style="font-weight:600;text-transform:uppercase;letter-spacing:0.06em">Featured Items</div>
          <div class="mt-2">
            ${PB.store.getAllProducts().slice(0, 4).map(p => searchRowHtml(p)).join('')}
          </div>
        `;
        return;
      }
      const matches = PB.store.getAllProducts().filter(p =>
        [p.name, p.brand, p.category, p.meta, (p.tags || []).join(' ')].join(' ').toLowerCase().includes(query)
      );
      if (!matches.length) {
        box.innerHTML = `
          <div class="empty-state" style="padding:2rem 1rem">
            <div class="empty-state-icon">${PB.icon('search')}</div>
            <strong>No products found for "${PB.esc(query)}"</strong>
            <span class="text-xs muted">Try searching "hoodie", "headphones", "serum", "coffee" or "lamp".</span>
          </div>`;
        return;
      }
      box.innerHTML = `
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs muted">${matches.length} matching products</span>
          <a href="${u('shop.html')}?q=${encodeURIComponent(query)}" class="text-xs" style="color:var(--color-blue-deep);font-weight:600">View all in Shop →</a>
        </div>
        ${matches.slice(0, 7).map(p => searchRowHtml(p)).join('')}
      `;
    }

    function searchRowHtml(p) {
      return `<a class="search-result-item" href="${u('product.html')}?id=${encodeURIComponent(p.id)}">
        <img class="search-result-thumb" src="${PB.asset(p.image)}" alt="${PB.esc(p.name)}" loading="lazy">
        <div style="flex:1;min-width:0">
          <div style="font-weight:600;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${PB.esc(p.name)}</div>
          <div class="text-xs muted">${PB.esc(p.brand)} · ${PB.esc(p.category)}</div>
        </div>
        <div class="price-data text-sm">${PB.formatPrice(p.price)}</div>
      </a>`;
    }

    searchInput.addEventListener('input', e => renderSearchResults(e.target.value));
    PB.qs('#global-search-form').addEventListener('submit', e => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (q) window.location.href = `${u('shop.html')}?q=${encodeURIComponent(q)}`;
    });
    PB.qs('#global-search-results').addEventListener('click', e => {
      const chip = e.target.closest('[data-quick-term]');
      if (chip) {
        searchInput.value = chip.dataset.quickTerm;
        renderSearchResults(searchInput.value);
      }
    });
  };

  /* ---------- Mini-Cart Renderer ---------- */
  PB.renderMiniCart = function () {
    const body = PB.qs('#mini-cart-body');
    const foot = PB.qs('#mini-cart-foot');
    if (!body || !foot) return;
    const { items, subtotal, couponDiscount, shipping, total } = PB.store.getCartTotals();
    const u = PB.pageUrl;

    if (!items.length) {
      body.innerHTML = `
        <div class="empty-state" style="border:0;padding:3rem 1rem">
          <div class="empty-state-icon">${PB.icon('bag')}</div>
          <strong>Your bag is empty</strong>
          <p class="text-xs muted">Browse fashion outfits, tech, beauty, home and daily essentials.</p>
          <a href="${u('shop.html')}" class="btn btn-primary btn-sm mt-2">Explore Shop</a>
        </div>`;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = items.map(item => `
      <div class="mini-cart-item">
        <a href="${u('product.html')}?id=${encodeURIComponent(item.id)}">
          <img class="mini-cart-img" src="${PB.asset(item.product.image)}" alt="${PB.esc(item.product.name)}">
        </a>
        <div style="flex:1;min-width:0">
          <a href="${u('product.html')}?id=${encodeURIComponent(item.id)}" style="font-weight:600;font-size:0.88rem;line-height:1.28;display:block">${PB.esc(item.product.name)}</a>
          <div class="text-xs muted mt-2" style="margin-top:0.2rem">${PB.esc(item.color)} · ${PB.esc(item.size)}</div>
          <div class="flex items-center justify-between mt-2" style="margin-top:0.55rem">
            <div class="qty-control">
              <button type="button" data-mc-dec="${item.idx}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-mc-inc="${item.idx}" aria-label="Increase quantity">+</button>
            </div>
            <strong class="price-data text-sm">${PB.formatPrice(item.lineTotal)}</strong>
          </div>
        </div>
        <button type="button" data-mc-del="${item.idx}" aria-label="Remove item" style="color:var(--color-muted);align-self:flex-start;padding:4px">${PB.icon('close')}</button>
      </div>
    `).join('');

    foot.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><strong>${PB.formatPrice(subtotal)}</strong></div>
      ${couponDiscount > 0 ? `<div class="summary-row"><span>Coupon Discount</span><strong style="color:var(--color-success)">−${PB.formatPrice(couponDiscount)}</strong></div>` : ''}
      <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 ? 'Free' : PB.formatPrice(shipping)}</strong></div>
      <div class="summary-row total"><span>Total</span><span>${PB.formatPrice(total)}</span></div>
      <div class="flex-col gap-2 mt-4" style="display:flex;flex-direction:column;gap:0.55rem">
        <a href="${u('checkout.html')}" class="btn btn-primary btn-block">Proceed to Checkout</a>
        <a href="${u('cart.html')}" class="btn btn-outline btn-block btn-sm">View Full Bag &amp; Coupons</a>
      </div>
    `;

    PB.qsa('[data-mc-inc]', body).forEach(b => b.addEventListener('click', () => PB.store.updateCartQty(+b.dataset.mcInc, 1)));
    PB.qsa('[data-mc-dec]', body).forEach(b => b.addEventListener('click', () => PB.store.updateCartQty(+b.dataset.mcDec, -1)));
    PB.qsa('[data-mc-del]', body).forEach(b => b.addEventListener('click', () => PB.store.removeCartItem(+b.dataset.mcDel)));
  };

  /* ---------- Sync Header Counts & Mini-Cart on Store Update ---------- */
  PB.syncHeaderCounts = function () {
    const cartCount = PB.store.getCartCount();
    const wishCount = PB.store.getState().wishlist.length;
    PB.qsa('[data-cart-count]').forEach(el => el.textContent = String(cartCount));
    PB.qsa('[data-wish-count]').forEach(el => {
      el.textContent = String(wishCount);
      el.classList.toggle('is-empty', wishCount === 0);
    });
    PB.renderMiniCart();
    PB.renderAccountDropdown();
  };

  /* ---------- Account Menu Dropdown (Login / Sign Up for Guests, Dashboard / Logout when signed in) ---------- */
  PB.renderAccountDropdown = function () {
    const drop = PB.qs('#account-dropdown');
    const sheet = PB.qs('#account-sheet');
    const dot = PB.qs('#account-status-dot');
    const u = PB.pageUrl;
    const user = PB.store.getState().user;
    if (dot) dot.style.display = user.isLoggedIn ? 'block' : 'none';

    const itemsHtml = user.isLoggedIn
      ? `
        <a class="account-dropdown-item" href="${u('account.html')}" role="menuitem">${PB.icon('dashboard')} My Account Dashboard</a>
        <a class="account-dropdown-item" href="${u('account.html')}#orders" role="menuitem">${PB.icon('truck')} Orders &amp; Tracking</a>
        <a class="account-dropdown-item" href="${u('wishlist.html')}" role="menuitem">${PB.icon('heart')} Wishlist</a>
        <hr class="divider" style="margin-block:0.35rem">
        <button type="button" class="account-dropdown-item is-danger" data-header-logout role="menuitem">${PB.icon('logout')} Sign Out</button>
      `
      : `
        <div class="account-dropdown-actions">
          <a href="${u('login.html')}" class="btn btn-primary btn-sm btn-block" role="menuitem">Login</a>
          <a href="${u('signup.html')}" class="btn btn-blue btn-sm btn-block" role="menuitem">Sign Up / Create Account</a>
        </div>
        <a class="account-dropdown-item" href="${u('forgot-password.html')}" role="menuitem" style="margin-top:0.2rem;font-size:var(--fs-xs)">${PB.icon('key')} Forgot Password?</a>
        <a class="account-dropdown-item" href="${u('account.html')}#orders" role="menuitem" style="font-size:var(--fs-xs)">${PB.icon('package')} Orders &amp; Tracking</a>
      `;

    const headTitle = user.isLoggedIn ? PB.esc(user.name) : 'Welcome to PrimeBazaar';
    const headSub = user.isLoggedIn ? PB.esc(user.email) : 'Sign in or create an account (Demo UI)';

    if (drop) {
      drop.innerHTML = `
        <div class="account-dropdown-head">
          <strong>${headTitle}</strong>
          <span>${headSub}</span>
        </div>
        ${itemsHtml}
      `;
    }
    if (sheet) {
      sheet.innerHTML = `
        <div class="account-sheet-top">
          <div style="min-width:0">
            <strong>${headTitle}</strong>
            <span>${headSub}</span>
          </div>
          <button type="button" class="icon-btn" data-close-overlays aria-label="Close account menu" style="flex-shrink:0">${PB.icon('close')}</button>
        </div>
        ${itemsHtml}
      `;
    }
  };

  PB.bindAccountMenu = function () {
    const wrap = PB.qs('#account-menu-wrap');
    const btn = PB.qs('#account-menu-btn');
    const sheet = PB.qs('#account-sheet');
    const backdrop = PB.qs('#pb-backdrop');
    if (!wrap || !btn) return;
    PB.renderAccountDropdown();

    const isMobile = () => window.matchMedia && window.matchMedia('(max-width: 640px)').matches;

    function setOpen(open) {
      if (isMobile() && sheet && backdrop) {
        wrap.classList.remove('is-open');
        sheet.classList.toggle('is-open', open);
        sheet.setAttribute('aria-hidden', String(!open));
        backdrop.classList.toggle('is-open', open);
      } else {
        if (sheet) {
          sheet.classList.remove('is-open');
          sheet.setAttribute('aria-hidden', 'true');
        }
        wrap.classList.toggle('is-open', open);
      }
      btn.setAttribute('aria-expanded', String(open));
      if (typeof PB.syncScrollLock === 'function') PB.syncScrollLock();
    }

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const currentlyOpen = wrap.classList.contains('is-open') || Boolean(sheet && sheet.classList.contains('is-open'));
      setOpen(!currentlyOpen);
    });

    const handleLogout = e => {
      if (e.target.closest('[data-header-logout]')) {
        PB.store.logoutDemo();
        setOpen(false);
        PB.toast('Signed out of demo account.');
        if (document.body.dataset.page === 'account') {
          window.location.reload();
        }
      }
    };
    wrap.addEventListener('click', handleLogout);
    if (sheet) sheet.addEventListener('click', handleLogout);

    document.addEventListener('click', e => {
      const inSheet = sheet && sheet.contains(e.target);
      if (!wrap.contains(e.target) && !inSheet) {
        if (wrap.classList.contains('is-open')) setOpen(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setOpen(false);
    });
  };

  /* ---------- Reusable Product Card (Image 2 Layout + Outfit-Only AI Link!) ---------- */
  PB.productCardHtml = function (p) {
    const u = PB.pageUrl;
    const disc = PB.discountPercent(p.price, p.mrp);
    const wished = PB.store.isWishlisted(p.id);
    const prodHref = `${u('product.html')}?id=${encodeURIComponent(p.id)}`;
    // STRICT RULE: AI Fitting Room pill link ONLY when p.isOutfit === true
    const outfitLink = p.isOutfit === true
      ? `<a href="${u('fitting-room.html')}?id=${encodeURIComponent(p.id)}" class="product-outfit-link" title="Open AI Fitting Room prototype for this outfit">
          ${PB.icon('hanger')} AI Fitting Room
        </a>`
      : '';

    return `
      <article class="product-card ${p.inStock ? '' : 'is-out'} reveal">
        <div class="product-badges">
          ${disc > 0 ? `<span class="badge badge-dark">−${disc}%</span>` : ''}
          ${p.isNew ? `<span class="badge badge-blue">New</span>` : ''}
        </div>
        <button type="button" class="product-wish-btn ${wished ? 'is-active' : ''}" data-wish-toggle="${PB.esc(p.id)}" aria-label="Save ${PB.esc(p.name)} to wishlist">
          ${PB.icon('heart')}
        </button>
        <a href="${prodHref}" class="product-media">
          <img src="${PB.asset(p.image)}" alt="${PB.esc(p.name)}" loading="lazy">
        </a>
        <div class="product-body">
          <a href="${prodHref}" class="product-title">${PB.esc(p.name)}</a>
          <p class="product-meta">${PB.esc(p.meta)}</p>
          <div class="product-rating-mini">
            ${PB.icon('star')} <strong>${p.rating.toFixed(1)}</strong> <span>(${p.reviewsCount})</span>
          </div>
          ${outfitLink}
          <div class="product-foot">
            <div>
              <div class="product-price-wrap">
                <span class="product-price">${PB.formatPrice(p.price)}</span>
                ${disc > 0 ? `<span class="product-mrp">${PB.formatPrice(p.mrp)}</span>` : ''}
              </div>
              <div class="product-stock ${p.inStock ? 'in' : ''}">${p.inStock ? 'In stock' : 'Out of stock'}</div>
            </div>
            <button type="button" class="quick-add-btn" data-quick-add="${PB.esc(p.id)}" ${p.inStock ? '' : 'disabled'} aria-label="Add ${PB.esc(p.name)} to bag">
              ${PB.icon('plus')}
            </button>
          </div>
        </div>
      </article>
    `;
  };

  /* ---------- Reusable Skeleton Grid ---------- */
  PB.skeletonGridHtml = function (count) {
    return Array.from({ length: count || 8 }).map(() => `
      <div class="card" style="padding:0.75rem">
        <div class="skeleton" style="aspect-ratio:1/1;margin-bottom:0.8rem"></div>
        <div class="skeleton" style="height:16px;width:78%;margin-bottom:0.45rem;border-radius:6px"></div>
        <div class="skeleton" style="height:12px;width:55%;margin-bottom:0.9rem;border-radius:6px"></div>
        <div class="flex justify-between items-center">
          <div class="skeleton" style="height:18px;width:36%;border-radius:6px"></div>
          <div class="skeleton" style="height:36px;width:36px;border-radius:50%"></div>
        </div>
      </div>
    `).join('');
  };

  /* ---------- Reusable Category Circle Row ---------- */
  PB.categoryCircleGridHtml = function () {
    const u = PB.pageUrl;
    const all = PB.store.getAllProducts();
    return PB.DATA.categories.map(c => {
      const cnt = all.filter(p => p.category === c.id).length;
      return `
        <a href="${u(c.page)}" class="category-circle-card reveal">
          <div class="category-circle-img">
            <img src="${PB.asset(c.image)}" alt="${PB.esc(c.name)}" loading="lazy">
          </div>
          <div class="category-circle-name">${PB.esc(c.name)}</div>
          <div class="category-circle-count">${cnt} products</div>
        </a>`;
    }).join('');
  };

  /* ---------- Accordions ---------- */
  PB.bindAccordions = function (root) {
    PB.qsa('.accordion-trigger', root || document).forEach(btn => {
      if (btn.dataset.accBound) return;
      btn.dataset.accBound = '1';
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const panel = item.querySelector('.accordion-panel');
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : '0px';
      });
    });
  };

  /* ---------- Scroll Reveal Observer ---------- */
  PB.observeReveals = function () {
    const els = PB.qsa('.reveal:not(.is-visible), .pb-curtain-title:not(.is-curtain-in)');
    if (!els.length) return;
    const markIn = el => {
      if (el.classList.contains('reveal')) el.classList.add('is-visible');
      if (el.classList.contains('pb-curtain-title')) el.classList.add('is-curtain-in');
    };
    if (!('IntersectionObserver' in window)) {
      els.forEach(markIn);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          markIn(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => io.observe(el));
  };

  /* ---------- Kalli Motion Helpers (pin.it/2RqArW4XZ) ---------- */
  const maskTokens = new WeakMap();
  const imgTokens = new WeakMap();

  PB.prefersReducedMotion = function () {
    return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  // Staggered solid block-mask curtain wipe for titles, subtitles, prices & counters
  PB.maskSwapText = function (el, nextValue, opts) {
    if (!el) return;
    const o = opts || {};
    const isHtml = Boolean(o.isHtml);
    const tone = o.tone === 'muted' ? 'muted' : 'dark';
    const delay = Math.max(0, Number(o.delay) || 0);
    const coverDur = Math.max(120, Math.round((Number(o.duration) || 460) * 0.44));
    const uncoverDur = Math.max(140, Math.round((Number(o.duration) || 460) * 0.56));
    const apply = () => {
      if (isHtml) el.innerHTML = nextValue;
      else el.textContent = nextValue;
    };

    const current = isHtml ? el.innerHTML : el.textContent;
    if (String(current) === String(nextValue) && !o.force) return;

    if (PB.prefersReducedMotion()) {
      apply();
      return;
    }

    const token = (maskTokens.get(el) || 0) + 1;
    maskTokens.set(el, token);

    if (!el.classList.contains('pb-mask-wipe') && !el.classList.contains('pb-mask-block')) {
      el.classList.add(o.block ? 'pb-mask-block' : 'pb-mask-wipe');
    }
    el.querySelectorAll('.pb-mask-bar').forEach(b => b.remove());

    const bar = document.createElement('span');
    bar.className = `pb-mask-bar pb-mask-bar--${tone}`;
    bar.setAttribute('aria-hidden', 'true');
    bar.style.setProperty('--mask-cover-dur', coverDur + 'ms');
    bar.style.setProperty('--mask-uncover-dur', uncoverDur + 'ms');
    el.appendChild(bar);

    const startCover = () => {
      if (maskTokens.get(el) !== token) { bar.remove(); return; }
      bar.classList.add('is-covering');
      setTimeout(() => {
        if (maskTokens.get(el) !== token) { bar.remove(); return; }
        apply();
        // Re-append bar so innerHTML swaps never destroy it during uncover phase
        if (!bar.isConnected) el.appendChild(bar);
        bar.classList.remove('is-covering');
        void bar.offsetWidth;
        bar.classList.add('is-uncovering');
        setTimeout(() => {
          if (bar.isConnected) bar.remove();
        }, uncoverDur + 30);
      }, coverDur);
    };

    if (delay > 0) setTimeout(startCover, delay);
    else startCover();
  };

  // Concentric ripple ring when clicking any color swatch dot
  PB.triggerSwatchRipple = function (btn) {
    if (!btn || PB.prefersReducedMotion()) return;
    btn.classList.add('kalli-ripple-host');
    btn.querySelectorAll('.kalli-ripple-ring').forEach(r => r.remove());
    const ring = document.createElement('span');
    ring.className = 'kalli-ripple-ring';
    ring.setAttribute('aria-hidden', 'true');
    btn.appendChild(ring);
    const clean = () => { if (ring.isConnected) ring.remove(); };
    ring.addEventListener('animationend', clean, { once: true });
    setTimeout(clean, 500);
  };

  // Staggered scale-down -> spring pop-in across sibling swatches on slide switches
  PB.popSwatches = function (root, selector) {
    if (!root || PB.prefersReducedMotion()) return;
    const dots = PB.qsa(selector || '.swatch-dot, .rush-swatch, .kalli-swatch', root);
    dots.forEach((d, idx) => {
      d.style.setProperty('--sw-i', String(idx));
      d.classList.remove('kalli-swatch-pop');
      void d.offsetWidth;
      d.classList.add('kalli-swatch-pop');
    });
  };

  // Swap hero/stage product image with diagonal CCW arc fly-out OR subtle swatch settle
  PB.swapImageWithMotion = function (imgEl, nextSrc, opts) {
    if (!imgEl || !nextSrc) return;
    const o = opts || {};
    const mode = o.mode === 'arc' ? 'arc' : 'swatch';
    const token = (imgTokens.get(imgEl) || 0) + 1;
    imgTokens.set(imgEl, token);

    const exitCls = mode === 'arc' ? 'kalli-arc-exit' : 'kalli-swatch-exit';
    const enterCls = mode === 'arc' ? 'kalli-arc-enter' : 'kalli-swatch-enter';
    const exitMs = mode === 'arc' ? 280 : 150;
    const enterMs = mode === 'arc' ? 490 : 320;

    if (PB.prefersReducedMotion()) {
      imgEl.src = nextSrc;
      if (o.alt !== undefined) imgEl.alt = o.alt;
      if (typeof o.onSwap === 'function') o.onSwap();
      return;
    }

    imgEl.classList.remove('kalli-arc-exit', 'kalli-arc-enter', 'kalli-swatch-exit', 'kalli-swatch-enter');
    void imgEl.offsetWidth;
    imgEl.classList.add(exitCls);

    setTimeout(() => {
      if (imgTokens.get(imgEl) !== token) return;
      if (typeof o.onSwap === 'function') o.onSwap();
      imgEl.src = nextSrc;
      if (o.alt !== undefined) imgEl.alt = o.alt;
      imgEl.classList.remove(exitCls);
      void imgEl.offsetWidth;
      imgEl.classList.add(enterCls);
      setTimeout(() => {
        if (imgTokens.get(imgEl) === token) imgEl.classList.remove(enterCls);
      }, enterMs + 30);
    }, exitMs);
  };

  // Dual-layer blurred ambient backdrop crossfade controller
  PB.createAmbientBackdrop = function (wrapEl) {
    if (!wrapEl) return { set() {} };
    let layerA = PB.qs('.kalli-ambient-layer[data-slot="a"]', wrapEl);
    let layerB = PB.qs('.kalli-ambient-layer[data-slot="b"]', wrapEl);
    if (!layerA) {
      layerA = document.createElement('div');
      layerA.className = 'kalli-ambient-layer';
      layerA.dataset.slot = 'a';
      wrapEl.appendChild(layerA);
    }
    if (!layerB) {
      layerB = document.createElement('div');
      layerB.className = 'kalli-ambient-layer';
      layerB.dataset.slot = 'b';
      wrapEl.appendChild(layerB);
    }
    let activeSlot = 'a';
    return {
      set(imgUrl, tintHex) {
        const incoming = activeSlot === 'a' ? layerB : layerA;
        const outgoing = activeSlot === 'a' ? layerA : layerB;
        const bg = [];
        if (tintHex) bg.push(`radial-gradient(circle at 50% 45%, ${tintHex}88 0%, transparent 66%)`);
        if (imgUrl) bg.push(`url("${String(imgUrl).replace(/"/g, '\\"')}")`);
        incoming.style.backgroundImage = bg.join(', ') || 'none';
        incoming.classList.add('is-active');
        outgoing.classList.remove('is-active');
        activeSlot = activeSlot === 'a' ? 'b' : 'a';
      }
    };
  };

  /* ---------- Global Delegated Product Card Actions ---------- */
  function bindGlobalCardEvents() {
    document.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-quick-add]');
      if (addBtn && !addBtn.disabled) {
        PB.store.addToCart(addBtn.dataset.quickAdd);
        addBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 240 });
      }
      const wishBtn = e.target.closest('[data-wish-toggle]');
      if (wishBtn) {
        const id = wishBtn.dataset.wishToggle;
        const added = PB.store.toggleWishlist(id);
        PB.qsa(`[data-wish-toggle="${CSS.escape(id)}"]`).forEach(b => b.classList.toggle('is-active', added));
      }
    });
  }

  /* ---------- Testimonial Carousel ---------- */
  PB.initCarousel = function (wrapId) {
    const wrap = PB.qs('#' + wrapId);
    if (!wrap) return;
    const track = PB.qs('.carousel-track', wrap);
    const prevBtn = PB.qs('[data-car-prev]', wrap.parentElement);
    const nextBtn = PB.qs('[data-car-next]', wrap.parentElement);
    const pauseBtn = PB.qs('[data-car-pause]', wrap.parentElement);
    const counterEl = PB.qs('[data-car-counter]', wrap.parentElement);
    const segHost = PB.qs('[data-car-segs]', wrap.parentElement);
    if (!track) return;

    let index = 0;
    let paused = false;
    const cards = PB.qsa('.testimonial-card', track);

    function visibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
    }

    function renderPager(maxIdx) {
      const total = maxIdx + 1;
      if (counterEl) {
        PB.maskSwapText(counterEl, String(index + 1).padStart(2, '0'), { tone: 'dark', duration: 360 });
      }
      if (segHost) {
        if (segHost.children.length !== total) {
          segHost.innerHTML = Array.from({ length: total }).map((_, i) =>
            `<button type="button" class="kalli-seg ${i === index ? 'is-active' : ''}" data-car-goto="${i}" aria-label="Go to slide ${i + 1}"></button>`
          ).join('');
          segHost.onclick = e => {
            const b = e.target.closest('[data-car-goto]');
            if (!b) return;
            index = +b.dataset.carGoto;
            update();
          };
        } else {
          PB.qsa('.kalli-seg', segHost).forEach((s, i) => s.classList.toggle('is-active', i === index));
        }
      }
    }

    function update() {
      const vis = visibleCount();
      const maxIdx = Math.max(0, cards.length - vis);
      if (index > maxIdx) index = 0;
      if (index < 0) index = maxIdx;
      const firstCard = cards[0];
      if (firstCard) {
        const gap = parseFloat(getComputedStyle(track).gap) || 20;
        const offsetPx = index * (firstCard.getBoundingClientRect().width + gap);
        track.style.transform = `translateX(-${offsetPx}px)`;
      }
      renderPager(maxIdx);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { index--; update(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { index++; update(); });
    if (pauseBtn) pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.innerHTML = PB.icon(paused ? 'play' : 'pause');
      pauseBtn.setAttribute('aria-label', paused ? 'Play carousel' : 'Pause carousel');
    });

    window.addEventListener('resize', update);
    setInterval(() => {
      if (!paused) { index++; update(); }
    }, 5200);
    update();
  };

  /* ---------- Kalli Interactive Spotlight Product Deck (Homepage) ---------- */
  PB.initSpotlight = function (hostId) {
    const host = PB.qs('#' + hostId);
    if (!host) return;

    const SHOWCASE_CONFIG = [
      { id: 'prod-elec-01', heroImg: 'assets/images/hero-headphones-cut.png', isCutout: true },
      { id: 'prod-fsh-28',  heroImg: 'assets/images/cutouts/prod-fsh-28.png', isCutout: true },
      { id: 'prod-sport-04', heroImg: null, isCutout: false },
      { id: 'prod-beauty-01', heroImg: null, isCutout: false },
      { id: 'prod-home-01', heroImg: null, isCutout: false },
      { id: 'prod-groc-01', heroImg: null, isCutout: false }
    ];

    const slides = SHOWCASE_CONFIG.map(cfg => {
      const prod = PB.store.getProductById(cfg.id);
      return prod ? Object.assign({}, cfg, { prod }) : null;
    }).filter(Boolean);
    if (!slides.length) return;

    let idx = 0;
    let selColorIdx = 0;
    let selSizeIdx = 0;
    let activeThumbIdx = 0;

    function hexTintFilter(baseHex, targetHex) {
      if (!baseHex || !targetHex || baseHex.toLowerCase() === targetHex.toLowerCase()) return 'none';
      const toRgb = h => {
        const c = h.replace('#', '').padEnd(6, '0').slice(0, 6);
        const n = parseInt(c, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      };
      const toHue = ([r, g, b]) => {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
        let h = 0, s = max === min ? 0 : d / (max + min > 1 ? 2 - max - min : max + min), l = (max + min) / 2;
        if (d) {
          if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
          else if (max === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h *= 60;
        }
        return { h, s, l };
      };
      const bh = toHue(toRgb(baseHex)), th = toHue(toRgb(targetHex));
      if (th.s < 0.08 && th.l > 0.78) return 'grayscale(0.7) brightness(1.12)';
      if (th.s < 0.08 && th.l < 0.25) return 'grayscale(0.9) brightness(0.72) contrast(1.12)';
      return `hue-rotate(${Math.round(((th.h - bh.h + 540) % 360) - 180)}deg) saturate(${Math.max(0.78, Math.min(1.45, 0.9 + (th.s - bh.s) * 0.7)).toFixed(2)}) brightness(${Math.max(0.78, Math.min(1.15, 0.98 + (th.l - bh.l) * 0.35)).toFixed(2)})`;
    }

    const totalStr = String(slides.length).padStart(2, '0');
    host.innerHTML = `
      <div class="kalli-ambient-wrap" id="${hostId}-ambient" aria-hidden="true"></div>
      <div class="container kalli-spotlight-inner">
        <div class="kalli-card" role="region" aria-label="Interactive Product Spotlight">
          <div class="kalli-topbar">
            <span class="kalli-top-tag">${PB.icon('sparkles')} Signature Spotlight</span>
            <a href="pages/shop.html" class="kalli-top-back">View Catalogue ${PB.icon('arrowRight')}</a>
            <span class="kalli-top-cat" id="${hostId}-cat-label"></span>
          </div>

          <div class="kalli-grid">
            <div class="kalli-col-left">
              <div class="kalli-brand pb-mask-block" id="${hostId}-brand"></div>
              <h3 class="kalli-title pb-mask-block" id="${hostId}-title"></h3>
              <p class="kalli-subtitle pb-mask-block" id="${hostId}-sub"></p>
              <div class="kalli-thumbs" id="${hostId}-thumbs"></div>
              <div class="kalli-left-actions">
                <a href="#" class="kalli-detail-link" id="${hostId}-detail-link">View full specs →</a>
                <a href="#" class="product-outfit-link" id="${hostId}-tryon-link" hidden>${PB.icon('hanger')} AI Fitting Room</a>
              </div>
            </div>

            <div class="kalli-stage" id="${hostId}-stage">
              <img id="${hostId}-hero-img" src="" alt="" class="kalli-hero-img">
              <span class="kalli-ground-shadow" aria-hidden="true"></span>
            </div>

            <div class="kalli-col-right">
              <div class="kalli-opt-group">
                <span class="kalli-opt-label">Size / Variant</span>
                <div class="kalli-size-row" id="${hostId}-sizes"></div>
              </div>
              <div class="kalli-opt-group">
                <span class="kalli-opt-label">Reviews</span>
                <div class="kalli-rating-row" id="${hostId}-rating"></div>
              </div>
              <div class="kalli-opt-group">
                <span class="kalli-opt-label">Price</span>
                <div class="kalli-price-wrap">
                  <span class="kalli-price pb-mask-wipe price-data" id="${hostId}-price"></span>
                  <span class="kalli-mrp price-data" id="${hostId}-mrp"></span>
                </div>
              </div>
              <div class="kalli-opt-group">
                <span class="kalli-opt-label">Colour · <span id="${hostId}-color-name" class="muted"></span></span>
                <div class="kalli-swatch-row" id="${hostId}-swatches"></div>
              </div>
            </div>
          </div>

          <div class="kalli-footer">
            <div class="kalli-nav-group">
              <button type="button" class="kalli-arrow" id="${hostId}-prev" aria-label="Previous spotlight product">←</button>
              <button type="button" class="kalli-arrow" id="${hostId}-next" aria-label="Next spotlight product">→</button>
            </div>
            <div class="kalli-pager">
              <span id="${hostId}-counter" class="pb-mask-wipe">01</span>
              <div class="kalli-pager-segs" id="${hostId}-segs"></div>
              <span class="kalli-pager-total">${totalStr}</span>
            </div>
            <div class="kalli-cta-group">
              <button type="button" class="btn btn-primary btn-sm kalli-add-btn" id="${hostId}-add">${PB.icon('bag')} Add to Bag</button>
              <button type="button" class="icon-btn" id="${hostId}-wish" aria-label="Save spotlight product to wishlist">${PB.icon('heart')}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const ambient = PB.createAmbientBackdrop(PB.qs('#' + hostId + '-ambient'));
    const brandEl = PB.qs('#' + hostId + '-brand');
    const titleEl = PB.qs('#' + hostId + '-title');
    const subEl = PB.qs('#' + hostId + '-sub');
    const catEl = PB.qs('#' + hostId + '-cat-label');
    const thumbsEl = PB.qs('#' + hostId + '-thumbs');
    const detailLink = PB.qs('#' + hostId + '-detail-link');
    const tryonLink = PB.qs('#' + hostId + '-tryon-link');
    const heroImg = PB.qs('#' + hostId + '-hero-img');
    const stageEl = PB.qs('#' + hostId + '-stage');
    const sizesEl = PB.qs('#' + hostId + '-sizes');
    const ratingEl = PB.qs('#' + hostId + '-rating');
    const priceEl = PB.qs('#' + hostId + '-price');
    const mrpEl = PB.qs('#' + hostId + '-mrp');
    const colorNameEl = PB.qs('#' + hostId + '-color-name');
    const swatchesEl = PB.qs('#' + hostId + '-swatches');
    const counterEl = PB.qs('#' + hostId + '-counter');
    const segsEl = PB.qs('#' + hostId + '-segs');
    const addBtn = PB.qs('#' + hostId + '-add');
    const wishBtn = PB.qs('#' + hostId + '-wish');

    segsEl.innerHTML = slides.map((s, i) =>
      `<button type="button" class="kalli-seg ${i === 0 ? 'is-active' : ''}" data-spot-idx="${i}" aria-label="Show ${PB.esc(s.prod.name)}"></button>`
    ).join('');

    function getGalleryFor(slide) {
      const p = slide.prod;
      const list = [];
      if (slide.heroImg) list.push(slide.heroImg);
      (p.gallery && p.gallery.length ? p.gallery : [p.image]).forEach(src => {
        if (!list.includes(src)) list.push(src);
      });
      return list;
    }

    function renderSlide(mode) {
      const s = slides[idx];
      const p = s.prod;
      const colors = p.colors && p.colors.length ? p.colors : [{ name: 'Default', hex: '#AFC9D8' }];
      const sizes = p.sizes && p.sizes.length ? p.sizes : ['Standard'];
      const colorObj = colors[selColorIdx] || colors[0];
      const catObj = (PB.DATA.categories || []).find(c => c.id === p.category);
      const gal = getGalleryFor(s);
      const activeSrc = PB.asset(gal[activeThumbIdx] || s.heroImg || p.image);
      const tintFilter = (s.isCutout && activeThumbIdx === 0) ? hexTintFilter(colors[0].hex, colorObj.hex) : 'none';
      const numStr = String(idx + 1).padStart(2, '0');

      const updateMetaStatic = () => {
        catEl.textContent = catObj ? catObj.shortName : p.category;
        detailLink.href = PB.pageUrl(`product.html?id=${encodeURIComponent(p.id)}`);
        tryonLink.hidden = p.isOutfit !== true;
        if (p.isOutfit === true) tryonLink.href = PB.pageUrl(`fitting-room.html?id=${encodeURIComponent(p.id)}`);
        ratingEl.innerHTML = `${PB.starsHtml(p.rating)} <span class="text-xs muted">(${p.reviewsCount})</span>`;
        mrpEl.textContent = p.mrp > p.price ? PB.formatPrice(p.mrp) : '';
        wishBtn.classList.toggle('is-active', PB.store.isWishlisted(p.id));
        wishBtn.setAttribute('data-wish-toggle', p.id);
        PB.qsa('.kalli-seg', segsEl).forEach((seg, i) => seg.classList.toggle('is-active', i === idx));
      };

      const renderOptions = (pop) => {
        sizesEl.innerHTML = sizes.slice(0, 5).map((sz, i) =>
          `<button type="button" class="kalli-size-pill ${i === selSizeIdx ? 'is-active' : ''}" data-spot-size="${i}">${PB.esc(sz)}</button>`
        ).join('');
        swatchesEl.innerHTML = colors.map((c, i) =>
          `<button type="button" class="kalli-swatch ${i === selColorIdx ? 'is-active' : ''}" data-spot-color="${i}" aria-label="${PB.esc(c.name)}" title="${PB.esc(c.name)}"><span style="background:${c.hex}"></span></button>`
        ).join('');
        if (pop) PB.popSwatches(swatchesEl, '.kalli-swatch');

        const shown = gal.slice(0, 3);
        const overflow = Math.max(0, gal.length - 3);
        thumbsEl.innerHTML = shown.map((src, i) =>
          `<button type="button" class="kalli-thumb ${i === activeThumbIdx ? 'is-active' : ''}" data-spot-thumb="${i}" aria-label="View angle ${i + 1}"><img src="${PB.asset(src)}" alt="${PB.esc(p.name)}"></button>`
        ).join('') + (overflow > 0 ? `<a href="${PB.pageUrl(`product.html?id=${encodeURIComponent(p.id)}`)}" class="kalli-thumb-more" aria-label="${overflow} more images">+${overflow}</a>` : '');
      };

      ambient.set(PB.asset(p.image), colorObj.hex);
      stageEl.classList.toggle('is-cutout', Boolean(s.isCutout && activeThumbIdx === 0));

      if (mode === 'init') {
        brandEl.textContent = p.brand.toUpperCase() + ' —';
        titleEl.textContent = p.name;
        subEl.textContent = p.meta || p.description.slice(0, 96);
        priceEl.textContent = PB.formatPrice(p.price);
        colorNameEl.textContent = colorObj.name;
        counterEl.textContent = numStr;
        heroImg.src = activeSrc;
        heroImg.alt = p.name;
        heroImg.style.filter = tintFilter;
        updateMetaStatic();
        renderOptions(false);
        return;
      }

      if (mode === 'arc') {
        PB.maskSwapText(brandEl, p.brand.toUpperCase() + ' —', { tone: 'dark', block: true, duration: 400 });
        PB.maskSwapText(titleEl, p.name, { tone: 'dark', block: true, duration: 490, delay: 20 });
        PB.maskSwapText(subEl, p.meta || p.description.slice(0, 96), { tone: 'muted', block: true, duration: 500, delay: 65 });
        PB.maskSwapText(priceEl, PB.formatPrice(p.price), { tone: 'dark', duration: 440, delay: 80 });
        PB.maskSwapText(colorNameEl, colorObj.name, { tone: 'muted', duration: 360, delay: 60 });
        PB.maskSwapText(counterEl, numStr, { tone: 'dark', duration: 360 });
        PB.swapImageWithMotion(heroImg, activeSrc, {
          mode: 'arc',
          alt: p.name,
          onSwap: () => { heroImg.style.filter = tintFilter; }
        });
        updateMetaStatic();
        renderOptions(true);
        return;
      }

      // Color or thumbnail switch
      PB.maskSwapText(colorNameEl, colorObj.name, { tone: 'muted', duration: 340 });
      PB.swapImageWithMotion(heroImg, activeSrc, {
        mode: 'swatch',
        alt: p.name,
        onSwap: () => { heroImg.style.filter = tintFilter; }
      });
      PB.qsa('.kalli-thumb', thumbsEl).forEach((t, i) => t.classList.toggle('is-active', i === activeThumbIdx));
    }

    function go(nextIdx) {
      idx = (nextIdx + slides.length) % slides.length;
      selColorIdx = 0;
      selSizeIdx = 0;
      activeThumbIdx = 0;
      renderSlide('arc');
    }

    PB.qs('#' + hostId + '-prev').addEventListener('click', () => go(idx - 1));
    PB.qs('#' + hostId + '-next').addEventListener('click', () => go(idx + 1));
    segsEl.addEventListener('click', e => {
      const b = e.target.closest('[data-spot-idx]');
      if (b && +b.dataset.spotIdx !== idx) go(+b.dataset.spotIdx);
    });
    sizesEl.addEventListener('click', e => {
      const b = e.target.closest('[data-spot-size]');
      if (!b) return;
      selSizeIdx = +b.dataset.spotSize;
      PB.qsa('.kalli-size-pill', sizesEl).forEach((x, i) => x.classList.toggle('is-active', i === selSizeIdx));
    });
    swatchesEl.addEventListener('click', e => {
      const b = e.target.closest('[data-spot-color]');
      if (!b) return;
      selColorIdx = +b.dataset.spotColor;
      activeThumbIdx = 0;
      PB.qsa('.kalli-swatch', swatchesEl).forEach((x, i) => x.classList.toggle('is-active', i === selColorIdx));
      PB.triggerSwatchRipple(b);
      renderSlide('swatch');
    });
    thumbsEl.addEventListener('click', e => {
      const b = e.target.closest('[data-spot-thumb]');
      if (!b) return;
      activeThumbIdx = +b.dataset.spotThumb;
      renderSlide('swatch');
    });
    addBtn.addEventListener('click', () => {
      const s = slides[idx];
      const p = s.prod;
      const color = (p.colors && p.colors[selColorIdx]) ? p.colors[selColorIdx].name : 'Default';
      const size = (p.sizes && p.sizes[selSizeIdx]) ? p.sizes[selSizeIdx] : 'Standard';
      if (PB.store.addToCart(p.id, { color, size })) PB.openMiniCart();
    });

    renderSlide('init');
  };

  /* ---------- Orbital Blurred-Depth Carousel (Video 1: AirPods Max style) ---------- */
  PB.initOrbitalShowcase = function (stageId, items, opts) {
    const stage = PB.qs('#' + stageId);
    if (!stage || !Array.isArray(items) || !items.length) return null;
    const o = opts || {};
    const bgHost = o.bgHostId ? PB.qs('#' + o.bgHostId) : null;
    const dotsHost = o.dotsHostId ? PB.qs('#' + o.dotsHostId) : null;
    const captionEl = o.captionId ? PB.qs('#' + o.captionId) : null;
    const intervalMs = Math.max(2200, Number(o.intervalMs) || 3800);
    const total = items.length;
    let activeIdx = 0;
    let timerId = null;
    let paused = false;

    if (bgHost) {
      bgHost.innerHTML = items.map((it, i) =>
        `<div class="pb-orb-bg-layer ${i === 0 ? 'is-active' : ''}" style="background:${it.bgGradient || 'radial-gradient(circle at 72% 46%, #FFFFFF 0%, #EAF1F6 45%, #D6E3EC 100%)'}"></div>`
      ).join('');
    }

    stage.innerHTML = items.map((it, i) =>
      `<a href="${PB.esc(it.href || '#')}" class="pb-orb-item ${it.isCutout ? 'is-cutout' : ''}" data-orb-idx="${i}" aria-label="${PB.esc(it.title || it.alt || 'View item')}">
        <img src="${PB.asset(it.image)}" alt="${PB.esc(it.alt || it.title || '')}" loading="${i === 0 ? 'eager' : 'lazy'}">
      </a>`
    ).join('');

    if (dotsHost) {
      dotsHost.innerHTML = items.map((it, i) =>
        `<button type="button" class="pb-orb-dot ${i === 0 ? 'is-active' : ''}" data-orb-go="${i}" aria-label="Show ${PB.esc(it.title || 'slide ' + (i + 1))}"></button>`
      ).join('');
      dotsHost.addEventListener('click', e => {
        const b = e.target.closest('[data-orb-go]');
        if (!b) return;
        activeIdx = +b.dataset.orbGo;
        paint();
        restart();
      });
    }

    const els = PB.qsa('.pb-orb-item', stage);
    const bgLayers = bgHost ? PB.qsa('.pb-orb-bg-layer', bgHost) : [];
    const dots = dotsHost ? PB.qsa('.pb-orb-dot', dotsHost) : [];

    function paint() {
      const nextIdx = (activeIdx + 1) % total;
      const prevIdx = (activeIdx - 1 + total) % total;
      els.forEach((el, i) => {
        el.classList.remove('is-active', 'is-next', 'is-previous', 'is-inactive');
        if (i === activeIdx) el.classList.add('is-active');
        else if (total > 1 && i === nextIdx) el.classList.add('is-next');
        else if (total > 2 && i === prevIdx) el.classList.add('is-previous');
        else el.classList.add('is-inactive');
      });
      bgLayers.forEach((bg, i) => bg.classList.toggle('is-active', i === activeIdx));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
      if (captionEl && items[activeIdx]) {
        const label = items[activeIdx].caption || items[activeIdx].title || '';
        if (typeof PB.maskSwapText === 'function') PB.maskSwapText(captionEl, label, { tone: 'muted', duration: 360 });
        else captionEl.textContent = label;
      }
      if (typeof o.onChange === 'function') o.onChange(items[activeIdx], activeIdx);
    }

    function restart() {
      if (timerId) clearInterval(timerId);
      if (total <= 1 || PB.prefersReducedMotion()) return;
      timerId = setInterval(() => {
        if (!paused) {
          activeIdx = (activeIdx + 1) % total;
          paint();
        }
      }, intervalMs);
    }

    stage.addEventListener('mouseenter', () => { paused = true; });
    stage.addEventListener('mouseleave', () => { paused = false; });

    paint();
    restart();
    return {
      go(i) { activeIdx = ((i % total) + total) % total; paint(); restart(); },
      next() { activeIdx = (activeIdx + 1) % total; paint(); restart(); },
      prev() { activeIdx = (activeIdx - 1 + total) % total; paint(); restart(); }
    };
  };

  /* ---------- Full-Width Directional Parallax Slider (Video 2: Coffee style) ---------- */
  PB.initParallaxSlider = function (hostId, slides, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(slides) || !slides.length) return null;
    const o = opts || {};
    const intervalMs = Math.max(2800, Number(o.intervalMs) || 4800);
    let idx = 0;
    let paused = false;
    let timerId = null;
    let touchStartX = null;

    host.innerHTML = `
      <div class="pb-ps-wrap" tabindex="0" role="region" aria-label="${PB.esc(o.label || 'Featured slides')}">
        ${slides.map((s, i) => `
          <article class="pb-ps-slide ${s.isDark ? 'is-dark' : ''} ${i === 0 ? 'is-active' : ''}" data-ps-slide="${i}" style="--ps-dir:1">
            <div class="pb-ps-bg" style="background:${s.bgStyle || 'linear-gradient(125deg, #1E272E 0%, #364B5A 60%, #58798C 100%)'}"></div>
            <div class="pb-ps-copy">
              ${s.eyebrow ? `<span class="pb-ps-eyebrow">${PB.esc(s.eyebrow)}</span>` : ''}
              <h2 class="pb-ps-title">${PB.esc(s.title)}${s.lightLine ? `<span class="heading-light">${PB.esc(s.lightLine)}</span>` : ''}</h2>
              ${s.desc ? `<p class="pb-ps-desc">${PB.esc(s.desc)}</p>` : ''}
              <div class="pb-ps-ctas">
                ${s.primaryLabel ? `<a href="${PB.esc(s.primaryHref || '#')}" class="btn ${s.isDark ? 'btn-blue' : 'btn-primary'} btn-sm">${PB.esc(s.primaryLabel)}</a>` : ''}
                ${s.secondaryLabel ? `<a href="${PB.esc(s.secondaryHref || '#')}" class="btn ${s.isDark ? 'btn-outline' : 'btn-soft'} btn-sm" ${s.secondaryCopy ? `data-ps-copy="${PB.esc(s.secondaryCopy)}"` : ''}>${PB.esc(s.secondaryLabel)}</a>` : ''}
              </div>
            </div>
            <div class="pb-ps-media ${s.isCutout ? 'is-cutout' : ''}">
              <img src="${PB.asset(s.image)}" alt="${PB.esc(s.alt || s.title)}" loading="${i === 0 ? 'eager' : 'lazy'}">
            </div>
          </article>
        `).join('')}
        ${slides.length > 1 ? `
          <button type="button" class="pb-ps-arrow is-prev" data-ps-prev aria-label="Previous slide">‹</button>
          <button type="button" class="pb-ps-arrow is-next" data-ps-next aria-label="Next slide">›</button>
          <div class="pb-ps-dots">
            ${slides.map((s, i) => `<button type="button" class="pb-ps-dot ${i === 0 ? 'is-active' : ''}" data-ps-dot="${i}" aria-label="Go to slide ${i + 1}: ${PB.esc(s.title)}"></button>`).join('')}
          </div>
        ` : ''}
      </div>
    `;

    const wrap = PB.qs('.pb-ps-wrap', host);
    const slideEls = PB.qsa('.pb-ps-slide', wrap);
    const dots = PB.qsa('.pb-ps-dot', wrap);

    function go(nextIdx, dir) {
      const target = ((nextIdx % slides.length) + slides.length) % slides.length;
      if (target === idx) return;
      const moveDir = dir || (target > idx ? 1 : -1);
      const leaving = slideEls[idx];
      const entering = slideEls[target];
      idx = target;

      slideEls.forEach(el => {
        if (el !== leaving && el !== entering) {
          el.classList.remove('is-active', 'is-leaving');
        }
      });

      if (leaving) {
        leaving.style.setProperty('--ps-dir', String(moveDir));
        leaving.classList.remove('is-active');
        leaving.classList.add('is-leaving');
        setTimeout(() => leaving.classList.remove('is-leaving'), 720);
      }

      if (entering) {
        entering.style.setProperty('--ps-dir', String(moveDir));
        void entering.offsetWidth;
        entering.classList.remove('is-leaving');
        entering.classList.add('is-active');
      }

      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      restart();
    }

    function restart() {
      if (timerId) clearInterval(timerId);
      if (slides.length <= 1 || PB.prefersReducedMotion()) return;
      timerId = setInterval(() => {
        if (!paused) go(idx + 1, 1);
      }, intervalMs);
    }

    wrap.addEventListener('click', e => {
      const copyBtn = e.target.closest('[data-ps-copy]');
      if (copyBtn) {
        e.preventDefault();
        const code = copyBtn.dataset.psCopy;
        navigator.clipboard?.writeText(code).catch(() => {});
        PB.toast(`Copied coupon ${code}!`);
        return;
      }
      if (e.target.closest('[data-ps-prev]')) { go(idx - 1, -1); return; }
      if (e.target.closest('[data-ps-next]')) { go(idx + 1, 1); return; }
      const dot = e.target.closest('[data-ps-dot]');
      if (dot) {
        const t = +dot.dataset.psDot;
        go(t, t > idx ? 1 : -1);
      }
    });

    wrap.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(idx - 1, -1);
      else if (e.key === 'ArrowRight') go(idx + 1, 1);
    });
    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });
    wrap.addEventListener('touchstart', e => { touchStartX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    wrap.addEventListener('touchend', e => {
      if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 42) go(dx < 0 ? idx + 1 : idx - 1, dx < 0 ? 1 : -1);
    }, { passive: true });

    restart();
    return { go };
  };

  /* ---------- 1. Expanding Stories Card Deck (Blog & About) ---------- */
  PB.initStoriesDeck = function (hostId, stories) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(stories) || !stories.length) return null;

    host.innerHTML = `
      <div class="pb-stories-shell" role="region" aria-label="Interactive stories deck">
        <div class="pb-stories-track">
          ${stories.map((st, i) => `
            <button type="button" class="pb-story-card" data-story-open="${i}" aria-label="Expand story: ${PB.esc(st.title)}">
              <img class="pb-story-card-bg" src="${PB.asset(st.image)}" alt="" loading="lazy">
              <span class="pb-story-card-fade" aria-hidden="true"></span>
              <div class="pb-story-card-head">
                <span class="pb-story-eyebrow">${PB.esc(st.eyebrow || '')}</span>
                <div class="pb-story-title">${PB.esc(st.title)}</div>
                ${st.sub ? `<div class="pb-story-sub">${PB.esc(st.sub)}</div>` : ''}
              </div>
              <div class="pb-story-card-foot">
                <span class="pb-story-avatar">${PB.esc(st.initials || 'PB')}</span>
                <span class="pb-story-expand-pill">Open Story ↗</span>
              </div>
            </button>
          `).join('')}
        </div>

        <div class="pb-story-expanded" aria-hidden="true">
          <img class="pb-story-exp-bg" id="${hostId}-exp-bg" src="" alt="">
          <button type="button" class="pb-story-close" data-story-close aria-label="Close expanded story">×</button>
          <div class="pb-story-exp-copy">
            <span class="pb-story-eyebrow" id="${hostId}-exp-eye"></span>
            <h3 class="display-md" id="${hostId}-exp-title"></h3>
            <p class="muted mt-2" id="${hostId}-exp-body" style="max-width:52ch;line-height:1.65"></p>
            <div class="flex flex-wrap gap-2 mt-4" id="${hostId}-exp-cta"></div>
          </div>
          <div class="pb-story-exp-media">
            <img id="${hostId}-exp-img" src="" alt="">
          </div>
        </div>
      </div>
    `;

    const shell = PB.qs('.pb-stories-shell', host);
    const expanded = PB.qs('.pb-story-expanded', host);
    const expBg = PB.qs('#' + hostId + '-exp-bg');
    const expEye = PB.qs('#' + hostId + '-exp-eye');
    const expTitle = PB.qs('#' + hostId + '-exp-title');
    const expBody = PB.qs('#' + hostId + '-exp-body');
    const expCta = PB.qs('#' + hostId + '-exp-cta');
    const expImg = PB.qs('#' + hostId + '-exp-img');

    function open(i) {
      const st = stories[i];
      if (!st) return;
      const src = PB.asset(st.image);
      expBg.src = src;
      expImg.src = src;
      expImg.alt = st.title;
      expEye.textContent = st.eyebrow || '';
      expTitle.textContent = st.title;
      expBody.textContent = st.body || st.sub || '';
      expCta.innerHTML = st.href
        ? `<a href="${PB.esc(st.href)}" class="btn btn-primary btn-sm">${PB.esc(st.ctaLabel || 'Read Full Guide')} →</a>`
        : '';
      shell.classList.add('is-expanded');
      expanded.setAttribute('aria-hidden', 'false');
    }

    function close() {
      shell.classList.remove('is-expanded');
      expanded.setAttribute('aria-hidden', 'true');
    }

    shell.addEventListener('click', e => {
      const card = e.target.closest('[data-story-open]');
      if (card) { open(+card.dataset.storyOpen); return; }
      if (e.target.closest('[data-story-close]')) close();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && shell.classList.contains('is-expanded')) close();
    });
    return { open, close };
  };

  /* ---------- 2. Percival-Style Editorial Lookbook Slider (Fashion) ---------- */
  PB.initLookbookSlider = function (hostId, slides) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(slides) || !slides.length) return null;
    let idx = 0;
    let selSize = (slides[0].sizes && slides[0].sizes[1]) || (slides[0].sizes && slides[0].sizes[0]) || 'M';

    host.innerHTML = `
      <div class="pb-lb-wrap" role="region" aria-label="Editorial fashion lookbook slider">
        <div class="pb-lb-watermark" id="${hostId}-wm" aria-hidden="true"></div>
        <div class="pb-lb-grid">
          <div class="pb-lb-sizes" id="${hostId}-sizes" aria-label="Select size"></div>
          <div class="pb-lb-copy" id="${hostId}-copy">
            <span class="pb-lb-brand" id="${hostId}-brand"></span>
            <h2 class="pb-lb-title" id="${hostId}-title"></h2>
            <p class="pb-lb-desc" id="${hostId}-desc"></p>
            <span class="pb-lb-price-pill price-data" id="${hostId}-price"></span>
            <div class="pb-lb-actions">
              <a href="#" class="btn btn-primary btn-sm" id="${hostId}-tryon">${PB.icon('hanger')} AI Fitting Room</a>
              <a href="#" class="btn btn-outline btn-sm" id="${hostId}-view">View Details</a>
            </div>
          </div>
          <div class="pb-lb-stage">
            <img id="${hostId}-img" class="pb-lb-portrait" src="" alt="">
          </div>
          <div class="pb-lb-thumbs" id="${hostId}-thumbs"></div>
        </div>
        <div class="pb-lb-footer">
          <div class="pb-lb-swatch-bar" id="${hostId}-bar">
            <span id="${hostId}-num">01</span>
            <span class="pb-lb-swatch-line" aria-hidden="true"></span>
            <span>${String(slides.length).padStart(2, '0')}</span>
            <span id="${hostId}-swatch-name" style="margin-left:0.5rem"></span>
          </div>
          <div class="pb-lb-arrows">
            <button type="button" class="pb-lb-arrow" data-lb-prev aria-label="Previous look">←</button>
            <button type="button" class="pb-lb-arrow" data-lb-next aria-label="Next look">→</button>
          </div>
        </div>
      </div>
    `;

    const wm = PB.qs('#' + hostId + '-wm');
    const sizesEl = PB.qs('#' + hostId + '-sizes');
    const copyEl = PB.qs('#' + hostId + '-copy');
    const brandEl = PB.qs('#' + hostId + '-brand');
    const titleEl = PB.qs('#' + hostId + '-title');
    const descEl = PB.qs('#' + hostId + '-desc');
    const priceEl = PB.qs('#' + hostId + '-price');
    const tryonEl = PB.qs('#' + hostId + '-tryon');
    const viewEl = PB.qs('#' + hostId + '-view');
    const imgEl = PB.qs('#' + hostId + '-img');
    const thumbsEl = PB.qs('#' + hostId + '-thumbs');
    const barEl = PB.qs('#' + hostId + '-bar');
    const numEl = PB.qs('#' + hostId + '-num');
    const swNameEl = PB.qs('#' + hostId + '-swatch-name');

    thumbsEl.innerHTML = slides.map((s, i) =>
      `<button type="button" class="pb-lb-thumb ${i === 0 ? 'is-active' : ''}" data-lb-go="${i}" aria-label="View ${PB.esc(s.title)}"><img src="${PB.asset(s.image)}" alt="${PB.esc(s.title)}"></button>`
    ).join('');

    function paintSizes(list) {
      const szList = list && list.length ? list : ['XS', 'S', 'M', 'L', 'XL'];
      if (!szList.includes(selSize)) selSize = szList[0];
      sizesEl.innerHTML = szList.map(sz =>
        `<button type="button" class="pb-lb-size-btn ${sz === selSize ? 'is-active' : ''}" data-lb-size="${PB.esc(sz)}">${PB.esc(sz)}</button>`
      ).join('');
    }

    function apply(s) {
      wm.textContent = s.watermark || 'Fashion Edit';
      brandEl.textContent = s.brand || 'PRIMEBAZAAR';
      titleEl.textContent = s.title;
      descEl.textContent = s.desc || '';
      priceEl.textContent = s.priceText || '';
      imgEl.src = PB.asset(s.image);
      imgEl.alt = s.title;
      tryonEl.hidden = s.isOutfit !== true;
      tryonEl.href = s.tryonHref || '#';
      viewEl.href = s.viewHref || '#';
      barEl.style.backgroundColor = s.barColor || '#2E465E';
      numEl.textContent = String(idx + 1).padStart(2, '0');
      swNameEl.textContent = s.swatchName || '';
      paintSizes(s.sizes);
      PB.qsa('.pb-lb-thumb', thumbsEl).forEach((t, i) => t.classList.toggle('is-active', i === idx));
    }

    function go(nextIdx) {
      const target = ((nextIdx % slides.length) + slides.length) % slides.length;
      if (target === idx) return;
      const dir = target > idx ? 1 : -1;
      idx = target;
      copyEl.classList.add('is-swapping');
      imgEl.classList.add('is-swapping');
      wm.style.transform = `translate(calc(-50% + ${dir * -28}px), -62%)`;
      setTimeout(() => {
        apply(slides[idx]);
        copyEl.classList.remove('is-swapping');
        imgEl.classList.remove('is-swapping');
        wm.style.transform = 'translate(-50%, -62%)';
      }, PB.prefersReducedMotion() ? 60 : 280);
    }

    const wrap = PB.qs('.pb-lb-wrap', host);
    wrap.addEventListener('click', e => {
      if (e.target.closest('[data-lb-prev]')) { go(idx - 1); return; }
      if (e.target.closest('[data-lb-next]')) { go(idx + 1); return; }
      const th = e.target.closest('[data-lb-go]');
      if (th) { go(+th.dataset.lbGo); return; }
      const sz = e.target.closest('[data-lb-size]');
      if (sz) {
        selSize = sz.dataset.lbSize;
        PB.qsa('.pb-lb-size-btn', sizesEl).forEach(b => b.classList.toggle('is-active', b === sz));
      }
    });

    apply(slides[0]);
    return { go };
  };

  /* ---------- 3. Rising Center-Stack → Fanned Card Spread (Collections) ---------- */
  PB.initFannedDeck = function (hostId, cards, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(cards) || !cards.length) return null;
    const o = opts || {};
    const mid = (cards.length - 1) / 2;

    const cardMarkup = cards.map((c, i) => {
      const offset = i - mid;
      const spreadX = Math.round(offset * (cards.length >= 6 ? 156 : 168));
      const dropY = Math.round(Math.abs(offset) * Math.abs(offset) * 7.5);
      const rot = +(offset * (cards.length >= 6 ? 3.8 : 4.6)).toFixed(1);
      const delay = Math.round(Math.abs(offset) * 85);
      const z = Math.round(10 - Math.abs(offset));
      return `
        <a href="${PB.esc(c.href || '#')}" class="pb-fan-card"
          style="--fan-x:${spreadX}px;--fan-y:${dropY}px;--fan-rot:${rot}deg;--fan-delay:${delay}ms;--fan-z:${z}">
          <img src="${PB.asset(c.image)}" alt="${PB.esc(c.label)}" loading="lazy">
          <span class="pb-fan-chip">${PB.esc(c.label)}</span>
        </a>`;
    }).join('');

    host.classList.add('pb-fan-section');
    host.innerHTML = `
      <div class="container">
        <span class="pb-fan-title-mask">
          <span class="pb-fan-eyebrow-line">${PB.esc(o.eyebrow || 'The Ultimate')}</span>
        </span>
        <span class="pb-fan-title-mask">
          <h2 class="pb-fan-big-title">${PB.esc(o.title || 'COLLECTIONS')}</h2>
        </span>
        <div class="pb-fan-stage">${cardMarkup}</div>
        ${o.sub ? `<p class="pb-fan-sub">${PB.esc(o.sub)}</p>` : ''}
        <div class="pb-fan-cta-wrap">
          <a href="${PB.esc(o.ctaHref || 'pages/shop.html')}" class="btn btn-primary btn-sm">${PB.esc(o.ctaLabel || 'Explore All')} →</a>
          <button type="button" class="btn btn-outline btn-sm" data-fan-replay aria-label="Replay fan animation">↻ Replay</button>
        </div>
      </div>
    `;

    const replayBtn = PB.qs('[data-fan-replay]', host);
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        host.classList.remove('is-fanned');
        void host.offsetWidth;
        setTimeout(() => host.classList.add('is-fanned'), 80);
      });
    }

    if (!('IntersectionObserver' in window) || PB.prefersReducedMotion()) {
      host.classList.add('is-fanned');
    } else {
      const io = new IntersectionObserver(entries => {
        if (entries.some(en => en.isIntersecting)) {
          host.classList.add('is-fanned');
          io.disconnect();
        }
      }, { threshold: 0.2 });
      io.observe(host);
    }
    return { replay: () => replayBtn && replayBtn.click() };
  };

  /* ---------- Curved Panoramic Showcase (Cloth. layout) ---------- */
  PB.initCurvedShowcase = function (hostId, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !opts || !Array.isArray(opts.cards) || !opts.cards.length) return null;
    const sealId = `${hostId}-seal-path`;
    const sealText = opts.sealText || 'BEST DESIGN • TRUSTED QUALITY • ';
    const cards = opts.cards.slice(0, 4);
    const avatars = opts.avatars || ['AK', 'PS', 'VD'];

    host.classList.add('pb-arc-showcase');
    host.innerHTML = `
      <div class="pb-arc-head">
        ${opts.breadcrumbHtml || ''}
        <h2 class="pb-arc-title pb-curtain-title">
          ${PB.esc(opts.title || 'Express Your Identity')}
          ${opts.lightLine ? `<span class="heading-light">${PB.esc(opts.lightLine)}</span>` : ''}
        </h2>
        ${opts.sub ? `<p class="pb-arc-sub">${PB.esc(opts.sub)}</p>` : ''}
      </div>

      <div class="pb-arc-ribbon">
        <svg class="pb-arc-curve is-top" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 L1440,0 L1440,14 Q720,88 0,14 Z" fill="#FFFFFF"/>
        </svg>
        <div class="pb-arc-grid">
          ${cards.map(c => `
            <a href="${PB.esc(c.href || '#')}" class="pb-arc-card" aria-label="${PB.esc(c.label || '')}">
              <img src="${PB.asset(c.image)}" alt="${PB.esc(c.alt || c.label || '')}" loading="lazy">
              ${c.label ? `<span class="pb-arc-card-label">${PB.esc(c.label)}</span>` : ''}
            </a>
          `).join('')}
        </div>
        <svg class="pb-arc-curve is-bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,80 L1440,80 L1440,66 Q720,-8 0,66 Z" fill="#FFFFFF"/>
        </svg>
      </div>

      <div class="container pb-arc-foot">
        <a href="${PB.esc(opts.statHref || 'reviews.html')}" class="pb-arc-reviews">
          <span class="pb-arc-avatars" aria-hidden="true">
            ${avatars.map(init => `<span class="pb-arc-avatar">${PB.esc(init)}</span>`).join('')}
          </span>
          <span>
            <strong>${PB.esc(opts.statValue || '3K+ Reviews')}</strong>
            <span>${PB.esc(opts.statLabel || 'Customers are satisfied')}</span>
          </span>
        </a>

        <a href="${PB.esc(opts.scrollTarget || '#main-content')}" class="pb-arc-explore">
          <span>${PB.esc(opts.exploreLabel || 'Explore More')}</span>
          <span class="pb-arc-down-btn" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </span>
        </a>

        <div class="pb-arc-seal-wrap" aria-hidden="true">
          <svg class="pb-arc-seal" viewBox="0 0 100 100">
            <defs>
              <path id="${sealId}" d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"/>
            </defs>
            <text><textPath href="#${sealId}" startOffset="0%">${PB.esc(sealText)}</textPath></text>
          </svg>
          <span class="pb-arc-seal-dot"></span>
        </div>
      </div>
    `;
    return host;
  };



  /* ---------- 1. Floating Rail Pop-Out Deck + Animated Bar Chart ---------- */
  PB.initRailWidget = function (hostId, items) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(items) || !items.length) return null;
    let idx = 0;

    host.innerHTML = `
      <div class="pb-rail-widget" role="region" aria-label="Interactive help & stats selector">
        <div class="pb-rail-nav" role="tablist">
          ${items.map((it, i) => `
            <button type="button" class="pb-rail-btn ${i === 0 ? 'is-active' : ''}" role="tab"
              aria-selected="${i === 0}" data-rail-go="${i}" aria-label="${PB.esc(it.tabLabel || it.title)}" title="${PB.esc(it.tabLabel || it.title)}">
              ${PB.icon(it.icon || 'info')}
            </button>
          `).join('')}
        </div>
        <div class="pb-rail-card">
          <div class="pb-rail-left" id="${hostId}-left">
            <div class="pb-rail-pop-visual" id="${hostId}-pop">${PB.icon(items[0].icon || 'info')}</div>
            <div>
              <div class="pb-rail-metric-label" id="${hostId}-mlabel">${PB.esc(items[0].metricLabel || '')}</div>
              <div class="pb-rail-metric-val price-data" id="${hostId}-mval">${PB.esc(items[0].metricValue || '')}</div>
            </div>
            <div class="pb-rail-bars" id="${hostId}-bars" aria-hidden="true"></div>
          </div>
          <div class="pb-rail-right">
            <div class="pb-rail-roll" id="${hostId}-roll">
              <div class="pb-rail-meta-row">
                <span class="pb-rail-pill" id="${hostId}-badge"></span>
                <span class="text-xs muted" id="${hostId}-submeta"></span>
              </div>
              <h3 class="display-md" id="${hostId}-title" style="font-size:1.55rem"></h3>
              <p class="text-sm muted" id="${hostId}-desc" style="max-width:48ch;line-height:1.6"></p>
              <div class="flex flex-wrap gap-2 mt-2" id="${hostId}-cta"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const leftEl = PB.qs('#' + hostId + '-left');
    const popEl = PB.qs('#' + hostId + '-pop');
    const mLabel = PB.qs('#' + hostId + '-mlabel');
    const mVal = PB.qs('#' + hostId + '-mval');
    const barsEl = PB.qs('#' + hostId + '-bars');
    const rollEl = PB.qs('#' + hostId + '-roll');
    const badgeEl = PB.qs('#' + hostId + '-badge');
    const subMeta = PB.qs('#' + hostId + '-submeta');
    const titleEl = PB.qs('#' + hostId + '-title');
    const descEl = PB.qs('#' + hostId + '-desc');
    const ctaEl = PB.qs('#' + hostId + '-cta');

    function paint(it) {
      popEl.innerHTML = PB.icon(it.icon || 'info');
      mLabel.textContent = it.metricLabel || '';
      mVal.textContent = it.metricValue || '';
      const bars = Array.isArray(it.bars) ? it.bars : [0.4, 0.7, 0.9, 0.65, 0.8, 0.55];
      const labels = Array.isArray(it.barLabels) ? it.barLabels : ['M', 'T', 'W', 'T', 'F', 'S'];
      const peak = Math.max(...bars);
      barsEl.innerHTML = bars.map((v, i) => `
        <div class="pb-rail-bar-col">
          <span class="pb-rail-bar ${v === peak ? 'is-peak' : ''}" style="--bar-h:${Math.max(0.18, Math.min(1, v))};--bar-i:${i}"></span>
          <span>${PB.esc(labels[i] || '')}</span>
        </div>
      `).join('');
      badgeEl.textContent = it.badge || '';
      subMeta.textContent = it.subMeta || '';
      titleEl.textContent = it.title || '';
      descEl.textContent = it.desc || '';
      ctaEl.innerHTML = it.href
        ? `<a href="${PB.esc(it.href)}" class="btn btn-primary btn-sm">${PB.esc(it.ctaLabel || 'Open')} →</a>`
        : '';
      PB.qsa('[data-rail-go]', host).forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
    }

    function go(nextIdx) {
      const t = ((nextIdx % items.length) + items.length) % items.length;
      if (t === idx) return;
      idx = t;
      leftEl.classList.add('is-swapping');
      rollEl.classList.add('is-swapping');
      setTimeout(() => {
        paint(items[idx]);
        leftEl.classList.remove('is-swapping');
        rollEl.classList.remove('is-swapping');
      }, PB.prefersReducedMotion() ? 40 : 210);
    }

    host.addEventListener('click', e => {
      const btn = e.target.closest('[data-rail-go]');
      if (btn) go(+btn.dataset.railGo);
    });

    paint(items[0]);
    return { go };
  };

  /* ---------- 2. Conveyor Queue Spotlight Carousel ("World of plants") ---------- */
  PB.initConveyorCarousel = function (hostId, items, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(items) || !items.length) return null;
    const o = opts || {};
    let queue = items.slice(0, 5);
    let paused = false;
    let timerId = null;

    host.classList.add('pb-cv-section');
    host.innerHTML = `
      <div class="container">
        <div class="pb-cv-head">
          <div>
            <span class="eyebrow"><span class="eyebrow-dot"></span> ${PB.esc(o.eyebrow || 'Curated Queue')}</span>
            <h2 class="display-lg mt-2" style="margin:0.35rem 0 0">${PB.esc(o.title || 'Top Picks')}</h2>
          </div>
          <p class="pb-cv-sub">${PB.esc(o.sub || 'Click any card in the queue to glide it into the main spotlight.')}</p>
          <div class="pb-cv-controls">
            <button type="button" class="icon-btn" data-cv-prev aria-label="Previous pick">←</button>
            <button type="button" class="icon-btn" data-cv-next aria-label="Next pick">→</button>
          </div>
        </div>
        <span class="pb-cv-label">${PB.esc(o.queueLabel || 'Top 5 of the week')}</span>
        <div class="pb-cv-rail" id="${hostId}-rail"></div>
      </div>
    `;

    const rail = PB.qs('#' + hostId + '-rail');

    function render() {
      rail.innerHTML = queue.map((it, i) => `
        <div class="pb-cv-card ${i === 0 ? 'is-lead' : ''}" data-cv-idx="${i}" role="${i === 0 ? 'article' : 'button'}" tabindex="0" aria-label="${PB.esc(it.title)}">
          <div class="pb-cv-img-wrap">
            <img src="${PB.asset(it.image)}" alt="${PB.esc(it.title)}" loading="lazy">
          </div>
          <div class="pb-cv-title">${PB.esc(it.title)}</div>
          <div class="pb-cv-extra">
            <p class="pb-cv-desc">${PB.esc(it.desc || '')}</p>
            <a href="${PB.esc(it.href || '#')}" class="pb-cv-link">${PB.esc(it.ctaLabel || 'Know more')} →</a>
          </div>
        </div>
      `).join('');
    }

    function advance(steps) {
      const n = ((steps % queue.length) + queue.length) % queue.length;
      if (!n) return;
      queue = queue.slice(n).concat(queue.slice(0, n));
      render();
    }

    function restart() {
      if (timerId) clearInterval(timerId);
      if (queue.length <= 1 || PB.prefersReducedMotion()) return;
      timerId = setInterval(() => { if (!paused) advance(1); }, Number(o.intervalMs) || 4400);
    }

    host.addEventListener('click', e => {
      if (e.target.closest('[data-cv-prev]')) { advance(-1); restart(); return; }
      if (e.target.closest('[data-cv-next]')) { advance(1); restart(); return; }
      if (e.target.closest('.pb-cv-link')) return;
      const card = e.target.closest('[data-cv-idx]');
      if (card) {
        const i = +card.dataset.cvIdx;
        if (i > 0) { advance(i); restart(); }
      }
    });
    host.addEventListener('keydown', e => {
      const card = e.target.closest && e.target.closest('[data-cv-idx]');
      if (card && (e.key === 'Enter' || e.key === ' ')) {
        const i = +card.dataset.cvIdx;
        if (i > 0) { e.preventDefault(); advance(i); restart(); }
      }
    });
    host.addEventListener('mouseenter', () => { paused = true; });
    host.addEventListener('mouseleave', () => { paused = false; });

    render();
    restart();
    return { advance };
  };

  /* ---------- 1. "arch"-Style Split Vertical Accordion ---------- */
  PB.initSplitAccordion = function (hostId, panels) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(panels) || !panels.length) return null;
    let activeIdx = 0;

    host.innerHTML = `
      <div class="pb-split-acc" role="region" aria-label="Interactive category showcase">
        ${panels.map((p, i) => `
          <a href="${PB.esc(p.href || '#')}" class="pb-split-panel ${p.isLight ? 'is-light' : ''} ${p.isCutout ? 'is-cutout' : ''} ${i === 0 ? 'is-active' : ''}"
            data-split-idx="${i}" style="--panel-bg:${p.bg || '#3B5666'}">
            <div class="pb-split-media">
              <img src="${PB.asset(p.image)}" alt="${PB.esc(p.title)}" loading="lazy">
            </div>
            <span class="pb-split-scrim" aria-hidden="true"></span>
            <div class="pb-split-info">
              <div style="min-width:0">
                ${p.eyebrow ? `<span class="pb-split-eyebrow">${PB.esc(p.eyebrow)}</span>` : ''}
                <div class="pb-split-title">${PB.esc(p.title)}</div>
                ${p.sub ? `<div class="pb-split-sub">${PB.esc(p.sub)}</div>` : ''}
              </div>
              <span class="pb-split-go" aria-hidden="true">→</span>
            </div>
          </a>
        `).join('')}
      </div>
    `;

    const els = PB.qsa('.pb-split-panel', host);
    function activate(i) {
      activeIdx = i;
      els.forEach((el, k) => el.classList.toggle('is-active', k === i));
    }

    host.addEventListener('mouseover', e => {
      const p = e.target.closest('[data-split-idx]');
      if (p) activate(+p.dataset.splitIdx);
    });
    host.addEventListener('focusin', e => {
      const p = e.target.closest('[data-split-idx]');
      if (p) activate(+p.dataset.splitIdx);
    });
    host.addEventListener('click', e => {
      const p = e.target.closest('[data-split-idx]');
      if (!p) return;
      const i = +p.dataset.splitIdx;
      if (i !== activeIdx && window.matchMedia && window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        activate(i);
      }
    });
    return { activate };
  };

  /* ---------- 2. "Tropicana"-Style How It Works Floating Cards ---------- */
  PB.initHowItWorks = function (hostId) {
    const host = PB.qs('#' + hostId);
    if (!host) return null;
    const rows = [
      { init: 'AK', name: 'Ananya Krishnan', sub: 'Knit Set · Shipped' },
      { init: 'PS', name: 'Priya Sundaram', sub: 'ANC Audio · Packed' },
      { init: 'VD', name: 'Vikram Deshmukh', sub: 'Highland Coffee · Delivered' }
    ];
    const barHeights = [44, 72, 92, 56, 84, 66, 78];
    const barDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    host.innerHTML = `
      <div class="pb-hiw-grid">
        <div class="pb-hiw-card">
          <div>
            <span class="badge badge-blue">Step 01</span>
            <h3 style="font-family:var(--font-display);font-weight:700;margin-top:0.5rem">Choose &amp; track calmly</h3>
            <p class="text-xs muted mt-2">Orders highlight in real time inside your synchronized demo tracker.</p>
          </div>
          <div class="pb-hiw-orders" id="${hostId}-orders">
            ${rows.map((r, i) => `
              <div class="pb-hiw-order-row ${i === 1 ? 'is-lit' : ''}" data-hiw-row="${i}">
                <span class="pb-hiw-dot-av">${r.init}</span>
                <div><strong style="display:block">${r.name}</strong><span style="opacity:0.75">${r.sub}</span></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pb-hiw-card">
          <div>
            <span class="badge badge-blue">Step 02</span>
            <h3 style="font-family:var(--font-display);font-weight:700;margin-top:0.5rem">Live activity snapshot</h3>
            <p class="text-xs muted mt-2">Smooth dispatch rhythm across six curated shopping departments.</p>
          </div>
          <div class="pb-mini-stats-bars" aria-hidden="true">
            ${barHeights.map((h, i) => `
              <div class="pb-mini-stats-col">
                <span class="pb-mini-stats-bar ${i === 2 || i === 4 ? 'is-accent' : ''}" style="--sb-h:${h};--sb-i:${i};height:${h}%"></span>
                <span>${barDays[i]}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pb-hiw-card">
          <div>
            <span class="badge badge-blue">Step 03</span>
            <h3 style="font-family:var(--font-display);font-weight:700;margin-top:0.5rem">Seamless storefront</h3>
            <p class="text-xs muted mt-2">180+ items, instant search, wishlist sync and outfit-only try-on.</p>
          </div>
          <div class="pb-hiw-bento" aria-hidden="true">
            <div class="pb-hiw-tile"><strong>180+</strong><span>Curated items</span></div>
            <div class="pb-hiw-tile"><strong>4.8★</strong><span>Demo ratings</span></div>
            <div class="pb-hiw-tile"><strong>30d</strong><span>Fashion swaps</span></div>
            <div class="pb-hiw-tile"><strong>0%</strong><span>Hidden fees</span></div>
          </div>
        </div>
      </div>
    `;

    let lit = 1;
    const rowEls = PB.qsa('[data-hiw-row]', host);
    if (!PB.prefersReducedMotion() && rowEls.length) {
      setInterval(() => {
        lit = (lit + 1) % rowEls.length;
        rowEls.forEach((r, i) => r.classList.toggle('is-lit', i === lit));
      }, 2400);
    }
    return host;
  };



  /* ---------- 1. Live Search Preview Card ("Searching..." + Pop Card) ---------- */
  PB.initLiveSearchDemo = function (hostId, entries) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(entries) || !entries.length) return null;
    let idx = 0;

    host.innerHTML = `
      <div class="pb-lsearch-wrap" role="region" aria-label="Interactive quick search preview">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Instant Search</span>
          <h2 class="display-md mt-2" style="margin-top:0.45rem">Try searching your favourite essential</h2>
          <p class="text-sm muted mt-2">Every category stays synced — type a keyword or press <strong>Ctrl+K</strong> from any page to jump straight to studio specs.</p>
          <div class="flex flex-wrap gap-2 mt-4">
            <button type="button" class="btn btn-primary btn-sm" data-open-search>${PB.icon('search')} Open Live Search</button>
            <a href="#cat-product-grid" class="btn btn-outline btn-sm">Browse Grid ↓</a>
          </div>
        </div>
        <div class="pb-lsearch-stage">
          <div class="pb-lsearch-box">
            <div class="pb-lsearch-input-fake">
              ${PB.icon('search')}
              <span id="${hostId}-term"></span>
              <span class="pb-lsearch-caret" aria-hidden="true"></span>
            </div>
            <div class="pb-lsearch-status-pill is-pulsing" id="${hostId}-pill">Searching…</div>
          </div>
          <a href="#" class="pb-lsearch-pop-card" id="${hostId}-card">
            <img id="${hostId}-img" src="" alt="">
            <strong style="font-family:var(--font-display);font-size:0.88rem" id="${hostId}-name"></strong>
            <span class="text-xs muted price-data" id="${hostId}-price"></span>
          </a>
        </div>
      </div>
    `;

    const termEl = PB.qs('#' + hostId + '-term');
    const pillEl = PB.qs('#' + hostId + '-pill');
    const cardEl = PB.qs('#' + hostId + '-card');
    const imgEl = PB.qs('#' + hostId + '-img');
    const nameEl = PB.qs('#' + hostId + '-name');
    const priceEl = PB.qs('#' + hostId + '-price');

    function show(i) {
      const e = entries[i];
      if (!e) return;
      termEl.textContent = e.query;
      pillEl.textContent = 'Searching…';
      pillEl.classList.add('is-pulsing');
      cardEl.classList.add('is-swapping');
      setTimeout(() => {
        cardEl.href = e.href || '#';
        imgEl.src = PB.asset(e.image);
        imgEl.alt = e.name;
        nameEl.textContent = e.name;
        priceEl.textContent = e.priceText || '';
        pillEl.textContent = 'Match Found ✓';
        pillEl.classList.remove('is-pulsing');
        cardEl.classList.remove('is-swapping');
      }, PB.prefersReducedMotion() ? 60 : 520);
    }

    show(0);
    if (!PB.prefersReducedMotion() && entries.length > 1) {
      setInterval(() => {
        idx = (idx + 1) % entries.length;
        show(idx);
      }, 3600);
    }
    return { show };
  };

  /* ---------- 2. Elevated Quote Spotlight ("Why people love our platform") ---------- */
  PB.initQuoteSpotlight = function (hostId, reviews) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(reviews) || !reviews.length) return null;
    let idx = 0;

    host.innerHTML = `
      <div class="pb-quote-wrap" role="region" aria-label="Featured customer quote">
        <div class="pb-quote-card" id="${hostId}-card">
          <span class="pb-quote-mark" aria-hidden="true">“</span>
          <div id="${hostId}-stars"></div>
          <p style="font-size:1.05rem;line-height:1.68;color:var(--color-black);font-weight:500" id="${hostId}-text"></p>
          <div>
            <strong style="display:block;font-family:var(--font-display)" id="${hostId}-author"></strong>
            <span class="text-xs muted" id="${hostId}-meta"></span>
          </div>
          <div class="pb-quote-nav">
            <button type="button" class="icon-btn" data-qs-prev aria-label="Previous quote">←</button>
            <button type="button" class="icon-btn" data-qs-next aria-label="Next quote">→</button>
            <span class="badge badge-blue" id="${hostId}-count">01 / ${String(reviews.length).padStart(2, '0')}</span>
          </div>
        </div>
        <div class="pb-quote-halo-stage">
          <div class="pb-quote-halo" id="${hostId}-halo">
            <span class="pb-quote-initials" id="${hostId}-init">AK</span>
            <span class="pb-quote-orb" aria-hidden="true">${PB.icon('star', 'is-filled')}</span>
          </div>
          <span class="text-xs muted" style="font-weight:600">Verified Demo Community Feedback</span>
        </div>
      </div>
    `;

    const cardEl = PB.qs('#' + hostId + '-card');
    const starsEl = PB.qs('#' + hostId + '-stars');
    const textEl = PB.qs('#' + hostId + '-text');
    const authEl = PB.qs('#' + hostId + '-author');
    const metaEl = PB.qs('#' + hostId + '-meta');
    const countEl = PB.qs('#' + hostId + '-count');
    const initEl = PB.qs('#' + hostId + '-init');

    function paint(r) {
      starsEl.innerHTML = PB.starsHtml(r.rating || 5);
      textEl.textContent = r.text || '';
      authEl.textContent = r.author || 'PrimeBazaar Shopper';
      metaEl.textContent = `${r.city || 'India'} · ${r.title || 'Verified Demo'}`;
      initEl.textContent = (r.author || 'PB').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
      countEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(reviews.length).padStart(2, '0')}`;
    }

    function go(nextIdx) {
      idx = ((nextIdx % reviews.length) + reviews.length) % reviews.length;
      cardEl.classList.add('is-swapping');
      setTimeout(() => {
        paint(reviews[idx]);
        cardEl.classList.remove('is-swapping');
      }, PB.prefersReducedMotion() ? 40 : 200);
    }

    host.addEventListener('click', e => {
      if (e.target.closest('[data-qs-prev]')) go(idx - 1);
      else if (e.target.closest('[data-qs-next]')) go(idx + 1);
    });

    paint(reviews[0]);
    return { go };
  };

  /* ---------- 3. Sculpted Soft-Blue Wave Newsletter CTA Band ---------- */
  PB.initWaveNewsletter = function (hostId, opts) {
    const host = PB.qs('#' + hostId);
    if (!host) return null;
    const o = opts || {};

    host.innerHTML = `
      <div class="pb-wave-cta">
        <span class="pb-wave-orb is-l" aria-hidden="true"></span>
        <span class="pb-wave-orb is-r" aria-hidden="true"></span>
        <div class="pb-wave-cta-content">
          <span class="badge badge-blue">${PB.esc(o.badge || 'Seasonal Drops')}</span>
          <h2 class="display-md">${PB.esc(o.title || 'Ready for curated everyday essentials?')}</h2>
          <p class="text-sm muted">${PB.esc(o.sub || 'Subscribe for new arrivals, calm buying guides and early access to promo codes.')}</p>
          <form class="pb-wave-form" id="${hostId}-form" novalidate>
            <label for="${hostId}-email" class="sr-only">Email address</label>
            <input id="${hostId}-email" type="email" placeholder="Enter your email address" required>
            <button type="submit" class="btn btn-primary btn-sm">${PB.esc(o.btnLabel || 'Subscribe')}</button>
          </form>
          <span class="text-xs muted" id="${hostId}-msg" style="min-height:1em"></span>
        </div>
        <svg class="pb-wave-svg" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,74 C240,140 520,8 820,66 C1080,116 1280,82 1440,36 L1440,140 L0,140 Z" fill="rgba(175,201,216,0.45)"/>
          <path d="M0,96 C320,30 620,142 960,86 C1200,48 1340,94 1440,70 L1440,140 L0,140 Z" fill="rgba(88,121,140,0.22)"/>
        </svg>
      </div>
    `;

    const form = PB.qs('#' + hostId + '-form');
    const inp = PB.qs('#' + hostId + '-email');
    const msg = PB.qs('#' + hostId + '-msg');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const val = inp.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg.textContent = 'Please enter a valid email address.';
          return;
        }
        PB.store.subscribeNewsletter(val);
        inp.value = '';
        msg.textContent = 'Subscribed locally! Watch for seasonal updates.';
        PB.toast('Subscribed to PrimeBazaar offers!');
      });
    }
    return host;
  };

  /* ---------- Curved Arch Ribbon Category Carousel ("AGREMEÀ" style) ---------- */
  PB.initCategoryArcCarousel = function (hostId) {
    const host = PB.qs('#' + hostId);
    if (!host) return null;
    const u = PB.pageUrl;
    const all = PB.store.getAllProducts();
    const cats = (PB.DATA && PB.DATA.categories) ? PB.DATA.categories : [];
    if (!cats.length) return null;

    let idx = 0;
    let paused = false;
    let timerId = null;
    let touchStartX = null;

    const pathId = `${hostId}-arch-path`;
    const ribbonText = '  •  CURATED  •  FASHION  •  ELECTRONICS  •  BEAUTY  •  HOME  •  GROCERY  •  SPORTS  •  PRIMEBAZAAR  ';

    host.className = 'pb-cat-arc-wrap';
    host.innerHTML = `
      <svg class="pb-cat-arc-ribbon-svg" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="${hostId}-arch-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#6B8CA0"/>
            <stop offset="50%" stop-color="#58798C"/>
            <stop offset="100%" stop-color="#8FAEC2"/>
          </linearGradient>
          <path id="${pathId}" d="M -160,260 Q 720,40 1600,260" fill="none"/>
        </defs>
        <path d="M -160,260 Q 720,40 1600,260" fill="none" stroke="url(#${hostId}-arch-grad)" stroke-width="112" stroke-linecap="round"/>
        <text class="pb-cat-arc-ribbon-text" dy="14">
          <textPath href="#${pathId}" startOffset="6%" id="${hostId}-marquee">${PB.esc(ribbonText)}</textPath>
        </text>
      </svg>

      <div class="pb-cat-arc-stage" role="region" aria-label="Rotating departments arch carousel">
        ${cats.map((c, i) => {
          const cnt = all.filter(p => p.category === c.id).length;
          return `
            <a href="${u(c.page)}" class="pb-cat-arc-card" data-arc-i="${i}" data-pos="back" aria-label="${PB.esc(c.name)} (${cnt} products)">
              <span class="pb-cat-arc-badge">Explore →</span>
              <img src="${PB.asset(c.image)}" alt="${PB.esc(c.name)}" loading="${i < 3 ? 'eager' : 'lazy'}">
              <div class="pb-cat-arc-card-body">
                <div class="pb-cat-arc-card-name">${PB.esc(c.name)}</div>
                <div class="pb-cat-arc-card-count">${cnt} products</div>
              </div>
            </a>`;
        }).join('')}
      </div>

      <div class="pb-cat-arc-foot">
        <button type="button" class="pb-cat-arc-arrow" data-arc-prev aria-label="Previous category">←</button>
        <div class="pb-cat-arc-dots">
          ${cats.map((c, i) => `<button type="button" class="pb-cat-arc-dot ${i === 0 ? 'is-active' : ''}" data-arc-go="${i}" aria-label="Show ${PB.esc(c.name)}"></button>`).join('')}
        </div>
        <a href="${u(cats[0].page)}" class="btn btn-primary btn-sm pb-cat-arc-cta" id="${hostId}-open">Open ${PB.esc(cats[0].shortName || cats[0].name)} →</a>
        <button type="button" class="pb-cat-arc-arrow" data-arc-next aria-label="Next category">→</button>
      </div>
    `;

    const cards = PB.qsa('.pb-cat-arc-card', host);
    const dots = PB.qsa('.pb-cat-arc-dot', host);
    const openBtn = PB.qs('#' + hostId + '-open');
    const marquee = PB.qs('#' + hostId + '-marquee');
    const n = cats.length;

    function posFor(i) {
      let d = (i - idx + n) % n;
      if (d > n / 2) d -= n;
      if (d === 0) return '0';
      if (d === -1) return '-1';
      if (d === 1) return '1';
      if (d === -2) return '-2';
      if (d === 2) return '2';
      return 'back';
    }

    function paint() {
      cards.forEach((c, i) => c.setAttribute('data-pos', posFor(i)));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      if (openBtn && cats[idx]) {
        openBtn.href = u(cats[idx].page);
        openBtn.textContent = `Open ${cats[idx].shortName || cats[idx].name} →`;
      }
      if (marquee) {
        const shift = ((idx * 6) % 24) - 8;
        marquee.setAttribute('startOffset', `${shift}%`);
      }
    }

    function go(nextIdx) {
      idx = ((nextIdx % n) + n) % n;
      paint();
      restart();
    }

    function restart() {
      if (timerId) clearInterval(timerId);
      if (n <= 1 || PB.prefersReducedMotion()) return;
      timerId = setInterval(() => { if (!paused) go(idx + 1); }, 3600);
    }

    host.addEventListener('click', e => {
      if (e.target.closest('[data-arc-prev]')) { go(idx - 1); return; }
      if (e.target.closest('[data-arc-next]')) { go(idx + 1); return; }
      const dot = e.target.closest('[data-arc-go]');
      if (dot) { go(+dot.dataset.arcGo); return; }
      const card = e.target.closest('[data-arc-i]');
      if (card) {
        const target = +card.dataset.arcI;
        if (target !== idx) {
          e.preventDefault();
          go(target);
        }
      }
    });

    host.addEventListener('mouseenter', () => { paused = true; });
    host.addEventListener('mouseleave', () => { paused = false; });
    host.addEventListener('touchstart', e => { touchStartX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    host.addEventListener('touchend', e => {
      if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 38) go(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });

    paint();
    restart();
    return { go };
  };

  /* ---------- Organic Blob + Rotating Circular Deal Showcase ("Smoothies" style) ---------- */
  PB.initBlobShowcase = function (hostId, slides) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(slides) || !slides.length) return null;
    let idx = 0;

    host.innerHTML = `
      <div class="pb-blob-card" id="${hostId}-card" role="region" aria-label="Featured seasonal deals showcase">
        <svg class="pb-blob-shape" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 L430,0 C390,90 480,150 450,260 C410,390 490,460 390,540 C290,610 120,560 0,600 Z"/>
        </svg>
        <span class="pb-blob-corner-arc" aria-hidden="true"></span>

        <div class="pb-blob-copy" id="${hostId}-copy">
          <span class="pb-blob-eyebrow" id="${hostId}-eye"></span>
          <h2 class="pb-blob-title" id="${hostId}-title"></h2>
          <p class="pb-blob-desc" id="${hostId}-desc"></p>
          <div class="pb-blob-price price-data" id="${hostId}-price"></div>
          <div class="pb-blob-thumbs" id="${hostId}-thumbs" role="tablist" aria-label="Choose featured deal">
            ${slides.map((s, i) => `
              <button type="button" class="pb-blob-thumb ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-blob-go="${i}" aria-label="${PB.esc(s.title)}">
                <img src="${PB.asset(s.thumb || s.image)}" alt="${PB.esc(s.alt || s.title)}">
              </button>
            `).join('')}
          </div>
          <div class="pb-blob-actions">
            <a href="#" class="btn btn-primary btn-sm" id="${hostId}-cta" style="background:#FFFFFF;color:#17191C">Shop Deal →</a>
            <button type="button" class="pb-blob-ghost-btn" id="${hostId}-sec" hidden></button>
            <a href="#" class="pb-blob-ghost-btn" id="${hostId}-seclink" style="display:inline-flex;align-items:center" hidden></a>
          </div>
        </div>

        <div class="pb-blob-stage" id="${hostId}-stage" title="Click for next featured deal" role="button" tabindex="0" aria-label="Cycle to next featured deal">
          <div class="pb-blob-disc" id="${hostId}-disc">
            <div class="pb-blob-disc-inner" id="${hostId}-disc-inner">
              <img id="${hostId}-img" src="" alt="">
            </div>
            <div class="pb-blob-badge" id="${hostId}-badge">
              <strong id="${hostId}-off">−25%</strong>
              <span>OFF</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const cardEl = PB.qs('#' + hostId + '-card');
    const copyEl = PB.qs('#' + hostId + '-copy');
    const eyeEl = PB.qs('#' + hostId + '-eye');
    const titleEl = PB.qs('#' + hostId + '-title');
    const descEl = PB.qs('#' + hostId + '-desc');
    const priceEl = PB.qs('#' + hostId + '-price');
    const ctaEl = PB.qs('#' + hostId + '-cta');
    const secBtn = PB.qs('#' + hostId + '-sec');
    const secLink = PB.qs('#' + hostId + '-seclink');
    const discEl = PB.qs('#' + hostId + '-disc');
    const discInner = PB.qs('#' + hostId + '-disc-inner');
    const imgEl = PB.qs('#' + hostId + '-img');
    const offEl = PB.qs('#' + hostId + '-off');
    const thumbsEl = PB.qs('#' + hostId + '-thumbs');

    function apply(s) {
      cardEl.style.setProperty('--blob-bg', s.bgColor || '#8AA9BC');
      cardEl.style.setProperty('--blob-fill', s.blobColor || '#3B5666');
      eyeEl.textContent = s.eyebrow || '';
      titleEl.textContent = s.title || '';
      descEl.textContent = s.desc || '';
      priceEl.innerHTML = `${PB.esc(s.price || '')}${s.mrp ? ` <del>${PB.esc(s.mrp)}</del>` : ''}`;
      ctaEl.textContent = s.primaryLabel || 'Shop Deal →';
      ctaEl.href = s.primaryHref || '#';

      if (s.secondaryCopy) {
        secBtn.hidden = false;
        secBtn.textContent = s.secondaryLabel || `Copy ${s.secondaryCopy}`;
        secBtn.dataset.blobCopy = s.secondaryCopy;
        secLink.hidden = true;
      } else if (s.secondaryHref) {
        secBtn.hidden = true;
        secLink.hidden = false;
        secLink.textContent = s.secondaryLabel || 'Learn More';
        secLink.href = s.secondaryHref;
      } else {
        secBtn.hidden = true;
        secLink.hidden = true;
      }

      discInner.classList.toggle('is-cutout', Boolean(s.isCutout));
      imgEl.src = PB.asset(s.image);
      imgEl.alt = s.alt || s.title || '';
      offEl.textContent = s.offLabel || '';

      PB.qsa('[data-blob-go]', thumbsEl).forEach((t, i) => {
        t.classList.toggle('is-active', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });
    }

    function go(nextIdx) {
      const target = ((nextIdx % slides.length) + slides.length) % slides.length;
      if (target === idx) return;
      idx = target;
      cardEl.classList.add('is-turning');
      copyEl.classList.add('is-swapping');
      discEl.classList.add('is-spinning');
      setTimeout(() => {
        apply(slides[idx]);
        copyEl.classList.remove('is-swapping');
        discEl.classList.remove('is-spinning');
        cardEl.classList.remove('is-turning');
      }, PB.prefersReducedMotion() ? 60 : 280);
    }

    host.addEventListener('click', e => {
      const th = e.target.closest('[data-blob-go]');
      if (th) { go(+th.dataset.blobGo); return; }
      if (e.target.closest('[data-blob-copy]')) {
        const code = e.target.closest('[data-blob-copy]').dataset.blobCopy;
        navigator.clipboard?.writeText(code).catch(() => {});
        PB.toast(`Copied coupon ${code}!`);
        return;
      }
      if (e.target.closest('#' + hostId + '-stage')) {
        go(idx + 1);
      }
    });
    const stageEl = PB.qs('#' + hostId + '-stage');
    if (stageEl) {
      stageEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(idx + 1); }
      });
    }

    apply(slides[0]);
    return { go };
  };

  /* ---------- Stadium Pill-Frame Dual-Layer Slider (exact Figma bezier 0.74,0,0.26,1) ---------- */
  PB.initPillFrameSlider = function (hostId, slides, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(slides) || !slides.length) return null;
    opts = opts || {};
    let idx = 0;
    let timer = null;
    let paused = false;
    let touchX = null;
    const count = slides.length;
    const intervalMs = opts.intervalMs || 0; // optional autoplay (0 = manual/gentle)

    const hTag = opts.headingTag === 'h1' ? 'h1' : 'h2';
    host.innerHTML = `
      <div class="pb-pf-shell" id="${hostId}-shell" role="region" aria-roledescription="carousel" aria-label="${PB.esc(opts.ariaLabel || 'Featured showcase carousel')}" tabindex="0">
        <!-- Layer 1: Full-width sliding color panel strip -->
        <div class="pb-pf-bg-strip" id="${hostId}-bg">
          ${slides.map(s => `
            <div class="pb-pf-bg-panel" style="--pf-bg:${s.bgColor || '#557285'};--pf-orb:${s.orbColor || 'rgba(255,255,255,0.12)'}">
              <span class="pb-pf-corner is-tl" aria-hidden="true"></span>
              <span class="pb-pf-corner is-br" aria-hidden="true"></span>
            </div>
          `).join('')}
        </div>

        <div class="container pb-pf-grid">
          <!-- Left typography stack -->
          <div class="pb-pf-copy" id="${hostId}-copy">
            ${opts.breadcrumbHtml || ''}
            <span class="pb-pf-eyebrow" id="${hostId}-eye"></span>
            <${hTag} class="pb-pf-title" id="${hostId}-title"></${hTag}>
            <p class="pb-pf-desc" id="${hostId}-desc"></p>
            <div class="pb-pf-actions">
              <a href="#" class="pb-pf-btn is-solid" id="${hostId}-primary">Shop Now</a>
              <a href="#" class="pb-pf-btn is-outline" id="${hostId}-secondary">See More</a>
            </div>
            <div class="pb-pf-dots" role="tablist" aria-label="Choose slide">
              ${slides.map((s, i) => `
                <button type="button" class="pb-pf-dot ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="${PB.esc(s.title)}" data-pf-go="${i}"></button>
              `).join('')}
            </div>
          </div>

          <!-- Center/Right Stadium Pill Aperture + Floating Product -->
          <div class="pb-pf-visual">
            <div class="pb-pf-oval" aria-hidden="true">
              <div class="pb-pf-oval-strip" id="${hostId}-oval">
                ${slides.map(s => `
                  <div class="pb-pf-oval-slide">
                    <img src="${PB.asset(s.backdrop || s.image)}" alt="">
                  </div>
                `).join('')}
              </div>
            </div>

            <a href="#" class="pb-pf-product" id="${hostId}-prod" aria-label="View featured product">
              <img id="${hostId}-prod-img" src="" alt="">
              <span class="pb-pf-price-pill price-data" id="${hostId}-price"></span>
            </a>
          </div>
        </div>

        <!-- Stacked vertical circular arrows (reference right rail) -->
        <div class="pb-pf-rail">
          <button type="button" class="pb-pf-arrow" data-pf-prev aria-label="Previous slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
          </button>
          <button type="button" class="pb-pf-arrow" data-pf-next aria-label="Next slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>
      </div>
    `;

    const shell = PB.qs('#' + hostId + '-shell');
    const bgStrip = PB.qs('#' + hostId + '-bg');
    const ovalStrip = PB.qs('#' + hostId + '-oval');
    const copyEl = PB.qs('#' + hostId + '-copy');
    const eyeEl = PB.qs('#' + hostId + '-eye');
    const titleEl = PB.qs('#' + hostId + '-title');
    const descEl = PB.qs('#' + hostId + '-desc');
    const primaryEl = PB.qs('#' + hostId + '-primary');
    const secondaryEl = PB.qs('#' + hostId + '-secondary');
    const prodEl = PB.qs('#' + hostId + '-prod');
    const prodImg = PB.qs('#' + hostId + '-prod-img');
    const priceEl = PB.qs('#' + hostId + '-price');

    function applyTextAndProduct(s) {
      eyeEl.textContent = s.eyebrow || '';
      titleEl.textContent = s.title || '';
      descEl.textContent = s.desc || '';
      primaryEl.textContent = s.primaryLabel || 'Shop Now';
      primaryEl.href = s.primaryHref || '#';
      secondaryEl.textContent = s.secondaryLabel || 'See More';
      secondaryEl.href = s.secondaryHref || '#cat-product-grid';
      prodEl.href = s.primaryHref || '#';
      prodEl.setAttribute('aria-label', s.title || 'View featured product');
      prodImg.src = PB.asset(s.image);
      prodImg.alt = s.alt || s.title || '';
      priceEl.textContent = s.priceBadge || '';
      priceEl.hidden = !s.priceBadge;
      PB.qsa('[data-pf-go]', shell).forEach((d, i) => {
        d.classList.toggle('is-active', i === idx);
        d.setAttribute('aria-selected', String(i === idx));
      });
    }

    function go(nextIdx) {
      const target = ((nextIdx % count) + count) % count;
      const changed = target !== idx;
      idx = target;
      bgStrip.style.transform = `translate3d(${-idx * 100}%, 0, 0)`;
      ovalStrip.style.transform = `translate3d(${-idx * 100}%, 0, 0)`;
      if (!changed) {
        applyTextAndProduct(slides[idx]);
        return;
      }
      copyEl.classList.add('is-swapping');
      prodEl.classList.add('is-swapping');
      const swapDelay = PB.prefersReducedMotion() ? 40 : 320;
      setTimeout(() => {
        applyTextAndProduct(slides[idx]);
        copyEl.classList.remove('is-swapping');
        prodEl.classList.remove('is-swapping');
      }, swapDelay);
      restart();
    }

    function restart() {
      if (timer) clearInterval(timer);
      if (!intervalMs || PB.prefersReducedMotion()) return;
      timer = setInterval(() => { if (!paused) go(idx + 1); }, intervalMs);
    }

    shell.addEventListener('click', e => {
      if (e.target.closest('[data-pf-prev]')) { go(idx - 1); return; }
      if (e.target.closest('[data-pf-next]')) { go(idx + 1); return; }
      const dot = e.target.closest('[data-pf-go]');
      if (dot) go(+dot.dataset.pfGo);
    });
    shell.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    });
    shell.addEventListener('mouseenter', () => { paused = true; });
    shell.addEventListener('mouseleave', () => { paused = false; });
    shell.addEventListener('touchstart', e => { touchX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    shell.addEventListener('touchend', e => {
      if (touchX === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });

    applyTextAndProduct(slides[0]);
    restart();
    return { go };
  };

  /* ---------- 3D Vertical Perspective Editorial Stack ("Urban Culture" layout) ---------- */
  PB.initPerspectiveStack = function (hostId, items, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(items) || !items.length) return null;
    opts = opts || {};
    const count = items.length;
    let idx = typeof opts.initialIndex === 'number' ? Math.max(0, Math.min(count - 1, opts.initialIndex)) : Math.floor(count / 2);
    let touchY = null;

    const fmtLines = (arr, fallback) => (Array.isArray(arr) && arr.length ? arr : fallback).map(l => `<span>${PB.esc(l)}</span>`).join('');
    const pad2 = n => String(n + 1).padStart(2, '0');

    host.innerHTML = `
      <div class="pb-vstack-band" id="${hostId}-wrap" role="region" aria-roledescription="carousel" aria-label="${PB.esc(opts.ariaLabel || 'Editorial showcase stack')}" tabindex="0">
        <div class="container pb-vstack-grid">
          <!-- Left Editorial Rail -->
          <div class="pb-vstack-rail is-left">
            <div class="pb-vstack-stamp">
              <span class="pb-vstack-rule" aria-hidden="true"></span>
              <div class="pb-vstack-micro">${fmtLines(opts.leftTop, ['STYLE', 'PLACES', 'STORIES', 'CRAFT'])}</div>
            </div>

            <div class="pb-vstack-info" id="${hostId}-info">
              <div class="pb-vstack-num" id="${hostId}-num">${pad2(idx)}</div>
              <span class="pb-vstack-rule" aria-hidden="true"></span>
              <h2 class="pb-vstack-title" id="${hostId}-title"></h2>
              <div class="pb-vstack-sub" id="${hostId}-sub"></div>
              <div class="pb-vstack-ctas">
                <a href="#" class="pb-vstack-cta is-solid" id="${hostId}-primary">Explore →</a>
                <a href="#" class="pb-vstack-cta is-ghost" id="${hostId}-secondary" hidden>Try On</a>
              </div>
              <div class="pb-vstack-nav">
                <button type="button" class="pb-vstack-arrow" data-vs-prev aria-label="Previous look">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
                </button>
                <button type="button" class="pb-vstack-arrow" data-vs-next aria-label="Next look">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Center 3D Perspective Vertical Card Stack -->
          <div class="pb-vstack-stage" id="${hostId}-stage">
            ${items.map((it, i) => `
              <button type="button" class="pb-vstack-card" data-vs-i="${i}" aria-label="${PB.esc(it.title)}">
                <img src="${PB.asset(it.image)}" alt="${PB.esc(it.alt || it.title)}">
                <span class="pb-vstack-card-tag price-data">${PB.esc(it.priceBadge || '')}</span>
              </button>
            `).join('')}
          </div>

          <!-- Right Editorial Rail -->
          <div class="pb-vstack-rail is-right">
            <div class="pb-vstack-stamp is-end">
              <div class="pb-vstack-micro">${fmtLines(opts.rightTop, ['EST.', '2026'])}</div>
              <span class="pb-vstack-rule" aria-hidden="true"></span>
            </div>

            <div class="pb-vstack-vertical-note">
              <span class="pb-vstack-vline" aria-hidden="true"></span>
              <div class="pb-vstack-micro is-spaced" id="${hostId}-note"></div>
            </div>

            <div class="pb-vstack-stamp is-end">
              <div class="pb-vstack-micro">${fmtLines(opts.rightBottom, ['LOOKS', 'MOVE', 'IDEAS', 'STAY'])}</div>
              <span class="pb-vstack-rule" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    `;

    const wrap = PB.qs('#' + hostId + '-wrap');
    const infoEl = PB.qs('#' + hostId + '-info');
    const numEl = PB.qs('#' + hostId + '-num');
    const titleEl = PB.qs('#' + hostId + '-title');
    const subEl = PB.qs('#' + hostId + '-sub');
    const primaryEl = PB.qs('#' + hostId + '-primary');
    const secondaryEl = PB.qs('#' + hostId + '-secondary');
    const noteEl = PB.qs('#' + hostId + '-note');
    const cards = PB.qsa('[data-vs-i]', wrap);

    function circularOffset(i) {
      let diff = i - idx;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      return diff;
    }

    function paint() {
      const active = items[idx];
      cards.forEach((c, i) => {
        const off = circularOffset(i);
        c.classList.toggle('is-active', off === 0);
        c.setAttribute('aria-current', off === 0 ? 'true' : 'false');
        if (off === 0) c.dataset.pos = '0';
        else if (off === -1) c.dataset.pos = '-1';
        else if (off === 1) c.dataset.pos = '1';
        else if (off === -2) c.dataset.pos = '-2';
        else if (off === 2) c.dataset.pos = '2';
        else c.dataset.pos = off < 0 ? 'hide-top' : 'hide-bot';
      });

      numEl.textContent = pad2(idx);
      titleEl.innerHTML = PB.esc(active.title || '').replace(/\n/g, '<br>');
      subEl.innerHTML = fmtLines(active.subtitleLines, ['CURATED', 'PRIMEBAZAAR', 'EDIT']);
      noteEl.innerHTML = fmtLines(active.noteLines || opts.centerNote, ['MORE', 'THAN', 'A', 'LOOK']);
      primaryEl.textContent = active.primaryLabel || 'View Details →';
      primaryEl.href = active.primaryHref || '#';
      if (active.secondaryHref) {
        secondaryEl.hidden = false;
        secondaryEl.textContent = active.secondaryLabel || 'Try On Outfit';
        secondaryEl.href = active.secondaryHref;
      } else {
        secondaryEl.hidden = true;
      }
    }

    function go(nextIdx) {
      const target = ((nextIdx % count) + count) % count;
      if (target === idx) return;
      idx = target;
      infoEl.classList.add('is-swapping');
      paint();
      setTimeout(() => infoEl.classList.remove('is-swapping'), PB.prefersReducedMotion() ? 40 : 260);
    }

    wrap.addEventListener('click', e => {
      if (e.target.closest('[data-vs-prev]')) { go(idx - 1); return; }
      if (e.target.closest('[data-vs-next]')) { go(idx + 1); return; }
      const card = e.target.closest('[data-vs-i]');
      if (card) {
        const target = +card.dataset.vsI;
        if (target === idx && items[idx].primaryHref) {
          window.location.href = items[idx].primaryHref;
        } else {
          go(target);
        }
      }
    });
    wrap.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    });
    wrap.addEventListener('touchstart', e => { touchY = e.touches && e.touches[0] ? e.touches[0].clientY : null; }, { passive: true });
    wrap.addEventListener('touchend', e => {
      if (touchY === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dy = e.changedTouches[0].clientY - touchY;
      touchY = null;
      if (Math.abs(dy) > 36) go(dy < 0 ? idx + 1 : idx - 1);
    }, { passive: true });

    paint();
    return { go };
  };

  /* ---------- Continuous Portrait Filmstrip Reel (reuses .groc-reel-* styles) ---------- */
  PB.initReelStrip = function (hostId, items, opts) {
    const host = PB.qs('#' + hostId);
    if (!host || !Array.isArray(items) || !items.length) return null;
    opts = opts || {};
    const dur = opts.durationSec ? ` style="animation-duration:${opts.durationSec}s"` : '';
    const cardHtml = (it, dup) => `
      <a class="groc-reel-card" href="${PB.esc(it.href || '#')}"${dup ? ' aria-hidden="true" tabindex="-1"' : ''}>
        <img src="${PB.asset(it.image)}" alt="${dup ? '' : PB.esc(it.alt || it.title)}" loading="lazy">
        <div class="groc-reel-meta">
          <strong>${PB.esc(it.title)}</strong>
          ${it.badge ? `<span class="price-data">${PB.esc(it.badge)}</span>` : ''}
        </div>
      </a>`;

    host.innerHTML = `
      <div class="groc-reel-stage" role="region" aria-label="${PB.esc(opts.ariaLabel || 'Curated product reel')}">
        <div class="groc-reel-fade is-left" aria-hidden="true"></div>
        <div class="groc-reel-fade is-right" aria-hidden="true"></div>
        <div class="groc-reel-track"${dur}>
          ${items.map(it => cardHtml(it, false)).join('')}
          ${items.map(it => cardHtml(it, true)).join('')}
        </div>
      </div>`;
    return host;
  };

  /* ---------- User-Friendly Categories Mega-Menu Interactions ---------- */
  PB.bindCategoriesMenu = function () {
    const wrap = PB.qs('#cat-menu-wrap');
    const trigger = PB.qs('#cat-menu-trigger');
    const menu = PB.qs('#cat-mega-menu');
    if (!wrap || !trigger || !menu || wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';

    let closeTimer = null;
    const setOpen = (open) => {
      wrap.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };
    const scheduleClose = () => {
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(() => setOpen(false), 160);
    };
    const cancelClose = () => {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    };

    wrap.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      cancelClose();
      setOpen(true);
    });
    wrap.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      scheduleClose();
    });
    wrap.addEventListener('focusin', () => { cancelClose(); setOpen(true); });
    wrap.addEventListener('focusout', (e) => {
      if (!wrap.contains(e.relatedTarget)) scheduleClose();
    });

    // Touch-friendly: first tap opens menu; second tap navigates to categories.html
    trigger.addEventListener('click', (e) => {
      const coarse = window.matchMedia && window.matchMedia('(hover: none)').matches;
      if (coarse && !wrap.classList.contains('is-open')) {
        e.preventDefault();
        setOpen(true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        setOpen(false);
        trigger.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (wrap.classList.contains('is-open') && !wrap.contains(e.target)) {
        setOpen(false);
      }
    });
  };

  /* ---------- Global Overlay Scroll Lock (prevents background scroll chaining) ---------- */
  PB.syncScrollLock = function () {
    const anyOpen = Boolean(document.querySelector(
      '#mobile-nav-drawer.is-open, #mini-cart-drawer.is-open, #search-overlay.is-open, #account-menu-wrap.is-open, #account-sheet.is-open, #filter-drawer.is-open'
    ));
    const html = document.documentElement;
    if (anyOpen) {
      if (!html.classList.contains('modal-open')) {
        const sb = Math.max(0, window.innerWidth - html.clientWidth);
        html.style.setProperty('--sb-comp', sb + 'px');
      }
      html.classList.add('modal-open');
      document.body.classList.add('modal-open');
    } else {
      html.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
      html.style.removeProperty('--sb-comp');
    }
  };

  PB.bindScrollGuard = function () {
    if (document.body.dataset.scrollGuard === '1') return;
    document.body.dataset.scrollGuard = '1';
    const SCROLLER_SEL = '.drawer-body, .search-results, .account-dropdown, .account-sheet, .modal-body';
    let lastTouchY = null;

    const canScroll = (el, dy) => {
      if (!el || el.scrollHeight <= el.clientHeight + 1) return false;
      if (dy < 0) return el.scrollTop > 0;
      if (dy > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      return true;
    };

    document.addEventListener('wheel', (e) => {
      if (!document.documentElement.classList.contains('modal-open')) return;
      const scroller = e.target.closest ? e.target.closest(SCROLLER_SEL) : null;
      if (!canScroll(scroller, e.deltaY)) e.preventDefault();
    }, { passive: false });

    document.addEventListener('touchstart', (e) => {
      lastTouchY = e.touches && e.touches[0] ? e.touches[0].clientY : null;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!document.documentElement.classList.contains('modal-open')) return;
      const curY = e.touches && e.touches[0] ? e.touches[0].clientY : lastTouchY;
      const dy = lastTouchY === null ? 0 : lastTouchY - curY; // >0 scrolls down
      lastTouchY = curY;
      const scroller = e.target.closest ? e.target.closest(SCROLLER_SEL) : null;
      if (!canScroll(scroller, dy)) e.preventDefault();
    }, { passive: false });

    window.addEventListener('pageshow', () => PB.syncScrollLock());
  };

  /* ---------- Boot Shared Shell ---------- */
  PB.initShell = function () {
    PB.renderHeader();
    PB.renderFooter();
    bindGlobalCardEvents();
    PB.bindScrollGuard();
    PB.store.subscribe(() => PB.syncHeaderCounts());
    PB.bindAccordions(document);
    PB.observeReveals();

    // Smooth page fade transition for internal page links
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (/\.html($|\?|#)/i.test(href)) {
        e.preventDefault();
        document.body.classList.add('nav-leaving');
        setTimeout(() => { window.location.href = href; }, 130);
      }
    });
  };
})(window);
