/*
 * The kick plate: the sound rocker and the complaints slot.
 * Complaints go nowhere. Nothing leaves the browser and nothing is stored.
 */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var S = window.VendoddSound;

  var rocker = document.querySelector("[data-sound]");
  function showRocker() { rocker.setAttribute("aria-checked", S.isOn() ? "true" : "false"); }
  rocker.addEventListener("click", function () {
    S.set(!S.isOn()); showRocker();
    rocker.classList.remove("is-squash"); void rocker.offsetWidth; rocker.classList.add("is-squash");
  });
  showRocker();

  var slip = document.querySelector("[data-slip]");
  var field = slip.querySelector("[data-slip-field]");
  var receipt = document.querySelector("[data-receipt]");
  var receiptText = receipt.querySelector("[data-receipt-text]");
  var busy = false, number = 48213;

  function later(ms) { return new Promise(function (r) { setTimeout(r, reduce.matches ? 0 : ms); }); }

  slip.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    busy = true;
    var empty = !field.value.trim();
    receipt.hidden = true;
    receipt.classList.remove("is-out");
    slip.classList.add("is-posting");
    S.play("shred");
    later(900).then(function () {
      field.value = "";
      receiptText.innerHTML = empty
        ? "Thank you. This is our favourite kind of complaint."
        : "Thank you. Complaint No. " + (number++).toLocaleString("en-GB") +
          " has been received and filed.<br>Estimated reply: <span class=\"redact\">████</span>.";
      receipt.hidden = false;
      void receipt.offsetWidth;
      receipt.classList.add("is-out");
      S.play("receipt");
      setTimeout(function () { S.play("stamp"); }, reduce.matches ? 0 : 480);
      return later(500);
    }).then(function () {
      slip.classList.remove("is-posting");
      busy = false;
    });
  });

  receipt.querySelector("[data-receipt-close]").addEventListener("click", function () {
    receipt.hidden = true; receipt.classList.remove("is-out"); field.focus();
  });
})();
