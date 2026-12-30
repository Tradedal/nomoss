// Generated from the native AWS SDK schemas. Do not edit.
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
    "^arn:[^:]+:lambda:[^:]+:\\d{12}:web-function\\/[^/]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-f-]{36}$", "u"),
);

export type AWSWebFunctionResourcePolicyProps =
  typeof AWSWebFunctionResourcePolicyPropsSchema.Type;

export const AWSWebFunctionResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "webfunctionresourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/ResourceArn"],
  });

export const AWSWebFunctionResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("webfunction"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ]),
    Policy: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20480),
    ),
  }),
  AWSWebFunctionResourcePolicyResourceSchema,
);

export type AWSWebFunctionResourcePolicyOutputs =
  typeof AWSWebFunctionResourcePolicyOutputsSchema.Type;

export const AWSWebFunctionResourcePolicyOutputsSchema = Schema.Struct({
  RevisionId: Schema.String.check(resourcePattern_2),
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSWebFunctionResourcePolicyRequest =
  typeof AWSWebFunctionResourcePolicyRequestSchema.Type;

export const AWSWebFunctionResourcePolicyRequestSchema = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Policy: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20480),
  ),
});

/**
 * The AWSWebFunctionResourcePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebFunctionResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("webfunctionresourcepolicy"),
});

/**
 * The AWSWebFunctionResourcePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebFunctionResourcePolicyResource<
  Props = AWSWebFunctionResourcePolicyProps,
> extends ResourceDeclaration<
  typeof AWSWebFunctionResourcePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The RevisionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RevisionId() {
    return this.readOutput(
      "RevisionId",
      AWSWebFunctionResourcePolicyOutputsSchema.fields.RevisionId,
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      AWSWebFunctionResourcePolicyOutputsSchema.fields.ResourceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSWebFunctionResourcePolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSWebFunctionResourcePolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWebFunctionResourcePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebFunctionResourcePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSWebFunctionResourcePolicyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebFunctionResourcePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebFunctionResourcePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebFunctionResourcePolicyResource(fields);
}

/**
 * The AWSWebFunctionResourcePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebFunctionResourcePolicy = Effect.fn(
  "AWSWebFunctionResourcePolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebFunctionResourcePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSWebFunctionResourcePolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebFunctionResourcePolicyResourceTypeSchema,
    {
      propsSchema: AWSWebFunctionResourcePolicyPropsSchema,
      requestSchema: AWSWebFunctionResourcePolicyRequestSchema,
      outputsSchema: AWSWebFunctionResourcePolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebFunctionResourcePolicyResource =
    createAWSWebFunctionResourcePolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
