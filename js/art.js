/*
 * Every picture of a can or of Can-Odd comes from here, so the rest of the code never
 * builds an <img> for them itself.
 *   VendoddArt.can(can, { silhouette })  -> a can: the Stage 4 picture in a box sized by CSS
 *   VendoddArt.cando(pose)                -> Can-Odd: point | shocked | salute | peek
 *
 * A can is two layers. The outer .can carries glows (filters); the inner .can__art is masked
 * to the can's own outline, so shines, foil and silhouettes never spill past the tin.
 */
window.VendoddArt = (function () {
  function can(c, opts) {
    opts = opts || {};
    var el = document.createElement("span");
    el.className = "can can--" + c.tier + (c.shape === "flat" ? " can--flat" : "") + (opts.silhouette ? " can--silhouette" : "");
    el.setAttribute("data-no", c.no);
    var art = document.createElement("span");
    art.className = "can__art";
    // absolute, because a url() inside a custom property resolves against the stylesheet
    art.style.setProperty("--img", 'url("' + new URL(c.image, document.baseURI).href + '")');
    var img = document.createElement("img");
    img.src = c.image;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    art.appendChild(img);
    el.appendChild(art);
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", opts.silhouette ? "A can you have not collected yet" : c.name);
    return el;
  }

  var POSES = { point: 1, shocked: 1, salute: 1, peek: 1 };
  function cando(pose) {
    pose = POSES[pose] ? pose : "point";
    var img = document.createElement("img");
    img.className = "cando cando--" + pose;
    img.src = "img/cando/cando-" + pose + ".webp";
    img.alt = "";
    img.draggable = false;
    return img;
  }

  return { can: can, cando: cando };
})();
