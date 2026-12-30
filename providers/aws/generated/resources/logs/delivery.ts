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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\w#+=/:,.@-]*\\*?", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z]+$", "u"),
);

const Arn = Schema.String.annotate({
  description:
    "Amazon Resource Name (ARN) that uniquely identify AWS resource.",
}).check(
  Schema.isMinCodePoints(16),
  Schema.isMaxCodePoints(2048),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [\\w#+=/:,.@-]*\\*?",
    identifier: "Arn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "The tags that have been assigned to this delivery.",
  })
  .check(Schema.isUnique());

const FieldHeader = Schema.String.annotate({
  description: "A single record field to be delivered to the destination.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "FieldHeader",
  }),
);

const ResourceInputItems_1 = Schema.Array(FieldHeader).annotate({
  description:
    "The list of record fields to be delivered to the destination, in order. If the delivery's log source has mandatory fields, they must be included in this list.",
});

export type AWSDeliveryProps = typeof AWSDeliveryPropsSchema.Type;

export const AWSDeliveryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "logs",
  resource: "delivery",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DeliverySourceName"], ["DeliveryDestinationArn"]],
  },
  stableOutputsOnUpdate: ["Arn", "DeliveryId"],
  primaryIdentifier: ["/properties/DeliveryId"],
});

export const AWSDeliveryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DeliverySourceName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("deliverysource"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the delivery source that is associated with this delivery.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(60),
        resourcePattern_2,
      ),
    ]),
    DeliveryDestinationArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("deliverydestination"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    RecordFields: Schema.optionalKey(ResourceInputItems_1),
    FieldDelimiter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The field delimiter to use between record fields when the final output format of a delivery is in Plain , W3C , or Raw format.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5)),
    ),
    S3SuffixPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This string allows re-configuring the S3 object prefix to contain either static or variable sections. The valid variables to use in the suffix path will vary by each log source. See ConfigurationTemplate$allowedSuffixPathFields for more info on what values are supported in the suffix path for each log source.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    S3EnableHiveCompatiblePath: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This parameter causes the S3 objects that contain delivered logs to use a prefix structure that allows for integration with Apache Hive.",
      }),
    ),
  }),
  AWSDeliveryResourceSchema,
);

export type AWSDeliveryOutputs = typeof AWSDeliveryOutputsSchema.Type;

export const AWSDeliveryOutputsSchema = Schema.Struct({
  DeliveryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique ID that identifies this delivery in your account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  Arn: Schema.optionalKey(Arn),
  DeliveryDestinationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Displays whether the delivery destination associated with this delivery is CloudWatch Logs, Amazon S3, or Kinesis Data Firehose.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_3,
    ),
  ),
});

export type AWSDeliveryRequest = typeof AWSDeliveryRequestSchema.Type;

export const AWSDeliveryRequestSchema = Schema.Struct({
  DeliverySourceName: Schema.String.annotate({
    description:
      "The name of the delivery source that is associated with this delivery.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_2,
  ),
  DeliveryDestinationArn: Arn,
  Tags: Schema.optionalKey(ResourceInputItems),
  RecordFields: Schema.optionalKey(ResourceInputItems_1),
  FieldDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field delimiter to use between record fields when the final output format of a delivery is in Plain , W3C , or Raw format.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5)),
  ),
  S3SuffixPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This string allows re-configuring the S3 object prefix to contain either static or variable sections. The valid variables to use in the suffix path will vary by each log source. See ConfigurationTemplate$allowedSuffixPathFields for more info on what values are supported in the suffix path for each log source.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  S3EnableHiveCompatiblePath: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter causes the S3 objects that contain delivered logs to use a prefix structure that allows for integration with Apache Hive.",
    }),
  ),
});

/**
 * The AWSDeliveryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeliveryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("delivery"),
});

/**
 * The AWSDeliveryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeliveryResource<
  Props = AWSDeliveryProps,
> extends ResourceDeclaration<
  typeof AWSDeliveryResourceTypeSchema.Type,
  Props
> {
  /**
   * The DeliveryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeliveryId() {
    return this.readOutput(
      "DeliveryId",
      Schema.requiredKey(AWSDeliveryOutputsSchema.fields.DeliveryId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeliveryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DeliveryDestinationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeliveryDestinationType() {
    return this.readOutput(
      "DeliveryDestinationType",
      Schema.requiredKey(
        AWSDeliveryOutputsSchema.fields.DeliveryDestinationType,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeliveryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeliveryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeliveryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeliveryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeliveryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeliveryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeliveryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeliveryResource(fields);
}

/**
 * The AWSDelivery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDelivery = Effect.fn("AWSDelivery")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeliveryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeliveryPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeliveryResourceTypeSchema,
    {
      propsSchema: AWSDeliveryPropsSchema,
      requestSchema: AWSDeliveryRequestSchema,
      outputsSchema: AWSDeliveryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeliveryResource = createAWSDeliveryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
