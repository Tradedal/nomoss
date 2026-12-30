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

/**
 * The AWSInstanceProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("instanceprofile"),
});

/**
 * The AWSInstanceProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceProfileResource<
  Props = AWSInstanceProfileProps,
> extends ResourceDeclaration<
  typeof AWSInstanceProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInstanceProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The InstanceProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceProfileName() {
    return this.readOutput(
      "InstanceProfileName",
      Schema.requiredKey(
        AWSInstanceProfileOutputsSchema.fields.InstanceProfileName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceProfileResource(fields);
}

/**
 * The AWSInstanceProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceProfile = Effect.fn("AWSInstanceProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInstanceProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceProfileResourceTypeSchema,
      {
        propsSchema: AWSInstanceProfilePropsSchema,
        requestSchema: AWSInstanceProfileRequestSchema,
        outputsSchema: AWSInstanceProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceProfileResource =
      createAWSInstanceProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
