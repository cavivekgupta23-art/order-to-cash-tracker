// A small stand-in for the dashboard runtime the page was first built on.
// It loads the sample files in data/, runs the calculations the page declares
// with dash.calc, and calls each dash.draw function for its marked elements.
window.dash = (() => {
  const FILES = ['customers', 'orders', 'invoices', 'line_items', 'issues', 'followups', 'settings'];
  const raw = {};
  const calcs = {};
  const cache = {};
  const draws = {};
  let state = 'loading';

  const data = (id) => {
    if (state === 'loading') return { status: 'loading' };
    if (state === 'error') return { status: 'error' };
    if (id in raw) return { status: 'ok', data: raw[id] };
    const c = calcs[id];
    if (!c) return { status: 'error' };
    if (!(id in cache)) {
      const inputs = c.inputs.map((i) => data(i));
      if (inputs.some((d) => d.status !== 'ok')) return { status: 'error' };
      try {
        cache[id] = c.fn(...inputs.map((d) => d.data));
      } catch (e) {
        console.error('calc ' + id, e);
        return { status: 'error' };
      }
    }
    return { status: 'ok', data: cache[id] };
  };

  const run = (name) => {
    if (!draws[name]) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
      try { draws[name](el); } catch (e) { console.error('draw ' + name, e); }
    });
  };
  const runAll = () => Object.keys(draws).forEach(run);

  const start = async () => {
    runAll();
    try {
      const loaded = await Promise.all(FILES.map((f) => fetch('data/' + f + '.json').then((r) => {
        if (!r.ok) throw new Error(f + ': ' + r.status);
        return r.json();
      })));
      FILES.forEach((f, i) => { raw[f] = loaded[i]; });
      state = 'ok';
    } catch (e) {
      console.error(e);
      state = 'error';
    }
    runAll();
    let timer;
    window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(runAll, 150); });
    // Charts in a hidden tab have no width until the tab is opened.
    document.querySelectorAll('.tf-tab, [data-goto]').forEach((b) => b.addEventListener('click', () => setTimeout(runAll, 0)));
  };

  return {
    calc: (id, def) => { calcs[id] = def; },
    data,
    draw: (name, fn) => { if (fn) draws[name] = fn; else run(name); },
    setLink: (id) => history.replaceState(null, '', '#' + id),
    colors: ['#3b6fb6', '#c9772b', '#4d9a7a', '#8a63b8', '#b8506a', '#7a8794'],
    start,
  };
})();
