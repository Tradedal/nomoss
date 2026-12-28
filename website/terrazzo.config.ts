import { defineConfig } from "@terrazzo/cli";
import css from "@terrazzo/plugin-css";
import vanillaExtract from "@terrazzo/plugin-vanilla-extract";

/**
 * The contrastPairs list covers the backgrounds where each role appears.
 * Terminal output and syntax tokens need separate checks because their
 * backgrounds differ from the page.
 *
 * @see node_modules/@terrazzo/parser/dist/lint/plugin-core/rules/a11y-min-contrast.js (pairs)
 */
const contrastPairs = [
  {
    on: ["paper", "wash", "plan"],
    text: [
      "ink",
      "input",
      "body",
      "muted",
      "action",
      "hover",
      "focus",
      "literal",
      "symbol",
      "keyword",
    ],
  },
  { on: ["terminal"], text: ["command", "insert", "status", "dim", "delete"] },
  { on: ["action", "hover", "pressed"], text: ["paper"] },
  { on: ["paper", "plan"], text: ["selected"] },
  { on: ["secondaryHover"], text: ["focus"] },
  { on: ["secondaryPressed"], text: ["pressed"] },
].flatMap(({ on, text }) =>
  on.flatMap((background) =>
    text.map((foreground) => ({
      background: `color.${background}`,
      foreground: `color.${foreground}`,
    })),
  ),
);

// The CSS plugin supplies transforms to the Vanilla Extract plugin. Only
// the generated theme assigns variables to the root of each static page.
// See node_modules/@terrazzo/plugin-vanilla-extract/README.md (Setup).
export default defineConfig({
  tokens: "src/theme/theme.tokens.json",
  outDir: "src/theme/generated",
  lint: {
    rules: {
      "a11y/min-contrast": ["error", { level: "AA", pairs: contrastPairs }],
    },
  },
  plugins: [
    css({
      skipBuild: true,
      variableName: (token) => `--nomoss-${token.id.replaceAll(".", "-")}`,
    }),
    vanillaExtract({
      globalThemeContract: true,
      globalThemes: { site: { selector: ":root", mode: "." } },
    }),
  ],
});
