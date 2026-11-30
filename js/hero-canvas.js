/* Hero: particles fly in and assemble the letters P-O-W-E-R. Paused when off-screen or tab hidden. */
(function () {
  "use strict";
  var canvas = document.querySelector(".hero-canvas");
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // static letters are shown instead
  var hero = canvas.parentElement;
  var ctx = canvas.getContext("2d");
  var word = (window.SITE_CONTENT && window.SITE_CONTENT.hero.letters) || "POWER";
  var particles = [], w = 0, h = 0, dpr = 1, running = false, start = 0, raf = 0;
  var COLORS = ["#D00000", "#FDF2D0", "#ff4d4d"];

  function build() {
    var rect = hero.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width)); h = Math.max(1, Math.round(rect.height));
    var small = w < 700;
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Sample the word's shape from an offscreen canvas.
    var off = document.createElement("canvas");
    var spaced = word.split("").join(" ");
    var o = off.getContext("2d");
    var family = "px Georgia, 'Times New Roman', serif";
    o.font = "900 100" + family;
    // Fit the whole word inside 85% of the width (clears the side nav dots), capped by height.
    var fs = Math.min(w * 0.85 / (o.measureText(spaced).width / 100), h * 0.34);
    off.width = w; off.height = Math.round(fs * 1.4);
    o = off.getContext("2d");
    o.font = "900 " + fs + family;
    o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff";
    o.fillText(spaced, w / 2, off.height / 2);
    var data = o.getImageData(0, 0, off.width, off.height).data;
    var step = small ? 5 : 11, targets = [];
    for (var y = 0; y < off.height; y += step)
      for (var x = 0; x < off.width; x += step)
        if (data[(y * off.width + x) * 4 + 3] > 128) targets.push([x, y]);
    var max = 900;
    while (targets.length > max) targets.splice(Math.floor(Math.random() * targets.length), 1);
    var top = h * (small ? 0.12 : 0.2);
    particles = targets.map(function (t, i) {
      var a = Math.random() * Math.PI * 2, r = Math.max(w, h) * (0.5 + Math.random() * 0.5);
      return { x0: w / 2 + Math.cos(a) * r, y0: h / 2 + Math.sin(a) * r, tx: t[0], ty: t[1] + top,
        delay: Math.random() * 0.8, size: (small ? 4.2 : 3.6) + Math.random() * (small ? 2 : 3), c: COLORS[i % 3 === 0 ? 1 : (i % 7 === 0 ? 2 : 0)], ph: Math.random() * 6.28 };
    });
  }

  function frame(now) {
    if (!running) return;
    var t = (now - start) / 1000;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var k = Math.min(1, Math.max(0, (t - p.delay) / 2.2));
      k = 1 - Math.pow(1 - k, 3);                       // ease-out
      var x = p.x0 + (p.tx - p.x0) * k, y = p.y0 + (p.ty - p.y0) * k;
      if (k >= 1) { x += Math.sin(t * 1.3 + p.ph) * 1.2; y += Math.cos(t * 1.1 + p.ph) * 1.2; }
      ctx.fillStyle = p.c;
      ctx.globalAlpha = 0.3 + 0.55 * k;
      ctx.fillRect(x, y, p.size, p.size);
    }
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (running || document.hidden) return;
    running = true;
    if (!start) start = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function pause() { running = false; cancelAnimationFrame(raf); }

  try { build(); } catch (e) { console.error("Hero canvas failed; showing static letters.", e); return; }
  hero.classList.add("canvas-on");
  play();

  if ("IntersectionObserver" in window)
    new IntersectionObserver(function (es) { es[0].isIntersecting ? play() : pause(); }).observe(hero);
  document.addEventListener("visibilitychange", function () { document.hidden ? pause() : play(); });
  var rt; window.addEventListener("resize", function () {
    clearTimeout(rt); rt = setTimeout(function () { var el = start; build(); start = el; }, 200);
  });
})();
