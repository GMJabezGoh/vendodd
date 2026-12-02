/*
 * Placeholder art. Every picture on the site is drawn here until Stage 4's PNGs exist,
 * so swapping in real art means changing these two functions and nothing else.
 *   VendoddArt.can(can)        -> a can element (later: <img src="img/cans/can-07.png">)
 *   VendoddArt.cando(pose)     -> Can-Odd in a pose: point | shocked | salute | peek | door
 */
window.VendoddArt = (function () {
  function can(c, opts) {
    opts = opts || {};
    var el = document.createElement("div");
    el.className = "can can--" + c.tier + (c.shape === "flat" ? " can--flat" : "") + (opts.silhouette ? " can--silhouette" : "");
    el.style.setProperty("--c1", c.colours[0]);
    el.style.setProperty("--c2", c.colours[1]);
    el.setAttribute("data-no", c.no);
    if (!opts.silhouette) {
      el.innerHTML =
        '<span class="can__rim"></span>' +
        '<span class="can__label"><span class="can__brand"></span><span class="can__product"></span>' +
        '<span class="can__no">No. ' + String(c.no).padStart(2, "0") + "</span></span>" +
        '<span class="can__rim can__rim--bottom"></span>';
      el.querySelector(".can__brand").textContent = c.label[0];
      el.querySelector(".can__product").textContent = c.label[1];
      if (c.tier === "secret") {
        var s = document.createElement("span");
        s.className = "can__sticker";
        s.textContent = "HISTORIC ARTIFACT · DO NOT EAT";
        el.appendChild(s);
      }
    }
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", opts.silhouette ? "A can you have not collected yet" : c.name);
    return el;
  }

  // Can-Odd: a tin can with pie-cut eyes and noodle arms. One SVG, arms change per pose.
  var ARMS = {
    point:   '<path d="M22 70 Q8 66 6 52"/><path d="M78 66 Q100 56 112 40"/>',
    shocked: '<path d="M22 64 Q6 46 12 26"/><path d="M78 64 Q94 46 88 26"/>',
    salute:  '<path d="M22 70 Q8 80 10 96"/><path d="M78 62 Q92 40 74 30"/>',
    peek:    '<path d="M24 84 Q20 100 22 112"/><path d="M76 84 Q80 100 78 112"/>',
    door:    '<path d="M22 70 Q10 78 10 92"/><path d="M78 66 Q100 60 114 52"/>'
  };
  var HANDS = {
    point:   [[6, 50], [114, 38]],
    shocked: [[12, 24], [88, 24]],
    salute:  [[10, 98], [72, 30]],
    peek:    [[22, 114], [78, 114]],
    door:    [[10, 94], [116, 50]]
  };
  function cando(pose) {
    pose = ARMS[pose] ? pose : "point";
    var mouth = pose === "shocked" ? '<ellipse cx="50" cy="74" rx="6" ry="8" fill="#23304A"/>'
                                   : '<path d="M40 70 Q50 82 60 70" fill="#fff"/>';
    var hands = HANDS[pose].map(function (h) {
      return '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="7" fill="#fff"/>';
    }).join("");
    var el = document.createElement("span");
    el.className = "cando cando--" + pose;
    el.innerHTML =
      '<svg viewBox="-4 0 128 130" aria-hidden="true">' +
      '<g stroke="#23304A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<g stroke="#F2C14E" stroke-width="6">' + ARMS[pose] + "</g>" +
      '<path d="M40 112 v12 M60 112 v12" stroke="#F2C14E" stroke-width="6"/>' +
      '<rect x="22" y="20" width="56" height="94" rx="8" fill="#3C8C7E"/>' +
      '<rect x="22" y="44" width="56" height="46" fill="#F2E8D0"/>' +
      '<rect x="22" y="90" width="56" height="10" fill="#D7392E"/>' +
      '<ellipse cx="50" cy="20" rx="28" ry="6" fill="#C9CED2"/>' +
      '<g><circle cx="40" cy="58" r="7" fill="#fff"/><circle cx="60" cy="58" r="7" fill="#fff"/>' +
      '<path d="M40 58 L40 51 A7 7 0 0 1 46 56 Z" fill="#23304A" stroke="none"/>' +
      '<circle cx="40" cy="59" r="3.4" fill="#23304A" stroke="none"/>' +
      '<circle cx="60" cy="59" r="3.4" fill="#23304A" stroke="none"/></g>' +
      mouth + "</g>" +
      '<g stroke="#23304A" stroke-width="4">' + hands + "</g></svg>";
    return el;
  }

  return { can: can, cando: cando };
})();
