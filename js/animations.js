/*
 * Scroll animations (no libraries): reveals, progress bar, parallax, timeline highlight, counters.
 * Content is visible by default; hiding only happens once this script adds the "anim" class.
 * Only transform/opacity are animated (plus SVG line-drawing).
 * Preview helper: add ?shot=<section-id> to the URL to jump to a section with everything revealed.
 */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);
  var shot = params.get("shot");
  var counters = [].slice.call(document.querySelectorAll("[data-count]"));

  function revealAll() {
    [].slice.call(document.querySelectorAll(".reveal, .story-section")).forEach(function (e) { e.classList.add("in"); });
  }
  if (reduced || !("IntersectionObserver" in window) || shot) {
    revealAll();
    if (shot) {
      var target = document.getElementById(shot);
      if (target) target.scrollIntoView({ behavior: "instant" });
    }
    if (reduced || !("IntersectionObserver" in window)) { setupProgress(false); return; }
    setupProgress(true);
    return;
  }

  root.classList.add("anim");

  // Reveal on scroll, staggered within a section.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target;
      t.classList.add("in");
      if (t.classList.contains("story-section")) {
        [].slice.call(t.querySelectorAll(".reveal")).forEach(function (r) { r.classList.add("in"); });
        animateCounters(t);
      }
      io.unobserve(t);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  [].slice.call(document.querySelectorAll(".story-section")).forEach(function (s) {
    [].slice.call(s.querySelectorAll(".reveal")).forEach(function (r, i) { r.style.transitionDelay = Math.min(i * 90, 450) + "ms"; });
    io.observe(s);
  });
  // Collage and POWER cards reveal when their own box is visible.
  [].slice.call(document.querySelectorAll(".visual")).forEach(function (v) { io.observe(v); });
  // Sign-off fades in when it scrolls into view.
  var foot = document.querySelector(".site-footer"); if (foot) io.observe(foot);
  // Hero counters count up right away.
  animateCounters(document.querySelector(".hero"));

  function animateCounters(scope) {
    if (!scope) return;
    [].slice.call(scope.querySelectorAll("[data-count]")).forEach(function (n) {
      var end = Number(n.dataset.count), t0 = performance.now(), dur = 1200;
      if (n.dataset.done) return; n.dataset.done = "1";
      (function tick(now) {
        var k = Math.min(1, (now - t0) / dur);
        n.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  setupProgress(true);

  function setupProgress(motion) {
    var bar = document.getElementById("progress-bar");
    var links = [].slice.call(document.querySelectorAll("#timeline a"));
    var sections = links.map(function (a) { return document.getElementById(a.dataset.target); });
    var parallax = motion && !reduced ? [].slice.call(document.querySelectorAll(".parallax, .bg-number")) : [];
    var ticking = false;
    function update() {
      ticking = false;
      var max = root.scrollHeight - innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
      var current = 0;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.5) current = i; });
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      parallax.forEach(function (p) {
        var r = p.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        var speed = Number(p.dataset.speed) || -0.12;
        p.style.setProperty("--py", ((r.top + r.height / 2 - innerHeight / 2) * speed).toFixed(1) + "px");
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
