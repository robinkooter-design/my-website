/* ==========================================================
   MAD MADRID ARTES DIGITALES — paper file folders
   Keeps each folder title on ONE line: if a long title does not
   fit, its font size is made just small enough to fit.
   ========================================================== */
(function () {
  function fit() {
    document.querySelectorAll(".cf-title").forEach(function (t) {
      t.style.fontSize = "";
      var room = t.parentElement.clientWidth;
      var width = t.offsetWidth;
      if (width > room) {
        var size = parseFloat(getComputedStyle(t).fontSize);
        t.style.fontSize = Math.floor(size * room / width * 10) / 10 + "px";
      }
    });
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
})();
