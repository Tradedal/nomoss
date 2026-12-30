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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-group\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const UserHierarchyGroupArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) for the User hierarchy group.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-group\\/[-a-zA-Z0-9]*$",
    identifier: "UserHierarchyGroupArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSUserHierarchyGroupProps =
  typeof AWSUserHierarchyGroupPropsSchema.Type;

export const AWSUserHierarchyGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "userhierarchygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ParentGroupArn"]],
    },
    primaryIdentifier: ["/properties/UserHierarchyGroupArn"],
  });

export const AWSUserHierarchyGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_3),
    ]),
    ParentGroupArn: Schema.optionalKey(UserHierarchyGroupArn),
    Name: Schema.String.annotate({
      description: "The name of the user hierarchy group.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSUserHierarchyGroupResourceSchema,
);

export type AWSUserHierarchyGroupOutputs =
  typeof AWSUserHierarchyGroupOutputsSchema.Type;

export const AWSUserHierarchyGroupOutputsSchema = Schema.Struct({
  UserHierarchyGroupArn: Schema.optionalKey(UserHierarchyGroupArn),
});

export type AWSUserHierarchyGroupRequest =
  typeof AWSUserHierarchyGroupRequestSchema.Type;

export const AWSUserHierarchyGroupRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_3),
  ParentGroupArn: Schema.optionalKey(UserHierarchyGroupArn),
  Name: Schema.String.annotate({
    description: "The name of the user hierarchy group.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSUserHierarchyGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserHierarchyGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("userhierarchygroup"),
});

/**
 * The AWSUserHierarchyGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserHierarchyGroupResource<
  Props = AWSUserHierarchyGroupProps,
> extends ResourceDeclaration<
  typeof AWSUserHierarchyGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserHierarchyGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserHierarchyGroupArn() {
    return this.readOutput(
      "UserHierarchyGroupArn",
      Schema.requiredKey(
        AWSUserHierarchyGroupOutputsSchema.fields.UserHierarchyGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserHierarchyGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSUserHierarchyGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserHierarchyGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserHierarchyGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserHierarchyGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserHierarchyGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserHierarchyGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserHierarchyGroupResource(fields);
}

/**
 * The AWSUserHierarchyGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserHierarchyGroup = Effect.fn("AWSUserHierarchyGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserHierarchyGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserHierarchyGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserHierarchyGroupResourceTypeSchema,
      {
        propsSchema: AWSUserHierarchyGroupPropsSchema,
        requestSchema: AWSUserHierarchyGroupRequestSchema,
        outputsSchema: AWSUserHierarchyGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserHierarchyGroupResource =
      createAWSUserHierarchyGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
