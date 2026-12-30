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
  new globalThis.RegExp("^\\d+(\\.\\d{1,2})?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]+:[0-9]{12}:spending-limit\\/.*$",
    "u",
  ),
);

const TimePeriod = Schema.Struct({
  StartAt: Schema.String.annotate({
    description:
      "The start date and time for the spending limit period, in ISO 8601 format.",
  }),
  EndAt: Schema.String.annotate({
    description:
      "The end date and time for the spending limit period, in ISO 8601 format.",
  }),
}).annotate({
  description:
    "Defines a time range for spending limits, specifying when the limit is active.",
  identifier: "TimePeriod",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DeviceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the quantum device to apply the spending limit to.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  SpendingLimit: Schema.String.annotate({
    description:
      "The maximum amount that can be spent on the specified device, in USD.",
  }).check(Schema.isMinLength(1), resourcePattern_1),
  TimePeriod: Schema.optionalKey(TimePeriod),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to apply to the spending limit." })
      .check(Schema.isUnique()),
  ),
});

export type AWSSpendingLimitProps = typeof AWSSpendingLimitPropsSchema.Type;

export const AWSSpendingLimitResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "braket",
    resource: "spendinglimit",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DeviceArn"]],
    },
    primaryIdentifier: ["/properties/SpendingLimitArn"],
  });

export const AWSSpendingLimitPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSpendingLimitResourceSchema,
);

export type AWSSpendingLimitOutputs = typeof AWSSpendingLimitOutputsSchema.Type;

export const AWSSpendingLimitOutputsSchema = Schema.Struct({
  SpendingLimitArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that uniquely identifies the spending limit.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  QueuedSpend: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The amount currently queued for spending on the device, in USD.",
    }),
  ),
  TotalSpend: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total amount spent on the device so far during the current time period, in USD.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the spending limit was created, in ISO 8601 format.",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the spending limit was last modified, in ISO 8601 format.",
    }),
  ),
});

export type AWSSpendingLimitRequest = typeof AWSSpendingLimitRequestSchema.Type;

export const AWSSpendingLimitRequestSchema = ResourceInputProperties;

/**
 * The AWSSpendingLimitResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSpendingLimitResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("braket"),
  resource: Schema.tag("spendinglimit"),
});

/**
 * The AWSSpendingLimitResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSpendingLimitResource<
  Props = AWSSpendingLimitProps,
> extends ResourceDeclaration<
  typeof AWSSpendingLimitResourceTypeSchema.Type,
  Props
> {
  /**
   * The SpendingLimitArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SpendingLimitArn() {
    return this.readOutput(
      "SpendingLimitArn",
      Schema.requiredKey(AWSSpendingLimitOutputsSchema.fields.SpendingLimitArn),
    );
  }
  /**
   * The QueuedSpend getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueuedSpend() {
    return this.readOutput(
      "QueuedSpend",
      Schema.requiredKey(AWSSpendingLimitOutputsSchema.fields.QueuedSpend),
    );
  }
  /**
   * The TotalSpend getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TotalSpend() {
    return this.readOutput(
      "TotalSpend",
      Schema.requiredKey(AWSSpendingLimitOutputsSchema.fields.TotalSpend),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSpendingLimitOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSSpendingLimitOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSpendingLimitOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSpendingLimitOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSpendingLimitDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSpendingLimitDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSpendingLimitResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSpendingLimitResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSpendingLimitResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSpendingLimitResource(fields);
}

/**
 * The AWSSpendingLimit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSpendingLimit = Effect.fn("AWSSpendingLimit")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSpendingLimitProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSpendingLimitPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSpendingLimitResourceTypeSchema,
      {
        propsSchema: AWSSpendingLimitPropsSchema,
        requestSchema: AWSSpendingLimitRequestSchema,
        outputsSchema: AWSSpendingLimitOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSpendingLimitResource =
      createAWSSpendingLimitDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
