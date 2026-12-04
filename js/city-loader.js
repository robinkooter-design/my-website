/* ==========================================================
   MAD MADRID ARTES DIGITALES — hidden city versions
   A city folder only holds tiny loader pages and its own city.js.
   This script fetches the matching NORMAL page, shows it, and
   adds the city's own items (e.g. "Barcelona Materials").
   So every change on the main site appears in every city at once.
   ========================================================== */

(function () {
  var CITY = window.MAD_CITY || { name: "", slug: "", materials: [] };

  var page = location.pathname.split("/").pop() || "index.html";
  if (!/^[a-z0-9-]+\.html$/i.test(page)) page = "index.html";

  function up(path) { return "../" + path; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function materialsHTML(m) {
    return '' +
      '<a class="file-folder" href="' + esc(m.link) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="cf-back"></div>' +
        '<div class="cf-sheet cf-sheet-1"></div>' +
        '<div class="cf-sheet cf-sheet-2"></div>' +
        '<div class="cf-front">' +
          '<div class="cf-polaroid">' +
            '<i class="clip"></i>' +
            '<div class="photo">' +
              '<span>Photo: ' + esc(m.photo) + '</span>' +
              '<img src="' + esc(up(m.photo)) + '" alt="" onerror="this.remove()">' +
            '</div>' +
            '<p class="cf-caption">' + esc(m.caption) + '</p>' +
          '</div>' +
          '<div class="cf-text">' +
            '<h3 class="cf-title">' + esc(m.title) + '</h3>' +
            '<p class="cf-sub">' + esc(m.subtitle) + '</p>' +
          '</div>' +
        '</div>' +
      '</a>';
  }

  function fail() {
    document.body.innerHTML =
      '<p style="font-family:sans-serif;padding:40px">This page could not be loaded. Please try again later.</p>';
  }

  function build(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");

    // css / js / images live one folder up
    doc.querySelectorAll("[src], [href]").forEach(function (el) {
      ["src", "href"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v && /^(css|js|images)\//.test(v)) el.setAttribute(attr, up(v));
      });
    });

    // head: title, fonts and stylesheet from the normal page
    document.title = doc.title;
    var styleLoaded = [];
    doc.head.querySelectorAll("link").forEach(function (l) {
      var link = document.createElement("link");
      for (var i = 0; i < l.attributes.length; i++) link.setAttribute(l.attributes[i].name, l.attributes[i].value);
      if (link.rel === "stylesheet") {
        styleLoaded.push(new Promise(function (ok) { link.onload = link.onerror = ok; setTimeout(ok, 3000); }));
      }
      document.head.appendChild(link);
    });

    // body: same classes and settings, scripts are loaded afterwards
    var scripts = [];
    doc.body.querySelectorAll("script").forEach(function (s) {
      if (s.getAttribute("src")) scripts.push(s.getAttribute("src"));
      s.remove();
    });

    Promise.all(styleLoaded).then(function () {
      for (var i = 0; i < doc.body.attributes.length; i++) {
        document.body.setAttribute(doc.body.attributes[i].name, doc.body.attributes[i].value);
      }
      document.body.setAttribute("data-city", CITY.slug);
      document.body.innerHTML = doc.body.innerHTML;

      // city-specific items, placed above the normal items
      var show = document.body.getAttribute("data-show");
      var extras = document.querySelector(".extras");
      if (show && extras) {
        var blocks = (CITY.materials || []).filter(function (m) { return m.show === show; });
        extras.insertAdjacentHTML("afterbegin", blocks.map(materialsHTML).join(""));
      }

      scripts.forEach(function (src) {
        var s = document.createElement("script");
        s.src = src;
        s.async = false;
        document.body.appendChild(s);
      });

      if (location.hash) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
      }
    });
  }

  fetch(up(page), { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(build)
    .catch(fail);
})();
