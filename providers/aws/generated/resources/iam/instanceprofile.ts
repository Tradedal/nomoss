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

export type AWSInstanceProfileProps = typeof AWSInstanceProfilePropsSchema.Type;

export const AWSInstanceProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "instanceprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceProfileName"], ["Path"]],
    },
    primaryIdentifier: ["/properties/InstanceProfileName"],
  });

export const AWSInstanceProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The path to the instance profile. For more information about paths, see [IAM Identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html) in the *IAM User Guide*.\n This parameter is optional. If it is not included, it defaults to a slash (/).\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (``\\u0021``) through the DEL character (``\\u007F``), including most punctuation characters, digits, and upper and lowercased letters.",
      }),
    ),
    Roles: Schema.Array(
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
          "The name of the role to associate with the instance profile. Only one role can be assigned to an EC2 instance at a time, and all applications on the instance share the same role and permissions.",
      })
      .check(Schema.isUnique()),
    InstanceProfileName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the instance profile to create.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
      }),
    ),
  }),
  AWSInstanceProfileResourceSchema,
);

export type AWSInstanceProfileOutputs =
  typeof AWSInstanceProfileOutputsSchema.Type;

export const AWSInstanceProfileOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  InstanceProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the instance profile to create.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
    }),
  ),
});

export type AWSInstanceProfileRequest =
  typeof AWSInstanceProfileRequestSchema.Type;

export const AWSInstanceProfileRequestSchema = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path to the instance profile. For more information about paths, see [IAM Identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html) in the *IAM User Guide*.\n This parameter is optional. If it is not included, it defaults to a slash (/).\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (``\\u0021``) through the DEL character (``\\u007F``), including most punctuation characters, digits, and upper and lowercased letters.",
    }),
  ),
  Roles: Schema.Array(Schema.String)
    .annotate({
      description:
        "The name of the role to associate with the instance profile. Only one role can be assigned to an EC2 instance at a time, and all applications on the instance share the same role and permissions.",
    })
    .check(Schema.isUnique()),
  InstanceProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the instance profile to create.\n This parameter allows (through its [regex pattern](https://docs.aws.amazon.com/http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-",
    }),
  ),
});

export const AWSInstanceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("instanceprofile"),
});

/**
 * The AWSInstanceProfileResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSInstanceProfileResource<
  Props = AWSInstanceProfileProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "instanceprofile";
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
        resource: "instanceprofile",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSInstanceProfileOutputs>["Arn"] {
    const value: Required<AWSInstanceProfileOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSInstanceProfileOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The InstanceProfileName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get InstanceProfileName(): Required<AWSInstanceProfileOutputs>["InstanceProfileName"] {
    const value: Required<AWSInstanceProfileOutputs>["InstanceProfileName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "InstanceProfileName",
        Schema.requiredKey(
          AWSInstanceProfileOutputsSchema.fields.InstanceProfileName,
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
  output<Name extends keyof typeof AWSInstanceProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSInstanceProfileOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSInstanceProfileDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSInstanceProfileDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceProfileResource<Props> {
  const resource: AWSInstanceProfileResource<Props> =
    new AWSInstanceProfileResource<Props>(key, props, binding);
  return resource;
}

export const AWSInstanceProfile = Effect.fn("AWSInstanceProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSInstanceProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSInstanceProfilePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSInstanceProfileResourceTypeSchema, {
      propsSchema: AWSInstanceProfilePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSInstanceProfileRequestSchema,
      outputsSchema: AWSInstanceProfileOutputsSchema,
      props,
    });
    const resource: AWSInstanceProfileResource =
      createAWSInstanceProfileDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
