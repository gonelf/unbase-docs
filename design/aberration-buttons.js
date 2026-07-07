// unbase — chromatic aberration button system
// See ./chromatic-aberration.md. Pairs with ./aberration-buttons.css.
//
// Hover is pure CSS. This script only handles the CLICK: it re-arms the
// animation on every press (remove class -> force reflow -> add class) so
// rapid repeat-clicks always play through and resolve to sharp.

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fire(btn) {
    if (reduce) return;
    btn.classList.remove("fire");
    void btn.offsetWidth;              // force reflow so the animation restarts
    btn.classList.add("fire");         // keyframe reads --ca-peak for amplitude
  }

  document.querySelectorAll("[data-fire]").forEach(function (btn) {
    btn.addEventListener("click", function () { fire(btn); });
    btn.addEventListener("animationend", function () { btn.classList.remove("fire"); });
  });
})();
