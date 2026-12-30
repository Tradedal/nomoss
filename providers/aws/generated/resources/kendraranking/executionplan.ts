// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Description = Schema.String.check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging KendraRanking resources",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "Tags",
    }),
  );

const Name = Schema.String.annotate({
  description: "Name of kendra ranking rescore execution plan",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Name",
  }),
);

const RescoreCapacityUnits = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "RescoreCapacityUnits",
  }),
);

const CapacityUnitsConfiguration = Schema.Struct({
  RescoreCapacityUnits: RescoreCapacityUnits,
}).annotate({ identifier: "CapacityUnitsConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Description),
  Tags: Schema.optionalKey(Tags),
  Name: Name,
  CapacityUnits: Schema.optionalKey(CapacityUnitsConfiguration),
});

const Id = Schema.String.annotate({
  description: "Unique ID of rescore execution plan",
}).check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "Id",
  }),
);

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Arn",
  }),
);

export type AWSExecutionPlanProps = typeof AWSExecutionPlanPropsSchema.Type;

export const AWSExecutionPlanResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kendraranking",
    resource: "executionplan",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSExecutionPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExecutionPlanResourceSchema,
);

export type AWSExecutionPlanOutputs = typeof AWSExecutionPlanOutputsSchema.Type;

export const AWSExecutionPlanOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(Arn),
});

export type AWSExecutionPlanRequest = typeof AWSExecutionPlanRequestSchema.Type;

export const AWSExecutionPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSExecutionPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExecutionPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kendraranking"),
  resource: Schema.tag("executionplan"),
});

/**
 * The AWSExecutionPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExecutionPlanResource<
  Props = AWSExecutionPlanProps,
> extends ResourceDeclaration<
  typeof AWSExecutionPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSExecutionPlanOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSExecutionPlanOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExecutionPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSExecutionPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSExecutionPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExecutionPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExecutionPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExecutionPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExecutionPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExecutionPlanResource(fields);
}

/**
 * The AWSExecutionPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExecutionPlan = Effect.fn("AWSExecutionPlan")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSExecutionPlanProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSExecutionPlanPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSExecutionPlanResourceTypeSchema,
      {
        propsSchema: AWSExecutionPlanPropsSchema,
        requestSchema: AWSExecutionPlanRequestSchema,
        outputsSchema: AWSExecutionPlanOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSExecutionPlanResource =
      createAWSExecutionPlanDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
