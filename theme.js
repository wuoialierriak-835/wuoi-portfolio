/* Theme toggle: switches between light and dark themes site-wide.
   - Default (no saved choice): follows the device's light/dark setting
   - Clicking the toggle saves the choice in localStorage for all pages */
(function () {
  var STORAGE_KEY = "wuoi-theme";
  var darkLink = document.querySelector('link[href="style-dark.css"]');
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark(mode) {
    return mode === "dark" || (mode !== "light" && systemDark.matches);
  }

  function apply(mode) {
    if (darkLink) {
      darkLink.media =
        mode === "dark" ? "all" :
        mode === "light" ? "not all" :
        "(prefers-color-scheme: dark)";
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var dark = isDark(mode);
      btn.innerHTML = dark
        ? '<i class="bi bi-sun" aria-hidden="true"></i>'
        : '<i class="bi bi-moon-stars" aria-hidden="true"></i>';
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  function saved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  /* Runs synchronously in <head> so the right theme paints immediately */
  apply(saved());

  document.addEventListener("DOMContentLoaded", function () {
    apply(saved());
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = isDark(saved()) ? "light" : "dark";
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
        apply(next);
      });
    }
  });

  /* Follow live system changes while in auto mode */
  systemDark.addEventListener("change", function () {
    if (!saved()) apply(null);
  });
})();
