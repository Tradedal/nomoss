import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import {
  Array as Arr,
  Effect,
  Layer,
  Match,
  Option,
  Order,
  Path,
  String as Str,
} from "effect";
import { FetchHttpClient } from "effect/http";
import { ts } from "ts-morph";
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { providerCommandPolicyTag } from "../src/providers/resourceCommandPolicyLayer.js";
import { AwsResourceTypeScript } from "./awsResources/awsResourceTypeScript.js";
import { awsServiceResourceGenerationLayer } from "./awsServiceResources/generationLayer.js";
import {
  AwsServiceResourceDeclarations,
  awsServiceResourceDeclarationsLayer,
} from "./awsServiceResources/resourceDeclarations.js";
import { AwsServiceResourceSources } from "./awsServiceResources/sourcePreparation.js";
import { resourceCatalogServicesLayer } from "./codegen/resourceCatalogLayers.js";
import { resourceDeclarationsLayer } from "./codegen/resourceDeclarations.js";
import { jsonExpression } from "./codegen/typeScriptJson.js";
import {
  TypeScriptModulePublisher,
  typeScriptModulePublisherLayer,
} from "./codegen/typeScriptModulePublisher.js";
import {
  access,
  call,
  constant,
  identifier,
  literal,
  print,
  property,
} from "./codegen/typeScriptNodes.js";

const factory = ts.factory;

const importModule = (module: string) =>
  factory.createAwaitExpression(call(identifier("import"), [literal(module)]));

// Declaration generation and source preparation share the catalog services so
// emitted entities use the same resource identities as the verified definitions.
const declarationsLayer = awsServiceResourceDeclarationsLayer.pipe(
  Layer.provide([
    Layer.effect(AwsResourceTypeScript, AwsResourceTypeScript.make),
    resourceDeclarationsLayer,
  ]),
);
const generationLayer = Layer.mergeAll(
  declarationsLayer,
  awsServiceResourceGenerationLayer,
  typeScriptModulePublisherLayer,
).pipe(
  Layer.provide(resourceCatalogServicesLayer),
  Layer.provideMerge(NodeServices.layer),
  Layer.provide([NodeCrypto.layerDigest, FetchHttpClient.layer]),
);

Effect.gen(function* () {
  const sources = yield* AwsServiceResourceSources;
  const declarations = yield* AwsServiceResourceDeclarations;
  const publisher = yield* TypeScriptModulePublisher;
  const path = yield* Path.Path;

  // Source preparation verifies every selected document before any module is
  // rendered. A rejected source therefore leaves the published files unchanged.
  const prepared = yield* sources
    .prepareDeclarations(
      process.argv[2] ?? "tools/awsServiceResources/sources/resources.json",
    )
    .pipe(Effect.withSpan("codegen.sources.prepareDeclarations"));
  yield* Effect.annotateCurrentSpan({
    "codegen.resource_count": prepared.resources.length,
  });

  const outputDirectory =
    process.argv[3] ?? "providers/aws/generated/resources";

  // The Registry type determines the public module name within its AWS service.
  const resourceModule = (typeName: string) => {
    const [, service, resource] = Str.split(typeName, "::");
    return path.join(Str.toLowerCase(service), Str.toLowerCase(resource));
  };

  const rendered = yield* Effect.forEach(prepared.resources, (resource) => {
    const module = resourceModule(resource.definition.typeName);
    return declarations
      .renderResource(resource, "nomoss/core/resource/resourceOutputBinding")
      .pipe(
        Effect.map(({ source, annotation, name }) => ({
          declaration: {
            outputPath: path.join(outputDirectory, `${module}.ts`),
            source,
          },
          registration: Option.map(
            Option.fromUndefinedOr(resource.management),
            (binding) => {
              const { provider, service, resource, operation } = annotation;
              const type = { provider, service, resource, operation };
              const key = providerCommandPolicyTag(type).key;
              const load = factory.createArrowFunction(
                [factory.createModifier(ts.SyntaxKind.AsyncKeyword)],
                undefined,
                [],
                undefined,
                undefined,
                factory.createBlock(
                  [
                    constant(
                      "policyModule",
                      importModule(`../management/${binding.module}.js`),
                    ),
                    constant(
                      "declaration",
                      importModule(`./resources/${module}.js`),
                    ),
                    factory.createReturnStatement(
                      factory.createObjectLiteralExpression(
                        [
                          property(
                            "policy",
                            access("policyModule", binding.export),
                          ),
                          property(
                            "schema",
                            access("declaration", `${name}ResourceSchema`),
                          ),
                          property(
                            "outputsSchema",
                            access("declaration", `${name}OutputsSchema`),
                          ),
                        ],
                        true,
                      ),
                    ),
                  ],
                  true,
                ),
              );
              const entry = factory.createPropertyAssignment(
                literal(key),
                factory.createObjectLiteralExpression(
                  [
                    property("resourceType", jsonExpression(type)),
                    property("load", load),
                  ],
                  true,
                ),
              );

              return { key, entry };
            },
          ),
        })),
      );
  }).pipe(Effect.withSpan("codegen.typescript.emitDeclarations"));

  const outputRoot = path.dirname(outputDirectory);
  const entries = Arr.sort(
    Arr.getSomes(rendered.map(({ registration }) => registration)),
    Order.mapInput(Str.Order, ({ key }: { readonly key: string }) => key),
  );
  const catalog = factory.createVariableStatement(
    [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
    factory.createVariableDeclarationList(
      [
        factory.createVariableDeclaration(
          "awsManagementCatalog",
          undefined,
          undefined,
          factory.createAsExpression(
            factory.createObjectLiteralExpression(
              entries.map(({ entry }) => entry),
              true,
            ),
            factory.createTypeReferenceNode("const"),
          ),
        ),
      ],
      ts.NodeFlags.Const,
    ),
  );
  const registry = {
    outputPath: path.join(outputRoot, "managementRegistry.ts"),
    source: `// Generated by yarn generate:aws-resources. Do not edit.\n${print(catalog)}\n`,
  };
  const modules = Match.value(process.argv.includes("--registry-only")).pipe(
    Match.when(true, () => [registry]),
    Match.orElse(() => [
      ...rendered.map(({ declaration }) => declaration),
      registry,
    ]),
  );
  yield* publisher.checkModuleTypes(modules);
  yield* publisher.publishModules(outputRoot, modules);

  yield* Effect.logInfo("Generated native AWS resource declarations", {
    resources: prepared.resources.length,
    diagnostics: prepared.metadata.diagnostics,
    reportDirectory: prepared.metadata.reportDirectory,
  });
}).pipe(
  Effect.withSpan("codegen.aws.declarations"),
  Effect.provide([generationLayer, NomossTracingLive]),
  NodeRuntime.runMain,
);
