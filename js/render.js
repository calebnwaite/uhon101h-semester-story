/* Builds the page from window.SITE_CONTENT. All text goes in via textContent (never innerHTML). */
(function () {
  "use strict";
  var C = window.SITE_CONTENT;
  var main = document.getElementById("main");
  var timeline = document.getElementById("timeline");
  var SVGNS = "http://www.w3.org/2000/svg";

  if (!C) {
    var msg = document.createElement("p");
    msg.className = "noscript";
    msg.textContent = "content.js did not load. Check that content.js is next to index.html and has no typos.";
    main.appendChild(msg);
    console.error("SITE_CONTENT missing: content.js failed to load or has a syntax error.");
    return;
  }
  document.title = C.pageTitle || document.title;

  function el(tag, cls, text, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }
  // Blank line = new paragraph. Single line breaks stay inside the paragraph.
  function paragraphs(text, parent) {
    String(text).replace(/\r\n/g, "\n").split(/\n\s*\n/).forEach(function (chunk) {
      if (chunk.trim()) { var p = el("p", "reveal", chunk.trim(), parent); p.style.whiteSpace = "pre-line"; }
    });
  }
  function isPlaceholder(t) { return /PASTE/.test(t); }

  /* ---------- line-drawing icons (decorative) ---------- */
  var ICONS = {
    purpose: ["M60 150 A90 90 0 1 1 240 150 A90 90 0 1 1 60 150Z", "M90 150 A60 60 0 1 1 210 150 A60 60 0 1 1 90 150Z",
      "M120 150 A30 30 0 1 1 180 150 A30 30 0 1 1 120 150Z", "M150 150 L250 50 M250 50 L250 85 M250 50 L215 50"],
    ownership: ["M20 240 L110 100 L160 170 L200 120 L280 240Z", "M110 100 L110 50 L150 65 L110 80", "M20 240 H280"],
    wellbeing: ["M150 245 C40 170 40 80 105 70 C130 66 145 80 150 95 C155 80 170 66 195 70 C260 80 260 170 150 245Z",
      "M55 140 H110 L130 105 L160 185 L180 140 H245"],
    engagement: ["M150 80 L70 150 L110 230 L190 230 L230 150 Z", "M150 80 L110 230 M150 80 L190 230 M70 150 L230 150",
      "M143 80 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M63 150 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M223 150 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0",
      "M103 230 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M183 230 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0"],
    closing: ["M30 120 L150 60 L270 120 L150 180Z", "M80 148 V205 C110 235 190 235 220 205 V148", "M270 120 V190"]
  };
  function iconVisual(key) {
    var wrap = el("div", "visual reveal icon-visual");
    wrap.setAttribute("aria-hidden", "true");
    var s = svg("svg", { viewBox: "0 0 300 300", "class": "draw-svg", focusable: "false" }, wrap);
    (ICONS[key] || ICONS.purpose).forEach(function (d) {
      svg("path", { d: d, pathLength: "1", "class": "draw-path", fill: "none", stroke: "currentColor",
        "stroke-width": "4", "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
    });
    return wrap;
  }

  /* ---------- per-section visuals (configured in content.js `visual`) ---------- */
  function counterVisual(v) {
    var wrap = el("div", "visual reveal counter-visual");
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", v.applied + " of " + v.goal + " " + v.unit + " " + v.appliedLabel);
    var big = el("div", "big-count", null, wrap);
    big.setAttribute("aria-hidden", "true");
    var n = el("span", "big-num", String(v.applied), big); n.dataset.count = v.applied;
    el("span", "big-of", " / " + v.goal, big);
    var lab = el("p", "big-label", v.applied + " " + v.unit + " " + v.appliedLabel + " → " + v.goal + " " + v.goalLabel, wrap);
    lab.setAttribute("aria-hidden", "true");
    var dots = el("div", "dots", null, wrap);
    dots.setAttribute("aria-hidden", "true");
    for (var i = 0; i < v.goal; i++) {
      var d = el("span", "dot" + (i < v.applied ? " done" : ""), null, dots);
      d.style.setProperty("--i", i);
    }
    return wrap;
  }
  function terminalVisual(v) {
    var wrap = el("div", "visual reveal terminal");
    wrap.setAttribute("aria-hidden", "true");
    var bar = el("div", "term-bar", null, wrap);
    for (var i = 0; i < 3; i++) el("span", "term-dot", null, bar);
    el("span", "term-title", v.title, bar);
    var body = el("div", "term-body", null, wrap);
    v.lines.forEach(function (ln, i) {
      var row = el("div", "term-line " + ln.kind, null, body);
      row.style.setProperty("--i", i);
      if (ln.kind === "cmd") el("span", "prompt", "$ ", row);
      el("span", null, ln.text, row);
    });
    return wrap;
  }
  function calendarVisual(v) {
    var wrap = el("div", "visual reveal calendar");
    wrap.setAttribute("aria-hidden", "true");
    el("div", "cal-title", v.monthLabel, wrap);
    var grid = el("div", "cal-grid", null, wrap);
    "MTWTFSS".split("").forEach(function (d) { el("span", "cal-dow", d, grid); });
    // Fixed decorative pattern: which day cells get which kind of event.
    var pattern = { 1: "class", 3: "class", 4: "due", 8: "class", 10: "class", 11: "due", 15: "class", 17: "class", 18: "due", 22: "class", 24: "class", 25: "due", 29: "final", 30: "final", 31: "final" };
    for (var i = 0; i < 35; i++) {
      var cell = el("span", "cal-cell", null, grid);
      if (pattern[i]) {
        cell.classList.add("ev", pattern[i]);
        cell.style.setProperty("--i", i);
      }
    }
    var lg = el("div", "cal-legend", null, wrap);
    (v.legend || []).forEach(function (l) {
      var it = el("span", "cal-key " + l.kind, null, lg);
      el("i", null, null, it);
      it.appendChild(document.createTextNode(l.label));
    });
    return wrap;
  }
  function badgesVisual(v) {
    var wrap = el("div", "visual badges");
    wrap.setAttribute("aria-hidden", "true");
    v.badges.forEach(function (b, i) {
      var c = el("div", "badge", null, wrap);
      c.style.setProperty("--i", i);
      var mono = el("span", "badge-mono", b.title.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2), c);
      mono.setAttribute("aria-hidden", "true");
      el("strong", null, b.title, c);
      if (b.subtitle) el("span", "badge-sub", b.subtitle, c);
    });
    return wrap;
  }
  function buildVisual(cfg) {
    var v = cfg.visual || {};
    switch (v.type) {
      case "counter": return counterVisual(v);
      case "terminal": return terminalVisual(v);
      case "calendar": return calendarVisual(v);
      case "badges": return badgesVisual(v);
      case "collage": return collage();
      default: return iconVisual(cfg.id);
    }
  }

  /* ---------- photo polaroids ---------- */
  function placeholderTile(parent) {
    var s = svg("svg", { viewBox: "0 0 200 160", "class": "ph-svg", role: "presentation", "aria-hidden": "true", focusable: "false" }, parent);
    svg("rect", { width: "200", height: "160", fill: "url(#phgrad)" }, s);
    var defs = svg("defs", {}, s);
    var g = svg("linearGradient", { id: "phgrad", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
    svg("stop", { offset: "0", "stop-color": "#6b0a0a" }, g);
    svg("stop", { offset: "1", "stop-color": "#2a1212" }, g);
    svg("path", { d: "M70 62 h12 l6 -10 h24 l6 10 h12 a8 8 0 0 1 8 8 v42 a8 8 0 0 1 -8 8 h-60 a8 8 0 0 1 -8 -8 v-42 a8 8 0 0 1 8 -8z",
      fill: "none", stroke: "#FDF2D0", "stroke-width": "4", "stroke-linejoin": "round" }, s);
    svg("circle", { cx: "100", cy: "92", r: "15", fill: "none", stroke: "#FDF2D0", "stroke-width": "4" }, s);
    var t = svg("text", { x: "100", y: "145", "text-anchor": "middle", "font-size": "13", fill: "#FDF2D0", "font-family": "sans-serif" }, s);
    t.textContent = "Photo placeholder";
  }
  function polaroid(photo, i, parent) {
    var fig = el("figure", "polaroid", null, parent);
    fig.style.setProperty("--tilt", [-6, 4, -3, 7][i % 4] + "deg");
    fig.style.setProperty("--i", i);
    var frame = el("div", "polaroid-img", null, fig);
    if (photo.file) {
      var img = el("img", null, null, frame);
      img.src = "assets/photos/" + photo.file;
      img.alt = photo.alt || "";
      img.loading = "lazy";
      if (photo.width && photo.height) { img.width = photo.width; img.height = photo.height; }
      img.addEventListener("error", function () {
        console.error("Photo failed to load: assets/photos/" + photo.file + " (check the file name in content.js)");
        img.remove(); placeholderTile(frame);
      });
    } else {
      frame.setAttribute("role", "img");
      frame.setAttribute("aria-label", photo.alt || "Photo placeholder");
      placeholderTile(frame);
    }
    el("figcaption", null, photo.caption || "", fig);
  }
  function collage() {
    var wrap = el("div", "visual collage");
    (C.photos || []).forEach(function (ph, i) { polaroid(ph, i, wrap); });
    return wrap;
  }

  function powerVisual(cfg) {
    var wrap = el("div", "visual power-grid reveal");
    var list = el("ol", "power-list", null, wrap);
    cfg.dimensions.forEach(function (d, i) {
      var li = el("li", "power-card" + (d.letter === cfg.highlighted ? " is-highlighted" : ""), null, list);
      li.style.setProperty("--i", i);
      el("span", "power-letter", d.letter, li);
      el("span", "power-name", d.name, li);
      if (d.letter === cfg.highlighted) {
        li.setAttribute("aria-current", "true");
        el("span", "power-flag", "Resonated most", li);
      }
    });
    return wrap;
  }

  /* ---------- section shell ---------- */
  function sectionShell(cfg, index) {
    var s = el("section", "story-section " + (index % 2 ? "flip" : ""), null, main);
    s.id = cfg.id;
    s.setAttribute("aria-labelledby", cfg.id + "-h");
    s.dataset.theme = cfg.theme;
    var bgnum = el("div", "bg-number", String(cfg.number), s);
    bgnum.setAttribute("aria-hidden", "true");
    var inner = el("div", "section-inner", null, s);
    return { s: s, inner: inner };
  }
  function textBlock(cfg, parent) {
    var box = el("div", "text-block", null, parent);
    el("p", "eyebrow reveal", "Chapter " + cfg.number + " · " + cfg.theme, box);
    var h = el("h2", "reveal", cfg.theme, box); h.id = cfg.id + "-h";
    if (cfg.question) el("p", "question reveal", cfg.question, box);
    var body = el("div", "body-text" + (isPlaceholder(cfg.text) ? " is-placeholder" : ""), null, box);
    paragraphs(cfg.text, body);
  }

  /* ---------- hero ---------- */
  function hero() {
    var h = C.hero;
    var s = el("section", "hero", null, main);
    s.id = "top";
    s.setAttribute("aria-labelledby", "hero-h");
    var canvas = el("canvas", "hero-canvas", null, s);
    canvas.setAttribute("aria-hidden", "true");
    var glow = el("div", "hero-glow parallax", null, s);
    glow.setAttribute("aria-hidden", "true");
    glow.dataset.speed = "0.25";
    var inner = el("div", "hero-inner", null, s);
    el("p", "eyebrow", "UHON 101H · Honors Peer Mentoring · University of Nebraska–Lincoln", inner);
    var letters = el("div", "hero-letters", null, inner);
    letters.setAttribute("aria-hidden", "true");
    String(h.letters || "POWER").split("").forEach(function (ch, i) {
      var l = el("span", "hero-letter", ch, letters); l.style.setProperty("--i", i);
    });
    el("h1", null, h.title, inner).id = "hero-h";
    el("p", "hero-name" + (isPlaceholder(h.name) ? " is-placeholder" : ""), h.name, inner);
    el("p", "hero-sub" + (isPlaceholder(h.subtitle) ? " is-placeholder" : ""), h.subtitle, inner);
    var shown = (C.counters || []).filter(function (c) { return typeof c.value === "number"; });
    if (shown.length) {
      var ul = el("ul", "counters", null, inner);
      shown.forEach(function (c) {
        var li = el("li", null, null, ul);
        var n = el("span", "counter-num", String(c.value), li); n.dataset.count = c.value;
        el("span", "counter-label", c.label, li);
      });
    }
    var hint = el("a", "scroll-hint", h.scrollHint || "Scroll", inner);
    hint.href = "#" + C.sections[0].id;
    var chev = el("span", null, "↓", hint); chev.setAttribute("aria-hidden", "true");
  }

  /* ---------- build ---------- */
  hero();
  C.sections.forEach(function (cfg, i) {
    var sh = sectionShell(cfg, i);
    var vis = buildVisual(cfg);
    // Visual and text sit side by side; .flip swaps sides on wide screens.
    sh.inner.appendChild(vis);
    textBlock(cfg, sh.inner);
  });
  var p = C.power;
  var ps = sectionShell(p, C.sections.length);
  ps.inner.classList.add("power-inner");
  ps.inner.appendChild(powerVisual(p));
  textBlock(p, ps.inner);

  var c = C.closing;
  var cs = el("section", "story-section closing", null, main);
  cs.id = c.id; cs.setAttribute("aria-labelledby", c.id + "-h");
  var cin = el("div", "section-inner closing-inner", null, cs);
  cin.appendChild(iconVisual("closing"));
  var cbox = el("div", "text-block", null, cin);
  el("p", "eyebrow reveal", "Chapter " + c.number + " · " + c.theme, cbox);
  el("h2", "reveal", c.heading, cbox).id = c.id + "-h";
  var cbody = el("div", "body-text" + (isPlaceholder(c.text) ? " is-placeholder" : ""), null, cbox);
  paragraphs(c.text, cbody);
  el("footer", "site-footer", c.footer, cs);

  /* side timeline: one dot per section */
  var items = [{ id: "top", label: "Start" }].concat(C.sections.map(function (x) { return { id: x.id, label: x.theme }; }),
    [{ id: p.id, label: p.theme }, { id: c.id, label: c.theme }]);
  var ul = el("ul", null, null, timeline);
  items.forEach(function (it) {
    var li = el("li", null, null, ul);
    var a = el("a", null, null, li);
    a.href = "#" + it.id; a.dataset.target = it.id;
    el("span", "tl-label", it.label, a);
    var dot = el("span", "tl-dot", null, a); dot.setAttribute("aria-hidden", "true");
  });
})();
