/*
 * The sound rocker in the footer. Off by default and remembered in this browser.
 * Every sound is made here with Web Audio, so there are no sound files to load.
 *   VendoddSound.play("clunk" | "clink" | "zzzt")   does nothing while the switch is off
 */
window.VendoddSound = (function () {
  var KEY = "vendodd.sound.v1";
  var on = false, ctx = null;
  try { on = localStorage.getItem(KEY) === "on"; } catch (e) {}

  function audio() {
    if (!ctx) {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ctx = new A();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function noise(c, secs) {
    var buf = c.createBuffer(1, Math.floor(c.sampleRate * secs), c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource(); src.buffer = buf; return src;
  }

  function env(c, node, t, peak, len) {
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    node.connect(g); g.connect(c.destination);
    return g;
  }

  var SOUNDS = {
    // a coin landing on the coin box: a low thump and a dull knock
    clunk: function (c, t) {
      var o = c.createOscillator(); o.type = "triangle";
      o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.12);
      env(c, o, t, 0.5, 0.18); o.start(t); o.stop(t + 0.2);
      var n = noise(c, 0.06), f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
      n.connect(f); env(c, f, t, 0.25, 0.06); n.start(t);
    },
    // a can against a can
    clink: function (c, t) {
      [1320, 1980, 2640].forEach(function (hz, i) {
        var o = c.createOscillator(); o.type = "sine"; o.frequency.value = hz;
        env(c, o, t, 0.18 / (i + 1), 0.35); o.start(t); o.stop(t + 0.4);
      });
    },
    // a slip going through a shredder
    zzzt: function (c, t) {
      var n = noise(c, 0.5), f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1400; f.Q.value = 2;
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 38; lg.gain.value = 600;
      lfo.connect(lg); lg.connect(f.frequency); lfo.start(t); lfo.stop(t + 0.5);
      n.connect(f); env(c, f, t, 0.3, 0.45); n.start(t);
    }
  };

  function play(name) {
    if (!on || !SOUNDS[name]) return;
    var c = audio(); if (!c) return;
    SOUNDS[name](c, c.currentTime + 0.01);
  }

  function set(v) {
    on = !!v;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
    if (on) play("clunk");
  }

  return { play: play, set: set, isOn: function () { return on; } };
})();
