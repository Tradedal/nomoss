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
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const ResourceArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1011).annotate({
    expected: "a string with at most 1011 code points",
    identifier: "ResourceArn",
  }),
);

const Policy = Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
  description:
    "A resource policy to add to the resource. The policy is a JSON structure following the IAM syntax that contains one or more statements that define the policy.",
  identifier: "Policy",
});

const PhysicalId = Schema.String.annotate({
  description: "The Physical ID of the resource policy.",
  identifier: "PhysicalId",
});

const RevisionId = Schema.String.annotate({
  description:
    "The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(5),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]+$",
    identifier: "RevisionId",
  }),
);

const Policy_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "A resource policy to add to the resource. The policy is a JSON structure following the IAM syntax that contains one or more statements that define the policy.",
  identifier: "Policy_1",
});

export type AWSResourcePolicyProps = typeof AWSResourcePolicyPropsSchema.Type;

export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lex",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({ ResourceArn: ResourceArn, Policy: Policy }),
  AWSResourcePolicyResourceSchema,
);

export type AWSResourcePolicyOutputs =
  typeof AWSResourcePolicyOutputsSchema.Type;

export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(PhysicalId),
  RevisionId: Schema.optionalKey(RevisionId),
});

export type AWSResourcePolicyRequest =
  typeof AWSResourcePolicyRequestSchema.Type;

export const AWSResourcePolicyRequestSchema = Schema.Struct({
  ResourceArn: ResourceArn,
  Policy: Policy_1,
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
  service: Schema.tag("lex"),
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
   * The RevisionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RevisionId() {
    return this.readOutput(
      "RevisionId",
      Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.RevisionId),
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
