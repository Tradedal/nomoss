import { rename } from "node:fs/promises";
import { resolve } from "node:path";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { Option } from "effect";
import { plugin } from "effect/ui/html/HtmlServerVite";
import { markdown } from "effect/ui/html/MarkdownVite";
import { defineConfig, isRunnableDevEnvironment } from "vite";
import { guideSchema } from "./guideSchema.js";

// The server entry supplies the paths Vite must render for direct visits.
// See node_modules/effect/src/ui/html/HtmlServerVite.ts (plugin and prerender).
export default defineConfig({
  plugins: [
    // Effect UI transforms the document template while it imports the
    // server entry. Load the views first so vanilla-extract has the complete
    // stylesheet when its HTML hook runs, even on a cold request.
    // See node_modules/effect/src/ui/html/HtmlServerVite.ts (template).
    // See node_modules/vite/dist/node/index.d.ts (transformIndexHtml and RunnableDevEnvironment).
    {
      name: "nomoss-preview-styles",
      apply: "serve",
      // The preview depends on the generated theme because Effect UI embeds
      // the first render's CSS in its document. Vite restarts for a config
      // dependency before it starts a hot update on the old environments.
      // See node_modules/effect/src/ui/html/HtmlServerVite.ts (template).
      // See node_modules/vite/dist/node/index.d.ts (configResolved and configFileDependencies).
      configResolved(config) {
        config.configFileDependencies.push(
          `${config.root}/src/theme/generated/theme.css.ts`,
        );
      },
      transformIndexHtml: {
        order: "pre",
        async handler(_, { server }) {
          await Option.fromNullishOr(server?.environments.ssr).pipe(
            Option.filter(isRunnableDevEnvironment),
            Option.map(({ runner }) => runner.import("/src/site.ts")),
            Option.getOrUndefined,
          );
        },
      },
    },
    // Development HTML needs the same styles before the browser loads
    // the stylesheet module. Production builds link the extracted CSS.
    // See node_modules/@vanilla-extract/vite-plugin/dist/vanilla-extract-vite-plugin.cjs.dev.js (inlineCssInDev).
    vanillaExtractPlugin({ unstable_mode: "inlineCssInDev" }),
    markdown({ frontmatter: guideSchema }),
    plugin({ entry: "/src/server.ts" }),
    // HtmlServerVite writes every successful route with an HTML suffix.
    // Static hosts need the original extensions to serve text and XML.
    // See node_modules/effect/src/ui/html/HtmlServerVite.ts (fileName)
    // and node_modules/vite/dist/node/index.d.ts (Plugin.buildApp).
    {
      name: "nomoss-crawler-files",
      buildApp: {
        order: "post",
        async handler({ environments }) {
          const { root, build } = environments.client.config;
          await Promise.all(
            ["robots.txt", "sitemap.xml"].map(async (file) => {
              const target = resolve(root, build.outDir, file);
              await rename(`${target}.html`, target);
            }),
          );
        },
      },
    },
  ],
});
