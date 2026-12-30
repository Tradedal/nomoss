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
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DBShardGroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the DB shard group.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ),
  DBClusterIdentifier: Schema.String.annotate({
    description: "The name of the primary DB cluster for the DB shard group.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ComputeRedundancy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies whether to create standby standby DB data access shard for the DB shard group. Valid values are the following:\n  +  0 - Creates a DB shard group without a standby DB data access shard. This is the default value.\n  +  1 - Creates a DB shard group with a standby DB data access shard in a different Availability Zone (AZ).\n  +  2 - Creates a DB shard group with two standby DB data access shard in two different AZs.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxACU: Schema.Number.annotate({
    description:
      "The maximum capacity of the DB shard group in Aurora capacity units (ACUs).",
  }).check(Schema.isFinite()),
  MinACU: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum capacity of the DB shard group in Aurora capacity units (ACUs).",
    }).check(Schema.isFinite()),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the DB shard group is publicly accessible.\n When the DB shard group is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB shard group's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB shard group's VPC. Access to the DB shard group is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB shard group doesn't permit it.\n When the DB shard group isn't publicly accessible, it is an internal DB shard group with a DNS name that resolves to a private IP address.\n Default: The default behavior varies depending on whether ``DBSubnetGroupName`` is specified.\n If ``DBSubnetGroupName`` isn't specified, and ``PubliclyAccessible`` isn't specified, the following applies:\n  +  If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB shard group is private.\n  +  If the default VPC in the target Region has an internet gateway attached to it, the DB shard group is public.\n\n If ``DBSubnetGroupName`` is specified, and ``PubliclyAccessible`` isn't specified, the following applies:\n  +  If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB shard group is private.\n  +  If the subnets are part of a VPC that has an internet gateway attached to it, the DB shard group is public.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An optional set of key-value pairs to associate arbitrary data of your choosing with the DB shard group.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSDBShardGroupProps = typeof AWSDBShardGroupPropsSchema.Type;

export const AWSDBShardGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbshardgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DBClusterIdentifier"],
        ["DBShardGroupIdentifier"],
        ["PubliclyAccessible"],
      ],
    },
    primaryIdentifier: ["/properties/DBShardGroupIdentifier"],
  });

export const AWSDBShardGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBShardGroupResourceSchema,
);

export type AWSDBShardGroupOutputs = typeof AWSDBShardGroupOutputsSchema.Type;

export const AWSDBShardGroupOutputsSchema = Schema.Struct({
  DBShardGroupResourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Endpoint: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DBShardGroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the DB shard group.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ),
});

export type AWSDBShardGroupRequest = typeof AWSDBShardGroupRequestSchema.Type;

export const AWSDBShardGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDBShardGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBShardGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbshardgroup"),
});

/**
 * The AWSDBShardGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBShardGroupResource<
  Props = AWSDBShardGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBShardGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBShardGroupResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBShardGroupResourceId() {
    return this.readOutput(
      "DBShardGroupResourceId",
      Schema.requiredKey(
        AWSDBShardGroupOutputsSchema.fields.DBShardGroupResourceId,
      ),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBShardGroupOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The DBShardGroupIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBShardGroupIdentifier() {
    return this.readOutput(
      "DBShardGroupIdentifier",
      Schema.requiredKey(
        AWSDBShardGroupOutputsSchema.fields.DBShardGroupIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBShardGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBShardGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBShardGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBShardGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBShardGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBShardGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBShardGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBShardGroupResource(fields);
}

/**
 * The AWSDBShardGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBShardGroup = Effect.fn("AWSDBShardGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBShardGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBShardGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBShardGroupResourceTypeSchema,
    {
      propsSchema: AWSDBShardGroupPropsSchema,
      requestSchema: AWSDBShardGroupRequestSchema,
      outputsSchema: AWSDBShardGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBShardGroupResource = createAWSDBShardGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
