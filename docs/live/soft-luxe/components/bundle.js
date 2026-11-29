/* Soft Luxe bundle: window.SoftLuxe = { init, palette, Prism }. Classic script, no dependencies. */
(function () {
/* Soft Luxe palette engine. Shared by the token build (Node) and the Prism control panel (browser). */
function makeCore() {
  var RAD = Math.PI / 180;
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lin(L, C, h) {
    var a = C * Math.cos(h * RAD), b = C * Math.sin(h * RAD);
    var l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    var m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    var s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ];
  }
  function inG(L, C, h) {
    var r = lin(L, C, h);
    return r[0] >= -0.0004 && r[0] <= 1.0004 && r[1] >= -0.0004 && r[1] <= 1.0004 && r[2] >= -0.0004 && r[2] <= 1.0004;
  }
  /* A colour is stored rounded and inside sRGB, so the contrast computed here is the contrast that renders. */
  function col(L, C, h) {
    L = Math.round(clamp(L, 0, 1) * 1000) / 1000;
    h = Math.round((((h % 360) + 360) % 360) * 10) / 10;
    C = Math.max(0, C);
    if (!inG(L, C, h)) {
      var lo = 0, hi = C;
      for (var i = 0; i < 22; i++) { var mid = (lo + hi) / 2; if (inG(L, mid, h)) lo = mid; else hi = mid; }
      C = lo;
    }
    C = Math.floor(C * 10000) / 10000;
    return { l: L, c: C, h: h };
  }
  function srgb8(c) {
    return lin(c.l, c.c, c.h).map(function (v) {
      v = clamp(v, 0, 1);
      v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
      return Math.round(v * 255);
    });
  }
  function lum8(r) {
    var f = function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r[0]) + 0.7152 * f(r[1]) + 0.0722 * f(r[2]);
  }
  function lum(c) { return lum8(srgb8(c)); }
  function crL(x, y) { return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function cr(a, b) { return crL(lum(a), lum(b)); }
  /* Luminance of colour c at alpha a laid over ground g, blended the way a browser blends. */
  function over(c, a, g) {
    var x = srgb8(c), y = srgb8(g);
    return lum8([0, 1, 2].map(function (i) { return Math.round(x[i] * a + y[i] * (1 - a)); }));
  }
  function css(c) { return 'oklch(' + c.l + ' ' + c.c + ' ' + c.h + ')'; }
  function rgba(c, a) { var r = srgb8(c); return 'rgba(' + r[0] + ', ' + r[1] + ', ' + r[2] + ', ' + a + ')'; }
  /* Walk lightness one way until the colour clears the target against every ground. */
  function solve(L, C, h, grounds, target, dir) {
    var t = target + 0.06;
    for (var i = 0; i < 300; i++) {
      var k = col(L, C, h), ok = true;
      for (var g = 0; g < grounds.length; g++) if (cr(k, grounds[g]) < t) { ok = false; break; }
      if (ok) return k;
      L += dir * 0.004;
      if (L < 0 || L > 1) break;
    }
    return col(dir > 0 ? 1 : 0, 0, h);
  }
  function hueDelta(from, to) { return ((to - from + 540) % 360) - 180; }

  var CREAM = 80;
  var MODES = {
    light: {
      dir: -1, centre: [0.94, 0.026], rim: [0.82, 0.034], s: [0.978, 0.962, 0.946], sc: [0.012, 0.016, 0.020],
      text: 0.25, sec: 0.42, mut: 0.54, tc: 0.022, border: 0.86, bs: 0.66, ink: 0.48, inkC: 1,
      soft: 0.925, softC: 0.034, onSoft: 0.40, onSoftC: 0.9, focus: 0.48,
      rimL: 0.60, rimCtl: 0.42, glint: [0.995, 0.95, 0.40], shade: [0.32, 0.045], sa: [0.10, 0.14],
      fill: { panel: 1, section: 2, card: 0, control: 0 }, bar: -0.014
    },
    dark: {
      dir: 1, centre: [0.25, 0.014], rim: [0.13, 0.012], s: [0.27, 0.30, 0.33], sc: [0.012, 0.013, 0.014],
      text: 0.95, sec: 0.84, mut: 0.73, tc: 0.014, border: 0.37, bs: 0.56, ink: 0.76, inkC: 0.85,
      soft: 0.34, softC: 0.05, onSoft: 0.90, onSoftC: 0.5, focus: 0.80,
      rimL: 0.80, rimCtl: 0.84, glint: [0.97, 0.60, 0.22], shade: [0.0, 0.0], sa: [0.38, 0.46],
      fill: { panel: 0, section: 0, card: 1, control: 2 }, bar: 0.03
    },
    hybrid: {
      dir: 1, centre: [0.44, 0.024], rim: [0.32, 0.022], s: [0.34, 0.365, 0.39], sc: [0.018, 0.019, 0.020],
      text: 0.975, sec: 0.90, mut: 0.80, tc: 0.012, border: 0.46, bs: 0.64, ink: 0.84, inkC: 0.7,
      soft: 0.44, softC: 0.055, onSoft: 0.94, onSoftC: 0.4, focus: 0.88,
      rimL: 0.84, rimCtl: 0.88, glint: [0.98, 0.65, 0.25], shade: [0.12, 0.03], sa: [0.24, 0.32],
      fill: { panel: 0, section: 0, card: 1, control: 2 }, bar: 0.028
    }
  };
  var MIX = { analogous: 30, split: 150, complement: 180 };

  var SWATCHES = [
    { id: 'royal-default', name: 'Royal Default', l: 0.50, c: 0.18, h: 263 },
    { id: 'navy-blue', name: 'Navy Blue', l: 0.25, c: 0.12, h: 250 },
    { id: 'plum-noir', name: 'Plum Noir', l: 0.38, c: 0.16, h: 320 },
    { id: 'cyber-cyan', name: 'Cyber Cyan', l: 0.72, c: 0.20, h: 195 },
    { id: 'cyber-magenta', name: 'Cyber Magenta', l: 0.62, c: 0.30, h: 350 },
    { id: 'acid-lime', name: 'Acid Lime', l: 0.82, c: 0.22, h: 130 },
    { id: 'hot-coral', name: 'Hot Coral', l: 0.68, c: 0.22, h: 25 },
    { id: 'sage-pastel', name: 'Sage Pastel', l: 0.78, c: 0.06, h: 150 },
    { id: 'desert-adobe', name: 'Desert Adobe', l: 0.62, c: 0.08, h: 55 },
    { id: 'forest-moss', name: 'Forest Moss', l: 0.50, c: 0.07, h: 142 },
    { id: 'purple-magenta', name: 'Purple & Magenta', l: 0.45, c: 0.22, h: 320 },
    { id: 'emerald-gold', name: 'Emerald & Gold', l: 0.60, c: 0.16, h: 117 }
  ];
  /* Fixed schemes. primary, accent and the optional semantic overrides are [chroma, hue]; chips paint the chip. */
  var PALETTES = [
    { id: 'royal-gold', name: 'Royal & Gold', primary: [0.15, 263], accent: [0.12, 88], success: [0.11, 160], danger: [0.15, 15],
      chips: ['oklch(0.50 0.19 263)', 'oklch(0.99 0 0)', 'oklch(0.82 0.15 88)', 'oklch(0.27 0.09 262)', 'oklch(0.62 0.15 160)', 'oklch(0.50 0.20 15)'] },
    { id: 'charcoal-noir', name: 'Charcoal Noir', primary: [0.010, 260], accent: [0.15, 20], danger: [0.15, 20],
      chips: ['oklch(0.16 0.005 260)', 'oklch(0.32 0.008 260)', 'oklch(0.55 0.008 260)', 'oklch(0.75 0.006 260)', 'oklch(0.50 0.20 20)'] },
    { id: 'pride', name: 'Pride', primary: [0.15, 300], accent: [0.12, 350], success: [0.12, 145], warning: [0.13, 95], danger: [0.16, 27],
      chips: ['oklch(0.60 0.23 27)', 'oklch(0.75 0.17 60)', 'oklch(0.90 0.18 100)', 'oklch(0.62 0.18 145)', 'oklch(0.52 0.19 262)', 'oklch(0.48 0.19 305)', 'oklch(0.82 0.08 225)', 'oklch(0.82 0.09 350)', 'oklch(0.99 0 0)'] },
    { id: 'halloween', name: 'Halloween', primary: [0.13, 55], accent: [0.11, 305], danger: [0.12, 10],
      chips: ['oklch(0.15 0.01 60)', 'oklch(0.35 0.06 55)', 'oklch(0.70 0.17 55)', 'oklch(0.30 0.12 305)', 'oklch(0.36 0.12 10)'] },
    { id: 'christmas', name: 'Christmas', primary: [0.11, 150], accent: [0.15, 27], warning: [0.12, 88], danger: [0.16, 27],
      chips: ['oklch(0.45 0.13 150)', 'oklch(0.55 0.21 27)', 'oklch(0.99 0 0)', 'oklch(0.82 0.15 88)'] },
    { id: 'patriotic', name: 'Patriotic', primary: [0.14, 262], accent: [0.16, 27], danger: [0.16, 27],
      chips: ['oklch(0.55 0.21 27)', 'oklch(0.99 0 0)', 'oklch(0.52 0.18 262)', 'oklch(0.27 0.09 262)'] },
    { id: 'lavender-spring', name: 'Lavender Spring', primary: [0.08, 300], accent: [0.08, 150],
      chips: ['oklch(0.88 0.06 300)', 'oklch(0.80 0.09 300)', 'oklch(0.90 0.07 150)', 'oklch(0.92 0.07 95)', 'oklch(0.88 0.06 10)'] }
  ];
  var DEFAULTS = { mode: 'system', mix: 'analogous', hue: 263, contrast: 'AA', chroma: 1, swatch: 'royal-default', palette: null };

  /* generate({mode: light|dark|hybrid, mix, hue, contrast, chroma, palette}) returns every colour and shadow value. */
  function generate(s) {
    var M = MODES[s.mode] || MODES.light, dir = M.dir, light = dir < 0;
    var P = null;
    if (s.palette) for (var pi = 0; pi < PALETTES.length; pi++) if (PALETTES[pi].id === s.palette) P = PALETTES[pi];
    var k = P ? 1 : clamp(s.chroma || 1, 0.2, 2);
    var H = P ? P.primary[1] : s.hue;
    var pc = P ? P.primary[0] : 0.18 * 0.7 * k;
    var AH = P ? P.accent[1] : H + (MIX[s.mix] || 30);
    var ac = P ? P.accent[0] : pc * 0.95;
    var AAA = s.contrast === 'AAA', body = AAA ? 7 : 4.5, large = AAA ? 4.5 : 3;
    var O = {}, raw = {};
    function put(name, c) { raw[name] = c; O[name] = css(c); return c; }

    /* Grounds: the cream studio and the panes. In the light-text modes a ground too bright for the target is lowered. */
    var extreme = light ? col(0.15, 0.02, H) : col(0.99, 0.004, CREAM);
    function ground(L, C) {
      var g = col(L, C, CREAM);
      for (var i = 0; i < 80 && cr(extreme, g) < body + 0.12; i++) { L += light ? 0.005 : -0.005; g = col(L, C, CREAM); }
      return g;
    }
    var centre = put('env-centre', ground(M.centre[0], M.centre[1]));
    var rimEnv = put('env-edge', col(Math.min(M.rim[0], centre.l - 0.11), M.rim[1], CREAM));
    put('bg', centre);
    var S = [0, 1, 2].map(function (i) { return put('surface-' + (i + 1), ground(M.s[i], M.sc[i])); });
    var faces = S.slice(), alias = {};
    ['panel', 'section', 'card', 'control'].forEach(function (m) {
      var f = S[M.fill[m]];
      alias[m + '-fill'] = 'surface-' + (M.fill[m] + 1);
      faces.push(put(m + '-fill-low', col(f.l - 0.02, f.c, CREAM)));
    });
    var pf = S[M.fill.panel];
    faces.push(put('titlebar-fill', col(pf.l + M.bar, pf.c + 0.004, CREAM)));
    faces.push(put('titlebar-fill-low', col(pf.l + M.bar - 0.02, pf.c + 0.004, CREAM)));
    var all = faces.concat([centre, rimEnv]);

    put('text', solve(M.text, M.tc, H, all, body, dir));
    put('text-secondary', solve(M.sec, M.tc, H, all, body, dir));
    put('text-muted', solve(M.mut, M.tc, H, faces, body, dir));
    put('border', col(M.border, 0.018, CREAM));
    put('border-strong', solve(M.bs, 0.02, CREAM, faces, large, dir));

    /* The rim: accent tinted at alpha 0.5. On controls it is solved so the line that renders clears the edge target. */
    O['rim'] = rgba(col(M.rimL, ac * 0.9, AH), 0.5);
    var ctl = null, ctlA = 0.5, alphas = [0.5, 0.65, 0.8, 1];
    for (var ai = 0; ai < alphas.length && !ctl; ai++) {
      var L = M.rimCtl;
      for (var i = 0; i < 260 && L >= 0 && L <= 1; i++, L += dir * 0.004) {
        var c = col(L, ac * 0.6, AH), ok = true;
        for (var f = 0; f < faces.length; f++) if (crL(over(c, alphas[ai], faces[f]), lum(faces[f])) < large + 0.06) { ok = false; break; }
        if (ok) { ctl = c; ctlA = alphas[ai]; break; }
      }
    }
    if (!ctl) { ctl = col(light ? 0 : 1, 0, AH); ctlA = 1; }
    O['rim-control'] = rgba(ctl, ctlA);
    var gl = col(M.glint[0], 0.02, AH);
    O['glint'] = rgba(gl, M.glint[1]);
    O['glint-low'] = rgba(gl, M.glint[2]);

    /* Primary always carries white text, so its brightest stop is the one that is solved. */
    var onP = put('on-primary', col(0.99, 0.008, CREAM));
    var bright = put('primary-bright', solve(light ? 0.57 : 0.59, pc, H, [onP], body, -1));
    var primary = put('primary', col(bright.l - 0.045, pc, H));
    put('primary-strong', col(bright.l - 0.105, pc, H));
    alias['on-primary-strong'] = 'on-primary';
    var softK = clamp(pc / 0.126, 0.3, 1.5);
    var soft = put('primary-soft', col(M.soft, M.softC * softK, H));
    put('on-primary-soft', solve(M.onSoft, pc * M.onSoftC, H, [soft], body, dir));
    put('primary-ink', solve(M.ink, pc * M.inkC, H, faces, body, dir));

    function fill(name, C, h, startL) {
      h = ((h % 360) + 360) % 360;
      var yellow = h >= 45 && h <= 125, ink, fl;
      if (yellow) { ink = col(0.22, 0.04, h); fl = solve(0.80, C, h, [ink], body, 1); }
      else { ink = col(0.99, 0.008, CREAM); fl = solve(startL, C, h, [ink], body, -1); }
      put(name, fl); put('on-' + name, ink);
      put(name + '-ink', solve(M.ink, C * M.inkC, h, faces, body, dir));
    }
    fill('accent', ac, AH, light ? 0.57 : 0.59);
    function lean(base) { return base + clamp(hueDelta(base, H) * 0.08, -8, 8); }
    var sC = P && P.success, wC = P && P.warning, dC = P && P.danger;
    fill('success', sC ? sC[0] : 0.11, sC ? sC[1] : lean(145), 0.56);
    fill('warning', wC ? wC[0] : 0.12, wC ? wC[1] : lean(75), 0.56);
    fill('danger', dC ? dC[0] : 0.15, dC ? dC[1] : lean(27), 0.56);

    put('focus', solve(M.focus, light ? Math.max(pc, 0.06) : Math.min(pc, 0.10), H, all, large, dir));
    O['scrim'] = rgba(col(0.16, 0.02, CREAM), 0.5);
    alias['panel-edge'] = 'rim'; alias['section-edge'] = 'rim'; alias['card-edge'] = 'rim'; alias['control-edge'] = 'rim-control'; alias['titlebar-edge'] = 'border';
    alias['panel-highlight'] = 'glint'; alias['section-highlight'] = 'glint-low'; alias['card-highlight'] = 'glint'; alias['control-highlight'] = 'glint'; alias['titlebar-highlight'] = 'glint-low';
    alias['well-fill'] = 'surface-1'; alias['tooltip-fill'] = 'text'; alias['tooltip-text'] = 'surface-1';

    /* Shadows: deep and soft, 24px and 56px blurs at low alpha. They carry the edge; the rim only glints. */
    var shade = col(M.shade[0], M.shade[1], H), a = M.sa;
    function r2(v) { return Math.round(v * 100) / 100; }
    var SH = {
      'shadow-panel': '0 10px 24px ' + rgba(shade, a[0]) + ', 0 28px 56px ' + rgba(shade, a[1]),
      'shadow-card': '0 6px 24px ' + rgba(shade, r2(a[0] * 0.8)) + ', 0 18px 56px ' + rgba(shade, r2(a[1] * 0.7)),
      'shadow-control': '0 2px 8px ' + rgba(shade, a[0]) + ', 0 8px 24px ' + rgba(shade, r2(a[1] * 0.6)),
      'shadow-titlebar': '0 8px 16px -10px ' + rgba(shade, r2(a[1] * 1.2)),
      'shadow-pressed': 'inset 0 2px 6px ' + rgba(shade, r2(a[1] * 1.3))
    };
    return { color: O, alias: alias, shadow: SH, raw: raw, meta: { body: body, large: large, faces: faces, all: all, ctl: ctl, ctlA: ctlA } };
  }

  return { generate: generate, col: col, cr: cr, crL: crL, over: over, lum: lum, css: css, SWATCHES: SWATCHES, PALETTES: PALETTES, DEFAULTS: DEFAULTS, MIX: MIX };
}

/* Soft Luxe runtime: the Prism control panel and the few behaviours the components need. */
(function () {
  var core = makeCore();
  var KEY = 'prism:soft-luxe';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var MODES = [['light', 'Light'], ['dark', 'Dark'], ['hybrid', 'Hybrid'], ['system', 'System']];
  var MIXES = [['analogous', 'Analogous'], ['split', 'Split-comp'], ['complement', 'Complement']];
  var CONS = [['AA', 'AA'], ['AAA', 'AAA']];

  function defaults() { var d = {}; for (var k in core.DEFAULTS) d[k] = core.DEFAULTS[k]; return d; }
  function has(list, v) { for (var i = 0; i < list.length; i++) if (list[i][0] === v) return true; return false; }
  function clean(s) {
    var d = defaults();
    if (!s || typeof s !== 'object') return d;
    if (has(MODES, s.mode)) d.mode = s.mode;
    if (has(MIXES, s.mix)) d.mix = s.mix;
    if (has(CONS, s.contrast)) d.contrast = s.contrast;
    var h = Math.round(Number(s.hue)); if (h >= 0 && h <= 360) d.hue = h;
    var c = Number(s.chroma); if (c > 0 && c < 3) d.chroma = c;
    d.swatch = null; d.palette = null;
    core.SWATCHES.forEach(function (w) { if (w.id === s.swatch) d.swatch = w.id; });
    core.PALETTES.forEach(function (p) { if (p.id === s.palette) d.palette = p.id; });
    return d;
  }
  function load() { try { return clean(JSON.parse(window.localStorage.getItem(KEY))); } catch (e) { return defaults(); } }
  function save(s) { try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage is a convenience only */ } }
  function resolved(s) { return s.mode === 'system' ? (mq && mq.matches ? 'dark' : 'light') : s.mode; }

  /* Regenerate the whole palette and write it to the root element as custom properties. */
  function apply(s) {
    var mode = resolved(s);
    var g = core.generate({ mode: mode, mix: s.mix, hue: s.hue, contrast: s.contrast, chroma: s.chroma, palette: s.palette });
    var k, st = root.style;
    for (k in g.color) st.setProperty('--' + k, g.color[k]);
    for (k in g.alias) st.setProperty('--' + k, g.color[g.alias[k]]);
    for (k in g.shadow) st.setProperty('--' + k, g.shadow[k]);
    root.setAttribute('data-theme', mode);
    st.colorScheme = mode === 'light' ? 'light' : 'dark';
    return g;
  }

  var state = null, ui = null;
  function restore() { state = load(); apply(state); return state; }
  function commit() { apply(state); save(state); if (ui) ui.sync(); }

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function svgGlyph() {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '22'); s.setAttribute('height', '22'); s.setAttribute('aria-hidden', 'true');
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.6'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('stroke-linecap', 'round');
    var p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M12 3.5 21 20H3Z'); s.appendChild(p);
    var a = document.createElementNS(ns, 'path'); a.setAttribute('d', 'M9.6 12.4h4.8'); s.appendChild(a);
    var b = document.createElementNS(ns, 'path'); b.setAttribute('d', 'M8 16.2h8'); b.setAttribute('opacity', '0.45'); s.appendChild(b);
    return s;
  }
  /* A segmented radio group: arrow keys move, the selected segment is the only tab stop. */
  function segmented(label, options, get, set) {
    var g = el('div', 'sl-seg prism-seg'); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', label);
    var btns = options.map(function (o) {
      var b = el('button', 'sl-seg-item', o[1]); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.value = o[0];
      b.addEventListener('click', function () { set(o[0]); });
      g.appendChild(b); return b;
    });
    g.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var i = btns.indexOf(document.activeElement); if (i < 0) i = 0;
      var n = btns[(i + d + btns.length) % btns.length]; n.focus(); set(n.dataset.value);
    });
    g.sync = function () {
      btns.forEach(function (b) { var on = b.dataset.value === get(); b.setAttribute('aria-checked', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    };
    return g;
  }
  function section(label, right) {
    var s = el('section', 'prism-section'), head = el('div', 'prism-row');
    head.appendChild(el('span', 'prism-label', label));
    if (right) head.appendChild(right);
    s.appendChild(head);
    return s;
  }

  function mount() {
    if (ui) return ui;
    if (!state) restore();
    var wrap = el('div', 'prism');
    var trigger = el('button', 'prism-trigger'); trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Open Prism control panel'); trigger.setAttribute('aria-expanded', 'false');
    trigger.appendChild(svgGlyph());
    var panel = el('div', 'prism-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Prism control panel'); panel.dataset.open = 'false';
    var scroll = el('div', 'prism-scroll');
    var header = el('header', 'prism-header');
    header.appendChild(el('span', 'prism-title', 'Prism')); header.appendChild(el('span', 'prism-sub', 'Soft Luxe'));
    scroll.appendChild(header);

    var modeSeg = segmented('Mode', MODES, function () { return state.mode; }, function (v) { state.mode = v; commit(); });
    var sMode = section('Mode'); sMode.appendChild(modeSeg); scroll.appendChild(sMode);

    var mixSeg = segmented('Mixing model', MIXES, function () { return state.mix; }, function (v) { if (state.palette) return; state.mix = v; commit(); });
    var sMix = section('Mixing model'); sMix.appendChild(mixSeg); scroll.appendChild(sMix);

    var readout = el('span', 'prism-readout');
    var sHue = section('Hue', readout);
    var hue = el('input', 'prism-hue'); hue.type = 'range'; hue.min = '0'; hue.max = '360'; hue.step = '1'; hue.setAttribute('aria-label', 'Hue');
    hue.addEventListener('input', function () { readout.textContent = hue.value + '°'; });
    hue.addEventListener('change', function () {
      if (state.palette) return;
      state.hue = Number(hue.value);
      var keep = null; core.SWATCHES.forEach(function (w) { if (w.id === state.swatch && w.h === state.hue) keep = w.id; });
      state.swatch = keep; commit();
    });
    sHue.appendChild(hue); scroll.appendChild(sHue);

    var conSeg = segmented('Contrast', CONS, function () { return state.contrast; }, function (v) { state.contrast = v; commit(); });
    var sCon = section('Contrast'); sCon.appendChild(conSeg); scroll.appendChild(sCon);

    function chips(label, items, paint, pick, isOn) {
      var s = section(label), row = el('div', 'prism-chips'), list = [];
      items.forEach(function (it) {
        var b = el('button', 'prism-chip'); b.type = 'button'; b.title = it.name; b.setAttribute('aria-label', it.name); b.setAttribute('aria-pressed', 'false');
        b.style.background = paint(it);
        b.addEventListener('click', function () { pick(it); });
        row.appendChild(b); list.push([b, it]);
      });
      s.appendChild(row);
      s.sync = function () { list.forEach(function (p) { p[0].setAttribute('aria-pressed', isOn(p[1]) ? 'true' : 'false'); }); };
      return s;
    }
    var sSw = chips('Swatches (hue + mixing model)', core.SWATCHES,
      function (w) { return 'oklch(' + w.l + ' ' + w.c + ' ' + w.h + ')'; },
      function (w) { state.palette = null; state.swatch = w.id; state.hue = w.h; state.chroma = w.c / 0.18; commit(); },
      function (w) { return !state.palette && state.swatch === w.id; });
    scroll.appendChild(sSw);
    var sPal = chips('Palettes (fixed schemes)', core.PALETTES,
      function (p) { return 'linear-gradient(135deg, ' + p.chips.join(', ') + ')'; },
      function (p) { state.palette = p.id; state.swatch = null; commit(); },
      function (p) { return state.palette === p.id; });
    scroll.appendChild(sPal);

    var footer = el('footer', 'prism-footer');
    var reset = el('button', 'sl-btn prism-reset', 'Reset to defaults'); reset.type = 'button';
    reset.addEventListener('click', function () { state = defaults(); commit(); });
    footer.appendChild(reset); scroll.appendChild(footer);
    panel.appendChild(scroll); wrap.appendChild(panel); wrap.appendChild(trigger);

    function open(v) {
      panel.dataset.open = v ? 'true' : 'false';
      trigger.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v) { var first = panel.querySelector('[aria-checked="true"]'); if (first) first.focus({ preventScroll: true }); }
    }
    function isOpen() { return panel.dataset.open === 'true'; }
    trigger.addEventListener('click', function () { open(!isOpen()); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { open(false); trigger.focus(); } });
    document.addEventListener('pointerdown', function (e) { if (isOpen() && !wrap.contains(e.target)) open(false); });
    if (mq) {
      var onScheme = function () { if (state.mode === 'system') { apply(state); } };
      if (mq.addEventListener) mq.addEventListener('change', onScheme); else if (mq.addListener) mq.addListener(onScheme);
    }
    ui = {
      root: wrap, open: open,
      sync: function () {
        modeSeg.sync(); mixSeg.sync(); conSeg.sync(); sSw.sync(); sPal.sync();
        hue.value = String(state.hue); readout.textContent = state.hue + '°';
        var locked = !!state.palette;
        [sMix, sHue].forEach(function (s) { s.classList.toggle('is-locked', locked); if (locked) s.setAttribute('inert', ''); else s.removeAttribute('inert'); });
      }
    };
    ui.sync();
    (document.body || root).appendChild(wrap);
    return ui;
  }

  /* Component behaviours: tabs, segmented controls and the slider fill. Markup carries the rest. */
  function init(scope) {
    scope = scope || document;
    Array.prototype.forEach.call(scope.querySelectorAll('.sl-range'), function (r) {
      var paint = function () { var min = Number(r.min || 0), max = Number(r.max || 100); r.style.setProperty('--pct', ((Number(r.value) - min) / (max - min) * 100) + '%'); };
      r.addEventListener('input', paint); paint();
    });
    function roving(group, itemSel, attr, after) {
      var items = Array.prototype.slice.call(group.querySelectorAll(itemSel)).filter(function (i) { return !i.disabled; });
      function pick(it) {
        items.forEach(function (i) { var on = i === it; i.setAttribute(attr, on ? 'true' : 'false'); i.tabIndex = on ? 0 : -1; });
        if (after) after(it);
      }
      items.forEach(function (i) { i.addEventListener('click', function () { pick(i); }); i.tabIndex = i.getAttribute(attr) === 'true' ? 0 : -1; });
      group.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        e.preventDefault(); var n = items[(items.indexOf(document.activeElement) + d + items.length) % items.length]; n.focus(); pick(n);
      });
    }
    Array.prototype.forEach.call(scope.querySelectorAll('.sl-seg[data-auto]'), function (g) { roving(g, '.sl-seg-item', 'aria-checked'); });
    Array.prototype.forEach.call(scope.querySelectorAll('.sl-tabs[data-auto]'), function (g) {
      roving(g, '.sl-tab', 'aria-selected', function (tab) {
        var host = g.parentNode; if (!host) return;
        Array.prototype.forEach.call(host.querySelectorAll('.sl-tabpanel'), function (p) { p.hidden = p.id !== tab.getAttribute('aria-controls'); });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(document); }); else init(document);

  window.SoftLuxe = {
    init: init,
    palette: core,
    Prism: { mount: mount, restore: restore, apply: apply, getState: function () { return state ? clean(state) : load(); }, storageKey: KEY }
  };
})();

})();
