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

/**
 * The AWSResourceShareResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceShareResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ram"),
  resource: Schema.tag("resourceshare"),
});

/**
 * The AWSResourceShareResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceShareResource<
  Props = AWSResourceShareProps,
> extends ResourceDeclaration<
  typeof AWSResourceShareResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The FeatureSet getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FeatureSet() {
    return this.readOutput(
      "FeatureSet",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.FeatureSet),
    );
  }
  /**
   * The OwningAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwningAccountId() {
    return this.readOutput(
      "OwningAccountId",
      Schema.requiredKey(AWSResourceShareOutputsSchema.fields.OwningAccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceShareOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceShareOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceShareDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceShareDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceShareResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceShareResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceShareResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceShareResource(fields);
}

/**
 * The AWSResourceShare function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceShare = Effect.fn("AWSResourceShare")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceShareProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceSharePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceShareResourceTypeSchema,
      {
        propsSchema: AWSResourceSharePropsSchema,
        requestSchema: AWSResourceShareRequestSchema,
        outputsSchema: AWSResourceShareOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceShareResource =
      createAWSResourceShareDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
