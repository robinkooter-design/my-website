/* ==========================================================
   MAD MADRID ARTES DIGITALES — hidden city versions
   A city folder (e.g. barcelona/) only holds tiny loader pages
   and its own links.js. This script fetches the matching NORMAL
   page, shows it, and adds the city's own items from links.js.
   So every change on the main site appears in every city at once.
   The main site itself never loads this file.
   ========================================================== */

(function () {
  var CITY = window.MAD_CITY || { name: "", shows: {} };
  var parts = location.pathname.split("/");
  var SLUG = (parts[parts.length - 2] || "").toLowerCase();

  var SHORT = {
    odyssey: "Odyssey", cleopatra: "Cleopatra", titanic: "Titanic",
    pompeii: "Pompeii", tutankhamun: "Tutankhamun"
  };

  var page = parts[parts.length - 1] || "index.html";
  if (!/^[a-z0-9-]+\.html$/i.test(page)) page = "index.html";

  function up(path) { return "../" + path; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // only real web links, or links locked with a code ("lock:..."), are used
  function link(v) {
    v = String(v || "").trim();
    return /^https:\/\/\S+$/i.test(v) || isLocked(v) ? v : "";
  }

  /* ---------- code lock ----------
     A locked link is stored scrambled (AES-GCM, key made from the code
     with PBKDF2). Only someone who types the right code can open it.
     The code itself is stored nowhere. Made with _cities-setup/lock-link.html */
  var ITERATIONS = 600000;
  var CODE_KEY = "mad-code-" + SLUG;

  function isLocked(v) { return /^lock:[A-Za-z0-9_-]{40,}$/.test(v); }

  function fromB64(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function unlock(value, code) {
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error("nocrypto"));
    var data = fromB64(value.slice(5));
    var salt = data.slice(0, 16), iv = data.slice(16, 28), body = data.slice(28);
    var clean = String(code).normalize("NFC").trim().toLowerCase();
    return crypto.subtle.importKey("raw", new TextEncoder().encode(clean), "PBKDF2", false, ["deriveKey"])
      .then(function (base) {
        return crypto.subtle.deriveKey(
          { name: "PBKDF2", salt: salt, iterations: ITERATIONS, hash: "SHA-256" },
          base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      })
      .then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, body); })
      .then(function (buf) {
        var url = new TextDecoder().decode(buf);
        if (!/^https:\/\/\S+$/i.test(url)) throw new Error("bad");
        return url;
      });
  }

  function savedCode() { try { return sessionStorage.getItem(CODE_KEY) || ""; } catch (e) { return ""; } }
  function saveCode(c) { try { sessionStorage.setItem(CODE_KEY, c); } catch (e) {} }

  // after the right code, the folder becomes a normal link
  function opened(a, url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.dataset.url = url;
    a.classList.remove("is-locked");
  }

  var dialog;
  function askCode(a) {
    if (!dialog) {
      document.body.insertAdjacentHTML("beforeend",
        '<dialog class="code-lock" aria-labelledby="cl-title">' +
          '<form class="cl-form">' +
            '<button type="button" class="cl-close" aria-label="Close">&times;</button>' +
            '<p class="cl-kicker">' + esc(CITY.name) + ' &middot; Protected folder</p>' +
            '<h2 id="cl-title">Enter the code</h2>' +
            '<p class="cl-help">This folder is locked. Type the code you received.</p>' +
            '<input class="cl-input" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Code">' +
            '<p class="cl-error" role="alert"></p>' +
            '<button type="submit" class="cl-open">Open folder &#8599;</button>' +
            '<a class="cl-go" target="_blank" rel="noopener noreferrer" hidden>Unlocked &middot; Open the folder &#8599;</a>' +
          '</form>' +
        '</dialog>');
      dialog = document.querySelector(".code-lock");
      dialog.querySelector(".cl-close").addEventListener("click", function () { dialog.close(); });
      dialog.querySelector(".cl-go").addEventListener("click", function () { dialog.close(); });
      dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
      dialog.querySelector(".cl-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var input = dialog.querySelector(".cl-input");
        var btn = dialog.querySelector(".cl-open");
        var err = dialog.querySelector(".cl-error");
        var target = dialog._folder;
        if (!input.value.trim()) { err.textContent = "Please type the code."; return; }
        btn.disabled = true;
        btn.textContent = "Checking…";
        err.textContent = "";
        unlock(target.dataset.locked, input.value).then(function (url) {
          saveCode(input.value);
          opened(target, url);
          unlockAll(input.value);
          var w = window.open(url, "_blank");
          if (w) { try { w.opener = null; } catch (x) {} dialog.close(); return; }
          // the browser blocked the new tab: offer a button instead
          var go = dialog.querySelector(".cl-go");
          go.href = url;
          go.hidden = false;
          dialog.querySelector(".cl-help").textContent = "Code accepted. Click below to open the folder.";
          btn.hidden = true;
          input.hidden = true;
        }).catch(function (x) {
          err.textContent = x && x.message === "nocrypto"
            ? "This browser cannot open locked folders. Please try another browser."
            : "Wrong code. Please try again.";
          input.select();
        }).then(function () {
          btn.disabled = false;
          btn.innerHTML = "Open folder &#8599;";
        });
      });
    }
    dialog._folder = a;
    var input = dialog.querySelector(".cl-input");
    input.value = "";
    input.hidden = false;
    dialog.querySelector(".cl-error").textContent = "";
    dialog.querySelector(".cl-help").textContent = "This folder is locked. Type the code you received.";
    dialog.querySelector(".cl-open").hidden = false;
    dialog.querySelector(".cl-go").hidden = true;
    dialog.showModal();
    input.focus();
  }

  // a code typed earlier in this visit also opens the other locked folders
  function unlockAll(code) {
    document.querySelectorAll("a.is-locked").forEach(function (a) {
      unlock(a.dataset.locked, code).then(function (url) { opened(a, url); }).catch(function () {});
    });
  }

  // give a folder its link: a normal one, or a locked one that asks for the code
  function wire(a, value) {
    if (!isLocked(value)) {
      a.href = value;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      return;
    }
    a.href = "#";
    a.removeAttribute("target");
    a.dataset.locked = value;
    a.classList.add("is-locked");
    a.addEventListener("click", function (e) {
      if (a.dataset.url) return;
      e.preventDefault();
      askCode(a);
    });
  }

  function photoHTML(show) {
    // the city's own photo (barcelona/photos/odyssey.jpg); if it isn't there
    // yet, the show's own photo is used as a placeholder
    return '<div class="photo">' +
        '<span>Photo: ' + esc(SLUG) + '/photos/' + esc(show) + '.jpg</span>' +
        '<img src="photos/' + esc(show) + '.jpg" alt="" ' +
          'onerror="if (this.dataset.f) { this.remove(); } else { this.dataset.f = 1; this.src = \'../images/' + esc(show) + '.jpg\'; }">' +
      '</div>';
  }

  // the show's own folder becomes the clickable "Barcelona Materials" folder
  function materialsFolder(show, href) {
    var old = document.querySelector(".show-file");
    if (!old) return;
    var short = SHORT[show] || show;
    var a = document.createElement("a");
    a.className = "file-folder show-file city-materials";
    a.setAttribute("aria-label", short + " " + CITY.name + " Materials (opens in a new tab)");
    a.innerHTML =
      '<div class="cf-back"></div>' +
      '<div class="cf-sheet cf-sheet-1"></div>' +
      '<div class="cf-sheet cf-sheet-2"></div>' +
      '<div class="cf-front">' +
        '<div class="cf-text">' +
          '<h1 class="cf-title">' + esc(CITY.name) + ' Materials</h1>' +
          '<p class="cf-sub">' + esc(short) + ' &middot; Click to open</p>' +
        '</div>' +
        '<div class="cf-polaroid">' +
          '<i class="clip"></i>' +
          photoHTML(show) +
          '<p class="cf-caption">' + esc(short) + ' ' + esc(CITY.name) + ' Materials</p>' +
        '</div>' +
        '<span class="cf-click">Click here &#8599;</span>' +
      '</div>';
    old.replaceWith(a);
    wire(a, href);
  }

  // an extra, smaller folder for an upload link
  function uploadFolder(show, href) {
    var extras = document.querySelector(".extras");
    if (!extras) return;
    var short = SHORT[show] || show;
    extras.insertAdjacentHTML("afterbegin",
      '<a class="file-folder city-upload">' +
        '<div class="cf-back"></div>' +
        '<div class="cf-sheet cf-sheet-1"></div>' +
        '<div class="cf-sheet cf-sheet-2"></div>' +
        '<div class="cf-front">' +
          '<div class="cf-polaroid"><i class="clip"></i>' + photoHTML(show) +
            '<p class="cf-caption">' + esc(short) + ' ' + esc(CITY.name) + ' Uploads</p></div>' +
          '<div class="cf-text">' +
            '<h3 class="cf-title">' + esc(CITY.name) + ' Uploads</h3>' +
            '<p class="cf-sub">' + esc(short) + ' &middot; Click to upload</p>' +
          '</div>' +
        '</div>' +
      '</a>');
    wire(extras.querySelector(".city-upload"), href);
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

    // head: title, fonts and stylesheet from the normal page, plus the city styles
    document.title = doc.title;
    var styleLoaded = [];
    function addLink(attrs) {
      var l = document.createElement("link");
      Object.keys(attrs).forEach(function (k) { l.setAttribute(k, attrs[k]); });
      if (attrs.rel === "stylesheet") {
        styleLoaded.push(new Promise(function (ok) { l.onload = l.onerror = ok; setTimeout(ok, 3000); }));
      }
      document.head.appendChild(l);
    }
    doc.head.querySelectorAll("link").forEach(function (l) {
      var attrs = {};
      for (var i = 0; i < l.attributes.length; i++) attrs[l.attributes[i].name] = l.attributes[i].value;
      addLink(attrs);
    });
    addLink({ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap" });
    addLink({ rel: "stylesheet", href: up("css/city.css") });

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
      document.body.setAttribute("data-city", SLUG);
      document.body.innerHTML = doc.body.innerHTML;

      // the city's own items for this show page
      var show = document.body.getAttribute("data-show");
      var cfg = (show && CITY.shows && CITY.shows[show]) || {};
      if (link(cfg.materials)) materialsFolder(show, link(cfg.materials));
      if (link(cfg.upload)) uploadFolder(show, link(cfg.upload));
      if (savedCode()) unlockAll(savedCode());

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
