/* ==========================================================================
   KNOTIQUE  -  the only things you normally need to edit are CONFIG and CATS
   ========================================================================== */
var CONFIG = {
  messenger: "",   // e.g. https://m.me/yourpage   (leave empty to hide)
  instagram: "",   // e.g. https://instagram.com/yourshop
  tiktok: "",      // e.g. https://tiktok.com/@yourshop
  email: "jhensalazarperez@gmail.com"   // customers email their receipt here
};

/* [price in pesos, image file name without .jpg]  - numbering matches the Canva slides */
var CATS = {
  flowers:   {title: "Flowers",   name: "Crochet",  cols: 3, items: [[950,"bouquet-3"],[750,"bouquet-1"],[750,"bouquet-2"],[660,"bouquet-5"],[750,"bouquet-4"],[900,"bouquet-6"]]},
  keychains: {title: "Keychains", name: "Keychain", cols: 4, items: [[100,"keychain-4"],[95,"keychain-1"],[80,"keychain-2"],[75,"keychain-3"],[110,"keychain-8"],[95,"keychain-6"],[150,"keychain-5"],[100,"keychain-7"],[85,"keychain-12"],[100,"keychain-10"],[120,"keychain-11"],[105,"keychain-9"],[120,"keychain-15"],[110,"keychain-13"],[100,"keychain-14"],[90,"keychain-16"]]},
  ribbons:   {title: "Ribbons",   name: "Ribbon",   cols: 4, items: [[65,"ribbon-7"],[45,"ribbon-8"],[80,"ribbon-6"],[70,"ribbon-5"],[55,"ribbon-4"],[85,"ribbon-3"],[90,"ribbon-2"],[95,"ribbon-1"],[100,"ribbon-12"],[55,"ribbon-14"],[90,"ribbon-13"],[50,"ribbon-15"],[95,"ribbon-16"],[150,"ribbon-9"],[45,"ribbon-11"],[50,"ribbon-10"]]},
  wallets:   {title: "Wallets",   name: "Wallet",   cols: 4, items: [[100,"wallet-7"],[110,"wallet-8"],[125,"wallet-6"],[150,"wallet-4"],[95,"wallet-5"],[120,"wallet-3"],[105,"wallet-2"],[115,"wallet-1"]]},
  bags:      {title: "Bags",      name: "Bag",      cols: 3, items: [[220,"bag-1"],[230,"bag-2"],[230,"bag-4"],[250,"bag-3"],[270,"bag-5"],[300,"bag-6"]]}
};

/* ---------- everything below works on old and new phones, tablets and computers ---------- */
(function () {
  "use strict";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function safe(fn) { try { fn(); } catch (e) { if (window.console && console.warn) console.warn("Knotique:", e); } }
  function keys(o) { return Object.keys(o); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; } catch (e) { return ""; }
  }
  function peso(n) { var s; try { s = Number(n).toLocaleString("en-PH"); } catch (e) { s = String(n); } return "\u20B1" + s; }

  /* footer year, email + social links (links you left empty stay hidden) */
  safe(function () {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$("[data-email]").forEach(function (el) { el.textContent = CONFIG.email; });
    $$("[data-link]").forEach(function (a) {
      var k = a.getAttribute("data-link"), v = CONFIG[k], box = a.closest ? (a.closest("li") || a) : a;
      if (!v) { box.hidden = true; return; }
      a.href = k === "email" ? "mailto:" + v : v;
      if (k !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      box.hidden = false;
    });
  });

  /* mobile menu + header shadow */
  safe(function () {
    var menu = $(".menu"), nav = $("#nav"), header = $("#site-header");
    if (menu && nav) {
      menu.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menu.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }); });
    }
    if (header) window.addEventListener("scroll", function () { header.classList.toggle("stuck", (window.pageYOffset || document.documentElement.scrollTop) > 10); }, false);
  });

  /* ---------- scroll reveal (shows everything at once if the browser can't observe) ---------- */
  var io = null;
  function observe() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {threshold: 0.05});
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- shop page ---------- */
  safe(function () {
    var shop = $("#shop"), tabs = $("#tabs");
    if (!shop || !tabs) return;
    keys(CATS).forEach(function (k) {
      var c = CATS[k], cards = c.items.map(function (it, i) {
        var n = c.name + " " + (i + 1);
        return '<article class="card reveal" style="--i:' + (i % c.cols) + '"><div class="panel"><img src="' + it[1] + '.jpg" alt="' + esc(n) + ', handmade crochet" width="640" height="640" loading="lazy" decoding="async"></div><h3>' + esc(n) + '</h3><div class="price">' + peso(it[0]) + '</div><a class="buy" aria-label="Buy ' + esc(n) + ', ' + peso(it[0]) + '" href="custom-orders.html?item=' + encodeURIComponent(n) + '&price=' + it[0] + '">Buy</a></article>';
      }).join("");
      shop.insertAdjacentHTML("beforeend", '<section class="cat-sec" id="' + k + '" data-cat="' + k + '"><h2 class="script reveal">' + c.title + '</h2><div class="grid ' + (c.cols === 3 ? "c3" : "") + '">' + cards + '</div></section>');
    });
    tabs.innerHTML = '<button type="button" data-f="all">All</button>' + keys(CATS).map(function (k) { return '<button type="button" data-f="' + k + '">' + CATS[k].title + '</button>'; }).join("");
    function filter(f) {
      if (f !== "all" && !CATS[f]) f = "all";
      $$("button", tabs).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false"); });
      $$(".cat-sec").forEach(function (s) { s.hidden = f !== "all" && s.getAttribute("data-cat") !== f; });
      observe();
    }
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : e.target;
      if (!b || !b.getAttribute("data-f")) return;
      filter(b.getAttribute("data-f"));
      try { history.replaceState(null, "", "#" + b.getAttribute("data-f")); } catch (err) {}
    });
    window.addEventListener("hashchange", function () { filter(location.hash.slice(1) || "all"); });
    filter(location.hash.slice(1) || "all");
  });

  /* ---------- home categories ---------- */
  safe(function () {
    var box = $("#cats"); if (!box) return;
    var rep = {flowers: "bouquet-3", keychains: "keychain-4", ribbons: "ribbon-8", wallets: "wallet-7", bags: "bag-1"};
    box.innerHTML = keys(CATS).map(function (k, i) {
      return '<a class="cat reveal" style="--i:' + i + '" href="shop.html#' + k + '"><div class="panel"><img src="' + rep[k] + '.jpg" alt="" width="640" height="640" loading="lazy" decoding="async"></div><span>' + CATS[k].title + '</span></a>';
    }).join("");
  });

  /* ---------- order form -> receipt picture ---------- */
  function formValues(f) {
    var o = {};
    Array.prototype.forEach.call(f.elements, function (el) { if (el.name && el.type !== "submit" && el.type !== "button") o[el.name] = el.value; });
    return o;
  }
  function wrapText(ctx, text, maxW) {
    var out = [];
    String(text).split(/\n/).forEach(function (par) {
      var line = "";
      par.split(/\s+/).forEach(function (w) {
        while (w.length > 1 && ctx.measureText(w).width > maxW) {
          var i = w.length; while (i > 1 && ctx.measureText(w.slice(0, i)).width > maxW) i--;
          if (line) { out.push(line); line = ""; }
          out.push(w.slice(0, i)); w = w.slice(i);
        }
        var t = line ? line + " " + w : w;
        if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
      });
      out.push(line);
    });
    return out;
  }
  function fontsReady() {
    try {
      if (document.fonts && document.fonts.load) {
        return Promise.all(['44px Apricots', '44px "Kaushan Script"', '600 18px Inter', '18px Inter', '13px "Space Mono"'].map(function (f) { return document.fonts.load(f).catch(function () {}); }));
      }
    } catch (e) {}
    return Promise.resolve();
  }
  function drawReceipt(o) {
    return fontsReady().then(function () {
      var W = 720, P = 44, BROWN = "#531e12", CREAM = "#f0f0e5", TAN = "#dec29c", PILL = "#8a5c50";
      var SANS = 'Inter, Arial, Helvetica, sans-serif', MONO = '"Space Mono", "Courier New", monospace';
      var rows = [["NAME", o.name], ["CONTACT", o.contact]];
      if (o.email) rows.push(["EMAIL", o.email]);
      rows.push(["ITEM", o.item]); rows.push(["QUANTITY", String(o.qty)]);
      if (o.unit) rows.push(["PRICE", peso(o.unit) + " x " + o.qty]);
      if (o.colors) rows.push(["COLORS", o.colors]);
      if (o.size) rows.push(["SIZE", o.size]);
      if (o.details) rows.push(["DETAILS", o.details]);
      var c = document.createElement("canvas"), ctx = c.getContext("2d");
      function paint(draw) {
        var y = P;
        if (draw) {
          ctx.fillStyle = BROWN; ctx.font = '44px Apricots, "Kaushan Script", cursive'; ctx.textAlign = "left"; ctx.fillText("Knotique", P, y + 38);
          ctx.textAlign = "right"; ctx.font = '600 15px ' + MONO; ctx.fillText("ORDER RECEIPT", W - P, y + 14);
          ctx.fillStyle = PILL; ctx.font = '13px ' + MONO; ctx.fillText("No. " + o.no, W - P, y + 36); ctx.fillText(o.date, W - P, y + 56); ctx.textAlign = "left";
        }
        y += 78;
        if (draw) { ctx.fillStyle = BROWN; ctx.fillRect(P, y, W - 2 * P, 2); }
        y += 28;
        rows.forEach(function (r) {
          ctx.font = '18px ' + SANS;
          var lines = wrapText(ctx, r[1], W - 2 * P - 130);
          if (draw) {
            ctx.fillStyle = PILL; ctx.font = '13px ' + MONO; ctx.fillText(r[0], P, y + 15);
            ctx.fillStyle = BROWN; ctx.font = '600 18px ' + SANS;
            lines.forEach(function (l, i) { ctx.fillText(l, P + 130, y + 16 + i * 26); });
          }
          y += Math.max(lines.length * 26, 26) + 12;
        });
        y += 6;
        if (draw) {
          ctx.fillStyle = TAN; ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(P, y, W - 2 * P, 70, 18); else ctx.rect(P, y, W - 2 * P, 70);
          ctx.fill();
          ctx.fillStyle = BROWN; ctx.font = '600 15px ' + MONO; ctx.fillText("TOTAL", P + 24, y + 41);
          ctx.textAlign = "right"; ctx.font = o.total ? '600 30px ' + SANS : '600 15px ' + MONO;
          ctx.fillText(o.total ? peso(o.total) : "Price to be confirmed", W - P - 24, y + 44); ctx.textAlign = "left";
        }
        y += 100;
        ctx.font = '16px ' + SANS;
        var foot = wrapText(ctx, "To place your order, please email this receipt to " + CONFIG.email + ". We'll reply to confirm your order and share payment details.", W - 2 * P);
        if (draw) { ctx.fillStyle = BROWN; ctx.textAlign = "center"; foot.forEach(function (l, i) { ctx.fillText(l, W / 2, y + 14 + i * 24); }); ctx.textAlign = "left"; }
        y += foot.length * 24 + 16;
        if (draw) { ctx.fillStyle = PILL; ctx.textAlign = "center"; ctx.font = '13px ' + MONO; ctx.fillText("Thank you for supporting Knotique!", W / 2, y + 12); ctx.textAlign = "left"; }
        return y + 12 + P;
      }
      var H = paint(false);
      c.width = W * 2; c.height = H * 2; ctx.scale(2, 2);
      ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = BROWN; ctx.lineWidth = 3; ctx.strokeRect(10, 10, W - 20, H - 20);
      paint(true);
      return c.toDataURL("image/png");
    });
  }

  safe(function () {
    var form = $("#order-form"); if (!form) return;
    var panel = $("#receipt"), note = $("#order-note"), item = $("#item");
    if (param("item")) item.value = param("item") + (param("price") ? " (\u20B1" + param("price") + ")" : "");
    function say(t) { if (note) note.textContent = t; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = formValues(form), now = new Date(), when;
      try { when = now.toLocaleString("en-PH", {year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit"}); } catch (err) { when = now.toString().slice(0, 21); }
      var m = /\u20B1\s?([\d,]+)/.exec(d.item || ""), unit = m ? parseInt(m[1].replace(/,/g, ""), 10) : null;
      var qty = Math.min(99, Math.max(1, parseInt(d.qty, 10) || 1));
      function p2(n) { return (n < 10 ? "0" : "") + n; }
      var o = {
        no: "KN-" + String(now.getFullYear()).slice(2) + p2(now.getMonth() + 1) + p2(now.getDate()) + "-" + Math.floor(1000 + Math.random() * 9000),
        date: when, name: (d.name || "").trim(), contact: (d.contact || "").trim(), email: (d.email || "").trim(), item: (d.item || "").trim(),
        qty: qty, unit: unit, total: unit ? unit * qty : null, colors: (d.colors || "").trim(), size: (d.size || "").trim(), details: (d.details || "").trim()
      };
      say("Making your receipt...");
      drawReceipt(o).then(function (url) {
        $("#receipt-img").src = url;
        var dl = $("#dl"); dl.href = url; dl.setAttribute("download", "Knotique-receipt-" + o.no + ".png");
        if (!("download" in document.createElement("a"))) dl.target = "_blank";
        var lines = ["Receipt no: " + o.no, "Name: " + o.name, "Contact: " + o.contact, "Item: " + o.item, "Quantity: " + o.qty];
        if (o.total) lines.push("Total: " + peso(o.total));
        if (o.colors) lines.push("Colors: " + o.colors);
        if (o.size) lines.push("Size: " + o.size);
        if (o.details) lines.push("Details: " + o.details);
        lines.push("", "(My receipt image is attached.)");
        $("#mailto").href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Knotique order " + o.no) + "&body=" + encodeURIComponent(lines.join("\n"));
        say(""); form.hidden = true; panel.hidden = false;
        try { panel.scrollIntoView({behavior: "smooth", block: "start"}); } catch (err) { panel.scrollIntoView(); }
      }).catch(function () {
        say("Sorry, the receipt could not be made on this device. Please email your order details to " + CONFIG.email + ".");
      });
    });
    var edit = $("#edit");
    if (edit) edit.addEventListener("click", function () { panel.hidden = true; form.hidden = false; try { form.scrollIntoView({behavior: "smooth", block: "start"}); } catch (err) { form.scrollIntoView(); } });
    var copy = $("#copy-mail"), cn = $("#copy-note");
    if (copy) copy.addEventListener("click", function () {
      function done(ok) { if (cn) cn.textContent = ok ? "Email address copied!" : "Email: " + CONFIG.email; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(CONFIG.email).then(function () { done(true); }, function () { done(false); }); return; }
        var t = document.createElement("textarea"); t.value = CONFIG.email; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
        var ok = document.execCommand("copy"); document.body.removeChild(t); done(ok);
      } catch (err) { done(false); }
    });
  });

  /* ---------- feedback form opens the visitor's email app ---------- */
  safe(function () {
    $$("form[data-form]").forEach(function (f) {
      if (f.id === "order-form") return;
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = formValues(f), n = $(".note", f);
        location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Knotique feedback") + "&body=" + encodeURIComponent((d.name ? "From: " + d.name + "\n\n" : "") + (d.message || ""));
        if (n) n.textContent = "Opening your email app...";
      });
    });
  });

  safe(observe);
})();
