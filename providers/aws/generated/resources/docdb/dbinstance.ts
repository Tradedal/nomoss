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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DBInstanceClass: Schema.String,
  DBClusterIdentifier: Schema.String,
  AvailabilityZone: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  DBInstanceIdentifier: Schema.optionalKey(Schema.String),
  CACertificateIdentifier: Schema.optionalKey(Schema.String),
  CertificateRotationRestart: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDBInstanceProps = typeof AWSDBInstancePropsSchema.Type;

export const AWSDBInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "docdb",
  resource: "dbinstance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DBClusterIdentifier"],
      ["AvailabilityZone"],
      ["DBInstanceIdentifier"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDBInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBInstanceResourceSchema,
);

export type AWSDBInstanceOutputs = typeof AWSDBInstanceOutputsSchema.Type;

export const AWSDBInstanceOutputsSchema = Schema.Struct({
  Port: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
});

export type AWSDBInstanceRequest = typeof AWSDBInstanceRequestSchema.Type;

export const AWSDBInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSDBInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("docdb"),
  resource: Schema.tag("dbinstance"),
});

/**
 * The AWSDBInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBInstanceResource<
  Props = AWSDBInstanceProps,
> extends ResourceDeclaration<
  typeof AWSDBInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Port getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Port() {
    return this.readOutput(
      "Port",
      Schema.requiredKey(AWSDBInstanceOutputsSchema.fields.Port),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBInstanceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBInstanceOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBInstanceResource(fields);
}

/**
 * The AWSDBInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBInstance = Effect.fn("AWSDBInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBInstancePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBInstanceResourceTypeSchema,
    {
      propsSchema: AWSDBInstancePropsSchema,
      requestSchema: AWSDBInstanceRequestSchema,
      outputsSchema: AWSDBInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBInstanceResource = createAWSDBInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
