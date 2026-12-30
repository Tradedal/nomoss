import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import {
  Array as Arr,
  Boolean as Bool,
  Cause,
  Effect,
  FileSystem,
  Filter,
  Iterable,
  Layer,
  Match,
  MutableHashSet,
  Option,
  Order,
  Path,
  Ref,
  Schema,
  String as Str,
} from "effect";
import { Digest } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { Project, ts } from "ts-morph";
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { providerCommandPolicyTag } from "../src/providers/resourceCommandPolicyLayer.js";
import { AwsResourceTypeScript } from "./awsResources/awsResourceTypeScript.js";
import {
  AwsServiceResourceDeclarations,
  awsServiceResourceDeclarationsLayer,
  resourceDeclarationType,
} from "./awsServiceResources/resourceDeclarations.js";
import {
  AwsServiceResourceSources,
  awsServiceResourceSourcesLayer,
} from "./awsServiceResources/sourcePreparation.js";
import { resourceCatalogServicesLayer } from "./codegen/resourceCatalogLayers.js";
import { resourceDeclarationsLayer } from "./codegen/resourceDeclarations.js";
import { jsonExpression } from "./codegen/typeScriptJson.js";
import {
  TypeScriptModulePublisher,
  TypeScriptModuleTypeError,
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
  awsServiceResourceSourcesLayer,
  typeScriptModulePublisherLayer,
  KeyValueStore.layerFileSystem(".cache/aws-registry-exports"),
).pipe(
  Layer.provide(resourceCatalogServicesLayer),
  Layer.provideMerge(NodeServices.layer),
  Layer.provideMerge(NodeCrypto.layerDigest),
);

Effect.gen(function* () {
  const sources = yield* AwsServiceResourceSources;
  const declarations = yield* AwsServiceResourceDeclarations;
  const publisher = yield* TypeScriptModulePublisher;
  const path = yield* Path.Path;

  const registryOnly = process.argv.includes("--registry-only");
  const declarationsOnly = process.argv.includes("--declarations-only");
  const service = Option.fromUndefinedOr(process.argv[5]).pipe(
    Option.filter(() => process.argv[4] === "--declarations-only"),
  );
  const selectedType = (typeName: string) =>
    Option.match(service, {
      onNone: () => true,
      onSome: (name) => typeName.startsWith(`AWS::${name}::`),
    });

  yield* Effect.fail(
    new Cause.IllegalArgumentError(
      "Select either --registry-only or --declarations-only.",
    ),
  ).pipe(Effect.when(Effect.succeed(registryOnly && declarationsOnly)));

  // The prepareDeclarations service method verifies all selected sources
  // before publication, so a rejected source leaves existing modules intact.
  const prepared = yield* sources
    .prepareDeclarations(
      process.argv[2] ?? "tools/awsServiceResources/sources/resources.json",
      { registryOnly, selectedType },
    )
    .pipe(Effect.withSpan("codegen.sources.prepareDeclarations"));
  yield* Effect.annotateCurrentSpan({
    "codegen.resource_count": prepared.resources.length,
  });

  const outputDirectory =
    process.argv[3] ?? "providers/aws/generated/resources";
  const outputRoot = path.dirname(outputDirectory);

  const fs = yield* FileSystem.FileSystem;
  const digest = yield* Digest.Digest;
  const verified = yield* KeyValueStore.KeyValueStore;
  const checked = yield* Ref.make(0);
  const fingerprints = Schema.fromJsonString(Schema.Array(Schema.String));
  const previous = yield* verified.get("exports").pipe(
    Effect.flatMap((value) => Schema.decodeEffect(fingerprints)(value ?? "[]")),
    Effect.map(MutableHashSet.fromIterable),
  );
  const current = MutableHashSet.empty<string>();

  // The manifest owns the registrations. Only a successful export check
  // can be reused, and only for the same source, names and compiler version.
  // See refs/effect/packages/effect/src/persistence/KeyValueStore.ts (layerFileSystem)
  // and node_modules/ts-morph/lib/ts-morph.d.ts (Project.createSourceFile and SourceFile.getExportSymbols).
  const requireExports = Effect.fn("requireExports")(function* (
    module: string,
    names: readonly string[],
  ) {
    const location = path.resolve(outputRoot, module);
    const source = yield* fs.readFileString(location);
    const fingerprint = yield* digest.digestHex(
      Digest.sha256,
      new TextEncoder().encode(
        Arr.join([ts.version, module, ...names, source], "\0"),
      ),
    );

    yield* Effect.try(() => {
      const published = new Project({
        useInMemoryFileSystem: true,
        compilerOptions: { noResolve: true, noLib: true, types: [] },
      });
      const file = published.createSourceFile(location, source);
      const symbols = file.getExportSymbols();

      return Arr.filter(
        names,
        (name) =>
          !Arr.some(
            symbols,
            (symbol) =>
              symbol.getName() === name &&
              symbol.getValueDeclaration() !== undefined,
          ),
      );
    }).pipe(
      Effect.filterOrFail(
        Arr.isReadonlyArrayEmpty,
        (absent) =>
          new TypeScriptModuleTypeError({
            message: `${module} must export ${Arr.join(absent, ", ")}`,
          }),
      ),
      Effect.andThen(Ref.update(checked, (count) => count + 1)),
      Effect.when(
        Effect.succeed(
          !MutableHashSet.has(previous, fingerprint) &&
            !MutableHashSet.has(current, fingerprint),
        ),
      ),
    );
    MutableHashSet.add(current, fingerprint);
  });

  // The registry-only command depends on previously published declarations.
  // A missing schema export must stop publication before a stack can load
  // a policy that cannot decode its saved outputs.
  // See ../refs/effect/packages/effect/src/Iterable.ts (filter).
  const selected = Iterable.filter(
    prepared.resources,
    (resource) =>
      (!registryOnly || resource.management !== undefined) &&
      selectedType(resource.definition.typeName),
  );

  // A Registry refresh can change several unrelated schemas. Collect all
  // rejected types in one run before publishing any of the new declarations.
  // See refs/effect/packages/effect/src/Effect.ts (validate and catchCause).
  const observations = MutableHashSet.empty<string>();
  const rendered = yield* Effect.validate(selected, (resource) => {
    const { name, type } = resourceDeclarationType(
      resource.definition.typeName,
    );
    const module = path.join(type.service, type.resource);
    const management = Option.fromUndefinedOr(resource.management).pipe(
      Option.filter(() => !declarationsOnly),
    );

    return declarations
      .renderResource(resource, "nomoss/core/resource/resourceOutputBinding")
      .pipe(
        Effect.when(Effect.succeed(!registryOnly)),
        Effect.tap(() =>
          management.pipe(
            Option.filter(() => registryOnly),
            Option.map((binding) =>
              Effect.all([
                requireExports(`../management/${binding.module}.ts`, [
                  binding.export,
                ]),
                requireExports(`./resources/${module}.ts`, [
                  `${name}ResourceSchema`,
                  `${name}OutputsSchema`,
                ]),
              ]),
            ),
            Effect.transposeOption,
          ),
        ),
        Effect.map((rendered) => ({
          declaration: Option.map(rendered, ({ source }) => ({
            outputPath: path.join(outputDirectory, `${module}.ts`),
            source,
          })),
          registration: Option.map(management, (binding) => {
            const key = providerCommandPolicyTag(type).key;
            const handlers = resource.definition.handlers;

            // A delete handler can poll another resource. Security group
            // deletion needs DescribeInstances. Only the owning service can
            // classify a permission as a read for other types: API Gateway
            // lists IAM role deletion among its own read permissions.
            // See ../refs/cloudformation-resource-schema/README.md (handlers).
            // See ../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-apigatewayv2-vpclink.json (handlers.read).
            // See ../refs/effect/packages/effect/src/MutableHashSet.ts (add and has).
            const reads = [
              ...(handlers?.read?.permissions ?? []),
              ...(handlers?.list?.permissions ?? []),
            ];
            Arr.forEach(
              Arr.filter(reads, (permission) =>
                permission.startsWith(`${type.service}:`),
              ),
              (permission) => MutableHashSet.add(observations, permission),
            );
            const candidates = Arr.difference(
              Arr.dedupe(handlers?.delete?.permissions ?? []),
              [
                ...reads,
                ...(handlers?.create?.permissions ?? []),
                ...(handlers?.update?.permissions ?? []),
              ],
            );

            // The catalog entry's load function imports the policy and its
            // schemas together. A stack can resolve one resource type
            // without loading every management module in the catalog.
            // See ../providers/aws/generated/managementRegistry.ts (awsManagementCatalog).
            const policyModule = constant(
              "policyModule",
              importModule(`../management/${binding.module}.js`),
            );
            const declaration = constant(
              "declaration",
              importModule(`./resources/${module}.js`),
            );

            const registration = factory.createObjectLiteralExpression(
              [
                property("policy", access("policyModule", binding.export)),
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
            );

            const body = factory.createBlock(
              [
                policyModule,
                declaration,
                factory.createReturnStatement(registration),
              ],
              true,
            );

            const load = factory.createArrowFunction(
              [factory.createModifier(ts.SyntaxKind.AsyncKeyword)],
              undefined,
              [],
              undefined,
              undefined,
              body,
            );

            const entry = () =>
              factory.createPropertyAssignment(
                literal(key),
                factory.createObjectLiteralExpression(
                  [
                    property("resourceType", jsonExpression(type)),
                    property(
                      "deletePermissions",
                      jsonExpression(
                        Arr.filter(
                          candidates,
                          (permission) =>
                            !MutableHashSet.has(observations, permission),
                        ),
                      ),
                    ),
                    property("load", load),
                  ],
                  true,
                ),
              );

            return { key, entry };
          }),
        })),
        Effect.catchCause((cause) =>
          Effect.fail(
            `${resource.definition.typeName}: ${Cause.pretty(cause)}`,
          ),
        ),
      );
  }).pipe(
    Effect.mapError(
      (failures) =>
        new TypeScriptModuleTypeError({ message: Arr.join(failures, "\n") }),
    ),
    Effect.withSpan("codegen.typescript.emitDeclarations"),
  );

  yield* Effect.fail(
    new Cause.IllegalArgumentError("The selected service has no declarations."),
  ).pipe(Effect.when(Effect.succeed(Arr.isReadonlyArrayEmpty(rendered))));

  // The awsManagementCatalog registry needs the same keys as the runtime
  // resolver. Sorting by those keys keeps the generated file stable when
  // the manifest changes the order of unrelated resource declarations.
  // See ../src/providers/resourceCommandPolicyLayer.ts (providerCommandPolicyTag).
  const entries = Arr.sort(
    Arr.filterMap(
      rendered,
      Filter.fromPredicateOption(({ registration }) => registration),
    ),
    Order.mapInput(Str.Order, ({ key }: { readonly key: string }) => key),
  );

  const table = factory.createObjectLiteralExpression(
    Arr.map(entries, ({ entry }) => entry()),
    true,
  );

  const catalog = constant(
    "awsManagementCatalog",
    factory.createAsExpression(table, factory.createTypeReferenceNode("const")),
  );

  const exported = factory.updateVariableStatement(
    catalog,
    [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
    catalog.declarationList,
  );

  const registry = {
    outputPath: path.join(outputRoot, "managementRegistry.ts"),
    source: `// Generated by yarn generate:aws-resources. Do not edit.\n${print(exported)}\n`,
  };

  const resources = Bool.match(registryOnly, {
    onTrue: () => [],
    onFalse: () =>
      Arr.filterMap(
        rendered,
        Filter.fromPredicateOption(({ declaration }) => declaration),
      ),
  });

  // The declaration generator can check the resource modules together in
  // a temporary project. The registry imports policies from ../management,
  // so a run that includes it must resolve imports at the published paths.
  // See ./codegen/typeScriptModulePublisher.ts (publishProject and checkModuleTypes).
  const publishWithRegistry = Effect.fnUntraced(function* () {
    const modules = Arr.append(resources, registry);

    yield* publisher
      .checkModuleTypes(modules)
      .pipe(Effect.when(Effect.succeed(!registryOnly)));
    return yield* publisher.publishModules(outputRoot, modules);
  });

  yield* Match.value(declarationsOnly).pipe(
    Match.when(true, () =>
      publisher.publishProject(outputDirectory, resources),
    ),
    Match.orElse(publishWithRegistry),
  );

  yield* Schema.encodeEffect(fingerprints)(Arr.fromIterable(current)).pipe(
    Effect.flatMap((value) => verified.set("exports", value)),
    Effect.when(Effect.succeed(registryOnly)),
  );

  yield* Effect.logInfo("Generated native AWS resource declarations", {
    publishedDeclarations: resources.length,
    publishedBindings: entries.length,
    checkedModules: yield* Ref.get(checked),
    resources: prepared.resources.length,
    registry: Arr.filter(
      prepared.resources,
      (item) => item.outputCatalog.source.format === "CloudFormation",
    ).length,
    sdk: Arr.filter(
      prepared.resources,
      (item) => item.outputCatalog.source.format === "Effect",
    ).length,
    managed: Arr.filter(
      prepared.resources,
      (item) => item.management !== undefined,
    ).length,
    diagnostics: prepared.metadata.diagnostics,
    reportDirectory: prepared.metadata.reportDirectory,
  });
}).pipe(
  Effect.withSpan("codegen.aws.declarations"),
  Effect.provide([generationLayer, NomossTracingLive]),
  NodeRuntime.runMain,
);
