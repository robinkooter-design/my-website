/* ==========================================================
   MAD MADRID ARTES DIGITALES — Behind the scenes video
   If a YouTube or Vimeo link is filled in (data-video-link in
   index.html), the video is shown from there. Otherwise the
   file videos/behind-the-scenes.mp4 is used.
   ========================================================== */
(function () {
  function embedUrl(link) {
    var m;
    // YouTube: youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID, /live/ID
    m = link.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    if (m) return "https://www.youtube.com/embed/" + m[1] + "?rel=0";
    // Vimeo: vimeo.com/ID or vimeo.com/ID/HASH (unlisted), player.vimeo.com/video/ID?h=HASH
    m = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/);
    if (m) {
      var hash = m[2] || m[3];
      return "https://player.vimeo.com/video/" + m[1] + (hash ? "?h=" + hash : "");
    }
    return null;
  }
  window.MAD_embedUrl = embedUrl;

  document.querySelectorAll(".photo.video[data-video-link]").forEach(function (box) {
    var link = (box.getAttribute("data-video-link") || "").trim();
    if (!link) return;
    var src = embedUrl(link);
    if (!src) return;
    var old = box.querySelector("video");
    if (old) old.remove();
    var frame = document.createElement("iframe");
    frame.src = src;
    frame.title = "Behind the scenes video";
    frame.loading = "lazy";
    frame.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    box.appendChild(frame);

    // always offer a direct link, in case the player cannot load somewhere
    var out = document.createElement("a");
    out.className = "video-link";
    out.href = link;
    out.target = "_blank";
    out.rel = "noopener";
    out.textContent = (/vimeo/.test(link) ? "Watch on Vimeo" : "Watch on YouTube") + " \u2197";
    box.parentNode.insertAdjacentElement("afterend", out);
  });
})();
