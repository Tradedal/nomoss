// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the DB subnet group." })
  .check(Schema.isMaxLength(50));

export type AWSDBSubnetGroupProps = typeof AWSDBSubnetGroupPropsSchema.Type;

export const AWSDBSubnetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbsubnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DBSubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/DBSubnetGroupName"],
  });

export const AWSDBSubnetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DBSubnetGroupDescription: Schema.String.annotate({
      description: "The description for the DB subnet group.",
    }),
    DBSubnetGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n\n Example: ``mydbsubnetgroup``",
      }),
    ),
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({ description: "The EC2 Subnet IDs for the DB subnet group." }),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBSubnetGroupResourceSchema,
);

export type AWSDBSubnetGroupOutputs = typeof AWSDBSubnetGroupOutputsSchema.Type;

export const AWSDBSubnetGroupOutputsSchema = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n\n Example: ``mydbsubnetgroup``",
    }),
  ),
});

export type AWSDBSubnetGroupRequest = typeof AWSDBSubnetGroupRequestSchema.Type;

export const AWSDBSubnetGroupRequestSchema = Schema.Struct({
  DBSubnetGroupDescription: Schema.String.annotate({
    description: "The description for the DB subnet group.",
  }),
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n\n Example: ``mydbsubnetgroup``",
    }),
  ),
  SubnetIds: Schema.Array(Schema.String).annotate({
    description: "The EC2 Subnet IDs for the DB subnet group.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDBSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbsubnetgroup"),
});

/**
 * The AWSDBSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBSubnetGroupResource<
  Props = AWSDBSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBSubnetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBSubnetGroupName() {
    return this.readOutput(
      "DBSubnetGroupName",
      Schema.requiredKey(
        AWSDBSubnetGroupOutputsSchema.fields.DBSubnetGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBSubnetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBSubnetGroupResource(fields);
}

/**
 * The AWSDBSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBSubnetGroup = Effect.fn("AWSDBSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBSubnetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBSubnetGroupResourceTypeSchema,
      {
        propsSchema: AWSDBSubnetGroupPropsSchema,
        requestSchema: AWSDBSubnetGroupRequestSchema,
        outputsSchema: AWSDBSubnetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBSubnetGroupResource =
      createAWSDBSubnetGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
