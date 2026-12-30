// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^rp-[0-9a-zA-Z_]{4,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key identifier, or name, of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "A custom key-value pair associated with a resource within your organization.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of tags that you want to attach to the resource policy",
  })
  .check(Schema.isUnique());

export type AWSResourcePolicyProps = typeof AWSResourcePolicyPropsSchema.Type;

export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "organizations",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Content: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(40000),
        resourcePattern_1,
      ),
    ]).annotate({
      description:
        "The policy document. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.",
    }),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSResourcePolicyResourceSchema,
);

export type AWSResourcePolicyOutputs =
  typeof AWSResourcePolicyOutputsSchema.Type;

export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier (ID) associated with this resource policy.",
    }).check(Schema.isMaxCodePoints(131), resourcePattern_2),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the resource policy.",
    }).check(resourcePattern_3),
  ),
});

export type AWSResourcePolicyRequest =
  typeof AWSResourcePolicyRequestSchema.Type;

export const AWSResourcePolicyRequestSchema = Schema.Struct({
  Content: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40000),
      resourcePattern_1,
    ),
  ]).annotate({
    description:
      "The policy document. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSResourcePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("organizations"),
  resource: Schema.tag("resourcepolicy"),
});

/**
 * The AWSResourcePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourcePolicyResource<
  Props = AWSResourcePolicyProps,
> extends ResourceDeclaration<
  typeof AWSResourcePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourcePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourcePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourcePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourcePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourcePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourcePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourcePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourcePolicyResource(fields);
}

/**
 * The AWSResourcePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourcePolicy = Effect.fn("AWSResourcePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourcePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourcePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourcePolicyResourceTypeSchema,
      {
        propsSchema: AWSResourcePolicyPropsSchema,
        requestSchema: AWSResourcePolicyRequestSchema,
        outputsSchema: AWSResourcePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourcePolicyResource =
      createAWSResourcePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
