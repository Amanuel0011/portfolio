(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const themeToggle = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (_) { /* ignore */ }
    }
  };

  /* ------------------------------------------------------------
     Theme
     ------------------------------------------------------------ */
  const savedTheme = storage.get("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }

  function syncThemeUI() {
    if (!themeToggle) return;
    const isDark = root.dataset.theme === "dark";
    const label = isDark ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
    if (themeColorMeta) themeColorMeta.setAttribute("content", isDark ? "#0a1118" : "#f4f1ea");
  }
  syncThemeUI();

  themeToggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    storage.set("portfolio-theme", root.dataset.theme);
    syncThemeUI();
  });

  /* ------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------ */
  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  }

  menuBtn?.addEventListener("click", () => {
    setMenu(!mobileNav.classList.contains("open"));
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880) setMenu(false);
  });

  /* ------------------------------------------------------------
     Header state + scroll progress
     ------------------------------------------------------------ */
  let ticking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    header?.classList.toggle("scrolled", scrollY > 12);
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateScrollUI();

  /* ------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -42px 0px" });

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  /* ------------------------------------------------------------
     Active navigation link
     ------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-32% 0px -58% 0px", threshold: 0 });

    navSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------
     Project filters
     ------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll("#projectsGrid .project-card"));
  const projectCount = document.getElementById("projectCount");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          visibleCount += 1;
          card.classList.add("is-revealed");
        }
      });

      if (projectCount) {
        projectCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
      }
    });
  });

  /* ------------------------------------------------------------
     Copy email
     ------------------------------------------------------------ */
  const copyBtn = document.getElementById("copyEmail");

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    const originalLabel = copyBtn.textContent;
    try {
      await copyText(email);
      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("copied");
    } catch (_) {
      copyBtn.textContent = "Press Ctrl+C";
    }
    window.setTimeout(() => {
      copyBtn.textContent = originalLabel;
      copyBtn.classList.remove("copied");
    }, 1800);
  });

  /* ------------------------------------------------------------
     Footer year
     ------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
