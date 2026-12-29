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
- The AI Fitting Room is restricted to Fashion & Clothing outfits (`isOutfit: true`) and designed for **real FASHN AI (`tryon-v1.6`) virtual try-on** on GitHub Pages via a minimal stateless **Cloudflare Worker proxy** (`worker/src/index.js`). Private API keys are stored exclusively in Cloudflare Worker Secrets — never in frontend JS. See [worker/README.md](worker/README.md) for account setup, pricing (`$0.075` / credit, 1 credit per completed image, 0 credits for failed jobs), CORS configuration, and deployment. Until `workerUrl` is set in `assets/js/vton-config.js`, the UI honestly displays setup instructions (never fake AI results or CSS overlays).
