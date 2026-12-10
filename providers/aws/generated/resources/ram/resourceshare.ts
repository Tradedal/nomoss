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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface ResourceShareConfiguration {
  readonly ExclusiveAccountAccess?: boolean;
  readonly RetainSharingOnAccountLeaveOrganization?: boolean;
}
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
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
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
interface ResourceInputProperties {
  readonly ResourceShareConfiguration?: ResourceShareConfiguration;
  readonly PermissionArns?: globalThis.ReadonlyArray<string>;
  readonly Principals?: globalThis.ReadonlyArray<string>;
  readonly Sources?: globalThis.ReadonlyArray<string>;
  readonly Name: string;
  readonly AllowExternalPrincipals?: boolean;
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
}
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
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});
export type AWSResourceShareProps = ResourceInputProperties;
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
export interface AWSResourceShareOutputs {
  readonly Arn?: string;
  readonly Status?: "PENDING" | "ACTIVE" | "FAILED" | "DELETING" | "DELETED";
  readonly CreationTime?: string;
  readonly LastUpdatedTime?: string;
  readonly FeatureSet?:
    | "CREATED_FROM_POLICY"
    | "PROMOTING_TO_STANDARD"
    | "STANDARD";
  readonly OwningAccountId?: string;
}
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
export type AWSResourceShareRequest = ResourceInputProperties;
export const AWSResourceShareRequestSchema = ResourceInputProperties;
/**
 * The AWSResourceShareRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourceShareRelationshipIssues = [];
export const AWSResourceShareResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ram"),
  resource: Schema.Literal("resourceshare"),
});
/**
 * The AWSResourceShareResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSResourceShare resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResourceShare = Effect.fn("AWSResourceShare")(
  function* (input: { logicalId: string; props: AWSResourceShareProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourceSharePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourceShareResourceTypeSchema, {
      propsSchema: AWSResourceSharePropsSchema,
      requestSchema: AWSResourceShareRequestSchema,
      outputsSchema: AWSResourceShareOutputsSchema,
      props,
    });
    const resource: AWSResourceShareResource =
      createAWSResourceShareDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
