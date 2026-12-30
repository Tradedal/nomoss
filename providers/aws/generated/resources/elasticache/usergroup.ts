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
  ResourceReferenceSchema,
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

const ResourceInputAlternatives = Schema.Literals(["redis", "valkey"]).annotate(
  { description: "The target cache engine for the user group." },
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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this user.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSUserGroupProps = typeof AWSUserGroupPropsSchema.Type;

export const AWSUserGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elasticache",
  resource: "usergroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserGroupId"]],
  },
  primaryIdentifier: ["/properties/UserGroupId"],
});

export const AWSUserGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserGroupId: Schema.String.annotate({
      description: "The ID of the user group.",
    }).check(resourcePattern_3),
    Engine: ResourceInputAlternatives,
    UserIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("elasticache"),
              resource: Schema.Literal("user"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["UserId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    )
      .annotate({ description: "List of users associated to this user group." })
      .check(Schema.isUnique()),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSUserGroupResourceSchema,
);

export type AWSUserGroupOutputs = typeof AWSUserGroupOutputsSchema.Type;

export const AWSUserGroupOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates user group status. Can be "creating", "active", "modifying", "deleting".',
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the user account.",
    }),
  ),
  UserGroupId: Schema.String.annotate({
    description: "The ID of the user group.",
  }).check(resourcePattern_3),
});

export type AWSUserGroupRequest = typeof AWSUserGroupRequestSchema.Type;

export const AWSUserGroupRequestSchema = Schema.Struct({
  UserGroupId: Schema.String.annotate({
    description: "The ID of the user group.",
  }).check(resourcePattern_3),
  Engine: ResourceInputAlternatives,
  UserIds: Schema.Array(Schema.String)
    .annotate({ description: "List of users associated to this user group." })
    .check(Schema.isUnique()),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSUserGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("usergroup"),
});

/**
 * The AWSUserGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserGroupResource<
  Props = AWSUserGroupProps,
> extends ResourceDeclaration<
  typeof AWSUserGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSUserGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSUserGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The UserGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserGroupId() {
    return this.readOutput(
      "UserGroupId",
      AWSUserGroupOutputsSchema.fields.UserGroupId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserGroupResource(fields);
}

/**
 * The AWSUserGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserGroup = Effect.fn("AWSUserGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserGroupResourceTypeSchema,
    {
      propsSchema: AWSUserGroupPropsSchema,
      requestSchema: AWSUserGroupRequestSchema,
      outputsSchema: AWSUserGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserGroupResource = createAWSUserGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
