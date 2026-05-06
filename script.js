(function () {
  "use strict";

  var THEME_KEY = "intro-theme";

  function getTheme() {
    return localStorage.getItem(THEME_KEY);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeLabel(theme);
  }

  function updateThemeLabel(theme) {
    var label = document.querySelector(".theme-toggle__text");
    if (!label) return;
    label.textContent = theme === "dark" ? "라이트" : "다크";
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute(
        "title",
        theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"
      );
    }
  }

  function initTheme() {
    var stored = getTheme();
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
      return;
    }
    /* Brittany Chiang 스타일과 맞추어 기본은 다크 */
    setTheme("dark");
  }

  function toggleTheme() {
    var cur =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    setTheme(cur === "dark" ? "light" : "dark");
  }

  function initNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector("#side-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    function open() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) close();
      else open();
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 1024) close();
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024) nav.classList.remove("is-open");
    });
  }

  function initScrollSpy() {
    var links = document.querySelectorAll('#side-nav a[href^="#"]');
    var sections = [];
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) sections.push({ id: id, el: el, link: a });
    });

    function updateActive() {
      var scrollY = window.scrollY;
      var offset = 140;
      var current = null;
      for (var i = sections.length - 1; i >= 0; i--) {
        if (sections[i].el.offsetTop - offset <= scrollY) {
          current = sections[i];
          break;
        }
      }
      sections.forEach(function (s) {
        s.link.classList.toggle("is-active", current && s.id === current.id);
      });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  function initToTop() {
    var btn = document.querySelector(".to-top");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  initTheme();
  initNavToggle();
  initScrollSpy();
  initReveal();
  initToTop();
})();
