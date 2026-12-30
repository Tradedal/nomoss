// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const IcebergRetentionConfiguration = Schema.Struct({
  SnapshotRetentionPeriodInDays: Schema.optionalKey(Schema.Int),
  NumberOfSnapshotsToRetain: Schema.optionalKey(Schema.Int),
  CleanExpiredFiles: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "IcebergRetentionConfiguration" });

const RetentionConfiguration = Schema.Struct({
  IcebergConfiguration: Schema.optionalKey(IcebergRetentionConfiguration),
}).annotate({ identifier: "RetentionConfiguration" });

const VpcConfiguration = Schema.Struct({
  GlueConnectionName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VpcConfiguration" });

const IcebergConfiguration = Schema.Struct({
  OrphanFileRetentionPeriodInDays: Schema.optionalKey(Schema.Int),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IcebergConfiguration" });

const OrphanFileDeletionConfiguration = Schema.Struct({
  IcebergConfiguration: Schema.optionalKey(IcebergConfiguration),
}).annotate({ identifier: "OrphanFileDeletionConfiguration" });

const TableOptimizerConfiguration = Schema.Struct({
  Enabled: Schema.Boolean,
  RetentionConfiguration: Schema.optionalKey(RetentionConfiguration),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration),
  RoleArn: Schema.String,
  OrphanFileDeletionConfiguration: Schema.optionalKey(
    OrphanFileDeletionConfiguration,
  ),
}).annotate({ identifier: "TableOptimizerConfiguration" });

const ResourceInputProperties = Schema.Struct({
  DatabaseName: Schema.String,
  TableName: Schema.String,
  Type: Schema.String,
  TableOptimizerConfiguration: TableOptimizerConfiguration,
  CatalogId: Schema.String,
});

export type AWSTableOptimizerProps = typeof AWSTableOptimizerPropsSchema.Type;

export const AWSTableOptimizerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "tableoptimizer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TableName"], ["DatabaseName"], ["Type"], ["CatalogId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTableOptimizerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTableOptimizerResourceSchema,
);

export type AWSTableOptimizerOutputs =
  typeof AWSTableOptimizerOutputsSchema.Type;

export const AWSTableOptimizerOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTableOptimizerRequest =
  typeof AWSTableOptimizerRequestSchema.Type;

export const AWSTableOptimizerRequestSchema = ResourceInputProperties;

/**
 * The AWSTableOptimizerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTableOptimizerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("tableoptimizer"),
});

/**
 * The AWSTableOptimizerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTableOptimizerResource<
  Props = AWSTableOptimizerProps,
> extends ResourceDeclaration<
  typeof AWSTableOptimizerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTableOptimizerOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTableOptimizerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTableOptimizerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTableOptimizerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTableOptimizerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTableOptimizerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableOptimizerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTableOptimizerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTableOptimizerResource(fields);
}

/**
 * The AWSTableOptimizer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTableOptimizer = Effect.fn("AWSTableOptimizer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTableOptimizerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTableOptimizerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTableOptimizerResourceTypeSchema,
      {
        propsSchema: AWSTableOptimizerPropsSchema,
        requestSchema: AWSTableOptimizerRequestSchema,
        outputsSchema: AWSTableOptimizerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTableOptimizerResource =
      createAWSTableOptimizerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
