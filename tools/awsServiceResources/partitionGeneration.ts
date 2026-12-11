import { Array as Arr, Context, Effect, Path, Record, Schema } from "effect";
import { ts } from "ts-morph";
import { SpecificationSources } from "../codegen/specificationSources.js";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import { TypeScriptModulePublisher } from "../codegen/typeScriptModulePublisher.js";
import { awsClientCoreDirectory } from "./awsClientPackages.js";

const partitionSource = {
  specification:
    "refs/smithy/smithy-aws-endpoints/src/main/resources/software/amazon/smithy/rulesengine/aws/language/functions/partition/partitions.json",
  revision: "718298e761f6fdad3ff5fa168427681fb695e816",
  sha256: "5467daf11a42cd697ca43dd5e8b7ca509265460c55cfffa8f408d3196ecf0057",
};

/**
 * The PartitionCatalog schema retains the region membership and rule
 * outputs used by aws.partition. Smithy treats region entries as markers;
 * their descriptions have no effect on address selection.
 *
 * @see Smithy AWS rules engine (RegionOverride.fromNode and PartitionOutputs.fromNode)
 */
const PartitionCatalog = Schema.Struct({
  partitions: Schema.NonEmptyArray(
    Schema.Struct({
      id: Schema.NonEmptyString,
      regionRegex: Schema.NonEmptyString,
      regions: Schema.Record(Schema.String, Schema.JsonObject),
      outputs: Schema.Struct({
        name: Schema.NonEmptyString,
        dnsSuffix: Schema.NonEmptyString,
        dualStackDnsSuffix: Schema.NonEmptyString,
        supportsFIPS: Schema.Boolean,
        supportsDualStack: Schema.Boolean,
        implicitGlobalRegion: Schema.NonEmptyString,
      }),
    }),
  ),
});

/**
 * The AwsPartitionGeneration service publishes the region data shared by AWS
 * clients. Its input is pinned independently of the individual service models.
 *
 * @see Smithy AWS rules engine (Partitions.fromNode)
 */
export class AwsPartitionGeneration extends Context.Service<AwsPartitionGeneration>()(
  "nomoss/tools/awsServiceResources/partitionGeneration/AwsPartitionGeneration",
  {
    make: Effect.gen(function* () {
      const sources = yield* SpecificationSources;
      const publisher = yield* TypeScriptModulePublisher;
      const path = yield* Path.Path;

      /**
       * The generate method returns the path of the published partition table.
       * A checksum mismatch or invalid catalog fails before the table is written.
       *
       * @see ../codegen/specificationSources.ts (readJson)
       */
      const generate = Effect.fn("AwsPartitionGeneration.generate")(
        function* () {
          const { partitions } = yield* sources
            .readJson(".", partitionSource)
            .pipe(Effect.flatMap(Schema.decodeUnknownEffect(PartitionCatalog)));

          const data = Arr.map(
            partitions,
            ({ id, regionRegex, regions, outputs }) => ({
              id,
              regionRegex,
              regions: Record.keys(regions),
              outputs,
            }),
          );

          const factory = ts.factory;
          const declaration = factory.createVariableStatement(
            [factory.createModifier(ts.SyntaxKind.ExportKeyword)],
            factory.createVariableDeclarationList(
              [
                factory.createVariableDeclaration(
                  "awsPartitions",
                  undefined,
                  undefined,
                  jsonExpression(data),
                ),
              ],
              ts.NodeFlags.Const,
            ),
          );

          ts.addSyntheticLeadingComment(
            declaration,
            ts.SyntaxKind.MultiLineCommentTrivia,
            `*
 * The awsPartitions table lets the service address resolver select the
 * DNS suffix and regional features for each partition.
 *
 * Generated from the Smithy partition catalogue at ${partitionSource.revision}.
 `,
            true,
          );

          const module = ts.createSourceFile(
            "partitions.ts",
            "",
            ts.ScriptTarget.Latest,
          );

          const source = ts
            .createPrinter()
            .printNode(ts.EmitHint.Unspecified, declaration, module);

          return yield* publisher.publishModule(
            path.join(awsClientCoreDirectory, "generated", "partitions.ts"),
            source,
          );
        },
      );

      return { generate };
    }),
  },
) {}
