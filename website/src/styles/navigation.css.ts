import { style } from "@vanilla-extract/css";
import { vars } from "../theme/generated/theme.css";
import { inline, shell } from "./common.css";
import { media } from "./theme.css";
import { text } from "./typography.css";

const { color, space } = vars;

export const skip = style({
  position: "fixed",
  left: space.group,
  top: "-5rem",
  padding: space.control,
  background: color.paper,
  zIndex: 1,
  ":focus": { top: space.related },
});

export const header = style({ borderBottom: `1px solid ${color.rule}` });

export const navigation = style([
  shell,
  text.label,
  {
    display: "flex",
    alignItems: "center",
    minHeight: "4.5rem",
    flexWrap: "wrap",
    gap: space.region,
    "@media": {
      [media.phone]: {
        minHeight: "3.75rem",
        gap: space.group,
      },
    },
  },
]);

export const brand = style([inline, { marginRight: space.related }]);

export const logo = style({
  width: 112,
  height: "auto",
  "@media": {
    [media.phone]: {
      width: 95,
    },
  },
});

export const git = style([inline, { marginLeft: "auto" }]);
