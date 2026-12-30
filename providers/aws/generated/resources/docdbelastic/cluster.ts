// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(50),
  Schema.isUnique(),
);

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "docdbelastic",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AdminUserName"],
      ["AuthType"],
      ["ClusterName"],
      ["KmsKeyId"],
    ],
  },
  primaryIdentifier: ["/properties/ClusterArn"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_2,
    ),
    AdminUserName: Schema.String,
    AdminUserPassword: Schema.optionalKey(Schema.String),
    ShardCapacity: Schema.Int,
    ShardCount: Schema.Int,
    VpcSecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ),
    ),
    SubnetIds: Schema.optionalKey(ResourceInputItems),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    PreferredBackupWindow: Schema.optionalKey(Schema.String),
    BackupRetentionPeriod: Schema.optionalKey(Schema.Int),
    ShardInstanceCount: Schema.optionalKey(Schema.Int),
    KmsKeyId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["KeyId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    AuthType: Schema.String,
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  ClusterArn: Schema.optionalKey(Schema.String),
  ClusterEndpoint: Schema.optionalKey(Schema.String),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  ClusterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
  AdminUserName: Schema.String,
  AdminUserPassword: Schema.optionalKey(Schema.String),
  ShardCapacity: Schema.Int,
  ShardCount: Schema.Int,
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(ResourceInputItems),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Int),
  ShardInstanceCount: Schema.optionalKey(Schema.Int),
  KmsKeyId: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  AuthType: Schema.String,
});

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("docdbelastic"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The ClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterArn() {
    return this.readOutput(
      "ClusterArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterArn),
    );
  }
  /**
   * The ClusterEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterEndpoint() {
    return this.readOutput(
      "ClusterEndpoint",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterEndpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
