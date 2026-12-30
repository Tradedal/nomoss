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
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^limit-[0-9a-f]{32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AmountRequirementName: Schema.String.check(Schema.isMaxCodePoints(1024)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  FarmId: Schema.String.check(resourcePattern_1),
  MaxCount: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(-1),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
});

export type AWSLimitProps = typeof AWSLimitPropsSchema.Type;

export const AWSLimitResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "deadline",
  resource: "limit",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AmountRequirementName"], ["FarmId"]],
  },
  primaryIdentifier: ["/properties/FarmId", "/properties/LimitId"],
});

export const AWSLimitPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLimitResourceSchema,
);

export type AWSLimitOutputs = typeof AWSLimitOutputsSchema.Type;

export const AWSLimitOutputsSchema = Schema.Struct({
  CurrentCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  LimitId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  FarmId: Schema.String.check(resourcePattern_1),
});

export type AWSLimitRequest = typeof AWSLimitRequestSchema.Type;

export const AWSLimitRequestSchema = ResourceInputProperties;

/**
 * The AWSLimitResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLimitResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("limit"),
});

/**
 * The AWSLimitResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLimitResource<
  Props = AWSLimitProps,
> extends ResourceDeclaration<typeof AWSLimitResourceTypeSchema.Type, Props> {
  /**
   * The CurrentCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrentCount() {
    return this.readOutput(
      "CurrentCount",
      Schema.requiredKey(AWSLimitOutputsSchema.fields.CurrentCount),
    );
  }
  /**
   * The LimitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LimitId() {
    return this.readOutput(
      "LimitId",
      Schema.requiredKey(AWSLimitOutputsSchema.fields.LimitId),
    );
  }
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput("FarmId", AWSLimitOutputsSchema.fields.FarmId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLimitOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLimitOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLimitDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLimitDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLimitResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLimitResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLimitResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLimitResource(fields);
}

/**
 * The AWSLimit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLimit = Effect.fn("AWSLimit")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLimitProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLimitPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLimitResourceTypeSchema, {
    propsSchema: AWSLimitPropsSchema,
    requestSchema: AWSLimitRequestSchema,
    outputsSchema: AWSLimitOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLimitResource = createAWSLimitDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
