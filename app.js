/* =====================================================================
   app.js — renders content from window.SITE_CONFIG and runs the quote wizard.
   No dependencies. Safe to leave untouched when rebranding.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var get = function (obj, path, dflt) {
    var v = path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
    return v == null ? dflt : v;
  };
  var features = C.features || {};
  var featureOn = function (k) { return features[k] !== false; };
  var contact = C.contact || {};
  var brand = C.brand || {};
  var showWhatsApp = featureOn("showWhatsApp") && !!contact.whatsappNumber;
  var showStorage = featureOn("showStorage");

  /* ---------------- Icons (inline SVG, no external images) ---------------- */
  var S = function (body) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>"; };
  var ICONS = {
    phone: S('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>',
    mail: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    clipboard: S('<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/>'),
    shield: S('<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>'),
    blanket: S('<path d="M4 7a3 3 0 0 1 3-3h13v13H7a3 3 0 0 0-3 3z"/><path d="M4 17a3 3 0 0 1 3-3h13M9 8h7"/>'),
    crew: S('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.5A5 5 0 0 1 21 19"/>'),
    map: S('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    house: S('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    bighouse: S('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5M8 12h2M14 12h2"/>'),
    flat: S('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>'),
    studio: S('<rect x="3" y="6" width="18" height="13" rx="1"/><path d="M3 15h7v-5h4v5h7"/>'),
    office: S('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>'),
    box: S('<path d="M3 8 12 4l9 4-9 4-9-4z"/><path d="M3 8v9l9 4 9-4V8"/><path d="M12 12v9"/>'),
    fragile: S('<path d="M8 3h8l-1 7a3 3 0 0 1-6 0z"/><path d="M12 13v7M8 21h8"/>'),
    tools: S('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.3-.6-.6-2.3z"/>'),
    storage: S('<rect x="3" y="5" width="18" height="15" rx="1"/><path d="M3 9h18M7 13h10M7 16h10"/>'),
    sofa: S('<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 18v2M18 18v2"/>'),
    route: S('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'),
    stairs: S('<path d="M3 20h4v-4h4v-4h4V8h4V4"/>'),
    calendar: S('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    truck: S('<path d="M2 6h12v10H2z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>')
  };
  var icon = function (name) { return ICONS[name] || ICONS.box; };

  /* ---------------- Theme ---------------- */
  (function applyTheme() {
    var t = C.theme || {};
    var map = { navy: "--c-navy", navySoft: "--c-navy-soft", background: "--c-bg", surface: "--c-surface", accent: "--c-accent", accentDark: "--c-accent-dark", text: "--c-text", muted: "--c-muted", headingFont: "--font-head", bodyFont: "--font-body" };
    Object.keys(map).forEach(function (k) { if (t[k]) document.documentElement.style.setProperty(map[k], t[k]); });
  })();

  /* ---------------- Brand & contact ---------------- */
  var LOGO_MARK = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#F97316"/><path d="M7 14h15v12H7z" fill="#0D1526"/><path d="M22 18h6l5 4v4H22z" fill="#0D1526"/><path d="M24 19.5h3.5l2.8 2.5H24z" fill="#F97316"/><circle cx="12" cy="27.5" r="2.6" fill="#F8FAFC"/><circle cx="28.5" cy="27.5" r="2.6" fill="#F8FAFC"/></svg>';
  $$("[data-brand-mark]").forEach(function (el) {
    if (brand.logo) { el.innerHTML = '<img src="' + esc(brand.logo) + '" alt="">'; }
    else { el.innerHTML = LOGO_MARK.replace(/#F97316/g, get(C, "theme.accent", "#F97316")); }
  });
  var setAll = function (sel, val) { if (val == null) return; $$(sel).forEach(function (el) { el.textContent = val; }); };
  setAll("[data-brand-name]", brand.name);
  setAll("[data-brand-tag]", brand.tagline);
  setAll("[data-brand-region]", brand.region);
  setAll("[data-van-label]", (brand.shortName || brand.name || "").toUpperCase());
  if (brand.name) document.title = get(C, "site.title", document.title);

  var tel = contact.phoneTel || (contact.phoneDisplay || "").replace(/\s+/g, "");
  $$("[data-phone-link]").forEach(function (a) { if (tel) a.href = "tel:" + tel; });
  setAll("[data-phone-text]", contact.phoneDisplay);
  setAll("[data-whatsapp-text]", contact.whatsappDisplay);
  var waBase = "https://wa.me/" + String(contact.whatsappNumber || "").replace(/\D/g, "");
  var waLink = function (text) { return waBase + (text ? "?text=" + encodeURIComponent(text) : ""); };
  $$("[data-whatsapp-link]").forEach(function (a) { a.href = waLink("Hi " + (brand.name || "") + ", I'd like a quote for a move."); });
  setAll("[data-email-text]", contact.email);
  $$("[data-email-link]").forEach(function (a) { if (contact.email) a.href = "mailto:" + contact.email; });
  setAll("[data-hours]", contact.hours);

  /* ---------------- Feature switches ---------------- */
  $$("[data-feature]").forEach(function (el) {
    var f = el.getAttribute("data-feature");
    var on = featureOn(f);
    if (f === "showWhatsApp") on = showWhatsApp;
    if (f === "showTemplateBanner") on = featureOn(f);
    if (!on) el.hidden = true;
  });
  if (!showStorage) $$("[data-storage]").forEach(function (el) { el.hidden = true; });

  /* Preview banner */
  var banner = $("#preview-banner");
  var previewOn = get(C, "preview.enabled", false) && featureOn("showTemplateBanner");
  if (banner && previewOn) { banner.textContent = get(C, "preview.text", ""); banner.hidden = false; }
  var fp = $("#footer-preview");
  if (fp && !previewOn) fp.hidden = true;

  /* ---------------- Hero ---------------- */
  setAll("[data-hero-eyebrow]", get(C, "hero.eyebrow"));
  setAll("[data-hero-headline]", get(C, "hero.headline"));
  setAll("[data-hero-accent]", get(C, "hero.headlineAccent"));
  setAll("[data-hero-sub]", get(C, "hero.sub"));
  setAll("[data-starter-title]", get(C, "hero.starterTitle"));
  setAll("[data-starter-cta]", get(C, "hero.starterCta"));
  var hp = $("#hero-points");
  if (hp) hp.innerHTML = (get(C, "hero.points", []) || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");

  /* ---------------- Photos ---------------- */
  (function heroPhoto() {
    var img = get(C, "hero.image", null);
    var fig = $("#hero-photo"), art = $(".hero-art"), el = $("#hero-photo-img");
    if (img && img.src && fig && el) {
      el.src = img.src;
      el.alt = img.alt || "";
      fig.hidden = false;
      if (art) art.hidden = true;
      el.addEventListener("error", function () { fig.hidden = true; if (art) art.hidden = false; });
    }
  })();
  (function gallery() {
    var g = $("#gallery-grid");
    if (!g) return;
    var photos = (get(C, "gallery.photos", []) || []).filter(function (p) { return p && p.src; });
    setAll("[data-gallery-eyebrow]", get(C, "gallery.eyebrow"));
    setAll("[data-gallery-title]", get(C, "gallery.title"));
    if (!photos.length) { var sec = $("#gallery"); if (sec) sec.hidden = true; return; }
    g.innerHTML = photos.map(function (p) {
      return '<figure class="gallery-item"><img src="' + esc(p.src) + '" alt="' + esc(p.alt || "") + '" width="1400" height="934" loading="lazy" decoding="async"></figure>';
    }).join("");
  })();

  /* ---------------- Trust ---------------- */
  var tg = $("#trust-grid");
  if (tg) tg.innerHTML = (C.trust || []).map(function (t) {
    return '<div class="trust-item"><span class="trust-ico">' + icon(t.icon) + "</span><div><strong>" + esc(t.title) + "</strong><span>" + esc(t.text) + "</span></div></div>";
  }).join("");

  /* ---------------- Services ---------------- */
  var sg = $("#services-grid");
  if (sg) {
    var services = (C.services || []).filter(function (s) { return showStorage || !s.storage; });
    sg.innerHTML = services.map(function (s) {
      return '<article class="card"><div class="card-ico">' + icon(s.icon) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + '</p><a class="card-link" href="#quote">Get a quote →</a></article>';
    }).join("");
    if (services.length % 3 !== 0 && services.length % 2 === 0) sg.classList.add("cols-2");
  }

  /* ---------------- Process ---------------- */
  var tl = $("#timeline");
  if (tl) tl.innerHTML = (C.process || []).map(function (p, i) {
    return '<li><span class="num">' + (i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></li>";
  }).join("");

  /* ---------------- Pricing ---------------- */
  setAll("[data-pricing-intro]", get(C, "pricing.intro"));
  setAll("[data-pricing-note]", get(C, "pricing.note"));
  var pg = $("#pricing-grid");
  if (pg) pg.innerHTML = (get(C, "pricing.factors", []) || []).map(function (f) {
    return '<div class="factor"><div class="card-ico">' + icon(f.icon) + "</div><div><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div></div>";
  }).join("");

  /* ---------------- Reviews ---------------- */
  setAll("[data-reviews-note]", get(C, "reviews.note"));
  var rg = $("#reviews-grid");
  if (rg) rg.innerHTML = (get(C, "reviews.items", []) || []).map(function (r) {
    var n = Math.max(0, Math.min(5, r.rating || 5));
    return '<article class="review"><div class="stars" role="img" aria-label="' + n + ' out of 5 stars">' + "★".repeat(n) + "☆".repeat(5 - n) + "</div><blockquote>“" + esc(r.text) + "”</blockquote><footer>" + esc(r.name) + "<span>" + esc(r.location) + "</span></footer></article>";
  }).join("");

  /* ---------------- Areas ---------------- */
  setAll("[data-areas-intro]", get(C, "areas.intro"));
  var al = $("#areas-list");
  if (al) al.innerHTML = (get(C, "areas.towns", []) || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

  /* ---------------- FAQ ---------------- */
  var faqs = C.faqs || [];
  var fl = $("#faq-list");
  if (fl) fl.innerHTML = faqs.map(function (f, i) {
    return '<details class="faq-item"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + '</summary><div class="faq-a"><p>' + esc(f.a) + "</p></div></details>";
  }).join("");

  /* ---------------- Footer / misc ---------------- */
  setAll("[data-footer-about]", get(C, "footer.about"));
  setAll("[data-footer-credit]", get(C, "footer.credit"));
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- Structured data ---------------- */
  (function structuredData() {
    var biz = $("#ld-business");
    if (biz) {
      var towns = get(C, "areas.towns", []) || [];
      var data = {
        "@context": "https://schema.org",
        "@type": "MovingCompany",
        name: brand.name,
        url: get(C, "site.url", location.origin + "/"),
        telephone: tel,
        email: contact.email,
        description: get(C, "site.description", ""),
        address: { "@type": "PostalAddress", addressLocality: contact.addressLocality, addressRegion: contact.addressRegion, addressCountry: contact.addressCountry || "GB" },
        areaServed: towns.map(function (t) { return { "@type": "Place", name: t }; }),
        openingHours: contact.hours,
        makesOffer: (C.services || []).filter(function (s) { return showStorage || !s.storage; }).map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } }; })
      };
      biz.textContent = JSON.stringify(data);
    }
    var fq = $("#ld-faq");
    if (fq) fq.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; })
    });
  })();

  /* ---------------- Mobile nav ---------------- */
  (function nav() {
    var t = $("#nav-toggle"), n = $("#nav");
    if (!t || !n) return;
    t.addEventListener("click", function () {
      var open = n.classList.toggle("is-open");
      t.setAttribute("aria-expanded", String(open));
      t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    n.addEventListener("click", function (e) { if (e.target.tagName === "A") { n.classList.remove("is-open"); t.setAttribute("aria-expanded", "false"); } });
  })();

  /* ---------------- Sticky bar spacing ---------------- */
  (function sticky() {
    var bar = $("#sticky-bar");
    if (bar && !bar.hidden) document.body.classList.add("has-sticky");
  })();

  /* =================================================================
     QUOTE WIZARD
     ================================================================= */
  (function wizard() {
    var form = $("#quote-form");
    if (!form) return;
    var Q = C.quote || {};
    var KEY = Q.storageKey || "removals-quote-v1";
    var sizes = Q.moveSizes || [];
    var extras = (Q.extras || []).filter(function (x) { return showStorage || !x.storage; });
    var TOTAL = 5;
    var state = { step: 1, size: "", from: "", to: "", floorFrom: "", floorTo: "", liftFrom: "No", liftTo: "No", access: "", date: "", dateUnsure: false, flexibility: "", extras: [], notes: "", name: "", phone: "", email: "" };

    var load = function () {
      try { var raw = localStorage.getItem(KEY); if (raw) { var s = JSON.parse(raw); Object.keys(state).forEach(function (k) { if (s[k] !== undefined) state[k] = s[k]; }); } } catch (e) {}
      if (state.step < 1 || state.step > TOTAL) state.step = 1;
      if (!Array.isArray(state.extras)) state.extras = [];
    };
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

    /* Build options */
    var sizeGrid = $("#size-grid");
    sizeGrid.innerHTML = sizes.map(function (s) {
      return '<label class="choice"><input type="radio" name="size" value="' + esc(s.id) + '"><span class="choice-box"><span class="choice-ico">' + icon(s.icon) + "</span><strong>" + esc(s.label) + "</strong><small>" + esc(s.desc) + "</small></span></label>";
    }).join("");
    var opts = function (arr, placeholder) { return (placeholder ? '<option value="">' + esc(placeholder) + "</option>" : "") + arr.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join(""); };
    $("#q-floor-from").innerHTML = opts(Q.floors || [], "Select floor");
    $("#q-floor-to").innerHTML = opts(Q.floors || [], "Select floor");
    $("#q-access").innerHTML = opts(Q.access || [], "Select access");
    $("#flex-list").innerHTML = (Q.flexibility || []).map(function (f, i) {
      return '<label><input type="radio" name="flexibility" value="' + esc(f) + '"' + (i === 0 ? "" : "") + "><span>" + esc(f) + "</span></label>";
    }).join("");
    $("#extras-grid").innerHTML = extras.map(function (x) {
      return '<label class="choice"><input type="checkbox" name="extras" value="' + esc(x.id) + '"><span class="choice-box"><span class="choice-ico">' + icon(x.icon) + '</span><span class="txt"><strong>' + esc(x.label) + "</strong><small>" + esc(x.desc) + "</small></span></span></label>";
    }).join("");
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    $("#q-date").min = today.toISOString().slice(0, 10);

    var sizeById = function (id) { return sizes.filter(function (s) { return s.id === id; })[0]; };
    var extraLabel = function (id) { var x = (Q.extras || []).filter(function (e) { return e.id === id; })[0]; return x ? x.label : id; };

    /* Push state -> inputs */
    var syncInputs = function () {
      $$('input[name="size"]', form).forEach(function (i) { i.checked = i.value === state.size; });
      $("#q-from").value = state.from; $("#q-to").value = state.to;
      $("#q-floor-from").value = state.floorFrom; $("#q-floor-to").value = state.floorTo;
      $("#q-access").value = state.access;
      $$('input[name="liftFrom"]', form).forEach(function (i) { i.checked = i.value === (state.liftFrom || "No"); });
      $$('input[name="liftTo"]', form).forEach(function (i) { i.checked = i.value === (state.liftTo || "No"); });
      $("#q-date").value = state.date; $("#q-date-unsure").checked = !!state.dateUnsure; $("#q-date").disabled = !!state.dateUnsure;
      $$('input[name="flexibility"]', form).forEach(function (i) { i.checked = i.value === state.flexibility; });
      $$('input[name="extras"]', form).forEach(function (i) { i.checked = state.extras.indexOf(i.value) > -1; });
      $("#q-notes").value = state.notes; $("#q-name").value = state.name; $("#q-phone").value = state.phone; $("#q-email").value = state.email;
    };

    /* Inputs -> state */
    var readInputs = function () {
      var sz = $('input[name="size"]:checked', form); state.size = sz ? sz.value : "";
      state.from = $("#q-from").value.trim().toUpperCase(); state.to = $("#q-to").value.trim().toUpperCase();
      state.floorFrom = $("#q-floor-from").value; state.floorTo = $("#q-floor-to").value;
      var lf = $('input[name="liftFrom"]:checked', form); state.liftFrom = lf ? lf.value : "No";
      var lt = $('input[name="liftTo"]:checked', form); state.liftTo = lt ? lt.value : "No";
      state.access = $("#q-access").value;
      state.date = $("#q-date").value; state.dateUnsure = $("#q-date-unsure").checked;
      var fx = $('input[name="flexibility"]:checked', form); state.flexibility = fx ? fx.value : "";
      state.extras = $$('input[name="extras"]:checked', form).map(function (i) { return i.value; });
      state.notes = $("#q-notes").value.trim();
      state.name = $("#q-name").value.trim(); state.phone = $("#q-phone").value.trim(); state.email = $("#q-email").value.trim();
    };

    var crewHelper = $("#crew-helper");
    var renderCrew = function () {
      var s = sizeById(state.size);
      if (!s) { crewHelper.hidden = true; return; }
      crewHelper.hidden = false;
      crewHelper.innerHTML = '<span class="ch-ico">' + icon("truck") + '</span><div><div class="ch-title">Our suggestion for a ' + esc(s.label) + ' move</div><dl>' +
        "<div><dt>Crew:</dt><dd>" + esc(s.crew) + "</dd></div><div><dt>Vehicle:</dt><dd>" + esc(s.van) + "</dd></div><div><dt>Typical time:</dt><dd>" + esc(s.time) + "</dd></div></dl></div>";
    };

    var fmtDate = function (d) {
      if (!d) return "";
      var dt = new Date(d + "T00:00:00");
      return isNaN(dt) ? d : dt.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    };
    var summaryRows = function () {
      var s = sizeById(state.size);
      var floor = function (f, lift) { return f ? f + (lift === "Yes" ? " (lift)" : "") : (lift === "Yes" ? "Lift available" : "Not specified"); };
      return [
        ["Move size", s ? s.label : "Not selected"],
        ["From", (state.from || "—") + " · " + floor(state.floorFrom, state.liftFrom)],
        ["To", (state.to || "—") + " · " + floor(state.floorTo, state.liftTo)],
        ["Access", state.access || "Not specified"],
        ["Date", state.dateUnsure ? "Not decided yet" : (fmtDate(state.date) || "Not specified")],
        ["Flexibility", state.flexibility || "Not specified"],
        ["Extras", state.extras.length ? state.extras.map(extraLabel).join(", ") : "None"],
        ["Notes", state.notes || ""]
      ].filter(function (r) { return r[1] !== ""; });
    };
    var renderSummary = function () {
      $("#summary").innerHTML = '<h3>Your move summary</h3><dl>' + summaryRows().map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + '</dl><button type="button" class="btn btn-link" data-edit>Edit details</button>';
    };
    var messageText = function () {
      var lines = ["Quote request for " + (brand.name || "removals"), ""];
      summaryRows().forEach(function (r) { lines.push(r[0] + ": " + r[1]); });
      lines.push("", "Name: " + state.name, "Phone: " + state.phone);
      if (state.email) lines.push("Email: " + state.email);
      return lines.join("\n");
    };

    var live = $("#wizard-live");
    var showStep = function (n, focus) {
      state.step = n;
      $$(".wizard-step", form).forEach(function (fs) { fs.hidden = Number(fs.getAttribute("data-step")) !== n; });
      $$("#wizard-steps li").forEach(function (li) {
        var k = Number(li.getAttribute("data-step-label"));
        li.classList.toggle("is-active", k === n); li.classList.toggle("is-done", k < n);
        if (k === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      $("#wizard-bar").style.width = (n / TOTAL * 100) + "%";
      $("#wizard-back").style.visibility = n === 1 ? "hidden" : "visible";
      $("#wizard-next").hidden = n === TOTAL;
      if (n === TOTAL) { readInputs(); renderSummary(); updateSendLinks(); }
      if (live) live.textContent = "Step " + n + " of " + TOTAL;
      save();
      if (focus) {
        var sec = $("#quote");
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
        var lg = $('.wizard-step[data-step="' + n + '"] legend');
        if (lg) { lg.setAttribute("tabindex", "-1"); setTimeout(function () { lg.focus({ preventScroll: true }); }, 350); }
      }
    };

    var err = function (name, show) {
      var e = $('[data-error-for="' + name + '"]'); if (e) e.hidden = !show;
      var inp = { from: "#q-from", to: "#q-to", name: "#q-name", phone: "#q-phone", email: "#q-email" }[name];
      if (inp) $(inp).setAttribute("aria-invalid", show ? "true" : "false");
    };
    var validPostcodeish = function (v) { return v.replace(/\s/g, "").length >= 2; };
    var validateStep = function (n) {
      readInputs();
      if (n === 1) { var ok = !!state.size; err("size", !ok); if (!ok) sizeGrid.scrollIntoView({ block: "center", behavior: "smooth" }); return ok; }
      if (n === 2) {
        var a = validPostcodeish(state.from), b = validPostcodeish(state.to);
        err("from", !a); err("to", !b);
        if (!a) $("#q-from").focus(); else if (!b) $("#q-to").focus();
        return a && b;
      }
      return true;
    };
    var validateContact = function () {
      readInputs();
      var okName = state.name.length >= 2;
      var digits = state.phone.replace(/\D/g, "");
      var okPhone = digits.length >= 10 && digits.length <= 13;
      var okEmail = !state.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email);
      err("name", !okName); err("phone", !okPhone); err("email", !okEmail);
      if (!okName) $("#q-name").focus(); else if (!okPhone) $("#q-phone").focus(); else if (!okEmail) $("#q-email").focus();
      return okName && okPhone && okEmail;
    };

    var updateSendLinks = function () {
      readInputs();
      var wa = $("#send-whatsapp");
      if (wa) wa.href = waLink(messageText());
      var em = $("#send-email");
      if (em) em.href = "mailto:" + (contact.email || "") + "?subject=" + encodeURIComponent("Quote request from " + (state.name || "website")) + "&body=" + encodeURIComponent(messageText());
    };

    /* Events */
    form.addEventListener("input", function (e) {
      readInputs(); save();
      if (e.target.name === "size") { renderCrew(); err("size", false); }
      if (e.target.id === "q-from" && state.from.length >= 2) err("from", false);
      if (e.target.id === "q-to" && state.to.length >= 2) err("to", false);
      if (e.target.id === "q-name" && state.name.length >= 2) err("name", false);
      if (e.target.id === "q-phone") { var dg = state.phone.replace(/\D/g, ""); if (dg.length >= 10 && dg.length <= 13) err("phone", false); }
      if (e.target.id === "q-email" && (!state.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email))) err("email", false);
      if (e.target.id === "q-date-unsure") { $("#q-date").disabled = e.target.checked; }
      if (state.step === TOTAL) { renderSummaryKeepEdit(); updateSendLinks(); }
    });
    form.addEventListener("change", function () { readInputs(); save(); if (state.step === TOTAL) updateSendLinks(); });
    var renderSummaryKeepEdit = function () { renderSummary(); };
    $("#summary").addEventListener("click", function (e) { if (e.target.closest("[data-edit]")) showStep(1, true); });

    $("#wizard-next").addEventListener("click", function () {
      if (!validateStep(state.step)) return;
      if (state.step < TOTAL) showStep(state.step + 1, true);
    });
    $("#wizard-back").addEventListener("click", function () { readInputs(); if (state.step > 1) showStep(state.step - 1, true); });
    form.addEventListener("submit", function (e) { e.preventDefault(); $("#wizard-next").click(); });
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT" && state.step < TOTAL) { e.preventDefault(); $("#wizard-next").click(); }
    });
    $("#wizard-reset").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      state = { step: 1, size: "", from: "", to: "", floorFrom: "", floorTo: "", liftFrom: "No", liftTo: "No", access: "", date: "", dateUnsure: false, flexibility: "", extras: [], notes: "", name: "", phone: "", email: "" };
      ["size", "from", "to", "name", "phone", "email"].forEach(function (k) { err(k, false); });
      $("#sent-panel").hidden = true;
      syncInputs(); renderCrew(); showStep(1, true);
    });

    var guardSend = function (e) {
      if (!validateContact()) { e.preventDefault(); return; }
      updateSendLinks();
      showPanel("success", "<strong>Your quote request is ready.</strong> If WhatsApp or your email app didn't open, " + phoneFallback + ".");
    };
    var enquiryBtn = $("#send-enquiry");
    var panel = $("#sent-panel");
    var showPanel = function (kind, html) {
      panel.className = "sent-panel is-" + kind;
      panel.innerHTML = html;
      panel.hidden = false;
    };
    var phoneFallback = 'call us on <a data-phone-link href="tel:' + esc(tel) + '">' + esc(contact.phoneDisplay || "") + "</a>";
    var enquiryPayload = function () {
      var s = sizeById(state.size);
      var floor = function (f, lift) { return f ? f + (lift === "Yes" ? " (lift)" : "") : ""; };
      return {
        name: state.name, phone: state.phone, email: state.email,
        moveSize: s ? s.label : "",
        from: state.from, to: state.to,
        floorFrom: floor(state.floorFrom, state.liftFrom), floorTo: floor(state.floorTo, state.liftTo),
        access: state.access,
        date: state.dateUnsure ? "Not decided yet" : fmtDate(state.date),
        flexibility: state.flexibility,
        extras: state.extras.map(extraLabel).join(", "),
        notes: state.notes,
        summary: messageText(),
        brand: brand.name || "",
        page: location.href,
        _hp: ($("#q-hp") || {}).value || ""
      };
    };
    if (enquiryBtn) enquiryBtn.addEventListener("click", function () {
      if (!validateContact()) return;
      var label = enquiryBtn.innerHTML;
      enquiryBtn.disabled = true;
      enquiryBtn.textContent = "Sending…";
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(enquiryPayload())
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
      }).then(function (res) {
        if (res.ok && res.body && res.body.ok) {
          if (res.body.mode === "demo") {
            showPanel("demo", "<strong>Thanks, " + esc(state.name.split(" ")[0]) + "! Your quote request was received.</strong> <span class='demo-tag'>Demo preview mode</span> Email delivery isn't connected on this template preview yet, so nothing was emailed. You can still send your details using the WhatsApp or email buttons, or " + phoneFallback + ".");
          } else {
            showPanel("success", "<strong>Thanks, " + esc(state.name.split(" ")[0]) + "! Your quote request has been sent.</strong> We'll be in touch shortly. If it's urgent, " + phoneFallback + ".");
          }
          enquiryBtn.textContent = "Request Sent ✓";
        } else {
          throw new Error((res.body && res.body.error) || "Request failed");
        }
      }).catch(function () {
        showPanel("error", "<strong>Sorry, we couldn't send your request just now.</strong> Please try WhatsApp or email below, or " + phoneFallback + ".");
        enquiryBtn.disabled = false;
        enquiryBtn.innerHTML = label;
      });
    });
    var waBtn = $("#send-whatsapp"); if (waBtn) waBtn.addEventListener("click", guardSend);
    $("#send-email").addEventListener("click", guardSend);
    $("#copy-summary").addEventListener("click", function () {
      if (!validateContact()) return;
      var btn = this, txt = messageText();
      var done = function () { btn.textContent = "Copied!"; setTimeout(function () { btn.textContent = "Copy Summary"; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
      function fallback() { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} document.body.removeChild(ta); }
    });

    /* Hero starter -> wizard, pre-filled */
    var starter = $("#starter-form");
    if (starter) starter.addEventListener("submit", function (e) {
      e.preventDefault();
      readInputs();
      var f = $("#starter-from").value.trim().toUpperCase(), t = $("#starter-to").value.trim().toUpperCase();
      if (f) state.from = f;
      if (t) state.to = t;
      syncInputs();
      // If move size already chosen, go straight to locations; otherwise start at step 1.
      var target = state.size ? 2 : 1;
      showStep(target, false);
      $("#quote").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () {
        if (target === 1) { var first = $('input[name="size"]', sizeGrid); if (first && !state.size) first.focus({ preventScroll: true }); }
        else { (state.from ? (state.to ? $("#q-floor-from") : $("#q-to")) : $("#q-from")).focus({ preventScroll: true }); }
      }, 450);
    });
    // Keep starter fields in sync with saved progress
    ["#q-from", "#q-to"].forEach(function (sel) {
      $(sel).addEventListener("input", function () { $(sel === "#q-from" ? "#starter-from" : "#starter-to").value = this.value; });
    });

    load();
    syncInputs();
    renderCrew();
    if (state.from) $("#starter-from").value = state.from;
    if (state.to) $("#starter-to").value = state.to;
    showStep(state.step, false);
  })();
})();
