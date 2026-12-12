// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSManagedPolicyProps = typeof AWSManagedPolicyPropsSchema.Type;

export const AWSManagedPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "managedpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ManagedPolicyName"], ["Description"], ["Path"]],
    },
    primaryIdentifier: ["/properties/PolicyArn"],
  });

export const AWSManagedPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A friendly description of the policy.\n Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."\n The policy description is immutable. After a value is assigned, it cannot be changed.',
      }),
    ),
    Groups: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("iam"),
                resource: Schema.Literal("group"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["GroupName"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The name (friendly name, not ARN) of the group to attach the policy to.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
        })
        .check(Schema.isUnique()),
    ),
    ManagedPolicyName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The friendly name of the policy.\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.\n  If you specify a name, you must specify the ``CAPABILITY_NAMED_IAM`` value to acknowledge your template\'s capabilities. For more information, see [Acknowledging Resources in Templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#using-iam-capabilities).\n  Naming an IAM resource can cause an unrecoverable error if you reuse the same template in multiple Regions. To prevent this, we recommend using ``Fn::Join`` and ``AWS::Region`` to create a Region-specific name, as in the following example: ``{"Fn::Join": ["", [{"Ref": "AWS::Region"}, {"Ref": "MyResourceName"}]]}``.',
      }),
    ),
    Path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The path for the policy.\n For more information about paths, see [IAM identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html) in the *IAM User Guide*.\n This parameter is optional. If it is not included, it defaults to a slash (/).\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (``\\u0021``) through the DEL character (``\\u007F``), including most punctuation characters, digits, and upper and lowercased letters.\n  You cannot use an asterisk (*) in the path name.",
      }),
    ),
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "The JSON policy document that you want to use as the content for the new policy.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see [IAM and character quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).\n To learn more about JSON policy grammar, see [Grammar of the IAM JSON policy language](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html) in the *IAM User Guide*. \n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
    }),
    Roles: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("iam"),
                resource: Schema.Literal("role"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RoleName"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The name (friendly name, not ARN) of the role to attach the policy to.\n This parameter allows (per its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-\n  If an external policy (such as ``AWS::IAM::Policy`` or ``AWS::IAM::ManagedPolicy``) has a ``Ref`` to a role and if a resource (such as ``AWS::ECS::Service``) also has a ``Ref`` to the same role, add a ``DependsOn`` attribute to the resource to make the resource depend on the external policy. This dependency ensures that the role's policy is available throughout the resource's lifecycle. For example, when you delete a stack with an ``AWS::ECS::Service`` resource, the ``DependsOn`` attribute ensures that CFN deletes the ``AWS::ECS::Service`` resource before deleting its role's policy.",
        })
        .check(Schema.isUnique()),
    ),
    Users: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("iam"),
                resource: Schema.Literal("user"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["UserName"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "The name (friendly name, not ARN) of the IAM user to attach the policy to.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
        })
        .check(Schema.isUnique()),
    ),
  }),
  AWSManagedPolicyResourceSchema,
);

export type AWSManagedPolicyOutputs = typeof AWSManagedPolicyOutputsSchema.Type;

export const AWSManagedPolicyOutputsSchema = Schema.Struct({
  PolicyArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AttachmentCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  CreateDate: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DefaultVersionId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  IsAttachable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  PermissionsBoundaryUsageCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  PolicyId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  UpdateDate: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSManagedPolicyRequest = typeof AWSManagedPolicyRequestSchema.Type;

export const AWSManagedPolicyRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A friendly description of the policy.\n Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."\n The policy description is immutable. After a value is assigned, it cannot be changed.',
    }),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The name (friendly name, not ARN) of the group to attach the policy to.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
      })
      .check(Schema.isUnique()),
  ),
  ManagedPolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name of the policy.\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.\n  If you specify a name, you must specify the ``CAPABILITY_NAMED_IAM`` value to acknowledge your template\'s capabilities. For more information, see [Acknowledging Resources in Templates](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#using-iam-capabilities).\n  Naming an IAM resource can cause an unrecoverable error if you reuse the same template in multiple Regions. To prevent this, we recommend using ``Fn::Join`` and ``AWS::Region`` to create a Region-specific name, as in the following example: ``{"Fn::Join": ["", [{"Ref": "AWS::Region"}, {"Ref": "MyResourceName"}]]}``.',
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path for the policy.\n For more information about paths, see [IAM identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html) in the *IAM User Guide*.\n This parameter is optional. If it is not included, it defaults to a slash (/).\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (``\\u0021``) through the DEL character (``\\u007F``), including most punctuation characters, digits, and upper and lowercased letters.\n  You cannot use an asterisk (*) in the path name.",
    }),
  ),
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "The JSON policy document that you want to use as the content for the new policy.\n You must provide policies in JSON format in IAM. However, for CFN templates formatted in YAML, you can provide the policy in JSON or YAML format. CFN always converts a YAML policy to JSON format before submitting it to IAM.\n The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see [IAM and character quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).\n To learn more about JSON policy grammar, see [Grammar of the IAM JSON policy language](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html) in the *IAM User Guide*. \n The [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the following:\n  +  Any printable ASCII character ranging from the space character (``\\u0020``) through the end of the ASCII character range\n  +  The printable characters in the Basic Latin and Latin-1 Supplement character set (through ``\\u00FF``)\n  +  The special characters tab (``\\u0009``), line feed (``\\u000A``), and carriage return (``\\u000D``)",
  }),
  Roles: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The name (friendly name, not ARN) of the role to attach the policy to.\n This parameter allows (per its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-\n  If an external policy (such as ``AWS::IAM::Policy`` or ``AWS::IAM::ManagedPolicy``) has a ``Ref`` to a role and if a resource (such as ``AWS::ECS::Service``) also has a ``Ref`` to the same role, add a ``DependsOn`` attribute to the resource to make the resource depend on the external policy. This dependency ensures that the role's policy is available throughout the resource's lifecycle. For example, when you delete a stack with an ``AWS::ECS::Service`` resource, the ``DependsOn`` attribute ensures that CFN deletes the ``AWS::ECS::Service`` resource before deleting its role's policy.",
      })
      .check(Schema.isUnique()),
  ),
  Users: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The name (friendly name, not ARN) of the IAM user to attach the policy to.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
      })
      .check(Schema.isUnique()),
  ),
});

export const AWSManagedPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("managedpolicy"),
});

/**
 * The AWSManagedPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSManagedPolicyResource<
  Props = AWSManagedPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "managedpolicy";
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
        service: "iam",
        resource: "managedpolicy",
      },
    });
  }
  /**
   * The PolicyArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyArn(): Required<AWSManagedPolicyOutputs>["PolicyArn"] {
    const value: Required<AWSManagedPolicyOutputs>["PolicyArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyArn",
        Schema.requiredKey(AWSManagedPolicyOutputsSchema.fields.PolicyArn),
      );
    return value;
  }
  /**
   * The AttachmentCount getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AttachmentCount(): Required<AWSManagedPolicyOutputs>["AttachmentCount"] {
    const value: Required<AWSManagedPolicyOutputs>["AttachmentCount"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AttachmentCount",
        Schema.requiredKey(
          AWSManagedPolicyOutputsSchema.fields.AttachmentCount,
        ),
      );
    return value;
  }
  /**
   * The CreateDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CreateDate(): Required<AWSManagedPolicyOutputs>["CreateDate"] {
    const value: Required<AWSManagedPolicyOutputs>["CreateDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreateDate",
        Schema.requiredKey(AWSManagedPolicyOutputsSchema.fields.CreateDate),
      );
    return value;
  }
  /**
   * The DefaultVersionId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DefaultVersionId(): Required<AWSManagedPolicyOutputs>["DefaultVersionId"] {
    const value: Required<AWSManagedPolicyOutputs>["DefaultVersionId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DefaultVersionId",
        Schema.requiredKey(
          AWSManagedPolicyOutputsSchema.fields.DefaultVersionId,
        ),
      );
    return value;
  }
  /**
   * The IsAttachable getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get IsAttachable(): Required<AWSManagedPolicyOutputs>["IsAttachable"] {
    const value: Required<AWSManagedPolicyOutputs>["IsAttachable"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "IsAttachable",
        Schema.requiredKey(AWSManagedPolicyOutputsSchema.fields.IsAttachable),
      );
    return value;
  }
  /**
   * The PermissionsBoundaryUsageCount getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PermissionsBoundaryUsageCount(): Required<AWSManagedPolicyOutputs>["PermissionsBoundaryUsageCount"] {
    const value: Required<AWSManagedPolicyOutputs>["PermissionsBoundaryUsageCount"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PermissionsBoundaryUsageCount",
        Schema.requiredKey(
          AWSManagedPolicyOutputsSchema.fields.PermissionsBoundaryUsageCount,
        ),
      );
    return value;
  }
  /**
   * The PolicyId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PolicyId(): Required<AWSManagedPolicyOutputs>["PolicyId"] {
    const value: Required<AWSManagedPolicyOutputs>["PolicyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyId",
        Schema.requiredKey(AWSManagedPolicyOutputsSchema.fields.PolicyId),
      );
    return value;
  }
  /**
   * The UpdateDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UpdateDate(): Required<AWSManagedPolicyOutputs>["UpdateDate"] {
    const value: Required<AWSManagedPolicyOutputs>["UpdateDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UpdateDate",
        Schema.requiredKey(AWSManagedPolicyOutputsSchema.fields.UpdateDate),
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
  output<Name extends keyof typeof AWSManagedPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSManagedPolicyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSManagedPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSManagedPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSManagedPolicyResource<Props> {
  const resource: AWSManagedPolicyResource<Props> =
    new AWSManagedPolicyResource<Props>(key, props, binding);
  return resource;
}

export const AWSManagedPolicy = Effect.fn("AWSManagedPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSManagedPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSManagedPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSManagedPolicyResourceTypeSchema, {
      propsSchema: AWSManagedPolicyPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSManagedPolicyRequestSchema,
      outputsSchema: AWSManagedPolicyOutputsSchema,
      props,
    });
    const resource: AWSManagedPolicyResource =
      createAWSManagedPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
