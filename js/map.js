/*
 * Find a Machine: the port route map and its timetable board.
 * Locations come from stage2b-section-designs.md (Map A). x / y are positions on the
 * 800 x 600 map. Clicking a row or a pin opens its luggage tag; the locator never asks
 * where you are.
 */
(function () {
  var LINES = { crate: "The Crate Line", loop: "Harbour Loop", night: "Night Bus 17" };
  var MACHINES = [
    { no: "01", name: "Platform 4, Odswell Street Station", line: "crate", x: 140, y: 130, status: "Stocked",
      note: "Between the timetable and the pigeon.", address: "Platform 4, Odswell Street Station", restock: "Every morning at 5" },
    { no: "02", name: "Pier 9 Ferry Terminal", line: "loop", x: 520, y: 330, status: "Making a noise",
      note: "Our oldest Machine. Still running. Nobody is sure on what.", address: "Pier 9 Ferry Terminal, Departures Hall", restock: "Whenever the ferry docks" },
    { no: "03", name: "Tide Lane Launderette", line: "night", x: 160, y: 390, status: "Stocked",
      note: "Open all night, like the Machine. The dryers give up at ten.", address: "No. 24 Tide Lane, by the dryers", restock: "Tuesdays and Fridays" },
    { no: "04", name: "The Regal Picture House", line: "crate", x: 380, y: 320, status: "Restocked today",
      note: "Fewer bricks than it used to have.", address: "The Regal Picture House, foyer", restock: "Between the matinee and the evening show" },
    { no: "05", name: "Night Market, Stall 0", line: "night", x: 330, y: 200, status: "Stocked",
      note: "Stall 0 isn't on the market's own map. Ask for it anyway.", address: "Night Market, Stall 0 (ask)", restock: "Nightly, after the stalls close" },
    { no: "06", name: "Route 17 Bus Shelter", line: "night", x: 520, y: 120, status: "Stocked",
      note: "Someone pulled a Valcourt Camembert here. We put up a plaque.", address: "Route 17 Bus Shelter, terminus, by the bins", restock: "Mondays, by the last bus" },
    { no: "07", name: "Customs House Lobby", line: "loop", x: 420, y: 500, status: "Restocked today",
      note: "Next to the warehouse. You know the one.", address: "Customs House Lobby, Warehouse Row", restock: "Daily. It's next door to the crates." },
    { no: "08", name: "Lighthouse Road Lay-by", line: "loop", x: 600, y: 90, status: "Stocked",
      note: "Sardines recommended. The wind is personal.", address: "Lighthouse Road Lay-by, past the last lamp post", restock: "Weekly, weather permitting" },
    { no: "00", name: "Machine 00. Location withheld.", line: null, x: 705, y: 300, status: "▒▒▒",
      note: "If you find it, you didn't.", address: "Withheld", hours: "24", restock: "yes", secret: true }
  ];

  var map = document.querySelector("[data-map]");
  if (!map) return;
  var rows = document.querySelector("[data-rows]"), pins = document.querySelector("[data-pins]"), stops = document.querySelector("[data-stops]");
  var tag = document.querySelector("[data-luggage]");
  var lug = {
    title: tag.querySelector("[data-lug-title]"), address: tag.querySelector("[data-lug-address]"),
    hours: tag.querySelector("[data-lug-hours]"), restock: tag.querySelector("[data-lug-restock]")
  };
  var open = null;
  var SVGNS = "http://www.w3.org/2000/svg";
  function chipClass(st) { return st === "Restocked today" ? "chip--fresh" : st === "Making a noise" ? "chip--noise" : st === "Stocked" ? "chip--ok" : "chip--secret"; }

  MACHINES.forEach(function (m, i) {
    // stop circle on the line
    if (!m.secret) {
      var c = document.createElementNS(SVGNS, "circle");
      c.setAttribute("cx", m.x); c.setAttribute("cy", m.y); c.setAttribute("r", 9);
      c.setAttribute("class", "stop");
      stops.appendChild(c);
    }

    // pin: Can-Odd standing at the stop (Machine 00 is a glitching navy "?")
    var pin = document.createElement("button");
    pin.type = "button";
    pin.className = "pin" + (m.secret ? " pin--secret" : "");
    pin.style.left = (m.x / 8) + "%";
    pin.style.top = (m.y / 6) + "%";
    pin.style.setProperty("--i", i);
    pin.setAttribute("aria-label", "Machine " + m.no + ": " + m.name);
    if (m.secret) pin.innerHTML = '<span class="pin__q" aria-hidden="true">?</span>';
    else pin.appendChild(window.VendoddArt.cando("point"));
    var num = document.createElement("span"); num.className = "pin__no"; num.textContent = m.no; pin.appendChild(num);
    pins.appendChild(pin);

    // timetable row
    var li = document.createElement("li");
    var row = document.createElement("button");
    row.type = "button"; row.className = "trow";
    row.innerHTML = '<span class="trow__no"></span><span class="trow__main"><b></b><small></small></span><span class="chip"></span>';
    row.querySelector(".trow__no").textContent = m.no;
    row.querySelector("b").textContent = m.name;
    row.querySelector("small").textContent = (m.line ? LINES[m.line] + " · " : "") + "“" + m.note + "”";
    var chip = row.querySelector(".chip");
    chip.textContent = m.status; chip.classList.add(chipClass(m.status));
    chip.style.setProperty("--i", i);
    if (m.line) row.style.setProperty("--line", { crate: "#D7392E", loop: "#3C8C7E", night: "#F2C14E" }[m.line]);
    li.appendChild(row); rows.appendChild(li);

    function hop(on) { pin.classList.toggle("is-hopping", on); row.classList.toggle("is-lit", on); }
    pin.addEventListener("mouseenter", function () { hop(true); });
    pin.addEventListener("mouseleave", function () { hop(false); });
    row.addEventListener("mouseenter", function () { hop(true); });
    row.addEventListener("mouseleave", function () { hop(false); });
    function show() { openTag(m, pin, row); }
    pin.addEventListener("click", show);
    row.addEventListener("click", show);
    m.pin = pin; m.row = row;
  });

  function openTag(m, pin, row) {
    if (open === m) return closeTag();
    MACHINES.forEach(function (x) { x.pin.classList.remove("is-saluting"); x.row.setAttribute("aria-expanded", "false"); });
    open = m;
    lug.title.textContent = m.secret ? "MACHINE 00" : "MACHINE " + m.no;
    lug.address.textContent = m.address;
    lug.hours.textContent = m.hours || "Open 24 hours";
    lug.restock.textContent = m.restock;
    tag.hidden = false;
    // hang the tag beside its pin, on whichever side has room
    var left = m.x / 8, top = m.y / 6;
    var w = tag.parentNode.clientWidth, px = w * left / 100;
    var goLeft = px + 260 > w && px - 260 >= 0;
    tag.classList.toggle("luggage--left", goLeft);
    tag.classList.toggle("luggage--tight", px + 260 > w && px - 260 < 0);
    tag.style.left = left + "%";
    tag.style.top = Math.min(top, 62) + "%";
    tag.classList.remove("is-swinging"); void tag.offsetWidth; tag.classList.add("is-swinging");
    pin.classList.add("is-saluting");
    if (window.VendoddSound) window.VendoddSound.play("pin");
    row.setAttribute("aria-expanded", "true");
  }
  function closeTag() {
    tag.hidden = true;
    if (open) { open.pin.classList.remove("is-saluting"); open.row.setAttribute("aria-expanded", "false"); }
    open = null;
  }
  tag.querySelector("[data-lug-close]").addEventListener("click", closeTag);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) closeTag(); });

  // "Find my nearest Machine": a radar sweep that never asks for your location
  var btn = document.querySelector("[data-locate]"), answer = document.querySelector("[data-locate-answer]"), radar = document.querySelector("[data-radar]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  btn.addEventListener("click", function () {
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = "LOCATING…";
    answer.textContent = "";
    radar.classList.add("is-on");
    if (window.VendoddSound) window.VendoddSound.play("ping");
    setTimeout(function () {
      radar.classList.remove("is-on");
      btn.disabled = false;
      btn.textContent = "FIND MY NEAREST MACHINE";
      answer.textContent = "The nearest Machine is behind you.";
    }, reduce.matches ? 300 : 2000);
  });

  // draw the routes and flip the status chips the first time the map scrolls into view
  var section = document.getElementById("find");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { section.classList.add("is-drawn"); io.disconnect(); }
    }, { threshold: .25 });
    io.observe(section);
  } else section.classList.add("is-drawn");
})();
