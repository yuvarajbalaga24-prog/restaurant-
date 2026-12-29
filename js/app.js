/* ==========================================================================
   AURELIA — Kitchen & Hearth
   Shared Shell, Animations, Filtering, Quick-View & Order Tray
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.AURELIA_DATA;
  const CART_KEY = 'aurelia_order_tray_v1';

  /* ------------------------------------------------------------------------
     Cart State (persisted across all category pages)
     ------------------------------------------------------------------------ */
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }

  function getCartCount() {
    return loadCart().reduce((sum, entry) => sum + entry.qty, 0);
  }

  function getItemById(id) {
    return DATA.items.find((item) => item.id === id);
  }

  function addToCart(id, qty = 1) {
    const item = getItemById(id);
    if (!item) return;
    const cart = loadCart();
    const existing = cart.find((entry) => entry.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, qty });
    }
    saveCart(cart);
    updateCartUI(true);
    showToast(`Yum! ${item.name} added ✨`);
  }

  function updateCartQty(id, delta) {
    let cart = loadCart();
    const entry = cart.find((c) => c.id === id);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      cart = cart.filter((c) => c.id !== id);
    }
    saveCart(cart);
    updateCartUI(false);
  }

  function removeFromCart(id) {
    const cart = loadCart().filter((c) => c.id !== id);
    saveCart(cart);
    updateCartUI(false);
  }

  function clearCart() {
    saveCart([]);
    updateCartUI(false);
  }

  /* ------------------------------------------------------------------------
     Formatting & Icons
     ------------------------------------------------------------------------ */
  const formatPrice = (n) => `$${Number(n).toFixed(2).replace(/\.00$/, '')}`;

  const icons = {
    arrowRight: `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    tray: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`
  };

  /* ------------------------------------------------------------------------
     Inject Shared Header, Mobile Nav, Cart Drawer, Modals & Footer
     ------------------------------------------------------------------------ */
  function renderShell() {
    const pageKey = document.body.dataset.page || 'home';
    const hasHero = document.body.dataset.heroHeader === 'true';

    const navItems = [
      { key: 'home', label: 'Home', href: 'index.html' },
      { key: 'starters', label: 'Starters', href: 'starters.html' },
      { key: 'mains', label: 'Mains', href: 'mains.html' },
      { key: 'pizza', label: 'Pizza', href: 'pizza.html' },
      { key: 'desserts', label: 'Desserts', href: 'desserts.html' },
      { key: 'drinks', label: 'Drinks', href: 'drinks.html' },
      { key: 'about', label: 'Our Story', href: 'about.html' }
    ];

    // Inject favicon automatically across every page
    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement('link');
      fav.rel = 'icon';
      fav.type = 'image/svg+xml';
      fav.href = 'favicon.svg';
      document.head.appendChild(fav);
    }

    const headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="site-header ${hasHero ? 'over-hero' : 'solid'}" id="site-header">
          <div class="header-inner">
            <a href="index.html" class="brand" aria-label="Aurelia Home">
              <span class="brand-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 4.2-2.5 5.4-2.5 9a3.5 3.5 0 0 0 7 0c0-2.1-.9-3.6-1.9-5.1C13.6 4.4 12.6 3.3 12 2Z"/><path d="M6 16h12"/><path d="M7.5 20h9"/></svg>
              </span>
              <span class="brand-text">
                <span class="brand-mark">Aurelia</span>
                <span class="brand-sub">3D Kitchen &amp; Hearth</span>
              </span>
            </a>

            <nav aria-label="Primary">
              <ul class="nav-links">
                ${navItems.map((n) => `
                  <li><a class="nav-link ${pageKey === n.key ? 'active' : ''}" href="${n.href}">${n.label}</a></li>
                `).join('')}
              </ul>
            </nav>

            <div class="header-actions">
              <a href="reservations.html" class="btn btn-primary btn-sm btn-reserve-desktop">Reserve Table</a>
              <button type="button" class="cart-trigger" id="cart-open-btn" aria-label="Open order tray">
                ${icons.tray}
                <span>Tray</span>
                <span class="cart-badge" id="header-cart-count">${getCartCount()}</span>
              </button>
              <button type="button" class="mobile-toggle" id="mobile-open-btn" aria-label="Open menu">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </header>

        <div class="mobile-nav-backdrop" id="mobile-backdrop"></div>
        <aside class="mobile-nav" id="mobile-nav" aria-label="Mobile Navigation">
          <div class="mobile-nav-head">
            <a href="index.html" class="brand">
              <span class="brand-mark">Aurelia</span>
              <span class="brand-sub">Kitchen &amp; Hearth</span>
            </a>
            <button type="button" class="icon-close" id="mobile-close-btn" aria-label="Close menu">${icons.close}</button>
          </div>
          <ul class="mobile-nav-links">
            ${navItems.map((n, idx) => `
              <li>
                <a href="${n.href}" class="${pageKey === n.key ? 'active' : ''}">
                  <span>${n.label}</span>
                  <span class="nav-count">0${idx + 1}</span>
                </a>
              </li>
            `).join('')}
            <li>
              <a href="reservations.html" class="${pageKey === 'reservations' ? 'active' : ''}">
                <span>Reserve Table</span>
                <span class="nav-count">08</span>
              </a>
            </li>
          </ul>
          <div style="margin-top:auto;">
            <a href="reservations.html" class="btn btn-primary" style="width:100%;">Book a Table ${icons.arrowRight}</a>
          </div>
        </aside>
      `;
    }

    const footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a href="index.html" class="brand" style="color:#FFFDF9;">
                  <span class="brand-mark">Aurelia</span>
                  <span class="brand-sub" style="color:rgba(255,253,249,0.65);">Kitchen &amp; Hearth</span>
                </a>
                <p>Seasonal Mediterranean cooking shaped by white oak embers, small-farm harvests, and warm hospitality in the heart of the Arts District.</p>
              </div>
              <div class="footer-col">
                <h4>Explore Menus</h4>
                <ul class="footer-links">
                  <li><a href="starters.html">Starters &amp; Small Plates</a></li>
                  <li><a href="mains.html">Wood-Fired Mains</a></li>
                  <li><a href="pizza.html">Sourdough Pizzas</a></li>
                  <li><a href="desserts.html">Artisanal Desserts</a></li>
                  <li><a href="drinks.html">Craft Drinks &amp; Cellar</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>Visit</h4>
                <ul class="footer-links">
                  <li><a href="reservations.html">Reserve a Table</a></li>
                  <li><a href="about.html">Our Story &amp; Kitchen</a></li>
                  <li><a href="reservations.html#private-dining">Private Dining</a></li>
                  <li><a href="index.html#signatures">Chef Signatures</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>Hours &amp; Location</h4>
                <p style="font-size:0.86rem;color:var(--ink-on-dark-muted);line-height:1.75;">
                  ${DATA.brand.address}<br>
                  Tue – Thu: 5:00 PM – 10:00 PM<br>
                  Fri – Sun: 12:00 PM – 11:00 PM<br>
                  <span style="color:#F0C9BA;display:inline-block;margin-top:6px;">${DATA.brand.phone}</span>
                </p>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} Aurelia Kitchen &amp; Hearth. All rights reserved.</span>
              <span>Crafted for warm gatherings &amp; unhurried dining.</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Shared Cart Drawer + Quick-View Modal + Confirmation Modal + Toast container
    const overlays = document.createElement('div');
    overlays.innerHTML = `
      <div class="drawer-backdrop" id="cart-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="Your Order Tray">
        <div class="drawer-header">
          <div>
            <h2>Your Order Tray</h2>
            <p style="font-size:0.8rem;color:var(--ink-muted);">Prepared fresh for table service or pickup</p>
          </div>
          <button type="button" class="icon-close" id="cart-close-btn" aria-label="Close tray">${icons.close}</button>
        </div>
        <div class="drawer-items" id="cart-items-list"></div>
        <div class="drawer-footer" id="cart-footer" hidden>
          <div class="summary-row"><span>Subtotal</span><span id="cart-subtotal">$0</span></div>
          <div class="summary-row"><span>Service &amp; Tax (8%)</span><span id="cart-tax">$0</span></div>
          <div class="summary-row total"><span>Total</span><span id="cart-total">$0</span></div>
          <button type="button" class="btn btn-primary" style="width:100%;" id="checkout-btn">Place Order ${icons.arrowRight}</button>
        </div>
      </aside>

      <div class="modal-backdrop" id="dish-modal-backdrop" role="dialog" aria-modal="true" aria-label="Dish details">
        <div class="modal-dialog">
          <button type="button" class="icon-close modal-close" id="dish-modal-close" aria-label="Close dialog">${icons.close}</button>
          <div id="dish-modal-body"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="confirm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Confirmation">
        <div class="modal-dialog confirm-dialog">
          <div class="confirm-check">${icons.check}</div>
          <h2 id="confirm-title">Order Confirmed</h2>
          <p id="confirm-message" style="color:var(--ink-secondary);font-size:0.94rem;"></p>
          <div class="confirm-ref" id="confirm-ref">AUR-1042</div>
          <div>
            <button type="button" class="btn btn-dark" id="confirm-ok-btn">Continue Exploring</button>
          </div>
        </div>
      </div>

      <div class="toast-container" id="toast-container" aria-live="polite"></div>
    `;
    document.body.appendChild(overlays);
  }

  /* ------------------------------------------------------------------------
     Cart Drawer Rendering & Events
     ------------------------------------------------------------------------ */
  function updateCartUI(bumpBadge) {
    const cart = loadCart();
    const count = getCartCount();
    const badge = document.getElementById('header-cart-count');
    const cartBtn = document.getElementById('cart-open-btn');
    if (badge) {
      badge.textContent = count;
      if (bumpBadge) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
        if (cartBtn) {
          cartBtn.classList.remove('jelly');
          void cartBtn.offsetWidth;
          cartBtn.classList.add('jelly');
        }
      }
    }

    const listEl = document.getElementById('cart-items-list');
    const footerEl = document.getElementById('cart-footer');
    if (!listEl || !footerEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty">
          <h3>Your tray is waiting</h3>
          <p>Explore any category menu to add seasonal dishes and craft pours.</p>
          <a href="starters.html" class="btn btn-outline btn-sm" style="margin-top:18px;">Browse Starters</a>
        </div>
      `;
      footerEl.hidden = true;
      return;
    }

    let subtotal = 0;
    listEl.innerHTML = cart.map((entry) => {
      const item = getItemById(entry.id);
      if (!item) return '';
      const lineTotal = item.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4>${item.name}</h4>
              <span class="cart-item-price">${formatPrice(lineTotal)}</span>
            </div>
            <div class="cart-item-actions">
              <div class="qty-stepper">
                <button type="button" data-qty-id="${item.id}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-id="${item.id}" data-qty-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item" data-remove-id="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('cart-tax').textContent = formatPrice(tax);
    document.getElementById('cart-total').textContent = formatPrice(total);
    footerEl.hidden = false;
  }

  function openCart() {
    document.getElementById('cart-drawer').classList.add('open');
    document.getElementById('cart-backdrop').classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeCart() {
    document.getElementById('cart-drawer').classList.remove('open');
    document.getElementById('cart-backdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('leaving');
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Quick-View Dish Modal
     ------------------------------------------------------------------------ */
  function openDishModal(id) {
    const item = getItemById(id);
    if (!item) return;
    const body = document.getElementById('dish-modal-body');
    let modalQty = 1;
    body.innerHTML = `
      <div class="dish-modal-grid">
        <div class="dish-modal-media">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="dish-modal-content">
          <span class="eyebrow">${item.category}</span>
          <h2>${item.name}</h2>
          <div class="modal-price">${formatPrice(item.price)}</div>
          <div class="modal-tags">
            ${item.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
          </div>
          <p style="font-size:0.94rem;color:var(--ink-secondary);line-height:1.7;">${item.description}</p>
          <div class="modal-detail-box">
            <strong>Sommelier &amp; Bar Pairing</strong>
            ${item.pairing}
          </div>
          <div class="modal-detail-box">
            <strong>Allergens &amp; Prep Time</strong>
            ${item.allergens} · Ready in ~${item.prepTime}
          </div>
          <div class="modal-actions">
            <div class="qty-stepper" style="height:44px;">
              <button type="button" id="modal-qty-minus" style="width:36px;height:44px;">−</button>
              <span id="modal-qty-val" style="min-width:30px;">1</span>
              <button type="button" id="modal-qty-plus" style="width:36px;height:44px;">+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1;" id="modal-add-btn">
              Add to Tray · ${formatPrice(item.price)}
            </button>
          </div>
        </div>
      </div>
    `;

    const qtyVal = document.getElementById('modal-qty-val');
    const addBtn = document.getElementById('modal-add-btn');
    const syncBtn = () => {
      qtyVal.textContent = modalQty;
      addBtn.textContent = `Add to Tray · ${formatPrice(item.price * modalQty)}`;
    };

    document.getElementById('modal-qty-minus').onclick = () => {
      if (modalQty > 1) { modalQty--; syncBtn(); }
    };
    document.getElementById('modal-qty-plus').onclick = () => {
      modalQty++;
      syncBtn();
    };
    addBtn.onclick = () => {
      addToCart(item.id, modalQty);
      closeDishModal();
    };

    document.getElementById('dish-modal-backdrop').classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeDishModal() {
    document.getElementById('dish-modal-backdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  /* ------------------------------------------------------------------------
     Confirmation Modal
     ------------------------------------------------------------------------ */
  function openConfirmModal(title, message, refCode) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    document.getElementById('confirm-ref').textContent = refCode;
    document.getElementById('confirm-modal-backdrop').classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeConfirmModal() {
    document.getElementById('confirm-modal-backdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  /* ------------------------------------------------------------------------
     Render Dish Cards (Reusable across Home & Category Pages)
     ------------------------------------------------------------------------ */
  function buildDishCardHTML(item, idx = 0) {
    const delayClass = `reveal-delay-${(idx % 3) + 1}`;
    return `
      <div class="dish-card-scene reveal ${delayClass}" data-dish-scene="${item.id}">
        <div class="dish-card-flipper">
          <article class="dish-card dish-face-front" data-id="${item.id}" data-tilt>
            <div class="tilt-glare" aria-hidden="true"></div>
            <div class="dish-media" data-open-dish="${item.id}">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
              <div class="dish-badges">
                ${item.featured ? `<span class="badge badge-featured">Signature</span>` : ''}
                ${item.tags.slice(0, 1).map((t) => `<span class="badge badge-diet">${t}</span>`).join('')}
              </div>
              <button type="button" class="dish-quick-hint" data-open-dish="${item.id}" aria-label="Quick view ${item.name}">
                ${icons.eye}
              </button>
            </div>
            <div class="dish-body">
              <div class="dish-head">
                <h3 class="dish-title" data-open-dish="${item.id}">${item.name}</h3>
                <span class="dish-price">${formatPrice(item.price)}</span>
              </div>
              <p class="dish-desc">${item.description}</p>
              <div class="dish-foot">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="dish-meta">${icons.clock} ${item.prepTime}</span>
                  <button type="button" class="flip-toggle-btn" data-flip-id="${item.id}" aria-label="Flip card for pairing">↻ 3D Flip</button>
                </div>
                <button type="button" class="btn-add" data-add-id="${item.id}">
                  ${icons.plus} <span>Add</span>
                </button>
              </div>
            </div>
          </article>

          <div class="dish-face-back" aria-label="${item.name} chef details">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="badge badge-featured">Chef Notes</span>
                <button type="button" class="flip-toggle-btn" data-flip-id="${item.id}" aria-label="Flip back">↺ Front</button>
              </div>
              <h3 style="font-family:var(--font-serif);font-size:1.45rem;line-height:1.12;margin-bottom:10px;">${item.name}</h3>
              <div class="back-chip-row">
                ${item.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="back-info-pill">
                <strong>Best Paired With</strong>
                ${item.pairing}
              </div>
              <div class="back-info-pill">
                <strong>Allergens &amp; Ready Time</strong>
                ${item.allergens} · ~${item.prepTime}
              </div>
            </div>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-add-id="${item.id}">Add · ${formatPrice(item.price)}</button>
              <button type="button" class="btn btn-outline btn-sm" data-open-dish="${item.id}">Zoom</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Home Page Population
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const catGrid = document.getElementById('home-category-grid');
    if (catGrid) {
      catGrid.innerHTML = DATA.categories.map((cat, idx) => `
        <a href="${cat.href}" class="category-card ${cat.wide ? 'wide' : ''} reveal reveal-delay-${(idx % 3) + 1}" data-tilt>
          <div class="tilt-glare" aria-hidden="true"></div>
          <img src="${cat.heroImage}" alt="${cat.fullTitle}" loading="lazy">
          <div class="category-card-body">
            <div>
              <span class="category-tag">${cat.eyebrow} · ${cat.countLabel}</span>
              <h3>${cat.fullTitle}</h3>
              <p>${cat.description}</p>
            </div>
            <span class="category-arrow" aria-hidden="true">${icons.arrowUpRight}</span>
          </div>
        </a>
      `).join('');
    }

    const sigGrid = document.getElementById('home-signatures-grid');
    if (sigGrid) {
      const picks = [
        getItemById('st-burrata'),
        getItemById('mn-seabass'),
        getItemById('pz-margherita'),
        getItemById('mn-ribeye'),
        getItemById('ds-fig-tart'),
        getItemById('dr-blood-orange')
      ].filter(Boolean);
      sigGrid.innerHTML = picks.map((item, idx) => buildDishCardHTML(item, idx)).join('');
    }

    const quoteGrid = document.getElementById('home-quotes-grid');
    if (quoteGrid) {
      quoteGrid.innerHTML = DATA.testimonials.map((t, idx) => `
        <blockquote class="quote-card reveal reveal-delay-${idx + 1}" data-tilt>
          <div class="tilt-glare" aria-hidden="true"></div>
          <div class="quote-stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="quote-text">“${t.quote}”</p>
          <footer class="quote-author">
            <strong>${t.author}</strong>
            <span>${t.role}</span>
          </footer>
        </blockquote>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Category Page Population (Starters / Mains / Pizza / Desserts / Drinks)
     ------------------------------------------------------------------------ */
  function initCategoryPage() {
    const categorySlug = document.body.dataset.category;
    if (!categorySlug) return;

    // Render sibling category strip switcher
    const stripMount = document.getElementById('category-strip-mount');
    if (stripMount) {
      stripMount.innerHTML = `
        <div class="category-strip">
          <div class="container">
            <div class="category-strip-inner">
              <div class="cat-pills">
                ${DATA.categories.map((c) => `
                  <a href="${c.href}" class="cat-pill ${c.slug === categorySlug ? 'active' : ''}">${c.label}</a>
                `).join('')}
              </div>
              <span style="font-size:0.78rem;color:var(--ink-muted);white-space:nowrap;">Click any dish for pairing &amp; notes</span>
            </div>
          </div>
        </div>
      `;
    }

    const items = DATA.items.filter((i) => i.category === categorySlug);
    const gridEl = document.getElementById('category-dish-grid');
    const filtersEl = document.getElementById('category-filters');
    const searchInput = document.getElementById('menu-search');
    const sortSelect = document.getElementById('menu-sort');
    const countLabel = document.getElementById('category-results-count');

    if (!gridEl) return;

    // Dynamic tags
    const uniqueTags = Array.from(new Set(items.flatMap((i) => i.tags)));
    let activeFilter = 'All';
    let searchTerm = '';
    let sortBy = 'featured';

    if (filtersEl) {
      filtersEl.innerHTML = ['All', ...uniqueTags].map((tag) => `
        <button type="button" class="filter-btn ${tag === 'All' ? 'active' : ''}" data-filter="${tag}">${tag}</button>
      `).join('');

      filtersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        filtersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderList();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        renderList();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        renderList();
      });
    }

    function renderList() {
      let filtered = items.filter((item) => {
        const matchesTag = activeFilter === 'All' || item.tags.includes(activeFilter);
        const matchesSearch = !searchTerm ||
          item.name.toLowerCase().includes(searchTerm) ||
          item.description.toLowerCase().includes(searchTerm) ||
          item.tags.some((t) => t.toLowerCase().includes(searchTerm));
        return matchesTag && matchesSearch;
      });

      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else filtered.sort((a, b) => Number(b.featured) - Number(a.featured));

      if (countLabel) {
        countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'selection' : 'selections'}`;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div class="empty-state">
            <h3>No dishes match that filter</h3>
            <p style="color:var(--ink-secondary);">Try clearing your search or choosing another dietary preference.</p>
            <button type="button" class="btn btn-outline btn-sm" style="margin-top:16px;" id="reset-filters-btn">Show All</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-filters-btn');
        if (resetBtn) {
          resetBtn.onclick = () => {
            activeFilter = 'All';
            searchTerm = '';
            if (searchInput) searchInput.value = '';
            filtersEl?.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'All'));
            renderList();
          };
        }
        return;
      }

      gridEl.innerHTML = filtered.map((item, idx) => buildDishCardHTML(item, idx)).join('');
      observeReveals();
      init3DTilt();
    }

    // Render "Explore Next Category" banner cards
    const nextCatMount = document.getElementById('next-category-mount');
    if (nextCatMount) {
      const idx = DATA.categories.findIndex((c) => c.slug === categorySlug);
      const others = [
        DATA.categories[(idx + 1) % DATA.categories.length],
        DATA.categories[(idx + 2) % DATA.categories.length]
      ];
      nextCatMount.innerHTML = others.map((cat) => `
        <a href="${cat.href}" class="category-card wide reveal" style="min-height:300px;" data-tilt>
          <div class="tilt-glare" aria-hidden="true"></div>
          <img src="${cat.heroImage}" alt="${cat.fullTitle}" loading="lazy">
          <div class="category-card-body">
            <div>
              <span class="category-tag">Continue to · ${cat.countLabel}</span>
              <h3>${cat.fullTitle}</h3>
            </div>
            <span class="category-arrow" aria-hidden="true">${icons.arrowUpRight}</span>
          </div>
        </a>
      `).join('');
    }

    renderList();
  }

  /* ------------------------------------------------------------------------
     Reservations Form Handler
     ------------------------------------------------------------------------ */
  function initReservationsPage() {
    const form = document.getElementById('reservation-form');
    if (!form) return;

    const dateInput = document.getElementById('res-date');
    if (dateInput) {
      const today = new Date();
      dateInput.value = today.toISOString().split('T')[0];
      dateInput.min = today.toISOString().split('T')[0];
    }

    let selectedTime = '7:00 PM';
    const slots = document.querySelectorAll('.time-slot');
    slots.forEach((slot) => {
      slot.addEventListener('click', () => {
        slots.forEach((s) => s.classList.remove('selected'));
        slot.classList.add('selected');
        selectedTime = slot.dataset.time;
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('res-name').value.trim();
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;
      const seating = form.querySelector('input[name="seating"]:checked')?.value || 'Main Dining';
      const ref = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
      openConfirmModal(
        `Table Reserved, ${name || 'Guest'}`,
        `We look forward to hosting ${guests} on ${date} at ${selectedTime} in our ${seating}. A reminder will be sent shortly.`,
        ref
      );
      form.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
      slots.forEach((s, idx) => s.classList.toggle('selected', idx === 3));
      selectedTime = '7:00 PM';
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Effects: Header Transparency + Reveal + Gentle Hero Parallax
     ------------------------------------------------------------------------ */
  let revealObserver;

  function observeReveals() {
    const targets = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    targets.forEach((el) => revealObserver.observe(el));
  }

  function initScrollChoreography() {
    const header = document.getElementById('site-header');
    const hasHero = document.body.dataset.heroHeader === 'true';
    const parallaxMedia = document.querySelector('.hero-media img, .page-hero-media img');

    const onScroll = () => {
      const y = window.scrollY;
      if (header && hasHero) {
        header.classList.toggle('scrolled', y > 40);
        header.classList.toggle('over-hero', y <= 40);
      }
      if (parallaxMedia && y < window.innerHeight * 1.1) {
        parallaxMedia.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(1.04)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Smooth Cross-Page Transitions (progressive enhancement)
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    const supportsVT = typeof document.startViewTransition === 'function' && CSS.supports?.('view-transition-name: root');
    if (supportsVT) return;

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 240);
    });

    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
    });
  }

  /* ------------------------------------------------------------------------
     Global Delegated Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Cart open/close
    document.getElementById('cart-open-btn')?.addEventListener('click', openCart);
    document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);

    // Mobile menu open/close
    const mobileNav = document.getElementById('mobile-nav');
    const mobileBackdrop = document.getElementById('mobile-backdrop');
    document.getElementById('mobile-open-btn')?.addEventListener('click', () => {
      mobileNav?.classList.add('open');
      mobileBackdrop?.classList.add('open');
      document.body.classList.add('modal-open');
    });
    const closeMobile = () => {
      mobileNav?.classList.remove('open');
      mobileBackdrop?.classList.remove('open');
      document.body.classList.remove('modal-open');
    };
    document.getElementById('mobile-close-btn')?.addEventListener('click', closeMobile);
    mobileBackdrop?.addEventListener('click', closeMobile);

    // Modals close
    document.getElementById('dish-modal-close')?.addEventListener('click', closeDishModal);
    document.getElementById('dish-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'dish-modal-backdrop') closeDishModal();
    });
    document.getElementById('confirm-ok-btn')?.addEventListener('click', closeConfirmModal);
    document.getElementById('confirm-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'confirm-modal-backdrop') closeConfirmModal();
    });

    // Escape closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeDishModal();
        closeConfirmModal();
        closeMobile();
      }
    });

    // Checkout button
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      const ref = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
      const count = getCartCount();
      clearCart();
      closeCart();
      openConfirmModal(
        'Order Sent to Kitchen',
        `Our hearth team has received your ${count} ${count === 1 ? 'item' : 'items'} and is preparing them fresh now.`,
        ref
      );
    });

    // Delegated clicks for add-to-cart, 3D card flip, quick view, and cart controls
    document.body.addEventListener('click', (e) => {
      const flipBtn = e.target.closest('[data-flip-id]');
      if (flipBtn) {
        const scene = document.querySelector(`[data-dish-scene="${flipBtn.dataset.flipId}"]`);
        if (scene) scene.classList.toggle('is-flipped');
        return;
      }

      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        spawn3DConfetti(addBtn);
        flyOrbToTray(addBtn);
        addToCart(addBtn.dataset.addId, 1);
        const orig = addBtn.innerHTML;
        addBtn.classList.add('added');
        addBtn.innerHTML = `<span>Added! ✓</span>`;
        setTimeout(() => {
          addBtn.classList.remove('added');
          addBtn.innerHTML = orig;
        }, 900);
        return;
      }

      const openDish = e.target.closest('[data-open-dish]');
      if (openDish) {
        openDishModal(openDish.dataset.openDish);
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-id]');
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const removeBtn = e.target.closest('[data-remove-id]');
      if (removeBtn) {
        removeFromCart(removeBtn.dataset.removeId);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive 3D Tilt & Glossy Glare on Cartoon Cards
     ------------------------------------------------------------------------ */
  function init3DTilt() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    document.querySelectorAll('[data-tilt]:not([data-tilt-ready])').forEach((card) => {
      card.dataset.tiltReady = 'true';
      const glare = card.querySelector('.tilt-glare');

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 14;
        const rotX = (0.5 - py) * 12;
        card.style.transition = 'transform 0.08s ease-out, box-shadow 0.2s';
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px) scale(1.02)`;
        if (glare) {
          glare.style.opacity = '1';
          glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.42), transparent 58%)`;
        }
      });

      card.addEventListener('pointerleave', () => {
        card.style.transition = 'transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s';
        card.style.transform = '';
        if (glare) glare.style.opacity = '0';
      });
    });
  }

  /* ------------------------------------------------------------------------
     MEGA 3D FX: Ambient Particles, 3D Carousel, Confetti Burst & Flying Orb
     ------------------------------------------------------------------------ */
  function init3DBackgroundParticles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = document.createElement('div');
    layer.className = 'bg-3d-particles';
    layer.setAttribute('aria-hidden', 'true');
    const colors = ['#FFC233', '#FF5A3D', '#2EB872', '#7E63FF', '#3CC7F4'];
    const shapes = ['cube', 'orb', 'diamond'];
    let html = '';
    for (let i = 0; i < 16; i++) {
      const size = 14 + Math.floor(Math.random() * 22);
      const left = Math.floor(Math.random() * 96);
      const dur = 16 + Math.floor(Math.random() * 18);
      const delay = -(Math.random() * 24).toFixed(1);
      const color = colors[i % colors.length];
      const shape = shapes[i % shapes.length];
      html += `<span class="p3d ${shape}" style="width:${size}px;height:${size}px;left:${left}%;background:${color};animation-duration:${dur}s;animation-delay:${delay}s;"></span>`;
    }
    layer.innerHTML = html;
    document.body.prepend(layer);
  }

  function init3DCarousel() {
    const ring = document.getElementById('carousel-3d-ring');
    const stage = document.getElementById('carousel-3d-stage');
    if (!ring || !stage) return;

    const cats = DATA.categories;
    const count = cats.length;
    const angleStep = 360 / count;
    const radius = window.innerWidth < 640 ? 225 : window.innerWidth < 960 ? 280 : 340;

    ring.innerHTML = cats.map((cat, idx) => `
      <a href="${cat.href}" class="carousel-3d-panel" style="transform: rotateY(${idx * angleStep}deg) translateZ(${radius}px);">
        <img src="${cat.heroImage}" alt="${cat.fullTitle}" loading="lazy">
        <div class="carousel-3d-panel-body">
          <span>${cat.countLabel}</span>
          <h3>${cat.fullTitle}</h3>
        </div>
      </a>
    `).join('');

    let angle = 0;
    let isDragging = false;
    let startX = 0;
    let startAngle = 0;
    let moved = false;
    let paused = false;

    const applyAngle = () => {
      ring.style.transform = `translateZ(-${radius * 0.25}px) rotateY(${angle}deg)`;
    };
    applyAngle();

    document.getElementById('carousel-prev')?.addEventListener('click', () => {
      angle += angleStep;
      applyAngle();
    });
    document.getElementById('carousel-next')?.addEventListener('click', () => {
      angle -= angleStep;
      applyAngle();
    });

    stage.addEventListener('mouseenter', () => { paused = true; });
    stage.addEventListener('mouseleave', () => { paused = false; isDragging = false; ring.classList.remove('dragging'); });

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      moved = false;
      startX = e.clientX;
      startAngle = angle;
      ring.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      angle = startAngle + dx * 0.45;
      applyAngle();
    });

    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      ring.classList.remove('dragging');
      // Snap gently to nearest card
      angle = Math.round(angle / angleStep) * angleStep;
      applyAngle();
    });

    ring.addEventListener('click', (e) => {
      if (moved) e.preventDefault();
    });

    // Gentle auto-spin when idle
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        if (!paused && !isDragging) {
          angle -= angleStep;
          applyAngle();
        }
      }, 3600);
    }
  }

  function initHeroParallax3D() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const stickers = hero.querySelectorAll('.float-sticker');
    const copy = hero.querySelector('.hero-copy');

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      stickers.forEach((s, idx) => {
        const depth = (idx + 1) * 18;
        s.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0) rotate(${(nx * 14).toFixed(1)}deg)`;
      });
      if (copy) {
        copy.style.transform = `perspective(1000px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg)`;
      }
    });

    hero.addEventListener('pointerleave', () => {
      stickers.forEach((s) => { s.style.transform = ''; });
      if (copy) copy.style.transform = '';
    });
  }

  function injectSpinCoin() {
    const stat = document.querySelector('.page-hero-inner');
    if (!stat || document.querySelector('.spin-coin')) return;
    const coin = document.createElement('div');
    coin.className = 'spin-coin';
    coin.setAttribute('aria-hidden', 'true');
    coin.innerHTML = 'FRESH<br>★ 3D ★<br>900°F';
    stat.appendChild(coin);
  }

  function spawn3DConfetti(originEl) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#FFC233', '#FF5A3D', '#2EB872', '#7E63FF', '#3CC7F4', '#FFFFFF'];

    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-3d';
      const theta = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 85;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${(Math.cos(theta) * dist).toFixed(1)}px`);
      p.style.setProperty('--dy', `${(Math.sin(theta) * dist - 28).toFixed(1)}px`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 900);
    }
  }

  function flyOrbToTray(originEl) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = document.getElementById('cart-open-btn');
    if (!target) return;
    const start = originEl.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const orb = document.createElement('span');
    orb.className = 'flying-orb';
    orb.textContent = '★';
    orb.style.left = `${start.left + start.width / 2 - 15}px`;
    orb.style.top = `${start.top + start.height / 2 - 15}px`;
    document.body.appendChild(orb);

    requestAnimationFrame(() => {
      const dx = end.left + end.width / 2 - (start.left + start.width / 2);
      const dy = end.top + end.height / 2 - (start.top + start.height / 2);
      orb.style.transform = `translate(${dx}px, ${dy}px) scale(0.45) rotate(540deg)`;
      orb.style.opacity = '0.2';
    });
    setTimeout(() => orb.remove(), 660);
  }

  /* ------------------------------------------------------------------------
     Animated Buttons: Click Ripple Shockwave & Magnetic Micro-Pull
     ------------------------------------------------------------------------ */
  function initAnimatedButtons() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Click ripple on every interactive button
    document.body.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('.btn, .btn-add, .cart-trigger, .filter-btn, .cat-pill, .time-slot, .carousel-btn, .flip-toggle-btn');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.65;
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);
    });

    // Magnetic subtle follow on desktop pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.body.addEventListener('pointermove', (e) => {
      const btn = e.target.closest('.btn, .carousel-btn, .cart-trigger');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    });

    document.body.addEventListener('pointerout', (e) => {
      const btn = e.target.closest('.btn, .carousel-btn, .cart-trigger');
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.translate = '';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderShell();
    updateCartUI(false);
    initHomePage();
    initCategoryPage();
    initReservationsPage();
    bindEvents();
    initScrollChoreography();
    initPageTransitions();
    observeReveals();
    init3DTilt();
    init3DBackgroundParticles();
    init3DCarousel();
    initHeroParallax3D();
    injectSpinCoin();
    initAnimatedButtons();
  });
})();
