import { NodeServices } from "@effect/platform-node";
import { it } from "@effect/vitest";
import {
  Array as Arr,
  Boolean as Bool,
  Console,
  DateTime,
  Effect,
  FileSystem,
  Graph,
  Path,
  Record,
  Schema,
} from "effect";
import { build } from "esbuild";

const workloads = [
  {
    operation: "S3 HeadObject",
    nomoss: 'export { makeHeadObject } from "@nomoss/aws-sdk/s3";',
    awsSdkV3:
      'export { S3Client, HeadObjectCommand } from "@aws-sdk/client-s3";',
  },
  {
    operation: "Lambda GetFunctionConfiguration",
    nomoss:
      'export { makeGetFunctionConfiguration } from "@nomoss/aws-sdk/lambda";',
    awsSdkV3:
      'export { LambdaClient, GetFunctionConfigurationCommand } from "@aws-sdk/client-lambda";',
  },
  {
    operation: "STS GetCallerIdentity",
    nomoss: 'export { makeGetCallerIdentity } from "@nomoss/aws-sdk/sts";',
    awsSdkV3:
      'export { STSClient, GetCallerIdentityCommand } from "@aws-sdk/client-sts";',
  },
];

/**
 * Startup counts the files Node loads when it imports the entry. Deployment
 * also counts files reachable through dynamic imports, such as credential
 * providers that load on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Graph.ts (filterEdges and dfs)
 * @see ../../../../node_modules/esbuild/lib/main.d.ts (Metafile.outputs)
 */
const measureBundle = Effect.fn("AwsBenchmark.measureBundle")(function* (
  contents: string,
) {
  const path = yield* Path.Path;
  const { metafile, outputFiles } = yield* Effect.tryPromise(() =>
    build({
      stdin: { contents, resolveDir: process.cwd() },
      platform: "node",
      target: "es2024",
      mainFields: ["module", "main"],
      bundle: true,
      format: "esm",
      splitting: true,
      minify: true,
      metafile: true,
      write: false,
      outdir: ".nomoss",
      entryNames: "benchmark",
      outExtension: { ".js": ".mjs" },
    }),
  );

  const graph = Graph.directed<string, boolean>((graph) => {
    const nodes = Record.map(metafile.outputs, (_, file) =>
      Graph.addNode(graph, file),
    );

    Arr.forEach(Record.toEntries(metafile.outputs), ([file, { imports }]) => {
      Arr.forEach(imports, (dependency) =>
        Bool.match(dependency.external === true, {
          onTrue: () => undefined,
          onFalse: () =>
            Graph.addEdge(
              graph,
              nodes[file],
              nodes[dependency.path],
              dependency.kind !== "dynamic-import",
            ),
        }),
      );
    });
  });

  const entry = yield* Effect.fromOption(
    Graph.findNode(graph, (file) => file === ".nomoss/benchmark.mjs"),
  );
  const size = (imports: typeof graph) => {
    const reachable = new Set(
      Graph.values(Graph.dfs(imports, { start: [entry] })),
    );

    return Arr.reduce(outputFiles, 0, (total, file) => {
      const name = path.relative(process.cwd(), file.path);

      return Bool.match(reachable.has(name), {
        onFalse: () => total,
        onTrue: () => total + file.contents.byteLength,
      });
    });
  };
  const startup = Graph.mutate(graph, (mutable) => {
    Graph.filterEdges(mutable, (staticImport) => staticImport);

    return undefined;
  });

  return { startupBytes: size(startup), bytes: size(graph) };
});

it.live(
  "measures Node bundle sizes for S3, Lambda, and STS",
  () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const generatedAt = yield* DateTime.now.pipe(
        Effect.map(DateTime.formatIso),
      );

      const bundles = yield* Effect.forEach(
        workloads,
        ({ operation, nomoss, awsSdkV3 }) =>
          Effect.all({
            operation: Effect.succeed(operation),
            nomoss: measureBundle(
              nomoss +
                '\nexport { awsClientFetchLayerFromEnvironment } from "@nomoss/aws-sdk";',
            ),
            awsSdkV3: measureBundle(awsSdkV3),
          }),
      );

      const report = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.Json),
      )({ generatedAt, bundles });
      const reportPath = ".nomoss/aws-client-bundle-sizes.json";

      yield* fs.makeDirectory(".nomoss", { recursive: true });
      yield* fs.writeFileString(reportPath, `${report}\n`);
      yield* Console.log(`Bundle sizes: ${reportPath}`);
    }).pipe(Effect.provide(NodeServices.layer)),
  30_000,
);
