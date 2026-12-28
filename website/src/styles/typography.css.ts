import { styleVariants } from "@vanilla-extract/css";
import { vars } from "../theme/generated/theme.css";
import { media } from "./theme.css";

const { type } = vars;

/**
 * The heading variants keep the document rank independent of the screen
 * width. A compact heading uses the same HTML element as its desktop peer.
 *
 * @see node_modules/@vanilla-extract/css/dist/vanilla-extract-css.cjs.d.ts (styleVariants and MediaQueries)
 */
export const heading = styleVariants({
  hero: {
    ...type.hero,
    textWrap: "balance",
    "@media": {
      [media.stacked]: type.compactHero,
    },
  },
  title: {
    ...type.title,
    "@media": {
      [media.phone]: type.compactTitle,
    },
  },
  section: {
    ...type.section,
    "@media": {
      [media.phone]: type.compactSection,
    },
  },
  subheading: type.subheading,
});

export const text = styleVariants({
  lead: {
    ...type.lead,
    "@media": {
      [media.phone]: type.body,
    },
  },
  body: type.body,
  copy: type.copy,
  label: type.label,
  control: type.control,
  caption: type.caption,
});

export const syntax = styleVariants({
  keyword: { color: vars.color.keyword, fontWeight: 600 },
  name: { color: vars.color.symbol, fontWeight: 600 },
  literal: { color: vars.color.literal },
  comment: { color: vars.color.muted },
});
