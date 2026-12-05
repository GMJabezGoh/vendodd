/*
 * The specimen card: a typed museum index card for a can you have collected.
 * Opens from the Dex, replays the can's rarity effect, and types out its Dex text
 * (plus a provenance slip for the Legendaries and the Secret Rare).
 * Esc or Close shuts it; the arrow keys flip to the next collected can.
 */
window.VendoddSpecimen = (function () {
  var V = window.VENDODD, S = window.VendoddStore, Art = window.VendoddArt;
  var $ = function (sel) { return document.querySelector(sel); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var overlay = $("[data-specimen]"), card = $("[data-sp-card]"), fx = $("[data-sp-fx]");
  var el = {
    tier: $("[data-sp-tier]"), can: $("[data-sp-can]"), stamp: $("[data-sp-stamp]"), no: $("[data-sp-no]"),
    name: $("[data-sp-name]"), maker: $("[data-sp-maker]"), type: $("[data-sp-type]"), odds: $("[data-sp-odds]"),
    dex: $("[data-sp-dex]"), prov: $("[data-sp-prov]"), story: $("[data-sp-story]"),
    replay: $("[data-sp-replay]"), close: $("[data-sp-close]")
  };
  var current = null, opener = null, runId = 0;

  function pad(n) { return String(n).padStart(2, "0"); }

  function typeText(node, text, id) {
    if (reduce.matches) { node.textContent = text; return Promise.resolve(); }
    return new Promise(function (res) {
      var i = 0;
      (function step() {
        if (id !== runId) return res();
        i = Math.min(text.length, i + 3);
        node.textContent = text.slice(0, i);
        if (i < text.length) setTimeout(step, 12); else res();
      })();
    });
  }

  function confetti() {
    var colours = ["#D7392E", "#3C8C7E", "#FFCC33", "#F2E8D0"];
    for (var i = 0; i < 36; i++) {
      var c = document.createElement("span");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.background = colours[i % colours.length];
      c.style.animationDuration = 1.4 + Math.random() * 1.4 + "s";
      c.style.animationDelay = Math.random() * .4 + "s";
      fx.appendChild(c);
    }
  }

  async function play() {
    var c = current, id = ++runId, t = V.tier(c.tier);
    fx.innerHTML = "";
    card.className = "specimen specimen--" + c.tier;
    card.style.setProperty("--tier", t.colour);
    el.can.innerHTML = "";
    var canEl = Art.can(c);
    el.can.appendChild(canEl);
    el.stamp.className = "ticket__rarestamp specimen__stamp";
    el.stamp.textContent = c.stamp || "";
    el.dex.textContent = ""; el.story.textContent = "";
    el.prov.hidden = !c.story;
    el.tier.textContent = c.tier === "secret" ? "▒▒▒▒▒▒" : t.header;

    void card.offsetWidth;
    card.classList.add("is-playing");
    canEl.classList.add("fx-" + c.tier);
    if (window.VendoddSound) window.VendoddSound.play("reveal-" + c.tier);
    if (c.tier === "uncommon" || c.tier === "legendary") canEl.classList.add("fx-shine");
    if (c.tier === "rare") el.stamp.classList.add("is-on");
    if (c.tier === "legendary" && !reduce.matches) {
      var rays = document.createElement("div"); rays.className = "rays"; fx.appendChild(rays);
      confetti();
    }
    if (c.tier === "secret") el.tier.textContent = "SECRET RARE";

    await typeText(el.dex, c.dex, id);
    if (c.story) await typeText(el.story, c.story, id);
  }

  function fill(c) {
    current = c;
    var n = S.count(c.no);
    el.no.textContent = "No. " + pad(c.no) + (n > 1 ? "  ×" + n : "");
    el.name.textContent = c.name;
    el.maker.textContent = c.maker;
    el.type.textContent = "Type: " + c.type;
    el.odds.textContent = "1 in " + c.oneIn + " chance" + (c.tier === "secret" ? ". Allegedly." : ".");
    play();
  }

  function open(c) {
    if (!S.count(c.no)) return;
    opener = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    fill(c);
    card.focus({ preventScroll: true });
  }

  function close() {
    if (overlay.hidden) return;
    runId++;
    overlay.hidden = true;
    fx.innerHTML = "";
    document.body.style.overflow = "";
    window.VendoddDex.render();
    var back = current && document.querySelector('.slot[data-no="' + current.no + '"]');
    var target = back || opener;
    if (target && target.focus) target.focus({ preventScroll: true });
  }

  function flip(step) {
    var have = V.cans.filter(function (c) { return S.count(c.no); });
    var i = have.indexOf(current);
    if (have.length < 2) return;
    var next = have[(i + step + have.length) % have.length];
    S.seen(next.no);
    fill(next);
  }

  el.replay.addEventListener("click", play);
  el.close.addEventListener("click", close);
  overlay.addEventListener("click", function (e) { if (!card.contains(e.target)) close(); });
  document.addEventListener("keydown", function (e) {
    if (overlay.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); flip(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); flip(-1); }
    else if (e.key === "Tab") {
      e.preventDefault();
      (document.activeElement === el.replay ? el.close : el.replay).focus();
    }
  });

  return { open: open };
})();
