import { createRequire } from "node:module";
import { NodeFileSystem, NodeRuntime } from "@effect/platform-node";
import {
  Array as Arr,
  Effect,
  FileSystem,
  Match,
  Option,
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

const awsSdkVersion = Match.value(process.env.NOMOSS_RELEASE).pipe(
  Match.when("1", () => currentPackageVersion),
  Match.orElse(() => "0.0.1-dev"),
);
const effectVersion = "4.1.7";
const typescriptVersion = "7.0.2";

const project = new javascript.NodeProject({
  defaultReleaseBranch: "main",
  description: "Effect-native infrastructure automation for TypeScript.",
  deps: [
    `${awsSdkPackage}@workspace:^`,

    `@effect/platform-node@${effectVersion}`,

    "fflate@^0.8.3",

    "yaml@^2.6.0",
  ],
  peerDeps: [`effect@${effectVersion}`],
  copyrightOwner: "Tradedal",
  devDeps: [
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
project.package.addField("exports", nomossPackageExports);
project.package.addField("workspaces", [awsSdkDirectory]);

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

new JsonFile(project, `${awsSdkDirectory}/package.json`, {
  marker: false,
  readonly: false,
  obj: {
    name: awsSdkPackage,
    version: awsSdkVersion,
    description: "Effect AWS SDK generated from Smithy models.",
    keywords: ["aws", "aws-sdk", "effect", "smithy", "typescript", "nomoss"],
    type: "module",
    license: "MIT",
    engines: { node: ">=24" },
    contributors: [{ name: "Roman Naumenko" }],
    homepage: `https://github.com/Tradedal/nomoss/tree/main/${awsSdkDirectory}#readme`,
    bugs: { url: "https://github.com/Tradedal/nomoss/issues" },
    repository: {
      type: "git",
      url: "git+https://github.com/Tradedal/nomoss.git",
      directory: awsSdkDirectory,
    },
    files: ["dist"],
    exports: Record.map(awsSdkEntries, (path) => `./${path}.ts`),
    scripts: { prepack: "tsc --project tsconfig.build.json" },
    dependencies: {
      "@effect/platform-node": effectVersion,
      "@effect/platform-node-shared": effectVersion,
      "fast-xml-builder": "1.3.0",
      "fast-xml-parser": "5.10.1",
    },
    devDependencies: { effect: effectVersion, typescript: typescriptVersion },
    peerDependencies: { effect: effectVersion },
    publishConfig: {
      access: "public",
      exports: Record.map(awsSdkEntries, (path) => ({
        types: `./dist/${path}.d.ts`,
        default: `./dist/${path}.js`,
      })),
    },
  },
});

new JsonFile(project, `${awsSdkDirectory}/tsconfig.build.json`, {
  obj: {
    compilerOptions: {
      declaration: true,
      module: "NodeNext",
      outDir: "dist",
      rootDir: ".",
      skipLibCheck: true,
      strict: true,
      target: "ESNext",
      types: ["node"],
      verbatimModuleSyntax: true,
    },
    include: [
      "client-core/**/*.ts",
      "credentials/*.ts",
      `generated/clients/*/${awsClientEntryModule}.ts`,
    ],
  },
});

const nomossBuildDirectory = "dist/package";

new JsonFile(project, "tsconfig.build.json", {
  obj: {
    compilerOptions: {
      module: "NodeNext",
      noEmitOnError: true,
      outDir: nomossBuildDirectory,
      paths: Record.fromEntries(
        Arr.map(
          Record.toEntries(awsSdkEntries),
          ([entry, path]) =>
            [
              `${awsSdkPackage}${entry.substring(1)}`,
              [`./${awsSdkDirectory}/dist/${path}.d.ts`],
            ] as const,
        ),
      ),
      rootDir: ".",
      resolveJsonModule: true,
      skipLibCheck: true,
      strict: true,
      target: "ESNext",
      types: ["node"],
      verbatimModuleSyntax: true,
    },
    include: [
      "examples/**/*.ts",
      "src/**/*.ts",
      "providers/aws/awsEnvironment.ts",
      "providers/aws/runtime.ts",
      "providers/aws/management/**/*.ts",
      "providers/aws/generated/managementRegistry.ts",
      "providers/aws/generated/resources/**/*.ts",
    ],
  },
});

project.package.addField("files", [
  "/README.md",
  "/ROADMAP.md",
  "/LICENSE",
  "/docs/**",
  "/examples/**",
  "/media/**",
  "/src/**",
  "/providers/aws/README.md",
  "/providers/aws/awsEnvironment.ts",
  "/providers/aws/runtime.ts",
  "/providers/aws/management/**/*.ts",
  "/providers/aws/generated/managementRegistry.ts",
  "/providers/aws/generated/resources/**/*.ts",
  `/${nomossBuildDirectory}/src/**`,
  `/${nomossBuildDirectory}/examples/**`,
  `/${nomossBuildDirectory}/providers/aws/**`,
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
    "tsx tools/compileAwsServiceResourceDeclarations.ts && yarn generate:aws-management",
  "generate:aws-management": "tsx tools/compileAwsManagementRegistry.ts",
  "generate:aws-credential-clients": "tsx tools/compileAwsCredentialClients.ts",
  "generate:stripe-client": "tsx tools/compileStripeClient.ts",
  "generate:tastytrade-client":
    "node --import tsx tools/compileTastytradeClient.ts",
  lint: "biome lint --reporter=summary",
  "lint:fix": "biome check --write",
  nomoss: "tsx examples/cli.ts",
  prepack: `yarn workspace ${awsSdkPackage} exec tsc --project tsconfig.build.json && tsc --project tsconfig.build.json`,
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
      paths: {
        "@nomoss/core": ["./src/core/index.ts"],
        "@nomoss/providers": ["./src/providers/index.ts"],
      },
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
    exclude: [`${awsSdkDirectory}/dist`],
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
      - main
      - dev
  workflow_dispatch: {}
env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"
jobs:
  release_please:
    if: github.ref_name == 'main' || github.ref_name == 'dev'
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
  publish_npm:
    needs: release_please
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    env:
      CI: "true"
    if: \${{ needs.release_please.outputs.release_created == 'true' }}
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
      - name: Verify AWS SDK archive
        run: |
          mkdir -p "$RUNNER_TEMP/nomoss-sdk-check"
          cd "$RUNNER_TEMP/nomoss-sdk-check"
          npm install --no-save --no-package-lock --ignore-scripts "$RUNNER_TEMP/nomoss-release/@nomoss-aws.tgz"
          cat > smoke.mts <<'EOF'
          import { awsClientLayerLive } from "@nomoss/aws/credentials";
          import { makeIAMClient } from "@nomoss/aws/iam";
          import { makeSQSClient } from "@nomoss/aws/sqs";
          import { Effect } from "effect";

          await Effect.runPromise(Effect.gen(function* () {
            yield* makeIAMClient;
            yield* makeSQSClient;
          }).pipe(Effect.provide(awsClientLayerLive)));
          EOF
          node smoke.mts
          "$GITHUB_WORKSPACE/node_modules/.bin/tsc" --noEmit --strict --skipLibCheck --module NodeNext --target ESNext smoke.mts
      - name: Stage npm packages
        if: github.ref_name == 'main'
        env:
          NPM_CONFIG_PROVENANCE: "true"
        run: |
          yarn workspaces foreach --all --no-private --topological exec sh -eu -c '
            archive_name=$(printf "%s" "$npm_package_name" | tr "/" "-")
            npm stage publish "$RUNNER_TEMP/nomoss-release/$archive_name.tgz" --access public
          '
      - name: Publish dev packages
        if: github.ref_name == 'dev'
        env:
          NPM_CONFIG_PROVENANCE: "true"
        run: |
          yarn workspaces foreach --all --no-private --topological exec sh -eu -c '
            case "$npm_package_version" in
              *-dev|*-dev.*) ;;
              *) echo "Expected a dev version for $npm_package_name: $npm_package_version"; exit 1 ;;
            esac

            latest_version=$(npm view "$npm_package_name@latest" version)
            "$GITHUB_WORKSPACE/node_modules/.bin/semver" "$npm_package_version" --range ">$latest_version" --include-prerelease
            if npm view "$npm_package_name@$npm_package_version" version >/dev/null 2>&1; then
              echo "$npm_package_name@$npm_package_version is already published"
              exit 0
            fi

            archive_name=$(printf "%s" "$npm_package_name" | tr "/" "-")
            npm publish "$RUNNER_TEMP/nomoss-release/$archive_name.tgz" --tag dev --access public --loglevel=verbose
          '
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
    Match.value(Str.endsWith("/warn-native-collections.grit")(path)).pipe(
      Match.when(true, () => ({
        path,
        includes: ["**", "!**/generated/**"],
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
