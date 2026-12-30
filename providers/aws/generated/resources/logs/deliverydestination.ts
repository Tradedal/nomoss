// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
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
    "The Amazon Resource Name (ARN) that uniquely identifies a resource.",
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
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "The tags that have been assigned to this delivery destination.",
  })
  .check(Schema.isUnique());

const DestinationPolicy = Schema.Struct({
  DeliveryDestinationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the delivery destination to assign this policy to",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(60)),
  ),
  DeliveryDestinationPolicy: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The contents of the policy attached to the delivery destination",
    }),
  ),
}).annotate({ identifier: "DestinationPolicy" });

const DestinationPolicy_1 = Schema.Struct({
  DeliveryDestinationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the delivery destination to assign this policy to",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(60)),
  ),
  DeliveryDestinationPolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The contents of the policy attached to the delivery destination",
    }),
  ),
}).annotate({ identifier: "DestinationPolicy_1" });

export type AWSDeliveryDestinationProps =
  typeof AWSDeliveryDestinationPropsSchema.Type;

export const AWSDeliveryDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "deliverydestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["OutputFormat"],
        ["DestinationResourceArn"],
        ["DeliveryDestinationType"],
      ],
    },
    stableOutputsOnUpdate: ["Name", "Arn"],
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSDeliveryDestinationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of this delivery destination.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(60),
      resourcePattern_2,
    ),
    DestinationResourceArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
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
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    DeliveryDestinationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Displays whether this delivery destination is CloudWatch Logs, Amazon S3, Kinesis Data Firehose, or XRay.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(12),
        resourcePattern_3,
      ),
    ),
    DeliveryDestinationPolicy: Schema.optionalKey(DestinationPolicy),
    OutputFormat: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The format of the logs that are sent to this delivery destination.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(12),
        resourcePattern_3,
      ),
    ),
  }),
  AWSDeliveryDestinationResourceSchema,
);

export type AWSDeliveryDestinationOutputs =
  typeof AWSDeliveryDestinationOutputsSchema.Type;

export const AWSDeliveryDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  Name: Schema.String.annotate({
    description: "The name of this delivery destination.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_2,
  ),
});

export type AWSDeliveryDestinationRequest =
  typeof AWSDeliveryDestinationRequestSchema.Type;

export const AWSDeliveryDestinationRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of this delivery destination.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_2,
  ),
  DestinationResourceArn: Schema.optionalKey(Arn),
  Tags: Schema.optionalKey(ResourceInputItems),
  DeliveryDestinationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Displays whether this delivery destination is CloudWatch Logs, Amazon S3, Kinesis Data Firehose, or XRay.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_3,
    ),
  ),
  DeliveryDestinationPolicy: Schema.optionalKey(DestinationPolicy_1),
  OutputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The format of the logs that are sent to this delivery destination.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_3,
    ),
  ),
});

/**
 * The AWSDeliveryDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeliveryDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("deliverydestination"),
});

/**
 * The AWSDeliveryDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeliveryDestinationResource<
  Props = AWSDeliveryDestinationProps,
> extends ResourceDeclaration<
  typeof AWSDeliveryDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeliveryDestinationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSDeliveryDestinationOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeliveryDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDeliveryDestinationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDeliveryDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeliveryDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeliveryDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeliveryDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeliveryDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeliveryDestinationResource(fields);
}

/**
 * The AWSDeliveryDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeliveryDestination = Effect.fn("AWSDeliveryDestination")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeliveryDestinationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeliveryDestinationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeliveryDestinationResourceTypeSchema,
      {
        propsSchema: AWSDeliveryDestinationPropsSchema,
        requestSchema: AWSDeliveryDestinationRequestSchema,
        outputsSchema: AWSDeliveryDestinationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeliveryDestinationResource =
      createAWSDeliveryDestinationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
