/*
 * The visitor's Dex, saved in this browser only (localStorage).
 * { counts: { "7": 3, ... }, pulls: 12, fresh: [7, 15] }
 *   counts: how many of each can number you've pulled (or revealed)
 *   pulls:  total simulated pulls, printed as "SIMULATION No. 012"
 *   fresh:  cans that still wear the "NEW!" starburst on the shelf
 * If storage is blocked (private mode etc.) the Dex still works until the page reloads.
 */
window.VendoddStore = (function () {
  var KEY = "vendodd.dex.v1";
  var state = load();
  var listeners = [];

  function blank() { return { counts: {}, pulls: 0, fresh: [] }; }

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return blank();
      var s = JSON.parse(raw);
      return { counts: s.counts || {}, pulls: s.pulls || 0, fresh: s.fresh || [] };
    } catch (e) { return blank(); }
  }

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ }
    listeners.forEach(function (fn) { fn(state); });
  }

  function count(no) { return state.counts[no] || 0; }
  function collected() { return Object.keys(state.counts).filter(function (k) { return state.counts[k] > 0; }).length; }

  /* Record one simulated pull. Returns { count, isNew, pullNo }. */
  function addPull(no) {
    state.pulls += 1;
    var isNew = !count(no);
    state.counts[no] = count(no) + 1;
    if (isNew && state.fresh.indexOf(no) < 0) state.fresh.push(no);
    save();
    return { count: state.counts[no], isNew: isNew, pullNo: state.pulls };
  }

  function revealAll(nos) {
    nos.forEach(function (no) {
      if (!count(no)) { state.counts[no] = 1; if (state.fresh.indexOf(no) < 0) state.fresh.push(no); }
    });
    save();
  }

  function resetAll() { state = blank(); save(); }

  function seen(no) {
    var i = state.fresh.indexOf(no);
    if (i >= 0) { state.fresh.splice(i, 1); save(); }
  }

  function isFresh(no) { return state.fresh.indexOf(no) >= 0; }

  return {
    count: count, collected: collected, addPull: addPull, revealAll: revealAll, resetAll: resetAll,
    seen: seen, isFresh: isFresh,
    pulls: function () { return state.pulls; },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
