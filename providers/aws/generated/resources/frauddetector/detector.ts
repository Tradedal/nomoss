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

const Outcome = Schema.Struct({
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
      .annotate({ description: "Tags associated with this outcome." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the outcome was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the outcome was last updated.",
    }),
  ),
}).annotate({ identifier: "Outcome" });

const Rule = Schema.Struct({
  RuleId: Schema.optionalKey(Schema.String),
  RuleVersion: Schema.optionalKey(Schema.String),
  DetectorId: Schema.optionalKey(Schema.String),
  Expression: Schema.optionalKey(Schema.String),
  Language: Schema.optionalKey(Schema.Literal("DETECTORPL")),
  Outcomes: Schema.optionalKey(
    Schema.Array(Outcome).check(Schema.isMinLength(1)),
  ),
  Arn: Schema.optionalKey(Schema.String),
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
}).annotate({ identifier: "Rule" });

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
      .annotate({ description: "Tags associated with this event variable." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event variable was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the event variable was last updated.",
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
      .annotate({ description: "Tags associated with this label." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the label was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the label was last updated.",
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
      .annotate({ description: "Tags associated with this entity type." })
      .check(Schema.isMaxLength(200)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the entity type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the entity type was last updated.",
    }),
  ),
}).annotate({ identifier: "EntityType" });

const EventType = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name for the event type",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Inline: Schema.optionalKey(Schema.Boolean),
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
  EventVariables: Schema.optionalKey(
    Schema.Array(EventVariable).check(Schema.isMinLength(1)),
  ),
  Labels: Schema.optionalKey(Schema.Array(Label).check(Schema.isMinLength(2))),
  EntityTypes: Schema.optionalKey(
    Schema.Array(EntityType).check(Schema.isMinLength(1)),
  ),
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
}).annotate({ identifier: "EventType" });

const Model = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A model to associate with a detector.",
  identifier: "Model",
});

const ResourceInputProperties = Schema.Struct({
  DetectorId: Schema.String.annotate({
    description: "The ID of the detector",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  DetectorVersionStatus: Schema.optionalKey(
    Schema.Literals(["DRAFT", "ACTIVE"]).annotate({
      description: "The desired detector version status for the detector",
    }),
  ),
  RuleExecutionMode: Schema.optionalKey(
    Schema.Literals(["FIRST_MATCHED", "ALL_MATCHED"]),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this detector." })
      .check(Schema.isMaxLength(200)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the detector.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Rules: Schema.Array(Rule).check(Schema.isMinLength(1)),
  EventType: EventType,
  AssociatedModels: Schema.optionalKey(
    Schema.Array(Model)
      .annotate({ description: "The models to associate with this detector." })
      .check(Schema.isMaxLength(10)),
  ),
});

export type AWSDetectorProps = typeof AWSDetectorPropsSchema.Type;

export const AWSDetectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "detector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DetectorId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDetectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDetectorResourceSchema,
);

export type AWSDetectorOutputs = typeof AWSDetectorOutputsSchema.Type;

export const AWSDetectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the detector." }),
  ),
  DetectorVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The active version ID of the detector",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the detector was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the detector was last updated.",
    }),
  ),
});

export type AWSDetectorRequest = typeof AWSDetectorRequestSchema.Type;

export const AWSDetectorRequestSchema = ResourceInputProperties;

/**
 * The AWSDetectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDetectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("detector"),
});

/**
 * The AWSDetectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDetectorResource<
  Props = AWSDetectorProps,
> extends ResourceDeclaration<
  typeof AWSDetectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDetectorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DetectorVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorVersionId() {
    return this.readOutput(
      "DetectorVersionId",
      Schema.requiredKey(AWSDetectorOutputsSchema.fields.DetectorVersionId),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDetectorOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSDetectorOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDetectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDetectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDetectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDetectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDetectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDetectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDetectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDetectorResource(fields);
}

/**
 * The AWSDetector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDetector = Effect.fn("AWSDetector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDetectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDetectorPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDetectorResourceTypeSchema,
    {
      propsSchema: AWSDetectorPropsSchema,
      requestSchema: AWSDetectorRequestSchema,
      outputsSchema: AWSDetectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDetectorResource = createAWSDetectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
