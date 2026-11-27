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
    $("drawer-mode-text").textContent = role === "wholesale" ? "Wholesaler Thok List" : "Customer Retail Rate";
    $("board-title").textContent = role === "wholesale" ? "Thok Saman ki List" : "Saman ki List";
  }

  function enterStoreWithRole(chosenRole) {
    role = chosenRole;
    try { localStorage.setItem("aslam_role", role); } catch (e) {}
    qty = {};
    stopEntry3D();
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
    window.scrollTo(0, 0);
    if (char3D.restartWalk) char3D.restartWalk();
    updateEntryScrollStory();
    startEntry3D();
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

    featGrid.hidden = !topTwo.length;
    topTwo.forEach(function (entry, pos) {
      var it = entry.it;
      var card = document.createElement("article");
      card.className = "prod-card";

      var vis = document.createElement("div");
      vis.className = "prod-visual";
      renderVisualInto(vis, it);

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
    var targets = document.querySelectorAll(".prod-card, .prod-row, .trust-strip, .info-card");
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

  function padR(str, len) {
    var s = String(str || "");
    if (s.length > len) return s.slice(0, Math.max(1, len - 2)) + "..";
    while (s.length < len) s += " ";
    return s;
  }

  function padL(str, len) {
    var s = String(str || "");
    while (s.length < len) s = " " + s;
    return s;
  }

  function buildWhatsappUrl(orderRows, total, totalUnits, savings) {
    var cname = ($("cust-name").value || "").trim();
    var cphone = ($("cust-phone").value || "").trim();
    var caddr = ($("cust-addr").value || "").trim();

    var header = "Namaste *" + (D.store.nameHi || "Aslam") + " " + (D.store.subHi || "Kirana Store") + "*!\n" +
      "Mode: *" + (role === "wholesale" ? "Wholesaler (Thok)" : "Customer (Khudra)") + "*";

    var tableLines = [
      padR("Product", 17) + " " + padL("Qty", 4) + " " + padL("Price", 8),
      "-------------------------------"
    ];

    orderRows.forEach(function (r) {
      var pText = role === "wholesale" ? "Thok" : money(r.lineTotal);
      tableLines.push(padR(r.name, 17) + " " + padL("x" + r.q, 4) + " " + padL(pText, 8));
    });

    tableLines.push("-------------------------------");
    if (role === "wholesale") {
      tableLines.push(padR("Total Qty", 17) + " " + padL("x" + totalUnits, 4) + " " + padL("Rate?", 8));
    } else {
      tableLines.push(padR("KUL TOTAL", 17) + " " + padL("x" + totalUnits, 4) + " " + padL(money(total), 8));
    }

    var parts = [
      header,
      "",
      "```",
      tableLines.join("\n"),
      "```"
    ];

    if (role !== "wholesale" && savings > 0) {
      parts.push("Aapki Bachat: " + money(savings));
    } else if (role === "wholesale") {
      parts.push("Kripya thok bhav batayein.");
    }

    parts.push("");
    parts.push("*Grahak Detail:*");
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

  function renderAll() {
    renderHeaderAndInfo();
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
     3D Welcome Screen + 3D Character (ONLY on First Page)
     ========================================================= */
  var entry3D = { raf: null, running: false, initDone: false, resize: null };
  var char3D = { raf: null, running: false, initDone: false, resize: null };
  var entryScrollProgress = 0;
  var manualSpeechLock = false;

  function stopEntry3D() {
    entry3D.running = false;
    char3D.running = false;
    if (entry3D.raf) {
      cancelAnimationFrame(entry3D.raf);
      entry3D.raf = null;
    }
    if (char3D.raf) {
      cancelAnimationFrame(char3D.raf);
      char3D.raf = null;
    }
  }

  function startEntry3D() {
    if (!entry3D.initDone) {
      setupEntry3D();
    } else if (!entry3D.running && entry3D.loop) {
      entry3D.running = true;
      if (entry3D.resize) entry3D.resize();
      entry3D.loop();
    }
    if (char3D.initDone && !char3D.running && char3D.loop) {
      char3D.running = true;
      if (char3D.resize) char3D.resize();
      char3D.loop();
    }
  }

  function setupEntry3D() {
    var screen = $("entry-screen");
    var card = $("entry-card");
    var canvas = $("entry-3d-canvas");
    if (!screen || !canvas) return;

    // 3D card mouse-tilt parallax (works even without WebGL)
    if (card && !card.dataset.tiltBound) {
      card.dataset.tiltBound = "1";
      screen.addEventListener("pointermove", function (e) {
        if (screen.hidden || window.innerWidth < 700) return;
        var rx = ((e.clientY / window.innerHeight) - 0.5) * -10;
        var ry = ((e.clientX / window.innerWidth) - 0.5) * 12;
        card.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      screen.addEventListener("pointerleave", function () {
        if (card) card.style.transform = "";
      });
    }

    function bootThreeScene() {
      if (entry3D.initDone || !window.THREE) return;
      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      } catch (e) { return; }

      entry3D.initDone = true;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
      camera.position.set(0, 0.3, 9.5);

      scene.add(new THREE.AmbientLight(0xffffff, 0.65));
      var sun = new THREE.DirectionalLight(0xfff1c4, 1.25);
      sun.position.set(4, 6, 7);
      scene.add(sun);
      var rim = new THREE.DirectionalLight(0x4ade80, 0.85);
      rim.position.set(-5, -2, 4);
      scene.add(rim);

      // Glowing 3D Kirana Ring framing the stage cleanly in outer background
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(4.6, 0.06, 18, 90),
        new THREE.MeshStandardMaterial({ color: 0xffd329, roughness: 0.25, metalness: 0.65 })
      );
      ring.rotation.x = 0.32;
      ring.position.z = -3.8;
      scene.add(ring);

      var ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(5.6, 0.04, 16, 90),
        new THREE.MeshStandardMaterial({ color: 0x32b850, roughness: 0.35, metalness: 0.45 })
      );
      ring2.rotation.x = -0.38;
      ring2.position.z = -4.6;
      scene.add(ring2);

      // Floating 3D grocery shapes kept on outer left & right flanks so center stays clear
      var palette = [0xffd329, 0x28a745, 0xf26b1d, 0xfff3c4, 0xe67317];
      var shapes = [
        new THREE.BoxGeometry(0.36, 0.48, 0.24),
        new THREE.CylinderGeometry(0.15, 0.18, 0.48, 20),
        new THREE.SphereGeometry(0.22, 20, 16),
        new THREE.OctahedronGeometry(0.25, 0)
      ];
      var floaters = [];
      for (var i = 0; i < 12; i++) {
        var side = i % 2 === 0 ? -1 : 1;
        var fx = side * (4.3 + (i % 3) * 1.15);
        var fy = ((Math.floor(i / 2) % 3) - 1) * 1.75;
        var mesh = new THREE.Mesh(
          shapes[i % shapes.length],
          new THREE.MeshStandardMaterial({
            color: palette[i % palette.length],
            roughness: 0.35,
            metalness: i % 3 === 0 ? 0.45 : 0.12
          })
        );
        mesh.position.set(fx, fy, -3.5 - (i % 3) * 0.9);
        mesh.userData = {
          baseY: fy,
          speed: 0.5 + (i % 5) * 0.18,
          phase: i * 0.7
        };
        scene.add(mesh);
        floaters.push(mesh);
      }

      var ptr = { x: 0, y: 0 };
      window.addEventListener("pointermove", function (e) {
        ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
        ptr.y = (e.clientY / window.innerHeight) * 2 - 1;
      });

      function resize() {
        var stickyEl = $("entry-sticky") || screen;
        var w = Math.max(300, stickyEl.clientWidth || window.innerWidth);
        var h = Math.max(400, stickyEl.clientHeight || window.innerHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      entry3D.resize = resize;
      window.addEventListener("resize", resize);
      resize();

      var t0 = performance.now();
      entry3D.running = true;
      entry3D.loop = function () {
        if (!entry3D.running || screen.hidden) return;
        entry3D.raf = requestAnimationFrame(entry3D.loop);
        var t = (performance.now() - t0) / 1000;
        var sp = entryScrollProgress;

        camera.position.x += (ptr.x * 0.85 - camera.position.x) * 0.06;
        camera.position.y += (-ptr.y * 0.55 + 0.3 - sp * 0.45 - camera.position.y) * 0.06;
        camera.position.z += ((9.5 - sp * 1.9) - camera.position.z) * 0.06;
        camera.lookAt(0, 0, -1);

        ring.rotation.z = t * 0.18 + sp * 1.4;
        ring.rotation.y = Math.sin(t * 0.4) * 0.25 + sp * 0.4;
        ring2.rotation.z = -t * 0.12 - sp * 1.1;
        ring2.rotation.y = Math.cos(t * 0.35) * 0.25 - sp * 0.35;

        for (var j = 0; j < floaters.length; j++) {
          var m = floaters[j];
          m.rotation.x += 0.008 * m.userData.speed;
          m.rotation.y += 0.011 * m.userData.speed;
          m.position.y = m.userData.baseY + Math.sin(t * m.userData.speed + m.userData.phase) * 0.32 + sp * (j % 2 === 0 ? 0.65 : -0.45);
        }
        renderer.render(scene, camera);
      };
      entry3D.loop();
    }

    function startAll3D() {
      bootThreeScene();
      setupEntryCharacter();
      updateEntryScrollStory();
    }

    if (window.THREE) {
      startAll3D();
    } else {
      var sc = document.createElement("script");
      sc.src = "vendor/three.min.js";
      sc.onload = startAll3D;
      document.body.appendChild(sc);
    }
  }

  function updateEntryScrollStory() {
    var screen = $("entry-screen");
    if (!screen || screen.hidden) return;
    var maxScroll = Math.max(1, screen.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    entryScrollProgress = p;

    var gridEl = $("entry-stage-grid");
    var promptEl = $("entry-prompt");
    var opt1 = $("choose-customer");
    var opt2 = $("choose-wholesale");
    var cue = $("entry-scroll-cue");
    var speechEl = $("entry-speech");

    var showOpt1 = p >= 0.14;
    var showOpt2 = p >= 0.44;

    if (gridEl) gridEl.classList.toggle("has-options", showOpt1);
    if (promptEl) promptEl.classList.toggle("is-visible", showOpt1);
    if (opt1) opt1.classList.toggle("is-visible", showOpt1);
    if (opt2) opt2.classList.toggle("is-visible", showOpt2);
    if (cue) cue.classList.toggle("is-hidden", showOpt2);
    if (char3D.resize) setTimeout(char3D.resize, 60);

    if (speechEl && !manualSpeechLock) {
      if (showOpt2) {
        speechEl.textContent = "Ab apna option chunein! ⭐";
      } else if (showOpt1) {
        speechEl.textContent = "Khudra ya aur scroll karein 👇";
      } else {
        speechEl.textContent = "Namaste! Niche scroll karein 👋";
      }
    }
  }

  window.addEventListener("scroll", updateEntryScrollStory, { passive: true });
  window.addEventListener("resize", updateEntryScrollStory);

  if ($("entry-scroll-cue")) {
    $("entry-scroll-cue").addEventListener("click", function () {
      var screen = $("entry-screen");
      if (!screen) return;
      var maxScroll = Math.max(1, screen.scrollHeight - window.innerHeight);
      var targetRatio = entryScrollProgress < 0.16 ? 0.26 : 0.78;
      window.scrollTo({ top: Math.round(maxScroll * targetRatio), behavior: "smooth" });
    });
  }

  function setupEntryCharacter() {
    var screen = $("entry-screen");
    var canvas = $("entry-char-canvas");
    var loaderEl = $("entry-char-loader");
    var speechEl = $("entry-speech");
    if (!screen || !canvas || char3D.initDone || !window.THREE) return;

    function bootCharacterWithLoader() {
      if (char3D.initDone || !THREE.GLTFLoader) return;
      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      } catch (e) {
        if (loaderEl) loaderEl.hidden = true;
        return;
      }

      char3D.initDone = true;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
      camera.position.set(0, 1.12, 3.05);
      camera.lookAt(0, 0.96, 0);

      scene.add(new THREE.HemisphereLight(0xfff5dc, 0x2a452d, 0.95));
      var keyLight = new THREE.DirectionalLight(0xfff3d8, 1.35);
      keyLight.position.set(2.5, 3.6, 3.4);
      scene.add(keyLight);
      var fillLight = new THREE.DirectionalLight(0xaad4ff, 0.55);
      fillLight.position.set(-2.8, 2.1, 2.2);
      scene.add(fillLight);
      var rimLight = new THREE.DirectionalLight(0xffcf5c, 0.9);
      rimLight.position.set(0.5, 2.8, -3.2);
      scene.add(rimLight);

      var rootGroup = new THREE.Group();
      scene.add(rootGroup);

      var bones = {};
      var restLocal = {};
      var parentRestWorld = {};
      var modelLoaded = false;

      var tmpAxis = new THREE.Vector3();
      var tmpDelta = new THREE.Quaternion();
      var tmpLocal = new THREE.Quaternion();
      var tmpInv = new THREE.Quaternion();

      function applyMultiWorldDelta(boneName, rotations) {
        var bone = bones[boneName];
        if (!bone || !restLocal[boneName] || !parentRestWorld[boneName]) return;
        var combined = new THREE.Quaternion();
        for (var i = 0; i < rotations.length; i++) {
          var r = rotations[i];
          tmpAxis.set(r[0], r[1], r[2]).normalize();
          tmpDelta.setFromAxisAngle(tmpAxis, r[3]);
          combined.premultiply(tmpDelta);
        }
        var pw = parentRestWorld[boneName];
        tmpInv.copy(pw).invert();
        tmpLocal.copy(tmpInv).multiply(combined).multiply(pw).multiply(restLocal[boneName]);
        bone.quaternion.copy(tmpLocal);
      }

      var waveUntil = 0;
      var clockStart = performance.now();
      var walkStart = performance.now();

      function triggerWave() {
        waveUntil = (performance.now() - clockStart) / 1000 + 2.4;
      }

      char3D.restartWalk = function () {
        walkStart = performance.now();
        waveUntil = (walkStart - clockStart) / 1000 + 4.0;
      };

      function onGltfReady(gltf) {
        var model = gltf.scene;
        var box = new THREE.Box3().setFromObject(model);
        var size = new THREE.Vector3();
        var center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        var scale = size.y > 0 ? 1.85 / size.y : 1;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        rootGroup.add(model);

        model.updateMatrixWorld(true);
        var wanted = [
          "Hips", "Spine2", "Neck", "Head",
          "LeftArm", "LeftForeArm", "RightArm", "RightForeArm",
          "LeftUpLeg", "LeftLeg", "RightUpLeg", "RightLeg"
        ];
        model.traverse(function (obj) {
          if (obj.isMesh) obj.frustumCulled = false;
          if (wanted.indexOf(obj.name) !== -1) {
            bones[obj.name] = obj;
            restLocal[obj.name] = obj.quaternion.clone();
            var pw = new THREE.Quaternion();
            if (obj.parent) obj.parent.getWorldQuaternion(pw);
            parentRestWorld[obj.name] = pw;
          }
        });

        modelLoaded = true;
        if (loaderEl) loaderEl.hidden = true;
        char3D.restartWalk();
        renderer.render(scene, camera);
      }

      function buildProceduralFallbackCharacter() {
        if (modelLoaded) return;
        var skin = new THREE.MeshStandardMaterial({ color: 0xc58b63, roughness: 0.55 });
        var suit = new THREE.MeshStandardMaterial({ color: 0x3b3a36, roughness: 0.75 });
        var tie = new THREE.MeshStandardMaterial({ color: 0xb83645, roughness: 0.5 });
        var hair = new THREE.MeshStandardMaterial({ color: 0x161311, roughness: 0.8 });

        var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.62, 20), suit);
        torso.position.y = 1.18;
        rootGroup.add(torso);
        var tieMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.04), tie);
        tieMesh.position.set(0, 1.22, 0.22);
        rootGroup.add(tieMesh);

        var headGrp = new THREE.Group();
        headGrp.position.y = 1.66;
        headGrp.add(new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 18), skin));
        var hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.188, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hair);
        hairCap.rotation.x = -0.25;
        headGrp.add(hairCap);
        rootGroup.add(headGrp);

        [-1, 1].forEach(function (s) {
          var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.86, 14), suit);
          leg.position.set(s * 0.11, 0.43, 0);
          rootGroup.add(leg);
          var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.56, 14), suit);
          arm.position.set(s * 0.31, 1.16, 0);
          arm.rotation.z = s * 0.16;
          rootGroup.add(arm);
        });

        if (loaderEl) loaderEl.hidden = true;
        char3D.restartWalk();
      }

      function loadViaBase64Fallback(loader) {
        function parseNow() {
          if (!window.__ASLAM_GLB_BASE64__) {
            buildProceduralFallbackCharacter();
            return;
          }
          var binStr = atob(window.__ASLAM_GLB_BASE64__);
          var bytes = new Uint8Array(binStr.length);
          for (var i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
          loader.parse(bytes.buffer, "", onGltfReady, buildProceduralFallbackCharacter);
        }
        if (window.__ASLAM_GLB_BASE64__) {
          parseNow();
        } else {
          var sc = document.createElement("script");
          sc.src = "assets/model-data.js";
          sc.onload = parseNow;
          sc.onerror = buildProceduralFallbackCharacter;
          document.body.appendChild(sc);
        }
      }

      var gltfLoader = new THREE.GLTFLoader();
      if (location.protocol === "file:") {
        loadViaBase64Fallback(gltfLoader);
      } else {
        gltfLoader.load(
          "assets/Action_suit_model_man.glb",
          onGltfReady,
          undefined,
          function () { loadViaBase64Fallback(gltfLoader); }
        );
      }

      var ptr = { x: 0, y: 0 };
      window.addEventListener("pointermove", function (e) {
        ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
        ptr.y = (e.clientY / window.innerHeight) * 2 - 1;
      });

      var phrases = [
        "Namaste! Niche scroll karein 👋",
        "Customer ya Wholesaler chunein! 🛒",
        "Saste daam, asli quality! ⭐"
      ];
      var phraseIdx = 0;
      canvas.addEventListener("click", function () {
        triggerWave();
        manualSpeechLock = true;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        if (speechEl) speechEl.textContent = phrases[phraseIdx];
        setTimeout(function () { manualSpeechLock = false; }, 2600);
      });

      function resize() {
        var rect = canvas.getBoundingClientRect();
        var w = Math.max(180, Math.round(rect.width));
        var h = Math.max(180, Math.round(rect.height));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (modelLoaded) renderer.render(scene, camera);
      }
      char3D.resize = resize;
      window.addEventListener("resize", resize);
      if ("ResizeObserver" in window && canvas.parentElement) {
        new ResizeObserver(resize).observe(canvas.parentElement);
      }
      resize();

      char3D.running = true;
      char3D.loop = function () {
        if (!char3D.running || screen.hidden) return;
        char3D.raf = requestAnimationFrame(char3D.loop);
        var now = performance.now();
        var t = (now - clockStart) / 1000;
        var walkElapsed = (now - walkStart) / 1000;
        var walkDur = 1.75;
        var walkRaw = Math.min(1, Math.max(0, walkElapsed / walkDur));
        var walkEase = 1 - Math.pow(1 - walkRaw, 3);
        var walkBlend = walkRaw < 1 ? Math.sin((1 - walkRaw) * Math.PI * 0.5) : 0;
        var walkPhase = walkElapsed * 8.2;

        // Walk smoothly from back into the middle of the screen (never clipped on edges)
        rootGroup.position.x = -0.22 * (1 - walkEase);
        rootGroup.position.z = -2.25 * (1 - walkEase);
        var strideBob = Math.abs(Math.sin(walkPhase)) * 0.03 * walkBlend;
        var breathe = Math.sin(t * 1.8);
        rootGroup.position.y = strideBob + breathe * 0.008;

        // Smooth turn toward center, then slightly toward options as user scrolls
        var walkTurn = 0.24 * (1 - walkEase);
        var scrollTurn = entryScrollProgress * 0.25;
        rootGroup.rotation.y = walkTurn + scrollTurn + ptr.x * 0.16;

        if (modelLoaded) {
          applyMultiWorldDelta("Neck", [[0, 1, 0, ptr.x * 0.14], [1, 0, 0, ptr.y * 0.08]]);
          applyMultiWorldDelta("Head", [[0, 1, 0, ptr.x * 0.24], [1, 0, 0, ptr.y * 0.12]]);
          applyMultiWorldDelta("Spine2", [[1, 0, 0, breathe * 0.02]]);

          // Walking leg stride smoothly blends back to zero when reaching center
          var legSwing = Math.sin(walkPhase) * 0.44 * walkBlend;
          var leftKnee = Math.max(0, -Math.cos(walkPhase)) * 0.56 * walkBlend;
          var rightKnee = Math.max(0, Math.cos(walkPhase)) * 0.56 * walkBlend;

          applyMultiWorldDelta("LeftUpLeg", [[1, 0, 0, legSwing]]);
          applyMultiWorldDelta("LeftLeg", [[1, 0, 0, leftKnee]]);
          applyMultiWorldDelta("RightUpLeg", [[1, 0, 0, -legSwing]]);
          applyMultiWorldDelta("RightLeg", [[1, 0, 0, rightKnee]]);

          var armSwing = Math.sin(walkPhase) * 0.34 * walkBlend;
          applyMultiWorldDelta("LeftArm", [[0, 0, 1, -0.35 - breathe * 0.02], [1, 0, 0, 0.15 - armSwing]]);
          applyMultiWorldDelta("LeftForeArm", [[1, 0, 0, -0.35 - 0.18 * walkBlend], [0, 1, 0, 0.22]]);

          if (walkRaw >= 0.92 && t < waveUntil) {
            var wAngle = Math.sin(t * 10) * 0.26;
            applyMultiWorldDelta("RightArm", [[0, 0, 1, -1.65], [1, 0, 0, 0.3]]);
            applyMultiWorldDelta("RightForeArm", [[0, 0, 1, -0.5 + wAngle], [1, 0, 0, -0.2]]);
          } else {
            applyMultiWorldDelta("RightArm", [[0, 0, 1, 0.35 + breathe * 0.02], [1, 0, 0, 0.15 + armSwing]]);
            applyMultiWorldDelta("RightForeArm", [[1, 0, 0, -0.35 - 0.18 * walkBlend], [0, 1, 0, -0.22]]);
          }
        }
        renderer.render(scene, camera);
      };
      char3D.loop();
    }

    if (THREE.GLTFLoader) {
      bootCharacterWithLoader();
    } else {
      var lsc = document.createElement("script");
      lsc.src = "vendor/GLTFLoader.js";
      lsc.onload = bootCharacterWithLoader;
      document.body.appendChild(lsc);
    }
  }

  renderAll();
  initSupabaseSync();
  if (!$("entry-screen").hidden) startEntry3D();
})();
