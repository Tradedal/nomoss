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
import packageManifest from "./package.json" with { type: "json" };
import {
  awsClientEntryModule,
  awsSdkDirectory,
  awsSdkPackage,
  awsServiceClients,
} from "./tools/awsClientPackages.js";
import packageExports from "./tools/package-exports.json" with { type: "json" };

const currentPackageVersion: string = packageManifest.version;

const providerVersion = Match.value(process.env.NOMOSS_RELEASE).pipe(
  Match.when("1", () => currentPackageVersion),
  Match.orElse(() => "0.0.1-dev"),
);
const effectVersion = "4.1.7";
const typescriptVersion = "7.0.2";
const awsDirectory = "providers/aws";
const stripeDirectory = "src/providers/stripe";
const tastytradeDirectory = "src/providers/tastytrade";
const providerDirectories = [
  awsDirectory,
  stripeDirectory,
  tastytradeDirectory,
];

const project = new javascript.NodeProject({
  defaultReleaseBranch: "main",
  description: "Effect-native infrastructure automation for TypeScript.",
  deps: [
    `@effect/platform-node@${effectVersion}`,

    "fflate@^0.8.3",

    "yaml@^2.6.0",
  ],
  peerDeps: [`effect@${effectVersion}`],
  copyrightOwner: "Tradedal",
  devDeps: [
    `${awsSdkPackage}@workspace:*`,
    "@nomoss/stripe@workspace:*",
    "@nomoss/tastytrade@workspace:*",

    // The AWS resource generator imports Registry metadata through the CDK service specification.
    "@aws-cdk/service-spec-importers@0.0.145",
    "@aws-cdk/service-spec-types@0.0.289",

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
    "typescript-ast@npm:typescript@6.0.2",

    `@effect/vitest@${effectVersion}`,
    `@effect/openapi-generator@${effectVersion}`,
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

project.package.addVersion(currentPackageVersion);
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
project.package.addField("workspaces", providerDirectories);

const awsSdkEntries = Record.fromEntries([
  [".", "client-core/awsClient"],
  ["./config", "credentials/awsClientConfig"],
  ["./credentials", "credentials/index"],
  ["./decoder", "client-core/awsResponseDecoder"],
  ["./event-stream", "client-core/awsEventStream"],
  ["./json-codecs", "client-core/awsJsonCodecs"],
  ["./model", "client-core/awsClientModel"],
  ["./rest-xml-codecs", "client-core/awsRestXmlCodecs"],
  ["./retry", "client-core/awsRetryPolicy"],
  ["./signer", "client-core/awsRequestSigner"],
  ...Arr.flatMap(
    awsServiceClients,
    ({ service, separateServiceDefinition }) => [
      [
        `./${service}`,
        `generated/clients/${service}/${awsClientEntryModule}`,
      ] as const,
      [`./${service}/schemas`, `generated/clients/${service}/schemas`] as const,
      ...Option.toArray(
        Option.liftPredicate(
          [
            `./${service}/service`,
            `generated/clients/${service}/service`,
          ] as const,
          () => separateServiceDefinition === true,
        ),
      ),
    ],
  ),
]);

const awsClientEntries = Record.map(awsSdkEntries, (path) => `sdk/${path}`);
const awsProviderEntries = {
  ...awsClientEntries,
  "./provider": "runtime",
  "./provider/configuration": "management/resourceConfiguration",
  "./resources/*.commands": null,
  "./resources/*/commands": null,
  "./resources/*": "generated/resources/*",
};

const manifestExports = (entries: Readonly<Record<string, string | null>>) =>
  Record.map(entries, (path) =>
    Match.value(path).pipe(
      Match.when(Match.string, (path) => `./${path}.ts`),
      Match.orElse(() => null),
    ),
  );

const publishedExports = (
  entries: Readonly<Record<string, string | null>>,
  declarationEntries: Readonly<Record<string, string>> = {},
) =>
  Record.map(entries, (path, entry) =>
    Match.value(path).pipe(
      Match.when(Match.string, (path) => {
        const types = Option.match(Record.get(declarationEntries, entry), {
          onSome: () => `./dist/${path}.d.ts`,
          onNone: () => `./${path}.ts`,
        });

        return { types, default: `./dist/${path}.js` };
      }),
      Match.orElse(() => null),
    ),
  );

new JsonFile(project, `${awsDirectory}/package.json`, {
  marker: false,
  readonly: false,
  obj: {
    name: awsSdkPackage,
    version: providerVersion,
    description: "Effect AWS SDK generated from Smithy models.",
    keywords: ["aws", "aws-sdk", "effect", "smithy", "typescript", "nomoss"],
    type: "module",
    license: "MIT",
    engines: { node: ">=24" },
    contributors: [{ name: "Roman Naumenko" }],
    homepage: `https://github.com/Tradedal/nomoss/tree/main/${awsDirectory}#readme`,
    bugs: { url: "https://github.com/Tradedal/nomoss/issues" },
    repository: {
      type: "git",
      url: "git+https://github.com/Tradedal/nomoss.git",
      directory: awsDirectory,
    },
    files: ["dist", "sdk/README.md", "*.ts", "management/**", "generated/**"],
    exports: manifestExports(awsProviderEntries),
    scripts: {
      prepack:
        "tsc --project tsconfig.build.json && tsc --project tsconfig.sdk-types.json",
    },
    dependencies: {
      "@effect/platform-node": effectVersion,
      "@effect/platform-node-shared": effectVersion,
      "fast-xml-builder": "1.3.0",
      "fast-xml-parser": "5.10.1",
    },
    devDependencies: { effect: effectVersion, typescript: typescriptVersion },
    peerDependencies: { effect: effectVersion, nomoss: "workspace:*" },
    peerDependenciesMeta: { nomoss: { optional: true } },
    publishConfig: {
      access: "public",
      exports: publishedExports(awsProviderEntries, awsClientEntries),
    },
  },
});

const providerBuild = (directory: string, include: ReadonlyArray<string>) =>
  new JsonFile(project, `${directory}/tsconfig.build.json`, {
    obj: {
      compilerOptions: {
        module: "NodeNext",
        noEmitOnError: true,
        noCheck: true,
        noResolve: true,
        outDir: "dist",
        rootDir: ".",
        skipLibCheck: true,
        strict: true,
        target: "ESNext",
        types: ["node"],
        verbatimModuleSyntax: true,
      },
      include,
      exclude: ["dist", "node_modules"],
    },
  });

const awsSdkSources = [
  "sdk/client-core/**/*.ts",
  "sdk/credentials/*.ts",
  "sdk/generated/clients/**/*.ts",
];
providerBuild(awsDirectory, [
  ...awsSdkSources,
  "awsBootstrap.ts",
  "awsBootstrapResources.ts",
  "awsEnvironment.ts",
  "runtime.ts",
  "stack.ts",
  "management/**/*.ts",
  "generated/managementRegistry.ts",
  "generated/resources/**/*.ts",
]);
new JsonFile(project, `${awsDirectory}/tsconfig.sdk-types.json`, {
  obj: {
    extends: "./tsconfig.build.json",
    compilerOptions: {
      declaration: true,
      emitDeclarationOnly: true,
      noCheck: false,
      noResolve: false,
    },
    include: awsSdkSources,
  },
});

const addProviderPackage = (
  directory: string,
  name: string,
  description: string,
  entries: Readonly<Record<string, string | null>>,
  stackIntegration: boolean,
) => {
  const peerDependencies = Match.value(stackIntegration).pipe(
    Match.when(true, () => ({ effect: effectVersion, nomoss: "workspace:*" })),
    Match.orElse(() => ({ effect: effectVersion })),
  );
  const peerDependenciesMeta = Match.value(stackIntegration).pipe(
    Match.when(true, () => ({ nomoss: { optional: true } })),
    Match.orElse(() => undefined),
  );

  new JsonFile(project, `${directory}/package.json`, {
    marker: false,
    readonly: false,
    obj: {
      name,
      version: providerVersion,
      description,
      type: "module",
      license: "MIT",
      engines: { node: ">=24" },
      repository: {
        type: "git",
        url: "git+https://github.com/Tradedal/nomoss.git",
        directory,
      },
      files: ["dist", "*.ts", "client/**", "generated/**", "management/**"],
      exports: manifestExports(entries),
      scripts: { prepack: "tsc --project tsconfig.build.json" },
      devDependencies: { effect: effectVersion, typescript: typescriptVersion },
      peerDependencies,
      peerDependenciesMeta,
      publishConfig: {
        access: "public",
        exports: publishedExports(entries),
      },
    },
  });

  providerBuild(directory, ["**/*.ts"]);
};

addProviderPackage(
  stripeDirectory,
  "@nomoss/stripe",
  "Stripe API clients and Nomoss resource management.",
  {
    ".": "index",
    "./client": "http",
    "./client/*": "client/generated/*",
    "./client/resource*": null,
  },
  true,
);
addProviderPackage(
  tastytradeDirectory,
  "@nomoss/tastytrade",
  "Effect SDK for the Tastytrade brokerage API.",
  {
    ".": "index",
    "./*": "generated/*",
  },
  false,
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
    exclude: [stripeDirectory, tastytradeDirectory],
  },
});

project.package.addField("files", [
  "/README.md",
  "/ROADMAP.md",
  "/LICENSE",
  "/docs/**",
  "/examples/**",
  "/media/**",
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

project.package.addField("scripts", {
  check:
    "yarn check:aws-client-generator && yarn format && yarn lint && yarn typecheck:tsgo && vitest run --pool forks --passWithNoTests --exclude 'tests/**/*.integration.test.ts'",
  "check:aws-client-generator": "tsx tools/checkAwsClientGenerator.ts",
  format: "biome check --write",
  "format:staged": "biome check --write --staged --no-errors-on-unmatched",
  "generate:aws-resources":
    "tsx tools/compileAwsServiceResourceDeclarations.ts",
  "generate:aws-credential-clients": "tsx tools/compileAwsCredentialClients.ts",
  "generate:stripe-client": "tsx tools/compileStripeClient.ts",
  "generate:tastytrade-client":
    "node --import tsx tools/compileTastytradeClient.ts",
  lint: "biome lint --reporter=summary",
  "lint:fix": "biome check --write",
  nomoss: "tsx examples/cli.ts",
  prepack: "tsc --project tsconfig.build.json",
  "tsgo:patch": "effect-tsgo patch --typescript",
  "typecheck:tsgo":
    "yarn format:staged && yarn tsgo:patch && effect-tsgo tsc --build .",
  "test:integration":
    "vitest run --config vitest.integration.config.ts --pool forks",
  "test:integration:stripe":
    "vitest run --config vitest.integration.config.ts tests/stripe --pool forks",
  projen: "tsx .projenrc.ts",
});

project.gitignore.addPatterns(".nomoss/");
project.gitignore.addPatterns("/.env");
project.gitignore.addPatterns("/.vscode/");
project.gitignore.addPatterns("refs/");
project.gitignore.addPatterns(`/${awsSdkDirectory}/dist/`);
project.gitignore.addPatterns(
  ...Arr.map(providerDirectories, (directory) => `/${directory}/dist/`),
);
project.gitignore.addPatterns(`/${nomossBuildDirectory}/`);
project.npmignore?.addPatterns("/refs/");
project.defaultTask?.reset("tsx .projenrc.ts");
project.testTask.exec("yarn check");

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
                "src/providers/stripe/client/generated/resourceBindings/**/*.ts",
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
      `${awsSdkDirectory}/dist`,
      ...Arr.map(providerDirectories, (directory) => `${directory}/dist`),
    ],
  },
});

const requireFromProject = createRequire(import.meta.url);
const lintEffectPreset = Schema.fromJsonString(
  Schema.Struct({ plugins: Schema.Array(Schema.String) }),
);

/**
 * The biomeConfig object includes candidate TypeScript under tools/generated
 * so the publisher can reject code that would fail the repository's checks.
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

new JsonFile(project, ".release-please-manifest.json", {
  marker: false,
  obj: { ".": currentPackageVersion },
});

const releasePleaseConfig = {
  $schema:
    "https://raw.githubusercontent.com/googleapis/release-please/main/schemas/config.json",
  packages: {
    ".": {
      "bump-patch-for-minor-pre-major": true,
      "changelog-path": "CHANGELOG.md",
      "include-component-in-tag": false,
      "package-name": "nomoss",
      "release-type": "node",
    },
  },
};

new JsonFile(project, "release-please-config.json", {
  marker: false,
  obj: releasePleaseConfig,
});

new JsonFile(project, "release-please-config.dev.json", {
  marker: false,
  obj: {
    ...releasePleaseConfig,
    packages: {
      ".": {
        ...releasePleaseConfig.packages["."],
        prerelease: true,
        "prerelease-type": "dev",
        versioning: "prerelease",
      },
    },
  },
});

const releaseWorkflowPath = ".github/workflows/release.yml";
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
      retry_staging_run:
        description: Retry Stripe and Tastytrade staging from this verified run
        type: string
        default: ""
env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"
jobs:
  prepare_archives:
    if: (github.ref_name == 'dev' || (github.ref_name == 'main' && github.event_name == 'workflow_dispatch' && inputs.stable_release)) && inputs.retry_staging_run == ''
    runs-on: ubuntu-latest
    permissions:
      contents: read
    env:
      CI: "true"
    outputs:
      version: \${{ steps.version.outputs.version }}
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
          NOMOSS_RELEASE: "1"
          PROJEN_DISABLE_POST: "1"
        run: yarn projen
      - name: Check
        run: yarn check
      - name: Pack workspaces
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-release"
          yarn workspaces foreach --all --no-private pack --out "$RUNNER_TEMP/nomoss-release/%s.tgz"
      - name: Verify standalone SDK archives
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-sdk-check/providers"
          cd "$RUNNER_TEMP/nomoss-sdk-check/providers"
          npm install --no-save --no-package-lock --ignore-scripts \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-stripe.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-tastytrade.tgz"
          test ! -d node_modules/nomoss
          cat > smoke.mts <<'EOF'
          import { awsClientLayerLive } from "@nomoss/aws/credentials";
          import { makeIAMClient } from "@nomoss/aws/iam";
          import { makeSQSClient } from "@nomoss/aws/sqs";
          import { stripeClientLayer } from "@nomoss/stripe/client";
          import { makeProductsClient } from "@nomoss/stripe/client/products";
          import { TastytradeClient } from "@nomoss/tastytrade";
          import { Effect } from "effect";

          if (!stripeClientLayer || !makeProductsClient || !TastytradeClient.layer) {
            throw new Error("Missing standalone provider exports");
          }
          await Effect.runPromise(Effect.gen(function* () {
            yield* makeIAMClient;
            yield* makeSQSClient;
          }).pipe(Effect.provide(awsClientLayerLive)));
          EOF
          node smoke.mts
          "$GITHUB_WORKSPACE/node_modules/.bin/tsc" --ignoreConfig --noEmit --strict --skipLibCheck --module NodeNext --target ESNext smoke.mts
      - name: Verify stack provider archives
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-sdk-check/stack"
          cd "$RUNNER_TEMP/nomoss-sdk-check/stack"
          npm install --no-save --no-package-lock --ignore-scripts \\
            "$RUNNER_TEMP/nomoss-release/nomoss.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-aws.tgz" \\
            "$RUNNER_TEMP/nomoss-release/@nomoss-stripe.tgz" \\
            @types/node@24
          cat > smoke.mts <<'EOF'
          import { AwsProviderLive } from "@nomoss/aws/provider";
          import { AWSQueue } from "@nomoss/aws/resources/sqs/queue";
          import { StripeResources, providers } from "@nomoss/stripe";
          import { ResourceStackOperations } from "nomoss/core";

          if (!AwsProviderLive || !AWSQueue || !StripeResources || !providers() || !ResourceStackOperations) {
            throw new Error("Missing stack provider exports");
          }
          EOF
          node smoke.mts
          "$GITHUB_WORKSPACE/node_modules/.bin/tsc" --ignoreConfig --noEmit --strict --skipLibCheck --module NodeNext --target ESNext --types node smoke.mts
      - name: Record verified version
        id: version
        run: node -p '"version=" + require("./package.json").version' >> "$GITHUB_OUTPUT"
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
      release_created: \${{ steps.release.outputs.release_created }}
    steps:
      - id: release
        uses: googleapis/release-please-action@v5
        with:
          config-file: \${{ github.ref_name == 'dev' && 'release-please-config.dev.json' || 'release-please-config.json' }}
          manifest-file: .release-please-manifest.json
          target-branch: \${{ github.ref_name }}
  stage_npm:
    needs: [prepare_archives, release_please]
    if: github.ref_name == 'main' && github.event_name == 'workflow_dispatch' && inputs.stable_release && needs.release_please.outputs.release_created == 'true'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    env:
      NPM_CONFIG_PROVENANCE: "true"
      EXPECTED_VERSION: \${{ needs.prepare_archives.outputs.version }}
    steps:
      - name: Setup Node.js
        uses: actions/setup-node@v5
        with:
          node-version: 24.11.1
          package-manager-cache: false
      - name: Install npm
        run: npm install --global npm@11.21.3
      - name: Download verified archives
        uses: actions/download-artifact@v5
        with:
          name: verified-npm-\${{ github.sha }}
          path: \${{ runner.temp }}/nomoss-release
      - name: Stage verified packages
        working-directory: \${{ runner.temp }}/nomoss-release
        run: |
          sha256sum -c SHA256SUMS
          case "$EXPECTED_VERSION" in
            *-*) echo "Expected a stable version: $EXPECTED_VERSION"; exit 1 ;;
          esac
          for archive in nomoss.tgz @nomoss-aws.tgz @nomoss-stripe.tgz @nomoss-tastytrade.tgz; do
            package_version=$(tar -xOf "$archive" package/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).version')
            test "$package_version" = "$EXPECTED_VERSION"
            npm stage publish "$archive" --access public
          done
  retry_stage_npm:
    if: github.ref_name == 'main' && github.event_name == 'workflow_dispatch' && inputs.retry_staging_run != '' && !inputs.stable_release
    runs-on: ubuntu-latest
    permissions:
      actions: read
      contents: read
      id-token: write
    env:
      GH_TOKEN: \${{ github.token }}
      SOURCE_RUN: \${{ inputs.retry_staging_run }}
      NPM_CONFIG_PROVENANCE: "true"
    steps:
      - name: Setup Node.js
        uses: actions/setup-node@v5
        with:
          node-version: 24.11.1
          package-manager-cache: false
      - name: Install npm
        run: npm install --global npm@11.21.3
      - name: Download previously verified archives
        run: |
          case "$SOURCE_RUN" in
            ''|*[!0-9]*) echo "Expected a numeric workflow run ID"; exit 1 ;;
          esac
          run_path="repos/$GITHUB_REPOSITORY/actions/runs/$SOURCE_RUN"
          source_sha=$(gh api "$run_path" --jq 'select(.head_branch == "main" and .path == ".github/workflows/release.yml" and .repository.full_name == env.GITHUB_REPOSITORY) | .head_sha')
          test -n "$source_sha"
          for job in prepare_archives release_please; do
            result=$(gh api "$run_path/jobs" --paginate --jq ".jobs[] | select(.name == \\"$job\\") | .conclusion")
            test "$result" = success
          done
          gh run download "$SOURCE_RUN" --repo "$GITHUB_REPOSITORY" --name "verified-npm-$source_sha" --dir "$RUNNER_TEMP/nomoss-release"
          printf 'SOURCE_SHA=%s\\n' "$source_sha" >> "$GITHUB_ENV"
      - name: Stage remaining provider archives
        working-directory: \${{ runner.temp }}/nomoss-release
        run: |
          sha256sum -c SHA256SUMS
          expected_version=$(tar -xOf nomoss.tgz package/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).version')
          case "$expected_version" in
            ''|*-*) echo "Expected a stable package version"; exit 1 ;;
          esac
          release_sha=$(gh api "repos/$GITHUB_REPOSITORY/git/ref/tags/v$expected_version" --jq .object.sha)
          test "$release_sha" = "$SOURCE_SHA"
          for archive in @nomoss-stripe.tgz @nomoss-tastytrade.tgz; do
            package_version=$(tar -xOf "$archive" package/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).version')
            test "$package_version" = "$expected_version"
            npm stage publish "$archive" --access public
          done
  publish_dev:
    needs: [prepare_archives, release_please]
    if: github.ref_name == 'dev' && needs.release_please.outputs.release_created == 'true'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    env:
      NPM_CONFIG_PROVENANCE: "true"
      EXPECTED_VERSION: \${{ needs.prepare_archives.outputs.version }}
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
      - name: Publish verified dev packages
        working-directory: \${{ runner.temp }}/nomoss-release
        run: |
          sha256sum -c SHA256SUMS
          case "$EXPECTED_VERSION" in
            *-dev|*-dev.*) ;;
            *) echo "Expected a dev version: $EXPECTED_VERSION"; exit 1 ;;
          esac
          for archive in nomoss.tgz @nomoss-aws.tgz @nomoss-stripe.tgz @nomoss-tastytrade.tgz; do
            package_name=$(tar -xOf "$archive" package/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).name')
            package_version=$(tar -xOf "$archive" package/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).version')
            test "$package_version" = "$EXPECTED_VERSION"
            latest_version=$(npm view "$package_name" dist-tags.latest)
            if test -n "$latest_version"; then
              semver "$package_version" --range ">$latest_version" --include-prerelease
            fi
            if npm view "$package_name@$package_version" version >/dev/null 2>&1; then
              echo "$package_name@$package_version is already published"
              continue
            fi
            npm publish "$archive" --tag dev --access public --loglevel=verbose
          done
`;

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;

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
