(function () {
  "use strict";

  // 1. Dark / Light Theme Toggle
  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    var setTheme = function (theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    };

    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 2. Mobile Primary Navigation Drawer
  var navToggle = document.getElementById("nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });
  }

  // 3. Mobile Sidebar Social Links Toggle
  var sidebarToggle = document.getElementById("sidebar-links-toggle");
  var sidebarList = document.getElementById("sidebar-social-list");
  if (sidebarToggle && sidebarList) {
    sidebarToggle.addEventListener("click", function () {
      var expanded = sidebarToggle.getAttribute("aria-expanded") === "true";
      sidebarToggle.setAttribute("aria-expanded", String(!expanded));
      sidebarList.classList.toggle("is-open", !expanded);
    });
  }

  // 4. Expandable Publication Abstract / BibTeX Drawers
  var toggleButtons = document.querySelectorAll("[data-toggle-target]");
  toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-toggle-target");
      var target = document.getElementById(targetId);
      if (!target) return;

      var isHidden = target.hasAttribute("hidden");
      if (isHidden) {
        target.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        target.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // 5. Copy BibTeX to Clipboard
  var copyButtons = document.querySelectorAll("[data-copy-target]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var codeEl = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!codeEl || !navigator.clipboard) return;

      navigator.clipboard.writeText(codeEl.textContent.trim()).then(function () {
        var original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      });
    });
  });
})();
