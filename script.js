(function () {
  "use strict";

  // --- skeleton handoff ---
  const overlay = document.getElementById("skeletonOverlay");
  window.addEventListener("load", () => {
    setTimeout(() => overlay.classList.add("is-done"), 900);
  });

  // --- scroll reveal ---
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));

  // --- nav pill glide ---
  const navLinks = document.querySelector(".nav-links");
  const pill = document.getElementById("navPill");
  const navAnchors = navLinks.querySelectorAll("a[data-nav]");
  function movePillTo(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const parent = navLinks.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(navLinks).paddingLeft) || 0;
    pill.style.width = rect.width + "px";
    pill.style.transform = `translateX(${rect.left - parent.left - pad}px)`;
  }
  function setActiveByHash() {
    let active = navAnchors[0];
    const hash = location.hash || "#top";
    navAnchors.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === hash);
      if (a.getAttribute("href") === hash) active = a;
    });
    movePillTo(active);
  }
  navAnchors.forEach((a) => {
    a.addEventListener("mouseenter", () => movePillTo(a));
    a.addEventListener("click", () => {
      setTimeout(setActiveByHash, 50);
    });
  });
  navLinks.addEventListener("mouseleave", setActiveByHash);
  window.addEventListener("hashchange", setActiveByHash);
  // initial pill
  setTimeout(setActiveByHash, 100);

  // --- search expand ---
  const search = document.getElementById("search");
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");
  searchBtn.addEventListener("click", () => {
    search.classList.toggle("is-open");
    const open = search.classList.contains("is-open");
    searchBtn.setAttribute("aria-expanded", open);
    if (open) searchInput.focus();
  });
  document.addEventListener("click", (e) => {
    if (!search.contains(e.target)) {
      search.classList.remove("is-open");
      searchBtn.setAttribute("aria-expanded", "false");
    }
  });

  // --- magnetic buttons ---
  const magnetics = document.querySelectorAll(".magnetic");
  magnetics.forEach((el) => {
    let raf = null;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });
    });
    el.addEventListener("mouseleave", () => {
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = "";
    });
  });

  // --- velocity tilt ---
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    let lastX = 0, lastY = 0, lastT = performance.now();
    let vx = 0, vy = 0;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      vx = (e.clientX - lastX) / dt;
      vy = (e.clientY - lastY) / dt;
      lastX = e.clientX; lastY = e.clientY; lastT = now;
      const rx = ((e.clientY - cy) / (rect.height / 2)) * -6;
      const ry = ((e.clientX - cx) / (rect.width / 2)) * 6;
      // add velocity kick
      const kx = Math.max(-8, Math.min(8, vx * 40));
      const ky = Math.max(-8, Math.min(8, vy * 40));
      el.style.transform = `perspective(900px) rotateX(${rx + ky}deg) rotateY(${ry + kx}deg) translateZ(0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .4s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      setTimeout(() => { el.style.transition = ""; }, 400);
    });
  });

  // --- pricing toggle squash ---
  const toggle = document.getElementById("pricingToggle");
  toggle.addEventListener("click", () => {
    const pressed = toggle.getAttribute("aria-pressed") === "true";
    toggle.setAttribute("aria-pressed", String(!pressed));
    document.querySelectorAll(".price").forEach((p) => {
      const one = p.getAttribute("data-price-one");
      const ret = p.getAttribute("data-price-ret");
      const amount = p.querySelector(".amount");
      const note = p.parentElement.querySelector(".price-note");
      const noteOne = p.getAttribute("data-note-one");
      const noteRet = p.getAttribute("data-note-ret");
      if (!pressed) {
        amount.textContent = ret;
        if (note && noteRet) note.textContent = noteRet;
      } else {
        amount.textContent = one;
        if (note && noteOne) note.textContent = noteOne;
      }
    });
  });

  // --- contact form ---
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.textContent = "Sending…";
    btn.disabled = true;
    setTimeout(() => {
      status.textContent = "Thanks — we will reply within one business day.";
      form.reset();
      btn.textContent = "Send brief";
      btn.disabled = false;
    }, 900);
  });

  // --- hero mark stage parallax-ish subtle ---
  const stage = document.getElementById("markStage");
  if (stage) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      stage.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
})();
