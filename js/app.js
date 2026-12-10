/* ==========================================================================
   DEE'S APPAREL — SHARED APPLICATION SHELL, CART, WISHLIST & UI ENGINE
   Warm Winter Edition • Atypical Studios 1:1 Gallery Card Architecture
   ========================================================================== */

window.DEES_APP = (() => {
  const { BRAND, PRODUCTS, DEFAULT_REVIEWS } = window.DEES_DATA;

  const STORAGE_KEYS = {
    CART: "dees_cart_v1",
    WISHLIST: "dees_wishlist_v1",
    CURRENCY: "dees_currency_v1",
    ORDERS: "dees_orders_v1",
    REVIEWS: "dees_reviews_v1"
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  let state = {
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    currency: loadJSON(STORAGE_KEYS.CURRENCY, "EGP"),
    orders: loadJSON(STORAGE_KEYS.ORDERS, [
      {
        id: "DEES-2026-001",
        date: "2026-12-08",
        customer: "Sample Client",
        city: "Cairo, Egypt",
        statusStep: 3,
        totalEGP: 3300,
        items: [
          { name: "Botanical Crest Heavyweight Tee", size: "L", qty: 1 },
          { name: "Obsidian Waffle-Rib Wide Pants", size: "L", qty: 1 }
        ]
      }
    ]),
    reviews: loadJSON(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS)
  };

  function formatPrice(egp) {
    if (state.currency === "USD") {
      const usd = Math.round(egp * BRAND.usdRate);
      return `$${usd.toLocaleString("en-US")}`;
    }
    return `E£ ${Number(egp).toLocaleString("en-US")} EGP`;
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function showToast(message, icon = "✦") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span style="color:var(--accent-gold);font-size:1rem;">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 350);
    }, 3100);
  }

  function addToCart(productId, size = "L", qty = 1, openDrawer = true) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find(
      (item) => item.id === product.id && item.size === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: product.id, size, qty });
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    syncCartUI();
    showToast(`Added ${product.name} (${size}) to your bag`);
    if (openDrawer) openBagDrawer();
  }

  function updateCartQty(productId, size, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId && i.size === size);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    syncCartUI();
    document.dispatchEvent(new CustomEvent("dees:cart-updated"));
  }

  function removeFromCart(productId, size) {
    state.cart = state.cart.filter((i) => !(i.id === productId && i.size === size));
    saveJSON(STORAGE_KEYS.CART, state.cart);
    syncCartUI();
    document.dispatchEvent(new CustomEvent("dees:cart-updated"));
  }

  function clearCart() {
    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    syncCartUI();
    document.dispatchEvent(new CustomEvent("dees:cart-updated"));
  }

  function getCartTotals() {
    let subtotalEGP = 0;
    let count = 0;
    state.cart.forEach((item) => {
      const p = getProductById(item.id);
      if (p) {
        subtotalEGP += p.priceEGP * item.qty;
        count += item.qty;
      }
    });
    const shippingEGP = subtotalEGP === 0 || subtotalEGP >= BRAND.freeShippingEGP ? 0 : 120;
    return { subtotalEGP, shippingEGP, totalEGP: subtotalEGP + shippingEGP, count };
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed ${product.name} from saved pieces`, "♡");
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name} to wishlist`, "♥");
    }
    saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
    syncWishlistUI();
  }

  function isWishlisted(productId) {
    return state.wishlist.includes(productId);
  }

  function toggleCurrency() {
    state.currency = state.currency === "EGP" ? "USD" : "EGP";
    saveJSON(STORAGE_KEYS.CURRENCY, state.currency);
    showToast(`Prices switched to ${state.currency}`);
    location.reload();
  }

  function saveOrder(order) {
    state.orders.unshift(order);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);
  }

  function findOrder(code) {
    const clean = (code || "").trim().toUpperCase();
    return state.orders.find((o) => o.id.toUpperCase() === clean) || null;
  }

  function addReview(review) {
    state.reviews.unshift(review);
    saveJSON(STORAGE_KEYS.REVIEWS, state.reviews);
  }

  function getReviewsForProduct(productId) {
    return state.reviews.filter((r) => r.productId === productId);
  }

  /* ---- Atypical-Studios-Style 1:1 Isolated Flat-Lay Product Card ---- */
  function renderProductCard(product, delayIndex = 0) {
    const wishActive = isWishlisted(product.id) ? "is-wishlisted" : "";
    const primaryImg = product.packshot || product.images[0];
    const modelImg = product.modelImage || product.images[1] || product.images[0];
    const badgeClass =
      product.badgeType === "accent"
        ? "badge--accent"
        : product.badgeType === "dark"
        ? "badge--dark"
        : "";
    const isSale = Boolean(product.compareEGP);
    const priceHTML = isSale
      ? `<span class="product-card__price product-card__price--sale">${formatPrice(product.priceEGP)}<span class="price-compare">${formatPrice(product.compareEGP)}</span></span>`
      : `<span class="product-card__price">${formatPrice(product.priceEGP)}</span>`;

    return `
      <article class="product-card" data-reveal="up" data-delay="${(delayIndex % 4) * 75}" data-product-id="${product.id}">
        <div class="product-card__media">
          <a href="product.html?id=${product.id}" aria-label="View ${product.name}">
            <img class="product-card__img product-card__img--primary" src="${primaryImg}" alt="${product.name} studio flat-lay" loading="lazy">
            <img class="product-card__img product-card__img--alt product-card__img--model" src="${modelImg}" alt="${product.name} worn on model" loading="lazy">
          </a>
          <div class="product-card__badges">
            ${product.badge ? `<span class="badge ${badgeClass}">${product.badge}</span>` : ""}
          </div>
          <div class="product-card__top-actions">
            <button class="card-circle-btn ${wishActive}" data-wishlist-btn="${product.id}" aria-label="Save ${product.name}" title="Save to Wishlist">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${wishActive ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <button class="card-plus-btn" data-quickview-btn="${product.id}" aria-label="Quick view ${product.name}" title="Choose Options">+</button>
          <div class="product-card__quickadd">
            <div class="quickadd__label">Quick Add Size</div>
            <div class="quickadd__sizes">
              ${product.sizes
                .map(
                  (sz) =>
                    `<button class="quick-size-btn" data-quickadd-id="${product.id}" data-quickadd-size="${sz}">${sz}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="product-card__info">
          <a href="product.html?id=${product.id}" class="product-card__name">${product.name}</a>
          ${priceHTML}
          <div class="product-card__fit">${product.fitTag || "✓ True to size"}</div>
        </div>
      </article>
    `;
  }

  function injectGlobalShell() {
    const page = document.body.dataset.page || "home";
    const isHeroHeader = document.body.dataset.header === "hero";

    const navItems = [
      { id: "home", label: "Home", href: "index.html" },
      { id: "shop", label: "Shop", href: "shop.html" },
      { id: "collections", label: "Collections", href: "collections.html" },
      { id: "lookbook", label: "Lookbook", href: "lookbook.html" },
      { id: "about", label: "About", href: "about.html" },
      { id: "contact", label: "Contact", href: "contact.html" }
    ];

    const leftNav = navItems.slice(0, 3);
    const rightNav = navItems.slice(3);

    const headerHost = document.getElementById("site-header-host");
    if (headerHost) {
      headerHost.innerHTML = `
        <div class="scroll-progress" id="scroll-progress"></div>
        <header class="site-header ${isHeroHeader ? "site-header--over-hero" : "site-header--solid"}" id="site-header">
          <div class="container header-inner">
            <div style="display:flex;align-items:center;gap:10px;">
              <button class="menu-toggle" id="open-mobile-menu" aria-label="Open Navigation Menu">
                <span></span><span></span><span></span>
              </button>
              <nav class="nav-links" aria-label="Primary Navigation Left">
                ${leftNav
                  .map(
                    (n) =>
                      `<a href="${n.href}" class="nav-link ${page === n.id ? "is-active" : ""}" data-transition>${n.label}</a>`
                  )
                  .join("")}
              </nav>
            </div>

            <a href="index.html" class="brand-logo" data-transition aria-label="Dee's Apparel Home">
              <div>
                <span class="brand-logo__text">DEE'S</span>
                <span class="brand-logo__sub">APPAREL</span>
              </div>
            </a>

            <div class="header-actions">
              <nav class="nav-links" aria-label="Primary Navigation Right" style="margin-right:10px;">
                ${rightNav
                  .map(
                    (n) =>
                      `<a href="${n.href}" class="nav-link ${page === n.id ? "is-active" : ""}" data-transition>${n.label}</a>`
                  )
                  .join("")}
              </nav>
              <button class="currency-btn" id="currency-toggle" title="Switch Currency">${state.currency}</button>
              <button class="icon-btn" id="open-search" aria-label="Search Catalog" title="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
              </button>
              <button class="icon-btn" id="open-wishlist" aria-label="Saved Pieces" title="Wishlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <span class="icon-badge is-empty" id="wishlist-badge">0</span>
              </button>
              <button class="icon-btn" id="open-bag" aria-label="Shopping Bag" title="Bag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <span class="icon-badge is-empty" id="cart-badge">0</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerHost = document.getElementById("site-footer-host");
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="eyebrow" style="margin-bottom:14px;">Cairo Winter Edition // AW26</div>
                <p style="color:var(--ink-on-dark-muted);max-width:34ch;margin-bottom:22px;" data-copy="footerBio">
                  ${window.DEES_DATA.SITE_COPY.footerBio}
                </p>
                <div style="display:flex;gap:12px;flex-wrap:wrap;">
                  <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener" class="btn btn--outline-light btn--sm">Instagram ${BRAND.handle}</a>
                  <a href="contact.html" class="btn btn--light btn--sm" data-transition>Concierge</a>
                </div>
              </div>

              <div>
                <div class="footer-col__title">Navigation</div>
                <ul class="footer-links">
                  <li><a href="index.html" data-transition>Home</a></li>
                  <li><a href="shop.html" data-transition>Shop All</a></li>
                  <li><a href="collections.html" data-transition>Collections &amp; Drops</a></li>
                  <li><a href="lookbook.html" data-transition>Editorial Lookbook</a></li>
                  <li><a href="about.html" data-transition>Our Story</a></li>
                  <li><a href="contact.html" data-transition>Contact &amp; Care</a></li>
                </ul>
              </div>

              <div>
                <div class="footer-col__title">Categories</div>
                <ul class="footer-links">
                  <li><a href="shop.html?cat=shirts" data-transition>Tailored Overshirts</a></li>
                  <li><a href="shop.html?cat=tees" data-transition>320 GSM Heavy Tees</a></li>
                  <li><a href="shop.html?cat=pants" data-transition>Waffle-Rib Wide Pants</a></li>
                  <li><a href="shop.html?cat=swim" data-transition>Tailored Shorts</a></li>
                  <li><a href="shop.html?cat=sets" data-transition>Curated Winter Sets</a></li>
                </ul>
              </div>

              <div>
                <div class="footer-col__title">Client Concierge</div>
                <ul class="footer-links">
                  <li><a href="contact.html#tracker" data-transition>Track Your Order</a></li>
                  <li><a href="contact.html#faq" data-transition>Shipping &amp; Exchanges</a></li>
                  <li><a href="#" id="footer-size-guide">Fit &amp; Size Guide</a></li>
                  <li><a href="checkout.html" data-transition>Shopping Bag &amp; Checkout</a></li>
                  <li><a href="mailto:${BRAND.email}">${BRAND.email}</a></li>
                  <li><a href="admin.html" data-transition style="color:var(--accent-gold);">Store Admin Panel →</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-wordmark" aria-hidden="true">DEE'S APPAREL</div>

            <div class="footer-bottom">
              <span>© 2026 DEE'S APPAREL. Crafted in Egypt • ${BRAND.coordinates}</span>
              <span>Instagram: <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline;">${BRAND.handle}</a></span>
            </div>
          </div>
        </footer>
      `;
    }

    const overlayHTML = `
      <div class="page-curtain is-entering" id="page-curtain" aria-hidden="true">
        <div class="page-curtain__mark">DEE'S APPAREL</div>
      </div>

      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <div class="mobile-menu__top">
          <span class="brand-logo__text">DEE'S APPAREL</span>
          <button class="icon-btn" id="close-mobile-menu" aria-label="Close Menu" style="color:#fff;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <nav class="mobile-menu__links">
          ${navItems
            .map(
              (n, i) => `
              <a href="${n.href}" class="mobile-menu__link ${page === n.id ? "is-active" : ""}" style="transition-delay:${i * 55}ms" data-transition>
                <span class="mobile-menu__num">0${i + 1}</span>
                <span>${n.label}</span>
              </a>`
            )
            .join("")}
        </nav>
        <div class="mobile-menu__footer">
          <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener">Instagram ${BRAND.handle} ↗</a>
          <span>${BRAND.location}</span>
        </div>
      </div>

      <div class="search-overlay" id="search-overlay" aria-hidden="true">
        <div class="search-box">
          <div class="search-input-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
            <input type="text" id="global-search-input" placeholder="Search heavyweight tees, waffle-rib pants, overshirts..." autocomplete="off">
            <button class="icon-btn" id="close-search" aria-label="Close Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="search-results" id="global-search-results"></div>
        </div>
      </div>

      <div class="drawer-backdrop" id="drawer-backdrop"></div>

      <aside class="drawer" id="bag-drawer" aria-label="Shopping Bag">
        <div class="drawer__head">
          <div>
            <h2 class="drawer__title">Your Bag</h2>
            <span class="mono" style="color:var(--ink-muted);font-size:0.68rem;" id="bag-count-label">0 PIECES</span>
          </div>
          <button class="icon-btn" id="close-bag" aria-label="Close Bag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="drawer__shipping">
          <div id="shipping-status-text">Add pieces for complimentary express delivery</div>
          <div class="shipping-bar"><div class="shipping-bar__fill" id="shipping-bar-fill"></div></div>
        </div>
        <div class="drawer__body" id="bag-drawer-body"></div>
        <div class="drawer__foot" id="bag-drawer-foot">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span class="mono" style="color:var(--ink-muted);">ESTIMATED SUBTOTAL</span>
            <strong style="font-family:var(--font-serif);font-size:1.55rem;" id="bag-subtotal">E£ 0 EGP</strong>
          </div>
          <a href="checkout.html" class="btn btn--primary btn--full" data-transition>
            <span>Proceed to Checkout</span>
            <span class="btn-arrow">→</span>
          </a>
        </div>
      </aside>

      <aside class="drawer" id="wishlist-drawer" aria-label="Saved Pieces">
        <div class="drawer__head">
          <div>
            <h2 class="drawer__title">Saved Pieces</h2>
            <span class="mono" style="color:var(--ink-muted);font-size:0.68rem;" id="wishlist-count-label">0 SAVED</span>
          </div>
          <button class="icon-btn" id="close-wishlist" aria-label="Close Wishlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="drawer__body" id="wishlist-drawer-body"></div>
      </aside>

      <div class="modal-backdrop" id="quickview-modal" aria-hidden="true">
        <div class="modal-panel" id="quickview-content"></div>
      </div>

      <div class="modal-backdrop" id="sizeguide-modal" aria-hidden="true">
        <div class="modal-panel" style="grid-template-columns:1fr;max-width:740px;padding:clamp(24px,4vw,44px);overflow-y:auto;">
          <button class="modal-close" id="close-sizeguide" aria-label="Close Size Guide">✕</button>
          <span class="eyebrow" style="margin-bottom:10px;">Tailoring &amp; Proportions</span>
          <h2 class="display-md" style="margin-bottom:10px;">Dee's Fit &amp; Size Guide</h2>
          <p class="lead" style="margin-bottom:24px;font-size:0.95rem;">Every Dee's Apparel piece is cut with a modern relaxed Egyptian drape for solo wear or winter layering. For a closer fit, take one size down.</p>

          <div style="overflow-x:auto;margin-bottom:28px;">
            <table style="width:100%;border-collapse:collapse;font-size:0.86rem;text-align:left;">
              <thead>
                <tr style="border-bottom:1.5px solid var(--ink);font-family:var(--font-mono);font-size:0.7rem;text-transform:uppercase;">
                  <th style="padding:12px 10px;">Size</th>
                  <th style="padding:12px 10px;">Chest (cm)</th>
                  <th style="padding:12px 10px;">Top Length (cm)</th>
                  <th style="padding:12px 10px;">Waist (cm)</th>
                  <th style="padding:12px 10px;">Outseam (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid var(--border);"><td style="padding:12px 10px;font-weight:600;">S</td><td style="padding:12px 10px;">112</td><td style="padding:12px 10px;">69</td><td style="padding:12px 10px;">74–80</td><td style="padding:12px 10px;">102</td></tr>
                <tr style="border-bottom:1px solid var(--border);"><td style="padding:12px 10px;font-weight:600;">M</td><td style="padding:12px 10px;">118</td><td style="padding:12px 10px;">71</td><td style="padding:12px 10px;">80–86</td><td style="padding:12px 10px;">105</td></tr>
                <tr style="border-bottom:1px solid var(--border);"><td style="padding:12px 10px;font-weight:600;">L</td><td style="padding:12px 10px;">124</td><td style="padding:12px 10px;">73</td><td style="padding:12px 10px;">86–92</td><td style="padding:12px 10px;">108</td></tr>
                <tr><td style="padding:12px 10px;font-weight:600;">XL</td><td style="padding:12px 10px;">130</td><td style="padding:12px 10px;">75</td><td style="padding:12px 10px;">92–99</td><td style="padding:12px 10px;">110</td></tr>
              </tbody>
            </table>
          </div>

          <div style="background:var(--bg);padding:20px;border-radius:14px;border:1px solid var(--border);">
            <div class="mono" style="margin-bottom:12px;font-weight:600;">INSTANT FIT RECOMMENDER</div>
            <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;">
              <div class="form-group">
                <label class="form-label">Height (cm)</label>
                <input type="number" id="fit-height" class="input-field input-field--rect" value="182" min="150" max="210">
              </div>
              <div class="form-group">
                <label class="form-label">Weight (kg)</label>
                <input type="number" id="fit-weight" class="input-field input-field--rect" value="78" min="45" max="140">
              </div>
              <button class="btn btn--primary btn--sm" id="calc-fit-btn">Recommend</button>
            </div>
            <div id="fit-result" style="margin-top:14px;font-size:0.9rem;color:var(--accent-aegean);font-weight:600;"></div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", overlayHTML);
  }

  function openBagDrawer() {
    closeAllDrawers();
    document.getElementById("drawer-backdrop")?.classList.add("is-open");
    document.getElementById("bag-drawer")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function openWishlistDrawer() {
    closeAllDrawers();
    document.getElementById("drawer-backdrop")?.classList.add("is-open");
    document.getElementById("wishlist-drawer")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function openSizeGuide() {
    document.getElementById("sizeguide-modal")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function closeAllDrawers() {
    document.getElementById("drawer-backdrop")?.classList.remove("is-open");
    document.getElementById("bag-drawer")?.classList.remove("is-open");
    document.getElementById("wishlist-drawer")?.classList.remove("is-open");
    document.getElementById("mobile-menu")?.classList.remove("is-open");
    document.getElementById("search-overlay")?.classList.remove("is-open");
    document.getElementById("quickview-modal")?.classList.remove("is-open");
    document.getElementById("sizeguide-modal")?.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  function openQuickView(productId) {
    const p = getProductById(productId);
    const modal = document.getElementById("quickview-modal");
    const content = document.getElementById("quickview-content");
    if (!modal || !content || !p) return;

    content.innerHTML = `
      <button class="modal-close" id="close-quickview" aria-label="Close Quick View">✕</button>
      <div style="background:var(--bg-studio);min-height:360px;display:flex;align-items:center;justify-content:center;">
        <img src="${p.packshot || p.images[0]}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;max-height:82vh;">
      </div>
      <div style="padding:clamp(24px,3.5vw,40px);display:flex;flex-direction:column;gap:16px;justify-content:center;">
        <span class="eyebrow">${p.categoryLabel}</span>
        <h3 class="display-md">${p.name}</h3>
        <div style="display:flex;align-items:baseline;gap:12px;">
          <strong class="mono" style="font-size:1.1rem;${p.compareEGP ? "color:var(--accent);" : ""}">${formatPrice(p.priceEGP)}</strong>
          ${p.compareEGP ? `<span class="price-compare">${formatPrice(p.compareEGP)}</span>` : ""}
        </div>
        <p style="font-size:0.92rem;color:var(--ink-soft);">${p.description}</p>
        <div>
          <div class="form-label" style="margin-bottom:8px;">Select Size</div>
          <div class="size-selector" id="qv-sizes">
            ${p.sizes
              .map(
                (sz, idx) =>
                  `<button class="size-btn ${idx === 2 ? "is-active" : ""}" data-qv-size="${sz}">${sz}</button>`
              )
              .join("")}
          </div>
        </div>
        <div style="display:flex;gap:10px;margin-top:6px;">
          <button class="btn btn--primary btn--full" id="qv-add-btn">Add to Bag</button>
          <a href="product.html?id=${p.id}" class="btn btn--outline" data-transition>Full Details</a>
        </div>
        <div class="mono" style="font-size:0.7rem;color:var(--accent-aegean);">✦ ${p.stockNote}</div>
      </div>
    `;

    let selectedSize = "L";
    content.querySelectorAll("[data-qv-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        content.querySelectorAll("[data-qv-size]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        selectedSize = btn.dataset.qvSize;
      });
    });

    content.querySelector("#qv-add-btn").addEventListener("click", () => {
      closeAllDrawers();
      addToCart(p.id, selectedSize, 1, true);
    });

    content.querySelector("#close-quickview").addEventListener("click", closeAllDrawers);
    modal.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function syncCartUI() {
    const totals = getCartTotals();
    const badge = document.getElementById("cart-badge");
    const countLabel = document.getElementById("bag-count-label");
    const body = document.getElementById("bag-drawer-body");
    const subtotalEl = document.getElementById("bag-subtotal");
    const shipText = document.getElementById("shipping-status-text");
    const shipFill = document.getElementById("shipping-bar-fill");

    if (badge) {
      badge.textContent = totals.count;
      badge.classList.toggle("is-empty", totals.count === 0);
    }
    if (countLabel) {
      countLabel.textContent = `${totals.count} ${totals.count === 1 ? "PIECE" : "PIECES"}`;
    }
    if (subtotalEl) {
      subtotalEl.textContent = formatPrice(totals.subtotalEGP);
    }

    if (shipText && shipFill) {
      const pct = Math.min(100, (totals.subtotalEGP / BRAND.freeShippingEGP) * 100);
      shipFill.style.width = `${pct}%`;
      if (totals.subtotalEGP >= BRAND.freeShippingEGP) {
        shipText.innerHTML = `<strong style="color:var(--accent-aegean);">✦ Unlocked:</strong> Complimentary Express Delivery included`;
      } else {
        const diff = BRAND.freeShippingEGP - totals.subtotalEGP;
        shipText.innerHTML = `Add <strong>${formatPrice(diff)}</strong> more for complimentary express delivery`;
      }
    }

    if (!body) return;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <div style="font-family:var(--font-serif);font-size:1.6rem;color:var(--ink);">Your bag is empty</div>
          <p style="font-size:0.88rem;max-width:26ch;">Explore our Cairo Winter Edit — heavyweight 320 GSM tees, waffle-rib wide pants, and tailored overshirts.</p>
          <a href="shop.html" class="btn btn--primary btn--sm" data-transition>Shop Winter Edit</a>
        </div>
      `;
      return;
    }

    body.innerHTML = state.cart
      .map((item) => {
        const p = getProductById(item.id);
        return `
          <div class="cart-item">
            <img class="cart-item__img" src="${p.packshot || p.images[0]}" alt="${p.name}" style="background:var(--bg-studio);">
            <div class="cart-item__meta">
              <div>
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <a href="product.html?id=${p.id}" class="cart-item__name">${p.name}</a>
                  <button data-remove-cart="${p.id}" data-size="${item.size}" aria-label="Remove item" style="color:var(--ink-muted);font-size:0.85rem;">✕</button>
                </div>
                <div class="cart-item__sub">${p.color} • Size ${item.size}</div>
              </div>
              <div class="cart-item__row">
                <div class="qty-control">
                  <button data-qty-cart="${p.id}" data-size="${item.size}" data-delta="-1">−</button>
                  <span>${item.qty}</span>
                  <button data-qty-cart="${p.id}" data-size="${item.size}" data-delta="1">+</button>
                </div>
                <strong class="mono">${formatPrice(p.priceEGP * item.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function syncWishlistUI() {
    const badge = document.getElementById("wishlist-badge");
    const countLabel = document.getElementById("wishlist-count-label");
    const body = document.getElementById("wishlist-drawer-body");

    if (badge) {
      badge.textContent = state.wishlist.length;
      badge.classList.toggle("is-empty", state.wishlist.length === 0);
    }
    if (countLabel) {
      countLabel.textContent = `${state.wishlist.length} SAVED`;
    }

    document.querySelectorAll("[data-wishlist-btn]").forEach((btn) => {
      const active = isWishlisted(btn.dataset.wishlistBtn);
      btn.classList.toggle("is-wishlisted", active);
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", active ? "currentColor" : "none");
    });

    if (!body) return;
    if (state.wishlist.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <div style="font-family:var(--font-serif);font-size:1.5rem;color:var(--ink);">No saved pieces yet</div>
          <p style="font-size:0.88rem;max-width:26ch;">Tap the heart icon on any studio piece to build your winter wardrobe.</p>
          <a href="shop.html" class="btn btn--outline btn--sm" data-transition>Browse Catalog</a>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProductById(id);
        return `
          <div class="cart-item">
            <img class="cart-item__img" src="${p.packshot || p.images[0]}" alt="${p.name}" style="background:var(--bg-studio);">
            <div class="cart-item__meta">
              <div>
                <a href="product.html?id=${p.id}" class="cart-item__name">${p.name}</a>
                <div class="cart-item__sub">${p.color} • ${formatPrice(p.priceEGP)}</div>
              </div>
              <div class="cart-item__row">
                <button class="btn btn--primary btn--sm" data-quickadd-id="${p.id}" data-quickadd-size="L">Add (L)</button>
                <button class="mono" style="color:var(--ink-muted);text-decoration:underline;" data-wishlist-btn="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function bindGlobalEvents() {
    const header = document.getElementById("site-header");
    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      }
      const progress = document.getElementById("scroll-progress");
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.getElementById("open-bag")?.addEventListener("click", openBagDrawer);
    document.getElementById("close-bag")?.addEventListener("click", closeAllDrawers);
    document.getElementById("open-wishlist")?.addEventListener("click", openWishlistDrawer);
    document.getElementById("close-wishlist")?.addEventListener("click", closeAllDrawers);
    document.getElementById("drawer-backdrop")?.addEventListener("click", closeAllDrawers);
    document.getElementById("currency-toggle")?.addEventListener("click", toggleCurrency);

    document.getElementById("open-mobile-menu")?.addEventListener("click", () => {
      document.getElementById("mobile-menu")?.classList.add("is-open");
      document.body.classList.add("no-scroll");
    });
    document.getElementById("close-mobile-menu")?.addEventListener("click", closeAllDrawers);

    const searchOverlay = document.getElementById("search-overlay");
    const searchInput = document.getElementById("global-search-input");
    const searchResults = document.getElementById("global-search-results");

    const renderSearch = (q = "") => {
      if (!searchResults) return;
      const query = q.trim().toLowerCase();
      const matches = query
        ? PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(query) ||
              p.categoryLabel.toLowerCase().includes(query) ||
              p.color.toLowerCase().includes(query) ||
              p.tagline.toLowerCase().includes(query)
          )
        : PRODUCTS.slice(0, 4);

      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="color:var(--ink-muted);grid-column:1/-1;padding:12px 0;">No pieces found matching "${q}".</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (p) => `
          <a href="product.html?id=${p.id}" class="search-card" data-transition>
            <img src="${p.packshot || p.images[0]}" alt="${p.name}" style="background:var(--bg-studio);">
            <div>
              <div class="mono" style="font-size:0.62rem;color:var(--ink-muted);">${p.categoryLabel}</div>
              <div style="font-family:var(--font-serif);font-size:1.1rem;line-height:1.2;margin-block:3px;">${p.name}</div>
              <div class="mono" style="font-size:0.76rem;">${formatPrice(p.priceEGP)}</div>
            </div>
          </a>`
        )
        .join("");
    };

    document.getElementById("open-search")?.addEventListener("click", () => {
      searchOverlay?.classList.add("is-open");
      document.body.classList.add("no-scroll");
      renderSearch("");
      setTimeout(() => searchInput?.focus(), 120);
    });
    document.getElementById("close-search")?.addEventListener("click", closeAllDrawers);
    searchOverlay?.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeAllDrawers();
    });
    searchInput?.addEventListener("input", (e) => renderSearch(e.target.value));

    document.getElementById("footer-size-guide")?.addEventListener("click", (e) => {
      e.preventDefault();
      openSizeGuide();
    });
    document.getElementById("close-sizeguide")?.addEventListener("click", closeAllDrawers);
    document.getElementById("sizeguide-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "sizeguide-modal") closeAllDrawers();
    });
    document.getElementById("quickview-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "quickview-modal") closeAllDrawers();
    });
    document.getElementById("calc-fit-btn")?.addEventListener("click", () => {
      const h = Number(document.getElementById("fit-height")?.value || 180);
      const w = Number(document.getElementById("fit-weight")?.value || 75);
      let rec = "M";
      if (w < 66 && h < 175) rec = "S";
      else if (w <= 77 && h <= 182) rec = "M";
      else if (w <= 90 && h <= 190) rec = "L";
      else rec = "XL";
      const el = document.getElementById("fit-result");
      if (el) {
        el.textContent = `✦ Recommended Size: ${rec} (Modern Relaxed Egyptian Fit)`;
      }
    });

    document.addEventListener("click", (e) => {
      const quickAdd = e.target.closest("[data-quickadd-id]");
      if (quickAdd) {
        e.preventDefault();
        addToCart(quickAdd.dataset.quickaddId, quickAdd.dataset.quickaddSize || "L", 1, true);
        return;
      }

      const wishBtn = e.target.closest("[data-wishlist-btn]");
      if (wishBtn) {
        e.preventDefault();
        toggleWishlist(wishBtn.dataset.wishlistBtn);
        return;
      }

      const qvBtn = e.target.closest("[data-quickview-btn]");
      if (qvBtn) {
        e.preventDefault();
        openQuickView(qvBtn.dataset.quickviewBtn);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-cart]");
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.qtyCart, qtyBtn.dataset.size, Number(qtyBtn.dataset.delta));
        return;
      }

      const remBtn = e.target.closest("[data-remove-cart]");
      if (remBtn) {
        removeFromCart(remBtn.dataset.removeCart, remBtn.dataset.size);
        return;
      }

      const sizeGuideTrigger = e.target.closest("[data-open-sizeguide]");
      if (sizeGuideTrigger) {
        e.preventDefault();
        openSizeGuide();
        return;
      }

      const accTrigger = e.target.closest(".accordion-trigger");
      if (accTrigger) {
        const item = accTrigger.closest(".accordion-item");
        item?.classList.toggle("is-open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllDrawers();
    });
  }

  function applySiteCopyOverrides() {
    const copy = window.DEES_DATA.SITE_COPY || {};
    document.querySelectorAll("[data-copy]").forEach((el) => {
      const key = el.dataset.copy;
      if (copy[key] !== undefined) el.textContent = copy[key];
    });
    document.querySelectorAll("[data-copy-html]").forEach((el) => {
      const key = el.dataset.copyHtml;
      if (copy[key] !== undefined) el.innerHTML = copy[key];
    });
  }

  function init() {
    injectGlobalShell();
    applySiteCopyOverrides();
    syncCartUI();
    syncWishlistUI();
    bindGlobalEvents();
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    state,
    formatPrice,
    getProductById,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartTotals,
    toggleWishlist,
    isWishlisted,
    renderProductCard,
    openBagDrawer,
    openSizeGuide,
    openQuickView,
    showToast,
    saveOrder,
    findOrder,
    addReview,
    getReviewsForProduct
  };
})();
