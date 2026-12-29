# PrimeBazaar — Multi-Category E-Commerce Website

PrimeBazaar is a responsive multi-page e-commerce storefront built in **HTML5, CSS3, and Vanilla ES6+ JavaScript** in accordance with the **Software Requirements Specification (v1.0)** and the four uploaded UI references.

## Design System Mapping (Strict)

| Reference | Role | Implementation |
| --- | --- | --- |
| **Image 1 (`BROWN`)** | Typography only | `Plus Jakarta Sans` / `Poppins` bold display paired with light contrast lines; `Inter` body & tabular price data |
| **Image 2 (`Hollis.`)** | Layout only | Pill navigation bar, circular search trigger, editorial category hero, filter sidebar (with price distribution bars & availability toggle; mobile drawer), 4-column rounded product grid with quick-add `+` |
| **Image 3 (`No Void Minds`)** | Colour theme only | `#FFFFFF` white canvas, `#17191C` near black, `#F1F3F5` soft grey, `#AFC9D8` soft blue accent bands, `#58798C` deep blue focus/links |
| **Image 4 (`RUSH`)** | Per-product layout rule | Dedicated **AI Fitting Room UI prototype** (`pages/fitting-room.html`) enabled **exclusively** for eligible Fashion & Clothing outfit products. All Electronics, Beauty, Home, Grocery and non-outfit Sports products use the standard product-detail layout only. |

## Project Structure

Only `index.html` resides at the project root. Every remaining page is placed inside `pages/`.

```text
PrimeBazaar/
├── index.html                        # 1. Home Page
├── README.md
├── pages/
│   ├── about.html                    # 2. About Us
│   ├── shop.html                     # 3. Shop / All Products
│   ├── product.html                  # 4. Product Details (standard / outfit AI entry)
│   ├── fitting-room.html             # AI Fitting Room (Fashion outfits ONLY)
│   ├── categories.html               # 5. Product Categories Hub
│   ├── category-fashion.html         # Category Landing: Fashion & Clothing
│   ├── category-electronics.html     # Category Landing: Electronics & Gadgets
│   ├── category-beauty.html          # Category Landing: Beauty & Personal Care
│   ├── category-home.html            # Category Landing: Home & Furniture
│   ├── category-grocery.html         # Category Landing: Grocery & Daily Essentials
│   ├── category-sports.html          # Category Landing: Sports, Lifestyle & Accessories
│   ├── cart.html                     # 6. Shopping Cart
│   ├── checkout.html                 # 7. Checkout & Payments (Demo)
│   ├── order-confirmation.html       # Order Confirmation / Printable Invoice
│   ├── account.html                  # 8. My Account / Customer Dashboard (protected view)
│   ├── login.html                    # Auth: Login (frontend prototype)
│   ├── signup.html                   # Auth: Sign Up / Registration (frontend prototype)
│   ├── forgot-password.html          # Auth: Password Recovery (frontend prototype)
│   ├── wishlist.html                 # 9. Wishlist
│   ├── offers.html                   # 10. Offers & Deals
│   ├── blog.html                     # 11. Blog / Shopping Guides
│   ├── blog-detail.html              # Individual Blog Article View
│   ├── reviews.html                  # 12. Customer Reviews / Testimonials
│   ├── support.html                  # 13. FAQs & Customer Support
│   ├── contact.html                  # 14. Contact Us
│   └── admin.html                    # Role-Restricted Admin Dashboard (Demo)
└── assets/
    ├── css/ (tokens.css, base.css, components.css, pages.css)
    ├── js/  (icons.js, data.js, store.js, components.js, fitting-room.js, app.js)
    └── images/ (39 core studio images + 144 unique catalog images = 180 unique products)
```

## Running Locally

Open `index.html` directly in any modern browser, **or** serve locally:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Demo Credentials & Coupons

- **Coupon Codes:** `PRIME10` (10% off ≥ ₹1,000), `WELCOME200` (₹200 off ≥ ₹999), `STYLE15` (15% off ≥ ₹2,500), `FREESHIP` (₹99 off shipping ≥ ₹499)
- **Admin Console (`pages/admin.html`):** `admin@primebazaar.demo` / `PrimeDemo2026`

## Prototype Transparency

- All cart, wishlist, review, account, order, coupon and admin state is persisted locally in browser `localStorage`.
- Checkout/payment methods (UPI, Cards, Net Banking, COD) are simulated UI flows — **no real payment card numbers are stored or charged**.
- Authentication pages (`pages/login.html`, `pages/signup.html`, `pages/forgot-password.html`) are clearly labelled **frontend prototypes** ready for backend/OAuth integration. Only profile metadata (`name`, `email`, `phone`, session flag) is stored locally in `localStorage` — **raw passwords are never saved**, and Google Login/Sign-Up UI buttons require OAuth configuration.
- The AI Fitting Room is a **frontend-only UI prototype** restricted to Fashion & Clothing outfits (`isOutfit: true`) — no external AI service, Cloudflare Worker, or API key is required or connected. See [AI Virtual Fitting Room – UI Prototype](#ai-virtual-fitting-room--ui-prototype) below for details.

## AI Virtual Fitting Room – UI Prototype

### Overview
The AI Virtual Fitting Room provides an interactive try-on experience exclusively for eligible **Fashion & Clothing** products (`isOutfit: true`) inside PrimeBazaar. Customers can inspect garments, upload a local reference photo, test colour/size selections, preview a clearly labelled side-by-side demo result, and add outfits straight to the shopping bag. Non-fashion categories (Electronics, Beauty, Home, Grocery, and non-outfit Sports) continue to use the standard product-detail layout only.

### Current Implementation
The active fitting room (`pages/fitting-room.html` and `assets/js/fitting-room.js`) runs **100% client-side in the browser** with zero backend calls, zero API keys, zero paid credits, and no external AI service connected. Optional helper files created during earlier architecture exploration (`worker/`, `assets/js/vton-config.js`, `assets/js/vton-service.js`) are not loaded or invoked by the active fitting-room page.

### User Workflow
1. Customer opens an eligible Fashion & Clothing product page (`pages/product.html?id=...`).
2. Customer clicks **Open Fitting Room** inside the outfit-only AI Fitting Room card.
3. The fitting room interface opens (`pages/fitting-room.html`) with the selected outfit pre-loaded.
4. Customer uploads their own photograph (JPEG, PNG, or WebP, max 8 MB, minimum 300 × 300 px) directly inside the browser.
5. The uploaded photo is validated, resized locally (≤ 1280 px JPEG with EXIF/GPS metadata stripped via `<canvas>`), and displayed as a local preview (with Replace and Remove controls).
6. Customer browses or filters eligible PrimeBazaar outfits from the **On a hanger** carousel (`All`, `Dresses`, `Shirts & Tops`, `Trousers`, plus search).
7. Customer inspects the selected garment's details, category spec, colour swatches, and sizes (`XS`–`XL`), with live cutout colour/size preview and an optional collapsible body-parameter size helper / `3D` parametric mannequin view.
8. Customer confirms the prototype notice checkbox and clicks **Try On (Demo Preview)**.
9. A brief client-side loading/processing overlay plays (cancellable with **Cancel**).
10. A clearly labelled **Demo Preview · Not Real AI Output** card displays the customer's unmodified photo side by side with the selected garment sample.
11. Customer can switch views (**Demo Preview** / **Your Photo** / **Garment**), click **Try Another Outfit**, **Upload New Photo**, **Add to bag**, or **Close Fitting Room**.

### Technologies Used
- **HTML5 & Semantic Markup:** `pages/fitting-room.html`
- **CSS3 (Design Tokens & Responsive Grid):** `assets/css/tokens.css`, `assets/css/base.css`, `assets/css/components.css`, `assets/css/pages.css`
- **Vanilla ES6+ JavaScript:** `assets/js/fitting-room.js`, `assets/js/data.js`, `assets/js/store.js`, `assets/js/components.js`, `assets/js/icons.js`
- **Browser APIs:** `FileReader`, HTML5 `<canvas>` (local image validation, resizing & EXIF stripping), and `localStorage` (stores outfit/size/bag selections only — customer photos are never persisted).
- **Optional Local 3D View:** Bundled Three.js r128 (`assets/js/vendor/three.min.js`) and `assets/js/mannequin-3d.js` for the optional parametric mannequin toggle.

### Functional Features
- **Customer photo upload:** Accepts JPEG, PNG, and WebP up to 8 MB; supports Replace and Remove.
- **Uploaded photo preview:** Displayed locally inside the browser without sending images to any server.
- **Fashion outfit selection:** Loads all 30 eligible fashion outfits with category pills, search, carousel arrows, active thumb rail, colour swatches, and `XS`–`XL` size selection.
- **Input validation:** Blocks missing uploads, invalid file types, oversized files, low-resolution images (< 300 × 300 px), missing outfit selection, and unchecked notice confirmation with clear inline alerts.
- **Loading and demo preview states:** Simulated client-side processing spinner with **Cancel** control and clearly labelled side-by-side **Demo Preview Only — Not Real AI** card.
- **Error handling:** Inline error banners for validation failures, unreadable images, or empty selections with clear recovery actions.
- **Responsive fitting-room interface:** Adapts cleanly across desktop, tablet, and mobile viewports while preserving PrimeBazaar's white, near-black, and soft-blue (`#AFC9D8` / `#58798C`) theme.

### Current Limitations
- **Actual AI garment transformation is not implemented.**
- **The demo preview is not a real AI-generated try-on result** — it presents the customer's unmodified uploaded photo beside the selected garment sample.
- **No external AI service, Cloudflare Worker, or backend server is currently connected** to the active fitting room.
- Customer photos are held only in browser memory and clear when the page reloads or **Remove** is clicked.
- Isolated cutout colour/size previews and the optional `3D` parametric mannequin are visual UI prototypes, not photorealistic body-fitting renders.

### Future AI Integration Plan
If real AI virtual try-on is required in a future version, it can be introduced through the following architecture:

1. **Select an AI virtual try-on provider** that supports e-commerce garment categories (`tops`, `bottoms`, `one-pieces`) and transparent privacy/retention terms.
2. **Create a secure backend API integration** (e.g., a lightweight serverless proxy or dedicated backend service) so the static frontend never talks directly to the provider with private keys.
3. **Store provider credentials securely on the backend** using encrypted environment secrets (never inside frontend JavaScript or Git).
4. **Send the customer's uploaded photo and selected garment image** over HTTPS after explicit customer consent, along with verified garment category metadata.
5. **Receive the generated result** via synchronous response or asynchronous job-ID status polling with timeouts and cancellation.
6. **Display the actual AI-generated output** inside the existing fitting-room stage alongside Before/After comparison and bag actions.
7. **Implement production safeguards** including processing states, structured error handling (rate limits, credits, invalid inputs), strict CORS, explicit privacy/consent controls, and automatic deletion of uploaded images after processing.
