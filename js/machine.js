/*
 * The Machine: the hero's simulated pull and the dispensing ticket.
 * Step 1 drop a dime (coin slot or the INSERT COIN button), step 2 yank the lever,
 * step 3 the can drops behind the chute lip, the Machine prints a ticket and the can flies onto it.
 * All motion is code over static pictures, so Stage 4 PNGs can drop straight in.
 */
window.VendoddMachine = (function () {
  var V = window.VENDODD, S = window.VendoddStore, Art = window.VendoddArt, Dex = window.VendoddDex;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce.matches ? Math.min(ms, 60) : ms); }); };

  var machine = $("[data-machine]"), coinBtn = $("[data-coin]"), lever = $("[data-lever]");
  var cta = $("[data-cta]"), ctaLabel = $("[data-cta-label]"), steps = document.querySelectorAll("[data-step]");
  var chuteCan = $("[data-chute-can]"), guide = $("[data-guide]"), odswell = $("[data-odswell]");
  var live = $("[data-status]");
  var overlay = $("[data-overlay]"), ticket = $("[data-ticket]"), fx = $("[data-fx]"), fxPage = $("[data-fx-page]");
  var t = {
    tier: $("[data-ticket-tier]"), line: $("[data-line]"), canslot: $("[data-canslot]"), sim: $("[data-sim]"),
    name: $("[data-name]"), maker: $("[data-maker]"), type: $("[data-type]"), odds: $("[data-odds]"),
    dex: $("[data-dextext]"), isNew: $("[data-new]"), dupe: $("[data-dupe]"), rare: $("[data-rarestamp]"),
    cando: $("[data-cando-ticket]"), prov: $("[data-provenance]"), story: $("[data-story]"),
    again: $("[data-again]"), toDex: $("[data-to-dex]"), toFind: $("[data-to-find]"),
    small: $("[data-ticket-small]"), close: $("[data-close]")
  };

  var state = "idle";       // idle -> coined -> busy -> ticket -> idle
  var current = null;        // the can on the ticket
  var ready = false;         // the ticket can be torn off
  var runId = 0;             // cancels typing when a ticket closes early

  /* ---------- static bits ---------- */
  V.tiers.forEach(function (tier) {
    var li = document.createElement("li");
    li.className = "guide__row"; li.dataset.tier = tier.id;
    li.innerHTML = '<span class="guide__dot"></span><span></span><b></b>';
    li.querySelector(".guide__dot").style.background = tier.colour;
    li.querySelector("span:nth-child(2)").textContent = tier.name;
    li.querySelector("b").textContent = tier.odds + "%";
    guide.appendChild(li);
  });
  $("[data-cando-peek]").appendChild(Art.cando("peek"));

  /* ---------- steps ---------- */
  function setStep(n) {
    steps.forEach(function (s) {
      var k = Number(s.dataset.step);
      s.classList.toggle("is-active", k === n);
      s.classList.toggle("is-done", k < n);
    });
    coinBtn.classList.toggle("is-ready", n === 1);
    lever.classList.toggle("is-ready", n === 2);
    lever.disabled = n !== 2;
    coinBtn.disabled = n !== 1;
    cta.disabled = n === 3;
    ctaLabel.textContent = n === 2 ? "YANK THE LEVER" : "INSERT COIN";
  }

  function say(msg) { live.textContent = msg; }

  /* A preview link: ?pull=secret (or common, uncommon, rare, legendary) makes the first pull that tier. */
  var forced = (new URLSearchParams(location.search).get("pull") || "").toLowerCase();
  if (!V.tier(forced)) forced = null;
  function forcedCan(id) { var list = V.tier(id).cans; return list[Math.floor(Math.random() * list.length)]; }

  /* ---------- step 1: drop a dime ---------- */
  function insertCoin() {
    if (state !== "idle") return Promise.resolve();
    state = "coined";
    coinBtn.classList.remove("is-dropping"); void coinBtn.offsetWidth; coinBtn.classList.add("is-dropping");
    setStep(2);
    sound("coin");
    say("Dime in. Now yank the lever.");
    return wait(550);
  }

  /* ---------- step 2: yank the lever, then the can drops ---------- */
  function pullLever() {
    if (state !== "coined") return;
    state = "busy";
    setStep(3);
    lever.classList.add("is-pulled");
    sound("lever");
    var can = forced ? forcedCan(forced) : V.roll();
    forced = null;
    var result = S.addPull(can.no);
    runPull(can, result);
  }

  async function runPull(can, result) {
    var id = ++runId;
    var tier = V.tier(can.tier);
    await wait(240);
    if (!reduce.matches) { machine.classList.remove("is-shaking"); void machine.offsetWidth; machine.classList.add("is-shaking"); }
    lightGuide(tier.id);

    // the can drops into the chute, behind the lip
    chuteCan.innerHTML = ""; chuteCan.appendChild(Art.can(can));
    chuteCan.style.opacity = "1";
    setTimeout(function () { sound("drop"); }, reduce.matches ? 0 : 380);
    if (!reduce.matches) {
      chuteCan.animate([
        { transform: "translate(-50%, -170%)" },
        { transform: "translate(-50%, 0)", offset: .6 },
        { transform: "translate(-50%, -22%)", offset: .78 },
        { transform: "translate(-50%, 0)" }
      ], { duration: 650, easing: "ease-in", fill: "forwards" });
    } else {
      chuteCan.style.transform = "translate(-50%, 0)";
    }
    await wait(800);
    if (id !== runId) return;

    if (tier.id === "secret") await lunarStatic();
    openTicket(can, result, "pull");
  }

  function lightGuide(id) {
    guide.querySelectorAll(".guide__row").forEach(function (r) { r.classList.toggle("is-lit", r.dataset.tier === id); });
  }

  /* ---------- Secret Rare: a broken lunar transmission before the ticket ---------- */
  async function lunarStatic() {
    if (reduce.matches) return;
    var st = document.createElement("div"); st.className = "static";
    var cd = document.createElement("div"); cd.className = "countdown";
    fxPage.appendChild(st); fxPage.appendChild(cd);
    machine.classList.add("is-flicker");
    sound("static");
    var words = ["T-3 ·· ksssh", "T-2 ·· ksh", "T-1 ·· ·", "ksssssh"];
    for (var i = 0; i < words.length; i++) {
      cd.textContent = words[i];
      if (i === 2) document.documentElement.classList.add("is-inverted");
      await wait(420);
    }
    document.documentElement.classList.remove("is-inverted");
    machine.classList.remove("is-flicker");
    cd.remove();
    setTimeout(function () { st.remove(); }, 1600);
  }

  /* ---------- the dispensing ticket ---------- */
  function pad(n, len) { return String(n).padStart(len || 2, "0"); }

  async function openTicket(can, result, mode) {
    var id = runId;
    var tier = V.tier(can.tier);
    current = can; ready = false; state = "ticket";

    ticket.className = "ticket ticket--" + tier.id;
    ticket.style.setProperty("--tier", tier.colour);
    ticket.style.transform = "";
    t.tier.textContent = "VENDODD"; t.line.innerHTML = "&nbsp;";
    t.sim.textContent = mode === "pull" ? "SIMULATION No. " + pad(result.pullNo, 3) : "DEX ENTRY · ON YOUR SHELF ×" + S.count(can.no);
    t.name.textContent = "No. " + pad(can.no) + " · " + can.name;
    t.maker.textContent = can.maker;
    t.type.textContent = "Type: " + can.type;
    t.odds.textContent = can.tier === "secret" ? "1 in " + can.oneIn + " chance. Allegedly." : "1 in " + can.oneIn + " chance.";
    t.dex.textContent = "";
    t.isNew.hidden = true; t.dupe.hidden = true;
    t.rare.className = "ticket__rarestamp"; t.rare.textContent = can.stamp || "";
    t.prov.hidden = true; t.story.textContent = "";
    t.again.hidden = mode !== "pull"; t.toDex.hidden = mode !== "pull";
    t.small.textContent = mode !== "pull" ? "*Replayed from your Dex. The real can is at a Machine near you, probably."
      : result.pullNo === 1 ? "*Your first can. Mr. Odswell is very proud. He is raising a can."
      : "*Simulated pull. Real odds. The real can is at a Machine near you, probably.";
    t.canslot.innerHTML = "";
    t.cando.innerHTML = "";
    var pose = mode === "pull" && result.isNew ? "salute" : (can.tier === "common" || can.tier === "uncommon" ? "point" : "shocked");
    t.cando.appendChild(Art.cando(pose));

    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    ticket.focus({ preventScroll: true });

    // print: the ticket feeds up out of the slot
    ticket.classList.add("is-printing");
    sound("print");
    jolt();
    await wait(1000);
    if (id !== runId) return;
    ticket.classList.remove("is-printing");
    if (can.tier === "secret") ticket.classList.add("is-flipped");

    // the can flies up from the chute onto the ticket
    var landed = Art.can(can);
    landed.style.visibility = "hidden";
    t.canslot.appendChild(landed);
    if (mode === "pull") await flyFromChute(landed); else landed.style.visibility = "";
    if (id !== runId) return;

    // a beat of suspense, then the header band fills in last
    await wait(600);
    if (id !== runId) return;
    ticket.classList.add("is-revealed");
    if (can.tier === "common") ticket.classList.add("is-settled");
    t.line.textContent = tier.line;
    if (can.tier === "secret") scrambleHeader(id); else t.tier.textContent = tier.header;
    playEffect(can, landed);
    say(tier.name + ": " + can.name + (mode === "pull" && result.isNew ? ". New to your Dex." : "."));

    if (mode === "pull") {
      if (result.isNew) t.isNew.hidden = false;
      else { t.dupe.textContent = "×" + result.count; t.dupe.hidden = false; }
      Dex.render(result.isNew ? can.no : null);
    }
    ready = true;

    await typeText(t.dex, can.dex, id);
    if (can.story) {
      t.prov.hidden = false;
      await typeText(t.story, can.story, id);
    }
  }

  function flyFromChute(landed) {
    var from = chuteCan.getBoundingClientRect(), to = landed.getBoundingClientRect();
    chuteCan.style.opacity = "0";
    if (reduce.matches || !from.width) { landed.style.visibility = ""; return Promise.resolve(); }
    var clone = landed.cloneNode(true);
    clone.style.cssText = "position:fixed;z-index:90;margin:0;visibility:visible;left:" + to.left + "px;top:" + to.top + "px;width:" + to.width + "px;height:" + to.height + "px;";
    document.body.appendChild(clone);
    var dx = from.left - to.left, dy = from.top - to.top, s = from.width / to.width;
    var anim = clone.animate([
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")", transformOrigin: "0 0" },
      { transform: "translate(" + dx * .4 + "px," + (dy * .4 - 120) + "px) scale(" + (s + 1) / 2 + ") rotate(-200deg)", transformOrigin: "0 0", offset: .55 },
      { transform: "none", transformOrigin: "0 0" }
    ], { duration: 700, easing: "cubic-bezier(.4,0,.3,1)" });
    return anim.finished.then(function () { clone.remove(); landed.style.visibility = ""; });
  }

  function typeText(el, text, id) {
    if (reduce.matches) { el.textContent = text; return Promise.resolve(); }
    return new Promise(function (res) {
      var i = 0;
      (function step() {
        if (id !== runId) return res();
        i = Math.min(text.length, i + 2);
        el.textContent = text.slice(0, i);
        if (i < text.length) setTimeout(step, 14); else res();
      })();
    });
  }

  function scrambleHeader(id) {
    var glyphs = "▒░▓█#%&?";
    var rnd = function (n) { var s = ""; for (var i = 0; i < n; i++) s += glyphs[Math.floor(Math.random() * glyphs.length)]; return s; };
    var n = 0;
    var timer = setInterval(function () {
      if (id !== runId) return clearInterval(timer);
      n++;
      if (n < 8) t.tier.textContent = rnd(11);
      else if (n < 18) t.tier.textContent = "SECRET RARE";
      else if (n < 26) t.tier.textContent = rnd(11);
      else { t.tier.textContent = "▒▒▒▒▒▒"; clearInterval(timer); }
    }, 100);
  }

  /* ---------- tier effects ---------- */
  function playEffect(can, canEl) {
    var tier = can.tier;
    canEl.classList.add("fx-" + tier);
    sound("reveal-" + tier);
    if (tier === "uncommon" || tier === "legendary") canEl.classList.add("fx-shine");
    if (tier === "rare") {
      t.rare.classList.add("is-on");
      jolt();
    }
    if (tier === "legendary" || tier === "secret") clink();
    if (tier === "legendary" && !reduce.matches) {
      var rays = document.createElement("div"); rays.className = "rays"; fx.appendChild(rays);
      bump("fx-shake");
      confetti();
    }
  }

  // Shake the page and the ticket, never <body>: a transform there would break the fixed overlay.
  var shakeEls = [document.querySelector("main"), $("[data-ticket-wrap]")];
  function bump(cls) {
    if (reduce.matches) return;
    shakeEls.forEach(function (el) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); });
  }
  function jolt() { bump("fx-jolt"); }

  function sound(name) { if (window.VendoddSound) window.VendoddSound.play(name); }

  function clink() {
    sound("clink");
    odswell.classList.remove("is-clinking"); void odswell.offsetWidth; odswell.classList.add("is-clinking");
    setTimeout(function () { odswell.classList.remove("is-clinking"); }, 1000);
  }

  function confetti() {
    var colours = ["#D7392E", "#3C8C7E", "#FFCC33", "#F2E8D0"];
    for (var i = 0; i < 60; i++) {
      var c = document.createElement("span");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.background = colours[i % colours.length];
      c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
      c.style.animationDelay = Math.random() * .6 + "s";
      c.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      fx.appendChild(c);
    }
  }

  /* ---------- tearing the ticket off ---------- */
  async function closeTicket(then) {
    if (overlay.hidden || !ready) return;
    ready = false;
    runId++;
    if (!reduce.matches) {
      ticket.style.transform = "";
      ticket.classList.add("is-tearing");
      sound("tear");
      await wait(420);
    }
    overlay.hidden = true;
    fx.innerHTML = "";
    document.body.style.overflow = "";
    ticket.className = "ticket";
    if (current && S.isFresh(current.no) && then === "dex") S.seen(current.no);
    resetMachine();
    if (then === "again") { coinBtn.focus({ preventScroll: true }); await autoPull(); }
    else if (then === "dex") { Dex.render(); Dex.scrollToCan(current.no); }
    else if (then === "find") { document.getElementById("find").scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" }); }
    else cta.focus({ preventScroll: true });
  }

  function resetMachine() {
    state = "idle";
    lever.classList.remove("is-pulled");
    chuteCan.style.opacity = "0"; chuteCan.getAnimations().forEach(function (a) { a.cancel(); });
    guide.querySelectorAll(".guide__row").forEach(function (r) { r.classList.remove("is-lit"); });
    setStep(1);
  }

  async function autoPull() {
    await insertCoin();
    await wait(250);
    pullLever();
  }

  /* drag the ticket down to tear it off */
  (function () {
    var startY = null, dy = 0;
    ticket.addEventListener("pointerdown", function (e) {
      if (!ready || e.target.closest("button, a")) return;
      startY = e.clientY; dy = 0; ticket.setPointerCapture(e.pointerId);
    });
    ticket.addEventListener("pointermove", function (e) {
      if (startY === null) return;
      dy = Math.max(0, e.clientY - startY);
      ticket.style.transform = "translateY(" + dy + "px) rotate(" + dy / 30 + "deg)";
    });
    function end() {
      if (startY === null) return;
      startY = null;
      if (dy > 110) closeTicket(); else ticket.style.transform = "";
    }
    ticket.addEventListener("pointerup", end);
    ticket.addEventListener("pointercancel", end);
  })();

  overlay.addEventListener("click", function (e) { if (!ticket.contains(e.target)) closeTicket(); });
  document.addEventListener("keydown", function (e) {
    if (overlay.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeTicket(); }
    if (e.key === "Tab") {   // keep focus inside the ticket
      var f = Array.prototype.filter.call(ticket.querySelectorAll("button, a[href]"), function (x) { return !x.hidden && x.offsetParent; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ticket)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  t.close.addEventListener("click", function () { closeTicket(); });
  t.again.addEventListener("click", function () { closeTicket("again"); });
  t.toDex.addEventListener("click", function (e) { e.preventDefault(); closeTicket("dex"); });
  t.toFind.addEventListener("click", function (e) { e.preventDefault(); closeTicket("find"); });

  /* ---------- wiring ---------- */
  coinBtn.addEventListener("click", insertCoin);
  lever.addEventListener("click", pullLever);
  cta.addEventListener("click", function () { if (state === "idle") insertCoin(); else if (state === "coined") pullLever(); });

  // sticky mini bar once the hero has scrolled away
  var bar = $("[data-minibar]");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-shown", !entries[0].isIntersecting);
    }, { rootMargin: "-40% 0px 0px 0px" }).observe($(".hero__stage"));
  }
  $("[data-try]").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("machine").scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" });
    cta.focus({ preventScroll: true });
  });

  setStep(1);

  return {};
})();
