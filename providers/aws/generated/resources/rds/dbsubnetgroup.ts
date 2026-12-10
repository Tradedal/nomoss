// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface Tag {
  readonly Key: string;
  readonly Value?: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "Tags to assign to the DB subnet group." })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
    }),
  );
export interface AWSDBSubnetGroupProps {
  readonly DBSubnetGroupDescription: string;
  readonly DBSubnetGroupName?: string;
  readonly SubnetIds: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string
  >;
  readonly Tags?: ResourceInputItems;
}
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
export interface AWSDBSubnetGroupOutputs {
  readonly DBSubnetGroupName?: string;
}
export const AWSDBSubnetGroupOutputsSchema = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the DB subnet group. This value is stored as a lowercase string.\n Constraints:\n  +  Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.\n  +  Must not be default.\n  +  First character must be a letter.\n  \n Example: ``mydbsubnetgroup``",
    }),
  ),
});
export interface AWSDBSubnetGroupRequest {
  readonly DBSubnetGroupDescription: string;
  readonly DBSubnetGroupName?: string;
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly Tags?: ResourceInputItems;
}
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
/**
 * The AWSDBSubnetGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDBSubnetGroupRelationshipIssues = [];
export const AWSDBSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("rds"),
  resource: Schema.Literal("dbsubnetgroup"),
});
/**
 * The AWSDBSubnetGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSDBSubnetGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDBSubnetGroup = Effect.fn("AWSDBSubnetGroup")(
  function* (input: { logicalId: string; props: AWSDBSubnetGroupProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSDBSubnetGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSDBSubnetGroupResourceTypeSchema, {
      propsSchema: AWSDBSubnetGroupPropsSchema,
      requestSchema: AWSDBSubnetGroupRequestSchema,
      outputsSchema: AWSDBSubnetGroupOutputsSchema,
      props,
    });
    const resource: AWSDBSubnetGroupResource =
      createAWSDBSubnetGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
