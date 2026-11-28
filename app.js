(function () {
  "use strict";

  var STORAGE_KEY = "aslam_kirana_store_v1";
  var DIRTY_KEY = "aslam_kirana_dirty_v1";

  var DEFAULT_CATEGORIES = ["Atta", "Dal", "Masale", "Oil", "Snacks"];
  var DEFAULT_ROOMS = [
    "Gudam 1 (Main)",
    "Gudam 2 (Upstairs)",
    "Dukaan Counter",
    "Store Room"
  ];
  var DEFAULT_GUDAM_ITEMS = {
    "Gudam 1 (Main)": ["atta-5", "rice-5", "moong-1", "toor-1", "chana-1", "sugar-1"],
    "Gudam 2 (Upstairs)": ["oil-1", "soya-1", "salt-1"],
    "Dukaan Counter": ["tea-250", "masala-1", "garam-100", "snack-1"],
    "Store Room": ["atta-5", "oil-1"]
  };

  var DEFAULT_DATA = {
    store: {
      nameHi: "ASLAM",
      subHi: "Kirana Store",
      phone: "919999999999",
      hours: "Roz subah 7:00 AM se raat 10:00 PM tak khula.",
      address: "Main Market, Gandhi Chowk ke paas • Dukaan se fresh saman lein.",
      adminPin: "1234"
    },
    categories: DEFAULT_CATEGORIES.slice(),
    rooms: DEFAULT_ROOMS.slice(),
    gudamItems: clone(DEFAULT_GUDAM_ITEMS),
    items: [
      { id: "atta-5", n: "Aashirvaad Atta (5kg)", u: "5kg", cat: "Atta", pack: "atta", mrp: 350, rp: 245, wp: 220, mq: 5, kw: "aata gehu wheat flour ashirwad" },
      { id: "salt-1", n: "Tata Salt (1kg)", u: "1kg", cat: "Masale", pack: "salt", mrp: 32, rp: 25, wp: 21, mq: 10, kw: "namak tatta sault iodized" },
      { id: "oil-1", n: "Fortune Mustard Oil (1L)", u: "1L", cat: "Oil", pack: "oil", mrp: 210, rp: 155, wp: 140, mq: 6, kw: "tel sarso sarson forchun mustrd" },
      { id: "tea-250", n: "Taj Mahal Tea (250g)", u: "250g", cat: "Snacks", pack: "tea", mrp: 190, rp: 145, wp: 132, mq: 6, kw: "chai patti chay tajmahal teaa" },
      { id: "moong-1", n: "Moong Dal (1kg)", u: "1kg", cat: "Dal", pack: "dal", mrp: 160, rp: 115, wp: 102, mq: 10, kw: "mung daal lentil" },
      { id: "toor-1", n: "Arhar / Toor Dal (1kg)", u: "1kg", cat: "Dal", pack: "dal", mrp: 185, rp: 138, wp: 124, mq: 10, kw: "tuvar tur daal arhar" },
      { id: "chana-1", n: "Desi Chana Dal (1kg)", u: "1kg", cat: "Dal", pack: "dal", mrp: 120, rp: 88, wp: 78, mq: 10, kw: "channa daal besan" },
      { id: "rice-5", n: "India Gate Basmati Rice (5kg)", u: "5kg", cat: "Atta", pack: "rice", mrp: 580, rp: 420, wp: 385, mq: 4, kw: "chawal chaval basmati rais" },
      { id: "masala-1", n: "MDH Haldi & Mirch Combo", u: "2x200g", cat: "Masale", pack: "masala", mrp: 170, rp: 125, wp: 110, mq: 6, kw: "turmeric chilli spices masale" },
      { id: "garam-100", n: "Everest Garam Masala (100g)", u: "100g", cat: "Masale", pack: "masala", mrp: 98, rp: 74, wp: 65, mq: 10, kw: "spice masala powder" },
      { id: "soya-1", n: "Fortune Soyabean Oil (1L)", u: "1L", cat: "Oil", pack: "oil", mrp: 175, rp: 135, wp: 122, mq: 6, kw: "refined tel oil soyabin" },
      { id: "snack-1", n: "Parle-G & Namkeen Combo", u: "Family Pack", cat: "Snacks", pack: "snack", mrp: 120, rp: 85, wp: 72, mq: 10, kw: "biscuit biskut bhujia chips" },
      { id: "sugar-1", n: "Desi Cheeni / Sugar (1kg)", u: "1kg", cat: "Atta", pack: "salt", mrp: 58, rp: 44, wp: 40, mq: 10, kw: "chini shakkar sugr" }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.store && Array.isArray(parsed.items)) {
          if (!Array.isArray(parsed.categories) || !parsed.categories.length) {
            parsed.categories = DEFAULT_CATEGORIES.slice();
          }
          if (!Array.isArray(parsed.rooms) || !parsed.rooms.length) {
            parsed.rooms = DEFAULT_ROOMS.slice();
          }
          if (!parsed.gudamItems || typeof parsed.gudamItems !== "object") {
            parsed.gudamItems = clone(DEFAULT_GUDAM_ITEMS);
            parsed.rooms.forEach(function (rm) {
              if (!Array.isArray(parsed.gudamItems[rm])) parsed.gudamItems[rm] = [];
            });
          }
          if (!parsed.store.adminPin) {
            parsed.store.adminPin = "1234";
          }
          if (parsed.store.nameHi === "अस्लम") parsed.store.nameHi = "ASLAM";
          if (parsed.store.subHi === "किराना स्टोर") parsed.store.subHi = "Kirana Store";
          if (parsed.store.hours && /[\u0900-\u097f]/.test(parsed.store.hours)) {
            parsed.store.hours = DEFAULT_DATA.store.hours;
          }
          if (parsed.store.address && /[\u0900-\u097f]/.test(parsed.store.address)) {
            parsed.store.address = DEFAULT_DATA.store.address;
          }
          return parsed;
        }
      }
    } catch (e) {}
    return clone(DEFAULT_DATA);
  }

  function markDirty(isDirty) {
    try {
      if (isDirty) localStorage.setItem(DIRTY_KEY, "1");
      else localStorage.removeItem(DIRTY_KEY);
    } catch (e) {}
  }

  function hasPendingDirty() {
    try { return localStorage.getItem(DIRTY_KEY) === "1"; } catch (e) { return false; }
  }

  function saveData(immediateSync) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(D));
    } catch (e) {
      if ($("adm-msg")) {
        $("adm-msg").className = "form-msg";
        $("adm-msg").textContent = "Storage full ho gaya hai — kripya badi photo hata kar save karein.";
      }
    }
    markDirty(true);
    if (immediateSync) {
      clearTimeout(sbTimer);
      pushToSupabase();
    } else {
      scheduleSupabasePush();
    }
  }

  /* =========================================================
     Supabase Cloud Database Sync (Optional, zero-SDK fetch)
     ========================================================= */
  var sbCfg = { url: "", anonKey: "" };
  var sbTimer = null;

  function setSyncChip(text) {
    var el = $("sync-status-chip");
    if (el) el.textContent = text;
  }

  function isValidSbConfig(cfg) {
    return !!(cfg && cfg.url && cfg.anonKey &&
      cfg.url.indexOf("YOUR_PROJECT_ID") === -1 &&
      cfg.anonKey.indexOf("YOUR_SUPABASE") === -1 &&
      /^https?:\/\//.test(cfg.url));
  }

  function sbHeaders(extra) {
    var h = {
      "apikey": sbCfg.anonKey,
      "Authorization": "Bearer " + sbCfg.anonKey,
      "Content-Type": "application/json"
    };
    if (extra) {
      Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    }
    return h;
  }

  function pushToSupabase() {
    if (!isValidSbConfig(sbCfg)) return Promise.resolve();
    setSyncChip("☁️ Syncing...");
    var base = sbCfg.url.replace(/\/+$/, "") + "/rest/v1";

    var settingsRow = {
      id: 1,
      name_hi: D.store.nameHi || "ASLAM",
      sub_hi: D.store.subHi || "Kirana Store",
      phone: D.store.phone || "919999999999",
      hours: D.store.hours || "",
      address: D.store.address || "",
      admin_pin: D.store.adminPin || "1234",
      categories: D.categories || DEFAULT_CATEGORIES,
      rooms: D.rooms || DEFAULT_ROOMS,
      gudam_items: D.gudamItems || {},
      updated_at: new Date().toISOString()
    };

    var prodRows = D.items.map(function (it, idx) {
      return {
        id: it.id || ("item-" + idx),
        name: it.n,
        unit: it.u || "1kg",
        category: it.cat || "Atta",
        pack: it.pack || "atta",
        mrp: Number(it.mrp || 0),
        retail_price: Number(it.rp || 0),
        wholesale_price: Number(it.wp || 0),
        keywords: it.kw || "",
        img_url: it.img || null,
        sort_order: idx
      };
    });

    var p1 = fetch(base + "/store_settings?on_conflict=id", {
      method: "POST",
      headers: sbHeaders({ "Prefer": "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify(settingsRow)
    });

    var p2 = fetch(base + "/products?on_conflict=id", {
      method: "POST",
      headers: sbHeaders({ "Prefer": "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify(prodRows)
    });

    return Promise.all([p1, p2]).then(function (resList) {
      if (resList[0].ok && resList[1].ok) {
        markDirty(false);
        setSyncChip("☁️ Supabase Synced");
      } else {
        setSyncChip("⚠️ Sync Error");
      }
    }).catch(function () {
      setSyncChip("⚠️ Offline (Local)");
    });
  }

  function scheduleSupabasePush() {
    if (!isValidSbConfig(sbCfg)) return;
    clearTimeout(sbTimer);
    sbTimer = setTimeout(pushToSupabase, 450);
  }

  function pullFromSupabase() {
    if (!isValidSbConfig(sbCfg)) return;
    if (hasPendingDirty()) {
      pushToSupabase();
      return;
    }
    var base = sbCfg.url.replace(/\/+$/, "") + "/rest/v1";
    Promise.all([
      fetch(base + "/store_settings?id=eq.1&select=*", { headers: sbHeaders() }).then(function (r) { return r.ok ? r.json() : []; }),
      fetch(base + "/products?order=sort_order.asc&select=*", { headers: sbHeaders() }).then(function (r) { return r.ok ? r.json() : []; })
    ]).then(function (results) {
      if (hasPendingDirty()) {
        pushToSupabase();
        return;
      }
      var stRows = results[0];
      var prRows = results[1];
      if ((!stRows || !stRows.length) && (!prRows || !prRows.length)) {
        pushToSupabase();
        return;
      }
      if (stRows && stRows.length) {
        var s = stRows[0];
        D.store.nameHi = s.name_hi || D.store.nameHi;
        D.store.subHi = s.sub_hi || D.store.subHi;
        D.store.phone = s.phone || D.store.phone;
        D.store.hours = s.hours || D.store.hours;
        D.store.address = s.address || D.store.address;
        D.store.adminPin = s.admin_pin || D.store.adminPin;
        if (Array.isArray(s.categories) && s.categories.length) D.categories = s.categories;
        if (Array.isArray(s.rooms) && s.rooms.length) D.rooms = s.rooms;
        if (s.gudam_items && typeof s.gudam_items === "object") D.gudamItems = s.gudam_items;
      }
      if (prRows && prRows.length) {
        D.items = prRows.map(function (r) {
          var obj = {
            id: r.id,
            n: r.name,
            u: r.unit,
            cat: r.category,
            pack: r.pack,
            mrp: Number(r.mrp || 0),
            rp: Number(r.retail_price || 0),
            wp: Number(r.wholesale_price || 0),
            mq: 1,
            kw: r.keywords || ""
          };
          if (r.img_url) obj.img = r.img_url;
          return obj;
        });
      }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(D)); } catch (e) {}
      renderAll();
      if (!$("admin-modal").hidden) {
        syncAdminInputs();
        renderAdminList();
        renderParchaAll();
      }
      setSyncChip("☁️ Supabase Synced");
    }).catch(function () {
      setSyncChip("⚠️ Offline (Local)");
    });
  }

  function initSupabaseSync() {
    if (isValidSbConfig(window.SUPABASE_CONFIG)) {
      sbCfg = window.SUPABASE_CONFIG;
      setSyncChip("☁️ Supabase...");
      pullFromSupabase();
      return;
    }
    if (location.protocol !== "file:") {
      fetch("/api/config").then(function (r) { return r.ok ? r.json() : null; })
        .then(function (cfg) {
          if (isValidSbConfig(cfg)) {
            sbCfg = cfg;
            setSyncChip("☁️ Supabase...");
            pullFromSupabase();
          } else {
            setSyncChip("💾 Local Storage");
          }
        }).catch(function () { setSyncChip("💾 Local Storage"); });
    } else {
      setSyncChip("💾 Local Storage");
    }
  }

  var D = loadData();
  var role = "customer";
  try {
    if (localStorage.getItem("aslam_role") === "wholesale") role = "wholesale";
  } catch (e) {}

  var activeCat = "All";
  var searchQuery = "";
  var qty = {};
  var editIndex = -1;
  var pendingImgDataUrl = null;
  var cameraStream = null;

  /* Gudam & Self Parcha State */
  var selectedRoom = D.rooms[0] || "Gudam 1 (Main)";
  var parchaQty = {}; // keyed by itemId -> { q: number, gudam: string }
  var parchaSearch = "";

  var $ = function (id) { return document.getElementById(id); };
  function money(n) {
    return "₹" + (Math.round(Number(n || 0) * 100) / 100).toLocaleString("en-IN");
  }
  function cleanPhone(val) {
    return String(val || D.store.phone || "").replace(/\D/g, "") || "919999999999";
  }
  function activePrice(it) {
    return role === "wholesale" ? Number(it.wp || it.rp || 0) : Number(it.rp || 0);
  }
  function stepSize() {
    return 1;
  }
  function discountPct(it, p) {
    var mrp = Number(it.mrp || 0);
    if (!mrp || !p || p >= mrp) return 0;
    return Math.round(((mrp - p) / mrp) * 100);
  }

  /* =========================================================
     Fuzzy Search (matches spelling mistakes & phonetic Hindi)
     ========================================================= */
  function normalizePhonetic(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0900-\u097f]/g, "")
      .replace(/aa/g, "a")
      .replace(/ee|ea|ie/g, "i")
      .replace(/oo|ou|uu/g, "u")
      .replace(/au/g, "o")
      .replace(/ph/g, "f")
      .replace(/sh/g, "s")
      .replace(/ck/g, "k")
      .replace(/w/g, "v")
      .replace(/z/g, "j")
      .replace(/([a-z])\1+/g, "$1");
  }

  function editDistance(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = [i];
    for (var j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }

  function isSubsequence(q, t) {
    if (q.length < 2 || q.length > t.length) return false;
    var qi = 0;
    for (var ti = 0; ti < t.length && qi < q.length; ti++) {
      if (q[qi] === t[ti]) qi++;
    }
    return qi === q.length;
  }

  function tokenMatchScore(qToken, words, fullRaw, fullPhon) {
    var qRaw = qToken.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, "");
    if (!qRaw) return 10;
    if (fullRaw.indexOf(qRaw) !== -1) return 100;

    var qPhon = normalizePhonetic(qRaw);
    if (qPhon && fullPhon.indexOf(qPhon) !== -1) return 90;

    var best = 0;
    for (var i = 0; i < words.length; i++) {
      var wRaw = words[i].raw;
      var wPhon = words[i].phon;
      if (!wRaw) continue;
      if (wRaw.indexOf(qRaw) === 0 || (qPhon && wPhon.indexOf(qPhon) === 0)) {
        best = Math.max(best, 94);
        continue;
      }

      var maxDist = qRaw.length <= 3 ? 1 : qRaw.length <= 6 ? 2 : 3;
      var dRaw = editDistance(qRaw, wRaw);
      if (dRaw <= maxDist) {
        best = Math.max(best, 80 - dRaw * 12);
      }

      if (qPhon && wPhon) {
        var pMaxDist = qPhon.length <= 3 ? 1 : qPhon.length <= 6 ? 2 : 3;
        var dPhon = editDistance(qPhon, wPhon);
        if (dPhon <= pMaxDist) {
          best = Math.max(best, 78 - dPhon * 12);
        }
        // Prefix typo check (user typed shorter misspelled prefix like "ashir" vs "aashirvaad")
        if (qPhon.length >= 3 && wPhon.length > qPhon.length) {
          var pref = wPhon.slice(0, qPhon.length);
          var dPref = editDistance(qPhon, pref);
          if (dPref <= 1) best = Math.max(best, 72 - dPref * 10);
        }
        if (isSubsequence(qPhon, wPhon) && qPhon.length >= 3 && (qPhon.length / wPhon.length) >= 0.55) {
          best = Math.max(best, 54);
        }
      }
    }
    return best;
  }

  function fuzzyItemScore(query, it) {
    var tokens = String(query || "").trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return 1;

    var hay = [it.n || "", it.cat || "", it.u || "", it.kw || ""].join(" ");
    var rawWords = hay.split(/[\s\/,&()-]+/).filter(Boolean);
    var words = rawWords.map(function (w) {
      var r = w.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, "");
      return { raw: r, phon: normalizePhonetic(r) };
    });
    var fullRaw = words.map(function (w) { return w.raw; }).join("");
    var fullPhon = words.map(function (w) { return w.phon; }).join("");

    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var sc = tokenMatchScore(tokens[i], words, fullRaw, fullPhon);
      if (sc <= 0) return 0;
      total += sc;
    }
    return total;
  }

  /* Crisp Illustrated SVG Packaging Graphics */
  function packSvg(pack) {
    switch (pack) {
      case "atta":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="16" y="14" width="58" height="72" rx="10" fill="#e8c38e" stroke="#7d4a1b" stroke-width="2.5"/>' +
          '<path d="M18 22h54v16H18z" fill="#c73527"/>' +
          '<circle cx="45" cy="56" r="17" fill="#fff5df" stroke="#b97729" stroke-width="2"/>' +
          '<path d="M45 43c4 6 4 16 0 23M38 49c4 3 10 3 14 0M38 58c4 3 10 3 14 0" stroke="#c8861d" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
          '<text x="45" y="33" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffe58c">ATTA</text>' +
          '</svg>';
      case "salt":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="16" y="12" width="58" height="74" rx="10" fill="#f26b1d" stroke="#8a3204" stroke-width="2.5"/>' +
          '<circle cx="45" cy="40" r="18" fill="#ffffff"/>' +
          '<rect x="29" y="34" width="32" height="14" rx="4" fill="#183f6e"/>' +
          '<text x="45" y="44" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">TATA</text>' +
          '<text x="45" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#fff6d6">SALT</text>' +
          '</svg>';
      case "oil":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="37" y="8" width="16" height="10" rx="3" fill="#d92b22"/>' +
          '<path d="M35 18h20l8 16v48a8 8 0 0 1-8 8H35a8 8 0 0 1-8-8V34l8-16z" fill="#f2b01e" stroke="#8c5407" stroke-width="2.5"/>' +
          '<rect x="30" y="42" width="30" height="28" rx="5" fill="#fffaf0" stroke="#c77b12" stroke-width="1.5"/>' +
          '<circle cx="45" cy="54" r="6" fill="#f7cf31" stroke="#b5740a" stroke-width="1.5"/>' +
          '<text x="45" y="67" text-anchor="middle" font-size="6.5" font-weight="800" fill="#9c2a19">MUSTARD</text>' +
          '</svg>';
      case "tea":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="18" y="12" width="54" height="72" rx="6" fill="#164b8c" stroke="#0b284d" stroke-width="2.5"/>' +
          '<rect x="24" y="18" width="42" height="60" rx="4" fill="none" stroke="#f0c451" stroke-width="2"/>' +
          '<path d="M31 54h28l-4 13H35z" fill="#fff"/>' +
          '<path d="M59 56c4 0 4 7 0 7" fill="none" stroke="#fff" stroke-width="2"/>' +
          '<text x="45" y="34" text-anchor="middle" font-size="8" font-weight="800" fill="#ffd86b">TAJ</text>' +
          '<text x="45" y="44" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">MAHAL</text>' +
          '</svg>';
      case "dal":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="17" y="12" width="56" height="74" rx="10" fill="#f5c644" stroke="#875d0b" stroke-width="2.5"/>' +
          '<circle cx="45" cy="48" r="19" fill="#2c7a36" stroke="#fff4c4" stroke-width="2"/>' +
          '<text x="45" y="46" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">MOONG</text>' +
          '<text x="45" y="56" text-anchor="middle" font-size="8" font-weight="700" fill="#ffe173">DAL</text>' +
          '<circle cx="29" cy="73" r="3" fill="#d98916"/><circle cx="38" cy="76" r="3" fill="#d98916"/><circle cx="52" cy="75" r="3" fill="#d98916"/><circle cx="61" cy="72" r="3" fill="#d98916"/>' +
          '</svg>';
      case "masala":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="16" y="14" width="58" height="70" rx="8" fill="#c92922" stroke="#66110d" stroke-width="2.5"/>' +
          '<rect x="22" y="22" width="46" height="22" rx="4" fill="#ffd230"/>' +
          '<text x="45" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#7d140f">MASALA</text>' +
          '<circle cx="45" cy="63" r="13" fill="#ff9524" stroke="#fff3c7" stroke-width="2"/>' +
          '</svg>';
      case "rice":
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="16" y="12" width="58" height="74" rx="10" fill="#fff8e8" stroke="#1e6b36" stroke-width="2.5"/>' +
          '<rect x="16" y="12" width="58" height="22" rx="8" fill="#1e6b36"/>' +
          '<text x="45" y="27" text-anchor="middle" font-size="8" font-weight="800" fill="#ffe169">BASMATI</text>' +
          '<ellipse cx="38" cy="54" rx="3" ry="8" transform="rotate(-20 38 54)" fill="#e7d9b4"/>' +
          '<ellipse cx="46" cy="52" rx="3" ry="8" fill="#efe4c6"/>' +
          '<ellipse cx="53" cy="55" rx="3" ry="8" transform="rotate(20 53 55)" fill="#e2d1a7"/>' +
          '</svg>';
      default:
        return '<svg viewBox="0 0 90 96" width="74" height="78" aria-hidden="true">' +
          '<rect x="16" y="14" width="58" height="70" rx="10" fill="#ffbe26" stroke="#8f4c09" stroke-width="2.5"/>' +
          '<rect x="22" y="26" width="46" height="26" rx="6" fill="#d42b23"/>' +
          '<text x="45" y="43" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">SNACKS</text>' +
          '<circle cx="34" cy="68" r="6" fill="#fff2b8"/><circle cx="46" cy="70" r="6" fill="#fff2b8"/><circle cx="57" cy="67" r="6" fill="#fff2b8"/>' +
          '</svg>';
    }
  }

  function renderVisualInto(container, it) {
    if (it.img) {
      var img = document.createElement("img");
      img.src = it.img;
      img.alt = it.n;
      container.appendChild(img);
    } else {
      container.innerHTML = packSvg(it.pack);
    }
  }

  function renderHeaderAndInfo() {
    var nameHi = D.store.nameHi || "ASLAM";
    var subHi = D.store.subHi || "Kirana Store";
    $("brand-hi").textContent = nameHi;
    $("brand-sub-hi").textContent = subHi;
    $("entry-name-hi").textContent = nameHi;
    $("entry-sub-hi").textContent = subHi;
    document.title = nameHi + " " + subHi;
    $("info-store-name").textContent = nameHi + " " + subHi;
    $("info-hours").textContent = D.store.hours || "";
    $("info-address").textContent = D.store.address || "";
    $("store-badge-text").textContent = "Fresh Stock • " + (D.store.hours || "7 AM - 10 PM");
    var tel = "tel:+" + cleanPhone();
    $("hero-call").href = tel;
    $("info-call").href = tel;
    if ($("entry-call-link")) $("entry-call-link").href = tel;
  }

  function renderCategoryTabs() {
    var box = $("cat-tabs");
    box.innerHTML = "";
    var cats = ["All"].concat(D.categories || DEFAULT_CATEGORIES);
    if (cats.indexOf(activeCat) === -1) activeCat = "All";

    cats.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-tab" + (activeCat === cat ? " active" : "");
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", activeCat === cat ? "true" : "false");
      btn.onclick = function () {
        activeCat = cat;
        renderCategoryTabs();
        renderProducts();
      };
      box.appendChild(btn);
    });
  }

  function renderRoleSeg() {
    $("current-role-label").textContent = role === "wholesale" ? "Wholesaler" : "Customer";
    $("mode-chip").textContent = role === "wholesale" ? "Wholesale (Price Hidden)" : "Customer Rate";
    $("drawer-mode-text").textContent = role === "wholesale" ? "Wholesaler List" : "Customer Rate";
    $("board-title").textContent = role === "wholesale" ? "Wholesaler Saman List" : "Saman ki List";
  }

  function enterStoreWithRole(chosenRole, initialSearch, initialAddIdx) {
    role = chosenRole;
    try { localStorage.setItem("aslam_role", role); } catch (e) {}
    qty = {};
    if (typeof initialAddIdx === "number" && D.items[initialAddIdx]) {
      qty[initialAddIdx] = stepSize(D.items[initialAddIdx]);
    }
    if (typeof initialSearch === "string") {
      searchQuery = initialSearch;
      if ($("search-input")) $("search-input").value = initialSearch;
    }
    $("entry-screen").hidden = true;
    $("store-header").hidden = false;
    $("top").hidden = false;
    $("bottom-bar").hidden = false;
    window.scrollTo(0, 0);
    renderAll();
  }

  function returnToRolePicker() {
    $("entry-screen").hidden = false;
    $("store-header").hidden = true;
    $("top").hidden = true;
    $("bottom-bar").hidden = true;
    if ($("entry-prompt")) {
      $("entry-prompt").textContent = "Apna Option Chunein";
      $("entry-prompt").classList.remove("is-alert");
    }
    window.scrollTo(0, 0);
    renderEntryPreviewGrid();
    observeScrollAnimations();
  }

  $("choose-customer").addEventListener("click", function () { enterStoreWithRole("customer"); });
  $("choose-wholesale").addEventListener("click", function () { enterStoreWithRole("wholesale"); });
  $("btn-change-role").addEventListener("click", returnToRolePicker);

  function filteredItems() {
    var q = searchQuery.trim();
    var matched = D.items.map(function (it, idx) {
      var catOk = activeCat === "All" || it.cat === activeCat;
      if (!catOk) return null;
      var score = q ? fuzzyItemScore(q, it) : 1;
      if (q && score <= 0) return null;
      return { it: it, idx: idx, score: score };
    }).filter(Boolean);

    if (q) {
      matched.sort(function (a, b) { return b.score - a.score; });
    }
    return matched;
  }

  function adjustQty(idx, delta) {
    var it = D.items[idx];
    if (!it) return;
    var step = stepSize(it);
    var cur = qty[idx] || 0;
    var next = delta > 0 ? cur + step : Math.max(0, cur - step);
    if (next === 0) delete qty[idx];
    else qty[idx] = next;
    renderProducts();
    updateCartUI();
  }

  function buildPriceRow(it) {
    var row = document.createElement("div");
    row.className = "price-row";

    // Wholesaler mode: never show prices on the website
    if (role === "wholesale") {
      var badgeW = document.createElement("span");
      badgeW.className = "price-wholesale-hidden";
      badgeW.textContent = "Thok Bhav: Call / WhatsApp par";
      row.appendChild(badgeW);
      return row;
    }

    var p = activePrice(it);
    var off = discountPct(it, p);
    var now = document.createElement("span");
    now.className = "price-now";
    now.textContent = p ? money(p) : "Bhav Poochho";
    row.appendChild(now);

    if (it.mrp && p && it.mrp > p) {
      var mrp = document.createElement("span");
      mrp.className = "price-mrp";
      mrp.textContent = money(it.mrp);
      row.appendChild(mrp);
    }
    if (off > 0) {
      var badge = document.createElement("span");
      badge.className = "price-off";
      badge.textContent = "-" + off + "%";
      row.appendChild(badge);
    }
    return row;
  }

  function buildActionRow(idx, it, compactLabel) {
    var cur = qty[idx] || 0;
    var wrap = document.createElement("div");
    wrap.className = "action-row";

    var addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-add" + (cur > 0 ? " in-cart" : "");
    addBtn.textContent = cur > 0 ? "ADDED (" + cur + ")" : (compactLabel ? "ADD" : "ADD TO CART");
    addBtn.onclick = function () { adjustQty(idx, 1); };

    var pill = document.createElement("div");
    pill.className = "qty-pill";
    var plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", it.n + " badhao");
    plus.onclick = function () { adjustQty(idx, 1); };

    var val = document.createElement("span");
    val.textContent = cur;

    var minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", it.n + " kam karo");
    minus.onclick = function () { adjustQty(idx, -1); };

    pill.appendChild(plus);
    pill.appendChild(val);
    pill.appendChild(minus);

    wrap.appendChild(addBtn);
    wrap.appendChild(pill);
    return wrap;
  }

  function renderProducts() {
    var list = filteredItems();
    var featGrid = $("featured-grid");
    var stack = $("product-stack");
    var empty = $("empty-state");
    featGrid.innerHTML = "";
    stack.innerHTML = "";
    $("visible-count").textContent = list.length + (list.length === 1 ? " item" : " items");

    if (!list.length) {
      featGrid.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    var showFeatured = activeCat === "All" && !searchQuery.trim() && list.length >= 2;
    var topTwo = showFeatured ? list.slice(0, 2) : [];
    var rest = showFeatured ? list.slice(2) : list;

    function makeDiscountOrb(it) {
      if (role === "wholesale") return null;
      var off = discountPct(it, activePrice(it));
      if (off <= 0) return null;
      var orb = document.createElement("span");
      orb.className = "prod-disc-badge";
      orb.textContent = off + "% OFF";
      return orb;
    }

    featGrid.hidden = !topTwo.length;
    topTwo.forEach(function (entry, pos) {
      var it = entry.it;
      var card = document.createElement("article");
      card.className = "prod-card";

      var vis = document.createElement("div");
      vis.className = "prod-visual";
      renderVisualInto(vis, it);
      var orb = makeDiscountOrb(it);
      if (orb) card.appendChild(orb);

      var title = document.createElement("h3");
      title.className = "prod-title";
      title.textContent = it.n;

      card.appendChild(vis);
      card.appendChild(title);
      card.appendChild(buildPriceRow(it));
      card.appendChild(buildActionRow(entry.idx, it, pos === 1));
      featGrid.appendChild(card);
    });

    rest.forEach(function (entry) {
      var it = entry.it;
      var row = document.createElement("article");
      row.className = "prod-row";

      var vis = document.createElement("div");
      vis.className = "prod-row-visual";
      renderVisualInto(vis, it);
      var orb = makeDiscountOrb(it);
      if (orb) row.appendChild(orb);

      var body = document.createElement("div");
      body.className = "prod-row-body";

      var title = document.createElement("h3");
      title.className = "prod-title";
      title.textContent = it.n;

      body.appendChild(title);
      body.appendChild(buildPriceRow(it));
      body.appendChild(buildActionRow(entry.idx, it, true));

      row.appendChild(vis);
      row.appendChild(body);
      stack.appendChild(row);
    });

    observeScrollAnimations();
  }

  var scrollObs = null;
  function observeScrollAnimations() {
    var targets = document.querySelectorAll(".reveal-2d, .prod-card, .prod-row, .trust-strip, .info-card");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      for (var k = 0; k < targets.length; k++) {
        targets[k].classList.add("reveal-item", "in-view");
      }
      return;
    }

    if (scrollObs) scrollObs.disconnect();
    scrollObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add("in-view");
          scrollObs.unobserve(ent.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -18px 0px" });

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      el.classList.add("reveal-item");
      el.style.transitionDelay = Math.min(i, 6) * 45 + "ms";
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 10) {
        (function (node) {
          requestAnimationFrame(function () { node.classList.add("in-view"); });
        })(el);
      } else {
        scrollObs.observe(el);
      }
    }
  }

  function getTimeGreeting() {
    var h = new Date().getHours();
    if (h >= 4 && h < 12) return "Good Morning";
    if (h >= 12 && h < 17) return "Good Afternoon";
    if (h >= 17 && h < 21) return "Good Evening";
    return "Hello";
  }

  function buildWhatsappUrl(orderRows, total, totalUnits, savings) {
    var cname = ($("cust-name").value || "").trim();
    var cphone = ($("cust-phone").value || "").trim();
    var caddr = ($("cust-addr").value || "").trim();

    var header = getTimeGreeting() + " *" + (D.store.nameHi || "Aslam") + " " + (D.store.subHi || "Kirana Store") + "*!\n" +
      "Mode: *" + (role === "wholesale" ? "Wholesaler" : "Customer") + "*";

    var itemLines = ["*Order Items:*"];
    orderRows.forEach(function (r, idx) {
      itemLines.push((idx + 1) + ". *" + r.name + "*");
      if (role === "wholesale") {
        itemLines.push("   Qty: " + r.q + "  |  Rate: Wholesale");
      } else {
        itemLines.push("   Qty: " + r.q + "  |  Price: " + money(r.lineTotal));
      }
    });

    itemLines.push("----------------------");
    itemLines.push("*Total Qty:* " + totalUnits);
    if (role !== "wholesale") {
      itemLines.push("*Kul Total:* " + money(total));
    }

    var parts = [
      header,
      "",
      itemLines.join("\n")
    ];

    if (role !== "wholesale" && savings > 0) {
      parts.push("*Aapki Bachat:* " + money(savings));
    } else if (role === "wholesale") {
      parts.push("Kripya wholesale bhav batayein.");
    }

    parts.push("");
    parts.push("*Customer Details:*");
    if (cname) parts.push("Naam: " + cname);
    if (cphone) parts.push("Number: " + cphone);
    if (caddr) parts.push("Address: " + caddr);

    return "https://wa.me/" + cleanPhone() + "?text=" + encodeURIComponent(parts.join("\n"));
  }

  function updateCartUI() {
    var itemCount = 0;
    var totalUnits = 0;
    var total = 0;
    var mrpTotal = 0;
    var orderRows = [];
    var drawerBox = $("thaila-items");
    drawerBox.innerHTML = "";

    D.items.forEach(function (it, idx) {
      var q = qty[idx] || 0;
      if (!q) return;
      itemCount++;
      totalUnits += q;
      var p = activePrice(it);
      var m = Number(it.mrp || p || 0);
      total += p * q;
      mrpTotal += m * q;

      orderRows.push({ name: it.n, q: q, lineTotal: p * q });

      var crow = document.createElement("div");
      crow.className = "cart-row";
      var info = document.createElement("div");
      info.className = "cart-row-info";
      info.innerHTML = role === "wholesale"
        ? "<strong>" + escapeHtml(it.n) + "</strong><small>Qty: " + q + " (Thok bhav WhatsApp par)</small>"
        : "<strong>" + escapeHtml(it.n) + "</strong><small>" + money(p) + " × " + q + " = " + money(p * q) + "</small>";

      var pill = document.createElement("div");
      pill.className = "qty-pill";
      var pBtn = document.createElement("button"); pBtn.type = "button"; pBtn.textContent = "+";
      pBtn.onclick = function () { adjustQty(idx, 1); };
      var sVal = document.createElement("span"); sVal.textContent = q;
      var mBtn = document.createElement("button"); mBtn.type = "button"; mBtn.textContent = "−";
      mBtn.onclick = function () { adjustQty(idx, -1); };
      pill.appendChild(pBtn); pill.appendChild(sVal); pill.appendChild(mBtn);

      crow.appendChild(info);
      crow.appendChild(pill);
      drawerBox.appendChild(crow);
    });

    var savings = role === "wholesale" ? 0 : Math.max(0, mrpTotal - total);
    $("thaila-count").textContent = itemCount;

    if (!itemCount) {
      drawerBox.innerHTML = '<p style="color:#5a6b5c;text-align:center;padding:2rem 0;">Aapka Thaila abhi khali hai. Saman jodne ke liye ADD dabayein.</p>';
      $("bar-count").textContent = "Thaila khali hai";
      $("bar-savings").textContent = "Saman jodne ke liye ADD dabayein";
    } else if (role === "wholesale") {
      $("bar-count").textContent = itemCount + " item" + (itemCount > 1 ? "s" : "") + " (" + totalUnits + " qty) • Thok List";
      $("bar-savings").textContent = "Order bhejne se pehle Naam, Number & Address bharein";
    } else {
      $("bar-count").textContent = itemCount + " item" + (itemCount > 1 ? "s" : "") + " (" + totalUnits + " qty) • " + money(total);
      $("bar-savings").textContent = savings > 0 ? "Aapki bachat: " + money(savings) + " • Tap karke details bharein" : "Tap karke Naam, Number & Address bharein";
    }

    $("drawer-total").textContent = role === "wholesale" ? "WhatsApp par poochhein" : money(total);
    $("drawer-savings").textContent = money(savings);
    $("drawer-save-row").hidden = role === "wholesale" || savings <= 0;

    var waUrl = itemCount ? buildWhatsappUrl(orderRows, total, totalUnits, savings) : "#board";
    [$("wa-order-btn"), $("drawer-wa-btn")].forEach(function (btn) {
      btn.href = waUrl;
      if (itemCount) btn.removeAttribute("aria-disabled");
      else btn.setAttribute("aria-disabled", "true");
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderEntryPreviewGrid() {
    var grid = $("entry-preview-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var previewList = D.items.slice(0, 6);
    previewList.forEach(function (it, idx) {
      var card = document.createElement("article");
      card.className = "preview-prod-card reveal-2d";

      var off = discountPct(it, it.rp || 0);
      if (off > 0) {
        var orb = document.createElement("span");
        orb.className = "prod-disc-badge";
        orb.textContent = off + "% OFF";
        card.appendChild(orb);
      }

      var vis = document.createElement("div");
      vis.className = "preview-prod-visual";
      renderVisualInto(vis, it);
      card.appendChild(vis);

      var title = document.createElement("h3");
      title.className = "preview-prod-title";
      title.textContent = it.n;
      card.appendChild(title);

      var pRow = document.createElement("div");
      pRow.className = "preview-prod-foot";
      var price = document.createElement("span");
      price.className = "preview-price";
      price.textContent = it.rp ? money(it.rp) : "Bhav";
      pRow.appendChild(price);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preview-add-btn";
      btn.textContent = "Add +";
      function handlePreviewPick(e) {
        if (e) e.stopPropagation();
        promptRoleChoice(it.n);
      }
      btn.onclick = handlePreviewPick;
      card.style.cursor = "pointer";
      card.onclick = handlePreviewPick;
      pRow.appendChild(btn);
      card.appendChild(pRow);
      grid.appendChild(card);
    });
  }

  var rolePromptTimer = null;
  function promptRoleChoice(itemName) {
    var card = $("entry-card");
    var promptEl = $("entry-prompt");
    var speechEl = $("entry-speech");
    if (promptEl) {
      promptEl.textContent = "Pehle Customer ya Wholesaler chunein!";
      promptEl.classList.add("is-alert");
    }
    if (speechEl) {
      speechEl.textContent = itemName
        ? "👆 " + itemName + " ke liye option chunein!"
        : "👆 Pehle Customer ya Wholesaler chunein!";
    }
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("attention-pulse");
      void card.offsetWidth;
      card.classList.add("attention-pulse");
      clearTimeout(rolePromptTimer);
      rolePromptTimer = setTimeout(function () {
        card.classList.remove("attention-pulse");
      }, 1500);
    }
  }

  function renderAll() {
    renderHeaderAndInfo();
    renderEntryPreviewGrid();
    renderCategoryTabs();
    renderRoleSeg();
    renderProducts();
    updateCartUI();
  }

  /* Search & Drawer Events */
  $("search-input").addEventListener("input", function (e) {
    searchQuery = e.target.value;
    renderProducts();
  });
  $("search-clear").addEventListener("click", function () {
    if (searchQuery) {
      searchQuery = "";
      $("search-input").value = "";
      renderProducts();
    } else {
      $("board").scrollIntoView({ behavior: "smooth" });
    }
  });
  $("btn-show-all").addEventListener("click", function () {
    activeCat = "All";
    searchQuery = "";
    $("search-input").value = "";
    renderCategoryTabs();
    renderProducts();
  });

  function openThaila() { $("thaila-drawer").hidden = false; document.body.style.overflow = "hidden"; }
  function closeThaila() { $("thaila-drawer").hidden = true; document.body.style.overflow = ""; }
  $("thaila-open").addEventListener("click", openThaila);
  $("bar-open-thaila").addEventListener("click", openThaila);
  $("thaila-close").addEventListener("click", closeThaila);
  $("thaila-drawer").addEventListener("click", function (e) {
    if (e.target === $("thaila-drawer")) closeThaila();
  });
  $("btn-clear-cart").addEventListener("click", function () {
    qty = {};
    renderProducts();
    updateCartUI();
  });
  function loadCustInfo() {
    try {
      var raw = localStorage.getItem("aslam_cust_info");
      if (raw) {
        var c = JSON.parse(raw);
        if (c.name) $("cust-name").value = c.name;
        if (c.phone) $("cust-phone").value = c.phone;
        if (c.addr) $("cust-addr").value = c.addr;
      }
    } catch (e) {}
  }

  function saveCustInfo() {
    try {
      localStorage.setItem("aslam_cust_info", JSON.stringify({
        name: $("cust-name").value.trim(),
        phone: $("cust-phone").value.trim(),
        addr: $("cust-addr").value.trim()
      }));
    } catch (e) {}
  }

  function validateCustomerDetails() {
    var cname = ($("cust-name").value || "").trim();
    var cphone = ($("cust-phone").value || "").replace(/\D/g, "");
    var caddr = ($("cust-addr").value || "").trim();
    if (!cname) {
      openThaila();
      $("cust-msg").textContent = "Order bhejne se pehle apna Naam zaroor likhein.";
      $("cust-name").focus();
      return false;
    }
    if (cphone.length < 10) {
      openThaila();
      $("cust-msg").textContent = "Order bhejne se pehle apna 10-digit Mobile Number likhein.";
      $("cust-phone").focus();
      return false;
    }
    if (!caddr) {
      openThaila();
      $("cust-msg").textContent = "Order bhejne se pehle apna Address / Pata zaroor likhein.";
      $("cust-addr").focus();
      return false;
    }
    $("cust-msg").textContent = "";
    return true;
  }

  loadCustInfo();

  [$("cust-name"), $("cust-phone"), $("cust-addr")].forEach(function (inp) {
    inp.addEventListener("input", function () {
      $("cust-msg").textContent = "";
      saveCustInfo();
      updateCartUI();
    });
  });

  [$("wa-order-btn"), $("drawer-wa-btn")].forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (btn.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        closeThaila();
        $("board").scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (!validateCustomerDetails()) {
        e.preventDefault();
      }
    });
  });

  /* =========================================================
     Admin Panel: Categories, Optional Photo/Camera, Items
     ========================================================= */
  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (tr) { tr.stop(); });
      cameraStream = null;
    }
    $("cam-live-box").hidden = true;
  }

  function setPendingImage(dataUrl) {
    pendingImgDataUrl = dataUrl || null;
    if (pendingImgDataUrl) {
      $("i-img-preview").src = pendingImgDataUrl;
      $("img-preview-wrap").hidden = false;
      $("btn-img-clear").hidden = false;
    } else {
      $("i-img-preview").removeAttribute("src");
      $("img-preview-wrap").hidden = true;
      $("btn-img-clear").hidden = true;
    }
  }

  function resizeImageSource(imgOrVideo, w, h) {
    var maxSide = 260;
    var scale = Math.min(1, maxSide / Math.max(w, h));
    var cw = Math.max(1, Math.round(w * scale));
    var ch = Math.max(1, Math.round(h * scale));
    var canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    var ctx = canvas.getContext("2d");
    ctx.drawImage(imgOrVideo, 0, 0, cw, ch);
    return canvas.toDataURL("image/jpeg", 0.84);
  }

  function handleSelectedImageFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        setPendingImage(resizeImageSource(img, img.width, img.height));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  $("btn-img-upload").addEventListener("click", function () { $("i-img-file").click(); });
  $("i-img-file").addEventListener("change", function (e) {
    handleSelectedImageFile(e.target.files && e.target.files[0]);
    e.target.value = "";
  });
  $("i-img-cam").addEventListener("change", function (e) {
    handleSelectedImageFile(e.target.files && e.target.files[0]);
    e.target.value = "";
  });
  $("btn-img-clear").addEventListener("click", function () {
    setPendingImage(null);
  });

  $("btn-img-camera").addEventListener("click", function () {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(function (stream) {
          stopCamera();
          cameraStream = stream;
          var vid = $("cam-video");
          vid.srcObject = stream;
          $("cam-live-box").hidden = false;
        })
        .catch(function () {
          $("i-img-cam").click();
        });
    } else {
      $("i-img-cam").click();
    }
  });

  $("btn-cam-snap").addEventListener("click", function () {
    var vid = $("cam-video");
    if (vid.videoWidth && vid.videoHeight) {
      setPendingImage(resizeImageSource(vid, vid.videoWidth, vid.videoHeight));
    }
    stopCamera();
  });
  $("btn-cam-stop").addEventListener("click", stopCamera);

  function renderAdminCategories() {
    var chips = $("adm-cat-chips");
    var select = $("i-cat");
    var prevVal = select.value;
    chips.innerHTML = "";
    select.innerHTML = "";

    D.categories.forEach(function (cat, idx) {
      var opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);

      var chip = document.createElement("span");
      chip.className = "cat-chip";
      chip.textContent = cat;
      if (D.categories.length > 1) {
        var del = document.createElement("button");
        del.type = "button";
        del.textContent = "×";
        del.title = cat + " hatayein";
        del.onclick = function () {
          D.categories.splice(idx, 1);
          var fallbackCat = D.categories[0];
          D.items.forEach(function (it) {
            if (it.cat === cat) it.cat = fallbackCat;
          });
          saveData();
          renderAdminCategories();
          renderAll();
          renderAdminList();
        };
        chip.appendChild(del);
      }
      chips.appendChild(chip);
    });

    if (prevVal && D.categories.indexOf(prevVal) !== -1) {
      select.value = prevVal;
    }
  }

  $("cat-add-btn").addEventListener("click", function () {
    var name = $("cat-new-input").value.trim();
    $("cat-msg").textContent = "";
    if (!name) {
      $("cat-msg").textContent = "Category ka naam likhein.";
      return;
    }
    var exists = D.categories.some(function (c) { return c.toLowerCase() === name.toLowerCase(); });
    if (exists) {
      $("cat-msg").textContent = "Ye category pehle se maujood hai.";
      return;
    }
    D.categories.push(name);
    $("cat-new-input").value = "";
    saveData();
    renderAdminCategories();
    $("i-cat").value = name;
    renderCategoryTabs();
  });

  function parseUnitParts(uStr) {
    var s = String(uStr || "").trim();
    var m = s.match(/^([0-9]+(?:\.[0-9]+)?|[^\s]+)\s*(kg|gr|g|pk|pack|l|ml|pc)$/i);
    if (m) {
      var unit = m[2].toLowerCase();
      if (unit === "g") unit = "gr";
      else if (unit === "pack") unit = "pk";
      else if (unit === "l") unit = "L";
      return { val: m[1], unit: unit };
    }
    return { val: s.replace(/[^0-9.]/g, "") || "1", unit: "kg" };
  }

  function combineUnitParts(val, unit) {
    var v = String(val || "").trim() || "1";
    return v + (unit || "kg");
  }

  function syncAdminInputs() {
    $("f-name-hi").value = D.store.nameHi || "";
    $("f-sub-hi").value = D.store.subHi || "";
    $("f-phone").value = D.store.phone || "";
    $("f-hours").value = D.store.hours || "";
    $("f-addr").value = D.store.address || "";
    $("f-pin").value = D.store.adminPin || "1234";
    $("parcha-wa-phone").value = D.store.phone || "";
    renderAdminCategories();
  }

  function inferPackFromCategory(cat) {
    var c = String(cat || "").toLowerCase();
    if (c.indexOf("dal") !== -1) return "dal";
    if (c.indexOf("masal") !== -1) return "masala";
    if (c.indexOf("oil") !== -1 || c.indexOf("tel") !== -1) return "oil";
    if (c.indexOf("snack") !== -1) return "snack";
    if (c.indexOf("rice") !== -1 || c.indexOf("chawal") !== -1) return "rice";
    return "atta";
  }

  function resetItemForm() {
    editIndex = -1;
    stopCamera();
    setPendingImage(null);
    ["i-n", "i-u-val", "i-mrp", "i-rp", "i-wp"].forEach(function (id) { $(id).value = ""; });
    $("i-u-unit").value = "kg";
    $("i-cat").value = D.categories[0] || "Atta";
    $("adm-form-title").textContent = "Naya Saman Jodo";
    $("adm-save-item").textContent = "Saman Jodo";
    $("adm-cancel-item").hidden = true;
    $("adm-msg").className = "form-msg";
    $("adm-msg").textContent = "";
  }

  function renderAdminList() {
    var box = $("adm-list");
    box.innerHTML = "";
    D.items.forEach(function (it, idx) {
      var row = document.createElement("div");
      row.className = "adm-item-row";
      var label = document.createElement("span");
      label.textContent = it.n + " (" + (it.u || "1kg") + ") [" + it.cat + "]" + (it.img ? " 📷" : "") + " — " + money(it.rp);
      var editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "mini-btn";
      editBtn.textContent = "Edit";
      editBtn.onclick = function () {
        editIndex = idx;
        $("i-n").value = it.n;
        var up = parseUnitParts(it.u);
        $("i-u-val").value = up.val;
        $("i-u-unit").value = up.unit;
        if (D.categories.indexOf(it.cat) === -1 && it.cat) {
          D.categories.push(it.cat);
          renderAdminCategories();
        }
        $("i-cat").value = it.cat || D.categories[0];
        $("i-mrp").value = it.mrp || "";
        $("i-rp").value = it.rp || "";
        $("i-wp").value = it.wp || "";
        setPendingImage(it.img || null);
        $("adm-form-title").textContent = "Saman Badlo";
        $("adm-save-item").textContent = "Update Karein";
        $("adm-cancel-item").hidden = false;
        $("i-n").focus();
      };
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-btn danger";
      delBtn.textContent = "Hatao";
      delBtn.onclick = function () {
        var removed = D.items.splice(idx, 1)[0];
        if (removed && removed.id) {
          delete parchaQty[removed.id];
          Object.keys(D.gudamItems || {}).forEach(function (g) {
            D.gudamItems[g] = (D.gudamItems[g] || []).filter(function (id) { return id !== removed.id; });
          });
          if (isValidSbConfig(sbCfg)) {
            var base = sbCfg.url.replace(/\/+$/, "") + "/rest/v1";
            fetch(base + "/products?id=eq." + encodeURIComponent(removed.id), {
              method: "DELETE",
              headers: sbHeaders()
            }).catch(function () {});
          }
        }
        qty = {};
        saveData(true);
        resetItemForm();
        renderAll();
        renderAdminList();
        renderParchaAll();
      };
      row.appendChild(label);
      row.appendChild(editBtn);
      row.appendChild(delBtn);
      box.appendChild(row);
    });
  }

  [
    ["f-name-hi", "nameHi"],
    ["f-sub-hi", "subHi"],
    ["f-phone", "phone"],
    ["f-hours", "hours"],
    ["f-addr", "address"],
    ["f-pin", "adminPin"]
  ].forEach(function (pair) {
    $(pair[0]).addEventListener("input", function (e) {
      D.store[pair[1]] = e.target.value;
      saveData();
      renderHeaderAndInfo();
      updateCartUI();
      if (pair[1] === "phone") {
        $("parcha-wa-phone").value = e.target.value;
        renderParchaPreview();
      }
    });
  });

  $("adm-save-item").addEventListener("click", function () {
    var name = $("i-n").value.trim();
    if (!name) {
      $("adm-msg").className = "form-msg";
      $("adm-msg").textContent = "Saman ka naam zaroor likhein.";
      return;
    }
    var unitStr = combineUnitParts($("i-u-val").value, $("i-u-unit").value);
    var catVal = $("i-cat").value;
    var item = {
      id: "item-" + Date.now(),
      n: name,
      u: unitStr,
      cat: catVal,
      pack: editIndex >= 0 ? (D.items[editIndex].pack || inferPackFromCategory(catVal)) : inferPackFromCategory(catVal),
      mrp: parseFloat($("i-mrp").value) || 0,
      rp: parseFloat($("i-rp").value) || 0,
      wp: parseFloat($("i-wp").value) || 0,
      mq: 1
    };
    if (pendingImgDataUrl) item.img = pendingImgDataUrl;

    var wasEdit = editIndex >= 0;
    if (wasEdit) {
      item.id = D.items[editIndex].id || item.id;
      item.kw = D.items[editIndex].kw || "";
      D.items[editIndex] = item;
    } else {
      D.items.unshift(item);
      if (selectedRoom) {
        if (!Array.isArray(D.gudamItems[selectedRoom])) D.gudamItems[selectedRoom] = [];
        D.gudamItems[selectedRoom].unshift(item.id);
      }
      activeCat = "All";
      searchQuery = "";
      if ($("search-input")) $("search-input").value = "";
    }
    qty = {};
    saveData(true);
    resetItemForm();
    renderAll();
    renderAdminList();
    renderParchaAll();
    $("adm-msg").className = "form-msg ok";
    $("adm-msg").textContent = wasEdit
      ? "✅ '" + item.n + "' update ho gaya!"
      : "✅ '" + item.n + "' add ho gaya aur Product List mein sabse upar dikh raha hai!";
  });

  $("adm-cancel-item").addEventListener("click", resetItemForm);
  $("adm-reset").addEventListener("click", function () {
    D = clone(DEFAULT_DATA);
    qty = {};
    parchaQty = {};
    selectedRoom = D.rooms[0];
    saveData();
    syncAdminInputs();
    resetItemForm();
    renderAll();
    renderAdminList();
    renderParchaAll();
  });
  $("adm-export").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(D, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "aslam-kirana-catalog.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  /* =========================================================
     Gudam Stock Check & Self Parcha (सौदा पर्चा)
     ========================================================= */
  function findItemById(id) {
    for (var i = 0; i < D.items.length; i++) {
      if (D.items[i].id === id) return D.items[i];
    }
    return null;
  }

  function getGudamIds(gudam) {
    if (!D.gudamItems || typeof D.gudamItems !== "object") D.gudamItems = {};
    if (!Array.isArray(D.gudamItems[gudam])) D.gudamItems[gudam] = [];
    // Keep only valid item IDs
    D.gudamItems[gudam] = D.gudamItems[gudam].filter(function (id) { return !!findItemById(id); });
    return D.gudamItems[gudam];
  }

  function renderParchaRooms() {
    var box = $("parcha-room-chips");
    box.innerHTML = "";
    if (!D.rooms.length) D.rooms = DEFAULT_ROOMS.slice();
    if (D.rooms.indexOf(selectedRoom) === -1) selectedRoom = D.rooms[0];

    D.rooms.forEach(function (room, idx) {
      var wrap = document.createElement("span");
      wrap.className = "cat-chip";
      wrap.style.padding = "0";
      wrap.style.border = "0";
      wrap.style.background = "transparent";

      var b = document.createElement("button");
      b.type = "button";
      b.className = "room-chip" + (selectedRoom === room ? " active" : "");
      var cnt = getGudamIds(room).length;
      b.textContent = room + " (" + cnt + ")";
      b.onclick = function () {
        selectedRoom = room;
        renderParchaAll();
      };
      wrap.appendChild(b);

      if (D.rooms.length > 1) {
        var del = document.createElement("button");
        del.type = "button";
        del.textContent = "×";
        del.title = room + " hatayein";
        del.style.border = "0";
        del.style.background = "transparent";
        del.style.color = "#a62621";
        del.style.fontWeight = "800";
        del.style.cursor = "pointer";
        del.onclick = function () {
          D.rooms.splice(idx, 1);
          if (D.gudamItems) delete D.gudamItems[room];
          if (selectedRoom === room) selectedRoom = D.rooms[0];
          saveData();
          renderParchaAll();
        };
        wrap.appendChild(del);
      }

      box.appendChild(wrap);
    });
    $("gudam-items-heading").textContent = "Step 2: " + selectedRoom + " ke Items";
  }

  $("parcha-room-add").addEventListener("click", function () {
    var val = $("parcha-room-input").value.trim();
    if (!val) return;
    if (D.rooms.indexOf(val) === -1) {
      D.rooms.push(val);
      if (!D.gudamItems) D.gudamItems = {};
      D.gudamItems[val] = [];
      saveData();
    }
    selectedRoom = val;
    $("parcha-room-input").value = "";
    renderParchaAll();
  });

  function renderGudamAddSelect() {
    var sel = $("gudam-add-select");
    var addBtn = $("gudam-add-btn");
    var currentIds = getGudamIds(selectedRoom);
    sel.innerHTML = "";

    var available = D.items.filter(function (it) {
      return currentIds.indexOf(it.id) === -1;
    });

    if (!available.length) {
      var optEmpty = document.createElement("option");
      optEmpty.value = "";
      optEmpty.textContent = "Sabhi catalog items is gudam me hain";
      sel.appendChild(optEmpty);
      sel.disabled = true;
      addBtn.disabled = true;
      return;
    }

    sel.disabled = false;
    addBtn.disabled = false;
    available.forEach(function (it) {
      var opt = document.createElement("option");
      opt.value = it.id;
      opt.textContent = it.n + " (" + (it.u || "") + ") — " + it.cat;
      sel.appendChild(opt);
    });
  }

  $("gudam-add-btn").addEventListener("click", function () {
    var itemId = $("gudam-add-select").value;
    if (!itemId) return;
    var list = getGudamIds(selectedRoom);
    if (list.indexOf(itemId) === -1) {
      list.push(itemId);
      saveData();
      renderParchaAll();
    }
  });

  function setParchaItemQty(itemId, nextQty, gudamName) {
    if (nextQty <= 0) {
      delete parchaQty[itemId];
    } else {
      parchaQty[itemId] = { q: nextQty, gudam: gudamName };
    }
  }

  function renderParchaItems() {
    var box = $("parcha-items-list");
    box.innerHTML = "";
    var ids = getGudamIds(selectedRoom);
    var gudamCatalog = ids.map(findItemById).filter(Boolean);

    var q = parchaSearch.trim();
    var list = gudamCatalog.map(function (it) {
      var sc = q ? fuzzyItemScore(q, it) : 1;
      if (q && sc <= 0) return null;
      return { it: it, score: sc };
    }).filter(Boolean);
    if (q) list.sort(function (a, b) { return b.score - a.score; });

    if (!gudamCatalog.length) {
      box.innerHTML = '<p style="text-align:center;color:#5a6b5c;padding:1rem;">Is gudam me abhi koi item nahi hai. Upar dropdown se item add karein.</p>';
      return;
    }
    if (!list.length) {
      box.innerHTML = '<p style="text-align:center;color:#5a6b5c;padding:1rem;">Is gudam me aisa koi item nahi mila.</p>';
      return;
    }

    var otherGudams = D.rooms.filter(function (r) { return r !== selectedRoom; });

    list.forEach(function (entry) {
      var it = entry.it;
      var picked = parchaQty[it.id];
      var cur = picked ? picked.q : 0;

      var row = document.createElement("div");
      row.className = "gudam-item-row";

      var top = document.createElement("div");
      top.className = "gudam-item-top";

      var info = document.createElement("div");
      info.innerHTML = "<strong>" + escapeHtml(it.n) + "</strong><small>" + escapeHtml(it.u || "") + " • " + escapeHtml(it.cat) + " • " + money(it.rp) + "</small>";

      var pill = document.createElement("div");
      pill.className = "qty-pill";
      var pBtn = document.createElement("button"); pBtn.type = "button"; pBtn.textContent = "+";
      pBtn.onclick = function () {
        setParchaItemQty(it.id, cur + 1, selectedRoom);
        renderParchaItems();
        renderParchaPreview();
      };
      var sVal = document.createElement("span"); sVal.textContent = cur;
      var mBtn = document.createElement("button"); mBtn.type = "button"; mBtn.textContent = "−";
      mBtn.onclick = function () {
        setParchaItemQty(it.id, Math.max(0, cur - 1), selectedRoom);
        renderParchaItems();
        renderParchaPreview();
      };
      pill.appendChild(pBtn); pill.appendChild(sVal); pill.appendChild(mBtn);

      top.appendChild(info);
      top.appendChild(pill);

      var tools = document.createElement("div");
      tools.className = "gudam-item-tools";

      var pickBtn = document.createElement("button");
      pickBtn.type = "button";
      pickBtn.className = "parcha-pick-btn" + (cur > 0 ? " picked" : "");
      pickBtn.textContent = cur > 0 ? "✓ Parche me hai (" + cur + ")" : "Khatam / + Parcha";
      pickBtn.onclick = function () {
        setParchaItemQty(it.id, cur > 0 ? 0 : 1, selectedRoom);
        renderParchaItems();
        renderParchaPreview();
      };
      tools.appendChild(pickBtn);

      if (otherGudams.length) {
        var shiftSel = document.createElement("select");
        shiftSel.className = "gudam-shift-sel";
        shiftSel.setAttribute("aria-label", it.n + " ko doosre gudam me shift karein");
        var defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = "⇄ Shift Gudam...";
        shiftSel.appendChild(defOpt);
        otherGudams.forEach(function (gName) {
          var gOpt = document.createElement("option");
          gOpt.value = gName;
          gOpt.textContent = "→ " + gName;
          shiftSel.appendChild(gOpt);
        });
        shiftSel.onchange = function () {
          var targetG = shiftSel.value;
          if (!targetG) return;
          D.gudamItems[selectedRoom] = getGudamIds(selectedRoom).filter(function (id) { return id !== it.id; });
          var targetList = getGudamIds(targetG);
          if (targetList.indexOf(it.id) === -1) targetList.push(it.id);
          if (parchaQty[it.id] && parchaQty[it.id].gudam === selectedRoom) {
            parchaQty[it.id].gudam = targetG;
          }
          saveData();
          renderParchaAll();
        };
        tools.appendChild(shiftSel);
      }

      var remBtn = document.createElement("button");
      remBtn.type = "button";
      remBtn.className = "mini-btn danger";
      remBtn.textContent = "✕ Gudam se Hatao";
      remBtn.onclick = function () {
        D.gudamItems[selectedRoom] = getGudamIds(selectedRoom).filter(function (id) { return id !== it.id; });
        saveData();
        renderParchaAll();
      };
      tools.appendChild(remBtn);

      row.appendChild(top);
      row.appendChild(tools);
      box.appendChild(row);
    });
  }

  function getParchaEntries() {
    var out = [];
    D.items.forEach(function (it) {
      var p = parchaQty[it.id];
      if (p && p.q > 0) {
        out.push({ it: it, q: p.q, gudam: p.gudam || selectedRoom, amt: Number(it.rp || 0) * p.q });
      }
    });
    return out;
  }

  function groupParchaByGudam(entries) {
    var map = {};
    var order = [];
    entries.forEach(function (e) {
      if (!map[e.gudam]) {
        map[e.gudam] = [];
        order.push(e.gudam);
      }
      map[e.gudam].push(e);
    });
    return order.map(function (g) { return { gudam: g, items: map[g] }; });
  }

  function renderParchaPreview() {
    var box = $("parcha-preview");
    var entries = getParchaEntries();
    var showRate = $("parcha-show-rate").checked;
    var note = ($("parcha-note").value || "").trim();
    var dateStr = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    $("parcha-count-chip").textContent = entries.length + (entries.length === 1 ? " item" : " items");

    var html = '<div class="parcha-paper-head"><h4>🧾 ' +
      escapeHtml((D.store.nameHi || "ASLAM") + " " + (D.store.subHi || "Kirana Store")) +
      '</h4><span>' + dateStr + '</span></div>';

    if (!entries.length) {
      html += '<p style="color:#6d6452;margin:.4rem 0;">Har Gudam me jakar khatam items par "Khatam / + Parcha" ya + button dabayein.</p>';
      box.innerHTML = html;
      $("btn-parcha-wa").href = "#admin";
      $("btn-parcha-wa").setAttribute("aria-disabled", "true");
      return;
    }

    var groups = groupParchaByGudam(entries);
    var totalAmt = 0;
    var totalQty = 0;
    var waSections = [];
    var serial = 1;

    groups.forEach(function (grp) {
      html += '<div class="parcha-gudam-section"><div class="parcha-room-tag">📦 ' + escapeHtml(grp.gudam) + '</div>';
      var secLines = ["*[" + grp.gudam + "]*"];
      grp.items.forEach(function (e) {
        totalAmt += e.amt;
        totalQty += e.q;
        var rightText = showRate ? money(e.amt) : ("Qty: " + e.q);
        html += '<div class="parcha-paper-row"><span>' + serial + ". " + escapeHtml(e.it.n) + " × " + e.q +
          '</span><strong>' + rightText + '</strong></div>';
        secLines.push(serial + ". " + e.it.n + " × " + e.q + (showRate ? " = " + money(e.amt) : ""));
        serial++;
      });
      html += "</div>";
      waSections.push(secLines.join("\n"));
    });

    if (note) {
      html += '<p style="margin:.55rem 0 0;font-size:.82rem;color:#5a4f38;">Note: ' + escapeHtml(note) + '</p>';
    }

    html += '<div class="parcha-paper-total"><span>Total (' + entries.length + ' items / ' + totalQty + ' qty)</span><span>' +
      (showRate ? money(totalAmt) : "Parcha Ready") + '</span></div>';
    box.innerHTML = html;

    var selfPhone = cleanPhone($("parcha-wa-phone").value);
    var waMsg = [
      "🧾 *" + (D.store.nameHi || "ASLAM") + " " + (D.store.subHi || "Kirana Store") + " — Self Parcha*",
      "📅 Date: " + dateStr,
      "",
      waSections.join("\n\n"),
      ""
    ];
    if (showRate) waMsg.push("💰 *Kul Total: " + money(totalAmt) + "*");
    if (note) waMsg.push("📝 Note: " + note);

    var waBtn = $("btn-parcha-wa");
    waBtn.href = "https://wa.me/" + selfPhone + "?text=" + encodeURIComponent(waMsg.join("\n"));
    waBtn.removeAttribute("aria-disabled");
  }

  function downloadParchaPng() {
    var entries = getParchaEntries();
    if (!entries.length) {
      $("parcha-msg").textContent = "Pehle kam se kam ek khatam item select karein.";
      return;
    }
    $("parcha-msg").textContent = "";

    var showRate = $("parcha-show-rate").checked;
    var note = ($("parcha-note").value || "").trim();
    var dateStr = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    var groups = groupParchaByGudam(entries);

    var W = 760;
    var rowH = 42;
    var groupHeadH = 44;
    var H = 220 + groups.length * groupHeadH + entries.length * rowH + (note ? 44 : 0);
    var c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    var ctx = c.getContext("2d");

    ctx.fillStyle = "#fffdf4";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#126b25";
    ctx.fillRect(0, 0, W, 96);
    ctx.fillStyle = "#ffd329";
    ctx.fillRect(0, 92, W, 6);

    ctx.fillStyle = "#ffd329";
    ctx.font = "bold 34px 'Bricolage Grotesque', sans-serif";
    ctx.fillText((D.store.nameHi || "ASLAM") + " " + (D.store.subHi || "Kirana Store"), 32, 52);

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 17px sans-serif";
    ctx.fillText("Self Parcha • " + dateStr, 32, 78);

    var y = 128;
    var totalAmt = 0;
    var totalQty = 0;
    var serial = 1;

    groups.forEach(function (grp) {
      ctx.fillStyle = "#ffe999";
      ctx.fillRect(32, y - 16, W - 64, 32);
      ctx.strokeStyle = "#c99728";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(32, y - 16, W - 64, 32);
      ctx.fillStyle = "#3f2703";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("Gudam: " + grp.gudam, 44, y + 6);
      y += groupHeadH;

      grp.items.forEach(function (e) {
        totalAmt += e.amt;
        totalQty += e.q;
        ctx.fillStyle = "#182419";
        ctx.font = "600 18px sans-serif";
        ctx.fillText(serial + ". " + e.it.n, 36, y);

        ctx.textAlign = "right";
        ctx.fillStyle = "#126b25";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText(showRate ? ("× " + e.q + "   |   " + money(e.amt)) : ("× " + e.q), W - 36, y);
        ctx.textAlign = "left";

        ctx.strokeStyle = "#ece2c8";
        ctx.beginPath();
        ctx.moveTo(32, y + 12);
        ctx.lineTo(W - 32, y + 12);
        ctx.stroke();
        y += rowH;
        serial++;
      });
    });

    if (note) {
      ctx.fillStyle = "#5a4f38";
      ctx.font = "italic 17px sans-serif";
      ctx.fillText("Note: " + note, 34, y + 6);
      y += 38;
    }

    ctx.strokeStyle = "#126b25";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(32, y + 4);
    ctx.lineTo(W - 32, y + 4);
    ctx.stroke();

    ctx.fillStyle = "#126b25";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("Total (" + entries.length + " items, " + totalQty + " qty)", 34, y + 38);
    if (showRate) {
      ctx.textAlign = "right";
      ctx.fillText(money(totalAmt), W - 34, y + 38);
      ctx.textAlign = "left";
    }

    var a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "aslam-kirana-parcha.png";
    a.click();
  }

  function renderParchaAll() {
    renderParchaRooms();
    renderGudamAddSelect();
    renderParchaItems();
    renderParchaPreview();
  }

  $("parcha-search").addEventListener("input", function (e) {
    parchaSearch = e.target.value;
    renderParchaItems();
  });
  $("parcha-show-rate").addEventListener("change", renderParchaPreview);
  $("parcha-wa-phone").addEventListener("input", renderParchaPreview);
  $("parcha-note").addEventListener("input", renderParchaPreview);
  $("btn-parcha-download").addEventListener("click", downloadParchaPng);
  $("btn-parcha-wa").addEventListener("click", function (e) {
    if (this.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      $("parcha-msg").textContent = "Pehle kam se kam ek khatam item select karein.";
    } else {
      $("parcha-msg").textContent = "";
    }
  });
  $("btn-parcha-clear").addEventListener("click", function () {
    parchaQty = {};
    $("parcha-note").value = "";
    $("parcha-msg").textContent = "";
    renderParchaItems();
    renderParchaPreview();
  });

  function switchAdminTab(tab) {
    var isCatalog = tab === "catalog";
    $("admin-pane-catalog").hidden = !isCatalog;
    $("admin-pane-parcha").hidden = isCatalog;
    $("tab-btn-catalog").classList.toggle("active", isCatalog);
    $("tab-btn-parcha").classList.toggle("active", !isCatalog);
    $("tab-btn-catalog").setAttribute("aria-selected", isCatalog ? "true" : "false");
    $("tab-btn-parcha").setAttribute("aria-selected", !isCatalog ? "true" : "false");
    if (!isCatalog) renderParchaAll();
  }
  $("tab-btn-catalog").addEventListener("click", function () { switchAdminTab("catalog"); });
  $("tab-btn-parcha").addEventListener("click", function () { switchAdminTab("parcha"); });

  /* =========================================================
     Hidden Admin Access + PIN Lock (Sirf Admin ke liye)
     ========================================================= */
  function isAdminUnlocked() {
    try { return sessionStorage.getItem("aslam_admin_unlocked") === "1"; } catch (e) { return false; }
  }

  function openAdminModal() {
    syncAdminInputs();
    renderAdminList();
    renderParchaAll();
    $("admin-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAdminModal() {
    stopCamera();
    $("admin-modal").hidden = true;
    document.body.style.overflow = "";
    if (location.hash === "#admin") {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
  }

  function openPinPrompt() {
    $("pin-input").value = "";
    $("pin-msg").textContent = "";
    $("pin-modal").hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(function () { $("pin-input").focus(); }, 60);
  }

  function closePinPrompt() {
    $("pin-modal").hidden = true;
    document.body.style.overflow = "";
    if (location.hash === "#admin") {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
  }

  function requestAdminAccess() {
    if (isAdminUnlocked()) {
      openAdminModal();
    } else {
      openPinPrompt();
    }
  }

  function submitPin() {
    var entered = $("pin-input").value.trim();
    var expected = String(D.store.adminPin || "1234").trim();
    if (entered === expected) {
      try { sessionStorage.setItem("aslam_admin_unlocked", "1"); } catch (e) {}
      $("pin-modal").hidden = true;
      openAdminModal();
    } else {
      $("pin-msg").textContent = "Galat PIN! Dobara try karein.";
      $("pin-input").select();
    }
  }

  $("pin-submit").addEventListener("click", submitPin);
  $("pin-input").addEventListener("keydown", function (e) {
    if (e.key === "Enter") submitPin();
  });
  $("pin-close").addEventListener("click", closePinPrompt);
  $("admin-close").addEventListener("click", closeAdminModal);
  $("admin-lock-btn").addEventListener("click", function () {
    try { sessionStorage.removeItem("aslam_admin_unlocked"); } catch (e) {}
    closeAdminModal();
  });

  // Secret Admin Triggers: #admin URL hash, Ctrl+Shift+A, or 5 quick taps on store info heading
  window.addEventListener("hashchange", function () {
    if (location.hash === "#admin") requestAdminAccess();
  });
  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
      e.preventDefault();
      requestAdminAccess();
    }
  });
  var secretTapCount = 0;
  var secretTapTimer = null;
  function handleSecretTap() {
    secretTapCount++;
    clearTimeout(secretTapTimer);
    secretTapTimer = setTimeout(function () { secretTapCount = 0; }, 2200);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      requestAdminAccess();
    }
  }
  $("info-store-name").addEventListener("click", handleSecretTap);
  $("entry-brand").addEventListener("click", handleSecretTap);
  if (location.hash === "#admin") requestAdminAccess();

  /* =========================================================
     2D First-Screen Interactions (Fast, No WebGL / 3D)
     ========================================================= */
  var entryPhrases = [
    "👋 " + getTimeGreeting() + "! Niche chunein",
    "🛒 Customer retail rates",
    "📦 Wholesaler WhatsApp order"
  ];
  var entryPhraseIdx = 0;
  if ($("entry-speech")) {
    $("entry-speech").textContent = entryPhrases[0];
    $("entry-speech").addEventListener("click", function () {
      entryPhraseIdx = (entryPhraseIdx + 1) % entryPhrases.length;
      $("entry-speech").textContent = entryPhrases[entryPhraseIdx];
    });
  }
  if ($("entry-see-all")) {
    $("entry-see-all").addEventListener("click", function () {
      promptRoleChoice();
    });
  }

  /* Embedded fallback for 2D hero illustration (works even if assets/ is not uploaded) */
  var HERO_2D_FALLBACK = "data:image/jpeg;base64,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";
  function bindHeroImageFallbacks() {
    var imgs = document.querySelectorAll(".entry-hero-art, .dash-mini-art");
    imgs.forEach(function (img) {
      if (!img.dataset.fallbackBound) {
        img.dataset.fallbackBound = "1";
        img.addEventListener("error", function () {
          if (img.dataset.fallbackApplied) return;
          img.dataset.fallbackApplied = "1";
          img.src = HERO_2D_FALLBACK;
        });
      }
      if (img.complete && img.naturalWidth === 0 && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "1";
        img.src = HERO_2D_FALLBACK;
      }
    });
  }
  bindHeroImageFallbacks();

  renderAll();
  initSupabaseSync();
})();
