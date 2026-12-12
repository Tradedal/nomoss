// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceShareConfiguration = Schema.Struct({
  ExclusiveAccountAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The resource share restricts access to an account",
    }),
  ),
  RetainSharingOnAccountLeaveOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the consumer account retains access to the resource share after leaving the organization.",
    }),
  ),
}).annotate({
  description: "The configuration for a resource share.",
  identifier: "ResourceShareConfiguration",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ResourceShareConfiguration: Schema.optionalKey(ResourceShareConfiguration),
  PermissionArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies the [Amazon Resource Names (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) of the AWS RAM permission to associate with the resource share. If you do not specify an ARN for the permission, AWS RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.",
    }),
  ),
  Principals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies the principals to associate with the resource share. The possible values are:\n\n- An AWS account ID\n\n- An Amazon Resource Name (ARN) of an organization in AWS Organizations\n\n- An ARN of an organizational unit (OU) in AWS Organizations\n\n- An ARN of an IAM role\n\n- An ARN of an IAM user",
    }),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies from which source accounts the service principal has access to the resources in this resource share.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "Specifies the name of the resource share.",
  }),
  AllowExternalPrincipals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether principals outside your organization in AWS Organizations can be associated with a resource share. A value of `true` lets you share with individual AWS accounts that are not in your organization. A value of `false` only has meaning if your account is a member of an AWS Organization. The default value is `true`.",
    }),
  ),
  ResourceArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies a list of one or more ARNs of the resources to associate with the resource share.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSResourceShareProps = typeof AWSResourceSharePropsSchema.Type;

export const AWSResourceShareResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ram",
    resource: "resourceshare",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        [
          "ResourceShareConfiguration",
          "RetainSharingOnAccountLeaveOrganization",
        ],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceSharePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceShareResourceSchema,
);

export type AWSResourceShareOutputs = typeof AWSResourceShareOutputsSchema.Type;

export const AWSResourceShareOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals([
      "PENDING",
      "ACTIVE",
      "FAILED",
      "DELETING",
      "DELETED",
    ]).annotate({ description: "The current status of the resource share." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the resource share was created.",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the resource share was last updated.",
      format: "date-time",
    }),
  ),
  FeatureSet: Schema.optionalKey(
    Schema.Literals([
      "CREATED_FROM_POLICY",
      "PROMOTING_TO_STANDARD",
      "STANDARD",
    ]).annotate({ description: "The feature set of the resource share." }),
  ),
  OwningAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS account that owns the resource share.",
    }),
  ),
});

export type AWSResourceShareRequest = typeof AWSResourceShareRequestSchema.Type;

export const AWSResourceShareRequestSchema = ResourceInputProperties;

export const AWSResourceShareResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ram"),
  resource: Schema.Literal("resourceshare"),
});

/**
 * The AWSResourceShareResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSResourceShareResource<
  Props = AWSResourceShareProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ram";
  readonly resource: "resourceshare";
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
        service: "ram",
        resource: "resourceshare",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSResourceShareOutputs>["Arn"] {
    const value: Required<AWSResourceShareOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSResourceShareOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The Status getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Status(): Required<AWSResourceShareOutputs>["Status"] {
    const value: Required<AWSResourceShareOutputs>["Status"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Status",
        Schema.requiredKey(AWSResourceShareOutputsSchema.fields.Status),
      );
    return value;
  }
  /**
   * The CreationTime getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CreationTime(): Required<AWSResourceShareOutputs>["CreationTime"] {
    const value: Required<AWSResourceShareOutputs>["CreationTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreationTime",
        Schema.requiredKey(AWSResourceShareOutputsSchema.fields.CreationTime),
      );
    return value;
  }
  /**
   * The LastUpdatedTime getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LastUpdatedTime(): Required<AWSResourceShareOutputs>["LastUpdatedTime"] {
    const value: Required<AWSResourceShareOutputs>["LastUpdatedTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastUpdatedTime",
        Schema.requiredKey(
          AWSResourceShareOutputsSchema.fields.LastUpdatedTime,
        ),
      );
    return value;
  }
  /**
   * The FeatureSet getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get FeatureSet(): Required<AWSResourceShareOutputs>["FeatureSet"] {
    const value: Required<AWSResourceShareOutputs>["FeatureSet"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FeatureSet",
        Schema.requiredKey(AWSResourceShareOutputsSchema.fields.FeatureSet),
      );
    return value;
  }
  /**
   * The OwningAccountId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get OwningAccountId(): Required<AWSResourceShareOutputs>["OwningAccountId"] {
    const value: Required<AWSResourceShareOutputs>["OwningAccountId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "OwningAccountId",
        Schema.requiredKey(
          AWSResourceShareOutputsSchema.fields.OwningAccountId,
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
  output<Name extends keyof typeof AWSResourceShareOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourceShareOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSResourceShareDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSResourceShareDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceShareResource<Props> {
  const resource: AWSResourceShareResource<Props> =
    new AWSResourceShareResource<Props>(key, props, binding);
  return resource;
}

export const AWSResourceShare = Effect.fn("AWSResourceShare")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSResourceShareProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourceSharePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourceShareResourceTypeSchema, {
      propsSchema: AWSResourceSharePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSResourceShareRequestSchema,
      outputsSchema: AWSResourceShareOutputsSchema,
      props,
    });
    const resource: AWSResourceShareResource =
      createAWSResourceShareDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
