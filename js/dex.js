/*
 * The Can Dex: Dex A, "The Display Rack".
 * Shelves step down by tier. Pulls (and Reveal all) fill it; Reset all empties it.
 * Clicking a collected can opens its specimen card (js/specimen.js).
 */
window.VendoddDex = (function () {
  var V = window.VENDODD, S = window.VendoddStore, Art = window.VendoddArt;
  var rack = document.querySelector("[data-rack]");
  var badges = document.querySelector("[data-badges]");
  var odo = document.querySelector("[data-odometer]");
  var status = document.querySelector("[data-dex-status]");
  var counts = document.querySelectorAll("[data-count]");
  var filter = null;
  var lastCollected = -1;

  function pad(n) { return String(n).padStart(2, "0"); }

  function buildBadges() {
    V.tiers.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "badge"; b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<span class="badge__dot"></span><span></span><b></b>';
      b.querySelector(".badge__dot").style.background = t.id === "secret" ? "#191817" : t.colour;
      b.querySelector("span:nth-child(2)").textContent = t.name;
      b.querySelector("b").textContent = t.odds + "%";
      b.addEventListener("click", function () {
        filter = filter === t.id ? null : t.id;
        badges.querySelectorAll(".badge").forEach(function (x, i) { x.setAttribute("aria-pressed", String(V.tiers[i].id === filter)); });
        rack.querySelectorAll(".shelf").forEach(function (s) { s.classList.toggle("is-dim", !!filter && s.dataset.tier !== filter); });
      });
      badges.appendChild(b);
    });
  }

  function slotFor(c) {
    var n = S.count(c.no), have = n > 0;
    var slot = document.createElement("button");
    slot.type = "button";
    slot.className = "slot slot--" + c.tier + (have ? " is-collected" : "");
    slot.dataset.no = c.no;
    slot.setAttribute("aria-label", have ? ("No. " + pad(c.no) + ", " + c.name + (n > 1 ? ", ×" + n : "") + ". Open it.")
                                         : (c.tier === "secret" ? "No. 21, withheld" : "No. " + pad(c.no) + ", not collected yet"));
    if (!have) slot.setAttribute("aria-disabled", "true");

    var pic;
    if (c.tier === "secret") {
      pic = document.createElement("div"); pic.className = "case";
      if (have) pic.appendChild(Art.can(c));
      else { var q = document.createElement("div"); q.className = "glitch-q"; q.textContent = "?"; pic.appendChild(q); }
    } else {
      pic = Art.can(c, { silhouette: !have });
    }
    slot.appendChild(pic);

    var tag = document.createElement("span");
    tag.className = "slot__tag";
    tag.style.setProperty("--string", V.tier(c.tier).colour);
    var label = have ? c.name : (c.tier === "secret" ? "[WITHHELD]" : "???");
    var no = document.createElement("b"); no.textContent = "No. " + pad(c.no);
    if (n > 1) { var x = document.createElement("span"); x.className = "slot__count"; x.textContent = "×" + n; no.appendChild(x); }
    var nm = document.createElement("span"); nm.className = "slot__name"; nm.textContent = label;
    tag.appendChild(no); tag.appendChild(nm);
    slot.appendChild(tag);

    if (have && S.isFresh(c.no)) { var nw = document.createElement("span"); nw.className = "slot__new"; nw.textContent = "NEW!"; slot.appendChild(nw); }
    if (!have) slot.title = "Not yet.";

    slot.addEventListener("click", function () {
      if (!S.count(c.no)) return;
      S.seen(c.no);
      window.VendoddSpecimen.open(c);
    });
    return slot;
  }

  function render(popNo) {
    rack.innerHTML = "";
    var n = 0;
    V.tiers.forEach(function (t) {
      var shelf = document.createElement("div");
      shelf.className = "shelf shelf--" + t.id + (filter && filter !== t.id ? " is-dim" : "");
      shelf.dataset.tier = t.id;
      shelf.id = "shelf-" + t.id;
      var lab = document.createElement("span"); lab.className = "shelf__label"; lab.textContent = t.name.toUpperCase();
      var row = document.createElement("div"); row.className = "shelf__row";
      t.cans.forEach(function (c) {
        var s = slotFor(c);
        if (popNo === c.no || (popNo === "all" && S.count(c.no))) {
          s.classList.add("is-popping");
          if (popNo === "all") s.style.setProperty("--delay", (n++ * 70) + "ms");   // one cascade, shelf by shelf
        }
        row.appendChild(s);
      });
      shelf.appendChild(lab); shelf.appendChild(row);
      rack.appendChild(shelf);
    });

    var got = S.collected();
    odo.textContent = pad(got);
    if (got !== lastCollected && lastCollected >= 0) { odo.classList.remove("is-rolling"); void odo.offsetWidth; odo.classList.add("is-rolling"); }
    lastCollected = got;
    counts.forEach(function (el) { el.textContent = got; });
    rack.parentNode.classList.toggle("is-complete", got === V.cans.length);
    status.textContent = got === 0 ? "Your Dex is empty. Statistically, that's the most common result of all."
      : got === V.cans.length ? "21 / 21. You collected them all. Mr. Odswell has been informed. He is raising a can."
      : "";
  }

  function scrollToCan(no) {
    var el = rack.querySelector('[data-no="' + no + '"].slot') || rack.querySelector('.slot[data-no="' + no + '"]');
    var target = el || document.getElementById("dex");
    target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  }

  /* Ask-once card */
  var confirmBox = document.querySelector("[data-confirm]");
  function ask(text, yes, no, onYes) {
    var opener = document.activeElement;
    confirmBox.querySelector("[data-confirm-text]").textContent = text;
    var y = confirmBox.querySelector("[data-confirm-yes]"), n = confirmBox.querySelector("[data-confirm-no]");
    y.textContent = yes; n.textContent = no;
    confirmBox.hidden = false; n.focus();
    function close(ok) {
      confirmBox.hidden = true;
      y.onclick = n.onclick = null; document.removeEventListener("keydown", key);
      if (opener) opener.focus();
      if (ok) onYes();
    }
    function key(e) {
      if (e.key === "Escape") close(false);
      if (e.key === "Tab") { e.preventDefault(); (document.activeElement === y ? n : y).focus(); }
    }
    y.onclick = function () { close(true); };
    n.onclick = function () { close(false); };
    document.addEventListener("keydown", key);
  }

  document.querySelector("[data-reveal-all]").addEventListener("click", function () {
    ask("Skip the pulling and see every can? Mr. Odswell will pretend not to notice.", "Reveal them", "Keep pulling", function () {
      S.revealAll(V.cans.map(function (c) { return c.no; }));
      render("all");
    });
  });
  document.querySelector("[data-reset-all]").addEventListener("click", function () {
    ask("Empty the Dex back to 0 / 21? Do this before handing the device to the next collector.", "Empty it", "Keep my cans", function () {
      S.resetAll();
      render();
    });
  });

  buildBadges();
  render();

  return { render: render, scrollToCan: scrollToCan };
})();
