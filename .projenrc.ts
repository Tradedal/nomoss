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
  awsClientDirectory,
  awsClientEntryModule,
  awsSdkDirectory,
  awsSdkPackage,
  awsServiceClients,
} from "./tools/awsServiceResources/awsClientPackages.js";
import packageExports from "./tools/package-exports.json" with { type: "json" };

const currentPackageVersion: string = packageManifest.version;

const providerVersion = Match.value(process.env.NOMOSS_RELEASE).pipe(
  Match.when("1", () => currentPackageVersion),
  Match.orElse(() => "0.0.1-dev"),
);
const effectVersion = "4.2.1";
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
  ["./fetch", "client-core/awsClientFetch"],
  ["./http-client", "client-core/awsHttpApiClient"],
  ["./json-codecs", "client-core/awsJsonCodecs"],
  ["./cbor-codecs", "client-core/awsCborCodecs"],
  ["./model", "client-core/awsClientModel"],
  ["./node", "credentials/awsClientNode"],
  ["./node-http", "credentials/awsClientNodeHttp"],
  ["./node-http2", "credentials/awsClientNodeHttp2"],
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

/**
 * The awsSourceTypes list selects clients whose inferred schemas exceed
 * TypeScript's declaration size limit (TS7056). The package exposes their
 * source to type consumers and the same compiled JavaScript to Node.
 *
 * @see providers/aws/package.json (publishConfig.exports)
 */
const awsSourceTypes = ["sdk/generated/clients/mediaconvert"];
const awsProviderEntries = {
  ...awsClientEntries,
  "./bootstrap": "awsBootstrap",
  "./events/targets": "resources/events/targets",
  "./provider": "runtime",
  "./provider/adoption": "management/adoption",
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
    files: [
      "dist",
      "sdk/README.md",
      ...Arr.map(awsSourceTypes, (directory) => `${directory}/**/*.ts`),
      "*.ts",
      "management/**",
      "generated/**",
      "resources/**",
    ],
    exports: manifestExports(awsProviderEntries),
    scripts: {
      prepack:
        "tsc --project tsconfig.build.json && tsc --build tsconfig.sdk-types.json --builders 1 --checkers 1",
    },
    dependencies: {
      "@effect/platform-node": effectVersion,
      "@effect/platform-node-shared": effectVersion,
      "cbor-x": "1.6.0",
      "fast-xml-builder": "1.3.0",
    },
    devDependencies: { effect: effectVersion, typescript: typescriptVersion },
    peerDependencies: { effect: effectVersion, nomoss: "workspace:*" },
    peerDependenciesMeta: { nomoss: { optional: true } },
    publishConfig: {
      access: "public",
      exports: publishedExports(
        awsProviderEntries,
        Record.filter(awsClientEntries, (path) =>
          Arr.every(awsSourceTypes, (dir) => !Str.startsWith(path, `${dir}/`)),
        ),
      ),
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

const awsSdkSources = ["sdk/client-core/**/*.ts", "sdk/credentials/*.ts"];
providerBuild(awsDirectory, [
  ...awsSdkSources,
  "sdk/generated/clients/**/*.ts",
  "*.ts",
  "management/**/*.ts",
  "resources/**/*.ts",
  "generated/managementRegistry.ts",
  "generated/resources/**/*.ts",
]);

/**
 * The awsSdkProjects array groups each client's modules in the same TypeScript
 * project. A single project for the full catalog exceeded 20 GB of memory.
 * TypeScript builds one group at a time and follows imports into shared code.
 *
 * @see refs/effect/packages/effect/src/Array.ts (chunksOf)
 * @see node_modules/@effect/tsgo/schema.json (referencesDefinition)
 */
const awsSdkProjects = Arr.map(
  Arr.chunksOf(
    Arr.filter(
      awsServiceClients,
      ({ service }) =>
        !Arr.contains(awsSourceTypes, `sdk/generated/clients/${service}`),
    ),
    64,
  ),
  (clients, index) => {
    const path = `tsconfig.sdk-types.${index}.json`;

    new JsonFile(project, `${awsDirectory}/${path}`, {
      obj: {
        extends: "./tsconfig.build.json",
        compilerOptions: {
          declaration: true,
          emitDeclarationOnly: true,
          noCheck: false,
          noResolve: false,
          tsBuildInfoFile: `./sdk-types.${index}.tsbuildinfo`,
        },
        include: [
          ...awsSdkSources,
          ...Arr.map(
            clients,
            ({ service }) => `sdk/generated/clients/${service}/**/*.ts`,
          ),
        ],
      },
    });

    return { path };
  },
);

new JsonFile(project, `${awsDirectory}/tsconfig.sdk-types.source.json`, {
  obj: {
    extends: "./tsconfig.build.json",
    compilerOptions: {
      noCheck: false,
      noResolve: false,
      noEmit: true,
      tsBuildInfoFile: "./sdk-types.source.tsbuildinfo",
    },
    include: Arr.map(awsSourceTypes, (directory) => `${directory}/**/*.ts`),
  },
});

new JsonFile(project, `${awsDirectory}/tsconfig.sdk-types.json`, {
  obj: {
    files: [],
    references: [...awsSdkProjects, { path: "tsconfig.sdk-types.source.json" }],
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

const compileProject = "effect-tsgo tsc --build . --checkers 1";

// The checkProject script builder pairs local formatting and read-only release
// validation with the same generator guard, compiler, and unit suite.
const checkProject = (biome: string) =>
  `yarn check:aws-client-generator && ${biome} && ${compileProject} && vitest run --pool forks --passWithNoTests --exclude 'tests/**/*.integration.test.ts'`;

project.package.addField("scripts", {
  check: checkProject("yarn format"),
  "check:aws-client-generator": "tsx tools/checkAwsClientGenerator.ts",
  "check:aws-sdk":
    "tsc --build providers/aws/tsconfig.sdk-types.json --noEmit --builders 1 --checkers 1",
  "check:ci": checkProject("biome ci"),
  format: "biome check --write",
  "format:staged": "biome check --write --staged --no-errors-on-unmatched",
  "generate:aws-resources":
    "tsx tools/compileAwsServiceResourceDeclarations.ts",
  "generate:aws-credential-clients": "tsx tools/compileAwsCredentialClients.ts",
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
    "vitest run --config vitest.integration.config.ts tests/stripe --pool forks",
  projen: "tsx .projenrc.ts",
});

project.gitignore.addPatterns(".nomoss/");
project.gitignore.addPatterns("/.env");
project.gitignore.addPatterns("/.vscode/");
project.gitignore.addPatterns("refs/");
project.gitignore.removePatterns("logs");
project.gitignore.addPatterns("/logs/");
project.gitignore.addPatterns(`/${awsSdkDirectory}/dist/`);
project.gitignore.addPatterns(
  ...Arr.map(providerDirectories, (directory) => `/${directory}/dist/`),
);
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
      // The project compiler follows imports into the AWS SDK. The SDK
      // declaration project checks every client when the SDK changes and
      // when Yarn packs the provider. See node_modules/@effect/tsgo/schema.json
      // (excludeDefinition) and providers/aws/tsconfig.sdk-types.json.
      awsClientDirectory,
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
              s/\\b(?:0123456789[0-9]{2}|1234567890[0-9]{2}|111122223333)\\b//g;
              exit 1 if /(?:arn:[^\\s"]*?:|account[^0-9]{0,12})[0-9]{12}\\b/i;
            '
            echo "Verified $(basename "$archive")"
          done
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
          import { makeMediaConvertClient } from "@nomoss/aws/mediaconvert";
          import { makeSQSClient } from "@nomoss/aws/sqs";
          import { stripeClientLayer } from "@nomoss/stripe/client";
          import { makeProductsClient } from "@nomoss/stripe/client/products";
          import { TastytradeClient } from "@nomoss/tastytrade";
          import { Effect } from "effect";

          if (!makeMediaConvertClient || !stripeClientLayer || !makeProductsClient || !TastytradeClient.layer) {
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
