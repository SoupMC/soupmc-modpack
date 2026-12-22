(function () {
  "use strict";

  var LANGS = ["pt", "es", "en"];
  var HTML_LANG = { pt: "pt-BR", es: "es", en: "en" };
  var GUIDE = {
    pt: "https://github.com/SoupMC/soupmc-modpack/blob/main/discord/install.pt-BR.md",
    es: "https://github.com/SoupMC/soupmc-modpack/blob/main/discord/install.es.md",
    en: "https://github.com/SoupMC/soupmc-modpack/blob/main/discord/install.en.md"
  };
  var dict = window.SOUP_I18N || {};

  // The Portuguese text lives in the HTML, so the page reads fine without JS.
  var pt = {};
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  each("[data-i18n]", function (el) { pt[el.getAttribute("data-i18n")] = el.textContent; });
  each("[data-i18n-html]", function (el) { pt[el.getAttribute("data-i18n-html")] = el.innerHTML; });
  each("[data-i18n-attr]", function (el) {
    var p = el.getAttribute("data-i18n-attr").split(":");
    pt[p[1]] = el.getAttribute(p[0]);
  });
  pt.title = document.title;
  dict.pt = Object.assign({}, pt, dict.pt || {});

  var current = "pt";
  var osLabel = "";

  function t(key) {
    var d = dict[current] || {};
    return d[key] != null ? d[key] : dict.pt[key];
  }

  function applyLang(lang) {
    current = LANGS.indexOf(lang) >= 0 ? lang : "pt";
    document.documentElement.lang = HTML_LANG[current];
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-html]", function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    each("[data-i18n-attr]", function (el) {
      var p = el.getAttribute("data-i18n-attr").split(":");
      el.setAttribute(p[0], t(p[1]));
    });
    document.title = t("title");
    each(".lang button", function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === current));
    });
    var g = document.getElementById("guide-link");
    if (g) g.href = GUIDE[current];
    if (osLabel) document.getElementById("detected-os").textContent = osName(osLabel);
  }

  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem("soupmc-lang");
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage blocked */ }
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "pt";
  }

  each(".lang button", function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      applyLang(l);
      try { localStorage.setItem("soupmc-lang", l); } catch (e) { /* storage blocked */ }
    });
  });

  // Platform detection
  function detectOS() {
    var q = new URLSearchParams(location.search).get("os");
    if (q) return q;
    var ua = navigator.userAgent || "";
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    if (/mac/i.test(plat + ua) && navigator.maxTouchPoints > 1) return "ios"; // iPadOS asks for the desktop site
    if (/win/i.test(plat + ua)) return "windows";
    if (/mac/i.test(plat + ua)) return "macos";
    if (/linux|x11|cros/i.test(plat + ua)) return "linux";
    return "";
  }
  function osName(os) {
    return { windows: "Windows", macos: "macOS", linux: "Linux", android: "Android", ios: t("os.ios") }[os] || "";
  }
  var MODS_PATH = {
    windows: "%appdata%\\.minecraft\\mods",
    macos: "~/Library/Application Support/minecraft/mods",
    linux: "~/.minecraft/mods"
  };

  // Tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") n = tabs[0];
      else if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  // Custom scheme with a fallback: if the page never loses focus, the launcher did not open.
  var FALLBACK_MS = 1500;
  function schemeFallback(btn, box) {
    if (!btn || !box) return;
    btn.addEventListener("click", function () {
      var opened = false;
      function mark() { opened = true; }
      window.addEventListener("blur", mark, { once: true });
      document.addEventListener("visibilitychange", mark, { once: true });
      window.addEventListener("pagehide", mark, { once: true });
      setTimeout(function () {
        window.removeEventListener("blur", mark);
        document.removeEventListener("visibilitychange", mark);
        window.removeEventListener("pagehide", mark);
        if (!opened) {
          box.hidden = false;
          var first = box.querySelector("a");
          if (first) first.focus({ preventScroll: true });
          box.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }, FALLBACK_MS);
    });
  }
  schemeFallback(document.getElementById("btn-prism"), document.getElementById("prism-fallback"));

  // Copy the server address
  var copyBtn = document.getElementById("copy-ip");
  var status = document.getElementById("copy-status");
  function copied() {
    copyBtn.textContent = t("server.copied");
    status.textContent = t("server.copied");
    setTimeout(function () { copyBtn.textContent = t("server.copy"); status.textContent = ""; }, 1800);
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  copyBtn.addEventListener("click", function () {
    var ip = "soupmc.com";
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(ip).then(copied, function () { legacyCopy(ip); copied(); });
    } else { legacyCopy(ip); copied(); }
  });

  // Boot
  osLabel = detectOS();
  applyLang(pickLang());
  if (osLabel) {
    document.getElementById("detected-os").textContent = osName(osLabel);
    document.getElementById("detected").hidden = false;
  }
  if (MODS_PATH[osLabel]) document.getElementById("mods-path").textContent = MODS_PATH[osLabel];
  if (osLabel === "android") select(document.getElementById("tab-android"), false);
  else if (osLabel === "ios") select(document.getElementById("tab-ios"), false);
})();
