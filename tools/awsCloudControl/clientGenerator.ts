import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Match,
  Path,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { Digest } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import {
  type OpenApiSpecification,
  SourceCorrectionRegistry,
} from "../codegen/catalogSchemas.js";
import { makeGenerationWorkspace } from "../codegen/generationWorkspace.js";
import { OperationCatalogs } from "../codegen/operationCatalogs.js";
import { AwsClientModelReader } from "./clientModelReader.js";
import { AwsClientModuleDefinition } from "./clientModuleDefinition.js";
import { AwsClientModuleRenderer } from "./clientModuleRenderer.js";
import { SmithyDependencies } from "./model.js";

export class AwsClientGeneratorError extends Data.TaggedError(
  "AwsClientGeneratorError",
)<{ readonly message: string }> {}

/**
 * A prepared Smithy converter can serve multiple AWS client builds. Each
 * generated client uses the shared AWS runtime to execute its operations.
 */
export class AwsClientGenerator extends Context.Service<AwsClientGenerator>()(
  "nomoss/tools/awsCloudControl/clientGenerator/AwsClientGenerator",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const processes = yield* ChildProcessSpawner.ChildProcessSpawner;
      const http = HttpClient.filterStatusOk(yield* HttpClient.HttpClient);
      const catalogs = yield* OperationCatalogs;
      const reader = yield* AwsClientModelReader;
      const definition = yield* AwsClientModuleDefinition;
      const renderer = yield* AwsClientModuleRenderer;
      const digest = yield* Digest.Digest;

      /**
       * Prepares the classpath for verified Smithy artifacts
       * and the compiled AWS JSON extension. Java SPI resources are included
       * so Smithy's converter can discover that protocol implementation.
       */
      const prepareSmithyConverter = Effect.fn(
        "AwsClientGenerator.prepareSmithyConverter",
      )(function* (directory: string) {
        const dependencies = yield* fs
          .readFileString(path.join(directory, "smithy-dependencies.json"))
          .pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(
                Schema.fromJsonString(SmithyDependencies),
              ),
            ),
          );

        const workspace = yield* makeGenerationWorkspace(fs, path, "smithy-");

        const jars = yield* Effect.forEach(
          dependencies.artifacts,
          (artifact) =>
            Effect.gen(function* () {
              const jar = path.join(workspace, `${artifact.name}.jar`);
              const bytes = yield* Stream.mkUint8Array(
                HttpClientResponse.stream(
                  http.get(
                    `https://repo.maven.apache.org/maven2/software/amazon/smithy/${artifact.name}/${dependencies.version}/${artifact.name}-${dependencies.version}.jar`,
                  ),
                ),
              );

              yield* digest.digestHex(Digest.sha256, bytes).pipe(
                Effect.filterOrFail(
                  (checksum) => checksum === artifact.sha256,
                  () =>
                    new AwsClientGeneratorError({
                      message: `Checksum mismatch for ${artifact.name}@${dependencies.version}`,
                    }),
                ),
              );

              yield* fs.writeFile(jar, bytes);

              return jar;
            }),
          { concurrency: 4 },
        );

        const separator = Match.value(path.sep).pipe(
          Match.when("\\", () => ";"),
          Match.orElse(() => ":"),
        );

        const classes = path.join(workspace, "classes");

        yield* fs.makeDirectory(classes, { recursive: true });

        const exitCode = yield* processes.exitCode(
          ChildProcess.make(
            "javac",
            [
              "-J-XX:-UsePerfData",
              `-J-Djava.io.tmpdir=${workspace}`,
              "-cp",
              Arr.join(jars, separator),
              "-d",
              classes,
              path.join(directory, "Convert.java"),
              path.join(directory, "AwsJsonOpenApiExtension.java"),
              path.join(directory, "AwsRestXmlOpenApiProtocol.java"),
              path.join(
                "tools",
                "awsServiceResources",
                "AwsQueryOpenApiProtocol.java",
              ),
            ],
            { stdout: "inherit", stderr: "inherit" },
          ),
        );

        yield* Effect.fail(
          new AwsClientGeneratorError({
            message: `Smithy OpenAPI extension compilation failed (${exitCode})`,
          }),
        ).pipe(Effect.when(Effect.succeed(exitCode !== 0)));

        const classpath: string = Arr.join(
          [...jars, classes, directory],
          separator,
        );

        return classpath;
      });

      /**
       * Converts the selected Smithy service to OpenAPI documents and
       * returns them for generation. It replaces previous documents so removed
       * upstream operations cannot survive in the checked-in contract.
       */
      const convertSmithyModel = Effect.fn(
        "AwsClientGenerator.convertSmithyModel",
      )(function* (input: {
        readonly modelPath: string;
        readonly serviceId: string;
        readonly documentsDirectory: string;
        readonly classpath: string;
        readonly operations?: ReadonlyArray<string>;
      }) {
        yield* fs.remove(input.documentsDirectory, {
          recursive: true,
          force: true,
        });

        yield* Effect.scoped(
          Effect.gen(function* () {
            const process = yield* processes.spawn(
              ChildProcess.make("java", [
                "-XX:-UsePerfData",
                `-Djava.io.tmpdir=${path.dirname(input.documentsDirectory)}`,
                "--class-path",
                input.classpath,
                "Convert",
                input.modelPath,
                input.serviceId,
                input.documentsDirectory,
                ...(input.operations ?? []),
              ]),
            );

            const [stderr, exitCode] = yield* Effect.all(
              [
                Stream.mkString(Stream.decodeText(process.stderr)),
                process.exitCode,
              ],
              { concurrency: "unbounded" },
            );

            yield* Effect.fail(
              new AwsClientGeneratorError({
                message: `Smithy conversion failed (${exitCode}): ${stderr}`,
              }),
            ).pipe(Effect.when(Effect.succeed(exitCode !== 0)));
          }),
        );

        const files = yield* fs.readDirectory(input.documentsDirectory);
        const registry = yield* fs
          .readFileString("tools/awsCloudControl/corrections.json")
          .pipe(
            Effect.flatMap(
              Schema.decodeEffect(
                Schema.fromJsonString(SourceCorrectionRegistry),
              ),
            ),
          );

        const documents: ReadonlyArray<OpenApiSpecification> =
          yield* Effect.forEach(
            Arr.sort(Arr.filter(files, Str.endsWith(".json")), Str.Order),
            (file) =>
              fs.readFileString(path.join(input.documentsDirectory, file)).pipe(
                Effect.flatMap(
                  Schema.decodeEffect(Schema.fromJsonString(Schema.JsonObject)),
                ),
                Effect.flatMap((snapshot) =>
                  catalogs.prepareOpenApiDocument(
                    {
                      provider: "AWS",
                      service: input.serviceId,
                      name: file,
                      format: "Smithy",
                    },
                    snapshot,
                    registry,
                  ),
                ),
              ),
          );

        return documents;
      });

      /**
       * The emitClientModule method returns the client and its companion files
       * so callers can check them before publication. Operations must agree
       * on the service rules because they share one client.
       */
      const emitClientModule = Effect.fn("AwsClientGenerator.emitClientModule")(
        (
          documents: ReadonlyArray<OpenApiSpecification>,
          serviceName: string,
          emptyXmlAsAbsent?: Readonly<Record<string, readonly string[]>>,
        ) =>
          reader.readClientModel(documents, emptyXmlAsAbsent).pipe(
            Effect.flatMap((model) =>
              definition.defineClientModule(serviceName, model),
            ),
            Effect.map(renderer.renderClientModule),
          ),
      );

      return {
        prepareSmithyConverter,
        convertSmithyModel,
        emitClientModule,
      };
    }),
  },
) {}
