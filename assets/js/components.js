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

    const catLinks = (PB.DATA.categories || []).map(c => {
      const count = PB.store.getAllProducts().filter(p => p.category === c.id).length;
      return `<a class="nav-dropdown-item" href="${u(c.page)}">
        <span>${PB.esc(c.name)}</span>
        <span class="meta">${count} items</span>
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
          <button type="button" class="search-trigger" data-open-search aria-label="Search products">
            ${PB.icon('search')}
          </button>
          <a href="${u('index.html')}" class="brand-logo" aria-label="PrimeBazaar Home">
            <span class="brand-mark">${PB.icon('brand')}</span>
            <span>PrimeBazaar<span class="brand-dot">.</span></span>
          </a>
        </div>

        <nav class="primary-nav" aria-label="Primary Navigation">
          <a href="${u('index.html')}" class="nav-pill ${active === 'home' ? 'is-active' : ''}">Home</a>
          <div class="nav-dropdown-wrap">
            <a href="${u('categories.html')}" class="nav-pill ${active === 'categories' ? 'is-active' : ''}">
              Categories ${PB.icon('chevronDown')}
            </a>
            <div class="nav-dropdown" role="menu">
              ${catLinks}
              <hr class="divider" style="margin-block:0.45rem">
              <a class="nav-dropdown-item" href="${u('categories.html')}">
                <strong>Explore All 6 Categories</strong>
                ${PB.icon('arrowRight')}
              </a>
            </div>
          </div>
          <a href="${u('shop.html')}" class="nav-pill ${active === 'shop' ? 'is-active' : ''}">Shop</a>
          <a href="${u('offers.html')}" class="nav-pill ${active === 'offers' ? 'is-active' : ''}">Offers</a>
          <a href="${u('blog.html')}" class="nav-pill ${active === 'blog' ? 'is-active' : ''}">Guides</a>
          <a href="${u('about.html')}" class="nav-pill ${active === 'about' ? 'is-active' : ''}">About</a>
        </nav>

        <div class="header-actions">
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
              <a href="#" class="social-btn" aria-label="Twitter" data-social-demo>${PB.icon('twitter')}</a>
              <a href="#" class="social-btn" aria-label="YouTube" data-social-demo>${PB.icon('youtube')}</a>
              <a href="${u('contact.html')}" class="social-btn" aria-label="WhatsApp & Contact">${PB.icon('messageCircle')}</a>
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
    `;
    document.body.appendChild(wrap);

    const backdrop = PB.qs('#pb-backdrop');
    const menuDrawer = PB.qs('#mobile-nav-drawer');
    const cartDrawer = PB.qs('#mini-cart-drawer');
    const searchOverlay = PB.qs('#search-overlay');
    const searchInput = PB.qs('#global-search-input');

    function closeAll() {
      backdrop.classList.remove('is-open');
      menuDrawer.classList.remove('is-open');
      cartDrawer.classList.remove('is-open');
      searchOverlay.classList.remove('is-open');
      menuDrawer.setAttribute('aria-hidden', 'true');
      cartDrawer.setAttribute('aria-hidden', 'true');
      searchOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    PB.openMiniCart = function () {
      closeAll();
      PB.renderMiniCart();
      backdrop.classList.add('is-open');
      cartDrawer.classList.add('is-open');
      cartDrawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    PB.openSearch = function () {
      closeAll();
      renderSearchResults('');
      searchOverlay.classList.add('is-open');
      searchOverlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      setTimeout(() => searchInput.focus(), 60);
    };

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-menu]')) {
        closeAll();
        backdrop.classList.add('is-open');
        menuDrawer.classList.add('is-open');
        menuDrawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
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
    const dot = PB.qs('#account-status-dot');
    if (!drop) return;
    const u = PB.pageUrl;
    const user = PB.store.getState().user;
    if (dot) dot.style.display = user.isLoggedIn ? 'block' : 'none';

    if (user.isLoggedIn) {
      drop.innerHTML = `
        <div class="account-dropdown-head">
          <strong>${PB.esc(user.name)}</strong>
          <span>${PB.esc(user.email)}</span>
        </div>
        <a class="account-dropdown-item" href="${u('account.html')}" role="menuitem">${PB.icon('dashboard')} My Account Dashboard</a>
        <a class="account-dropdown-item" href="${u('account.html')}#orders" role="menuitem">${PB.icon('truck')} Orders &amp; Tracking</a>
        <a class="account-dropdown-item" href="${u('wishlist.html')}" role="menuitem">${PB.icon('heart')} Wishlist</a>
        <hr class="divider" style="margin-block:0.35rem">
        <button type="button" class="account-dropdown-item is-danger" data-header-logout role="menuitem">${PB.icon('logout')} Sign Out</button>
      `;
    } else {
      drop.innerHTML = `
        <div class="account-dropdown-head">
          <strong>Welcome to PrimeBazaar</strong>
          <span>Sign in or create an account (Demo UI)</span>
        </div>
        <div class="account-dropdown-actions">
          <a href="${u('login.html')}" class="btn btn-primary btn-sm btn-block" role="menuitem">Login</a>
          <a href="${u('signup.html')}" class="btn btn-blue btn-sm btn-block" role="menuitem">Sign Up / Create Account</a>
        </div>
        <a class="account-dropdown-item" href="${u('forgot-password.html')}" role="menuitem" style="margin-top:0.2rem;font-size:var(--fs-xs)">${PB.icon('key')} Forgot Password?</a>
        <a class="account-dropdown-item" href="${u('account.html')}#orders" role="menuitem" style="font-size:var(--fs-xs)">${PB.icon('package')} Orders &amp; Tracking</a>
      `;
    }
  };

  PB.bindAccountMenu = function () {
    const wrap = PB.qs('#account-menu-wrap');
    const btn = PB.qs('#account-menu-btn');
    if (!wrap || !btn) return;
    PB.renderAccountDropdown();

    function setOpen(open) {
      wrap.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }

    btn.addEventListener('click', e => {
      e.stopPropagation();
      setOpen(!wrap.classList.contains('is-open'));
    });

    wrap.addEventListener('click', e => {
      if (e.target.closest('[data-header-logout]')) {
        PB.store.logoutDemo();
        setOpen(false);
        PB.toast('Signed out of demo account.');
        if (document.body.dataset.page === 'account') {
          window.location.reload();
        }
      }
    });

    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) setOpen(false);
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
    const els = PB.qsa('.reveal:not(.is-visible)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => io.observe(el));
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
    if (!track) return;

    let index = 0;
    let paused = false;
    const cards = PB.qsa('.testimonial-card', track);

    function visibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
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

  /* ---------- Boot Shared Shell ---------- */
  PB.initShell = function () {
    PB.renderHeader();
    PB.renderFooter();
    bindGlobalCardEvents();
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
