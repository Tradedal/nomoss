import { style } from "@vanilla-extract/css";
import { vars } from "../theme/generated/theme.css";
import { media } from "./theme.css";

const { space } = vars;

export const shell = style({
  width: "min(88%, 73.75rem)",
  marginInline: "auto",
  "@media": {
    [media.compact]: {
      width: "92%",
    },
    [media.stacked]: {
      width: "min(90%, 42.5rem)",
    },
  },
});

export const inline = style({
  display: "inline-flex",
  alignItems: "center",
  gap: space.related,
});
