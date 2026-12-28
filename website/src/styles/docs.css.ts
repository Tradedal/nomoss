import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { vars } from "../theme/generated/theme.css";
import { inline, shell } from "./common.css";
import { media } from "./theme.css";
import { heading, text } from "./typography.css";

const { color, radius, space } = vars;

export const docs = style([
  shell,
  {
    display: "grid",
    gridTemplateColumns: "15rem minmax(0, 47rem)",
    gap: "7%",
    paddingBlock: space.page,
    minHeight: "80vh",
    "@media": {
      [media.stacked]: {
        display: "block",
      },
    },
  },
]);

export const sidebar = style({
  maxHeight: "calc(100vh - 4rem)",
  overflow: "auto",
  overflowWrap: "anywhere",
  alignSelf: "start",
  position: "sticky",
  top: space.region,
  "@media": {
    [media.stacked]: {
      maxHeight: "none",
      position: "static",
      borderBottom: `1px solid ${color.rule}`,
      paddingBottom: space.inset,
      marginBottom: space.region,
    },
  },
});

export const directoryTitle = style([
  text.label,
  { marginBottom: space.control },
]);

export const groupTitle = style([
  text.control,
  {
    color: color.ink,
    marginBlock: `${space.inset} ${space.related}`,
  },
]);

export const topic = style([
  text.caption,
  {
    display: "flex",
    padding: `${space.related} ${space.control}`,
    color: color.muted,
    ":focus-visible": { outlineOffset: -2 },
    selectors: {
      '&[aria-current="page"]': {
        background: color.plan,
        color: color.selected,
        borderRadius: radius.control,
        fontWeight: 550,
      },
    },
  },
]);

/**
 * The topicToggle links open and close the sidebar on narrow screens.
 * Static guide pages use the URL fragment to track the open menu.
 *
 * @see node_modules/@vanilla-extract/css/dist/vanilla-extract-css.cjs.d.ts (globalStyle)
 */
export const topicToggle = style({
  display: "none",
  color: color.action,
  padding: 0,
  "@media": {
    [media.stacked]: {
      display: "block",
    },
  },
});

globalStyle(`#topics:not(:target), ${sidebar}:has(:target) > ${topicToggle}`, {
  "@media": {
    [media.stacked]: {
      display: "none",
    },
  },
});

export const article = style([
  text.body,
  {
    minWidth: 0,
    overflowWrap: "anywhere",
    color: color.body,
  },
]);

export const container = style([shell, { paddingBlock: space.page }]);

export const indexTitle = style([heading.hero, { color: color.ink }]);

export const introduction = style([
  text.lead,
  {
    color: color.muted,
    marginTop: space.group,
    maxWidth: "58ch",
  },
]);

export const directory = style({
  columns: "18rem 3",
  columnGap: space.section,
  marginTop: space.section,
  overflowWrap: "anywhere",
});

globalStyle(`${directory} > section`, {
  breakInside: "avoid",
  paddingBottom: space.region,
  borderTop: `1px solid ${color.edge}`,
});

export const category = style([
  heading.subheading,
  {
    paddingTop: space.group,
    marginBottom: space.related,
    color: color.ink,
  },
]);

export const entry = style([
  text.copy,
  {
    display: "block",
    paddingBlock: space.related,
    color: color.body,
    ":hover": { color: color.action },
    ":focus-visible": { outlineOffset: -2 },
  },
]);

export const image = style({ maxWidth: "100%", height: "auto" });

const subordinate = style([
  text.label,
  {
    marginBlock: `${space.block} ${space.related}`,
    color: color.ink,
  },
]);

/**
 * The titles map preserves all six Markdown levels. Lower ranks share
 * a smaller type size but retain their place in the document outline.
 *
 * @see node_modules/effect/src/ui/html/Markdown.ts (Views.Heading)
 * @see node_modules/@vanilla-extract/css/dist/vanilla-extract-css.cjs.d.ts (styleVariants)
 */
export const titles = styleVariants({
  1: [heading.title, { marginBottom: space.block, color: color.ink }],
  2: [
    heading.section,
    {
      marginBlock: `${space.section} ${space.group}`,
      color: color.ink,
    },
  ],
  3: [
    heading.subheading,
    {
      marginBlock: `${space.region} ${space.control}`,
      color: color.ink,
    },
  ],
  4: [subordinate],
  5: [subordinate],
  6: [subordinate],
});

export const paragraph = style({ marginBlock: space.group });

export const link = style({
  color: color.action,
  textDecoration: "underline",
  textUnderlineOffset: 3,
  ":hover": { color: color.hover },
});

export const block = style({
  background: color.wash,
  border: `1px solid ${color.rule}`,
  padding: space.block,
  marginBlock: space.block,
  borderRadius: radius.group,
  "@media": {
    [media.phone]: {
      padding: space.group,
    },
  },
});

/**
 * The terminal style preserves columns in pasted command output. Long
 * commands scroll inside the example without widening the page.
 */
export const terminal = style([
  block,
  {
    background: color.terminal,
    borderColor: color.terminal,
    color: color.command,
    whiteSpace: "pre",
    overflowX: "auto",
  },
]);

export const inlineCode = style({
  background: color.wash,
  borderRadius: radius.label,
  paddingInline: space.detail,
  overflowWrap: "anywhere",
});

export const table = style({ overflow: "auto", marginBlock: space.inset });

export const data = style([
  text.copy,
  {
    borderSpacing: 0,
    textAlign: "left",
    minWidth: "min(38rem, 100vw)",
    overflowWrap: "normal",
  },
]);

export const cell = style({
  padding: `${space.control} ${space.group}`,
  verticalAlign: "top",
  borderBottom: `1px solid ${color.rule}`,
});

export const column = style([cell, { background: color.wash }]);

export const anchor = style({ scrollMarginTop: space.region });

export const location = style([
  text.caption,
  {
    color: color.muted,
    marginBottom: space.detail,
  },
]);

export const filename = style([
  heading.subheading,
  { marginBottom: space.block },
]);

export const sourceLine = style({
  ":target": { background: color.secondaryPressed },
});

export const next = style([
  inline,
  text.label,
  {
    display: "flex",
    justifyContent: "space-between",
    borderTop: `1px solid ${color.rule}`,
    marginTop: space.region,
    paddingTop: space.inset,
    textDecoration: "none",
    color: color.action,
    ":hover": { textDecoration: "underline" },
  },
]);
