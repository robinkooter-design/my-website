/* ==========================================================
   MAD MADRID ARTES DIGITALES — film strips (Pictures)
   Each strip shows 3 pictures; the arrows roll them up or down.
   After the last picture the first one comes back (endless roll).
   ========================================================== */
(function () {
  var VISIBLE = 3;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".strip").forEach(function (strip) {
    var win = strip.querySelector(".strip-window");
    var track = strip.querySelector(".strip-track");
    var count = strip.querySelector(".strip-count");
    var total = track.children.length;
    var top = 0;
    var busy = false;

    function step() {
      return track.children[1].offsetTop - track.children[0].offsetTop;
    }
    function size() {
      var frames = track.children;
      var last = frames[Math.min(VISIBLE, total) - 1];
      win.style.height = (last.offsetTop + last.offsetHeight - frames[0].offsetTop) + "px";
    }
    function after(cb) {
      var called = false;
      function finish() {
        if (called) return;
        called = true;
        track.removeEventListener("transitionend", finish);
        cb();
      }
      track.addEventListener("transitionend", finish);
      setTimeout(finish, reduce ? 0 : 650);
    }
    function animate(y) {
      track.style.transition = reduce ? "none" : "transform 0.5s cubic-bezier(.45,.05,.25,1)";
      track.style.transform = "translateY(" + y + "px)";
    }
    function jump(y) {
      track.style.transition = "none";
      track.style.transform = "translateY(" + y + "px)";
      void track.offsetHeight; // apply now
    }
    function update() { count.textContent = (top + 1) + " / " + total; }

    function down() { // next picture
      if (busy || total <= VISIBLE) return;
      busy = true;
      animate(-step());
      after(function () {
        track.appendChild(track.firstElementChild);
        jump(0);
        top = (top + 1) % total;
        update();
        busy = false;
      });
    }
    function up() { // previous picture
      if (busy || total <= VISIBLE) return;
      busy = true;
      track.insertBefore(track.lastElementChild, track.firstElementChild);
      jump(-step());
      animate(0);
      after(function () {
        top = (top - 1 + total) % total;
        update();
        busy = false;
      });
    }

    strip.querySelector(".strip-btn.down").addEventListener("click", down);
    strip.querySelector(".strip-btn.up").addEventListener("click", up);
    window.addEventListener("resize", size);
    size();
    update();
  });
})();
