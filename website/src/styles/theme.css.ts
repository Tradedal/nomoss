import { globalStyle } from "@vanilla-extract/css";
import { vars } from "../theme/generated/theme.css";

export const media = {
  compact: "(max-width: 68.75rem)",
  stacked: "(max-width: 58.125rem)",
  phone: "(max-width: 40.625rem)",
};

const { color, type } = vars;

// The root sets the document defaults for all pages.
// Element resets have low specificity so a control can choose its own role.
// See node_modules/@vanilla-extract/css/dist/vanilla-extract-css.cjs.d.ts (globalStyle).
globalStyle("*, *::before, *::after", { boxSizing: "border-box" });

globalStyle(":root", {
  ...type.body,
  color: color.ink,
  background: color.paper,
  WebkitFontSmoothing: "antialiased",
});

globalStyle(":where(body, p, pre, h1, h2, h3, h4, h5, h6)", { margin: 0 });

globalStyle(":where(a)", { color: "inherit", textDecoration: "none" });

globalStyle(":where(a:hover)", {
  textUnderlineOffset: "0.2em",
  textDecoration: "underline",
});

globalStyle(":where(button, input)", { font: "inherit", color: "inherit" });

globalStyle(":where(button)", {
  cursor: "pointer",
  background: "none",
  border: 0,
  padding: 0,
});

globalStyle(":focus-visible", {
  outline: `2px solid ${color.focus}`,
  outlineOffset: 3,
});

globalStyle("svg", { flex: "none" });

globalStyle(":where(code, pre)", type.code);

globalStyle("pre", { minWidth: 0, overflow: "auto", tabSize: 2 });
