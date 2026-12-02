/* Custom Idea LLC — scroll story (vanilla JS, rAF-throttled) */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (t) { return t * t * (3 - 2 * t); }; // smoothstep

  /* ---------- Image slots: placeholder until real photos exist ---------- */
  function watch(img, onFail) {
    img.addEventListener("error", onFail);
    if (img.complete && img.getAttribute("src") && img.naturalWidth === 0) onFail();
  }

  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  shots.forEach(function (fig) {
    var img = fig.querySelector("img");
    watch(img, function () { fig.classList.add("is-missing"); });
  });

  // Stage 1 loads first (preloaded, eager). Stages 2–6 load after it.
  function loadRest() {
    shots.slice(1).forEach(function (fig) {
      var src = fig.querySelector("source[data-srcset]");
      var img = fig.querySelector("img[data-src]");
      if (src) { src.srcset = src.dataset.srcset; src.removeAttribute("data-srcset"); }
      if (img) { img.decoding = "async"; img.src = img.dataset.src; img.removeAttribute("data-src"); }
    });
  }
  var first = shots[0] && shots[0].querySelector("img");
  if (!first || first.complete) loadRest();
  else {
    first.addEventListener("load", loadRest, { once: true });
    first.addEventListener("error", loadRest, { once: true });
  }

  /* ---------- Scroll story ---------- */
  var story = document.querySelector(".story");
  if (story) {
    var pin = story.querySelector(".story-pin");
    var steps = story.querySelectorAll(".step");
    var buttons = story.querySelectorAll(".segments button");
    var fills = story.querySelectorAll(".seg-track i");
    var countEl = story.querySelector(".count-now");
    var pctEl = story.querySelector(".pct-now");
    var hint = story.querySelector(".scroll-hint");
    var imgs = shots.map(function (f) { return f.querySelector("img"); });
    var N = shots.length;
    var active = -1;
    var ticking = false;

    function headerH() { return document.querySelector(".site-header").offsetHeight; }
    function range() { return Math.max(1, story.offsetHeight - pin.offsetHeight); }

    function progress() {
      var scrolled = headerH() - story.getBoundingClientRect().top;
      return clamp(scrolled / range(), 0, 1);
    }

    function setActive(i) {
      if (i === active) return;
      active = i;
      steps.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle("is-active", on);
        if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
        // keep hidden steps' links out of the tab order
        s.querySelectorAll("a").forEach(function (a) { a.tabIndex = on ? 0 : -1; });
      });
      buttons.forEach(function (b, k) {
        if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      countEl.textContent = String(i + 1).padStart(2, "0");
    }

    function render() {
      ticking = false;
      var p = progress();
      // Stage position 0..N-1. Each stage owns 1/N of the scroll; the
      // crossfade sits in the middle 40% around each boundary.
      var x = clamp(p * N - 0.5, 0, N - 1);
      var still = reduce.matches;

      for (var k = 0; k < N; k++) {
        var o = 1;
        if (k > 0) {
          var t = clamp((x - (k - 1) - 0.3) / 0.4, 0, 1);
          o = still ? (t >= 0.5 ? 1 : 0) : ease(t);
        }
        shots[k].style.opacity = o;
        if (!still) {
          // slow 1.06 → 1.0 zoom across the photo's time on screen
          var z = 1.06 - 0.06 * clamp((x - (k - 0.7)) / 1.4, 0, 1);
          imgs[k].style.setProperty("--z", z.toFixed(4));
        }
      }

      for (var j = 0; j < fills.length; j++) {
        fills[j].style.setProperty("--f", clamp(p * N - j, 0, 1).toFixed(3));
      }
      pctEl.textContent = Math.round(p * 100);
      setActive(Math.round(x));
      if (hint) hint.classList.toggle("is-hidden", p > 0.005);
    }

    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(render); }
    }

    function goTo(i) {
      var p = i === 0 ? 0 : i === N - 1 ? 1 : (i + 0.5) / N;
      var top = story.getBoundingClientRect().top + window.scrollY - headerH() + p * range();
      window.scrollTo({ top: Math.round(top) + 1, behavior: reduce.matches ? "auto" : "smooth" });
    }

    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { goTo(i); });
      b.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (n === null || n < 0 || n >= N) return;
        e.preventDefault();
        buttons[n].focus();
        goTo(n);
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (reduce.addEventListener) reduce.addEventListener("change", function () {
      imgs.forEach(function (im) { im.style.removeProperty("--z"); });
      onScroll();
    });
    render();
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("modal-open", open);
    };
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- Instagram (official post embeds) ----------
     To add a post: put its link at the top of this list. */
  var IG_PROFILE = "https://www.instagram.com/customidea_llc/";
  var IG_POSTS = [
    "https://www.instagram.com/reel/CyHrRRhr7aJ/",
    "https://www.instagram.com/reel/CpVexN0DfEZ/",
    "https://www.instagram.com/p/Co2d-lUOelK/",
    "https://www.instagram.com/p/Co2d6kYOHO-/",
    "https://www.instagram.com/p/CoVKmkruO-7/",
    "https://www.instagram.com/p/Cnw6U_irUnn/",
    "https://www.instagram.com/p/CnvSeQLLi8L/",
    "https://www.instagram.com/p/CnvRjCGr9_6/"
  ];
  var IG_ICON = '<svg class="ig-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" class="dot"/></svg>';

  function fillFeed(el) {
    el.innerHTML = IG_POSTS.map(function (u) {
      return '<blockquote class="instagram-media" data-instgrm-permalink="' + u + '" data-instgrm-version="14">' +
        '<a href="' + u + '" target="_blank" rel="noopener">View this post on Instagram</a></blockquote>';
    }).join("");
  }

  var igScript = null;
  function processEmbeds() {
    if (window.instgrm) { window.instgrm.Embeds.process(); return; }
    if (igScript) return;
    igScript = document.createElement("script");
    igScript.async = true;
    igScript.src = "https://www.instagram.com/embed.js";
    igScript.onload = function () { if (window.instgrm) window.instgrm.Embeds.process(); };
    document.body.appendChild(igScript);
  }

  var lastFocus = null;
  function openModal(d) {
    if (!d || d.open) return;
    lastFocus = document.activeElement;
    d.showModal();
    document.body.classList.add("modal-open");
  }
  function closeModal(d) { if (d && d.open) d.close(); }
  function wireModal(d) {
    d.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    d.addEventListener("click", function (e) { if (e.target === d) closeModal(d); });
  }

  var igModal = null;
  function getIgModal() {
    if (igModal) return igModal;
    igModal = document.createElement("dialog");
    igModal.className = "ig-modal";
    igModal.setAttribute("aria-labelledby", "ig-title");
    igModal.innerHTML =
      '<div class="ig-head">' +
        '<img src="assets/img/logo.webp" alt="" width="27" height="40" class="ig-avatar">' +
        '<div class="ig-who"><h2 id="ig-title">@customidea_llc</h2><p>Custom Idea LLC · Kitchens, built-ins, millwork</p></div>' +
        '<a class="btn btn-ink" href="' + IG_PROFILE + '" target="_blank" rel="noopener">' + IG_ICON + 'Follow</a>' +
        '<button class="ig-close" type="button" aria-label="Close Instagram">×</button>' +
      '</div><div class="ig-feed"></div>';
    document.body.appendChild(igModal);
    fillFeed(igModal.querySelector(".ig-feed"));
    igModal.querySelector(".ig-close").addEventListener("click", function () { closeModal(igModal); });
    wireModal(igModal);
    return igModal;
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-ig-open]")) return;
    var inline = document.querySelector("[data-ig-feed]");
    if (inline && !e.target.closest(".footer, .ig-fab, .ig-chip")) {
      inline.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" });
      return;
    }
    openModal(getIgModal());
    processEmbeds();
  });

  // Inline feed on the work page: fill now, load Instagram's script when it scrolls near.
  var inlineFeed = document.querySelector("[data-ig-feed]");
  if (inlineFeed) {
    fillFeed(inlineFeed);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { processEmbeds(); io.disconnect(); }
      }, { rootMargin: "600px" });
      io.observe(inlineFeed);
    } else processEmbeds();
  }

  /* ---------- Floating Instagram button ---------- */
  var fab = document.querySelector(".ig-fab");
  if (fab) {
    var storyEl = document.querySelector(".story");
    var fabTick = false;
    var updateFab = function () {
      fabTick = false;
      var show = storyEl
        ? storyEl.getBoundingClientRect().bottom < window.innerHeight * 0.5
        : window.scrollY > 500;
      fab.classList.toggle("is-shown", show);
    };
    window.addEventListener("scroll", function () {
      if (!fabTick) { fabTick = true; window.requestAnimationFrame(updateFab); }
    }, { passive: true });
    updateFab();
  }

  /* ---------- Project photo lightbox ---------- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    wireModal(lb);
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector(".lb-cap");
    document.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        var img = b.querySelector("img");
        lbImg.src = b.dataset.zoom;
        lbImg.alt = img ? img.alt : "";
        lbCap.textContent = img ? img.alt : "";
        openModal(lb);
      });
    });
    lb.querySelector("[data-lb-close]").addEventListener("click", function () { closeModal(lb); });
  }

  /* ---------- Quote form ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var svc = (params.get("service") || "").toLowerCase();
    form.querySelectorAll('input[name="scope"]').forEach(function (c) {
      if (svc && c.value.toLowerCase().indexOf(svc.replace(/s$/, "")) === 0) c.checked = true;
    });
    if (params.get("role") === "contractor") form.role.value = "General contractor";

    var note = form.querySelector(".form-note");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["name", "email"].forEach(function (n) {
        var el = form[n];
        var bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && ok) { el.focus(); ok = false; }
      });
      if (!ok) { note.textContent = "Please add your name and a valid email."; return; }
      var scope = Array.prototype.map.call(form.querySelectorAll('input[name="scope"]:checked'), function (c) { return c.value; }).join(", ") || "Not specified";
      var f = form;
      var body = [
        "Name: " + f.name.value,
        "Company: " + f.company.value,
        "Role: " + f.role.value,
        "Email: " + f.email.value,
        "Phone: " + f.phone.value,
        "",
        "Scope: " + scope,
        "Project town: " + f.town.value,
        "Timeline: " + f.timeline.value,
        "Drawings: " + f.drawings.value,
        "",
        f.message.value
      ].join("\n");
      var subject = "Quote request: " + scope + " — " + f.name.value + (f.company.value ? " (" + f.company.value + ")" : "");
      window.location.href = "mailto:antonvorfi.84@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.textContent = "Your email app should open with the details. Attach drawings or photos there, or call (646) 612-6889.";
    });
  }

  document.querySelectorAll(".year").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
