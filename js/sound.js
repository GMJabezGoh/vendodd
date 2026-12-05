/*
 * The sound rocker in the footer. Off by default and remembered in this browser.
 * Every sound is made here with Web Audio, so there are no sound files to load.
 *   VendoddSound.play(name)   does nothing while the switch is off
 *
 * Machine: coin, lever, drop, print, tear, and one reveal per tier
 *          (reveal-common | reveal-uncommon | reveal-rare | reveal-legendary | reveal-secret), static, clink
 * Rest of the page: switch, shred, receipt, stamp, lid, pin, ping
 */
window.VendoddSound = (function () {
  var KEY = "vendodd.sound.v1";
  var on = false, ctx = null, out = null;
  try { on = localStorage.getItem(KEY) === "on"; } catch (e) {}

  function audio() {
    if (!ctx) {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ctx = new A();
      out = ctx.createGain(); out.gain.value = 0.7; out.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  /* ---------- building blocks ---------- */
  // an envelope: quick attack, exponential fall
  function env(c, t, peak, len, attack) {
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + (attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    g.connect(out);
    return g;
  }
  // one oscillator note, optionally gliding to another pitch
  function tone(c, t, hz, len, peak, type, glideTo) {
    var o = c.createOscillator(); o.type = type || "sine";
    o.frequency.setValueAtTime(hz, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + len);
    o.connect(env(c, t, peak, len));
    o.start(t); o.stop(t + len + 0.05);
    return o;
  }
  // a burst of filtered noise
  function noise(c, t, len, peak, filter, hz, q, attack) {
    var buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * len)), c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource(); src.buffer = buf;
    var f = c.createBiquadFilter(); f.type = filter || "bandpass"; f.frequency.value = hz || 1000; f.Q.value = q || 1;
    src.connect(f); f.connect(env(c, t, peak, len, attack));
    src.start(t);
    return f;
  }
  // a struck piece of tin: a few inharmonic partials that ring and fade
  function tin(c, t, base, len, peak) {
    [1, 1.59, 2.31, 3.12].forEach(function (m, i) { tone(c, t, base * m, len / (1 + i * 0.4), peak / (1 + i), "sine"); });
  }
  function note(n) { return 440 * Math.pow(2, (n - 69) / 12); }   // MIDI number to Hz

  var SOUNDS = {
    /* --- the Machine --- */
    // a dime: a bright ching, a rattle down the chute, then it lands in the coin box
    coin: function (c, t) {
      tone(c, t, 3950, 0.25, 0.12); tone(c, t, 5230, 0.18, 0.07);
      [0.09, 0.15, 0.2, 0.24].forEach(function (d, i) { tone(c, t + d, 3100 - i * 250, 0.05, 0.05 / (i + 1)); noise(c, t + d, 0.03, 0.08, "highpass", 5000, 1); });
      tone(c, t + 0.34, 170, 0.14, 0.35, "triangle", 70); noise(c, t + 0.34, 0.05, 0.15, "lowpass", 900, 1);
    },
    // the lever: a ratchet going down, then the spring
    lever: function (c, t) {
      for (var i = 0; i < 6; i++) noise(c, t + i * 0.045, 0.025, 0.3, "bandpass", 2200 + i * 120, 4);
      tone(c, t + 0.3, 140, 0.35, 0.18, "triangle", 320);
    },
    // a can falling into the chute: thump, tin ring, a small bounce
    drop: function (c, t) {
      tone(c, t, 110, 0.22, 0.55, "sine", 45); noise(c, t, 0.08, 0.3, "lowpass", 700, 1);
      tin(c, t, 620, 0.45, 0.12);
      tone(c, t + 0.17, 95, 0.12, 0.25, "sine", 50); tin(c, t + 0.17, 640, 0.25, 0.05);
    },
    // the ticket printer: a dot-matrix chatter
    print: function (c, t) {
      for (var i = 0; i < 22; i++) {
        var at = t + i * 0.042;
        noise(c, at, 0.02, 0.16, "bandpass", 3200 + (i % 3) * 400, 6);
        if (i % 4 === 0) tone(c, at, 220, 0.03, 0.05, "square");
      }
    },
    // tearing the ticket off
    tear: function (c, t) {
      for (var i = 0; i < 12; i++) noise(c, t + i * 0.024 + Math.random() * 0.01, 0.04, 0.22 * (1 - i / 16), "bandpass", 1400 + Math.random() * 1800, 1.5);
    },
    // Mr. Odswell's can against the screen
    clink: function (c, t) {
      [1320, 1980, 2640].forEach(function (hz, i) { tone(c, t, hz, 0.4, 0.14 / (i + 1)); });
    },
    // the lunar transmission: radio hiss with a wobbling carrier
    "static": function (c, t) {
      noise(c, t, 1.6, 0.12, "bandpass", 2500, 0.6, 0.05);
      var o = tone(c, t, 1000, 1.6, 0.04, "sine");
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 7; lg.gain.value = 60;
      lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + 1.7);
      [0.3, 0.72, 1.14].forEach(function (d) { tone(c, t + d, 1760, 0.12, 0.06, "sine"); });
    },

    /* --- one sting per tier, when the ticket's header fills in --- */
    // Common: a small, unimpressed blip
    "reveal-common": function (c, t) {
      tone(c, t, note(64), 0.16, 0.12, "triangle"); tone(c, t + 0.13, note(60), 0.25, 0.1, "triangle");
    },
    // Uncommon: a bright two-note chime
    "reveal-uncommon": function (c, t) {
      tone(c, t, note(76), 0.5, 0.12); tone(c, t + 0.11, note(83), 0.7, 0.12);
      tone(c, t + 0.11, note(95), 0.5, 0.03);
    },
    // Rare: the stamp slams, then a shimmering run
    "reveal-rare": function (c, t) {
      tone(c, t, 130, 0.2, 0.5, "sine", 55); noise(c, t, 0.07, 0.3, "lowpass", 1200, 1);
      [72, 76, 79, 84, 88].forEach(function (n, i) { tone(c, t + 0.12 + i * 0.06, note(n), 0.45, 0.07); tone(c, t + 0.12 + i * 0.06, note(n) * 1.005, 0.45, 0.04); });
    },
    // Legendary: a little brass fanfare and a held chord with sparkle
    "reveal-legendary": function (c, t) {
      [[67, 0], [72, 0.12], [76, 0.24], [79, 0.36]].forEach(function (p) { tone(c, t + p[1], note(p[0]), 0.16, 0.08, "sawtooth"); tone(c, t + p[1], note(p[0]), 0.18, 0.1, "triangle"); });
      [72, 76, 79, 84].forEach(function (n) { tone(c, t + 0.5, note(n), 1.3, 0.06, "sawtooth"); tone(c, t + 0.5, note(n), 1.4, 0.07, "triangle"); });
      for (var i = 0; i < 8; i++) tone(c, t + 0.55 + i * 0.09, note(96 + (i % 4) * 2), 0.2, 0.025);
    },
    // Secret Rare: telemetry beeps through the static
    "reveal-secret": function (c, t) {
      noise(c, t, 0.5, 0.06, "bandpass", 2500, 0.6, 0.02);
      [[88, 0], [84, 0.14], [91, 0.28], [79, 0.5]].forEach(function (p) { tone(c, t + p[1], note(p[0]), 0.1, 0.07, "square"); });
      tone(c, t + 0.7, note(43), 1.0, 0.12, "sine", note(31));
    },

    /* --- the rest of the page --- */
    // the rocker switch going over
    "switch": function (c, t) { noise(c, t, 0.02, 0.35, "highpass", 2500, 1); tone(c, t, 1800, 0.03, 0.1, "square"); },
    // a complaint going through the shredder
    shred: function (c, t) {
      var f = noise(c, t, 0.55, 0.28, "bandpass", 1400, 2);
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 38; lg.gain.value = 600;
      lfo.connect(lg); lg.connect(f.frequency); lfo.start(t); lfo.stop(t + 0.6);
      tone(c, t, 95, 0.55, 0.12, "sawtooth");
    },
    // the receipt feeding back out
    receipt: function (c, t) { for (var i = 0; i < 8; i++) noise(c, t + i * 0.035, 0.02, 0.12, "bandpass", 3600, 6); },
    // a rubber stamp landing
    stamp: function (c, t) { tone(c, t, 160, 0.14, 0.45, "sine", 60); noise(c, t, 0.05, 0.25, "lowpass", 800, 1); },
    // the crate lid: a wooden creak
    lid: function (c, t) {
      var o = tone(c, t, 180, 0.5, 0.08, "sawtooth", 260);
      noise(c, t, 0.5, 0.06, "bandpass", 900, 8, 0.08);
      tone(c, t + 0.45, 90, 0.12, 0.2, "sine", 55);
    },
    // a map pin: a little wooden tick
    pin: function (c, t) { tone(c, t, 1200, 0.06, 0.12, "triangle", 900); },
    // the locator: three sonar pings
    ping: function (c, t) { [0, 0.6, 1.2].forEach(function (d) { tone(c, t + d, 1480, 0.55, 0.1); tone(c, t + d, 2960, 0.2, 0.02); }); }
  };

  function play(name) {
    if (!on || !SOUNDS[name]) return;
    var c = audio(); if (!c) return;
    SOUNDS[name](c, c.currentTime + 0.01);
  }

  function set(v) {
    on = !!v;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
    if (on) play("switch");
  }

  return { play: play, set: set, isOn: function () { return on; } };
})();
