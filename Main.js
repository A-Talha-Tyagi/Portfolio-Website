/* ============================================================
   Motion. Five behaviours, all cell-biology shaped:

   1. seedField()     drifting, wobbling cells behind the hero
   2. seedMitosis()   one of them divides, roughly once a minute
   3. splitChannels() the title arrives as a fluorescence merge
   4. trackScroll()   a vesicle walks a microtubule as you scroll
   5. watchPanels()   panels stain in as they enter view

   Nothing here runs if the visitor's system asks for reduced
   motion — the page just renders in its finished state.
   ============================================================ */

(function () {
  "use strict";

  var stillPlease = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DAPI blue, magenta and cyan — the channels of a merged image
  var CHANNELS = ["#4C7DF0", "#B0398C", "#2A8C93"];

  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ---- 1. The field of view ------------------------------------- */
  function seedField() {
    var host = document.querySelector(".field__cells");
    if (!host || stillPlease) return host;

    var count = window.innerWidth < 700 ? 12 : 22;
    var frag = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
      var cell = document.createElement("span");
      var size = rand(40, 170);

      cell.className = "cell";
      cell.style.width = size + "px";
      cell.style.height = size + "px";
      cell.style.left = rand(-4, 100) + "%";
      cell.style.top = rand(-6, 100) + "%";
      cell.style.background = CHANNELS[i % CHANNELS.length];
      cell.style.opacity = rand(0.14, 0.42).toFixed(2);
      cell.style.setProperty("--dx", rand(-45, 45).toFixed(1) + "px");
      cell.style.setProperty("--dy", rand(-35, 35).toFixed(1) + "px");

      // two animations run on each cell: drift, and membrane wobble
      cell.style.animationDuration =
        rand(22, 48).toFixed(1) + "s, " + rand(9, 16).toFixed(1) + "s";
      cell.style.animationDelay =
        "-" + rand(0, 20).toFixed(1) + "s, -" + rand(0, 10).toFixed(1) + "s";
      cell.style.animationDirection = "alternate, normal";

      frag.appendChild(cell);
    }
    host.appendChild(frag);
    return host;
  }

  /* ---- 2. Cytokinesis ------------------------------------------- */
  function seedMitosis(host) {
    if (!host || stillPlease) return;

    for (var i = 0; i < 2; i++) {
      var wrap = document.createElement("span");
      var size = rand(70, 100);

      wrap.className = "mitosis";
      wrap.style.width = size + "px";
      wrap.style.height = size + "px";
      wrap.style.left = rand(15, 75) + "%";
      wrap.style.top = rand(20, 70) + "%";

      // stagger the two events so they never divide in unison
      var delay = "-" + (i * 23) + "s";
      var a = document.createElement("i");
      var b = document.createElement("i");
      a.style.animationDelay = delay;
      b.style.animationDelay = delay;

      wrap.appendChild(a);
      wrap.appendChild(b);
      host.appendChild(wrap);
    }
  }

  /* ---- 3. Channel merge ----------------------------------------- */
  function splitChannels() {
    var title = document.querySelector(".field h1");
    if (!title) return;

    var content = title.innerHTML;
    title.innerHTML = "";

    // the real title, which pulls into focus and stays
    var base = document.createElement("span");
    base.className = "chan chan--base";
    base.innerHTML = content;
    title.appendChild(base);

    if (stillPlease) return;

    // two ghost channels that slide in from either side and resolve
    ["dapi", "cyan"].forEach(function (name) {
      var ghost = document.createElement("span");
      ghost.className = "chan chan--" + name;
      ghost.innerHTML = content;
      ghost.setAttribute("aria-hidden", "true");
      title.appendChild(ghost);
    });
  }

  /* ---- 3b. Scan line depth --------------------------------------- */
  function setScanDepth() {
    var field = document.querySelector(".field");
    if (!field) return;
    field.style.setProperty("--scan-depth", field.offsetHeight + "px");
  }

  /* ---- 4. Kinesin scroll indicator ------------------------------- */
  function trackScroll() {
    var track = document.querySelector(".microtubule");
    if (!track) return;

    var ticking = false;

    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      track.style.setProperty("--progress", Math.min(100, Math.max(0, pct)) + "%");
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---- 5. Panels stain in ---------------------------------------- */
  function watchPanels() {
    var targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    // give each entry its position, so they arrive in sequence
    Array.prototype.forEach.call(targets, function (panel) {
      Array.prototype.forEach.call(
        panel.querySelectorAll(".entry"),
        function (entry, i) { entry.style.setProperty("--i", i); }
      );
    });

    if (stillPlease || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(targets, function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(targets, function (el) { observer.observe(el); });
  }

  /* ---- go --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    var host = seedField();
    seedMitosis(host);
    splitChannels();
    setScanDepth();
    trackScroll();
    watchPanels();

    window.addEventListener("resize", setScanDepth, { passive: true });
  });
})();