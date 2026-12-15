import { NodeRuntime, NodeServices } from "@effect/platform-node";
import {
  Array as Arr,
  Console,
  Data,
  Effect,
  FileSystem,
  Graph,
  Iterable,
  Match,
  Option,
  Path,
  Result,
} from "effect";
import { Command, Flag } from "effect/cli";
import { type ClassDeclaration, Node, Project } from "ts-morph";
import pkg from "../../package.json" with { type: "json" };

const root = new URL("../../", import.meta.url);

/**
 * A view chooses one service and the requirements readers need to see in its
 * document. Each label identifies a real service in the inferred graph.
 */
interface DiagramView {
  readonly file: string;
  readonly service: string;
  readonly doc: string;
  readonly labels: Readonly<Record<string, string>>;
}

const views: ReadonlyArray<DiagramView> = [
  {
    file: "src/core/stack/resourceStackOperations.ts",
    service: "ResourceStackOperations",
    doc: "docs/application/generation-architecture.md",
    labels: {
      ResourceStackOperations: "Prepare and run a reviewed plan",
      ResourceStackLifecycle: "Run resource actions",
      ResourcePlanner: "Compare declarations with saved state",
      ResourceOutputResolver: "Resolve references from applied outputs",
      ResourceCommandPolicy: "Dispatch commands to the provider",
      ResourceGraphStore: "Store declarations and dependencies",
      ResourceStateStore: "Read and save applied resources",
      ResourceModel: "Validate resource properties and outputs",
    },
  },
  {
    file: "providers/aws/sdk/client-core/awsHttpTransport.ts",
    service: "AwsHttpTransport",
    doc: "docs/application/aws-sdk-feature-support.md",
    labels: {
      AwsHttpTransport: "Route requests and run attempts",
      AwsClientConfig: "Resolve settings and credentials",
      AwsCredentialProvider: "Supply credentials for signing",
      AwsRequestSigner: "Sign requests with SigV4",
      AwsResponseDecoder: "Decode AWS errors",
      AwsRetryPolicy: "Decide when to retry",
      HttpClient: "Send HTTP requests",
    },
  },
];

/** A configured view could not be inferred, rendered, or matched to its document. */
class EffectServiceDiagramError extends Data.TaggedError(
  "EffectServiceDiagramError",
)<{ readonly message: string; readonly cause?: unknown }> {}

/**
 * Read the services needed to construct the class. A key without a `make`
 * member is a leaf in this view because its implementation comes from a
 * supplied Layer. When `make` exists, its Effect must expose the requirements
 * type so a changed constructor cannot silently lose arrows.
 *
 * @see ../../refs/effect/packages/effect/src/Effect.ts (Effect type parameters)
 * @see ../../node_modules/ts-morph/lib/ts-morph.d.ts (Type.getTypeArguments)
 */
function serviceRequirements(declaration: ClassDeclaration | undefined) {
  return Option.fromUndefinedOr(declaration).pipe(
    Option.flatMapNullishOr((service) =>
      service
        .getSymbolOrThrow()
        .getTypeAtLocation(service)
        .getProperty("make")
        ?.getTypeAtLocation(service),
    ),
    Option.match({
      onNone: () => Result.succeed([]),
      onSome: (make) => {
        const effect = make.getCallSignatures()[0]?.getReturnType() ?? make;

        return Option.fromUndefinedOr(effect.getTypeArguments()[2]).pipe(
          Option.filter(() => effect.getSymbol()?.getName() === "Effect"),
          Result.fromOption(
            () =>
              new EffectServiceDiagramError({
                message: `Expected an Effect constructor for ${declaration?.getName()}`,
              }),
          ),
          Result.map((requirements) =>
            Match.value({
              empty: requirements.isNever(),
              union: requirements.isUnion(),
            }).pipe(
              Match.when({ empty: true }, () => []),
              Match.when({ union: true }, () => requirements.getUnionTypes()),
              Match.orElse(() => [requirements]),
            ),
          ),
        );
      },
    }),
  );
}

/**
 * A service can appear in several branches of a view. Reuse its node and draw
 * each arrow from the service being built to the service it requires. A
 * configured label that cannot be reached fails the check so the document
 * cannot appear current after a dependency moves.
 *
 * @see ../../refs/effect/packages/effect/src/Graph.ts (beginMutation, addEdge and toMermaid)
 */
function renderDiagram(
  project: Project,
  sourcePath: string,
  { service, labels }: DiagramView,
) {
  const entry = project
    .addSourceFileAtPath(sourcePath)
    .getClassOrThrow(service);
  const mutable = Graph.beginMutation(Graph.directed<string, string>());
  const nodes = new Map<string, Graph.NodeIndex>();

  const visit = (
    name: string,
    declaration: ClassDeclaration | undefined,
  ): Result.Result<Graph.NodeIndex, EffectServiceDiagramError> =>
    Option.fromUndefinedOr(nodes.get(name)).pipe(
      Option.match({
        onSome: Result.succeed,
        onNone: () =>
          Result.gen(function* () {
            const node = Graph.addNode(mutable, name);
            nodes.set(name, node);

            const requirements = yield* serviceRequirements(declaration);
            const dependencies = Arr.flatMapNullishOr(
              requirements,
              (requirement) => requirement.getSymbol(),
            ).filter((symbol) => Object.hasOwn(labels, symbol.getName()));

            yield* Result.all(
              Iterable.map(dependencies, (dependency) =>
                visit(
                  dependency.getName(),
                  dependency.getDeclarations().find(Node.isClassDeclaration),
                ).pipe(
                  Result.map((target) =>
                    Graph.addEdge(mutable, node, target, ""),
                  ),
                ),
              ),
            );

            return node;
          }),
      }),
    );

  const traversal = visit(service, entry);
  const graph = Graph.endMutation(mutable);

  return traversal.pipe(
    Result.map(() => Object.keys(labels).filter((name) => !nodes.has(name))),
    Result.filterOrFail(
      Arr.isReadonlyArrayEmpty,
      (missing) =>
        new EffectServiceDiagramError({
          message: `${service} no longer requires: ${missing.join(", ")}`,
        }),
    ),
    Result.map(() =>
      Graph.toMermaid(graph, {
        direction: "LR",
        nodeLabel: (name) => `${name}\n${labels[name]}`,
        nodeShape: (name) =>
          Match.value(name === service).pipe(
            Match.when(true, () => "rounded" as const),
            Match.orElse(() => "rectangle" as const),
          ),
        edgeLabel: () => "",
      }),
    ),
  );
}

const begin = "<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->";
const end = "<!-- END GENERATED EFFECT LAYER DIAGRAM -->";

/**
 * Prepare a replacement for the marked diagram and preserve the rest of the
 * document. A missing marker prevents publication because the tool cannot
 * identify the region it owns.
 */
const prepareDiagram = Effect.fn("prepareDiagram")(function* (
  project: Project,
  rootPath: string,
  view: DiagramView,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const file = path.join(rootPath, view.doc);

  const current = yield* fs.readFileString(file);
  const start = current.indexOf(begin);
  const finish = current.indexOf(end);

  yield* Effect.fail(
    new EffectServiceDiagramError({
      message: `Missing diagram markers in ${view.doc}`,
    }),
  ).pipe(Effect.when(Effect.succeed(start < 0 || finish < start)));

  const mermaid = yield* Effect.try({
    try: () => renderDiagram(project, path.join(rootPath, view.file), view),
    catch: (cause) =>
      new EffectServiceDiagramError({
        message: `Could not render the ${view.service} diagram`,
        cause,
      }),
  }).pipe(Effect.flatMap(Effect.fromResult));

  const diagram = [
    begin,
    "",
    "```mermaid",
    "---",
    "config:",
    "  layout: elk",
    "---",
    mermaid,
    "```",
    "",
    "",
  ].join("\n");
  const next =
    current.substring(0, start) + diagram + current.substring(finish);

  return { doc: view.doc, file, current, next };
});

/**
 * Render every view before writing any document. In check mode, report the
 * documents that differ and leave them unchanged. In write mode, replace only
 * the documents whose generated region changed.
 */
const generateEffectLayerDiagrams = Effect.fn("generateEffectLayerDiagrams")(
  function* ({ check }: { readonly check: boolean }) {
    const { fs, path } = yield* Effect.all({
      fs: FileSystem.FileSystem,
      path: Path.Path,
    });

    const rootPath = yield* path.fromFileUrl(root);
    const project = yield* Effect.try({
      try: () =>
        new Project({
          tsConfigFilePath: path.join(rootPath, "tsconfig.json"),
          skipAddingFilesFromTsConfig: true,
        }),
      catch: (cause) =>
        new EffectServiceDiagramError({
          message: "Could not load the project configuration",
          cause,
        }),
    });

    const diagrams = yield* Effect.forEach(views, (view) =>
      prepareDiagram(project, rootPath, view),
    );

    const changed = diagrams.filter(({ current, next }) => current !== next);

    yield* Effect.fail(
      new EffectServiceDiagramError({
        message: `Regenerate the diagrams in ${changed.map(({ doc }) => doc).join(", ")}`,
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(check && Arr.isReadonlyArrayNonEmpty(changed)),
      ),
    );

    yield* Effect.forEach(
      changed,
      ({ doc, file, next }) =>
        fs
          .writeFileString(file, next)
          .pipe(Effect.andThen(Console.log(`Updated ${doc}`))),
      { discard: true },
    ).pipe(Effect.when(Effect.succeed(!check)));
  },
);

Command.make(
  "generate-effect-layer-diagrams",
  {
    check: Flag.Boolean("check").pipe(
      Flag.withDescription("Report diagrams that need regeneration."),
      Flag.withDefault(false),
    ),
  },
  generateEffectLayerDiagrams,
).pipe(
  Command.run({ version: pkg.version }),
  Effect.provide(NodeServices.layer),
  NodeRuntime.runMain,
);
