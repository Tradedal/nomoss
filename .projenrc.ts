import { createRequire } from "node:module";
import { NodeFileSystem, NodeRuntime } from "@effect/platform-node";
import {
  Array as Arr,
  Effect,
  FileSystem,
  Match,
  Option,
  pipe,
  Record,
  Schema,
  String as Str,
} from "effect";
import {
  JsonFile,
  JsonPatch,
  javascript,
  ReleasableCommits,
  release,
} from "projen";
import devReleaseVersions from "./.release-please-manifest.dev.json" with {
  type: "json",
};
import stableReleaseVersions from "./.release-please-manifest.json" with {
  type: "json",
};
import {
  awsClientDirectory,
  awsClientEntryModule,
  awsSdkDirectory,
} from "./tools/awsServiceResources/awsClientPackages.js";
import packageExports from "./tools/package-exports.json" with { type: "json" };
import {
  configureWorkspaces,
  workspacePackages,
} from "./tools/package-workspaces.js";

const releasePackages = { nomoss: ".", ...workspacePackages };
const stableManifestPath = ".release-please-manifest.json";
const devManifestPath = ".release-please-manifest.dev.json";
const releaseVersionSchema = Schema.Struct(
  Record.mapEntries(releasePackages, (directory) => [directory, Schema.String]),
);
const decodeReleaseVersions = Schema.decodeUnknownSync(releaseVersionSchema);
const stableVersions = decodeReleaseVersions(stableReleaseVersions);
const devVersions = decodeReleaseVersions(devReleaseVersions);
const currentVersionSchema = Schema.fromJsonString(
  Schema.Struct({ version: Schema.String }),
);
const effectVersion = "4.2.1";
const typescriptVersion = "7.0.2";
const typescriptAst = "npm:typescript@6.0.2";
const stripeDirectory = workspacePackages["@nomoss/stripe-provider"];
const tastytradeDirectory = workspacePackages["@nomoss/tastytrade-sdk"];

// The website needs local workspace resolution. Only packages in
// workspacePackages receive a Release Please version and archive.
const workspaceDirectories = [...Record.values(workspacePackages), "website"];

const project = new javascript.NodeProject({
  defaultReleaseBranch: "main",
  description:
    "Infrastructure as code for TypeScript and Effect. Nomoss plans and applies changes to infrastructure stacks and tracks resource state.",
  keywords: [
    "infrastructure-as-code",
    "deployment",
    "stacks",
    "effect",
    "typescript",
  ],
  deps: [
    `@effect/platform-node@${effectVersion}`,

    "fflate@^0.8.3",

    "yaml@^2.6.0",
  ],
  peerDeps: [`effect@${effectVersion}`],
  copyrightOwner: "Tradedal",
  devDeps: [
    ...Arr.map(Record.keys(workspacePackages), (name) => `${name}@workspace:*`),

    // The AWS resource generator imports Registry metadata through the CDK service specification.
    "@aws-cdk/service-spec-importers@0.0.145",
    "@aws-cdk/service-spec-types@0.0.289",

    // The Items API example uses CDK to deploy the workload for comparison with Nomoss.
    // See examples/items-api/README.md (Deploy).
    "@aws-cdk/cli-plugin-contract@2.182.2",
    "@aws-cdk/toolkit-lib@1.46.2",
    "aws-cdk-lib@2.278.0",

    // The AWS SDK v3 clients provide the baseline for bundle size and request latency.
    // See docs/development/testing.md (Compare SDK speed on AWS).
    "@aws-sdk/client-lambda@^3",
    "@aws-sdk/client-s3@^3",
    "@aws-sdk/client-sts@^3",

    // The CloudFront integration signs viewer requests through the public SDK.
    // See refs/aws-sdk-js-v3/packages/cloudfront-signer/README.md (Sign a URL).
    "@aws-sdk/cloudfront-signer@^3",

    "@asyncapi/parser@3.6.6",
    "@biomejs/biome@2.6.9",
    "@tradedal/linteffect@0.1.2-dev",

    // Effect's compiler diagnostics extend the project's TypeScript checks for Node.js.
    "@effect/tsgo@0.73.4",
    "@types/node@^24.0.0",
    `typescript@${typescriptVersion}`,

    "esbuild@^0.27.0",
    "projen@^0.98.34",
    "redis@^6.3.1",
    "semver@^7.7.3",

    // The generators use the TypeScript 6 AST API alongside the TypeScript 7 project compiler.
    "ts-morph@27.0.2",
    "tsx@^4.20.6",
    `typescript-ast@${typescriptAst}`,

    `@effect/vitest@${effectVersion}`,
    `@effect/graphql-generator@${effectVersion}`,
    `@effect/openapi-generator@${effectVersion}`,
    "graphql@^16.13.2",
    "msw@2.14.6",
    "vite@^8.0.7",
    "vitest@^5.0.5",
  ],
  entrypoint: "",
  github: true,
  jest: false,
  license: "MIT",
  licensed: true,
  name: "nomoss",
  npmAccess: javascript.NpmAccess.PUBLIC,
  packageManager: javascript.NodePackageManager.YARN_BERRY,
  prettier: false,
  releaseToNpm: true,
  release: true,
  releaseTrigger: release.ReleaseTrigger.workflowDispatch(),
  releasableCommits: ReleasableCommits.featuresAndFixes(),
  repository: "https://github.com/Tradedal/nomoss.git",
  workflowNodeVersion: "24.11.1",
  workflowBootstrapSteps: [
    {
      name: "Install Yarn",
      run: "corepack enable && corepack prepare yarn@4.17.1 --activate",
    },
  ],
  yarnBerryOptions: {
    version: "4.17.1",
    zeroInstalls: false,
    yarnRcOptions: {
      enableScripts: true,
      nodeLinker: javascript.YarnNodeLinker.NODE_MODULES,
    },
  },
});

project.tryFindObjectFile(".yarnrc.yml")?.addOverride("npmMinimalAgeGate", 0);

project.release?.publisher?.publishToNpm({
  trustedPublishing: true,
});

project.package.addField("type", "module");
project.package.addField("engines", { node: ">=24" });
const nomossPackageExports = Record.set(
  packageExports,
  "./package.json",
  "./package.json",
);
const nomossBuildDirectory = "dist/package";
const engineEntries = Record.remove(
  Record.remove(nomossPackageExports, "."),
  "./package.json",
);
const enginePaths = Record.mapEntries(engineEntries, (path, entry) => [
  `nomoss${entry.substring(1)}`,
  path.substring(2),
]);
project.package.addField("exports", nomossPackageExports);
project.package.addField("workspaces", workspaceDirectories);

new JsonFile(project, "website/package.json", {
  marker: false,
  readonly: false,
  obj: {
    name: "@nomoss/website",
    private: true,
    type: "module",
    scripts: {
      "theme:check": "tz check",
      "theme:format":
        "yarn run -T biome format --vcs-use-ignore-file=false --write src/theme/generated/theme.css.ts",
      "theme:build": "tz build && yarn theme:format",
      "theme:watch": "tz build --watch",
      dev: 'yarn theme:build && concurrently --kill-others "yarn theme:watch" "vite --configLoader runner --host 127.0.0.1"',
      build:
        "yarn theme:build && yarn run -T effect-tsgo tsc --noEmit --checkers 1 && vite build --configLoader runner",
      preview: "vite preview --configLoader runner --host 127.0.0.1",
    },
    dependencies: {
      effect: effectVersion,
    },
    devDependencies: {
      "@types/node": "^24.0.0",
      redis: "^6.3.1",
      typescript: typescriptVersion,
      "typescript-ast": typescriptAst,
      "@nomoss/cms": "workspace:*",
      "@effect/platform-node": effectVersion,
      "@terrazzo/cli": "2.5.0",
      "@terrazzo/parser": "^2.5.0",
      "@terrazzo/plugin-css": "2.5.0",
      "@terrazzo/plugin-vanilla-extract": "2.5.0",
      concurrently: "9.2.1",
      "@vanilla-extract/css": "1.21.2",
      "@vanilla-extract/vite-plugin": "5.2.6",
      vite: "^8.0.7",
    },
  },
});

new JsonFile(project, "website/tsconfig.json", {
  obj: {
    compilerOptions: {
      module: "ESNext",
      moduleResolution: "Bundler",
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      target: "ES2024",
      types: ["node", "vite/client", "effect/ui/html/HtmlServerViteDocument"],
    },
    include: ["*.ts", "src/**/*.ts"],
  },
});

project.gitignore.addPatterns(
  "/website/dist/",
  "/website/src/theme/generated/",
);

new JsonFile(project, "tsconfig.build.json", {
  obj: {
    compilerOptions: {
      module: "NodeNext",
      noEmitOnError: true,
      outDir: nomossBuildDirectory,
      rootDir: ".",
      resolveJsonModule: true,
      skipLibCheck: true,
      strict: true,
      target: "ESNext",
      types: ["node"],
      verbatimModuleSyntax: true,
    },
    include: ["src/**/*.ts"],
    exclude: [
      stripeDirectory,
      tastytradeDirectory,
      workspacePackages["@nomoss/dxfeed-sdk"],
      workspacePackages["@nomoss/clearstreet-sdk"],
    ],
  },
});

project.package.addField("files", [
  "/README.md",
  "/LICENSE",
  "/src/*.ts",
  "/src/core/**",
  "/src/providers/*.ts",
  "/src/providers/file/**",
  `/${nomossBuildDirectory}/src/*.js`,
  `/${nomossBuildDirectory}/src/core/**`,
  `/${nomossBuildDirectory}/src/providers/*.js`,
  `/${nomossBuildDirectory}/src/providers/file/**`,
]);

project.package.addField("publishConfig", {
  access: "public",
  exports: Record.map(nomossPackageExports, (source) =>
    Match.value(source).pipe(
      Match.when("./package.json", () => "./package.json"),
      Match.when(Match.string, (source) => {
        const path = source.substring(2, source.length - ".ts".length);
        return {
          types: source,
          default: `./${nomossBuildDirectory}/${path}.js`,
        };
      }),
      Match.orElse(() => null),
    ),
  ),
});
project.package.addField("packageManager", "yarn@4.17.1");

const compileProject = "effect-tsgo tsc --build . --checkers 1";

// The checkProject script builder pairs local formatting and read-only release
// validation with the same generator guard, compiler, and unit suite.
const checkProject = (biome: string) =>
  `yarn check:aws-client-generator && ${biome} && ${compileProject} && yarn check:website && vitest run --pool forks --passWithNoTests`;

project.package.addField("scripts", {
  check: checkProject("yarn format"),
  "check:aws-client-generator": "tsx tools/checkAwsClientGenerator.ts",
  "check:aws-sdk":
    "tsc --build providers/aws/sdk/tsconfig.sdk-types.json --noEmit --builders 1 --checkers 1",
  "check:ci": checkProject("biome ci"),
  "check:cms":
    "effect-tsgo tsc --project packages/cms/tsconfig.build.json --noEmit --checkers 1",
  "check:website": "yarn check:cms && yarn workspace @nomoss/website build",
  format: "biome check --write",
  "format:staged": "biome check --write --staged --no-errors-on-unmatched",
  "generate:aws-resources":
    "tsx tools/compileAwsServiceResourceDeclarations.ts",
  "generate:aws-credential-clients": "tsx tools/compileAwsCredentialClients.ts",
  "generate:dxfeed-client": "node --import tsx tools/compileDxFeedClient.ts",
  "generate:graphql": "node --import tsx tools/generateGraphQL.ts",
  "generate:clearstreet-client":
    "node --import tsx tools/compileClearStreetClient.ts",
  "generate:stripe-client": "tsx tools/compileStripeClient.ts",
  "generate:tastytrade-client":
    "node --import tsx tools/compileTastytradeClient.ts",
  lint: "biome lint --reporter=summary",
  "lint:generated": "node --import tsx tools/lintGenerated.ts",
  "lint:fix": "biome check --write",
  nomoss: "tsx examples/cli.ts",
  prepack: "tsc --project tsconfig.build.json",
  "tsgo:patch": "effect-tsgo patch --typescript",
  "typecheck:tsgo": `yarn format:staged && ${compileProject}`,
  "test:integration":
    "vitest run --config vitest.integration.config.ts --pool forks",
  "test:integration:stripe":
    "vitest run --config vitest.integration.config.ts tests/integration/stripe --pool forks",
  projen: "tsx .projenrc.ts",
});

project.gitignore.addPatterns(".nomoss/");
project.gitignore.addPatterns("/.env");
project.gitignore.addPatterns("/.vscode/");
project.gitignore.addPatterns("refs/");
project.gitignore.removePatterns("logs");
project.gitignore.addPatterns("/logs/");
project.gitignore.addPatterns(`/${nomossBuildDirectory}/`);
project.npmignore?.addPatterns("/refs/");
project.defaultTask?.reset("tsx .projenrc.ts");
project.testTask.exec("yarn check:ci");

Option.fromUndefinedOr(project.github).pipe(
  Option.flatMap((github) =>
    Arr.findFirst(github.workflows, (workflow) => workflow.name === "build"),
  ),
  Option.match({
    onNone: () => undefined,
    onSome: (buildWorkflow) => {
      buildWorkflow.file?.patch(
        JsonPatch.add("/jobs/build/steps/2/with/package-manager-cache", false),
      );
    },
  }),
);

new JsonFile(project, "tsconfig.json", {
  obj: {
    $schema: "./node_modules/@effect/tsgo/schema.json",
    compilerOptions: {
      noEmit: true,
      rootDir: ".",
      paths: Record.map(
        pipe(
          Record.remove(enginePaths, "nomoss/core"),
          Record.remove("nomoss/providers"),
          Record.set("nomoss/core", "src/core/index.ts"),
          Record.set("nomoss/providers", "src/providers/index.ts"),
          Record.set("@nomoss/core", "src/core/index.ts"),
          Record.set("@nomoss/providers", "src/providers/index.ts"),
        ),
        (path) => [`./${path}`],
      ),
      incremental: true,
      tsBuildInfoFile: "lib/tsconfig.tsbuildinfo",
      allowImportingTsExtensions: true,
      resolveJsonModule: true,
      module: "NodeNext",
      moduleResolution: "NodeNext",
      target: "ESNext",
      strict: true,
      noImplicitOverride: true,
      noFallthroughCasesInSwitch: true,
      noImplicitReturns: true,
      noUnusedLocals: true,
      noUnusedParameters: true,
      forceConsistentCasingInFileNames: true,
      moduleDetection: "force",
      verbatimModuleSyntax: true,
      skipLibCheck: true,
      plugins: [
        {
          name: "@effect/language-service",
          allowedExperimentalApis: ["effect/Codegen"],
          diagnosticSeverity: {
            unstableApiUsage: "off",
            globalDateInEffect: "error",
            globalDate: "warning",
            globalErrorInEffectCatch: "warning",
            globalFetch: "warning",
            globalFetchInEffect: "error",
            globalRandom: "error",
            globalTimers: "error",
            preferBarrelImport: "warning",
            globalConsole: "warning",
            globalConsoleInEffect: "error",
            catchAllToMapError: "warning",
            anyUnknownInErrorContext: "error",
            layerMergeAllWithDependencies: "error",
            nodeBuiltinImport: "error",
            globalJsonInEffect: "error",
            cryptoRandomUUID: "warning",
            cryptoRandomUUIDInEffect: "warning",
            deterministicKeys: "warning",
            effectDoNotation: "warning",
            newPromise: "warning",
            nestedEffectGenYield: "warning",
          },
          // The preferTypedSchemaDecoder override allows generated Stripe
          // bindings to check declaration values against Stripe's request schema.
          overrides: [
            {
              include: [
                "providers/aws/sdk/**/*.ts",
                "tests/support/awsPerformance/**/*.ts",
                "tests/support/awsPerformanceNomoss.ts",
              ],
              // SDK bundles use public submodules. Barrel imports retain
              // unrelated modules in the split SDK builds.
              options: { barrelImportPackages: [] },
            },
            {
              include: ["providers/aws/sdk/client-core/awsXmlReader.ts"],
              options: {
                barrelImportPackages: [],
                allowedExperimentalApis: [
                  "effect/encoding/Xml#Element",
                  "effect/encoding/Xml#XmlError",
                  "effect/encoding/Xml#decodeString",
                  "effect/encoding/Xml#elements",
                ],
              },
            },
            {
              include: [
                "src/providers/stripe/generated/resourceBindings/**/*.ts",
              ],
              options: {
                diagnosticSeverity: { preferTypedSchemaDecoder: "off" },
              },
            },
          ],
          barrelImportPackages: ["effect", "@effect/*"],
          includeSuggestionsInTsc: true,
          ignoreEffectWarningsInTscExitCode: false,
          ignoreEffectErrorsInTscExitCode: false,
          ignoreEffectSuggestionsInTscExitCode: true,
        },
      ],
      types: ["node"],
    },
    include: [
      ".projenrc.ts",
      "examples/**/*.ts",
      "providers/**/*.ts",
      "src/**/*.ts",
      "tests/**/*.ts",
      "tools/**/*.ts",
      "vitest.config.ts",
      "vitest.integration.config.ts",
    ],
    exclude: [
      // The project compiler follows imports into the AWS SDK. The SDK
      // declaration project checks every client when the SDK changes and
      // when Yarn packs the provider. See node_modules/@effect/tsgo/schema.json
      // (excludeDefinition) and providers/aws/sdk/tsconfig.sdk-types.json.
      awsClientDirectory,
      ...Arr.map(workspaceDirectories, (directory) => `${directory}/dist`),
    ],
  },
});

const requireFromProject = createRequire(import.meta.url);
const lintEffectPreset = Schema.fromJsonString(
  Schema.Struct({ plugins: Schema.Array(Schema.String) }),
);

/**
 * The biomeConfig object excludes published provider modules from routine
 * checks. The publisher formats candidates under tools/generated before
 * replacing any provider files.
 *
 * @see node_modules/@biomejs/biome/configuration_schema.json (files.includes)
 */
const biomeConfig = {
  $schema: "node_modules/@biomejs/biome/configuration_schema.json",
  root: true,
  files: {
    ignoreUnknown: false,
    includes: [
      ".projenrc.ts",
      "examples/**/*.ts",
      "providers/**/*.ts",
      "src/**/*.ts",
      "tests/**/*.ts",
      "tools/**/*.ts",
      "vitest.config.ts",
      "vitest.integration.config.ts",
      "website/*.ts",
      "website/src/**/*.ts",
      "packages/cms/src/**/*.ts",
      "packages/cms/examples/**/*.mts",
      "!!providers/**/generated",
      "!!src/**/generated",
    ],
  },
  formatter: { enabled: true, indentStyle: "space", indentWidth: 2 },
  javascript: { formatter: { quoteStyle: "double" } },
  // Biome formats its generated configuration during CI. Keep Projen's
  // multiline JSON layout so the build leaves the file unchanged.
  // See node_modules/@biomejs/biome/configuration_schema.json (JsonFormatterConfiguration.expand).
  overrides: [
    {
      includes: ["biome.jsonc"],
      json: { formatter: { expand: "always" } },
    },
  ],
  linter: {
    enabled: true,
    rules: { preset: "recommended", style: { useConst: "error" } },
  },
  vcs: { clientKind: "git", enabled: true, useIgnoreFile: true },
};

project.addExcludeFromCleanup(
  "vitest.config.ts",
  "vitest.integration.config.ts",
);

new JsonFile(project, stableManifestPath, {
  marker: false,
  readonly: false,
  obj: stableReleaseVersions,
});

new JsonFile(project, devManifestPath, {
  marker: false,
  readonly: false,
  obj: devReleaseVersions,
});

const nonPackageDirectories = [
  ".github",
  ".projen",
  "attempts",
  "docs",
  "examples",
  "media",
  "tests",
  "tools",
];
const releasePleasePackages = Record.mapEntries(
  releasePackages,
  (directory, name) => [
    directory,
    {
      "changelog-path": "CHANGELOG.md",
      "include-component-in-tag": directory !== ".",
      "package-name": name,
      "exclude-paths": [
        ...nonPackageDirectories,
        ...Arr.filter(
          workspaceDirectories,
          (workspace) =>
            directory === "." || workspace.startsWith(`${directory}/`),
        ),
      ],
    },
  ],
);
const releasePleaseConfig = {
  $schema:
    "https://raw.githubusercontent.com/googleapis/release-please/main/schemas/config.json",
  "bump-patch-for-minor-pre-major": true,
  "release-type": "node",
  "bootstrap-sha": "87468f6732870831c2f5bbe8db070c06dc80897d",
  packages: releasePleasePackages,
};

new JsonFile(project, "release-please-config.json", {
  marker: false,
  obj: releasePleaseConfig,
});

new JsonFile(project, "release-please-config.dev.json", {
  marker: false,
  obj: {
    ...releasePleaseConfig,
    "bootstrap-sha": "51b9d6c72ed30c7d6ed77b97ba909cb58e33b13c",
    prerelease: true,
    "prerelease-type": "dev",
    versioning: "prerelease",
    packages: Record.map(releasePleasePackages, (config) => ({
      ...config,
      "include-component-in-tag": true,
    })),
  },
});

const releaseWorkflowPath = ".github/workflows/release.yml";
const releasePackageEntries = Record.toEntries(releasePackages);
const releasePackagesJson = Schema.encodeSync(
  Schema.fromJsonString(
    Schema.Array(Schema.Tuple([Schema.String, Schema.String])),
  ),
)(releasePackageEntries);
const releaseVersionOutputs = Arr.join(
  Arr.map(releasePackageEntries, ([, directory], index) => {
    const outputPrefix = Match.value(directory).pipe(
      Match.when(".", () => ""),
      Match.orElse(() => `${directory}--`),
    );

    return `      release_${index}: \${{ format('{0}@{1}', steps.release.outputs['${outputPrefix}version'], steps.release.outputs['${outputPrefix}sha']) }}`;
  }),
  "\n",
);
const stagedVersionEnvironment = Arr.join(
  Arr.map(
    releasePackageEntries,
    (_, index) =>
      `      RELEASE_${index}: \${{ needs.release_please.outputs.release_${index} }}`,
  ),
  "\n",
);
const releasePleaseWorkflow = `# ~~ Generated by projen. To modify, edit .projenrc.js and run "npx projen".

name: release
on:
  push:
    branches:
      - dev
  workflow_dispatch:
    inputs:
      stable_release:
        description: Run an explicitly approved stable release on main
        type: boolean
        default: false
env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"
jobs:
  prepare_archives:
    if: github.ref_name == 'dev' || (github.ref_name == 'main' && github.event_name == 'workflow_dispatch' && inputs.stable_release)
    runs-on: ubuntu-latest
    permissions:
      contents: read
    env:
      CI: "true"
    steps:
      - name: Checkout
        uses: actions/checkout@v5
      - name: Setup Node.js
        uses: actions/setup-node@v5
        with:
          node-version: 24.11.1
          package-manager-cache: false
      - name: Install release tools
        run: |
          corepack enable && corepack prepare yarn@4.17.1 --activate
          npm install --global npm@11.21.3
      - name: Install dependencies
        run: yarn install --immutable
      - name: Set workspace package versions
        env:
          NOMOSS_RELEASE_CHANNEL: \${{ github.ref_name == 'dev' && 'dev' || 'stable' }}
          PROJEN_DISABLE_POST: "1"
        run: yarn projen
      - name: Check
        run: yarn check:ci
      - name: Pack workspaces
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-release"
          yarn workspaces foreach --all --no-private pack --out "$RUNNER_TEMP/nomoss-release/%s.tgz"
      - name: Check release archives for private data
        shell: bash
        run: |
          for archive in "$RUNNER_TEMP/nomoss-release/"*.tgz; do
            tar -tzf "$archive" | awk '
              /[.]tsbuildinfo$|[.]npmrc$|[.]env($|[.])|[.]pem$/ { blocked = 1 }
              END { exit blocked }
            '
            tar -xOzf "$archive" | perl -ne '
              exit 1 if m{/(Users|home)/[A-Za-z0-9._-]+/};
              exit 1 if /(?:AKIA|ASIA)[A-Z0-9]{16}/ && !/AKIAIOSFODNN7EXAMPLE/;
              exit 1 if /(?:gh[pousr]_|npm_)[A-Za-z0-9]{30,}/;
            '
            echo "Verified $(basename "$archive")"
          done
      - name: Verify archive package versions
        env:
          RELEASE_MANIFEST: \${{ github.ref_name == 'dev' && '${devManifestPath}' || '${stableManifestPath}' }}
        run: |
          node <<'EOF' > "$RUNNER_TEMP/nomoss-archive-versions.tsv"
          const { readFileSync } = require("node:fs");
          const manifest = JSON.parse(readFileSync(process.env.RELEASE_MANIFEST, "utf8"));
          for (const [name, directory] of ${releasePackagesJson}) {
            if (!manifest[directory]) throw new Error("Missing version for " + directory);
            console.log([name.replace("/", "-") + ".tgz", name, manifest[directory]].join("\\t"));
          }
          EOF
          while IFS=$'\\t' read -r archive name version; do
            tar -xOf "$RUNNER_TEMP/nomoss-release/$archive" package/package.json | jq -e --arg name "$name" --arg version "$version" '.name == $name and .version == $version' > /dev/null
          done < "$RUNNER_TEMP/nomoss-archive-versions.tsv"
      - name: Verify standalone SDK archives
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-sdk-check/providers"
          cd "$RUNNER_TEMP/nomoss-sdk-check/providers"
          echo '{"private":true,"type":"module"}' > package.json
          npm install --no-save --no-package-lock --ignore-scripts \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-sdk-core.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-sdk.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-stripe-sdk.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-tastytrade-sdk.tgz"
          test ! -d node_modules/nomoss
          test ! -d node_modules/@effect/platform-node
          test ! -d node_modules/@effect/platform-node-shared
          cat > smoke.mts <<'EOF'
          import { awsClientFetchLayerFromEnvironment } from "@nomoss/aws-sdk";
          import { makeIAMClient } from "@nomoss/aws-sdk/iam";
          import { makeMediaConvertClient } from "@nomoss/aws-sdk/mediaconvert";
          import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
          import { stripeClientLayer } from "@nomoss/stripe-sdk";
          import { makeProductsClient } from "@nomoss/stripe-sdk/products";
          import { TastytradeClient } from "@nomoss/tastytrade-sdk";
          import { Effect } from "effect";

          if (!makeMediaConvertClient || !stripeClientLayer || !makeProductsClient || !TastytradeClient.layer) {
            throw new Error("Missing standalone provider exports");
          }
          await Effect.runPromise(Effect.gen(function* () {
            yield* makeIAMClient;
            yield* makeSQSClient;
          }).pipe(Effect.provide(awsClientFetchLayerFromEnvironment)));
          EOF
          node smoke.mts
          "$GITHUB_WORKSPACE/node_modules/.bin/tsc" --ignoreConfig --noEmit --strict --skipLibCheck --module NodeNext --target ESNext smoke.mts
      - name: Verify stack provider archives
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-sdk-check/stack"
          cd "$RUNNER_TEMP/nomoss-sdk-check/stack"
          echo '{"private":true,"type":"module"}' > package.json
          npm install --no-save --no-package-lock --ignore-scripts \\
            "$RUNNER_TEMP/nomoss-release/nomoss.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-sdk-core.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-sdk.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-credentials.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-http-node.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws-provider.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-stripe-sdk.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-stripe-provider.tgz" \\
            @types/node@24
          cat > smoke.mts <<'EOF'
          import { AwsProviderLive } from "@nomoss/aws-provider";
          import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
          import { StripeResources, providers } from "@nomoss/stripe-provider";
          import { ResourceStackOperations } from "nomoss/core";

          if (!AwsProviderLive || !AWSQueue || !StripeResources || !providers() || !ResourceStackOperations) {
            throw new Error("Missing stack provider exports");
          }
          EOF
          node smoke.mts
          "$GITHUB_WORKSPACE/node_modules/.bin/tsc" --ignoreConfig --noEmit --strict --skipLibCheck --module NodeNext --target ESNext --types node smoke.mts
      - name: Checksum verified archives
        working-directory: \${{ runner.temp }}/nomoss-release
        run: sha256sum *.tgz > SHA256SUMS
      - name: Save verified archives
        uses: actions/upload-artifact@v4.6.2
        with:
          name: verified-npm-\${{ github.sha }}
          path: \${{ runner.temp }}/nomoss-release
          if-no-files-found: error
          retention-days: 90
  release_please:
    needs: prepare_archives
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
    outputs:
      releases_created: \${{ steps.release.outputs.releases_created }}
      paths_released: \${{ steps.release.outputs.paths_released }}
${releaseVersionOutputs}
    steps:
      - id: release
        uses: googleapis/release-please-action@v5
        with:
          config-file: \${{ github.ref_name == 'dev' && 'release-please-config.dev.json' || 'release-please-config.json' }}
          manifest-file: \${{ github.ref_name == 'dev' && '${devManifestPath}' || '${stableManifestPath}' }}
          target-branch: \${{ github.ref_name }}
          skip-github-pull-request: \${{ github.ref_name == 'dev' }}
      - name: Setup Node.js for preview generation
        if: github.ref_name == 'dev'
        uses: actions/setup-node@v5
        with:
          node-version: 24.11.1
          package-manager-cache: false
      - name: Create preview release PR
        if: github.ref_name == 'dev'
        env:
          GITHUB_TOKEN: \${{ github.token }}
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-preview"
          cd "$RUNNER_TEMP/nomoss-preview"
          npm install --no-save --no-package-lock --ignore-scripts release-please@17.13.1 semver@7.7.3
          node --input-type=module <<'EOF'
          import { GitHub, Manifest } from "release-please";
          import semver from "semver";

          const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
          const github = await GitHub.create({ owner, repo, token: process.env.GITHUB_TOKEN, defaultBranch: "dev" });
          const manifest = await Manifest.fromManifest(github, "dev", "release-please-config.dev.json", "${devManifestPath}");
          const stable = await github.getFileJson("${stableManifestPath}", "main");

          for (const [path, config] of Object.entries(manifest.repositoryConfig)) {
            const lastPreview = manifest.releasedVersions[path]?.toString() ?? "0.0.0";
            const lastStable = stable[path] ?? "0.0.0";
            const latest = semver.gt(lastPreview, lastStable) ? lastPreview : lastStable;
            config.releaseAs = semver.inc(latest, "prerelease", "dev", semver.prerelease(latest) ? "1" : false);
          }

          await manifest.createPullRequests();
          EOF
  stage_npm:
    needs: [prepare_archives, release_please]
    if: needs.release_please.outputs.releases_created == 'true' && (github.ref_name == 'dev' || (github.ref_name == 'main' && github.event_name == 'workflow_dispatch' && inputs.stable_release))
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    env:
      NPM_CONFIG_PROVENANCE: "true"
      RELEASE_CHANNEL: \${{ github.ref_name == 'dev' && 'dev' || 'stable' }}
      RELEASE_PATHS: \${{ needs.release_please.outputs.paths_released }}
${stagedVersionEnvironment}
    steps:
      - name: Setup Node.js
        uses: actions/setup-node@v5
        with:
          node-version: 24.11.1
          package-manager-cache: false
      - name: Install release tools
        run: npm install --global npm@11.21.3 semver@7.7.3
      - name: Download verified archives
        uses: actions/download-artifact@v5
        with:
          name: verified-npm-\${{ github.sha }}
          path: \${{ runner.temp }}/nomoss-release
      - name: Verify selected archives
        working-directory: \${{ runner.temp }}/nomoss-release
        run: |
          sha256sum -c SHA256SUMS
          node <<'EOF' > release-packages.tsv
          const packages = ${releasePackagesJson};
          const paths = JSON.parse(process.env.RELEASE_PATHS);
          if (!Array.isArray(paths) || paths.length === 0 || new Set(paths).size !== paths.length) {
            throw new Error("Expected distinct Release Please paths");
          }

          for (const path of paths) {
            const index = packages.findIndex(([, directory]) => directory === path);
            if (index < 0) throw new Error("Unknown release path: " + path);

            const [name] = packages[index];
            const [version, sha] = (process.env["RELEASE_" + index] ?? "").split("@");
            const pattern = process.env.RELEASE_CHANNEL === "dev"
              ? /^[0-9]+\\.[0-9]+\\.[0-9]+-dev(?:\\.[0-9]+)?$/
              : /^[0-9]+\\.[0-9]+\\.[0-9]+$/;
            if (!pattern.test(version ?? "")) throw new Error("Unexpected version for " + name + ": " + version);
            if (!sha || sha !== process.env.GITHUB_SHA) throw new Error("Release commit does not match the verified archive for " + name);

            console.log([name.replace("/", "-") + ".tgz", name, version].join("\\t"));
          }
          EOF
          while IFS=$'\\t' read -r archive name version; do
            tar -xOf "$archive" package/package.json | jq -e --arg name "$name" --arg version "$version" '.name == $name and .version == $version' > /dev/null
          done < release-packages.tsv
      - name: Stage verified packages
        working-directory: \${{ runner.temp }}/nomoss-release
        run: |
          while IFS=$'\\t' read -r archive name version; do
            if test "$RELEASE_CHANNEL" = dev; then
              if latest_json=$(npm view "$name" dist-tags.latest --json); then
                latest_version=$(jq -r '. // empty' <<< "$latest_json")
                if test -n "$latest_version"; then
                  semver "$version" --range ">$latest_version" --include-prerelease
                fi
              elif ! jq -e '.error.code == "E404"' <<< "$latest_json" >/dev/null; then
                exit 1
              fi
              if npm view "$name@$version" version >/dev/null 2>&1; then
                echo "$name@$version is already published"
                continue
              fi
              npm stage publish "$archive" --tag dev --access public
            else
              npm stage publish "$archive" --access public
            fi
          done < release-packages.tsv
`;

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;

  const packageVersions = yield* Effect.all(
    Record.map(releasePackages, (directory) => {
      const stableVersion = stableVersions[directory];
      const devVersion = devVersions[directory];

      return Match.value(process.env.NOMOSS_RELEASE_CHANNEL).pipe(
        Match.when("stable", () => Effect.succeed(stableVersion)),
        Match.when("dev", () => Effect.succeed(devVersion)),
        Match.orElse(() =>
          fs.readFileString(`${directory}/package.json`).pipe(
            Effect.flatMap(Schema.decodeEffect(currentVersionSchema)),
            Effect.map(({ version }) =>
              Match.value(version).pipe(
                Match.when(devVersion, () => devVersion),
                Match.orElse(() => stableVersion),
              ),
            ),
          ),
        ),
      );
    }),
  );
  project.package.addVersion(packageVersions.nomoss);

  const clients = yield* fs
    .readDirectory(awsClientDirectory)
    .pipe(Effect.map(Arr.sort(Str.Order)));
  const clientModules = yield* Effect.forEach(clients, (service) =>
    fs
      .readDirectory(`${awsClientDirectory}/${service}`)
      .pipe(Effect.map((modules) => ({ service, modules }))),
  );

  configureWorkspaces(
    project,
    packageVersions,
    effectVersion,
    typescriptVersion,
    Record.fromEntries(
      Arr.flatMap(clientModules, ({ service, modules }) =>
        Arr.map(
          Arr.filter([awsClientEntryModule, "schemas", "service"], (module) =>
            Arr.contains(modules, `${module}.ts`),
          ),
          (module) =>
            [
              Match.value(module).pipe(
                Match.when(awsClientEntryModule, () => `./${service}`),
                Match.orElse(() => `./${service}/${module}`),
              ),
              `generated/clients/${service}/${module}`,
            ] as const,
        ),
      ),
    ),
  );

  // The generated service directories are the inputs to both the SDK export
  // patterns and the checks. Separate projects keep the compiler's memory
  // use bounded while it resolves each service's imported schema modules.
  // See refs/effect/packages/effect/src/Array.ts (chunksOf).
  const sdkTypes = "tsconfig.sdk-types";
  const sdkProjects = Arr.map(Arr.chunksOf(clients, 64), (group, index) => {
    const path = `${sdkTypes}.${index}.json`;
    new JsonFile(project, `${awsSdkDirectory}/${path}`, {
      obj: {
        extends: "./tsconfig.build.json",
        compilerOptions: {
          noCheck: false,
          noResolve: false,
          noEmit: true,
          tsBuildInfoFile: `../../../.nomoss/tmp/aws-sdk-types.${index}.tsbuildinfo`,
        },
        include: Arr.map(
          group,
          (service) => `generated/clients/${service}/**/*.ts`,
        ),
      },
    });
    return { path };
  });

  new JsonFile(project, `${awsSdkDirectory}/${sdkTypes}.json`, {
    obj: { files: [], references: sdkProjects },
  });
  project.gitignore.addPatterns(`!/${awsSdkDirectory}/${sdkTypes}*.json`);

  const preset = yield* fs
    .readFileString(requireFromProject.resolve("@tradedal/linteffect"))
    .pipe(Effect.flatMap(Schema.decodeEffect(lintEffectPreset)));

  // Exclude generated schemas from the collection rule so it can focus on
  // handwritten code that chooses between native and Effect collections.
  // See node_modules/@biomejs/biome/configuration_schema.json (PluginWithOptions).
  const plugins = Arr.map(preset.plugins, (path) =>
    Match.value(path).pipe(
      Match.when(Str.endsWith("/warn-native-collections.grit"), () => ({
        path,
        includes: ["**", "!**/generated/**"],
      })),
      Match.when(Str.endsWith("/prevent-dynamic-imports.grit"), () => ({
        path,
        includes: [
          "**",
          "!providers/aws/generated/managementRegistry.ts",
          "!tools/generated/managementRegistry.ts",
        ],
      })),
      Match.orElse(() => path),
    ),
  );

  new JsonFile(project, "biome.jsonc", {
    marker: false,
    readonly: false,
    obj: { ...biomeConfig, plugins },
  });

  project.synth();

  yield* fs.chmod(releaseWorkflowPath, 0o644);
  yield* fs.writeFileString(releaseWorkflowPath, releasePleaseWorkflow);
  yield* fs.chmod(releaseWorkflowPath, 0o444);
}).pipe(Effect.provide(NodeFileSystem.layer), NodeRuntime.runMain);
