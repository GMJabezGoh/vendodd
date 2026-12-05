/*
 * Our Story: the crate lid. Hovering lifts it (CSS); clicking or tapping the lid
 * keeps it open, so touch screens and keyboards get to see Mr. Odswell too.
 */
(function () {
  var crate = document.querySelector("[data-crate]");
  var lid = document.querySelector("[data-crate-lid]");
  if (!crate || !lid) return;
  lid.addEventListener("click", function () {
    var open = lid.getAttribute("aria-pressed") !== "true";
    lid.setAttribute("aria-pressed", String(open));
    lid.setAttribute("aria-label", open ? "Close the lid" : "Lift the lid");
    crate.classList.toggle("is-open", open);
    if (window.VendoddSound) window.VendoddSound.play("lid");
  });
})();
