/* ====================================================================
   MIJANA · main.js — guarded, content never hidden on error
   ==================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var WA = "966532974000";

  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------- Preloader (always resolves) ---------- */
  function hidePreloader() {
    var pl = $("#preloader");
    if (!pl) return;
    pl.classList.add("hidden");
    setTimeout(function () { pl.style.display = "none"; }, 550);
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 1200); // fallback

  /* ---------- Year ---------- */
  try { var y = $("#year"); if (y) y.textContent = new Date().getFullYear(); } catch (e) {}

  /* ---------- Header scroll ---------- */
  var header = $("#siteHeader");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = $("#burger");
  var menu = $("#mobileMenu");
  var closeBtn = $("#mobileClose");

  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add("open"); });
    if (burger) burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    if (burger) { burger.setAttribute("aria-expanded", "false"); burger.focus(); }
    document.body.style.overflow = "";
    setTimeout(function () { if (!menu.classList.contains("open")) menu.hidden = true; }, 360);
  }
  if (burger) burger.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  $all(".mm-link").forEach(function (l) { l.addEventListener("click", closeMenu); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (menu && menu.classList.contains("open")) closeMenu();
      var lb = $("#lightbox");
      if (lb && lb.classList.contains("open")) closeLightbox();
    }
  });

  /* ---------- Smooth-scroll offset for fixed header ---------- */
  $all('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = $all(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
  // safety: ensure everything shows after 2.4s no matter what
  setTimeout(function () { reveals.forEach(function (el) { el.classList.add("in"); }); }, 2400);

  /* ---------- Count-up ---------- */
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-target")) || 0;
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
    var dur = 1100, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(step);
  }
  var counts = $all(".count-up");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { cio.observe(el); });
  } else {
    counts.forEach(function (el) {
      el.textContent = (parseFloat(el.getAttribute("data-target")) || 0).toFixed(parseInt(el.getAttribute("data-decimals") || "0", 10));
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    $all(".btn-magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + mx * 0.18 + "px," + my * 0.22 + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- Hero parallax (pointer + scroll, capped) ---------- */
  var heroArt = $("#heroArt");
  var heroGlow = $(".hero-glow");
  if (heroArt && finePointer && !reduceMotion) {
    var hero = $("#hero");
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      heroArt.style.transform = "translateY(-50%) translate(" + (px * 12) + "px," + (py * 10) + "px)";
      if (heroGlow) heroGlow.style.transform = "translateX(-50%) translate(" + (px * -8) + "px," + (py * -6) + "px)";
    });
  }
  if (heroArt && !reduceMotion) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > window.innerHeight) return;
      var off = Math.min(window.scrollY * 0.06, 40);
      heroArt.style.opacity = Math.max(1 - window.scrollY / 700, 0).toString();
    }, { passive: true });
  }

  /* ---------- Hero particles (embers/herbs) ---------- */
  (function buildParticles() {
    var wrap = $("#particles");
    if (!wrap || reduceMotion) return;
    var n = window.innerWidth < 600 ? 8 : 14;
    for (var i = 0; i < n; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      var dur = 9 + Math.random() * 9;
      p.style.animationDuration = dur + "s";
      p.style.animationDelay = (-Math.random() * dur) + "s";
      var sz = 3 + Math.random() * 4;
      p.style.width = sz + "px"; p.style.height = sz + "px";
      wrap.appendChild(p);
    }
  })();

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox");
  var lbImg = $("#lightboxImg");
  var lbClose = $("#lightboxClose");
  var lastFocused = null;
  function openLightbox(src, alt) {
    if (!lb || !lbImg) return;
    lastFocused = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || "";
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("open"); });
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () { lb.hidden = true; if (lbImg) lbImg.src = ""; }, 320);
    if (lastFocused) lastFocused.focus();
  }
  $all(".gallery-item").forEach(function (g) {
    g.addEventListener("click", function () {
      openLightbox(g.getAttribute("data-src"), g.getAttribute("data-alt"));
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  /* ---------- Toast ---------- */
  var toastEl = $("#toast");
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add("show"); });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
      setTimeout(function () { toastEl.hidden = true; }, 320);
    }, 4200);
  }

  /* ---------- Reservation form ---------- */
  var form = $("#reserveForm");
  if (form) {
    var nameI = $("#rName"), phoneI = $("#rPhone");
    function setErr(input, errEl, msg) {
      if (msg) { input.setAttribute("aria-invalid", "true"); errEl.textContent = msg; }
      else { input.removeAttribute("aria-invalid"); errEl.textContent = ""; }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var name = nameI.value.trim();
      var phone = phoneI.value.trim();
      if (name.length < 2) { setErr(nameI, $("#errName"), "الرجاء كتابة الاسم"); ok = false; }
      else setErr(nameI, $("#errName"), "");
      if (!/^[0-9+\s\-()]{8,}$/.test(phone)) { setErr(phoneI, $("#errPhone"), "الرجاء إدخال رقم جوال صحيح"); ok = false; }
      else setErr(phoneI, $("#errPhone"), "");
      if (!ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      var guests = $("#rGuests").value;
      var time = $("#rTime").value.trim();
      var note = $("#rNote").value.trim();

      // localStorage demo
      try {
        var store = JSON.parse(localStorage.getItem("mijana_reservations") || "[]");
        store.push({ name: name, phone: phone, guests: guests, time: time, note: note, at: new Date().toISOString() });
        localStorage.setItem("mijana_reservations", JSON.stringify(store));
      } catch (err) {}

      // prefilled Arabic WhatsApp message
      var lines = [
        "السلام عليكم، أرغب بحجز طاولة في مطعم ميجانا.",
        "الاسم: " + name,
        "الجوال: " + phone,
        "عدد الأشخاص: " + guests
      ];
      if (time) lines.push("الوقت المفضّل: " + time);
      if (note) lines.push("ملاحظات: " + note);
      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n"));

      toast("تم تجهيز طلبك — يفتح الآن واتساب لتأكيد الحجز");
      var btn = $("#reserveSubmit");
      if (btn) { btn.querySelector("span").textContent = "جارٍ الفتح…"; }
      setTimeout(function () {
        window.open(url, "_blank");
        if (btn) btn.querySelector("span").textContent = "إرسال عبر واتساب";
        form.reset();
      }, 700);
    });
  }
})();
