/* ==========================================================
   MAD MADRID ARTES DIGITALES — to-do checklist
   Edit the list below to change the to-do's for all 5 shows.
   Ticks are saved in each visitor's own browser.
   ========================================================== */

var TASKS = [
  { group: "Content",    items: ["Texts translated", "Artefacts descriptions translated"] },
  { group: "Designs",    items: ["Panel designs", "Approval panel designs MAD", "Educational materials",
                                 "Sellable brochure", "Signage designs", "Display lid designs"] },
  { group: "Recordings", items: ["Voice-over recorded"] },
  { group: "Artefacts",  items: ["Insurance artefacts", "Press document"] },
  { group: "Printer",    items: ["Panels printed", "Card descriptions printed", "Sellable brochure printed", "Display lid stickers printed"] }
];

(function () {
  var ALL = [];
  TASKS.forEach(function (g) { ALL = ALL.concat(g.items); });

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  /* each hidden city version keeps its own ticks */
  var city = document.body.dataset.city;
  var PREFIX = "mad-todo-" + (city ? city + "-" : "");

  function load(show) {
    try { return JSON.parse(localStorage.getItem(PREFIX + show)) || []; }
    catch (e) { return []; }
  }
  function save(show, done) {
    try { localStorage.setItem(PREFIX + show, JSON.stringify(done)); } catch (e) {}
  }
  function progress(show) {
    var done = load(show);
    var n = ALL.filter(function (t) { return done.indexOf(slug(t)) > -1; }).length;
    return { done: n, total: ALL.length, pct: Math.round((n / ALL.length) * 100) };
  }

  /* ----- Homepage: show % on each card ----- */
  function updateCards() {
    document.querySelectorAll(".show-card[data-show]").forEach(function (card) {
      var p = progress(card.dataset.show);
      card.querySelector(".pct").textContent = p.pct + "%";
      var c = card.querySelector(".fcount");
      if (c) c.textContent = p.done + " / " + p.total;
      card.querySelector(".bar span").style.width = p.pct + "%";
    });
  }
  updateCards();
  window.addEventListener("pageshow", updateCards);

  /* ----- Show page: build the checklist ----- */
  var list = document.getElementById("checklist");
  if (!list) return;

  var show = document.body.dataset.show;
  var done = load(show);
  var groupCounters = [];

  TASKS.forEach(function (g) {
    var wrap = document.createElement("div");
    wrap.className = "group";

    var h = document.createElement("h3");
    var title = document.createElement("span");
    title.textContent = g.group;
    var counter = document.createElement("span");
    h.append(title, counter);
    groupCounters.push({ el: counter, items: g.items });

    var ul = document.createElement("ul");
    g.items.forEach(function (text) {
      var id = slug(text);
      var li = document.createElement("li");
      var label = document.createElement("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = done.indexOf(id) > -1;
      li.classList.toggle("done", cb.checked);

      cb.addEventListener("change", function () {
        done = done.filter(function (d) { return d !== id; });
        if (cb.checked) done.push(id);
        li.classList.toggle("done", cb.checked);
        save(show, done);
        refresh();
      });

      var span = document.createElement("span");
      span.textContent = text;
      label.append(cb, span);
      li.appendChild(label);
      ul.appendChild(li);
    });

    wrap.append(h, ul);
    list.appendChild(wrap);
  });

  function refresh() {
    var p = progress(show);
    document.querySelector(".pct-big").textContent = p.pct + "%";
    document.querySelector(".todo > .bar span").style.width = p.pct + "%";
    document.querySelector(".count").textContent = p.done + " of " + p.total + " done";
    groupCounters.forEach(function (g) {
      var n = g.items.filter(function (t) { return done.indexOf(slug(t)) > -1; }).length;
      g.el.textContent = n + "/" + g.items.length;
    });
  }
  refresh();

  var reset = document.querySelector(".reset");
  if (reset) {
    reset.addEventListener("click", function () {
      if (!confirm("Clear all ticks for this show?")) return;
      done = [];
      save(show, done);
      list.querySelectorAll("input[type=checkbox]").forEach(function (cb) { cb.checked = false; });
      list.querySelectorAll("li").forEach(function (li) { li.classList.remove("done"); });
      refresh();
    });
  }
})();
