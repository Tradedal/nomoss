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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\w#+=/:,.@-]*\\*?", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^.{1,255}$", "u"),
);

const Arn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) that uniquely identifies this delivery source.",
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
    description: "The tags that have been assigned to this delivery source.",
  })
  .check(Schema.isUnique());

export type AWSDeliverySourceProps = typeof AWSDeliverySourcePropsSchema.Type;

export const AWSDeliverySourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "deliverysource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    stableOutputsOnUpdate: ["Name", "Arn"],
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSDeliverySourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The unique name of the Log source.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(60),
      resourcePattern_2,
    ),
    ResourceArn: Schema.optionalKey(Arn),
    LogType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of logs being delivered. Only mandatory when the resourceArn could match more than one. In such a case, the error message will contain all the possible options.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    DeliverySourceConfiguration: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_3),
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(255),
          ),
          ResourceOutputSchema(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(255),
            ),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description:
          "A map of key-value pairs to configure the delivery source. Both keys and values must be between 1 and 255 characters in length.",
      }),
    ),
  }),
  AWSDeliverySourceResourceSchema,
);

export type AWSDeliverySourceOutputs =
  typeof AWSDeliverySourceOutputsSchema.Type;

export const AWSDeliverySourceOutputsSchema = Schema.Struct({
  Service: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS service that is sending logs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  ResourceArns: Schema.optionalKey(
    Schema.Array(Arn)
      .annotate({
        description:
          "This array contains the ARN of the AWS resource that sends logs and is represented by this delivery source. Currently, only one ARN can be in the array.",
      })
      .check(Schema.isUnique()),
  ),
  Arn: Schema.optionalKey(Arn),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
      description:
        "The status of this delivery source. The value can be ACTIVE or INACTIVE.",
    }),
  ),
  StatusReason: Schema.optionalKey(
    Schema.Literal("RESOURCE_DELETED").annotate({
      description:
        "The reason for the status of this delivery source, such as RESOURCE_DELETED.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The unique name of the Log source.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_2,
  ),
});

export type AWSDeliverySourceRequest =
  typeof AWSDeliverySourceRequestSchema.Type;

export const AWSDeliverySourceRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The unique name of the Log source.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_2,
  ),
  ResourceArn: Schema.optionalKey(Arn),
  LogType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of logs being delivered. Only mandatory when the resourceArn could match more than one. In such a case, the error message will contain all the possible options.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  DeliverySourceConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ).annotate({
      description:
        "A map of key-value pairs to configure the delivery source. Both keys and values must be between 1 and 255 characters in length.",
    }),
  ),
});

/**
 * The AWSDeliverySourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeliverySourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("deliverysource"),
});

/**
 * The AWSDeliverySourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeliverySourceResource<
  Props = AWSDeliverySourceProps,
> extends ResourceDeclaration<
  typeof AWSDeliverySourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Service getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Service() {
    return this.readOutput(
      "Service",
      Schema.requiredKey(AWSDeliverySourceOutputsSchema.fields.Service),
    );
  }
  /**
   * The ResourceArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArns() {
    return this.readOutput(
      "ResourceArns",
      Schema.requiredKey(AWSDeliverySourceOutputsSchema.fields.ResourceArns),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeliverySourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDeliverySourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(AWSDeliverySourceOutputsSchema.fields.StatusReason),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDeliverySourceOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeliverySourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeliverySourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeliverySourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeliverySourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeliverySourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeliverySourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeliverySourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeliverySourceResource(fields);
}

/**
 * The AWSDeliverySource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeliverySource = Effect.fn("AWSDeliverySource")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDeliverySourceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDeliverySourcePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDeliverySourceResourceTypeSchema,
      {
        propsSchema: AWSDeliverySourcePropsSchema,
        requestSchema: AWSDeliverySourceRequestSchema,
        outputsSchema: AWSDeliverySourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDeliverySourceResource =
      createAWSDeliverySourceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
