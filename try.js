// Try Loftwire (Dec 23: framed). "Try it on this site" opens a three-minute session in this tab: loftwire.dev shown
// inside Loftwire's study page, with the prompts on top, and the findings emailed afterwards. This file loads no
// Loftwire code; on click it asks the app whether a try-out can start here (US only, daily and monthly limits) and
// either goes to the study link or shows a short line with Book a demo.
(function () {
  var APP = "https://listen.loftwire.dev";
  var SLUG = "try-loftwire";
  var buttons = document.querySelectorAll("[data-try]");
  if (!buttons.length) return;
  // Recording one tab needs Chrome or Edge on a computer; elsewhere the button says so.
  var ua = navigator.userAgentData;
  var chromium = !!(ua && ua.brands && ua.brands.some(function (b) { return /Chromium/.test(b.brand); }) && !ua.mobile);
  var BROWSER = "The live try-out works in Chrome or Edge on a computer for now. Book a demo and we'll walk you through it.";
  function note(btn, text) {
    var line = document.createElement("span");
    line.className = "try-note";
    line.textContent = text;
    btn.replaceWith(line);
  }
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!chromium) return note(btn, BROWSER);
      btn.setAttribute("aria-busy", "true");
      fetch(APP + "/api/tryout?slug=" + SLUG)
        .then(function (r) { return r.json(); })
        .then(function (c) {
          if (c && c.available && c.link) window.location.href = APP + c.link;
          else note(btn, (c && c.unavailable) || "The live try-out isn't open right now. Book a demo and we'll walk you through it.");
        })
        .catch(function () { note(btn, "The live try-out isn't open right now. Book a demo and we'll walk you through it."); });
    });
  });
})();
