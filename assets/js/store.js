/* ==========================================================================
   PrimeBazaar Client-Side Store (localStorage-synchronized state)
   Keeps Cart, Wishlist, Coupons, User Account, Addresses, Orders, Reviews,
   Enquiries, Support Tickets, Admin overrides & Fitting-Room outfit synced
   across ALL 14+ pages (root index.html & pages/*.html)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'primebazaar_state_v1';

  const DEFAULT_STATE = {
    cart: [], // [{ id, qty, size, color, variant }]
    wishlist: ['prod-fashion-01', 'prod-elec-01'],
    coupon: null, // coupon code string
    user: {
      isLoggedIn: false,
      name: 'Ananya Krishnan',
      email: 'ananya.demo@primebazaar.example',
      phone: '+91 98400 12345',
      tier: 'Prime Member (Demo)'
    },
    adminLoggedIn: false,
    addresses: [
      {
        id: 'addr-1',
        label: 'Home',
        name: 'Ananya Krishnan',
        phone: '+91 98400 12345',
        line1: '18 Cathedral Road, Gopalapuram',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pin: '600086',
        isDefault: true
      },
      {
        id: 'addr-2',
        label: 'Studio Office',
        name: 'Ananya Krishnan',
        phone: '+91 98400 12345',
        line1: '4th Floor, Tidal Park Annex, Taramani',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pin: '600113',
        isDefault: false
      }
    ],
    orders: [
      {
        id: 'PB-2026-8412',
        date: '2026-12-21',
        status: 'Shipped',
        step: 3, // 1 Placed, 2 Packed, 3 Shipped, 4 Delivered
        paymentMethod: 'UPI (Demo)',
        items: [
          { id: 'prod-fashion-02', qty: 1, size: 'M', color: 'Frost Blue', price: 3299 },
          { id: 'prod-elec-01', qty: 1, size: 'Standard', color: 'Slate / Silver', price: 8999 }
        ],
        subtotal: 12298,
        discount: 1230,
        shipping: 0,
        total: 11068,
        address: '18 Cathedral Road, Chennai 600086'
      },
      {
        id: 'PB-2026-7950',
        date: '2026-12-08',
        status: 'Delivered',
        step: 4,
        paymentMethod: 'Card (Demo)',
        items: [
          { id: 'prod-beauty-01', qty: 1, size: '30 ml', color: 'Clear', price: 1499 },
          { id: 'prod-groc-01', qty: 2, size: '250 g', color: 'Whole Bean', price: 649 }
        ],
        subtotal: 2797,
        discount: 0,
        shipping: 0,
        total: 2797,
        address: '18 Cathedral Road, Chennai 600086'
      }
    ],
    customReviews: [], // [{ id, productId, author, rating, title, text, date, verified }]
    supportTickets: [],
    enquiries: [],
    newsletterEmails: [],
    adminAddedProducts: [],
    adminProductOverrides: {}, // { [id]: { stock, price, active } }
    adminAddedOffers: [],
    fittingRoom: {
      params: { chest: 88, waist: 68, hips: 94, height: 168 },
      wornIds: ['prod-fashion-01', 'prod-fashion-03'],
      selectedId: 'prod-fashion-01',
      selections: {} // { [id]: { color, size } }
    },
    lastOrderId: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed, {
        user: Object.assign({}, DEFAULT_STATE.user, parsed.user || {}),
        fittingRoom: Object.assign({}, DEFAULT_STATE.fittingRoom, parsed.fittingRoom || {})
      });
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  let state = loadState();
  const listeners = new Set();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota errors */
    }
    listeners.forEach(fn => {
      try { fn(state); } catch (e) { /* noop */ }
    });
  }

  global.PB = global.PB || {};

  PB.store = {
    getState() { return state; },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    /* ---------- Catalog with Admin Overrides ---------- */
    getAllProducts() {
      const base = (PB.DATA && PB.DATA.products ? PB.DATA.products : []).map(p => {
        const ov = state.adminProductOverrides[p.id];
        return ov ? Object.assign({}, p, ov) : p;
      });
      const added = state.adminAddedProducts || [];
      return base.concat(added).filter(p => p.active !== false);
    },
    getProductById(id) {
      return this.getAllProducts().find(p => p.id === id) || null;
    },
    getOutfits() {
      return this.getAllProducts().filter(p => p.isOutfit === true);
    },

    /* ---------- Cart ---------- */
    addToCart(productId, opts = {}) {
      const prod = this.getProductById(productId);
      if (!prod) return false;
      if (!prod.inStock) {
        PB.toast && PB.toast(`${prod.name} is currently out of stock.`, 'error');
        return false;
      }
      const size = opts.size || (prod.sizes && prod.sizes[0]) || 'Standard';
      const color = opts.color || (prod.colors && prod.colors[0] ? prod.colors[0].name : 'Default');
      const qty = Math.max(1, parseInt(opts.qty || 1, 10));
      const existing = state.cart.find(i => i.id === productId && i.size === size && i.color === color);
      if (existing) {
        existing.qty = Math.min(10, existing.qty + qty);
      } else {
        state.cart.push({ id: productId, qty: Math.min(10, qty), size, color });
      }
      saveState();
      PB.bumpCount && PB.bumpCount('cart');
      if (!opts.silent && PB.toast) {
        PB.toast(`Added "${prod.name}" to your bag.`);
      }
      return true;
    },
    updateCartQty(index, delta) {
      if (!state.cart[index]) return;
      const next = state.cart[index].qty + delta;
      if (next <= 0) {
        state.cart.splice(index, 1);
      } else {
        state.cart[index].qty = Math.min(10, next);
      }
      saveState();
    },
    removeCartItem(index) {
      if (!state.cart[index]) return;
      state.cart.splice(index, 1);
      saveState();
    },
    clearCart() {
      state.cart = [];
      state.coupon = null;
      saveState();
    },
    getCartCount() {
      return state.cart.reduce((sum, i) => sum + i.qty, 0);
    },
    getCartTotals() {
      const items = state.cart.map((item, idx) => {
        const product = this.getProductById(item.id);
        return product ? Object.assign({}, item, { idx, product, lineTotal: product.price * item.qty, lineMrp: product.mrp * item.qty }) : null;
      }).filter(Boolean);

      const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
      const mrpTotal = items.reduce((s, i) => s + i.lineMrp, 0);
      const productDiscount = Math.max(0, mrpTotal - subtotal);

      let couponDiscount = 0;
      let appliedCoupon = null;
      if (state.coupon && PB.DATA && PB.DATA.coupons) {
        const c = PB.DATA.coupons.find(x => x.code.toUpperCase() === state.coupon.toUpperCase());
        if (c && subtotal >= c.minOrder) {
          appliedCoupon = c;
          couponDiscount = c.type === 'percent'
            ? Math.min(c.maxDiscount || 99999, Math.round(subtotal * (c.value / 100)))
            : c.value;
        }
      }

      const afterCoupon = Math.max(0, subtotal - couponDiscount);
      const shipping = afterCoupon === 0 ? 0 : (afterCoupon >= 1499 ? 0 : 99);
      const total = afterCoupon + shipping;
      return { items, subtotal, mrpTotal, productDiscount, couponDiscount, appliedCoupon, shipping, total };
    },
    applyCoupon(code) {
      const clean = (code || '').trim().toUpperCase();
      if (!clean) return { ok: false, message: 'Please enter a coupon code.' };
      const allCoupons = (PB.DATA.coupons || []).concat(state.adminAddedOffers || []);
      const found = allCoupons.find(c => c.code.toUpperCase() === clean);
      if (!found) return { ok: false, message: `Coupon "${clean}" is not recognized. Try PRIME10 or WELCOME200.` };
      const subtotal = this.getCartTotals().subtotal;
      if (subtotal < found.minOrder) {
        return { ok: false, message: `Minimum order of ${PB.formatPrice(found.minOrder)} required for ${clean}.` };
      }
      state.coupon = found.code;
      saveState();
      return { ok: true, message: `Coupon ${found.code} applied! ${found.desc}` };
    },
    removeCoupon() {
      state.coupon = null;
      saveState();
    },

    /* ---------- Wishlist ---------- */
    toggleWishlist(productId) {
      const idx = state.wishlist.indexOf(productId);
      const prod = this.getProductById(productId);
      let added = false;
      if (idx === -1) {
        state.wishlist.push(productId);
        added = true;
        if (prod && PB.toast) PB.toast(`Saved "${prod.name}" to wishlist.`);
      } else {
        state.wishlist.splice(idx, 1);
        if (prod && PB.toast) PB.toast(`Removed "${prod.name}" from wishlist.`);
      }
      saveState();
      PB.bumpCount && PB.bumpCount('wish');
      return added;
    },
    isWishlisted(productId) {
      return state.wishlist.includes(productId);
    },
    moveWishlistToCart(productId) {
      if (this.addToCart(productId)) {
        state.wishlist = state.wishlist.filter(id => id !== productId);
        saveState();
      }
    },

    /* ---------- Account & Orders (Frontend Prototype — no raw passwords stored) ---------- */
    findRegisteredUser(email) {
      const clean = (email || '').trim().toLowerCase();
      return (state.registeredUsers || []).find(u => u.email.toLowerCase() === clean) || null;
    },
    registerDemo(payload) {
      const cleanEmail = (payload.email || '').trim().toLowerCase();
      const users = state.registeredUsers || [];
      const existing = users.find(u => u.email.toLowerCase() === cleanEmail);
      const profile = {
        name: (payload.name || '').trim(),
        email: cleanEmail,
        phone: (payload.phone || '').trim(),
        role: payload.role === 'admin' ? 'admin' : 'user',
        tier: payload.role === 'admin' ? 'Admin (Demo)' : 'Prime Member (Demo)',
        createdAt: new Date().toISOString().slice(0, 10)
      };
      if (existing) {
        Object.assign(existing, profile);
      } else {
        users.push(profile);
      }
      state.registeredUsers = users;
      state.user = Object.assign({}, state.user, profile, { isLoggedIn: true, rememberMe: true });
      saveState();
      return profile;
    },
    loginDemo(email, name, rememberMe, role) {
      const cleanEmail = (email || '').trim().toLowerCase();
      const reg = this.findRegisteredUser(cleanEmail);
      state.user.isLoggedIn = true;
      state.user.rememberMe = !!rememberMe;
      if (role === 'admin' || role === 'user') {
        state.user.role = role;
        state.user.tier = role === 'admin' ? 'Admin (Demo)' : 'Prime Member (Demo)';
      }
      if (cleanEmail) state.user.email = cleanEmail;
      if (name) state.user.name = name;
      else if (reg && reg.name) state.user.name = reg.name;
      else if (cleanEmail) {
        const derived = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
        state.user.name = derived || state.user.name;
      }
      if (reg && reg.phone) state.user.phone = reg.phone;
      saveState();
      return state.user;
    },
    requestPasswordReset(email) {
      const clean = (email || '').trim().toLowerCase();
      state.passwordResetRequests = state.passwordResetRequests || [];
      state.passwordResetRequests.unshift({ email: clean, requestedAt: new Date().toISOString() });
      saveState();
      return true;
    },
    logoutDemo() {
      state.user.isLoggedIn = false;
      saveState();
    },
    updateProfile(patch) {
      state.user = Object.assign({}, state.user, patch);
      saveState();
    },
    addAddress(addr) {
      const id = 'addr-' + Date.now();
      if (addr.isDefault) state.addresses.forEach(a => a.isDefault = false);
      state.addresses.push(Object.assign({ id }, addr));
      saveState();
    },
    deleteAddress(id) {
      state.addresses = state.addresses.filter(a => a.id !== id);
      saveState();
    },
    placeOrder(orderPayload) {
      const totals = this.getCartTotals();
      const orderId = 'PB-2026-' + Math.floor(1000 + Math.random() * 8999);
      const order = {
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        status: 'Placed (Demo)',
        step: 1,
        paymentMethod: orderPayload.paymentMethod + ' (Demo)',
        customerName: orderPayload.name,
        email: orderPayload.email,
        phone: orderPayload.phone,
        deliveryType: orderPayload.deliveryType,
        address: orderPayload.address,
        items: totals.items.map(i => ({
          id: i.id,
          name: i.product.name,
          image: i.product.image,
          size: i.size,
          color: i.color,
          qty: i.qty,
          price: i.product.price
        })),
        subtotal: totals.subtotal,
        discount: totals.couponDiscount,
        shipping: orderPayload.shippingCost !== undefined ? orderPayload.shippingCost : totals.shipping,
        total: Math.max(0, totals.subtotal - totals.couponDiscount + (orderPayload.shippingCost !== undefined ? orderPayload.shippingCost : totals.shipping))
      };
      state.orders.unshift(order);
      state.lastOrderId = orderId;
      state.cart = [];
      state.coupon = null;
      saveState();
      return order;
    },
    getOrder(id) {
      return state.orders.find(o => o.id === id) || null;
    },
    updateOrderStatus(id, status, step) {
      const o = state.orders.find(x => x.id === id);
      if (o) {
        o.status = status;
        o.step = step;
        saveState();
      }
    },

    /* ---------- Reviews, Support, Contact, Newsletter ---------- */
    addReview(review) {
      state.customReviews.unshift(Object.assign({
        id: 'rev-' + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        verified: false
      }, review));
      saveState();
    },
    getReviewsForProduct(productId) {
      const base = (PB.DATA.reviews || []).filter(r => r.productId === productId);
      const custom = (state.customReviews || []).filter(r => r.productId === productId);
      return custom.concat(base);
    },
    addSupportTicket(ticket) {
      state.supportTickets.unshift(Object.assign({
        id: 'TKT-' + Math.floor(10000 + Math.random() * 89999),
        date: new Date().toISOString().slice(0, 10),
        status: 'Received (Demo)'
      }, ticket));
      saveState();
    },
    addEnquiry(enq) {
      state.enquiries.unshift(Object.assign({
        id: 'ENQ-' + Math.floor(1000 + Math.random() * 8999),
        date: new Date().toISOString().slice(0, 10)
      }, enq));
      saveState();
    },
    subscribeNewsletter(email) {
      const clean = (email || '').trim().toLowerCase();
      if (!state.newsletterEmails.includes(clean)) {
        state.newsletterEmails.push(clean);
        saveState();
      }
    },

    /* ---------- Admin ---------- */
    setAdminLoggedIn(flag) {
      state.adminLoggedIn = !!flag;
      saveState();
    },
    adminSaveProductOverride(id, patch) {
      state.adminProductOverrides[id] = Object.assign({}, state.adminProductOverrides[id] || {}, patch);
      saveState();
    },
    adminAddProduct(prod) {
      state.adminAddedProducts.unshift(prod);
      saveState();
    },
    adminAddOffer(offer) {
      state.adminAddedOffers.unshift(offer);
      saveState();
    },

    /* ---------- Fitting Room ---------- */
    saveFittingRoom(patch) {
      state.fittingRoom = Object.assign({}, state.fittingRoom, patch);
      saveState();
    }
  };

  /* Helper: Format currency cleanly (INR ₹ matching SRS UPI/cards/net banking!) */
  PB.formatPrice = function (amount) {
    const n = Number(amount) || 0;
    return '₹' + n.toLocaleString('en-IN');
  };

  /* Helper: Resolve relative paths cleanly whether on root index.html or pages/*.html */
  PB.isSubpage = function () {
    return /\/pages\//i.test(window.location.pathname.replace(/\\/g, '/'));
  };

  PB.rootPrefix = function () {
    return PB.isSubpage() ? '../' : '';
  };

  PB.asset = function (relPath) {
    const clean = relPath.replace(/^\/+/, '');
    return PB.rootPrefix() + clean;
  };

  PB.pageUrl = function (pageFile) {
    if (pageFile === 'index.html' || pageFile === '') {
      return PB.isSubpage() ? '../index.html' : 'index.html';
    }
    return PB.isSubpage() ? pageFile : 'pages/' + pageFile;
  };
})(window);
