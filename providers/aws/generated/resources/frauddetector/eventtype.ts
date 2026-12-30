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

const EventVariable = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Inline: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  DataSource: Schema.optionalKey(Schema.Literal("EVENT")),
  DataType: Schema.optionalKey(
    Schema.Literals(["STRING", "INTEGER", "FLOAT", "BOOLEAN"]),
  ),
  DefaultValue: Schema.optionalKey(Schema.String),
  VariableType: Schema.optionalKey(
    Schema.Literals([
      "AUTH_CODE",
      "AVS",
      "BILLING_ADDRESS_L1",
      "BILLING_ADDRESS_L2",
      "BILLING_CITY",
      "BILLING_COUNTRY",
      "BILLING_NAME",
      "BILLING_PHONE",
      "BILLING_STATE",
      "BILLING_ZIP",
      "CARD_BIN",
      "CATEGORICAL",
      "CURRENCY_CODE",
      "EMAIL_ADDRESS",
      "FINGERPRINT",
      "FRAUD_LABEL",
      "FREE_FORM_TEXT",
      "IP_ADDRESS",
      "NUMERIC",
      "ORDER_ID",
      "PAYMENT_TYPE",
      "PHONE_NUMBER",
      "PRICE",
      "PRODUCT_CATEGORY",
      "SHIPPING_ADDRESS_L1",
      "SHIPPING_ADDRESS_L2",
      "SHIPPING_CITY",
      "SHIPPING_COUNTRY",
      "SHIPPING_NAME",
      "SHIPPING_PHONE",
      "SHIPPING_STATE",
      "SHIPPING_ZIP",
      "USERAGENT",
    ]),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this event type." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was last updated.",
    }),
  ),
}).annotate({ identifier: "EventVariable" });

const Label = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Inline: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this event type." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was last updated.",
    }),
  ),
}).annotate({ identifier: "Label" });

const EntityType = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Inline: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this event type." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was last updated.",
    }),
  ),
}).annotate({ identifier: "EntityType" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the event type",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this event type." })
      .check(Schema.isMaxLength(200)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the event type.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  EventVariables: Schema.Array(EventVariable).check(Schema.isMinLength(1)),
  Labels: Schema.Array(Label).check(Schema.isMinLength(2)),
  EntityTypes: Schema.Array(EntityType).check(Schema.isMinLength(1)),
});

export type AWSEventTypeProps = typeof AWSEventTypePropsSchema.Type;

export const AWSEventTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "eventtype",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSEventTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventTypeResourceSchema,
);

export type AWSEventTypeOutputs = typeof AWSEventTypeOutputsSchema.Type;

export const AWSEventTypeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the event type." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event type was last updated.",
    }),
  ),
});

export type AWSEventTypeRequest = typeof AWSEventTypeRequestSchema.Type;

export const AWSEventTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSEventTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("eventtype"),
});

/**
 * The AWSEventTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventTypeResource<
  Props = AWSEventTypeProps,
> extends ResourceDeclaration<
  typeof AWSEventTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEventTypeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSEventTypeOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSEventTypeOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventTypeResource(fields);
}

/**
 * The AWSEventType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventType = Effect.fn("AWSEventType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventTypePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventTypeResourceTypeSchema,
    {
      propsSchema: AWSEventTypePropsSchema,
      requestSchema: AWSEventTypeRequestSchema,
      outputsSchema: AWSEventTypeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventTypeResource = createAWSEventTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
