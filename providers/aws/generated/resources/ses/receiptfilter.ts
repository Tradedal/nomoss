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

const IpFilter = Schema.Struct({
  Policy: Schema.String,
  Cidr: Schema.String,
}).annotate({ identifier: "IpFilter" });

const Filter = Schema.Struct({
  IpFilter: IpFilter,
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Filter" });

const ResourceInputProperties = Schema.Struct({ Filter: Filter });

export type AWSReceiptFilterProps = typeof AWSReceiptFilterPropsSchema.Type;

export const AWSReceiptFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "receiptfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Filter"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSReceiptFilterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReceiptFilterResourceSchema,
);

export type AWSReceiptFilterOutputs = typeof AWSReceiptFilterOutputsSchema.Type;

export const AWSReceiptFilterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSReceiptFilterRequest = typeof AWSReceiptFilterRequestSchema.Type;

export const AWSReceiptFilterRequestSchema = ResourceInputProperties;

/**
 * The AWSReceiptFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReceiptFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("receiptfilter"),
});

/**
 * The AWSReceiptFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReceiptFilterResource<
  Props = AWSReceiptFilterProps,
> extends ResourceDeclaration<
  typeof AWSReceiptFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReceiptFilterOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReceiptFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReceiptFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReceiptFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReceiptFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReceiptFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReceiptFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReceiptFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReceiptFilterResource(fields);
}

/**
 * The AWSReceiptFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReceiptFilter = Effect.fn("AWSReceiptFilter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReceiptFilterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReceiptFilterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReceiptFilterResourceTypeSchema,
      {
        propsSchema: AWSReceiptFilterPropsSchema,
        requestSchema: AWSReceiptFilterRequestSchema,
        outputsSchema: AWSReceiptFilterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReceiptFilterResource =
      createAWSReceiptFilterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
