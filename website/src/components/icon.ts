import type { Html } from "effect/ui/html";

const icons = {
  arrow: "M5 12h14m-7-7 7 7-7 7",
  external: "M7 17 17 7M7 7h10v10",
};

/**
 * The icon helper supplies decorative symbols. Each control needs a visible
 * label or an accessible name because the SVG stays hidden from assistive
 * technology.
 */
export const icon = <Msg>(h: Html.H<Msg>, name: keyof typeof icons) =>
  h.svg
    .attrs({
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    })
    .children(h.path.attr("d", icons[name]));
