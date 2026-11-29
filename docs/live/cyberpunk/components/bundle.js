/* @ds-bundle: {"format":4,"namespace":"Cyberpunk","components":[{"name":"Button"},{"name":"TextInput"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Slider"},{"name":"SegmentedControl"},{"name":"Tabs"},{"name":"Card"},{"name":"Panel"},{"name":"Section"},{"name":"NavBar"},{"name":"ListRow"},{"name":"Badge"},{"name":"Tooltip"},{"name":"Dialog"},{"name":"Toast"},{"name":"Table"},{"name":"Prism"}]} */
(function () {
/* Cyberpunk palette engine. One dark scale: a cool night ground, neon derived from
   the brand hue at the family's highest chroma, accent at hue + mixing offset. */
var CPEngine = (function () {
  'use strict';

  var KEY = 'cyberpunk.prism.v1';
  var DEFAULTS = { mode: 'dark', mix: 'split', hue: 263, contrast: 'AA', chroma: 0.18, swatch: 'royal-default', palette: null };
  var MIX = { analogous: 30, split: 150, complement: 180 };
  var BASE_CHROMA = 0.18, STD = 0.14, BOOST = 1.8, WARM_POLE = 55;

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
  /* Fixed schemes: stops paint the chip; primary and accent drive the roles.
     The accent still passes through the gold pull, so the trim stays gold. */
  var PALETTES = [
    { id: 'royal-gold', name: 'Royal & Gold', stops: [[0.45, 0.19, 264], [0.99, 0, 0], [0.80, 0.15, 85], [0.27, 0.10, 262], [0.58, 0.14, 160], [0.50, 0.20, 15]], primary: [0.45, 0.19, 264], accent: [0.80, 0.15, 85] },
    { id: 'charcoal-noir', name: 'Charcoal Noir', stops: [[0.18, 0.005, 260], [0.32, 0.01, 260], [0.62, 0.01, 260], [0.80, 0.008, 260], [0.52, 0.21, 22]], primary: [0.40, 0.02, 260], accent: [0.52, 0.21, 22] },
    { id: 'pride', name: 'Pride', stops: [[0.62, 0.23, 29], [0.75, 0.18, 60], [0.90, 0.18, 100], [0.62, 0.18, 145], [0.52, 0.18, 260], [0.48, 0.20, 310], [0.80, 0.09, 225], [0.82, 0.08, 350], [0.99, 0, 0]], primary: [0.48, 0.20, 310], accent: [0.80, 0.12, 225] },
    { id: 'halloween', name: 'Halloween', stops: [[0.18, 0.01, 300], [0.40, 0.07, 55], [0.70, 0.18, 50], [0.35, 0.13, 305], [0.38, 0.13, 15]], primary: [0.35, 0.13, 305], accent: [0.70, 0.18, 50] },
    { id: 'christmas', name: 'Christmas', stops: [[0.45, 0.12, 150], [0.52, 0.20, 25], [0.99, 0, 0], [0.80, 0.14, 85]], primary: [0.45, 0.12, 150], accent: [0.52, 0.20, 25] },
    { id: 'patriotic', name: 'Patriotic', stops: [[0.53, 0.21, 25], [0.99, 0, 0], [0.48, 0.17, 262], [0.28, 0.10, 262]], primary: [0.48, 0.17, 262], accent: [0.53, 0.21, 25] },
    { id: 'lavender-spring', name: 'Lavender Spring', stops: [[0.86, 0.06, 300], [0.88, 0.07, 165], [0.93, 0.07, 95], [0.86, 0.06, 10], [0.86, 0.06, 230]], primary: [0.55, 0.13, 300], accent: [0.70, 0.10, 165] }
  ];

  /* ---------- colour maths ---------- */
  function toLin(L, C, H) {
    var hr = H * Math.PI / 180, a = C * Math.cos(hr), b = C * Math.sin(hr);
    var l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  }
  function inGamut(L, C, H) { var c = toLin(L, C, H), e = 1e-4; return c[0] >= -e && c[0] <= 1 + e && c[1] >= -e && c[1] <= 1 + e && c[2] >= -e && c[2] <= 1 + e; }
  function clampC(L, C, H) {
    if (L <= 0 || L >= 1) return 0; if (inGamut(L, C, H)) return C;
    var lo = 0, hi = C; for (var i = 0; i < 22; i++) { var mid = (lo + hi) / 2; if (inGamut(L, mid, H)) lo = mid; else hi = mid; } return lo;
  }
  function norm(h) { return ((h % 360) + 360) % 360; }
  function col(L, C, H) { L = Math.max(0, Math.min(1, L)); H = norm(H); return { L: L, C: clampC(L, Math.max(0, C), H), H: H }; }
  function lum(c) { var r = toLin(c.L, c.C, c.H); function k(v) { return Math.max(0, Math.min(1, v)); } return 0.2126 * k(r[0]) + 0.7152 * k(r[1]) + 0.0722 * k(r[2]); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function minRatio(c, gs) { var m = 99; for (var i = 0; i < gs.length; i++) m = Math.min(m, ratio(c, gs[i])); return m; }
  function r3(n) { return Math.round(n * 1000) / 1000; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function str(c, alpha) { return 'oklch(' + r3(c.L) + ' ' + r3(c.C) + ' ' + r1(c.H) + (alpha != null ? ' / ' + alpha : '') + ')'; }
  function delta(from, to) { return ((to - from + 540) % 360) - 180; }
  function lean(fixed, brand, amt) { return norm(fixed + delta(fixed, brand) * amt); }
  /* "40 degrees cooler": step 40 degrees away from the warm pole (hue 55), i.e. toward blue */
  function cooler(h, deg) { var d = delta(h, WARM_POLE); return norm(h - (d >= 0 ? 1 : -1) * deg); }

  /* light text on dark grounds: walk L upward until target is met */
  function fitUp(H, C, grounds, target, start) {
    for (var L = start; L <= 0.995; L += 0.0025) { var c = col(L, C, H); if (minRatio(c, grounds) >= target) return { c: c, ok: true }; }
    var e = col(0.995, C, H); return { c: e, ok: minRatio(e, grounds) >= target };
  }
  /* a fill that carries text: nearest L to L0 with white (or ink) at target,
     and optionally its own edge at edgeT against the grounds */
  function fitFill(H, C, L0, grounds, edgeT, textT, prefer) {
    var white = col(0.985, 0.006, H), ink = col(0.15, 0.02, H), order = prefer === 'ink' ? [ink, white] : [white, ink];
    for (var d = 0; d <= 0.85; d += 0.0025) {
      var cands = d === 0 ? [L0] : [L0 - d, L0 + d];
      for (var j = 0; j < cands.length; j++) {
        var L = cands[j]; if (L < 0.12 || L > 0.97) continue;
        var c = col(L, C, H); if (edgeT && minRatio(c, grounds) < edgeT) continue;
        for (var k = 0; k < 2; k++) if (ratio(order[k], c) >= textT) return { c: c, on: order[k], ok: true };
      }
    }
    var f = col(L0, C, H); return { c: f, on: order[0], ok: false };
  }
  /* neon: the lightness that holds the most chroma while still meeting textT as
     text on the grounds and carrying ink at textT; ties go to the lighter */
  function neon(H, C, grounds, textT) {
    var ink = col(0.15, 0.02, H), best = null;
    for (var L = 0.5; L <= 0.92; L += 0.005) {
      var c = col(L, C, H);
      if (minRatio(c, grounds) < textT || ratio(ink, c) < textT) continue;
      if (!best || c.C > best.C + 0.002 || (Math.abs(c.C - best.C) <= 0.002 && c.L > best.L)) best = c;
    }
    return best ? { c: best, on: ink, ok: true } : fitFill(H, C, 0.74, grounds, textT, textT, 'ink');
  }
  function maxWhiteL(H, C, target) { var w = col(0.985, 0.006, H); for (var L = 0.9; L > 0.1; L -= 0.0025) if (ratio(w, col(L, C, H)) >= target) return L; return 0.1; }

  function axes(state) {
    var pal = null; for (var i = 0; i < PALETTES.length; i++) if (PALETTES[i].id === state.palette) pal = PALETTES[i];
    if (pal) return { H: pal.primary[2], pC: Math.max(pal.primary[1], 0.02) * BOOST, aH: pal.accent[2], aC: Math.max(pal.accent[1], 0.02) * BOOST, lvl: 1, pal: true };
    var lvl = (state.chroma || BASE_CHROMA) / BASE_CHROMA;
    return { H: norm(state.hue), pC: STD * BOOST * lvl, aH: norm(state.hue + (MIX[state.mix] || 150)), aC: STD * BOOST * lvl, lvl: lvl, pal: false };
  }

  /* metal: a brushed sheen cut from a soft tint. The brightest band is solved so
     the tint's text still meets textT over every stop; warm hues read as copper
     and bronze because the sheen raises their chroma, not just their lightness. */
  function metal(base, onText, C, textT) {
    var h = base.H, L0 = base.L, d = 0;
    for (var t = 0.22; t >= 0; t -= 0.005) { if (ratio(onText, col(L0 + t, C * 1.1, h)) >= textT + 0.05 && ratio(onText, col(L0 + t * 0.45, C, h)) >= textT + 0.05) { d = t; break; } }
    var stops = [col(L0 + d * 0.45, C, h), col(L0, C * 0.85, h), col(L0 + d, C * 1.1, h), col(Math.max(L0 - 0.03, 0.05), C * 0.8, h), col(L0 + d * 0.3, C, h)];
    var g = 'linear-gradient(165deg, ' + str(stops[0]) + ' 0%, ' + str(stops[1]) + ' 38%, ' + str(stops[2]) + ' 50%, ' + str(stops[3]) + ' 62%, ' + str(stops[4]) + ' 100%)';
    var lo = 99, hiStop = stops[0];
    for (var i = 0; i < stops.length; i++) { var r = ratio(onText, stops[i]); if (r < lo) { lo = r; hiStop = stops[i]; } }
    return { css: g, worst: hiStop, ok: lo >= textT };
  }

  function build(state) {
    var A = axes(state), T = state.contrast === 'AAA' ? { body: 7, edge: 4.5 } : { body: 4.5, edge: 3 };
    var gH = cooler(A.H, 40), gC = 0.032;
    var bg = col(0.12, gC, gH), surf = col(0.16, gC, gH), raised = col(0.20, gC, gH), sunken = col(0.09, gC, gH);
    var grounds = [bg, surf, raised, sunken];
    var text = fitUp(gH, 0.02, grounds, Math.max(T.body * 1.8, 12), 0.92);
    if (!text.ok) text = fitUp(gH, 0.02, grounds, T.body, 0.92);
    var text2 = fitUp(gH, 0.03, grounds, T.body + 2, 0.76);
    var text3 = fitUp(gH, 0.03, grounds, T.body, 0.6);
    /* neon: brand hue at the family's highest chroma; it is also read as text, so it meets body contrast */
    var P = neon(A.H, A.pC, grounds, T.body);
    var Pstrong = col(P.c.L + 0.06, P.c.C, A.H);
    var Psoft = col(0.24, Math.min(A.pC * 0.35, 0.09), A.H);
    var onPsoft = fitUp(A.H, Math.min(A.pC * 0.5, 0.12), [Psoft], T.body, 0.82);
    var Ac = neon(A.aH, A.aC, grounds, T.body);
    var Asoft = col(0.24, Math.min(A.aC * 0.35, 0.09), A.aH);
    var onAsoft = fitUp(A.aH, Math.min(A.aC * 0.5, 0.12), [Asoft], T.body, 0.82);
    var border = fitUp(A.H, Math.min(A.pC * 0.35, 0.09), [bg, surf, raised, sunken], T.edge, 0.42);
    var focus = fitUp(gH, 0.03, grounds, Math.max(T.edge, 7), 0.9);
    function tone(fixed, C) {
      var h = lean(fixed, A.H, 0.12);
      var f = fitFill(h, C, 0.76, grounds, T.body, T.body, 'ink');
      var soft = col(0.24, 0.06, h), os = fitUp(h, 0.1, [soft], T.body, 0.82);
      var m = metal(soft, os.c, Math.max(C * 0.5, 0.07), T.body);
      return { fill: f.c, on: f.on, soft: soft, onSoft: os.c, metal: m, ok: f.ok && os.ok && m.ok };
    }
    var S = tone(145, 0.2), W = tone(75, 0.18), D = tone(27, 0.22);
    var Pm = metal(Psoft, onPsoft.c, Math.max(Math.min(A.pC * 0.5, 0.12), 0.07), T.body);
    var Am = metal(Asoft, onAsoft.c, Math.max(Math.min(A.aC * 0.5, 0.12), 0.07), T.body);
    var Dstrong = col(D.fill.L + 0.05, D.fill.C, D.fill.H);
    var segTop = maxWhiteL(A.H, A.pC, T.body);
    var seg = [col(segTop, A.pC, A.H), col(segTop - 0.07, A.pC, A.H), col(segTop - 0.14, A.pC, A.H)];
    var white = col(0.985, 0.006, A.H);
    var shade = col(0.04, 0.02, gH);
    var p = function (a) { return str(P.c, a); }, ac = function (a) { return str(Ac.c, a); };
    var glow = '0 0 14px ' + p(0.55) + ', 0 0 32px ' + ac(0.25);
    var shadows = {
      'shadow-panel': glow,
      'shadow-card': 'none',
      'shadow-control': 'none',
      'shadow-control-hover': '0 0 10px ' + p(0.55) + ', 0 0 22px ' + ac(0.2),
      'shadow-control-pressed': 'inset 0 0 0 2px ' + str(shade, 0.6) + ', 0 0 6px ' + p(0.45),
      'shadow-well': 'inset 0 2px 0 ' + str(shade, 0.6),
      'shadow-titlebar': 'inset 0 -2px 0 ' + p(0.35),
      'shadow-float': glow + ', 0 18px 40px ' + str(shade, 0.6),
      'shadow-text-neon': '0 0 8px ' + p(0.6)
    };
    var c = {
      'bg': bg, 'surface': surf, 'surface-raised': raised, 'surface-sunken': sunken,
      'border': border.c, 'border-strong': P.c, 'card-line': Ac.c,
      'text': text.c, 'text-secondary': text2.c, 'text-muted': text3.c, 'link': P.c, 'focus': focus.c,
      'primary': P.c, 'primary-strong': Pstrong, 'primary-soft': Psoft, 'on-primary': P.on, 'on-primary-soft': onPsoft.c,
      'accent': Ac.c, 'on-accent': Ac.on, 'accent-soft': Asoft, 'on-accent-soft': onAsoft.c,
      'success': S.fill, 'on-success': S.on, 'success-soft': S.soft, 'on-success-soft': S.onSoft,
      'warning': W.fill, 'on-warning': W.on, 'warning-soft': W.soft, 'on-warning-soft': W.onSoft,
      'danger': D.fill, 'danger-strong': Dstrong, 'on-danger': D.on, 'danger-soft': D.soft, 'on-danger-soft': D.onSoft,
      'seg-bright': seg[0], 'seg-mid': seg[1], 'seg-deep': seg[2], 'on-seg': white, 'shade': shade,
      'primary-metal-band': Pm.worst, 'accent-metal-band': Am.worst, 'success-metal-band': S.metal.worst, 'warning-metal-band': W.metal.worst, 'danger-metal-band': D.metal.worst
    };
    var ok = Pm.ok && Am.ok && text.ok && text2.ok && text3.ok && P.ok && onPsoft.ok && Ac.ok && onAsoft.ok && border.ok && focus.ok && S.ok && W.ok && D.ok;
    var vars = {};
    for (var k in c) vars[k] = str(c[k]);
    for (var j in shadows) vars[j] = shadows[j];
    vars['scrim'] = str(shade, 0.7);
    vars['metal-primary'] = Pm.css; vars['metal-accent'] = Am.css; vars['metal-success'] = S.metal.css; vars['metal-warning'] = W.metal.css; vars['metal-danger'] = D.metal.css;
    vars['metal-sheen'] = 'inset 0 1px 0 oklch(1 0 0 / 0.22), inset 0 -1px 0 oklch(0 0 0 / 0.45)';
    vars['rule-line'] = p(0.1);
    vars['scanline'] = 'oklch(1 0 0 / 0.05)';
    vars['horizon-primary'] = p(0.42);
    vars['horizon-accent'] = ac(0.22);
    vars['material-panel-fill'] = vars['surface']; vars['material-panel-edge'] = vars['primary']; vars['material-panel-highlight'] = vars['accent'];
    vars['material-card-fill'] = vars['surface']; vars['material-card-edge'] = vars['card-line']; vars['material-card-highlight'] = vars['card-line'];
    vars['material-control-fill'] = vars['bg']; vars['material-control-edge'] = vars['primary']; vars['material-control-highlight'] = vars['primary'];
    vars['material-titlebar-fill'] = vars['surface-raised']; vars['material-titlebar-edge'] = vars['primary']; vars['material-titlebar-highlight'] = vars['primary'];
    return { vars: vars, colors: c, shadows: shadows, ok: ok, groundH: gH };
  }

  /* ---------- runtime ---------- */
  var listeners = [], current = null;
  function merge(s) { var o = {}; for (var k in DEFAULTS) o[k] = (s && s[k] !== undefined) ? s[k] : DEFAULTS[k]; o.mode = 'dark'; return o; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') return merge(s); } catch (e) {} return null; }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function apply(state) {
    if (typeof document === 'undefined') return;
    var b = build(state), root = document.documentElement;
    for (var k in b.vars) root.style.setProperty('--' + k, b.vars[k]);
    root.setAttribute('data-theme', 'dark'); root.setAttribute('data-cp-contrast', state.contrast); root.style.colorScheme = 'dark';
  }
  function set(next) { current = merge(next); apply(current); save(current); for (var i = 0; i < listeners.length; i++) try { listeners[i](current); } catch (e) {} return current; }
  function boot() { var s = load(); current = s || merge(DEFAULTS); if (s) apply(s); return current; }

  return {
    KEY: KEY, DEFAULTS: DEFAULTS, MIX: MIX, SWATCHES: SWATCHES, PALETTES: PALETTES,
    col: col, str: str, ratio: ratio, build: build,
    get: function () { return current || merge(DEFAULTS); }, set: set, boot: boot,
    reset: function () { return set(merge(DEFAULTS)); },
    subscribe: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }
  };
})();


window.CPEngine = CPEngine;
/* Cyberpunk React components (React 18 globals, no JSX). */
(function () {
  'use strict';
  var React = window.React, ReactDOM = window.ReactDOM;
  var h = React.createElement, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useId = React.useId || function () { var r = useRef('cm' + Math.random().toString(36).slice(2, 8)); return r.current; };
  var E = CPEngine;

  function cx() { var o = []; for (var i = 0; i < arguments.length; i++) if (arguments[i]) o.push(arguments[i]); return o.join(' '); }
  /* forced visual states for previews: hover | pressed | focus */
  function forced(state) { return state === 'hover' || state === 'pressed' || state === 'focus' ? 'is-' + state : ''; }
  function omit(p, keys) { var o = {}; for (var k in p) if (keys.indexOf(k) < 0) o[k] = p[k]; return o; }
  var STATES = ['rest', 'hover', 'pressed', 'focus', 'disabled', 'selected'];

  function StateGrid(p) {
    var states = p.states || STATES;
    return h('div', { className: 'cm-states' }, states.map(function (s) {
      return h('div', { className: 'cm-state', key: s },
        h('div', { style: { minHeight: p.minHeight || 0, display: 'flex', alignItems: 'center', width: p.fill ? '100%' : 'auto' } }, p.render(s)),
        h('span', { className: 'cm-state__label' }, (p.labels && p.labels[s]) || (s.charAt(0).toUpperCase() + s.slice(1))));
    }));
  }

  /* ---------- Button ---------- */
  function Button(p) {
    var v = p.variant || 'secondary', s = p.state;
    var rest = omit(p, ['variant', 'state', 'size', 'block', 'selected', 'className', 'children', 'icon']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('cm-btn', 'cm-btn--' + v, p.size === 'sm' && 'cm-btn--sm', p.block && 'cm-btn--block', p.icon && 'cm-btn--icon', forced(s), p.className),
      disabled: p.disabled || s === 'disabled',
      'aria-pressed': (p.selected || s === 'selected') ? 'true' : (p['aria-pressed'])
    }), p.children);
  }

  /* ---------- Field wrappers ---------- */
  function Field(p) {
    return h('div', { className: cx('cm-field', p.className), style: p.style },
      p.label && h('label', { className: 'cm-field__label', htmlFor: p.id }, p.label),
      p.children,
      p.hint && h('span', { className: 'cm-field__hint', id: p.id + '-hint' }, p.hint));
  }
  function TextInput(p) {
    var auto = useId(), id = p.id || auto, s = p.state;
    var rest = omit(p, ['label', 'hint', 'state', 'className', 'style']);
    var inp = useRef(null);
    useEffect(function () { if (s === 'selected' && inp.current) { try { inp.current.setSelectionRange(0, 5); } catch (e) {} } }, [s]);
    return h(Field, { id: id, label: p.label, hint: p.hint, className: p.className, style: p.style },
      h('input', Object.assign({ type: 'text' }, rest, { ref: inp, id: id, className: cx('cm-input', forced(s), s === 'selected' && 'is-selected'),
        disabled: p.disabled || s === 'disabled', 'aria-describedby': p.hint ? id + '-hint' : undefined })));
  }
  function Textarea(p) {
    var auto = useId(), id = p.id || auto, s = p.state;
    var rest = omit(p, ['label', 'hint', 'state', 'className', 'style']);
    return h(Field, { id: id, label: p.label, hint: p.hint, className: p.className, style: p.style },
      h('textarea', Object.assign({ rows: 4 }, rest, { id: id, className: cx('cm-textarea', forced(s), s === 'selected' && 'is-selected'),
        disabled: p.disabled || s === 'disabled', 'aria-describedby': p.hint ? id + '-hint' : undefined })));
  }
  function Select(p) {
    var auto = useId(), id = p.id || auto, s = p.state;
    var rest = omit(p, ['label', 'hint', 'state', 'options', 'className', 'style']);
    return h(Field, { id: id, label: p.label, hint: p.hint, className: p.className, style: p.style },
      h('div', { className: 'cm-select-wrap' },
        h('select', Object.assign({}, rest, { id: id, className: cx('cm-select', forced(s), s === 'selected' && 'is-selected'), disabled: p.disabled || s === 'disabled',
          'aria-describedby': p.hint ? id + '-hint' : undefined }),
          (p.options || []).map(function (o) { var v = typeof o === 'string' ? o : o.value; return h('option', { key: v, value: v }, typeof o === 'string' ? o : o.label); }))));
  }

  /* ---------- Checkbox, Radio ---------- */
  function Choice(p, type) {
    var s = p.state, dis = p.disabled || s === 'disabled';
    var rest = omit(p, ['label', 'state', 'className', 'children']);
    var inputProps = Object.assign({ type: type }, rest, { disabled: dis });
    if (s === 'selected' && rest.checked === undefined && rest.defaultChecked === undefined) inputProps.defaultChecked = true;
    var mark = type === 'checkbox'
      ? h('svg', { className: 'cm-choice__mark', width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true },
        h('path', { d: 'M3.5 8.5l3 3 6-7', fill: 'none', stroke: 'var(--on-primary)', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
      : h('span', { className: 'cm-choice__mark cm-choice__dot' });
    return h('label', { className: cx('cm-choice', type === 'radio' && 'cm-choice--radio', forced(s), dis && 'is-disabled', p.className) },
      h('input', inputProps), h('span', { className: 'cm-choice__box', 'aria-hidden': true }, mark), h('span', null, p.label || p.children));
  }
  function Checkbox(p) { return Choice(p, 'checkbox'); }
  function Radio(p) { return Choice(p, 'radio'); }

  /* ---------- Switch ---------- */
  function Switch(p) {
    var s = p.state, dis = p.disabled || s === 'disabled';
    var init = p.checked !== undefined ? p.checked : (p.defaultChecked || s === 'selected');
    var st = useState(!!init), on = p.checked !== undefined ? p.checked : st[0];
    var id = useId();
    function toggle() { if (dis) return; var n = !on; st[1](n); if (p.onChange) p.onChange(n); }
    return h('span', { className: cx('cm-switch', forced(s), dis && 'is-disabled', p.className) },
      h('button', { type: 'button', role: 'switch', id: id, className: 'cm-switch__track', 'aria-checked': on ? 'true' : 'false', disabled: dis, onClick: toggle, 'aria-label': p['aria-label'] },
        h('span', { className: 'cm-switch__knob' })),
      p.label && h('label', { htmlFor: id, style: { cursor: dis ? 'not-allowed' : 'pointer', color: dis ? 'var(--text-muted)' : undefined } }, p.label));
  }

  /* ---------- Slider ---------- */
  function Slider(p) {
    var s = p.state, min = p.min != null ? p.min : 0, max = p.max != null ? p.max : 100;
    var st = useState(p.defaultValue != null ? p.defaultValue : 50), val = p.value != null ? p.value : st[0];
    var id = useId(), pct = ((val - min) / (max - min)) * 100;
    function ch(e) { var v = +e.target.value; st[1](v); if (p.onChange) p.onChange(v); }
    return h('div', { className: cx('cm-slider', p.className) },
      (p.label || p.showValue !== false) && h('div', { className: 'cm-slider__head' },
        h('label', { htmlFor: id }, p.label || ''), h('span', { className: 'cm-slider__value', 'aria-hidden': true }, (p.format ? p.format(val) : val))),
      h('input', { type: 'range', id: id, min: min, max: max, step: p.step || 1, value: val, onChange: ch, disabled: p.disabled || s === 'disabled',
        className: cx('cm-range', forced(s), s === 'selected' && 'is-selected'), style: { '--p': pct + '%' }, 'aria-valuetext': p.format ? p.format(val) : undefined }));
  }

  /* ---------- Segmented control ---------- */
  function SegmentedControl(p) {
    var opts = p.options || [], s = p.state;
    var st = useState(p.defaultValue != null ? p.defaultValue : (opts[0] && (opts[0].value || opts[0])));
    var val = p.value != null ? p.value : st[0];
    var refs = useRef([]);
    function pick(v) { st[1](v); if (p.onChange) p.onChange(v); }
    function key(e, i) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = i; for (var t = 0; t < opts.length; t++) { n = (n + d + opts.length) % opts.length; if (!opts[n].disabled) break; } var o = opts[n]; pick(o.value || o);
      if (refs.current[n]) refs.current[n].focus();
    }
    return h('div', { role: 'radiogroup', 'aria-label': p['aria-label'] || p.label, className: cx('cm-seg', p.block && 'cm-seg--block', s === 'disabled' && 'is-disabled', p.className) },
      opts.map(function (o, i) {
        var v = o.value || o, lab = o.label || o, on = v === val;
        return h('button', { key: v, type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', tabIndex: on ? 0 : -1,
          ref: function (el) { refs.current[i] = el; }, disabled: p.disabled || s === 'disabled' || !!o.disabled,
          className: cx('cm-seg__item', p.forceIndex === i && forced(s)), onClick: function () { pick(v); }, onKeyDown: function (e) { key(e, i); } }, lab);
      }));
  }

  /* ---------- Tabs ---------- */
  function Tabs(p) {
    var tabs = p.tabs || [], s = p.state;
    var st = useState(p.defaultIndex || 0), cur = p.index != null ? p.index : st[0];
    var base = useId(), refs = useRef([]);
    function pick(i) { st[1](i); if (p.onChange) p.onChange(i); }
    function key(e, i) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (e.key === 'Home') d = -i; if (e.key === 'End') d = tabs.length - 1 - i;
      if (!d) return; e.preventDefault();
      var n = (i + d + tabs.length) % tabs.length; pick(n); if (refs.current[n]) refs.current[n].focus();
    }
    return h('div', { className: cx('cm-tabs', p.className) },
      h('div', { role: 'tablist', 'aria-label': p['aria-label'], className: 'cm-tabs__list' },
        tabs.map(function (t, i) {
          var on = i === cur;
          return h('button', { key: i, type: 'button', role: 'tab', id: base + '-t' + i, 'aria-controls': base + '-p' + i, 'aria-selected': on ? 'true' : 'false', tabIndex: on ? 0 : -1,
            ref: function (el) { refs.current[i] = el; }, disabled: t.disabled, className: cx('cm-tab', p.forceIndex === i && forced(s)),
            onClick: function () { pick(i); }, onKeyDown: function (e) { key(e, i); } }, t.label);
        })),
      p.hidePanels ? null : tabs.map(function (t, i) {
        return h('div', { key: i, role: 'tabpanel', id: base + '-p' + i, 'aria-labelledby': base + '-t' + i, hidden: i !== cur, tabIndex: 0, className: 'cm-tabs__panel' }, t.content);
      }));
  }

  /* ---------- Card, Panel, Section ---------- */
  function Card(p) {
    var s = p.state, interactive = !!(p.onClick || p.interactive);
    var cls = cx('cm-card', interactive && 'cm-card--interactive', forced(s), s === 'selected' && 'is-selected', s === 'disabled' && 'is-disabled', p.className);
    var inner = [
      p.title && h('h3', { className: 'cm-card__title', key: 't' }, p.title),
      p.body && h('p', { className: 'cm-card__body', key: 'b' }, p.body),
      p.children,
      p.footer && h('div', { className: 'cm-card__foot', key: 'f' }, p.footer)];
    if (interactive) return h('button', { type: 'button', className: cls, onClick: p.onClick, disabled: s === 'disabled', 'aria-pressed': p.selected != null ? String(!!p.selected) : undefined, style: p.style }, inner);
    return h('article', { className: cls, style: p.style }, inner);
  }
  function Panel(p) {
    var id = useId();
    return h(p.as || 'section', { className: cx('cm-panel', p.className), 'aria-labelledby': p.title ? (p.titleId || id) : undefined, style: p.style, role: p.role, 'aria-modal': p['aria-modal'], tabIndex: p.tabIndex, ref: p.panelRef },
      p.title && h('header', { className: 'cm-panel__bar' },
        h(p.titleAs || 'h3', { className: 'cm-panel__title', id: p.titleId || id }, p.title),
        p.actions && h('div', { className: 'cm-panel__actions' }, p.actions)),
      h('div', { className: 'cm-panel__body' }, p.children),
      p.footer);
  }
  function Section(p) {
    return h('section', { className: cx('cm-section', p.className), 'aria-labelledby': p.id ? p.id + '-h' : undefined, id: p.id },
      h('div', { className: 'cm-section__head' },
        h('h2', { className: 'cm-section__title', id: p.id ? p.id + '-h' : undefined }, p.title),
        p.lead && h('p', { className: 'cm-section__lead' }, p.lead)),
      p.divider !== false && h('hr', { className: 'cm-groove', 'aria-hidden': true }),
      p.children);
  }

  /* ---------- Navigation bar ---------- */
  function NavBar(p) {
    var items = p.items || [], s = p.state;
    return h('nav', { className: cx('cm-nav', p.className), 'aria-label': p['aria-label'] || 'Main' },
      h('a', { className: 'cm-nav__brand', href: p.brandHref || '#' }, h('span', { className: 'cm-nav__bead', 'aria-hidden': true }), p.brand),
      h('ul', { className: 'cm-nav__links' }, items.map(function (it, i) {
        return h('li', { key: i }, h('a', { href: it.href || '#', className: cx('cm-nav__link', p.forceIndex === i && forced(s)), 'aria-current': it.current ? 'page' : undefined,
          'aria-disabled': it.disabled ? 'true' : undefined, onClick: it.onClick ? function (e) { e.preventDefault(); it.onClick(); } : function (e) { if (!it.href || it.href === '#') e.preventDefault(); } }, it.label));
      })),
      p.end && h('div', { className: 'cm-nav__end' }, p.end));
  }

  /* ---------- List row ---------- */
  function ListRow(p) {
    var s = p.state;
    return h('button', { type: 'button', className: cx('cm-lrow', forced(s), p.className), onClick: p.onClick, disabled: p.disabled || s === 'disabled',
      'aria-current': (p.selected || s === 'selected') ? 'true' : undefined },
      p.lead != null && h('span', { className: 'cm-lrow__lead', 'aria-hidden': true }, p.lead),
      h('span', { className: 'cm-lrow__main' }, h('span', { className: 'cm-lrow__title' }, p.title), p.meta && h('span', { className: 'cm-lrow__meta' }, p.meta)),
      p.trail && h('span', { className: 'cm-lrow__trail' }, p.trail));
  }
  function List(p) { return h('ul', { className: 'cm-list', 'aria-label': p['aria-label'] }, React.Children.map(p.children, function (c) { return c && h('li', null, c); })); }

  /* ---------- Badge ---------- */
  function Badge(p) {
    var t = p.tone || 'neutral';
    return h('span', { className: cx('cm-badge', 'cm-badge--' + t, p.solid && 'cm-badge--solid', p.className) },
      p.bead !== false && t !== 'neutral' && h('span', { className: 'cm-badge__bead', 'aria-hidden': true }), p.children);
  }

  /* ---------- Tooltip ---------- */
  function Tooltip(p) {
    var id = useId();
    var child = React.Children.only(p.children);
    return h('span', { className: 'cm-tip-wrap' },
      React.cloneElement(child, { 'aria-describedby': id }),
      h('span', { role: 'tooltip', id: id, className: cx('cm-tip', p.open && 'is-open') }, p.label));
  }

  /* ---------- Dialog ---------- */
  function Dialog(p) {
    var ref = useRef(null), back = useRef(null), id = useId();
    useEffect(function () {
      if (!p.open || p.inline) return;
      back.current = document.activeElement;
      var el = ref.current; if (el) { var f = el.querySelector('button, [href], input, select, textarea'); (f || el).focus(); }
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); if (p.onClose) p.onClose(); }
        if (e.key === 'Tab' && el) {
          var fs = el.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select, textarea'); if (!fs.length) return;
          var a = fs[0], z = fs[fs.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('keydown', onKey); if (back.current && back.current.focus) back.current.focus(); };
    }, [p.open, p.inline]);
    if (!p.open) return null;
    return h('div', { className: cx('cm-scrim', p.inline && 'cm-scrim--inline'), onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose && !p.inline) p.onClose(); } },
      h(Panel, { as: 'div', role: 'dialog', 'aria-modal': p.inline ? undefined : 'true', className: 'cm-dialog', title: p.title, titleAs: 'h2', titleId: id, tabIndex: -1, panelRef: ref,
        actions: p.onClose && h(Button, { variant: 'ghost', size: 'sm', icon: true, 'aria-label': 'Close dialog', onClick: p.onClose }, '×'),
        footer: p.actions && h('div', { className: 'cm-dialog__foot' }, p.actions) }, p.children));
  }

  /* ---------- Toast ---------- */
  function Toast(p) {
    var t = p.tone || 'info';
    return h('div', { className: cx('cm-toast', 'cm-toast--' + t, p.className), role: t === 'danger' ? 'alert' : 'status' },
      h('span', { className: 'cm-toast__bead', 'aria-hidden': true }),
      h('div', { className: 'cm-toast__main' }, h('p', { className: 'cm-toast__title' }, p.title), p.children && h('p', { className: 'cm-toast__body' }, p.children)),
      p.onClose && h(Button, { variant: 'ghost', size: 'sm', icon: true, className: 'cm-toast__close', 'aria-label': 'Dismiss', onClick: p.onClose }, '×'));
  }

  /* ---------- Table ---------- */
  function Table(p) {
    var cols = p.columns || [], rows = p.rows || [];
    var st = useState(p.selectedIndex != null ? p.selectedIndex : -1), sel = st[0];
    return h('div', { className: cx('cm-table-wrap', p.className) },
      h('table', { className: 'cm-table' },
        p.caption && h('caption', null, p.caption),
        h('thead', null, h('tr', null, cols.map(function (c) { return h('th', { key: c.key, scope: 'col', className: c.numeric ? 'is-num' : undefined }, c.label); }))),
        h('tbody', null, rows.map(function (r, i) {
          var fs = p.rowStates && p.rowStates[i];
          return h('tr', { key: i, tabIndex: p.selectable ? 0 : undefined, 'aria-selected': p.selectable ? String(i === sel || fs === 'selected') : undefined,
            className: cx(forced(fs), fs === 'selected' && 'is-selected', fs === 'disabled' && 'is-disabled'),
            onClick: p.selectable ? function () { st[1](i); if (p.onSelect) p.onSelect(i); } : undefined,
            onKeyDown: p.selectable ? function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); st[1](i); if (p.onSelect) p.onSelect(i); } } : undefined },
            cols.map(function (c) { return h('td', { key: c.key, className: c.numeric ? 'is-num' : undefined }, c.render ? c.render(r) : r[c.key]); }));
        }))));
  }

  /* ---------- Prism control panel ---------- */
  function PrismGlyph() {
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' },
      h('path', { d: 'M12 3.5 21 19.5H3z', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' }),
      h('path', { d: 'M9.5 12.5h5', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
      h('path', { d: 'M8 16h8', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.45 }));
  }
  function chipBg(stops) {
    var n = stops.length; return 'linear-gradient(135deg, ' + stops.map(function (s, i) { return 'oklch(' + s[0] + ' ' + s[1] + ' ' + s[2] + ') ' + Math.round(i / (n - 1) * 100) + '%'; }).join(', ') + ')';
  }
  function Chips(p) {
    var tip = useState(null), t = tip[0];
    function show(e, name) { var r = e.currentTarget.getBoundingClientRect(); tip[1]({ name: name, x: r.left + r.width / 2, y: r.top - 10 }); }
    function hide() { tip[1](null); }
    var refs = useRef([]);
    function key(e, i) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return; e.preventDefault(); var n = (i + d + p.items.length) % p.items.length; if (refs.current[n]) refs.current[n].focus();
    }
    var anyOn = p.items.some(function (it) { return it.id === p.value; });
    return h('div', { className: 'prism-chips', role: 'radiogroup', 'aria-label': p.label },
      p.items.map(function (it, i) {
        var on = it.id === p.value;
        return h('button', { key: it.id, type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', 'aria-label': it.name, className: 'prism-chip',
          tabIndex: on || (!anyOn && i === 0) ? 0 : -1, ref: function (el) { refs.current[i] = el; },
          style: { background: it.bg }, onClick: function () { p.onPick(it); },
          onMouseEnter: function (e) { show(e, it.name); }, onMouseLeave: hide, onFocus: function (e) { show(e, it.name); }, onBlur: hide, onKeyDown: function (e) { key(e, i); } });
      }),
      t && ReactDOM.createPortal(h('span', { role: 'presentation', className: 'cm-tip cm-tip--floating is-open', style: { left: t.x + 'px', top: t.y + 'px', zIndex: 80 } }, t.name), document.body));
  }

  function Prism(p) {
    var init = E.get();
    var st = useState(init), s = st[0];
    var hv = useState(init.hue), hueLive = hv[0];
    var op = useState(!!p.defaultOpen), open = p.inline ? true : op[0];
    var panel = useRef(null), trig = useRef(null), id = useId();
    useEffect(function () { return E.subscribe(function (n) { st[1](n); hv[1](n.hue); }); }, []);
    function commit(patch) { var n = Object.assign({}, s, patch); E.set(n); }
    useEffect(function () {
      if (!open || p.inline) return;
      function onKey(e) { if (e.key === 'Escape') { op[1](false); if (trig.current) trig.current.focus(); } }
      function onDown(e) { if (panel.current && panel.current.contains(e.target)) return; if (trig.current && trig.current.contains(e.target)) return; op[1](false); }
      document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown); document.addEventListener('touchstart', onDown);
      return function () { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); document.removeEventListener('touchstart', onDown); };
    }, [open, p.inline]);
    var palOn = !!s.palette;
    function commitHue(v) { if (v === s.hue) return; var sw = E.SWATCHES.filter(function (w) { return w.id === s.swatch; })[0]; commit({ hue: v, swatch: sw && sw.h === v ? s.swatch : null }); }
    function seg(label, value, opts, onPick) {
      return h(SegmentedControl, { 'aria-label': label, block: true, value: value, options: opts, onChange: onPick });
    }
    function section(label, body, off, key) {
      return [h('div', { className: cx('prism-sec', off && 'is-off'), key: key, 'aria-disabled': off ? 'true' : undefined, inert: off ? '' : undefined },
        label && h('p', { className: 'prism-label', id: id + key }, label), body), h('div', { className: 'prism-rule', key: key + 'r', 'aria-hidden': true })];
    }
    var swatches = E.SWATCHES.map(function (w) { return { id: w.id, name: w.name, bg: 'oklch(' + w.l + ' ' + w.c + ' ' + w.h + ')', w: w }; });
    var palettes = E.PALETTES.map(function (q) { return { id: q.id, name: q.name, bg: chipBg(q.stops) }; });
    var body = h('div', {
      ref: panel, role: 'dialog', 'aria-label': 'Prism control panel', id: id + 'panel',
      className: cx('prism-panel', p.inline && 'prism-panel--inline')
    },
      h('div', { className: 'prism-head' }, h('h2', { className: 'prism-title' }, 'Prism'), h('span', { className: 'prism-sub' }, 'Cyberpunk')),
      h('div', { className: 'prism-rule', 'aria-hidden': true }),
      section('Mode', h(React.Fragment, null,
        seg('Mode', 'dark', [{ value: 'light', label: 'Light', disabled: true }, { value: 'dark', label: 'Dark' }, { value: 'hybrid', label: 'Hybrid', disabled: true }, { value: 'system', label: 'System', disabled: true }],
          function () { commit({ mode: 'dark' }); }),
        h('p', { className: 'prism-note' }, 'Style decides: Cyberpunk is always dark.')), false, 'mode'),
      section('Mixing model', seg('Mixing model', s.mix, [{ value: 'analogous', label: 'Analogous' }, { value: 'split', label: 'Split-comp' }, { value: 'complement', label: 'Complement' }],
        function (v) { commit({ mix: v }); }), palOn, 'mix'),
      section(null, h(React.Fragment, null,
        h('div', { className: 'prism-hue-head' }, h('label', { className: 'prism-label', htmlFor: id + 'hue', style: { padding: 0 } }, 'Hue'),
          h('span', { className: 'prism-readout', 'aria-live': 'polite' }, Math.round(hueLive) + '°')),
        h('input', { id: id + 'hue', type: 'range', min: 0, max: 360, step: 1, value: hueLive, className: 'prism-hue', 'aria-valuetext': Math.round(hueLive) + ' degrees',
          onChange: function (e) { hv[1](+e.target.value); },
          onPointerUp: function (e) { commitHue(+e.target.value); },
          onKeyUp: function (e) { if (/Arrow|Page|Home|End/.test(e.key)) commitHue(+e.target.value); } })), palOn, 'hue'),
      section('Contrast', seg('Contrast', s.contrast, [{ value: 'AA', label: 'AA' }, { value: 'AAA', label: 'AAA' }], function (v) { commit({ contrast: v }); }), false, 'ct'),
      section('Swatches (hue + mixing model)', h(Chips, { label: 'Swatches', items: swatches, value: palOn ? null : s.swatch,
        onPick: function (it) { commit({ hue: it.w.h, chroma: it.w.c, swatch: it.id, palette: null }); } }), false, 'sw'),
      section('Palettes (fixed schemes)', h(Chips, { label: 'Palettes', items: palettes, value: s.palette,
        onPick: function (it) { commit({ palette: it.id, swatch: null }); } }), false, 'pal').slice(0, 1),
      h('div', { className: 'prism-rule', 'aria-hidden': true, style: { marginTop: 4 } }),
      h('div', { className: 'prism-foot' }, h(Button, { block: true, onClick: function () { E.reset(); } }, 'Reset to defaults')));
    if (p.inline) return body;
    return h(React.Fragment, null,
      h('button', { ref: trig, type: 'button', className: 'prism-trigger', 'aria-label': 'Open Prism control panel', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': open ? id + 'panel' : undefined,
        onClick: function () { op[1](!open); } }, h(PrismGlyph)),
      open && body);
  }

  E.boot();
  var api = {
    Button: Button, TextInput: TextInput, Textarea: Textarea, Select: Select, Checkbox: Checkbox, Radio: Radio, Switch: Switch, Slider: Slider,
    SegmentedControl: SegmentedControl, Tabs: Tabs, Card: Card, Panel: Panel, Section: Section, NavBar: NavBar, ListRow: ListRow, List: List,
    Badge: Badge, Tooltip: Tooltip, Dialog: Dialog, Toast: Toast, Table: Table, Prism: Prism,
    StateGrid: StateGrid, PrismGlyph: PrismGlyph, STATES: STATES, engine: E
  };
  window.Cyberpunk = Object.assign(window.Cyberpunk || {}, api);
})();

})();
