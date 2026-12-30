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
  new globalThis.RegExp("^[\\w\\-_]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "One part of a key-value pair that defines a tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The optional part of a key-value pair that defines a tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An object that defines the tags that are associated with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "An Array of objects that define the tags (keys and values) to associate with the multi-region endpoint (global-endpoint).",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const Region = Schema.String.annotate({
  description:
    "The name of an AWS-Region to be a secondary region for the multi-region endpoint (global-endpoint)",
  identifier: "Region",
});

const RouteDetails = Schema.Array(Schema.Struct({ Region: Region }))
  .annotate({
    description:
      "A list of route configuration details. Must contain exactly one route configuration",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RouteDetails",
    }),
  );

const Details = Schema.Struct({ RouteDetails: RouteDetails }).annotate({
  description:
    "Contains details of a multi-region endpoint (global-endpoint) being created.",
  identifier: "Details",
});

const ResourceInputProperties = Schema.Struct({
  EndpointName: Schema.String.annotate({
    description: "The name of the multi-region endpoint (global-endpoint).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(Tags),
  Details: Details,
});

export type AWSMultiRegionEndpointProps =
  typeof AWSMultiRegionEndpointPropsSchema.Type;

export const AWSMultiRegionEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "multiregionendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EndpointName"], ["Details"]],
    },
    primaryIdentifier: ["/properties/EndpointName"],
  });

export const AWSMultiRegionEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMultiRegionEndpointResourceSchema,
);

export type AWSMultiRegionEndpointOutputs =
  typeof AWSMultiRegionEndpointOutputsSchema.Type;

export const AWSMultiRegionEndpointOutputsSchema = Schema.Struct({
  EndpointName: Schema.String.annotate({
    description: "The name of the multi-region endpoint (global-endpoint).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSMultiRegionEndpointRequest =
  typeof AWSMultiRegionEndpointRequestSchema.Type;

export const AWSMultiRegionEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSMultiRegionEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMultiRegionEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("multiregionendpoint"),
});

/**
 * The AWSMultiRegionEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMultiRegionEndpointResource<
  Props = AWSMultiRegionEndpointProps,
> extends ResourceDeclaration<
  typeof AWSMultiRegionEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The EndpointName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointName() {
    return this.readOutput(
      "EndpointName",
      AWSMultiRegionEndpointOutputsSchema.fields.EndpointName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMultiRegionEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMultiRegionEndpointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMultiRegionEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMultiRegionEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMultiRegionEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMultiRegionEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMultiRegionEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMultiRegionEndpointResource(fields);
}

/**
 * The AWSMultiRegionEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMultiRegionEndpoint = Effect.fn("AWSMultiRegionEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMultiRegionEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMultiRegionEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMultiRegionEndpointResourceTypeSchema,
      {
        propsSchema: AWSMultiRegionEndpointPropsSchema,
        requestSchema: AWSMultiRegionEndpointRequestSchema,
        outputsSchema: AWSMultiRegionEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMultiRegionEndpointResource =
      createAWSMultiRegionEndpointDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
