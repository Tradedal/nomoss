// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z][a-z0-9\\\\-]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with 'aws:'. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  UserId: Schema.String.annotate({ description: "The ID of the user." }).check(
    resourcePattern_3,
  ),
  UserName: Schema.String.annotate({
    description: "The username of the user.",
  }),
  Engine: Schema.Literals(["redis", "valkey"]).annotate({
    description: "The target cache engine for the user.",
  }),
  AccessString: Schema.optionalKey(
    Schema.String.annotate({
      description: "Access permissions string used for this user account.",
    }),
  ),
  NoPasswordRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates a password is not required for this user account.",
    }),
  ),
  Passwords: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Passwords used for this user account. You can create up to two passwords for each user.",
      })
      .check(Schema.isUnique()),
  ),
  AuthenticationMode: Schema.optionalKey(
    Schema.Struct({
      Type: Schema.Literals([
        "password",
        "no-password-required",
        "iam",
      ]).annotate({ description: "Authentication Type" }),
      Passwords: Schema.optionalKey(
        Schema.Array(Schema.String)
          .annotate({
            description:
              "Passwords used for this user account. You can create up to two passwords for each user.",
          })
          .check(Schema.isUnique()),
      ),
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this user.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSUserProps = typeof AWSUserPropsSchema.Type;

export const AWSUserResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elasticache",
  resource: "user",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserId"], ["UserName"]],
  },
  primaryIdentifier: ["/properties/UserId"],
});

export const AWSUserPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserResourceSchema,
);

export type AWSUserOutputs = typeof AWSUserOutputsSchema.Type;

export const AWSUserOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the user status. Can be "active", "modifying" or "deleting".',
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the user account.",
    }),
  ),
  UserId: Schema.String.annotate({ description: "The ID of the user." }).check(
    resourcePattern_3,
  ),
});

export type AWSUserRequest = typeof AWSUserRequestSchema.Type;

export const AWSUserRequestSchema = ResourceInputProperties;

/**
 * The AWSUserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("user"),
});

/**
 * The AWSUserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserResource<Props = AWSUserProps> extends ResourceDeclaration<
  typeof AWSUserResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSUserOutputsSchema.fields.Status),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSUserOutputsSchema.fields.Arn),
    );
  }
  /**
   * The UserId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserId() {
    return this.readOutput("UserId", AWSUserOutputsSchema.fields.UserId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSUserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSUserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserResource(fields);
}

/**
 * The AWSUser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUser = Effect.fn("AWSUser")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSUserResourceTypeSchema, {
    propsSchema: AWSUserPropsSchema,
    requestSchema: AWSUserRequestSchema,
    outputsSchema: AWSUserOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSUserResource = createAWSUserDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
