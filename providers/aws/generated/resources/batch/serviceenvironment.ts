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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const CapacityLimit = Schema.Struct({
  MaxCapacity: Schema.optionalKey(Schema.Int),
  CapacityUnit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CapacityLimit" });

const CapacityLimits = Schema.Array(CapacityLimit).annotate({
  identifier: "CapacityLimits",
});

export type AWSServiceEnvironmentProps =
  typeof AWSServiceEnvironmentPropsSchema.Type;

export const AWSServiceEnvironmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "batch",
    resource: "serviceenvironment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServiceEnvironmentName"], ["ServiceEnvironmentType"]],
    },
    primaryIdentifier: ["/properties/ServiceEnvironmentArn"],
  });

export const AWSServiceEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ServiceEnvironmentName: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(Schema.String),
    ServiceEnvironmentType: Schema.String,
    CapacityLimits: CapacityLimits,
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
  }),
  AWSServiceEnvironmentResourceSchema,
);

export type AWSServiceEnvironmentOutputs =
  typeof AWSServiceEnvironmentOutputsSchema.Type;

export const AWSServiceEnvironmentOutputsSchema = Schema.Struct({
  ServiceEnvironmentArn: Schema.optionalKey(Schema.String),
});

export type AWSServiceEnvironmentRequest =
  typeof AWSServiceEnvironmentRequestSchema.Type;

export const AWSServiceEnvironmentRequestSchema = Schema.Struct({
  ServiceEnvironmentName: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  ServiceEnvironmentType: Schema.String,
  CapacityLimits: CapacityLimits,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
});

/**
 * The AWSServiceEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("serviceenvironment"),
});

/**
 * The AWSServiceEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceEnvironmentResource<
  Props = AWSServiceEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSServiceEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The ServiceEnvironmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceEnvironmentArn() {
    return this.readOutput(
      "ServiceEnvironmentArn",
      Schema.requiredKey(
        AWSServiceEnvironmentOutputsSchema.fields.ServiceEnvironmentArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSServiceEnvironmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceEnvironmentResource(fields);
}

/**
 * The AWSServiceEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceEnvironment = Effect.fn("AWSServiceEnvironment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceEnvironmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServiceEnvironmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceEnvironmentResourceTypeSchema,
      {
        propsSchema: AWSServiceEnvironmentPropsSchema,
        requestSchema: AWSServiceEnvironmentRequestSchema,
        outputsSchema: AWSServiceEnvironmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceEnvironmentResource =
      createAWSServiceEnvironmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
