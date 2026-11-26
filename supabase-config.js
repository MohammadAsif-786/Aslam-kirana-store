:root {
  --emerald-950: #0a2414;
  --emerald-900: #0f2f1c;
  --emerald-800: #135424;
  --emerald-700: #17782f;
  --emerald-600: #22993c;
  --gold-400: #ffd329;
  --gold-500: #f6b519;
  --saffron: #e67317;
  --red-off: #b82924;
  --wood-light: #a66c38;
  --wood-dark: #5c3414;
  --brass: #d9b153;
  --ink: #18261a;
  --muted: #5a6b5c;
  --card-bg: #ffffff;
  --wa-green: #25d366;
  --font-display: "Noto Sans Devanagari", "Bricolage Grotesque", "Nirmala UI", system-ui, sans-serif;
  --font-body: "Bricolage Grotesque", "Noto Sans Devanagari", "Nirmala UI", system-ui, sans-serif;
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-body);
  color: #ffffff;
  background: #1a2a19;
  min-height: 100vh;
  overflow-x: hidden;
  padding-bottom: calc(5.2rem + env(safe-area-inset-bottom, 0px));
}

[hidden] {
  display: none !important;
}

/* Warm Blurred Kirana Store Background */
.store-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(circle at 20% 28%, rgba(255, 198, 72, 0.36) 0%, transparent 42%),
    radial-gradient(circle at 82% 24%, rgba(255, 118, 54, 0.25) 0%, transparent 40%),
    radial-gradient(circle at 50% 65%, rgba(42, 132, 62, 0.35) 0%, transparent 55%),
    linear-gradient(180deg, #2a2414 0%, #172315 55%, #0e190e 100%);
  overflow: hidden;
}

.shelf-glow {
  position: absolute;
  inset: -10%;
  background-image:
    repeating-linear-gradient(
      0deg,
      rgba(255, 200, 90, 0.06) 0px,
      rgba(255, 200, 90, 0.06) 14px,
      transparent 14px,
      transparent 96px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(255, 224, 130, 0.06) 0px,
      rgba(255, 224, 130, 0.06) 36px,
      rgba(220, 75, 45, 0.05) 36px,
      rgba(220, 75, 45, 0.05) 72px,
      rgba(45, 165, 82, 0.06) 72px,
      rgba(45, 165, 82, 0.06) 110px
    );
  filter: blur(22px);
  opacity: 0.75;
}

.shelf-glow-2 {
  transform: rotate(-4deg) scale(1.1);
  opacity: 0.45;
}

.shelf-bokeh {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 12% 52%, rgba(255, 204, 64, 0.22) 0 38px, transparent 42px),
    radial-gradient(circle at 88% 48%, rgba(255, 166, 52, 0.2) 0 44px, transparent 48px),
    radial-gradient(circle at 8% 78%, rgba(255, 225, 130, 0.16) 0 56px, transparent 60px),
    radial-gradient(circle at 92% 76%, rgba(86, 201, 108, 0.16) 0 54px, transparent 58px);
  filter: blur(12px);
}

/* Sticky Top Header */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: linear-gradient(180deg, #ffcb1f 0%, #379c2d 30%, #106d27 100%);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.38);
  border-bottom: 2px solid rgba(255, 211, 41, 0.45);
}

.topbar-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0.65rem 1rem 0;
}

.topbar-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.brand {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  line-height: 0.94;
  padding: 0.1rem 0.2rem;
  flex-shrink: 0;
}

.brand-hi {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(1.55rem, 3.2vw, 2.25rem);
  color: #ffd329;
  letter-spacing: -0.01em;
  text-shadow:
    -2px -2px 0 #104919,
     2px -2px 0 #104919,
    -2px  2px 0 #104919,
     2px  2px 0 #104919,
     0    4px 0 #0b3311,
     0    7px 12px rgba(0, 0, 0, 0.45);
}

.brand-sub-hi {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(0.9rem, 1.8vw, 1.18rem);
  color: #ffe269;
  text-shadow:
    -1.5px -1.5px 0 #104919,
     1.5px -1.5px 0 #104919,
    -1.5px  1.5px 0 #104919,
     1.5px  1.5px 0 #104919,
     0      2.5px 0 #0b3311;
}

.search-wrap {
  flex: 1 1 210px;
  min-width: 0;
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 999px;
  padding: 0.24rem 0.28rem 0.24rem 0.85rem;
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.08), 0 3px 10px rgba(0, 0, 0, 0.18);
}

.search-icon {
  color: #6b7b6e;
  display: flex;
  align-items: center;
  margin-right: 0.45rem;
}

.search-wrap input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  font: inherit;
  font-size: 0.95rem;
  color: var(--ink);
  background: transparent;
}

.search-wrap input::placeholder {
  color: #7c8b7f;
}

.search-bag-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: linear-gradient(135deg, #279d42, #126d27);
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.search-bag-btn:hover {
  transform: scale(1.06);
}

.thaila-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  background: linear-gradient(180deg, #1b8b34, #0f5f21);
  color: #fff;
  border: 2px solid rgba(255, 211, 41, 0.65);
  border-radius: 999px;
  padding: 0.42rem 0.95rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.28);
  transition: transform 0.14s ease, filter 0.14s ease;
}

.thaila-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.thaila-icon-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.thaila-badge {
  position: absolute;
  top: -7px;
  right: -8px;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--gold-400);
  color: #103b17;
  font-size: 0.72rem;
  font-weight: 800;
  display: grid;
  place-items: center;
  border: 1.5px solid #104919;
}

/* Category Tabs */
.cat-nav {
  margin-top: 0.45rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.cat-nav::-webkit-scrollbar {
  display: none;
}

.cat-tabs {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  justify-content: flex-start;
}

.cat-tab {
  position: relative;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.86);
  font: inherit;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.52rem 0.95rem 0.62rem;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.cat-tab:hover {
  color: #fff;
}

.cat-tab.active {
  color: var(--gold-400);
}

.cat-tab.active::after {
  content: "";
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0;
  height: 3.5px;
  border-radius: 999px 999px 0 0;
  background: var(--gold-400);
  box-shadow: 0 0 10px rgba(255, 211, 41, 0.7);
}

/* Main Page Shell */
.page-shell {
  max-width: 1180px;
  margin: 0 auto;
  padding: 1.25rem 1rem 2rem;
}

/* Hero + 3D Character Stage */
.hero-stage {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 1.25rem;
  padding: 0.6rem 0 0.4rem;
}

.store-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.34rem 0.8rem;
  border-radius: 999px;
  background: rgba(13, 46, 23, 0.78);
  border: 1px solid rgba(255, 211, 41, 0.42);
  color: #ffe891;
  font-size: 0.84rem;
  font-weight: 600;
  margin-bottom: 0.85rem;
  backdrop-filter: blur(8px);
}

.dot-live {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #44e56d;
  box-shadow: 0 0 8px #44e56d;
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(2.15rem, 5vw, 3.65rem);
  line-height: 1.12;
  margin: 0 0 0.7rem;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65);
}

.hero-highlight {
  color: var(--gold-400);
  text-shadow: 0 3px 16px rgba(255, 198, 41, 0.35), 0 4px 12px rgba(0, 0, 0, 0.6);
}

.hero-desc {
  margin: 0 0 1rem;
  color: rgba(255, 255, 255, 0.88);
  font-size: 1rem;
  line-height: 1.55;
  max-width: 34rem;
}

/* Customer / Wholesaler Switcher */
.role-card {
  background: rgba(14, 42, 22, 0.82);
  border: 1.5px solid rgba(255, 211, 41, 0.4);
  border-radius: 18px;
  padding: 0.8rem 0.95rem;
  max-width: 26rem;
  backdrop-filter: blur(8px);
  margin-bottom: 1rem;
}

.role-label {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: #ffe27a;
  margin-bottom: 0.45rem;
}

.seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}

.seg button {
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  padding: 0.5rem 0.7rem;
  font: inherit;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  transition: all 0.15s ease;
}

.seg button.on {
  background: linear-gradient(180deg, #ffd83d, #f5ae15);
  color: #172d18;
  border-color: #fff0a8;
  box-shadow: 0 3px 10px rgba(245, 174, 21, 0.35);
}

.role-note {
  margin: 0.48rem 0 0;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.8);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.cta-primary,
.cta-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.14s ease, filter 0.14s ease;
}

.cta-primary {
  background: linear-gradient(180deg, #2fb84d, #19812e);
  color: #fff;
  border: 2px solid #ffd329;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.32);
}

.cta-secondary {
  background: rgba(255, 255, 255, 0.94);
  color: var(--ink);
  border: 2px solid #182e1a;
}

.cta-primary:hover,
.cta-secondary:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}

/* 3D Mascot Stage */
.mascot-stage {
  position: relative;
  height: clamp(320px, 44vw, 440px);
  border-radius: 26px;
  background: radial-gradient(circle at 50% 42%, rgba(255, 214, 79, 0.18), rgba(10, 32, 16, 0.35) 68%, transparent 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  user-select: none;
}

#mascot-canvas {
  width: 100%;
  height: 100%;
  display: block;
  cursor: grab;
  touch-action: pan-y;
}

#mascot-canvas:active {
  cursor: grabbing;
}

.mascot-speech {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  background: #fffdf2;
  color: var(--ink);
  font-weight: 700;
  font-size: 0.86rem;
  padding: 0.42rem 0.9rem;
  border-radius: 999px;
  border: 2px solid #184a21;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.32);
  white-space: nowrap;
  z-index: 4;
  pointer-events: none;
  animation: floatBadge 3s ease-in-out infinite;
}

@keyframes floatBadge {
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, -4px); }
}

.mascot-loader {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  color: #ffe99e;
  font-size: 0.88rem;
  font-weight: 600;
  pointer-events: none;
}

.spinner {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 3px solid rgba(255, 211, 41, 0.25);
  border-top-color: var(--gold-400);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.mascot-controls {
  position: absolute;
  bottom: 10px;
  right: 12px;
  display: flex;
  gap: 0.4rem;
  z-index: 4;
}

.mini-pill {
  border: 1px solid rgba(255, 211, 41, 0.55);
  background: rgba(11, 38, 19, 0.84);
  color: #ffe99b;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.32rem 0.68rem;
  border-radius: 999px;
  cursor: pointer;
  backdrop-filter: blur(6px);
}

.mini-pill:hover {
  background: rgba(24, 78, 37, 0.95);
}

/* Wooden-Framed Chalkboard Showcase */
.board-section {
  position: relative;
  margin-top: -0.6rem;
  z-index: 3;
}

.wood-frame {
  position: relative;
  padding: 16px;
  border-radius: 26px;
  background:
    linear-gradient(135deg, #8b5626 0%, #5e3413 35%, #7c4b20 68%, #4d290c 100%);
  box-shadow:
    0 24px 54px rgba(0, 0, 0, 0.62),
    inset 0 2px 3px rgba(255, 224, 175, 0.35),
    inset 0 -3px 6px rgba(0, 0, 0, 0.55);
  border: 2px solid #3a1d07;
}

.brass-corner {
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: linear-gradient(135deg, #f3d478 0%, #b5882c 60%, #e4c15a 100%);
  border: 1.5px solid #583a0b;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
  z-index: 2;
  pointer-events: none;
}

.brass-corner::after {
  content: "";
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #61410d;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.brass-corner.tl { top: 4px; left: 4px; }
.brass-corner.tr { top: 4px; right: 4px; }
.brass-corner.bl { bottom: 4px; left: 4px; }
.brass-corner.br { bottom: 4px; right: 4px; }

.chalkboard {
  background:
    radial-gradient(circle at 50% 15%, rgba(32, 104, 58, 0.42), transparent 60%),
    linear-gradient(180deg, #0f321e 0%, #0b2617 100%);
  border-radius: 16px;
  padding: 1.25rem;
  border: 2px solid #081c10;
  box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.55);
}

.board-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px dashed rgba(255, 224, 130, 0.28);
}

.board-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2.6vw, 1.7rem);
  color: #ffe175;
}

.board-subtitle {
  margin: 0.15rem 0 0;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.76);
}

.board-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.mode-chip,
.count-chip {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
}

.mode-chip {
  background: rgba(255, 211, 41, 0.18);
  border: 1px solid rgba(255, 211, 41, 0.55);
  color: var(--gold-400);
}

.count-chip {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.88);
}

/* Featured 2-Column Product Grid */
.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
  margin-bottom: 0.95rem;
}

.prod-card {
  background: var(--card-bg);
  color: var(--ink);
  border-radius: 16px;
  padding: 0.9rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.34);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.prod-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.42);
}

.prod-visual {
  height: 112px;
  border-radius: 12px;
  background: radial-gradient(circle at 50% 50%, #fbfaf2 0%, #f1efe2 100%);
  display: grid;
  place-items: center;
  padding: 0.4rem;
}

.prod-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 800;
  color: #162217;
  line-height: 1.25;
}

.price-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.42rem;
}

.price-now {
  font-size: 1.22rem;
  font-weight: 800;
  color: var(--saffron);
}

.price-mrp {
  font-size: 0.86rem;
  color: #7d867e;
  text-decoration: line-through;
}

.price-off {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--red-off);
}

.prod-subnote {
  font-size: 0.76rem;
  color: var(--muted);
  margin-top: -0.25rem;
}

.action-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: auto;
}

.btn-add {
  flex: 1;
  min-height: 38px;
  border: 0;
  border-radius: 9px;
  background: linear-gradient(180deg, #2da843 0%, #167a29 100%);
  color: #fff;
  font: inherit;
  font-weight: 800;
  font-size: 0.84rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  padding: 0.4rem 0.7rem;
  box-shadow: 0 3px 8px rgba(22, 122, 41, 0.3);
  transition: filter 0.14s ease, transform 0.12s ease;
}

.btn-add:hover {
  filter: brightness(1.07);
}

.btn-add:active {
  transform: scale(0.97);
}

.btn-add.in-cart {
  background: linear-gradient(180deg, #1d6431 0%, #10451f 100%);
}

.qty-pill {
  display: inline-flex;
  align-items: center;
  border: 1.5px solid #2b8e41;
  border-radius: 9px;
  background: #f5fbf6;
  height: 38px;
  overflow: hidden;
  flex-shrink: 0;
}

.qty-pill button {
  width: 31px;
  height: 100%;
  border: 0;
  background: transparent;
  color: #167a29;
  font: inherit;
  font-size: 1.08rem;
  font-weight: 800;
  cursor: pointer;
}

.qty-pill button:hover {
  background: rgba(45, 168, 67, 0.14);
}

.qty-pill span {
  min-width: 24px;
  text-align: center;
  font-weight: 800;
  font-size: 0.92rem;
  color: var(--ink);
}

/* Horizontal Product Stack (Desktop 2-col, Mobile 1-col like mockup) */
.product-stack {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.prod-row {
  background: var(--card-bg);
  color: var(--ink);
  border-radius: 16px;
  padding: 0.82rem 0.95rem;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.32);
  display: grid;
  grid-template-columns: 82px minmax(0, 1fr);
  gap: 0.85rem;
  align-items: center;
  transition: transform 0.15s ease;
}

.prod-row:hover {
  transform: translateY(-2px);
}

.prod-row-visual {
  width: 82px;
  height: 82px;
  border-radius: 12px;
  background: radial-gradient(circle at 50% 50%, #fbfaf2 0%, #f1efe2 100%);
  display: grid;
  place-items: center;
  padding: 0.25rem;
}

.prod-row-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.empty-state {
  text-align: center;
  padding: 2rem 1rem;
  color: #ffe99b;
}

.btn-outline-gold {
  margin-top: 0.5rem;
  border: 1.5px solid var(--gold-400);
  background: transparent;
  color: var(--gold-400);
  border-radius: 999px;
  padding: 0.5rem 1.2rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

/* Trust Strip inside Chalkboard */
.trust-strip {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px dashed rgba(255, 224, 130, 0.28);
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: #f6d36b;
}

.trust-item strong {
  display: block;
  color: #ffffff;
  font-size: 0.95rem;
}

.trust-item span {
  display: block;
  font-size: 0.78rem;
  color: rgba(255, 232, 165, 0.86);
}

/* Store Info Card */
.info-section {
  margin-top: 1.6rem;
}

.info-card {
  background: rgba(14, 44, 24, 0.86);
  border: 1.5px solid rgba(255, 211, 41, 0.42);
  border-radius: 22px;
  padding: 1.25rem 1.4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  backdrop-filter: blur(10px);
}

.info-col h3 {
  margin: 0 0 0.35rem;
  color: var(--gold-400);
  font-size: 1.2rem;
}

.info-col p {
  margin: 0.15rem 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.94rem;
}

.info-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.btn-admin-open {
  min-height: 44px;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 255, 255, 0.38);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.btn-admin-open:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Sticky Bottom Order Bar */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  background: rgba(11, 35, 19, 0.95);
  backdrop-filter: blur(12px);
  border-top: 2px solid rgba(255, 211, 41, 0.5);
  padding: 0.6rem 1rem calc(0.6rem + env(safe-area-inset-bottom, 0px));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
}

.bar-summary {
  border: 0;
  background: transparent;
  color: #fff;
  text-align: left;
  font: inherit;
  cursor: pointer;
  padding: 0;
  min-width: 0;
  flex: 1;
}

.bar-summary strong {
  display: block;
  font-size: 0.98rem;
  color: var(--gold-400);
}

.bar-summary span {
  display: block;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.8);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  background: var(--wa-green);
  color: #0b2613;
  font: inherit;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(37, 211, 102, 0.35);
  flex-shrink: 0;
}

.wa-btn[aria-disabled="true"] {
  opacity: 0.52;
  filter: grayscale(0.3);
}

.wa-btn.full {
  flex: 1;
}

/* Thaila Slide-Over Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(0, 0, 0, 0.62);
  display: flex;
  justify-content: flex-end;
  backdrop-filter: blur(4px);
}

.drawer-panel {
  width: min(100%, 420px);
  height: 100%;
  background: #f8faf5;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  box-shadow: -12px 0 36px rgba(0, 0, 0, 0.45);
}

.drawer-head {
  background: linear-gradient(135deg, #136e27, #0c4719);
  color: #fff;
  padding: 1rem 1.15rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.drawer-head h3 {
  margin: 0;
  color: var(--gold-400);
}

.drawer-head p {
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  opacity: 0.85;
}

.icon-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 0.9rem 1.1rem;
}

.cart-row {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid #e1e8dc;
}

.cart-row-info {
  flex: 1;
  min-width: 0;
}

.cart-row-info strong {
  display: block;
  font-size: 0.94rem;
}

.cart-row-info small {
  color: var(--muted);
}

.drawer-foot {
  border-top: 2px solid #dfe7da;
  padding: 0.9rem 1.1rem calc(1rem + env(safe-area-inset-bottom, 0px));
  background: #ffffff;
}

.drawer-cust {
  display: grid;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.drawer-cust input {
  width: 100%;
  padding: 0.55rem 0.8rem;
  border: 1.5px solid #cbd7c6;
  border-radius: 10px;
  font: inherit;
  font-size: 0.9rem;
}

.drawer-totals {
  margin-bottom: 0.75rem;
}

.tot-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.98rem;
  margin-bottom: 0.2rem;
}

.tot-row.save {
  color: #167a29;
  font-size: 0.88rem;
}

.drawer-actions {
  display: flex;
  gap: 0.6rem;
}

.btn-clear-cart {
  min-height: 44px;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  border: 1.5px solid #c6d1c2;
  background: #fff;
  color: var(--ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

/* Admin Modal */
.admin-modal {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(8, 22, 12, 0.85);
  overflow-y: auto;
  padding: 1rem;
  backdrop-filter: blur(6px);
}

.admin-sheet {
  max-width: 680px;
  margin: 0.5rem auto 2.5rem;
  background: #f7faf3;
  color: var(--ink);
  border-radius: 22px;
  padding: 1.35rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}

.admin-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.admin-head h2 {
  margin: 0;
  font-size: 1.35rem;
}

.admin-head .icon-close {
  background: #173a1e;
  color: #fff;
}

.admin-block {
  background: #ffffff;
  border: 1px solid #dbe4d4;
  border-radius: 16px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.admin-block h3 {
  margin: 0 0 0.75rem;
  font-size: 1.05rem;
  color: #125620;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
}

.admin-block label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  margin: 0.45rem 0 0.2rem;
  color: #324634;
}

.admin-block input,
.admin-block select {
  width: 100%;
  padding: 0.52rem 0.72rem;
  border: 1.5px solid #c9d5c2;
  border-radius: 10px;
  font: inherit;
  font-size: 0.92rem;
  background: #fff;
  color: var(--ink);
}

.form-msg {
  margin: 0.55rem 0 0;
  color: #b82924;
  font-weight: 700;
  font-size: 0.86rem;
}

.admin-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.admin-list-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
}

.admin-list-head h3 {
  margin: 0;
}

.mini-btn {
  border: 1.5px solid #2b7a38;
  background: #edf7ee;
  color: #155922;
  border-radius: 999px;
  padding: 0.34rem 0.8rem;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.mini-btn.danger {
  border-color: #c94842;
  background: #fdf0ef;
  color: #9e221c;
}

.adm-item-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0;
  border-bottom: 1px solid #e6ede1;
}

.adm-item-row span {
  flex: 1;
  font-size: 0.9rem;
}

/* Responsive Mobile Layout (matches portrait mockup cleanly!) */
@media (max-width: 860px) {
  .hero-stage {
    grid-template-columns: 1fr;
    gap: 0.35rem;
    padding-top: 0.25rem;
  }

  .hero-copy {
    text-align: left;
  }

  .mascot-stage {
    height: 310px;
    margin-bottom: -1.4rem;
  }

  .product-stack {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .topbar-inner {
    padding: 0.55rem 0.75rem 0;
  }

  .thaila-label {
    display: inline;
    font-size: 0.86rem;
  }

  .wood-frame {
    padding: 11px;
    border-radius: 20px;
  }

  .chalkboard {
    padding: 0.85rem;
  }

  .featured-grid {
    gap: 0.65rem;
  }

  .prod-card {
    padding: 0.7rem;
  }

  .prod-visual {
    height: 92px;
  }

  .action-row {
    flex-direction: column;
    align-items: stretch;
  }

  .qty-pill {
    justify-content: space-between;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}

/* Product Custom Uploaded / Camera Images */
.prod-visual img,
.prod-row-visual img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px;
}

.price-wholesale-hidden {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: #136124;
  background: #e9f6eb;
  border: 1px solid #b5deb9;
  border-radius: 8px;
  padding: 0.24rem 0.55rem;
}

/* Admin Tabs & Category Manager */
.admin-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.admin-tab {
  border: 1.5px solid #c6d6c1;
  background: #ffffff;
  color: var(--ink);
  border-radius: 14px;
  padding: 0.62rem 0.8rem;
  font: inherit;
  font-weight: 800;
  font-size: 0.92rem;
  cursor: pointer;
}

.admin-tab.active {
  background: linear-gradient(180deg, #1d8a35, #125f21);
  color: #ffe373;
  border-color: #0e4a19;
  box-shadow: 0 4px 12px rgba(18, 95, 33, 0.28);
}

.cat-add-row {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex-wrap: wrap;
}

.cat-add-row input {
  flex: 1 1 180px;
}

.cat-chip-list,
.room-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.65rem;
}

.cat-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: #eef6ec;
  border: 1.5px solid #bfd4ba;
  border-radius: 999px;
  padding: 0.28rem 0.72rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--ink);
}

.cat-chip button {
  border: 0;
  background: transparent;
  color: #a62621;
  font-weight: 800;
  cursor: pointer;
  padding: 0 0.15rem;
  font-size: 0.92rem;
}

/* Optional Image Upload & Camera Box */
.photo-opt-box {
  margin-top: 0.65rem;
  padding: 0.75rem;
  border: 1.5px dashed #bfd0b8;
  border-radius: 12px;
  background: #f9fcf7;
}

.photo-opt-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}

.cam-live-box {
  margin-top: 0.7rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
}

.cam-live-box video {
  width: min(100%, 300px);
  border-radius: 12px;
  border: 2px solid #166a27;
  background: #000;
}

.cam-live-actions {
  display: flex;
  gap: 0.5rem;
}

.img-preview-wrap {
  margin-top: 0.65rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.img-preview-wrap img {
  width: 64px;
  height: 64px;
  object-fit: contain;
  border-radius: 10px;
  border: 1.5px solid #c3d3bd;
  background: #fff;
}

.img-preview-wrap span {
  font-size: 0.84rem;
  font-weight: 600;
  color: #196b29;
}

/* Self Parcha Builder */
.room-chip {
  border: 1.5px solid #bdd0b8;
  background: #f4faf2;
  color: var(--ink);
  border-radius: 999px;
  padding: 0.38rem 0.85rem;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

.room-chip.active {
  background: #ffd329;
  border-color: #9e6b05;
  color: #1b2816;
  box-shadow: 0 2px 8px rgba(217, 177, 83, 0.38);
}

.inline-check {
  display: inline-flex !important;
  align-items: center;
  gap: 0.35rem;
  margin: 0 !important;
  cursor: pointer;
}

.inline-check input {
  width: auto !important;
}

.parcha-items-list {
  max-height: 260px;
  overflow-y: auto;
  border: 1px solid #e1e8dc;
  border-radius: 12px;
  padding: 0.35rem 0.65rem;
  background: #fcfef9;
}

.parcha-item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.48rem 0;
  border-bottom: 1px solid #e7eee3;
}

.parcha-item-row:last-child {
  border-bottom: 0;
}

.parcha-item-row strong {
  display: block;
  font-size: 0.9rem;
}

.parcha-item-row small {
  color: var(--muted);
  font-size: 0.78rem;
}

.parcha-preview-card {
  background: #fffdf4;
  border: 2px dashed #b98a38;
  border-radius: 14px;
  padding: 0.95rem 1.05rem;
  color: #1e241c;
  font-size: 0.9rem;
}

.parcha-paper-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.4rem;
  border-bottom: 1.5px solid #d9c496;
  padding-bottom: 0.45rem;
  margin-bottom: 0.55rem;
}

.parcha-paper-head h4 {
  margin: 0;
  font-size: 1.05rem;
  color: #135920;
}

.parcha-room-tag {
  display: inline-block;
  background: #ffe999;
  color: #4f3204;
  border-radius: 6px;
  padding: 0.14rem 0.5rem;
  font-weight: 800;
  font-size: 0.82rem;
  margin-bottom: 0.5rem;
}

.parcha-paper-row {
  display: flex;
  justify-content: space-between;
  padding: 0.24rem 0;
  border-bottom: 1px dotted #dfd3b8;
}

.parcha-paper-total {
  margin-top: 0.55rem;
  padding-top: 0.45rem;
  border-top: 1.5px solid #b98a38;
  display: flex;
  justify-content: space-between;
  font-weight: 800;
  font-size: 1rem;
  color: #135920;
}

/* Admin PIN Lock Modal */
.pin-modal {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(8, 22, 12, 0.86);
  display: grid;
  place-items: center;
  padding: 1rem;
  backdrop-filter: blur(8px);
}

.pin-card {
  width: min(100%, 360px);
  background: #f8fbf4;
  color: var(--ink);
  border-radius: 20px;
  padding: 1.25rem;
  border: 2px solid #ffd329;
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
}

.pin-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;
}

.pin-head h3 {
  margin: 0;
  color: #125620;
}

.pin-close {
  background: #173a1e !important;
  color: #fff !important;
}

.pin-sub {
  margin: 0 0 0.75rem;
  font-size: 0.88rem;
  color: var(--muted);
}

.pin-card input {
  width: 100%;
  padding: 0.6rem 0.8rem;
  border: 1.5px solid #bfd0b8;
  border-radius: 12px;
  font: inherit;
  font-size: 1rem;
  letter-spacing: 0.14em;
  text-align: center;
}

/* Unit Split Input (Value + gr/kg/pk) */
.unit-split {
  display: grid;
  grid-template-columns: 1fr 94px;
  gap: 0.45rem;
}

/* Gudam Stock Manager & Parcha Rows */
.gudam-hint {
  margin: 0 0 0.55rem;
  font-size: 0.82rem;
  color: var(--muted);
}

.gudam-assign-bar {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
  align-items: center;
  background: #f2f8ef;
  border: 1px solid #d5e4cf;
  border-radius: 12px;
  padding: 0.55rem;
}

.gudam-assign-bar select {
  flex: 1 1 200px;
}

.gudam-item-row {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid #e7eee3;
}

.gudam-item-row:last-child {
  border-bottom: 0;
}

.gudam-item-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.gudam-item-top strong {
  display: block;
  font-size: 0.92rem;
}

.gudam-item-top small {
  color: var(--muted);
  font-size: 0.78rem;
}

.gudam-item-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.gudam-shift-sel {
  width: auto !important;
  padding: 0.26rem 0.55rem !important;
  font-size: 0.78rem !important;
  border-radius: 999px !important;
  background: #eef5fc !important;
  border-color: #b9cfe6 !important;
}

.parcha-pick-btn {
  border: 1.5px solid #2b7a38;
  background: #eaf7ec;
  color: #135a20;
  border-radius: 999px;
  padding: 0.28rem 0.7rem;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
}

.parcha-pick-btn.picked {
  background: #17782f;
  color: #ffe270;
  border-color: #0e4a19;
}

.parcha-gudam-section {
  margin-top: 0.55rem;
}

/* Step 1: Minimal Welcome Gate (Customer vs Wholesaler) */
.entry-screen {
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: 1.25rem;
}

.entry-card {
  width: min(100%, 460px);
  background: rgba(12, 39, 20, 0.92);
  border: 2px solid rgba(255, 211, 41, 0.65);
  border-radius: 26px;
  padding: 1.75rem 1.4rem;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(12px);
}

.entry-brand {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  line-height: 0.95;
  margin-bottom: 0.9rem;
  cursor: default;
  user-select: none;
}

.entry-title {
  margin: 0 0 0.45rem;
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 4.4vw, 2.05rem);
  line-height: 1.22;
}

.entry-prompt {
  margin: 0 0 1.25rem;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.96rem;
}

.entry-options {
  display: grid;
  gap: 0.85rem;
}

.entry-option-btn {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  text-align: left;
  padding: 1rem 1.05rem;
  border-radius: 18px;
  border: 2px solid rgba(255, 211, 41, 0.45);
  background: rgba(255, 255, 255, 0.97);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}

.entry-option-btn:hover {
  transform: translateY(-2px);
  border-color: var(--gold-400);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.38);
}

.entry-option-btn:active {
  transform: scale(0.985);
}

.entry-opt-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #eaf7ec;
  display: grid;
  place-items: center;
  font-size: 1.55rem;
  flex-shrink: 0;
}

.entry-option-btn.wholesale .entry-opt-icon {
  background: #fff4d6;
}

.entry-opt-text {
  flex: 1;
  min-width: 0;
}

.entry-opt-text strong {
  display: block;
  font-size: 1.08rem;
  color: #114b1d;
}

.entry-opt-text small {
  display: block;
  margin-top: 0.14rem;
  font-size: 0.82rem;
  color: var(--muted);
}

.entry-arrow {
  font-size: 1.25rem;
  font-weight: 800;
  color: #167a29;
}

/* Step 2: Compact Store Strip (Minimal, No 3D Clutter) */
.minimal-top-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
}

.minimal-top-strip .store-pill {
  margin-bottom: 0;
}

.strip-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.switch-role-btn,
.call-mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.38rem 0.85rem;
  border-radius: 999px;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.switch-role-btn {
  border: 1.5px solid rgba(255, 211, 41, 0.55);
  background: rgba(14, 46, 22, 0.86);
  color: var(--gold-400);
}

.call-mini-btn {
  border: 1.5px solid #ffd329;
  background: #1c8a33;
  color: #fff;
}

.board-section {
  margin-top: 0;
}
