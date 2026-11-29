/* @ds-bundle: {"format":4,"namespace":"DarkLuxury","components":[{"name":"Button"},{"name":"TextInput"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Slider"},{"name":"SegmentedControl"},{"name":"Tabs"},{"name":"Card"},{"name":"Panel"},{"name":"Section"},{"name":"NavBar"},{"name":"ListRow"},{"name":"Badge"},{"name":"Tooltip"},{"name":"Dialog"},{"name":"Toast"},{"name":"Table"},{"name":"Prism"}]} */
(function () {
/* Dark Luxury palette engine. One dark scale, derived from the brand hue.
   Gold trim is the accent pulled 95% of the way to hue 85, so it stays gold
   whatever the brand hue. Every text and edge pair is contrast-solved. */
var DLEngine = (function () {
  'use strict';

  var KEY = 'darkluxury.prism.v1';
  var DEFAULTS = { mode: 'dark', mix: 'analogous', hue: 263, contrast: 'AA', chroma: 0.18, swatch: 'royal-default', palette: null };
  var MIX = { analogous: 30, split: 150, complement: 180 };
  var BASE_CHROMA = 0.18, DAMP = 0.8, GOLD_H = 85, WARM_ANCHOR = 55;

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
    { id: 'christmas', name: 'Christmas', stops: [[0.45, 0.12, 150], [0.52, 0.20, 25], [0.99, 0, 0], [0.80, 0.14, 85]], primary: [0.45, 0.12, 150], accent: [0.80, 0.14, 85] },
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
  /* "40 degrees warmer": step 40 degrees toward the warm anchor along the short arc, never past it */
  function warmer(h, deg) { var d = delta(h, WARM_ANCHOR); return norm(h + Math.sign(d || 1) * Math.min(Math.abs(d), deg)); }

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
  function maxWhiteL(H, C, target) { var w = col(0.985, 0.006, H); for (var L = 0.9; L > 0.1; L -= 0.0025) if (ratio(w, col(L, C, H)) >= target) return L; return 0.1; }

  function axes(state) {
    var pal = null; for (var i = 0; i < PALETTES.length; i++) if (PALETTES[i].id === state.palette) pal = PALETTES[i];
    if (pal) return { H: pal.primary[2], pC: pal.primary[1] * DAMP, aH: pal.accent[2], lvl: 1, pal: true };
    var lvl = (state.chroma || BASE_CHROMA) / BASE_CHROMA;
    return { H: norm(state.hue), pC: BASE_CHROMA * DAMP * lvl, aH: norm(state.hue + (MIX[state.mix] || 30)), lvl: lvl, pal: false };
  }

  function build(state) {
    var A = axes(state), T = state.contrast === 'AAA' ? { body: 7, edge: 4.5 } : { body: 4.5, edge: 3 };
    var gH = warmer(A.H, 40), gC = 0.022;
    var goldH = norm(A.aH + delta(A.aH, GOLD_H) * 0.95);
    var bg = col(0.14, gC, gH), surf = col(0.18, gC, gH), raised = col(0.22, gC * 1.05, gH), sunken = col(0.11, gC, gH);
    var vigIn = col(0.17, gC, gH), vigOut = col(0.04, gC * 0.6, gH);
    var grounds = [bg, surf, raised, sunken, vigIn, vigOut];
    var tc = 0.014;
    var text = fitUp(gH, tc, grounds, Math.max(T.body * 1.8, 12), 0.93);
    if (!text.ok) text = fitUp(gH, tc, grounds, T.body, 0.93);
    var text2 = fitUp(gH, tc * 1.2, grounds, T.body + 2, 0.76);
    var text3 = fitUp(gH, tc * 1.2, grounds, T.body, 0.62);
    /* gold: fixed L 0.70 C 0.12 by spec; raised only if a contrast target demands it */
    var gold = fitUp(goldH, 0.12, [bg, surf, raised, sunken], T.edge, 0.70);
    var goldSoft = col(0.48, 0.075, goldH);
    var border = fitUp(goldH, 0.07, [surf, raised, bg], T.edge, 0.50);
    var inner = col(0.55, 0.02, gH);
    var link = fitUp(A.H, Math.min(A.pC, 0.11), grounds, T.body, 0.76);
    var focus = fitUp(A.H, Math.min(A.pC, 0.14), grounds, T.edge, 0.80);
    /* primary: a jewel fill, not a bright surface; its gold rim carries its edge */
    var P = fitFill(A.H, Math.min(A.pC, 0.15), 0.44, null, 0, T.body, 'white');
    var Pstrong = col(P.c.L - 0.06, P.c.C, A.H);
    var Psoft = col(0.25, Math.min(A.pC * 0.4, 0.06), A.H);
    var onPsoft = fitUp(A.H, 0.03, [Psoft], T.body, 0.86);
    var onGold = fitFill(goldH, 0.12, gold.c.L, null, 0, T.body, 'ink');
    function tone(fixed, C) {
      var h = lean(fixed, A.H, 0.12);
      var f = fitFill(h, C * DAMP, 0.70, [surf, raised, bg], T.body, T.body, 'ink');
      var soft = col(0.24, 0.045, h), os = fitUp(h, 0.05, [soft], T.body, 0.84);
      return { fill: f.c, on: f.on, soft: soft, onSoft: os.c, ok: f.ok && os.ok };
    }
    var S = tone(145, 0.15), W = tone(75, 0.15), D = tone(27, 0.18);
    var Dstrong = col(D.fill.L + 0.05, D.fill.C, D.fill.H);
    var segTop = Math.min(P.c.L + 0.08, maxWhiteL(A.H, P.c.C, T.body));
    var seg = [col(segTop, P.c.C, A.H), col(segTop - 0.07, P.c.C, A.H), col(segTop - 0.14, P.c.C, A.H)];
    var white = col(0.985, 0.006, A.H);
    var shade = col(0.03, 0.01, gH);
    function sh(a) { return str(shade, a); }
    var gloss = 'inset 0 20px 30px -20px oklch(1 0 0 / 0.08)';
    var innerLine = 'inset 0 0 0 1px ' + str(inner);
    var shadows = {
      'shadow-panel': '0 1px 2px ' + sh(0.5) + ', 0 10px 24px ' + sh(0.45) + ', 0 30px 70px ' + sh(0.4) + ', ' + gloss + ', ' + innerLine,
      'shadow-card': '0 1px 2px ' + sh(0.45) + ', 0 8px 20px ' + sh(0.35) + ', inset 0 16px 24px -18px oklch(1 0 0 / 0.06)',
      'shadow-card-hover': '0 2px 4px ' + sh(0.5) + ', 0 14px 32px ' + sh(0.45) + ', inset 0 16px 24px -18px oklch(1 0 0 / 0.08)',
      'shadow-control': 'inset 0 12px 16px -12px oklch(1 0 0 / 0.06)',
      'shadow-control-pressed': 'inset 0 2px 6px ' + sh(0.6),
      'shadow-well': 'inset 0 2px 6px ' + sh(0.55) + ', inset 0 0 0 1px ' + sh(0.3),
      'shadow-titlebar': 'inset 0 20px 30px -20px oklch(1 0 0 / 0.08)',
      'shadow-float': '0 1px 2px ' + sh(0.55) + ', 0 16px 36px ' + sh(0.5) + ', 0 40px 90px ' + sh(0.45) + ', ' + gloss + ', ' + innerLine,
      'shadow-fill-primary': 'inset 0 14px 20px -14px oklch(1 0 0 / 0.16), 0 6px 16px ' + sh(0.45)
    };
    var c = {
      'bg': bg, 'surface': surf, 'surface-raised': raised, 'surface-sunken': sunken,
      'vignette-inner': vigIn, 'vignette-outer': vigOut,
      'border': border.c, 'border-strong': gold.c, 'inner-line': inner,
      'text': text.c, 'text-secondary': text2.c, 'text-muted': text3.c, 'link': link.c, 'focus': focus.c,
      'primary': P.c, 'primary-strong': Pstrong, 'primary-soft': Psoft, 'on-primary': P.on, 'on-primary-soft': onPsoft.c,
      'accent': gold.c, 'accent-soft': goldSoft, 'on-accent': onGold.on,
      'success': S.fill, 'on-success': S.on, 'success-soft': S.soft, 'on-success-soft': S.onSoft,
      'warning': W.fill, 'on-warning': W.on, 'warning-soft': W.soft, 'on-warning-soft': W.onSoft,
      'danger': D.fill, 'danger-strong': Dstrong, 'on-danger': D.on, 'danger-soft': D.soft, 'on-danger-soft': D.onSoft,
      'seg-bright': seg[0], 'seg-mid': seg[1], 'seg-deep': seg[2], 'on-seg': white, 'shade': shade
    };
    var ok = text.ok && text2.ok && text3.ok && gold.ok && border.ok && link.ok && focus.ok && P.ok && onPsoft.ok && onGold.ok && S.ok && W.ok && D.ok;
    var vars = {};
    for (var k in c) vars[k] = str(c[k]);
    for (var j in shadows) vars[j] = shadows[j];
    vars['scrim'] = str(shade, 0.6);
    vars['measure-line'] = str(gold.c, 0.07);
    vars['material-panel-fill'] = vars['surface']; vars['material-panel-edge'] = vars['border-strong']; vars['material-panel-highlight'] = vars['inner-line'];
    vars['material-card-fill'] = vars['surface']; vars['material-card-edge'] = vars['border']; vars['material-card-highlight'] = vars['inner-line'];
    vars['material-control-fill'] = vars['bg']; vars['material-control-edge'] = vars['border-strong']; vars['material-control-highlight'] = vars['inner-line'];
    vars['material-titlebar-fill'] = vars['surface-raised']; vars['material-titlebar-edge'] = vars['border']; vars['material-titlebar-highlight'] = vars['inner-line'];
    vars['environment'] = 'radial-gradient(ellipse farthest-corner at 50% 38%, ' + vars['vignette-inner'] + ' 0%, ' + vars['bg'] + ' 45%, ' + vars['vignette-outer'] + ' 100%)';
    return { vars: vars, colors: c, shadows: shadows, ok: ok, goldH: goldH, groundH: gH };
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
    root.setAttribute('data-theme', 'dark'); root.setAttribute('data-dl-contrast', state.contrast); root.style.colorScheme = 'dark';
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


window.DLEngine = DLEngine;
/* Dark Luxury React components (React 18 globals, no JSX). */
(function () {
  'use strict';
  var React = window.React, ReactDOM = window.ReactDOM;
  var h = React.createElement, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useId = React.useId || function () { var r = useRef('cm' + Math.random().toString(36).slice(2, 8)); return r.current; };
  var E = DLEngine;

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
      h('div', { className: 'prism-head' }, h('h2', { className: 'prism-title' }, 'Prism'), h('span', { className: 'prism-sub' }, 'Dark Luxury')),
      h('div', { className: 'prism-rule', 'aria-hidden': true }),
      section('Mode', h(React.Fragment, null,
        seg('Mode', 'dark', [{ value: 'light', label: 'Light', disabled: true }, { value: 'dark', label: 'Dark' }, { value: 'hybrid', label: 'Hybrid', disabled: true }, { value: 'system', label: 'System', disabled: true }],
          function () { commit({ mode: 'dark' }); }),
        h('p', { className: 'prism-note' }, 'Style decides: Dark Luxury is always dark.')), false, 'mode'),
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
  window.DarkLuxury = Object.assign(window.DarkLuxury || {}, api);
})();

})();
