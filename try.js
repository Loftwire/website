// Try Loftwire (Dec 22). A "Try it on this site" button records a three-minute session on loftwire.dev and emails the
// visitor their findings. The Loftwire snippet loads only when a visitor shows they want to try it (hover, focus or
// touch on the button); until then this page runs no Loftwire code beyond this file and makes no request to the app.
// Outside the US, or when the month's try-outs are used up, the button gives way to a line and Book a demo.
(function () {
  var APP = "https://listen.loftwire.dev";
  var KEY = "pk_j6d7VvhyKG88Pu8vTFt3"; // the Try Loftwire study's public key, from Admin → the study → Testers → Embed on your site
  var buttons = document.querySelectorAll("[data-try]");
  if (!buttons.length) return;
  var ready = /^pk_[A-Za-z0-9_-]{10,40}$/.test(KEY);
  var config = null;
  var loading = null;

  function check() {
    if (!ready) return Promise.resolve({ ok: false });
    return config || (config = fetch(APP + "/api/live/config?key=" + KEY).then(function (r) { return r.json(); }).catch(function () { return { ok: false }; }));
  }
  function load() {
    return loading || (loading = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = APP + "/lw.js";
      s.async = true;
      s.setAttribute("data-study", KEY);
      s.setAttribute("data-mode", "window");
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    }));
  }
  function usable(c) { return !!(c && c.ok && c.tryout && c.tryout.available); }
  function prime() { check().then(function (c) { if (usable(c)) load(); }); }
  function unavailable(btn, c) {
    var line = document.createElement("span");
    line.className = "try-note";
    line.textContent = (c && c.tryout && c.tryout.unavailable) || "The live try-out isn't open right now. Book a demo and we'll walk you through it.";
    btn.replaceWith(line);
  }
  buttons.forEach(function (btn) {
    ["pointerenter", "focus", "touchstart"].forEach(function (ev) { btn.addEventListener(ev, prime, { once: true, passive: true }); });
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      check().then(function (c) {
        if (!usable(c)) return unavailable(btn, c);
        load().then(function () { if (window.loftwire && window.loftwire.open) window.loftwire.open(); }).catch(function () { unavailable(btn, null); });
      });
    });
  });
})();
