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
  new globalThis.RegExp("^[0-9a-z_-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the outcome.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this outcome." })
      .check(Schema.isMaxLength(200)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The outcome description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
});

export type AWSOutcomeProps = typeof AWSOutcomePropsSchema.Type;

export const AWSOutcomeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "outcome",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSOutcomePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOutcomeResourceSchema,
);

export type AWSOutcomeOutputs = typeof AWSOutcomeOutputsSchema.Type;

export const AWSOutcomeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The outcome ARN." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the outcome was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the outcome was last updated.",
    }),
  ),
});

export type AWSOutcomeRequest = typeof AWSOutcomeRequestSchema.Type;

export const AWSOutcomeRequestSchema = ResourceInputProperties;

/**
 * The AWSOutcomeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOutcomeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("outcome"),
});

/**
 * The AWSOutcomeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOutcomeResource<
  Props = AWSOutcomeProps,
> extends ResourceDeclaration<typeof AWSOutcomeResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOutcomeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSOutcomeOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSOutcomeOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOutcomeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSOutcomeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOutcomeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOutcomeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOutcomeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOutcomeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOutcomeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOutcomeResource(fields);
}

/**
 * The AWSOutcome function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOutcome = Effect.fn("AWSOutcome")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOutcomeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOutcomePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOutcomeResourceTypeSchema,
    {
      propsSchema: AWSOutcomePropsSchema,
      requestSchema: AWSOutcomeRequestSchema,
      outputsSchema: AWSOutcomeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOutcomeResource = createAWSOutcomeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
