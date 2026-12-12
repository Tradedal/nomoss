// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
          "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n  \n Example: ``mydbsubnetgroup``",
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
        "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n  \n Example: ``mydbsubnetgroup``",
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
        "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n  \n Example: ``mydbsubnetgroup``",
    }),
  ),
  SubnetIds: Schema.Array(Schema.String).annotate({
    description: "The EC2 Subnet IDs for the DB subnet group.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

export const AWSDBSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("rds"),
  resource: Schema.Literal("dbsubnetgroup"),
});

/**
 * The AWSDBSubnetGroupResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDBSubnetGroupResource<
  Props = AWSDBSubnetGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "rds";
  readonly resource: "dbsubnetgroup";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "rds",
        resource: "dbsubnetgroup",
      },
    });
  }
  /**
   * The DBSubnetGroupName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DBSubnetGroupName(): Required<AWSDBSubnetGroupOutputs>["DBSubnetGroupName"] {
    const value: Required<AWSDBSubnetGroupOutputs>["DBSubnetGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DBSubnetGroupName",
        Schema.requiredKey(
          AWSDBSubnetGroupOutputsSchema.fields.DBSubnetGroupName,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDBSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDBSubnetGroupOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDBSubnetGroupDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDBSubnetGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSubnetGroupResource<Props> {
  const resource: AWSDBSubnetGroupResource<Props> =
    new AWSDBSubnetGroupResource<Props>(key, props, binding);
  return resource;
}

export const AWSDBSubnetGroup = Effect.fn("AWSDBSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSDBSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSDBSubnetGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSDBSubnetGroupResourceTypeSchema, {
      propsSchema: AWSDBSubnetGroupPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSDBSubnetGroupRequestSchema,
      outputsSchema: AWSDBSubnetGroupOutputsSchema,
      props,
    });
    const resource: AWSDBSubnetGroupResource =
      createAWSDBSubnetGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
