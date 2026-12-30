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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("(?:)", "u"));

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ResourceType = Schema.Literals([
  "REPLENISHABLE",
  "NON_REPLENISHABLE",
]).annotate({
  description: "Type of Consumable Resource.",
  identifier: "ResourceType",
});

const ResourceArn = Schema.String.annotate({
  description: "ARN of the Consumable Resource.",
  identifier: "ResourceArn",
});

export type AWSConsumableResourceProps =
  typeof AWSConsumableResourcePropsSchema.Type;

export const AWSConsumableResourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "batch",
    resource: "consumableresource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConsumableResourceName"], ["ResourceType"]],
    },
    primaryIdentifier: ["/properties/ConsumableResourceArn"],
  });

export const AWSConsumableResourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConsumableResourceName: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of ConsumableResource.",
      }).check(resourcePattern_1),
    ),
    TotalQuantity: Schema.Number.annotate({
      description: "Total Quantity of ConsumableResource.",
      format: "int64",
    }).check(Schema.isInt()),
    ResourceType: ResourceType,
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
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
  AWSConsumableResourceResourceSchema,
);

export type AWSConsumableResourceOutputs =
  typeof AWSConsumableResourceOutputsSchema.Type;

export const AWSConsumableResourceOutputsSchema = Schema.Struct({
  ConsumableResourceArn: Schema.optionalKey(ResourceArn),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  InUseQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: "In-use Quantity of ConsumableResource.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  AvailableQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Available Quantity of ConsumableResource.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
});

export type AWSConsumableResourceRequest =
  typeof AWSConsumableResourceRequestSchema.Type;

export const AWSConsumableResourceRequestSchema = Schema.Struct({
  ConsumableResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of ConsumableResource.",
    }).check(resourcePattern_1),
  ),
  TotalQuantity: Schema.Number.annotate({
    description: "Total Quantity of ConsumableResource.",
    format: "int64",
  }).check(Schema.isInt()),
  ResourceType: ResourceType,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
});

/**
 * The AWSConsumableResourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConsumableResourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("consumableresource"),
});

/**
 * The AWSConsumableResourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConsumableResourceResource<
  Props = AWSConsumableResourceProps,
> extends ResourceDeclaration<
  typeof AWSConsumableResourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConsumableResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumableResourceArn() {
    return this.readOutput(
      "ConsumableResourceArn",
      Schema.requiredKey(
        AWSConsumableResourceOutputsSchema.fields.ConsumableResourceArn,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConsumableResourceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The InUseQuantity getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InUseQuantity() {
    return this.readOutput(
      "InUseQuantity",
      Schema.requiredKey(
        AWSConsumableResourceOutputsSchema.fields.InUseQuantity,
      ),
    );
  }
  /**
   * The AvailableQuantity getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableQuantity() {
    return this.readOutput(
      "AvailableQuantity",
      Schema.requiredKey(
        AWSConsumableResourceOutputsSchema.fields.AvailableQuantity,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConsumableResourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConsumableResourceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConsumableResourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConsumableResourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConsumableResourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConsumableResourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConsumableResourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConsumableResourceResource(fields);
}

/**
 * The AWSConsumableResource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConsumableResource = Effect.fn("AWSConsumableResource")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConsumableResourceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConsumableResourcePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConsumableResourceResourceTypeSchema,
      {
        propsSchema: AWSConsumableResourcePropsSchema,
        requestSchema: AWSConsumableResourceRequestSchema,
        outputsSchema: AWSConsumableResourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConsumableResourceResource =
      createAWSConsumableResourceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
