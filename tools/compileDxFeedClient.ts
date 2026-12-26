import { Parser } from "@asyncapi/parser";
import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import {
  Array as Arr,
  Codegen,
  Data,
  Effect,
  FileSystem,
  JsonSchema,
  Layer,
  Path,
  Record,
  Schema,
  SchemaRepresentation,
} from "effect";
import { Project, VariableDeclarationKind } from "ts-morph";
import {
  SchemaCompilation,
  schemaCompilationLayer,
} from "./codegen/schemaCompilation.js";
import { useEffectBarrel } from "./codegen/schemaModuleImports.js";
import { SpecificationFile } from "./codegen/sourceSchemas.js";
import {
  SpecificationSources,
  specificationSourcesLayer,
} from "./codegen/specificationSources.js";
import {
  TypeScriptModulePublisher,
  typeScriptModulePublisherLayer,
} from "./codegen/typeScriptModulePublisher.js";
import { call, identifier, print } from "./codegen/typeScriptNodes.js";

import { normalizeDxLinkSchema } from "./dxfeed/normalizeDxLinkSchema.js";

class InvalidAsyncApiDocument extends Data.TaggedError(
  "InvalidAsyncApiDocument",
)<{
  readonly message: string;
}> {}

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const sources = yield* SpecificationSources;

  const input = yield* fs
    .readFileString("tools/dxfeed/asyncapi-source.json")
    .pipe(
      Effect.flatMap(
        Schema.decodeEffect(Schema.fromJsonString(SpecificationFile)),
      ),
    );

  const directory = "tools/dxfeed/specs";
  const source = path.join(directory, input.specification);
  const text = yield* sources.readText(directory, input);

  const {
    document: parsed,
    diagnostics,
    extras,
  } = yield* Effect.tryPromise(() => new Parser().parse(text, { source }));

  const document = yield* Effect.fromNullishOr(parsed).pipe(
    Effect.mapError(
      () =>
        new InvalidAsyncApiDocument({
          message: Arr.map(
            diagnostics,
            ({ range, message }) =>
              `${source}:${range.start.line + 1}:${range.start.character + 1}: ${message}`,
          ).join("\n"),
        }),
    ),
  );

  // The dxLink specification describes operations from the server's
  // perspective. The messages the server receives define ClientMessage,
  // and those it sends define ServerMessage. See tools/dxfeed/specs/asyncapi.yml
  // (channels) and @asyncapi/parser (OperationsInterface.filterByReceive
  // and filterBySend).
  const channel = yield* Effect.fromNullishOr(
    document.channels().get("/"),
  ).pipe(
    Effect.mapError(
      () =>
        new InvalidAsyncApiDocument({
          message: `${source}: missing WebSocket channel /`,
        }),
    ),
  );

  const operations = channel.operations();
  const send = Arr.flatMap(operations.filterByReceive(), (operation) =>
    operation.messages().all(),
  );
  const receive = Arr.flatMap(operations.filterBySend(), (operation) =>
    operation.messages().all(),
  );

  const compiler = yield* SchemaCompilation;
  const publisher = yield* TypeScriptModulePublisher;
  const references = (messages: typeof send) =>
    Arr.map(messages, (message) => ({ $ref: `#/$defs/${message.id()}` }));

  // The generated SDK needs the original component references to preserve
  // the names of shared schemas such as JSONDouble. The parser resolves
  // those references in the operation models.
  // See @asyncapi/parser (ParseOutput.extras.document) and
  // refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations).
  const { components } = yield* Schema.decodeUnknownEffect(
    Schema.Struct({
      components: Schema.Struct({
        messages: Schema.Record(
          Schema.String,
          Schema.Struct({ payload: Schema.JsonObject }),
        ),
        schemas: Schema.Record(Schema.String, Schema.JsonObject),
      }),
    }),
  )(extras?.document.data);

  const payloads = Record.map(components.messages, ({ payload }) => payload);
  const names = Arr.intersection(
    Record.keys(components.schemas),
    Record.keys(payloads),
  );

  yield* Effect.fail(
    new InvalidAsyncApiDocument({
      message: `${source}: duplicate schema and message names: ${names.join(", ")}`,
    }),
  ).pipe(Effect.when(Effect.succeed(names.length > 0)));

  const definitions = yield* Effect.try(() =>
    Record.map(
      { ...components.schemas, ...payloads },
      (schema) => JsonSchema.fromSchemaDraft07(schema).schema,
    ),
  );

  const schemas = [
    { anyOf: references(send) },
    { anyOf: references(receive) },
    { $ref: "#/$defs/Message" },
  ] as const;

  const imported = yield* compiler.importSchemas(
    { dialect: "draft-2020-12", schemas, definitions },
    { onEnter: normalizeDxLinkSchema },
  );

  const schemaSource = yield* Effect.try(() => {
    const module = new Codegen.Module();
    const model = SchemaRepresentation.toRepresentations(
      Arr.map(imported, (schema) => schema.ast),
    );

    module.addSchemas(
      {
        ClientMessage: model.representations[0],
        ServerMessage: model.representations[1],
        MessageHeader: model.representations[2],
      },
      { references: model.references },
    );

    return module.print();
  }).pipe(Effect.flatMap(useEffectBarrel));

  const outputPath = "src/providers/dxfeed/generated/messages.ts";

  // The openProtocol function needs a separate schema for the header
  // because the session must identify the channel even if the rest of
  // the message fails validation.
  // See tools/dxfeed/specs/asyncapi.yml (channels) and
  // node_modules/ts-morph/lib/ts-morph.d.ts (SourceFile.addVariableStatement).
  const output = yield* Effect.try(() => {
    const project = new Project({ useInMemoryFileSystem: true });
    const module = project.createSourceFile(outputPath, schemaSource);

    module.addImportDeclaration({
      moduleSpecifier: "../transport.js",
      namedImports: ["bindProtocol"],
    });

    const operation = call(identifier("bindProtocol"), [
      identifier("ClientMessage"),
      identifier("MessageHeader"),
      identifier("ServerMessage"),
    ]);

    module.addVariableStatement({
      leadingTrivia: "\n",
      declarationKind: VariableDeclarationKind.Const,
      isExported: true,
      docs: [
        {
          description: [
            "The openProtocol function lets a dxLink client choose whether",
            "a malformed payload stops the entire session or just one channel.",
            "The client must choose one stream because both share a reader",
            "and each can consume messages that the other needs.",
            "",
            "The `receive` stream fails on the first invalid message. The",
            "`frames` stream lets the client route each message by channel",
            "and handle a failure from `decode` on that channel alone.",
            "An invalid header stops either stream.",
            "",
            "The `send` method succeeds when the socket accepts the frame.",
            "The server can still reject the request in a later reply.",
            "",
          ].join("\n"),
          tags: [
            {
              tagName: "see",
              text: "../../../../tools/dxfeed/specs/asyncapi.yml (channels)",
            },
            {
              tagName: "see",
              text: "../../../../refs/effect/packages/effect/src/socket/Socket.ts (readerString and Writer.write)",
            },
            {
              tagName: "see",
              text: "../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)",
            },
          ],
        },
      ],
      declarations: [
        {
          name: "openProtocol",
          initializer: print(operation),
        },
      ],
    });

    return module.getFullText();
  });

  yield* publisher.checkModuleTypes([{ outputPath, source: output }]);
  yield* publisher.publishModule(outputPath, output);
}).pipe(
  Effect.scoped,
  Effect.provide(
    Layer.mergeAll(
      specificationSourcesLayer,
      schemaCompilationLayer,
      typeScriptModulePublisherLayer,
    ).pipe(
      Layer.provide(NodeCrypto.layerDigest),
      Layer.provideMerge(NodeServices.layer),
    ),
  ),
  NodeRuntime.runMain,
);
