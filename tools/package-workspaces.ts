import { Array as Arr, Match, Record, String as Str } from "effect";
import { JsonFile, type javascript } from "projen";
import {
  awsClientCoreDirectory,
  awsSdkDirectory,
  awsSdkPackage,
} from "./awsServiceResources/awsClientPackages.js";

export const workspacePackages = {
  "@nomoss/aws-sdk-core": awsClientCoreDirectory,
  [awsSdkPackage]: awsSdkDirectory,
  "@nomoss/aws-credentials": `${awsSdkDirectory}/credentials`,
  "@nomoss/aws-http-node": `${awsSdkDirectory}/http-node`,
  "@nomoss/aws-provider": "providers/aws",
  "@nomoss/stripe-sdk": "src/providers/stripe/client",
  "@nomoss/stripe-provider": "src/providers/stripe",
  "@nomoss/tastytrade-sdk": "src/providers/tastytrade",
  "@nomoss/dxfeed-sdk": "src/providers/dxfeed",
  "@nomoss/clearstreet-sdk": "src/providers/clearstreet",
  "@nomoss/cms": "packages/cms",
};

/**
 * The configureWorkspaces function gives local consumers the TypeScript
 * source. The archive pairs compiled JavaScript with the original schema
 * definitions for SDKs or emitted declarations for packages that build them.
 *
 * @see refs/alchemy/packages/aws/package.json (exports and publishConfig.exports)
 */
export const configureWorkspaces = (
  project: javascript.NodeProject,
  versions: Readonly<Record<keyof typeof workspacePackages, string>>,
  effectVersion: string,
  typescriptVersion: string,
  awsEntries: Readonly<Record<string, string>>,
) => {
  const addPackage = (
    name: keyof typeof workspacePackages,
    settings: {
      readonly description: string;
      readonly keywords: ReadonlyArray<string>;
      readonly entries: Readonly<Record<string, string | null>>;
      readonly sources: ReadonlyArray<string>;
      readonly documentation?: ReadonlyArray<string>;
      readonly declarations?: true;
      readonly devDependencies?: Readonly<Record<string, string>>;
      readonly licenses?: ReadonlyArray<string>;
      readonly dependencies?: Readonly<Record<string, string>>;
      readonly stackProvider?: true;
    },
  ) => {
    const directory = workspacePackages[name];
    const { entries, sources, licenses = [] } = settings;
    const runtimeFiles = Arr.map(
      sources,
      (path) => `dist/${Str.replace(/\.ts$/, ".js")(path)}`,
    );

    const types = Match.value(settings.declarations).pipe(
      Match.when(true, () => ({
        files: Arr.map(
          sources,
          (path) => `dist/${Str.replace(/\.ts$/, ".d.ts")(path)}`,
        ),
        entry: (module: string) => `./dist/${module}.d.ts`,
        compilerOptions: { declaration: true },
      })),
      Match.orElse(() => ({
        files: sources,
        entry: (module: string) => `./${module}.ts`,
        compilerOptions: { noCheck: true, noResolve: true },
      })),
    );

    const peerDependencies = Match.value(settings.stackProvider).pipe(
      Match.when(true, () => ({
        effect: effectVersion,
        nomoss: "workspace:~",
      })),
      Match.orElse(() => ({ effect: effectVersion })),
    );

    new JsonFile(project, `${directory}/package.json`, {
      marker: false,
      readonly: false,
      obj: {
        name,
        version: versions[name],
        description: settings.description,
        keywords: settings.keywords,
        type: "module",
        license: "MIT",
        engines: { node: ">=24" },
        repository: {
          type: "git",
          url: "git+https://github.com/Tradedal/nomoss.git",
          directory,
        },
        files: [
          ...types.files,
          ...runtimeFiles,
          ...licenses,
          ...(settings.documentation ?? []),
        ],
        exports: Record.map(entries, (path) =>
          Match.value(path).pipe(
            Match.when(Match.string, (module) => `./${module}.ts`),
            Match.orElse(() => null),
          ),
        ),
        scripts: { prepack: "tsc --project tsconfig.build.json" },
        dependencies: settings.dependencies,
        devDependencies: {
          effect: effectVersion,
          typescript: typescriptVersion,
          ...settings.devDependencies,
        },
        peerDependencies,
        publishConfig: {
          access: "public",
          exports: Record.map(entries, (path) =>
            Match.value(path).pipe(
              Match.when(Match.string, (module) => ({
                types: types.entry(module),
                default: `./dist/${module}.js`,
              })),
              Match.orElse(() => null),
            ),
          ),
        },
      },
    });

    new JsonFile(project, `${directory}/tsconfig.build.json`, {
      obj: {
        compilerOptions: {
          module: "NodeNext",
          noEmitOnError: true,
          ...types.compilerOptions,
          outDir: "dist",
          rootDir: ".",
          skipLibCheck: true,
          strict: true,
          target: "ESNext",
          types: ["node"],
          verbatimModuleSyntax: true,
        },
        include: sources,
        exclude: ["dist", "node_modules"],
      },
    });

    project.gitignore.addPatterns(
      `!/${directory}/package.json`,
      `!/${directory}/tsconfig.build.json`,
      `/${directory}/dist/`,
    );
  };

  addPackage("@nomoss/aws-sdk-core", {
    description:
      "Shared Effect services for AWS signing, request encoding, and runtime configuration.",
    keywords: ["aws", "sdk", "effect", "smithy"],
    entries: {
      ".": "awsClient",
      "./config": "awsClientConfig",
      "./credential-session": "awsCredentialSession",
      "./decoder": "awsResponseDecoder",
      "./event-stream": "awsEventStream",
      "./fetch": "awsClientFetch",
      "./http-client": "awsHttpApiClient",
      "./http-contract": "awsHttpContract",
      "./http-transport": "awsHttpTransport",
      "./http-version": "awsHttpVersion",
      "./json-codecs": "awsJsonCodecs",
      "./cbor-codecs": "awsCborCodecs",
      "./model": "awsClientModel",
      "./query-codec": "awsQueryCodec",
      "./retry": "awsRetryPolicy",
      "./signer": "awsRequestSigner",
      "./xml-document": "awsXmlDocument",
    },
    sources: ["*.ts", "generated/**/*.ts"],
    dependencies: { "cbor-x": "1.6.0" },
  });

  addPackage(awsSdkPackage, {
    description:
      "TypeScript clients for AWS service APIs. Make signed requests with Effect on Node.js or in a browser.",
    keywords: ["aws", "aws-sdk", "effect", "typescript", "smithy"],
    entries: {
      ".": "index",
      "./rest-xml-codecs": "awsRestXmlCodecs",
      "./dynamodb/utils": "awsDynamoDbDocument",
      ...awsEntries,
    },
    sources: ["*.ts", "generated/clients/**/*.ts"],
    dependencies: {
      "@nomoss/aws-sdk-core": "workspace:*",
      "fast-xml-builder": "1.3.0",
    },
  });

  addPackage("@nomoss/aws-credentials", {
    description:
      "Discover and renew AWS credentials from shared profiles, IAM Identity Center, and workload environments on Node.js.",
    keywords: ["aws", "credentials", "profile", "sso", "effect"],
    entries: { ".": "index" },
    sources: ["*.ts"],
    dependencies: {
      "@effect/platform-node-shared": effectVersion,
      [awsSdkPackage]: "workspace:*",
      "@nomoss/aws-sdk-core": "workspace:*",
    },
  });

  addPackage("@nomoss/aws-http-node", {
    description:
      "Effect HTTP/1 and HTTP/2 transports for applications that call AWS on Node.js.",
    keywords: ["aws", "http", "http2", "node", "effect"],
    entries: { ".": "awsClientNodeHttp", "./http2": "awsClientNodeHttp2" },
    sources: ["*.ts"],
    dependencies: {
      "@effect/platform-node": effectVersion,
      "@nomoss/aws-sdk-core": "workspace:*",
    },
  });

  addPackage("@nomoss/aws-provider", {
    description:
      "Declare and manage supported AWS resources in a Nomoss stack.",
    keywords: ["aws", "nomoss", "effect", "infrastructure-as-code"],
    entries: {
      ".": "runtime",
      "./adoption": "management/adoption",
      "./bootstrap": "awsBootstrap",
      "./client-configuration": "clientConfiguration",
      "./configuration": "management/resourceConfiguration",
      "./events/targets": "resources/events/targets",
      "./resources/*.commands": null,
      "./resources/*/commands": null,
      "./resources/*": "generated/resources/*",
    },
    sources: [
      "*.ts",
      "management/**/*.ts",
      "resources/**/*.ts",
      "generated/**/*.ts",
    ],
    dependencies: {
      "@nomoss/aws-credentials": "workspace:*",
      "@nomoss/aws-http-node": "workspace:*",
      [awsSdkPackage]: "workspace:*",
      "@nomoss/aws-sdk-core": "workspace:*",
    },
    stackProvider: true,
  });

  addPackage("@nomoss/stripe-sdk", {
    description:
      "TypeScript clients for Stripe payments and billing APIs, with Effect request validation and typed errors.",
    keywords: ["stripe", "payments", "billing", "sdk", "effect", "typescript"],
    entries: { ".": "index", "./*": "generated/*" },
    sources: ["*.ts", "generated/**/*.ts"],
    licenses: ["generated/LICENSE"],
  });

  addPackage("@nomoss/stripe-provider", {
    description:
      "Declare and manage supported Stripe billing resources in a Nomoss stack.",
    keywords: [
      "stripe",
      "payments",
      "billing",
      "nomoss",
      "infrastructure-as-code",
    ],
    entries: {
      ".": "index",
      "./resources/*": "generated/resourceBindings/*",
    },
    sources: ["*.ts", "management/**/*.ts", "generated/**/*.ts"],
    licenses: ["generated/LICENSE"],
    dependencies: { "@nomoss/stripe-sdk": "workspace:*" },
    stackProvider: true,
  });

  addPackage("@nomoss/tastytrade-sdk", {
    description:
      "TypeScript SDK for tastytrade brokerage and market data APIs. Effect clients share an OAuth session.",
    keywords: [
      "tastytrade",
      "brokerage",
      "trading",
      "market-data",
      "sdk",
      "effect",
    ],
    entries: { ".": "index", "./*": "generated/*" },
    sources: ["*.ts", "generated/**/*.ts"],
  });

  addPackage("@nomoss/clearstreet-sdk", {
    description: "Effect client for the Clear Street Trading API.",
    keywords: ["clearstreet", "trading", "market-data", "effect"],
    entries: { ".": "index", "./api": "generated/api" },
    sources: ["*.ts", "generated/**/*.ts"],
  });

  addPackage("@nomoss/dxfeed-sdk", {
    description: "Stream dxFeed market events over dxLink with Effect.",
    keywords: ["dxfeed", "dxlink", "market-data", "effect"],
    entries: { ".": "index" },
    sources: ["*.ts", "generated/**/*.ts"],
  });

  // The CMS reads local files through NodeFileSystem. Its consumers supply
  // Effect so the catalog uses the same service keys as the host application.
  // See refs/effect/packages/platform/node-shared/src/NodeFileSystem.ts (layer).
  addPackage("@nomoss/cms", {
    description:
      "Validate file-based content, resolve links between collections and read image metadata with Effect on Node.js.",
    keywords: [
      "cms",
      "headless-cms",
      "content-management",
      "content-modeling",
      "schema-validation",
      "effect",
      "typescript",
      "nodejs",
    ],
    entries: { ".": "src/index" },
    sources: ["src/**/*.ts"],
    declarations: true,
    licenses: ["LICENSE"],
    documentation: ["docs/usage.md", "examples/*.mts"],
    dependencies: { "@effect/platform-node-shared": effectVersion },
    devDependencies: { "@types/node": "^24.0.0" },
  });
};
