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
  DnsNameServers: Schema.optionalKey(Schema.String),
  ReplicationInstanceIdentifier: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  ReplicationSubnetGroupIdentifier: Schema.optionalKey(Schema.String),
  AllocatedStorage: Schema.optionalKey(Schema.Int),
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  NetworkType: Schema.optionalKey(Schema.String),
  AllowMajorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
  ReplicationInstanceClass: Schema.String,
  PubliclyAccessible: Schema.optionalKey(Schema.Boolean),
  MultiAZ: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSReplicationInstanceProps =
  typeof AWSReplicationInstancePropsSchema.Type;

export const AWSReplicationInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "replicationinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KmsKeyId"],
        ["ResourceIdentifier"],
        ["DnsNameServers"],
        ["ReplicationSubnetGroupIdentifier"],
        ["PubliclyAccessible"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSReplicationInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicationInstanceResourceSchema,
);

export type AWSReplicationInstanceOutputs =
  typeof AWSReplicationInstanceOutputsSchema.Type;

export const AWSReplicationInstanceOutputsSchema = Schema.Struct({
  ReplicationInstancePublicIpAddresses: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  ReplicationInstancePrivateIpAddresses: Schema.optionalKey(Schema.String),
});

export type AWSReplicationInstanceRequest =
  typeof AWSReplicationInstanceRequestSchema.Type;

export const AWSReplicationInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicationInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("replicationinstance"),
});

/**
 * The AWSReplicationInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationInstanceResource<
  Props = AWSReplicationInstanceProps,
> extends ResourceDeclaration<
  typeof AWSReplicationInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReplicationInstancePublicIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicationInstancePublicIpAddresses() {
    return this.readOutput(
      "ReplicationInstancePublicIpAddresses",
      Schema.requiredKey(
        AWSReplicationInstanceOutputsSchema.fields
          .ReplicationInstancePublicIpAddresses,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReplicationInstanceOutputsSchema.fields.Id),
    );
  }
  /**
   * The ReplicationInstancePrivateIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReplicationInstancePrivateIpAddresses() {
    return this.readOutput(
      "ReplicationInstancePrivateIpAddresses",
      Schema.requiredKey(
        AWSReplicationInstanceOutputsSchema.fields
          .ReplicationInstancePrivateIpAddresses,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicationInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSReplicationInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSReplicationInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationInstanceResource(fields);
}

/**
 * The AWSReplicationInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationInstance = Effect.fn("AWSReplicationInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReplicationInstancePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationInstanceResourceTypeSchema,
      {
        propsSchema: AWSReplicationInstancePropsSchema,
        requestSchema: AWSReplicationInstanceRequestSchema,
        outputsSchema: AWSReplicationInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationInstanceResource =
      createAWSReplicationInstanceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
