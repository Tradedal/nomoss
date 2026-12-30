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
  new globalThis.RegExp("^arn:aws[0-9a-zA-Z_\\-:\\/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d+(?:\\.\\d+){0,2}$", "u"),
);

const AnyType = Schema.Union([
  Schema.String,
  Schema.Record(Schema.String, ResourceInputJsonSchema),
  Schema.Finite,
  Schema.Array(
    Schema.Union([
      Schema.Boolean,
      Schema.Finite,
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]),
  ),
  Schema.Boolean,
]).annotate({ identifier: "AnyType" });

const Parameter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Value: Schema.optionalKey(AnyType),
}).annotate({ identifier: "Parameter" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const AnyType_1 = Schema.Union([
  Schema.String,
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Schema.Finite,
  Schema.Array(
    Schema.Union([
      Schema.Boolean,
      Schema.Finite,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]),
  ),
  Schema.Boolean,
]).annotate({ identifier: "AnyType_1" });

const Parameter_1 = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Value: Schema.optionalKey(AnyType_1),
}).annotate({ identifier: "Parameter_1" });

export type AWSEnabledBaselineProps = typeof AWSEnabledBaselinePropsSchema.Type;

export const AWSEnabledBaselineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "controltower",
    resource: "enabledbaseline",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TargetIdentifier"], ["BaselineIdentifier"]],
    },
    primaryIdentifier: ["/properties/EnabledBaselineIdentifier"],
  });

export const AWSEnabledBaselinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    BaselineIdentifier: Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    BaselineVersion: Schema.String.check(resourcePattern_2),
    TargetIdentifier: Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    Parameters: Schema.optionalKey(Schema.Array(Parameter)),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEnabledBaselineResourceSchema,
);

export type AWSEnabledBaselineOutputs =
  typeof AWSEnabledBaselineOutputsSchema.Type;

export const AWSEnabledBaselineOutputsSchema = Schema.Struct({
  EnabledBaselineIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
});

export type AWSEnabledBaselineRequest =
  typeof AWSEnabledBaselineRequestSchema.Type;

export const AWSEnabledBaselineRequestSchema = Schema.Struct({
  BaselineIdentifier: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  BaselineVersion: Schema.String.check(resourcePattern_2),
  TargetIdentifier: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Parameters: Schema.optionalKey(Schema.Array(Parameter_1)),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEnabledBaselineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnabledBaselineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("controltower"),
  resource: Schema.tag("enabledbaseline"),
});

/**
 * The AWSEnabledBaselineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnabledBaselineResource<
  Props = AWSEnabledBaselineProps,
> extends ResourceDeclaration<
  typeof AWSEnabledBaselineResourceTypeSchema.Type,
  Props
> {
  /**
   * The EnabledBaselineIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnabledBaselineIdentifier() {
    return this.readOutput(
      "EnabledBaselineIdentifier",
      Schema.requiredKey(
        AWSEnabledBaselineOutputsSchema.fields.EnabledBaselineIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnabledBaselineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnabledBaselineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnabledBaselineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnabledBaselineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnabledBaselineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnabledBaselineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnabledBaselineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnabledBaselineResource(fields);
}

/**
 * The AWSEnabledBaseline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnabledBaseline = Effect.fn("AWSEnabledBaseline")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnabledBaselineProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnabledBaselinePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnabledBaselineResourceTypeSchema,
      {
        propsSchema: AWSEnabledBaselinePropsSchema,
        requestSchema: AWSEnabledBaselineRequestSchema,
        outputsSchema: AWSEnabledBaselineOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnabledBaselineResource =
      createAWSEnabledBaselineDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
