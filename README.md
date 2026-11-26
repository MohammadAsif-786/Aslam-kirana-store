<!doctype html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>अस्लम किराना स्टोर | Aslam Kirana Store</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Noto+Sans+Devanagari:wght@600;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- Warm Kirana Store Ambient Backdrop -->
  <div class="store-bg" aria-hidden="true">
    <div class="shelf-glow shelf-glow-1"></div>
    <div class="shelf-glow shelf-glow-2"></div>
    <div class="shelf-bokeh"></div>
  </div>

  <!-- Step 1: Minimal Welcome Gate (Only Customer / Wholesaler Choice) -->
  <section class="entry-screen" id="entry-screen" aria-label="Choose Customer or Wholesaler">
    <div class="entry-card">
      <div class="entry-brand" id="entry-brand">
        <span class="brand-hi" id="entry-name-hi">अस्लम</span>
        <span class="brand-sub-hi" id="entry-sub-hi">किराना स्टोर</span>
      </div>
      <h1 class="entry-title">घर का सामान, <span class="hero-highlight">सस्ते दाम</span> पर!</h1>
      <p class="entry-prompt">Aap kaun hain? Aage badhne ke liye apna option chunein:</p>
      <div class="entry-options">
        <button type="button" class="entry-option-btn customer" id="choose-customer">
          <span class="entry-opt-icon">🛒</span>
          <span class="entry-opt-text">
            <strong>Customer (खुदरा)</strong>
            <small>Ghar ke liye saara saman &amp; rate dekhein</small>
          </span>
          <span class="entry-arrow">→</span>
        </button>
        <button type="button" class="entry-option-btn wholesale" id="choose-wholesale">
          <span class="entry-opt-icon">📦</span>
          <span class="entry-opt-text">
            <strong>Wholesaler (थोक)</strong>
            <small>Thok list banayein aur WhatsApp par poochhein</small>
          </span>
          <span class="entry-arrow">→</span>
        </button>
      </div>
    </div>
  </section>

  <!-- Step 2: Minimal Store Header (Shown after choosing role) -->
  <header class="topbar" id="store-header" hidden>
    <div class="topbar-inner">
      <div class="topbar-main">
        <a href="#top" class="brand" aria-label="Aslam Kirana Store Home">
          <span class="brand-hi" id="brand-hi">अस्लम</span>
          <span class="brand-sub-hi" id="brand-sub-hi">किराना स्टोर</span>
        </a>

        <form class="search-wrap" role="search" onsubmit="return false;">
          <span class="search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M20 20l-3.5-3.5"></path>
            </svg>
          </span>
          <input id="search-input" type="search" placeholder="Search atta, dal, oil..." aria-label="Search kirana products">
          <button type="button" class="search-bag-btn" id="search-clear" title="Clear search" aria-label="Search or browse catalog">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 7h12l1 13H5L6 7z"></path>
              <path d="M9 7a3 3 0 0 1 6 0"></path>
            </svg>
          </button>
        </form>

        <button type="button" class="thaila-btn" id="thaila-open" aria-label="Open Thaila Cart">
          <span class="thaila-icon-wrap">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="20" r="1.5"></circle>
              <circle cx="18" cy="20" r="1.5"></circle>
              <path d="M2 3h3l2.4 12.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.7L21 7H6"></path>
            </svg>
            <span class="thaila-badge" id="thaila-count">0</span>
          </span>
          <span class="thaila-label">Thaila</span>
        </button>
      </div>

      <!-- Category Tabs -->
      <nav class="cat-nav" aria-label="Product categories">
        <div class="cat-tabs" id="cat-tabs"></div>
      </nav>
    </div>
  </header>

  <main id="top" class="page-shell" hidden>
    <!-- Minimal Store Strip -->
    <div class="minimal-top-strip">
      <div class="store-pill">
        <span class="dot-live"></span>
        <span id="store-badge-text">ताज़ा स्टॉक • रोज़ सुबह 7 से रात 10 तक</span>
      </div>
      <div class="strip-right">
        <button type="button" class="switch-role-btn" id="btn-change-role">⇄ Badlo (<span id="current-role-label">Customer</span>)</button>
        <a class="call-mini-btn" id="hero-call" href="tel:+919999999999">📞 Call</a>
      </div>
    </div>

    <!-- Wooden-Framed Chalkboard Product Showcase -->
    <section id="board" class="board-section" aria-label="Products Board">
      <div class="wood-frame">
        <span class="brass-corner tl" aria-hidden="true"></span>
        <span class="brass-corner tr" aria-hidden="true"></span>
        <span class="brass-corner bl" aria-hidden="true"></span>
        <span class="brass-corner br" aria-hidden="true"></span>

        <div class="chalkboard">
          <div class="board-header">
            <div>
              <h2 class="board-title" id="board-title">सामान की लिस्ट</h2>
              <p class="board-subtitle" id="board-subtitle">सही सामान चुनें और WhatsApp पर ऑर्डर लिखवाएं</p>
            </div>
            <div class="board-meta">
              <span class="mode-chip" id="mode-chip">Customer Rate</span>
              <span class="count-chip" id="visible-count">0 items</span>
            </div>
          </div>

          <!-- Top 2 Featured Cards (in All / default view) -->
          <div class="featured-grid" id="featured-grid"></div>

          <!-- Remaining / Filtered Product List -->
          <div class="product-stack" id="product-stack"></div>

          <div class="empty-state" id="empty-state" hidden>
            <p>Koi saman nahi mila. Search saaf karein ya doosri category dekhein.</p>
            <button type="button" class="btn-outline-gold" id="btn-show-all">Sab Saman Dikhao</button>
          </div>

          <!-- Chalkboard Trust Footer -->
          <div class="trust-strip">
            <div class="trust-item">
              <svg viewBox="0 0 28 28" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 10h18l-1.5 13h-15L5 10z"></path>
                <path d="M9 10V7a5 5 0 0 1 10 0v3"></path>
                <path d="M10.5 16.5l2.2 2.2 4.8-4.8"></path>
              </svg>
              <div>
                <strong>Dukaan Pickup</strong>
                <span>सीधे दुकान से ताज़ा सामान</span>
              </div>
            </div>
            <div class="trust-item">
              <svg viewBox="0 0 28 28" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 2l3 2.5 3.8-.5 1.2 3.6 3.5 1.7-.7 3.7 2 3.2-2.5 2.8.2 3.8-3.7.9-1.9 3.3-3.9-.6-3 2.5-3-2.5-3.9.6-1.9-3.3-3.7-.9.2-3.8-2.5-2.8 2-3.2-.7-3.7 3.5-1.7 1.2-3.6 3.8.5L14 2z"></path>
                <path d="M9.5 14.5l3 3 6-6"></path>
              </svg>
              <div>
                <strong>Authentic Quality</strong>
                <span>100% असली और शुद्ध</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Store Info & Footer -->
    <section class="info-section" aria-label="Store Details">
      <div class="info-card">
        <div class="info-col">
          <h3 id="info-store-name">अस्लम किराना स्टोर (Aslam Kirana Store)</h3>
          <p id="info-hours"></p>
          <p id="info-address"></p>
        </div>
        <div class="info-actions">
          <a class="cta-primary" id="info-call" href="tel:+919999999999">📞 Call Karo</a>
          <a class="cta-secondary" href="#board">🛒 Aur Saman Dekho</a>
        </div>
      </div>
    </section>
  </main>

  <!-- Sticky Bottom WhatsApp Order Bar -->
  <div class="bottom-bar" id="bottom-bar" hidden>
    <button type="button" class="bar-summary" id="bar-open-thaila">
      <strong id="bar-count">Thaila khali hai</strong>
      <span id="bar-savings">Saman jodne ke liye ADD dabayein</span>
    </button>
    <a class="wa-btn" id="wa-order-btn" href="#board" target="_blank" rel="noopener" aria-disabled="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.2.3-.3.4l-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1.3.1 1.7.8 2 .9.3.1.5.2.5.4.1.2.1.9-.1 1.5z"/>
      </svg>
      <span>WhatsApp Order</span>
    </a>
  </div>

  <!-- Thaila (Cart) Drawer -->
  <div class="drawer-backdrop" id="thaila-drawer" hidden>
    <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Aapka Thaila">
      <div class="drawer-head">
        <div>
          <h3>🧺 Aapka Thaila</h3>
          <p id="drawer-mode-text">Customer Rate</p>
        </div>
        <button type="button" class="icon-close" id="thaila-close" aria-label="Close Thaila">✕</button>
      </div>
      <div class="drawer-body" id="thaila-items"></div>
      <div class="drawer-foot">
        <div class="drawer-cust">
          <input id="cust-name" type="text" placeholder="Aapka naam (optional)">
          <input id="cust-addr" type="text" placeholder="Note / Pickup time ya phone (optional)">
        </div>
        <div class="drawer-totals">
          <div class="tot-row"><span>Kul Billed Amount</span><strong id="drawer-total">₹0</strong></div>
          <div class="tot-row save" id="drawer-save-row"><span>Aapki Bachat (Savings)</span><strong id="drawer-savings">₹0</strong></div>
        </div>
        <div class="drawer-actions">
          <button type="button" class="btn-clear-cart" id="btn-clear-cart">Thaila Khali</button>
          <a class="wa-btn full" id="drawer-wa-btn" href="#board" target="_blank" rel="noopener" aria-disabled="true">WhatsApp par Bhejo</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Admin PIN Lock Modal (Hidden for normal users) -->
  <div class="pin-modal" id="pin-modal" hidden role="dialog" aria-modal="true" aria-label="Admin Login">
    <div class="pin-card">
      <div class="pin-head">
        <h3>🔐 Admin Login</h3>
        <button type="button" class="icon-close pin-close" id="pin-close" aria-label="Close">✕</button>
      </div>
      <p class="pin-sub">Sirf dukaan ke admin ke liye. Apna Admin PIN daalein:</p>
      <input id="pin-input" type="password" inputmode="numeric" maxlength="12" placeholder="Admin PIN (default: 1234)">
      <p class="form-msg" id="pin-msg" role="alert"></p>
      <div class="admin-btn-row">
        <button type="button" class="cta-primary" id="pin-submit" style="width:100%">Unlock Admin Panel</button>
      </div>
    </div>
  </div>

  <!-- Admin Panel Modal -->
  <div class="admin-modal" id="admin-modal" hidden role="dialog" aria-modal="true" aria-label="Dukandaar Admin Panel">
    <div class="admin-sheet">
      <div class="admin-head">
        <h2>⚙️ Dukandaar Admin Panel</h2>
        <div style="display:flex;gap:.45rem;align-items:center;flex-wrap:wrap">
          <span class="cat-chip" id="sync-status-chip">💾 Local</span>
          <button type="button" class="mini-btn danger" id="admin-lock-btn">🔒 Lock</button>
          <button type="button" class="icon-close" id="admin-close" aria-label="Close Admin">✕</button>
        </div>
      </div>

      <div class="admin-tabs" role="tablist">
        <button type="button" class="admin-tab active" id="tab-btn-catalog" role="tab" aria-selected="true">📦 Store &amp; Catalog</button>
        <button type="button" class="admin-tab" id="tab-btn-parcha" role="tab" aria-selected="false">🧾 Gudam &amp; Parcha</button>
      </div>

      <div id="admin-pane-catalog">
        <div class="admin-block">
          <h3>Dukaan ki Jaankari</h3>
          <div class="form-grid">
            <div>
              <label for="f-name-hi">Hindi Naam</label>
              <input id="f-name-hi" type="text">
            </div>
            <div>
              <label for="f-sub-hi">Subtitle (e.g. किराना स्टोर)</label>
              <input id="f-sub-hi" type="text">
            </div>
            <div>
              <label for="f-phone">WhatsApp Number (91 ke saath)</label>
              <input id="f-phone" type="text" inputmode="numeric">
            </div>
            <div>
              <label for="f-hours">Khulne ka Samay</label>
              <input id="f-hours" type="text">
            </div>
            <div>
              <label for="f-addr">Dukaan ka Pata</label>
              <input id="f-addr" type="text">
            </div>
            <div>
              <label for="f-pin">Admin PIN (sirf Admin access ke liye)</label>
              <input id="f-pin" type="text" inputmode="numeric" maxlength="12" placeholder="1234">
            </div>
          </div>
        </div>

        <div class="admin-block">
          <h3>Categories Manage Karein</h3>
          <div class="cat-add-row">
            <input id="cat-new-input" type="text" placeholder="Nayi category likhein (e.g. Dairy, Puja)">
            <button type="button" class="cta-primary" id="cat-add-btn">+ Add Category</button>
          </div>
          <p class="form-msg" id="cat-msg" role="alert"></p>
          <div class="cat-chip-list" id="adm-cat-chips"></div>
        </div>

        <div class="admin-block">
          <h3 id="adm-form-title">Naya Saman Jodo</h3>
          <div class="form-grid">
            <div>
              <label for="i-n">Saman ka Naam</label>
              <input id="i-n" type="text" placeholder="e.g. Aashirvaad Atta">
            </div>
            <div>
              <label for="i-u-val">Maatra (gr / kg / pk)</label>
              <div class="unit-split">
                <input id="i-u-val" type="text" inputmode="decimal" placeholder="e.g. 5, 250, 1">
                <select id="i-u-unit" aria-label="Maatra unit">
                  <option value="kg">kg</option>
                  <option value="gr">gr</option>
                  <option value="pk">pk</option>
                  <option value="L">L</option>
                  <option value="ml">ml</option>
                  <option value="pc">pc</option>
                </select>
              </div>
            </div>
            <div>
              <label for="i-cat">Category</label>
              <select id="i-cat"></select>
            </div>
            <div>
              <label for="i-pack">Pack Graphic (Default Icon)</label>
              <select id="i-pack">
                <option value="atta">Atta Sack</option>
                <option value="salt">Orange Pouch</option>
                <option value="oil">Oil Bottle</option>
                <option value="tea">Tea Box</option>
                <option value="dal">Dal Pouch</option>
                <option value="masala">Masala Box</option>
                <option value="snack">Snacks Pack</option>
                <option value="rice">Rice Sack</option>
              </select>
            </div>
            <div>
              <label for="i-mrp">MRP (₹)</label>
              <input id="i-mrp" type="number" min="0" step="1">
            </div>
            <div>
              <label for="i-rp">Customer Price (₹)</label>
              <input id="i-rp" type="number" min="0" step="1">
            </div>
            <div>
              <label for="i-wp">Wholesale Price (₹ - sirf record ke liye)</label>
              <input id="i-wp" type="number" min="0" step="1">
            </div>
          </div>

          <div class="photo-opt-box">
            <label>Item Photo (Optional: Upload ya Camera se khinchein)</label>
            <div class="photo-opt-row">
              <input id="i-img-file" type="file" accept="image/*" hidden>
              <input id="i-img-cam" type="file" accept="image/*" capture="environment" hidden>
              <button type="button" class="mini-btn" id="btn-img-upload">📁 Upload Image</button>
              <button type="button" class="mini-btn" id="btn-img-camera">📷 Camera (Optional)</button>
              <button type="button" class="mini-btn danger" id="btn-img-clear" hidden>✕ Photo Hatao</button>
            </div>
            <div class="cam-live-box" id="cam-live-box" hidden>
              <video id="cam-video" autoplay playsinline muted></video>
              <div class="cam-live-actions">
                <button type="button" class="cta-primary" id="btn-cam-snap">📸 Photo Khincho</button>
                <button type="button" class="mini-btn danger" id="btn-cam-stop">Band Karein</button>
              </div>
            </div>
            <div class="img-preview-wrap" id="img-preview-wrap" hidden>
              <img id="i-img-preview" alt="Item photo preview">
              <span>Custom photo select ho gayi hai</span>
            </div>
          </div>

          <p class="form-msg" id="adm-msg" role="alert"></p>
          <div class="admin-btn-row">
            <button type="button" class="cta-primary" id="adm-save-item">Saman Jodo</button>
            <button type="button" class="cta-secondary" id="adm-cancel-item" hidden>Cancel</button>
          </div>
        </div>

        <div class="admin-block">
          <div class="admin-list-head">
            <h3>Saman ki List</h3>
            <div class="admin-btn-row">
              <button type="button" class="mini-btn" id="adm-export">Download JSON</button>
              <button type="button" class="mini-btn danger" id="adm-reset">Reset Default</button>
            </div>
          </div>
          <div id="adm-list"></div>
        </div>
      </div>

      <!-- Gudam Stock Check & Self Parcha Builder -->
      <div id="admin-pane-parcha" hidden>
        <div class="admin-block">
          <h3>Step 1: Gudam Select Karein</h3>
          <p class="gudam-hint">Har gudam par click karke usme rakhe items dekhein — koi item khatam ho toh wahin se Parche me jodein ya doosre gudam me shift karein.</p>
          <div class="room-chips" id="parcha-room-chips"></div>
          <div class="cat-add-row" style="margin-top:.65rem">
            <input id="parcha-room-input" type="text" placeholder="Naya Gudam likhein (e.g. Gudam 3, Chhat Wala Gudam)">
            <button type="button" class="mini-btn" id="parcha-room-add">+ Add Gudam</button>
          </div>
        </div>

        <div class="admin-block">
          <div class="admin-list-head">
            <h3 id="gudam-items-heading">Step 2: Is Gudam ke Items</h3>
            <label class="inline-check">
              <input type="checkbox" id="parcha-show-rate" checked>
              <span>Parcha me Bhav (₹) dikhao</span>
            </label>
          </div>

          <!-- Add catalog item into currently selected Gudam -->
          <div class="gudam-assign-bar">
            <select id="gudam-add-select" aria-label="Select item to add to Gudam"></select>
            <button type="button" class="mini-btn" id="gudam-add-btn">+ Is Gudam me Add</button>
          </div>

          <input id="parcha-search" type="search" placeholder="Is gudam me saman khojein (spelling mistake bhi chalegi)..." style="margin:.6rem 0">
          <div class="parcha-items-list" id="parcha-items-list"></div>
        </div>

        <div class="admin-block">
          <div class="admin-list-head">
            <h3>Step 3: Final Parcha (Sabhi Gudam se Chune Items)</h3>
            <span class="cat-chip" id="parcha-count-chip">0 items</span>
          </div>
          <div class="parcha-preview-card" id="parcha-preview"></div>
          <div class="form-grid" style="margin-top:.75rem">
            <div>
              <label for="parcha-wa-phone">Khud ka WhatsApp Number (91 ke saath)</label>
              <input id="parcha-wa-phone" type="text" inputmode="numeric">
            </div>
            <div>
              <label for="parcha-note">Extra Note (optional)</label>
              <input id="parcha-note" type="text" placeholder="e.g. Subah mandi se lana hai">
            </div>
          </div>
          <p class="form-msg" id="parcha-msg" role="alert"></p>
          <div class="admin-btn-row">
            <button type="button" class="cta-primary" id="btn-parcha-download">⬇️ Parcha Download (PNG)</button>
            <a class="wa-btn" id="btn-parcha-wa" href="#admin" target="_blank" rel="noopener">💬 Khud ke WhatsApp par Bhejo</a>
            <button type="button" class="mini-btn danger" id="btn-parcha-clear">Clear Parcha</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script src="supabase-config.js"></script>
  <script src="app.js"></script>
</body>
</html>
