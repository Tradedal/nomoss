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
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:bedrock:[a-z0-9-]+:[0-9]{12}:(guardrail|guardrail-profile)\\/[a-z0-9]+$",
    "u",
  ),
);

export type AWSResourcePolicyProps = typeof AWSResourcePolicyPropsSchema.Type;

export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/ResourceArn"],
  });

export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.String.annotate({
      description:
        "The ARN of the Bedrock Guardrail or Guardrail Profile resource",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "The IAM policy document defining access permissions for the guardrail and guardrail profile resources",
    }),
  }),
  AWSResourcePolicyResourceSchema,
);

export type AWSResourcePolicyOutputs =
  typeof AWSResourcePolicyOutputsSchema.Type;

export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description:
      "The ARN of the Bedrock Guardrail or Guardrail Profile resource",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
});

export type AWSResourcePolicyRequest =
  typeof AWSResourcePolicyRequestSchema.Type;

export const AWSResourcePolicyRequestSchema = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description:
      "The ARN of the Bedrock Guardrail or Guardrail Profile resource",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The IAM policy document defining access permissions for the guardrail and guardrail profile resources",
  }),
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
  service: Schema.tag("bedrock"),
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
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      AWSResourcePolicyOutputsSchema.fields.ResourceArn,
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
