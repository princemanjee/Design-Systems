/* @ds-bundle: {"format":4,"namespace":"GlassDesignSystem_6bca8c","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Slider","sourcePath":"components/forms/Slider.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"PrismTheme","sourcePath":"components/prism/PrismPanel.jsx"},{"name":"PrismPanel","sourcePath":"components/prism/PrismPanel.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"ListRow","sourcePath":"components/surfaces/ListRow.jsx"},{"name":"Panel","sourcePath":"components/surfaces/Panel.jsx"},{"name":"Section","sourcePath":"components/surfaces/Section.jsx"},{"name":"Table","sourcePath":"components/surfaces/Table.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e07d808f1782","components/feedback/Badge.jsx":"f251a87d39fb","components/feedback/Dialog.jsx":"11b3290c0a60","components/feedback/Toast.jsx":"bba1084aaa7a","components/feedback/Tooltip.jsx":"187ec9fefc5f","components/forms/Checkbox.jsx":"3544fa9cae24","components/forms/Field.jsx":"c01cafbad030","components/forms/Input.jsx":"bf3b38e10cdb","components/forms/Radio.jsx":"e9bae4f354c0","components/forms/SegmentedControl.jsx":"e3b3ce8b4909","components/forms/Select.jsx":"050081469de2","components/forms/Slider.jsx":"64b728d07faa","components/forms/Switch.jsx":"100ee7d65d00","components/forms/Textarea.jsx":"6500d3aaf5a2","components/navigation/NavBar.jsx":"936f51569ead","components/navigation/Tabs.jsx":"a80c4f1b0304","components/prism/PrismPanel.jsx":"a97ad75ed19d","components/prism/prism-boot.js":"0e2b1e6873ef","components/surfaces/Card.jsx":"a116a9a910a9","components/surfaces/ListRow.jsx":"589dba9f6c68","components/surfaces/Panel.jsx":"ec9a429abc39","components/surfaces/Section.jsx":"bc66bafd56fe","components/surfaces/Table.jsx":"24672116b928","ui_kits/showcase/Dashboard.jsx":"225b96642e1e","ui_kits/showcase/Home.jsx":"14e2fcac22c6","ui_kits/showcase/Kyc.jsx":"2c747b137b83","ui_kits/showcase/Library.jsx":"16554602ca92"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GlassDesignSystem_6bca8c = window.GlassDesignSystem_6bca8c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Button({
  variant = 'secondary',
  size = 'md',
  block,
  selected,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cx('gl-btn', 'gl-btn--' + variant, size !== 'md' && 'gl-btn--' + size, block && 'gl-btn--block', className),
    "aria-pressed": selected == null ? undefined : !!selected
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Badge({
  tone = 'neutral',
  dot,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cx('gl-badge', tone !== 'neutral' && 'gl-badge--' + tone, className)
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "gl-badge__dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Dialog({
  open = true,
  title,
  footer,
  onClose,
  inline,
  className,
  children,
  ...rest
}) {
  const id = React.useId();
  React.useEffect(() => {
    if (!open || inline || !onClose) return;
    const k = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, inline, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: cx('gl-scrim', inline && 'gl-scrim--inline'),
    onMouseDown: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": inline ? undefined : true,
    "aria-labelledby": id,
    className: cx('gl-dialog', className)
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "gl-dialog__head"
  }, /*#__PURE__*/React.createElement("h2", {
    id: id,
    className: "gl-dialog__title"
  }, title), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "gl-x",
    "aria-label": "Close",
    onClick: onClose
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "gl-dialog__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "gl-dialog__foot"
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Toast({
  tone = 'neutral',
  title,
  onClose,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    className: cx('gl-toast', tone !== 'neutral' && 'gl-toast--' + tone, className)
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "gl-toast__dot"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gl-toast__main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-toast__title"
  }, title), children && /*#__PURE__*/React.createElement("span", {
    className: "gl-toast__msg"
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "gl-x",
    "aria-label": "Dismiss",
    onClick: onClose
  }, "\xD7"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Tooltip({
  label,
  placement = 'top',
  open,
  className,
  children,
  ...rest
}) {
  const id = React.useId();
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cx('gl-tip-wrap', className),
    "aria-describedby": id
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    id: id,
    className: cx('gl-tip', placement === 'bottom' && 'gl-tip--bottom', open && 'gl-tip--open')
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Checkbox({
  label,
  hint,
  indeterminate,
  className,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  const input = /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    type: "checkbox",
    className: cx('gl-check', className)
  }, rest));
  if (!label) return input;
  return /*#__PURE__*/React.createElement("label", {
    className: "gl-choice"
  }, input, /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__text"
  }, /*#__PURE__*/React.createElement("span", null, label), hint && /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__hint"
  }, hint)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function Field({
  label,
  hint,
  error,
  htmlFor,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "gl-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "gl-field__label",
    htmlFor: htmlFor
  }, label), children, error ? /*#__PURE__*/React.createElement("span", {
    className: "gl-field__error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "gl-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Input({
  label,
  hint,
  error,
  id,
  className,
  ...rest
}) {
  const auto = React.useId();
  const fid = id || auto;
  return /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: label,
    hint: hint,
    error: error,
    htmlFor: fid
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    className: cx('gl-input', className),
    "aria-invalid": error ? true : undefined
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Radio({
  label,
  hint,
  className,
  ...rest
}) {
  const input = /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    className: cx('gl-radio', className)
  }, rest));
  if (!label) return input;
  return /*#__PURE__*/React.createElement("label", {
    className: "gl-choice"
  }, input, /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__text"
  }, /*#__PURE__*/React.createElement("span", null, label), hint && /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__hint"
  }, hint)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  block,
  disabled,
  className,
  ...rest
}) {
  const opts = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  const [inner, setInner] = React.useState(defaultValue != null ? defaultValue : opts[0] && opts[0].value);
  const v = value != null ? value : inner;
  const pick = val => {
    setInner(val);
    onChange && onChange(val);
  };
  const onKey = e => {
    const i = opts.findIndex(o => o.value === v);
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = opts[(i + d + opts.length) % opts.length];
    pick(n.value);
    const b = e.currentTarget.querySelectorAll('[role=radio]')[(i + d + opts.length) % opts.length];
    b && b.focus();
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "radiogroup",
    className: cx('gl-seg', block && 'gl-seg--block', className),
    "aria-disabled": disabled || undefined,
    onKeyDown: onKey
  }, rest), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === v,
    tabIndex: o.value === v ? 0 : -1,
    disabled: disabled || o.disabled,
    title: o.title,
    className: "gl-seg__item",
    onClick: () => pick(o.value)
  }, o.label)));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  id,
  className,
  children,
  ...rest
}) {
  const auto = React.useId();
  const fid = id || auto;
  return /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: label,
    hint: hint,
    error: error,
    htmlFor: fid
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-select-wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    className: cx('gl-select', className),
    "aria-invalid": error ? true : undefined
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options ? options.map(o => {
    const v = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v.value,
      value: v.value,
      disabled: v.disabled
    }, v.label);
  }) : children)));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Slider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Slider({
  min = 0,
  max = 100,
  value,
  defaultValue,
  onChange,
  hue,
  className,
  style,
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultValue != null ? defaultValue : (min + max) / 2);
  const v = value != null ? value : inner;
  const pct = (v - min) / (max - min) * 100 + '%';
  return /*#__PURE__*/React.createElement("input", _extends({
    type: "range",
    min: min,
    max: max,
    value: v,
    className: cx('gl-slider', hue && 'gl-slider--hue', className),
    style: {
      '--pct': pct,
      ...style
    },
    onChange: e => {
      setInner(Number(e.target.value));
      onChange && onChange(e);
    }
  }, rest));
}
Object.assign(__ds_scope, { Slider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Slider.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Switch({
  label,
  hint,
  className,
  ...rest
}) {
  const input = /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    className: cx('gl-switch', className)
  }, rest));
  if (!label) return input;
  return /*#__PURE__*/React.createElement("label", {
    className: "gl-choice"
  }, input, /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__text"
  }, /*#__PURE__*/React.createElement("span", null, label), hint && /*#__PURE__*/React.createElement("span", {
    className: "gl-choice__hint"
  }, hint)));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Textarea({
  label,
  hint,
  error,
  id,
  className,
  ...rest
}) {
  const auto = React.useId();
  const fid = id || auto;
  return /*#__PURE__*/React.createElement(__ds_scope.Field, {
    label: label,
    hint: hint,
    error: error,
    htmlFor: fid
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    className: cx('gl-textarea', className),
    "aria-invalid": error ? true : undefined
  }, rest)));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function NavBar({
  brand,
  links = [],
  actions,
  onNavigate,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: cx('gl-nav', className)
  }, rest), brand && /*#__PURE__*/React.createElement("span", {
    className: "gl-nav__brand"
  }, brand), /*#__PURE__*/React.createElement("div", {
    className: "gl-nav__links"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.id || l.label,
    href: l.href || '#',
    className: "gl-nav__link",
    "aria-current": l.active ? 'page' : undefined,
    "aria-disabled": l.disabled || undefined,
    onClick: e => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(l);
      }
    }
  }, l.label))), actions && /*#__PURE__*/React.createElement("div", {
    className: "gl-nav__actions"
  }, actions));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultValue != null ? defaultValue : items[0] && items[0].id);
  const v = value != null ? value : inner;
  const active = items.find(i => i.id === v);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cx('gl-tabs', className)
  }, rest), /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    className: "gl-tabs__list"
  }, items.map(i => /*#__PURE__*/React.createElement("button", {
    key: i.id,
    type: "button",
    role: "tab",
    "aria-selected": i.id === v,
    disabled: i.disabled,
    className: "gl-tab",
    onClick: () => {
      setInner(i.id);
      onChange && onChange(i.id);
    }
  }, i.label))), active && active.content != null && /*#__PURE__*/React.createElement("div", {
    role: "tabpanel"
  }, active.content));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/prism/PrismPanel.jsx
try { (() => {
const KEY = 'glass-prism-state';
const DEFAULTS = {
  mode: 'system',
  mix: 'analogous',
  hue: 263,
  contrast: 'aa',
  chroma: 1,
  swatch: 'Royal Default',
  palette: null
};
const MIX = {
  analogous: 35,
  split: 150,
  complement: 180
};
const SWATCHES = [['Royal Default', .5, .18, 263], ['Navy Blue', .25, .12, 250], ['Plum Noir', .38, .16, 320], ['Cyber Cyan', .72, .2, 195], ['Cyber Magenta', .62, .3, 350], ['Acid Lime', .82, .22, 130], ['Hot Coral', .68, .22, 25], ['Sage Pastel', .78, .06, 150], ['Desert Adobe', .62, .08, 55], ['Forest Moss', .5, .07, 142], ['Purple & Magenta', .45, .22, 320], ['Emerald & Gold', .6, .16, 117]].map(s => ({
  name: s[0],
  l: s[1],
  c: s[2],
  h: s[3]
}));
const PALETTES = [{
  name: 'Royal & Gold',
  primary: 263,
  accent: 90,
  companion: 160,
  chroma: 1.1,
  chromaAccent: 1,
  lamp: .14,
  colors: ['oklch(.5 .18 263)', 'oklch(.98 0 0)', 'oklch(.8 .15 90)', 'oklch(.28 .1 260)', 'oklch(.6 .14 160)', 'oklch(.5 .2 20)']
}, {
  name: 'Charcoal Noir',
  primary: 260,
  accent: 20,
  companion: 260,
  chroma: .08,
  chromaAccent: 1.15,
  lamp: .015,
  colors: ['oklch(.15 0 0)', 'oklch(.3 0 0)', 'oklch(.55 0 0)', 'oklch(.75 0 0)', 'oklch(.5 .2 20)']
}, {
  name: 'Pride',
  primary: 300,
  accent: 30,
  companion: 200,
  chroma: 1.15,
  chromaAccent: 1.15,
  lamp: .16,
  colors: ['oklch(.62 .22 25)', 'oklch(.75 .17 60)', 'oklch(.9 .17 100)', 'oklch(.65 .18 145)', 'oklch(.55 .18 260)', 'oklch(.5 .18 310)', 'oklch(.8 .1 220)', 'oklch(.82 .1 350)']
}, {
  name: 'Halloween',
  primary: 55,
  accent: 310,
  companion: 15,
  chroma: 1.05,
  chromaAccent: .8,
  lamp: .14,
  colors: ['oklch(.15 0 0)', 'oklch(.38 .07 55)', 'oklch(.7 .17 55)', 'oklch(.32 .12 310)', 'oklch(.36 .12 15)']
}, {
  name: 'Christmas',
  primary: 150,
  accent: 27,
  companion: 90,
  chroma: .95,
  chromaAccent: 1.2,
  lamp: .14,
  colors: ['oklch(.45 .12 150)', 'oklch(.55 .21 27)', 'oklch(.98 0 0)', 'oklch(.8 .14 90)']
}, {
  name: 'Patriotic',
  primary: 262,
  accent: 27,
  companion: 250,
  chroma: 1.1,
  chromaAccent: 1.25,
  lamp: .14,
  colors: ['oklch(.55 .22 27)', 'oklch(.98 0 0)', 'oklch(.5 .18 262)', 'oklch(.28 .1 262)']
}, {
  name: 'Lavender Spring',
  primary: 300,
  accent: 150,
  companion: 350,
  chroma: .6,
  chromaAccent: .6,
  lamp: .12,
  colors: ['oklch(.86 .06 300)', 'oklch(.9 .07 150)', 'oklch(.9 .06 350)', 'oklch(.93 .07 95)']
}];
function compute(s) {
  const attrs = {
    'data-mode': s.mode === 'system' ? null : s.mode,
    'data-contrast': s.contrast === 'aaa' ? 'aaa' : null
  };
  const p = s.palette && PALETTES.find(x => x.name === s.palette);
  const vars = p ? {
    '--hue': String(p.primary),
    '--accent-shift': '35',
    '--chroma': String(p.chroma),
    '--palette-hue-primary': String(p.primary),
    '--palette-hue-accent': String(p.accent),
    '--palette-hue-companion': String(p.companion),
    '--palette-chroma-accent': String(p.chromaAccent),
    '--palette-lamp-chroma': String(p.lamp)
  } : {
    '--hue': String(s.hue),
    '--accent-shift': String(MIX[s.mix]),
    '--chroma': String(s.chroma)
  };
  return {
    attrs,
    vars
  };
}
function apply(s, root) {
  root = root || document.documentElement;
  const a = compute(s);
  ['--palette-hue-primary', '--palette-hue-accent', '--palette-hue-companion', '--palette-chroma-accent', '--palette-lamp-chroma'].forEach(v => root.style.removeProperty(v));
  Object.keys(a.attrs).forEach(k => a.attrs[k] == null ? root.removeAttribute(k) : root.setAttribute(k, a.attrs[k]));
  Object.keys(a.vars).forEach(k => root.style.setProperty(k, a.vars[k]));
  return a;
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s ? {
      ...DEFAULTS,
      ...s
    } : {
      ...DEFAULTS
    };
  } catch (e) {
    return {
      ...DEFAULTS
    };
  }
}
function save(s) {
  try {
    const {
      applied,
      ...rest
    } = s;
    localStorage.setItem(KEY, JSON.stringify({
      ...rest,
      applied: compute(s)
    }));
  } catch (e) {}
}
/** Theme engine: PrismTheme.apply(state), .load(), .save(state), .defaults, .swatches, .palettes */
const PrismTheme = {
  key: KEY,
  defaults: DEFAULTS,
  swatches: SWATCHES,
  palettes: PALETTES,
  compute,
  apply,
  load,
  save
};
function PrismPanel({
  subtitle = 'Glass',
  defaultOpen = false
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [s, setS] = React.useState(load);
  const [drag, setDrag] = React.useState(null);
  const wrap = React.useRef(null);
  React.useEffect(() => {
    apply(s);
    save(s);
  }, [s]);
  React.useEffect(() => {
    if (!open) return;
    const k = e => {
      if (e.key === 'Escape') setOpen(false);
    };
    const c = e => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', k);
    document.addEventListener('mousedown', c);
    return () => {
      document.removeEventListener('keydown', k);
      document.removeEventListener('mousedown', c);
    };
  }, [open]);
  const set = patch => setS(p => ({
    ...p,
    ...patch
  }));
  const commit = () => {
    if (drag != null) {
      set({
        hue: drag
      });
      setDrag(null);
    }
  };
  const locked = !!s.palette;
  const hue = drag != null ? drag : s.hue;
  return /*#__PURE__*/React.createElement("div", {
    ref: wrap
  }, open && /*#__PURE__*/React.createElement("div", {
    className: "gl-prism",
    role: "dialog",
    "aria-label": "Prism control panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "gl-prism__title"
  }, "Prism"), /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__sub"
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, "Mode"), /*#__PURE__*/React.createElement(__ds_scope.SegmentedControl, {
    block: true,
    "aria-label": "Mode",
    value: s.mode,
    onChange: v => set({
      mode: v
    }),
    options: [{
      value: 'light',
      label: 'Light'
    }, {
      value: 'dark',
      label: 'Dark'
    }, {
      value: 'hybrid',
      label: 'Hybrid'
    }, {
      value: 'system',
      label: 'System'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec",
    "aria-disabled": locked || undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, "Mixing model"), /*#__PURE__*/React.createElement(__ds_scope.SegmentedControl, {
    block: true,
    "aria-label": "Mixing model",
    disabled: locked,
    value: s.mix,
    onChange: v => set({
      mix: v
    }),
    options: [{
      value: 'analogous',
      label: 'Analogous',
      title: 'Accent = hue + 35°'
    }, {
      value: 'split',
      label: 'Split-comp',
      title: 'Accent = hue + 150°'
    }, {
      value: 'complement',
      label: 'Complement',
      title: 'Accent = hue + 180°'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec",
    "aria-disabled": locked || undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, /*#__PURE__*/React.createElement("span", null, "Hue"), /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__readout"
  }, hue, "\xB0")), /*#__PURE__*/React.createElement(__ds_scope.Slider, {
    hue: true,
    "aria-label": "Hue",
    min: 0,
    max: 360,
    step: 1,
    disabled: locked,
    value: hue,
    onChange: e => setDrag(Number(e.target.value)),
    onPointerUp: commit,
    onKeyUp: commit,
    onBlur: commit
  })), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, "Contrast"), /*#__PURE__*/React.createElement(__ds_scope.SegmentedControl, {
    block: true,
    "aria-label": "Contrast",
    value: s.contrast,
    onChange: v => set({
      contrast: v
    }),
    options: [{
      value: 'aa',
      label: 'AA'
    }, {
      value: 'aaa',
      label: 'AAA'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, "Swatches (hue + mixing model)"), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__chips"
  }, SWATCHES.map(w => /*#__PURE__*/React.createElement("button", {
    key: w.name,
    type: "button",
    className: "gl-prism__chip",
    title: w.name,
    "aria-label": w.name,
    "aria-pressed": !s.palette && s.swatch === w.name,
    style: {
      background: 'oklch(' + w.l + ' ' + w.c + ' ' + w.h + ')'
    },
    onClick: () => set({
      hue: w.h,
      chroma: +(w.c / .18).toFixed(3),
      swatch: w.name,
      palette: null
    })
  })))), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__sec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-prism__label"
  }, "Palettes (fixed schemes)"), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__chips"
  }, PALETTES.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.name,
    type: "button",
    className: "gl-prism__chip",
    title: p.name,
    "aria-label": p.name,
    "aria-pressed": s.palette === p.name,
    style: {
      background: 'linear-gradient(135deg,' + p.colors.join(',') + ')'
    },
    onClick: () => set({
      palette: p.name,
      swatch: null
    })
  })))), /*#__PURE__*/React.createElement("div", {
    className: "gl-prism__foot"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    block: true,
    onClick: () => {
      setDrag(null);
      setS({
        ...DEFAULTS
      });
    }
  }, "Reset to defaults"))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "gl-prism-trigger",
    "aria-label": "Open Prism control panel",
    "aria-expanded": open,
    onClick: () => setOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3.5 21.5 20h-19Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.6 12.5h4.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7.4 16.3h9.2",
    opacity: ".45"
  }))));
}
Object.assign(__ds_scope, { PrismTheme, PrismPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/prism/PrismPanel.jsx", error: String((e && e.message) || e) }); }

// components/prism/prism-boot.js
try { (() => {
/* Load synchronously in <head> to restore the saved Prism state before first paint. */
(function () {
  try {
    var s = JSON.parse(localStorage.getItem('glass-prism-state') || 'null');
    if (!s || !s.applied) return;
    var r = document.documentElement,
      a = s.applied;
    for (var k in a.attrs) {
      if (a.attrs[k] == null) r.removeAttribute(k);else r.setAttribute(k, a.attrs[k]);
    }
    for (var v in a.vars) r.style.setProperty(v, a.vars[v]);
  } catch (e) {}
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/prism/prism-boot.js", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Card({
  title,
  description,
  footer,
  interactive,
  selected,
  className,
  children,
  ...rest
}) {
  const Tag = interactive ? 'button' : 'div';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    type: interactive ? 'button' : undefined,
    className: cx('gl-card', interactive && 'gl-card--interactive', !interactive && selected && 'gl-card--selected', className),
    "aria-pressed": interactive && selected != null ? !!selected : undefined
  }, rest), title && /*#__PURE__*/React.createElement("h3", {
    className: "gl-card__title"
  }, title), description && /*#__PURE__*/React.createElement("p", {
    className: "gl-card__desc"
  }, description), children, footer && /*#__PURE__*/React.createElement("div", {
    className: "gl-card__footer"
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ListRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function ListRow({
  title,
  subtitle,
  leading,
  trailing,
  selected,
  disabled,
  onClick,
  className,
  ...rest
}) {
  const Tag = onClick ? 'button' : 'div';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    type: onClick ? 'button' : undefined,
    className: cx('gl-row', onClick && 'gl-row--interactive', className),
    "aria-selected": selected || undefined,
    "aria-disabled": disabled || undefined,
    disabled: onClick ? disabled : undefined,
    onClick: onClick
  }, rest), leading, /*#__PURE__*/React.createElement("span", {
    className: "gl-row__main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gl-row__title"
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    className: "gl-row__sub"
  }, subtitle)), trailing && /*#__PURE__*/React.createElement("span", {
    className: "gl-row__trail"
  }, trailing));
}
Object.assign(__ds_scope, { ListRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ListRow.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Panel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Panel({
  title,
  actions,
  flush,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    className: cx('gl-panel', className)
  }, rest), (title || actions) && /*#__PURE__*/React.createElement("header", {
    className: "gl-panel__bar"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "gl-panel__title"
  }, title), actions && /*#__PURE__*/React.createElement("div", {
    className: "gl-panel__actions"
  }, actions)), /*#__PURE__*/React.createElement("div", {
    className: "gl-panel__body",
    style: flush ? {
      padding: 0
    } : undefined
  }, children));
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Panel.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Section.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Section({
  title,
  description,
  actions,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    className: cx('gl-section', className)
  }, rest), (title || actions) && /*#__PURE__*/React.createElement("div", {
    className: "gl-section__head"
  }, /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("h2", {
    className: "gl-section__title"
  }, title), description && /*#__PURE__*/React.createElement("p", {
    className: "gl-section__desc"
  }, description)), actions), children);
}
Object.assign(__ds_scope, { Section });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Section.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Table.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Table({
  columns,
  rows,
  rowKey = 'id',
  selectedKey,
  onRowClick,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cx('gl-table-wrap', className)
  }, rest), /*#__PURE__*/React.createElement("table", {
    className: cx('gl-table', onRowClick && 'gl-table--interactive')
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    className: c.align === 'right' ? 'gl-num' : undefined
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => {
    const k = r[rowKey] != null ? r[rowKey] : i;
    return /*#__PURE__*/React.createElement("tr", {
      key: k,
      "aria-selected": selectedKey != null && selectedKey === k || undefined,
      tabIndex: onRowClick ? 0 : undefined,
      onClick: onRowClick ? () => onRowClick(r) : undefined,
      onKeyDown: onRowClick ? e => {
        if (e.key === 'Enter') onRowClick(r);
      } : undefined
    }, columns.map(c => /*#__PURE__*/React.createElement("td", {
      key: c.key,
      className: c.align === 'right' ? 'gl-num' : undefined
    }, c.render ? c.render(r) : r[c.key])));
  }))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Table.jsx", error: String((e && e.message) || e) }); }

// ui_kits/showcase/Dashboard.jsx
try { (() => {
(function () {
  const {
    Panel,
    Card,
    Button,
    Badge,
    Tabs,
    Table,
    ListRow,
    Switch,
    Slider,
    Dialog,
    Tooltip,
    SegmentedControl
  } = window.GL;
  const TONE = {
    Verified: 'success',
    Pending: 'warning',
    Rejected: 'danger'
  };
  const SEED = [{
    id: 'A-1042',
    name: 'Amina Yusuf',
    country: 'Pakistan',
    submitted: '12 May',
    status: 'Pending',
    risk: 'Low'
  }, {
    id: 'A-1041',
    name: 'Daniel Okafor',
    country: 'Canada',
    submitted: '12 May',
    status: 'Verified',
    risk: 'Low'
  }, {
    id: 'A-1040',
    name: 'Priya Raman',
    country: 'United Kingdom',
    submitted: '11 May',
    status: 'Pending',
    risk: 'Medium'
  }, {
    id: 'A-1039',
    name: 'Lukas Meyer',
    country: 'Germany',
    submitted: '10 May',
    status: 'Rejected',
    risk: 'High'
  }, {
    id: 'A-1038',
    name: 'Sara Haddad',
    country: 'Canada',
    submitted: '9 May',
    status: 'Verified',
    risk: 'Low'
  }];
  function DashboardScreen({
    toast
  }) {
    const [rows, setRows] = React.useState(SEED);
    const [tab, setTab] = React.useState('all');
    const [open, setOpen] = React.useState(null);
    const [range, setRange] = React.useState('30 days');
    const shown = rows.filter(r => tab === 'all' || r.status.toLowerCase() === tab);
    const count = s => rows.filter(r => r.status === s).length;
    const decide = status => {
      setRows(rs => rs.map(r => r.id === open.id ? {
        ...r,
        status
      } : r));
      toast(status === 'Verified' ? 'Application approved' : 'Application rejected', open.name + ' · ' + open.id, status === 'Verified' ? 'success' : 'danger');
      setOpen(null);
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 16,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Applications"), /*#__PURE__*/React.createElement("p", {
      className: "muted"
    }, "Identity checks submitted through the verification form.")), /*#__PURE__*/React.createElement(SegmentedControl, {
      "aria-label": "Range",
      options: ['7 days', '30 days', 'Year'],
      value: range,
      onChange: setRange
    })), /*#__PURE__*/React.createElement("div", {
      className: "grid-4"
    }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("span", {
      className: "muted"
    }, "Total"), /*#__PURE__*/React.createElement("span", {
      className: "stat"
    }, rows.length)), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("span", {
      className: "muted"
    }, "Pending"), /*#__PURE__*/React.createElement("span", {
      className: "stat"
    }, count('Pending'))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("span", {
      className: "muted"
    }, "Verified"), /*#__PURE__*/React.createElement("span", {
      className: "stat"
    }, count('Verified'))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("span", {
      className: "muted"
    }, "Rejected"), /*#__PURE__*/React.createElement("span", {
      className: "stat"
    }, count('Rejected')))), /*#__PURE__*/React.createElement("div", {
      className: "grid-2",
      style: {
        gridTemplateColumns: 'minmax(0,2fr) minmax(260px,1fr)'
      }
    }, /*#__PURE__*/React.createElement(Panel, {
      title: "Queue",
      actions: /*#__PURE__*/React.createElement(Tooltip, {
        label: "Download as CSV"
      }, /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => toast('Export started', 'The file will download shortly.', 'primary')
      }, "Export"))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      value: tab,
      onChange: setTab,
      items: [{
        id: 'all',
        label: 'All'
      }, {
        id: 'pending',
        label: 'Pending'
      }, {
        id: 'verified',
        label: 'Verified'
      }, {
        id: 'rejected',
        label: 'Rejected'
      }]
    }), /*#__PURE__*/React.createElement(Table, {
      selectedKey: open && open.id,
      onRowClick: setOpen,
      columns: [{
        key: 'id',
        label: 'ID'
      }, {
        key: 'name',
        label: 'Applicant'
      }, {
        key: 'country',
        label: 'Country'
      }, {
        key: 'submitted',
        label: 'Submitted'
      }, {
        key: 'status',
        label: 'Status',
        render: r => /*#__PURE__*/React.createElement(Badge, {
          tone: TONE[r.status],
          dot: true
        }, r.status)
      }],
      rows: shown
    }), shown.length === 0 && /*#__PURE__*/React.createElement("p", {
      className: "muted"
    }, "Nothing in this view."))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-6)'
      }
    }, /*#__PURE__*/React.createElement(Panel, {
      title: "Activity",
      flush: true
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 8
      }
    }, /*#__PURE__*/React.createElement(ListRow, {
      title: "A-1041 approved",
      subtitle: "Daniel Okafor",
      trailing: "2h"
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "A-1042 submitted",
      subtitle: "Amina Yusuf",
      trailing: "3h"
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "A-1039 rejected",
      subtitle: "Lukas Meyer",
      trailing: "2d"
    }))), /*#__PURE__*/React.createElement(Panel, {
      title: "Review settings"
    }, /*#__PURE__*/React.createElement("div", {
      className: "form"
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Auto-approve low risk",
      hint: "Applies to new submissions"
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Email me on new submissions",
      defaultChecked: true
    }), /*#__PURE__*/React.createElement("label", {
      className: "gl-field"
    }, /*#__PURE__*/React.createElement("span", {
      className: "gl-field__label"
    }, "Daily review limit"), /*#__PURE__*/React.createElement(Slider, {
      min: 0,
      max: 100,
      defaultValue: 60,
      "aria-label": "Daily review limit"
    })))))), /*#__PURE__*/React.createElement(Dialog, {
      open: !!open,
      title: open ? open.name : '',
      onClose: () => setOpen(null),
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        onClick: () => setOpen(null)
      }, "Close"), /*#__PURE__*/React.createElement(Button, {
        variant: "danger",
        onClick: () => decide('Rejected')
      }, "Reject"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: () => decide('Verified')
      }, "Approve"))
    }, open && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ListRow, {
      title: "Application",
      trailing: open.id
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Country",
      trailing: open.country
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Risk",
      trailing: open.risk
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Status",
      trailing: /*#__PURE__*/React.createElement(Badge, {
        tone: TONE[open.status],
        dot: true
      }, open.status)
    }))));
  }
  window.DashboardScreen = DashboardScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/showcase/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/showcase/Home.jsx
try { (() => {
(function () {
  const {
    Panel,
    Card,
    Button,
    Badge,
    Input,
    Select,
    Textarea,
    Checkbox,
    Table,
    Section
  } = window.GL;
  function HomeScreen({
    go,
    toast
  }) {
    const [sent, setSent] = React.useState(false);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Panel, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 'var(--space-10) var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-5)',
        alignItems: 'flex-start',
        maxWidth: 720
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "primary"
    }, "Design system"), /*#__PURE__*/React.createElement("h1", {
      style: {
        font: 'var(--type-display)',
        letterSpacing: 'var(--tracking-display)'
      }
    }, "One hue in, a whole interface out"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: 'var(--type-body)',
        fontSize: 'var(--text-lg)',
        color: 'var(--text-secondary)'
      }
    }, "Glass derives every colour, surface and state from a single brand hue. Open the Prism control in the bottom-left corner to change it."), /*#__PURE__*/React.createElement("div", {
      className: "row"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      onClick: () => go('dashboard')
    }, "Open dashboard"), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      onClick: () => go('verify')
    }, "Start verification")))), /*#__PURE__*/React.createElement("div", {
      className: "grid-3"
    }, /*#__PURE__*/React.createElement(Card, {
      interactive: true,
      title: "Dashboard",
      description: "Stats, a filterable table, an activity list and settings.",
      footer: /*#__PURE__*/React.createElement(Badge, null, "Tabs, table, dialog"),
      onClick: () => go('dashboard')
    }), /*#__PURE__*/React.createElement(Card, {
      interactive: true,
      title: "Verification form",
      description: "A four-step KYC flow with validation and a review step.",
      footer: /*#__PURE__*/React.createElement(Badge, null, "Inputs, radios, select"),
      onClick: () => go('verify')
    }), /*#__PURE__*/React.createElement(Card, {
      interactive: true,
      title: "Library",
      description: "Tokens and every component in every state.",
      footer: /*#__PURE__*/React.createElement(Badge, null, "Reference"),
      onClick: () => go('library')
    })), /*#__PURE__*/React.createElement("div", {
      className: "grid-2"
    }, /*#__PURE__*/React.createElement(Panel, {
      title: "Get in touch"
    }, /*#__PURE__*/React.createElement("form", {
      className: "form",
      onSubmit: e => {
        e.preventDefault();
        setSent(true);
        toast('Message sent', 'We reply within two working days.');
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "form-2"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Name",
      required: true,
      placeholder: "Your name"
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Email",
      type: "email",
      required: true,
      placeholder: "name@example.com"
    })), /*#__PURE__*/React.createElement(Select, {
      label: "Topic",
      placeholder: "Choose a topic",
      options: ['Sales', 'Support', 'Partnerships']
    }), /*#__PURE__*/React.createElement(Textarea, {
      label: "Message",
      rows: 3,
      placeholder: "How can we help?"
    }), /*#__PURE__*/React.createElement(Checkbox, {
      label: "Send me a copy"
    }), /*#__PURE__*/React.createElement("div", {
      className: "row"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      type: "submit"
    }, "Send message"), sent && /*#__PURE__*/React.createElement(Badge, {
      tone: "success",
      dot: true
    }, "Sent")))), /*#__PURE__*/React.createElement(Section, {
      title: "Modes",
      description: "Three designed modes. System follows the operating system between light and dark.",
      style: {
        paddingTop: 0
      }
    }, /*#__PURE__*/React.createElement(Table, {
      columns: [{
        key: 'mode',
        label: 'Mode'
      }, {
        key: 'ground',
        label: 'Ground'
      }, {
        key: 'text',
        label: 'Text'
      }, {
        key: 'veil',
        label: 'Panel veil',
        align: 'right'
      }],
      rows: [{
        id: 1,
        mode: 'Light',
        ground: 'Near-white',
        text: 'Ink',
        veil: '0.50'
      }, {
        id: 2,
        mode: 'Dark',
        ground: 'L 0.16',
        text: 'Near-white',
        veil: '0.40'
      }, {
        id: 3,
        mode: 'Hybrid',
        ground: 'L 0.40',
        text: 'Near-white',
        veil: '0.42'
      }]
    }))));
  }
  window.HomeScreen = HomeScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/showcase/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/showcase/Kyc.jsx
try { (() => {
(function () {
  const {
    Panel,
    Card,
    Button,
    Badge,
    Input,
    Select,
    Textarea,
    Checkbox,
    Radio,
    ListRow,
    Dialog,
    Tabs
  } = window.GL;
  const STEPS = [['details', 'Your details'], ['address', 'Address'], ['documents', 'Documents'], ['review', 'Review']];
  function KycScreen({
    go,
    toast
  }) {
    const [step, setStep] = React.useState(0);
    const [f, setF] = React.useState({
      first: '',
      last: '',
      dob: '',
      nationality: '',
      line1: '',
      city: '',
      postcode: '',
      country: '',
      doc: 'passport',
      number: '',
      notes: '',
      consent: false
    });
    const [tried, setTried] = React.useState(false);
    const [confirm, setConfirm] = React.useState(false);
    const [done, setDone] = React.useState(false);
    const set = k => e => setF(p => ({
      ...p,
      [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value
    }));
    const need = {
      0: ['first', 'last', 'dob', 'nationality'],
      1: ['line1', 'city', 'postcode', 'country'],
      2: ['number'],
      3: []
    }[step];
    const err = k => tried && !f[k] ? 'Required' : undefined;
    const next = () => {
      if (need.some(k => !f[k])) {
        setTried(true);
        return;
      }
      setTried(false);
      setStep(s => s + 1);
    };
    if (done) return /*#__PURE__*/React.createElement(Panel, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 'var(--space-10) var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "success",
      dot: true
    }, "Submitted"), /*#__PURE__*/React.createElement("h1", null, "We have your application"), /*#__PURE__*/React.createElement("p", {
      className: "muted",
      style: {
        maxWidth: '52ch'
      }
    }, "Reviews usually take one working day. We will email you with the result."), /*#__PURE__*/React.createElement("div", {
      className: "row"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: () => go('dashboard')
    }, "View dashboard"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => {
        setDone(false);
        setStep(0);
      }
    }, "Start again"))));
    return /*#__PURE__*/React.createElement("div", {
      className: "grid-2",
      style: {
        gridTemplateColumns: 'minmax(0,2fr) minmax(240px,1fr)'
      }
    }, /*#__PURE__*/React.createElement(Panel, {
      title: "Verify your identity",
      actions: /*#__PURE__*/React.createElement(Badge, null, "Step ", step + 1, " of 4")
    }, /*#__PURE__*/React.createElement("div", {
      className: "form"
    }, /*#__PURE__*/React.createElement(Tabs, {
      value: STEPS[step][0],
      onChange: id => {
        const i = STEPS.findIndex(s => s[0] === id);
        if (i < step) {
          setTried(false);
          setStep(i);
        }
      },
      items: STEPS.map((s, i) => ({
        id: s[0],
        label: s[1],
        disabled: i > step
      }))
    }), step === 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "form-2"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "First name",
      value: f.first,
      onChange: set('first'),
      error: err('first')
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Last name",
      value: f.last,
      onChange: set('last'),
      error: err('last')
    })), /*#__PURE__*/React.createElement("div", {
      className: "form-2"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Date of birth",
      type: "date",
      value: f.dob,
      onChange: set('dob'),
      error: err('dob')
    }), /*#__PURE__*/React.createElement(Select, {
      label: "Nationality",
      placeholder: "Choose",
      value: f.nationality,
      onChange: set('nationality'),
      error: err('nationality'),
      options: ['Canadian', 'Pakistani', 'British', 'German']
    }))), step === 1 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Input, {
      label: "Address line",
      value: f.line1,
      onChange: set('line1'),
      error: err('line1'),
      hint: "Where you live now"
    }), /*#__PURE__*/React.createElement("div", {
      className: "form-2"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "City",
      value: f.city,
      onChange: set('city'),
      error: err('city')
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Postcode",
      value: f.postcode,
      onChange: set('postcode'),
      error: err('postcode')
    })), /*#__PURE__*/React.createElement(Select, {
      label: "Country",
      placeholder: "Choose a country",
      value: f.country,
      onChange: set('country'),
      error: err('country'),
      options: ['Canada', 'Pakistan', 'United Kingdom', 'Germany']
    })), step === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "gl-field"
    }, /*#__PURE__*/React.createElement("span", {
      className: "gl-field__label"
    }, "Document type"), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        gap: 24
      }
    }, [['passport', 'Passport'], ['id', 'National ID'], ['licence', 'Driving licence']].map(d => /*#__PURE__*/React.createElement(Radio, {
      key: d[0],
      name: "doc",
      value: d[0],
      label: d[1],
      checked: f.doc === d[0],
      onChange: set('doc')
    })))), /*#__PURE__*/React.createElement(Input, {
      label: "Document number",
      value: f.number,
      onChange: set('number'),
      error: err('number')
    }), /*#__PURE__*/React.createElement(Textarea, {
      label: "Notes for the reviewer",
      rows: 3,
      value: f.notes,
      onChange: set('notes'),
      hint: "Optional"
    })), step === 3 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(ListRow, {
      title: "Name",
      trailing: f.first + ' ' + f.last
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Date of birth",
      trailing: f.dob
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Address",
      trailing: f.line1 + ', ' + f.city + ' ' + f.postcode
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Country",
      trailing: f.country
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Document",
      trailing: f.doc + ' · ' + f.number
    })), /*#__PURE__*/React.createElement(Checkbox, {
      label: "I confirm these details are correct",
      hint: "You cannot edit them after submitting",
      checked: f.consent,
      onChange: set('consent')
    })), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        justifyContent: 'space-between',
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      disabled: step === 0,
      onClick: () => {
        setTried(false);
        setStep(s => s - 1);
      }
    }, "Back"), step < 3 ? /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: next
    }, "Continue") : /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      disabled: !f.consent,
      onClick: () => setConfirm(true)
    }, "Submit application")))), /*#__PURE__*/React.createElement(Card, {
      title: "What you need",
      description: "Have these ready before you start."
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ListRow, {
      title: "Photo ID",
      subtitle: "Passport, national ID or licence"
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Current address",
      subtitle: "As shown on a recent bill"
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Five minutes",
      subtitle: "You can go back at any step"
    }))), /*#__PURE__*/React.createElement(Dialog, {
      open: confirm,
      title: "Submit your application?",
      onClose: () => setConfirm(false),
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        onClick: () => setConfirm(false)
      }, "Keep editing"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: () => {
          setConfirm(false);
          setDone(true);
          toast('Application submitted', 'We will email you with the result.');
        }
      }, "Submit"))
    }, "You will not be able to change your details after this."));
  }
  window.KycScreen = KycScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/showcase/Kyc.jsx", error: String((e && e.message) || e) }); }

// ui_kits/showcase/Library.jsx
try { (() => {
(function () {
  const G = window.GL;
  const {
    Panel,
    Section,
    Card,
    Button,
    Badge,
    Input,
    Textarea,
    Select,
    Checkbox,
    Radio,
    Switch,
    Slider,
    SegmentedControl,
    Tabs,
    ListRow,
    Table,
    Tooltip,
    Toast,
    Dialog,
    NavBar
  } = G;
  const Sw = ({
    v,
    label
  }) => /*#__PURE__*/React.createElement("div", {
    className: "sw"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      background: 'var(--' + v + ')'
    }
  }), /*#__PURE__*/React.createElement("span", null, label));
  const COLORS = [['bg', 'Background'], ['surface-1', 'Surface 1'], ['surface-2', 'Surface 2'], ['surface-3', 'Surface 3'], ['border-strong', 'Border'], ['primary', 'Primary'], ['primary-strong', 'Primary strong'], ['primary-soft', 'Primary soft'], ['accent', 'Accent'], ['success', 'Success'], ['warning', 'Warning'], ['danger', 'Danger']];
  function LibraryScreen() {
    const [dlg, setDlg] = React.useState(false);
    return /*#__PURE__*/React.createElement(Panel, {
      title: "Library"
    }, /*#__PURE__*/React.createElement(Section, {
      title: "Colour",
      description: "All roles are OKLCH and derive from the brand hue.",
      style: {
        paddingTop: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(110px,1fr))',
        gap: 12
      }
    }, COLORS.map(c => /*#__PURE__*/React.createElement(Sw, {
      key: c[0],
      v: c[0],
      label: c[1]
    })))), /*#__PURE__*/React.createElement(Section, {
      title: "Type",
      description: "Humanist sans, ratio 1.25, display weight 600."
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-display)'
      }
    }, "Display"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-h1)'
      }
    }, "Heading one"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-h2)'
      }
    }, "Heading two"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-h3)'
      }
    }, "Heading three"), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-body)'
      }
    }, "Body text at 1rem with 1.5 leading."), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-muted)'
      }
    }, "Caption text"))), /*#__PURE__*/React.createElement(Section, {
      title: "Buttons"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary"
    }, "Primary"), /*#__PURE__*/React.createElement(Button, null, "Secondary"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost"
    }, "Ghost"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger"
    }, "Danger"), /*#__PURE__*/React.createElement(Button, {
      selected: true
    }, "Selected"), /*#__PURE__*/React.createElement(Button, {
      disabled: true
    }, "Disabled"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm"
    }, "Small"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg"
    }, "Large"))), /*#__PURE__*/React.createElement(Section, {
      title: "Form controls"
    }, /*#__PURE__*/React.createElement("div", {
      className: "form-2"
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Text input",
      placeholder: "Placeholder",
      hint: "Helper text"
    }), /*#__PURE__*/React.createElement(Input, {
      label: "With error",
      defaultValue: "12",
      error: "Enter a valid postcode"
    }), /*#__PURE__*/React.createElement(Select, {
      label: "Select",
      placeholder: "Choose",
      options: ['One', 'Two', 'Three']
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Disabled",
      disabled: true,
      defaultValue: "Not editable"
    })), /*#__PURE__*/React.createElement(Textarea, {
      label: "Textarea",
      rows: 2,
      placeholder: "Longer text"
    }), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        gap: 24
      }
    }, /*#__PURE__*/React.createElement(Checkbox, {
      label: "Checkbox",
      defaultChecked: true
    }), /*#__PURE__*/React.createElement(Checkbox, {
      label: "Mixed",
      indeterminate: true
    }), /*#__PURE__*/React.createElement(Radio, {
      name: "lib",
      label: "Radio A",
      defaultChecked: true
    }), /*#__PURE__*/React.createElement(Radio, {
      name: "lib",
      label: "Radio B"
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Switch",
      defaultChecked: true
    }), /*#__PURE__*/React.createElement(Switch, {
      label: "Disabled",
      disabled: true
    })), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        gap: 24
      }
    }, /*#__PURE__*/React.createElement(SegmentedControl, {
      "aria-label": "Example",
      options: ['Day', 'Week', 'Month'],
      defaultValue: "Week"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 200
      }
    }, /*#__PURE__*/React.createElement(Slider, {
      defaultValue: 35,
      "aria-label": "Example slider"
    })))), /*#__PURE__*/React.createElement(Section, {
      title: "Navigation"
    }, /*#__PURE__*/React.createElement(NavBar, {
      brand: "Glass",
      links: [{
        label: 'Active',
        active: true
      }, {
        label: 'Link'
      }, {
        label: 'Disabled',
        disabled: true
      }],
      actions: /*#__PURE__*/React.createElement(Button, {
        size: "sm"
      }, "Action")
    }), /*#__PURE__*/React.createElement(Tabs, {
      items: [{
        id: '1',
        label: 'First',
        content: /*#__PURE__*/React.createElement("p", {
          className: "muted"
        }, "First panel.")
      }, {
        id: '2',
        label: 'Second',
        content: /*#__PURE__*/React.createElement("p", {
          className: "muted"
        }, "Second panel.")
      }, {
        id: '3',
        label: 'Disabled',
        disabled: true
      }]
    })), /*#__PURE__*/React.createElement(Section, {
      title: "Surfaces"
    }, /*#__PURE__*/React.createElement("div", {
      className: "grid-3"
    }, /*#__PURE__*/React.createElement(Card, {
      title: "Card",
      description: "Static content."
    }), /*#__PURE__*/React.createElement(Card, {
      interactive: true,
      title: "Interactive card",
      description: "Hover and press."
    }), /*#__PURE__*/React.createElement(Card, {
      interactive: true,
      selected: true,
      title: "Selected card",
      description: "Ringed in primary."
    })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(ListRow, {
      title: "List row",
      subtitle: "Subtitle",
      trailing: /*#__PURE__*/React.createElement(Badge, {
        tone: "success",
        dot: true
      }, "Verified"),
      onClick: () => {}
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Selected row",
      selected: true,
      onClick: () => {},
      trailing: "Today"
    }), /*#__PURE__*/React.createElement(ListRow, {
      title: "Disabled row",
      disabled: true
    })), /*#__PURE__*/React.createElement(Table, {
      columns: [{
        key: 'a',
        label: 'Name'
      }, {
        key: 'b',
        label: 'Status',
        render: r => /*#__PURE__*/React.createElement(Badge, {
          tone: r.t
        }, r.b)
      }, {
        key: 'c',
        label: 'Amount',
        align: 'right'
      }],
      rows: [{
        id: 1,
        a: 'Invoice 1042',
        b: 'Paid',
        t: 'success',
        c: '$240.00'
      }, {
        id: 2,
        a: 'Invoice 1043',
        b: 'Pending',
        t: 'warning',
        c: '$1,120.00'
      }, {
        id: 3,
        a: 'Invoice 1044',
        b: 'Failed',
        t: 'danger',
        c: '$86.00'
      }],
      selectedKey: 2,
      onRowClick: () => {}
    })), /*#__PURE__*/React.createElement(Section, {
      title: "Feedback"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row"
    }, /*#__PURE__*/React.createElement(Badge, null, "Neutral"), /*#__PURE__*/React.createElement(Badge, {
      tone: "primary"
    }, "Primary"), /*#__PURE__*/React.createElement(Badge, {
      tone: "accent"
    }, "Accent"), /*#__PURE__*/React.createElement(Badge, {
      tone: "success",
      dot: true
    }, "Success"), /*#__PURE__*/React.createElement(Badge, {
      tone: "warning",
      dot: true
    }, "Warning"), /*#__PURE__*/React.createElement(Badge, {
      tone: "danger",
      dot: true
    }, "Danger"), /*#__PURE__*/React.createElement(Badge, {
      tone: "solid"
    }, "12"), /*#__PURE__*/React.createElement(Tooltip, {
      label: "Tooltip text"
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm"
    }, "Hover for tooltip")), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: () => setDlg(true)
    }, "Open dialog")), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement(Toast, {
      tone: "success",
      title: "Details saved",
      onClose: () => {}
    }, "We will email you when the review is done."), /*#__PURE__*/React.createElement(Toast, {
      tone: "warning",
      title: "Session ends in 2 minutes"
    }), /*#__PURE__*/React.createElement(Toast, {
      tone: "danger",
      title: "Upload failed"
    }, "The file is larger than 10 MB."))), /*#__PURE__*/React.createElement(Dialog, {
      open: dlg,
      title: "Dialog",
      onClose: () => setDlg(false),
      footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        onClick: () => setDlg(false)
      }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
        variant: "primary",
        onClick: () => setDlg(false)
      }, "Confirm"))
    }, "Escape, the close button or a click on the scrim dismisses it."));
  }
  window.LibraryScreen = LibraryScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/showcase/Library.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Slider = __ds_scope.Slider;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.PrismTheme = __ds_scope.PrismTheme;

__ds_ns.PrismPanel = __ds_scope.PrismPanel;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ListRow = __ds_scope.ListRow;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.Table = __ds_scope.Table;

})();
