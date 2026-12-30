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

const CFNDestinationProperties = Schema.Struct({
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the resource to publish to.",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the KMS key to use for encryption.",
    }),
  ),
}).annotate({ identifier: "CFNDestinationProperties" });

const TagItem = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "TagItem" });

const ResourceInputProperties = Schema.Struct({
  DetectorId: Schema.String.annotate({
    description:
      "The ID of the GuardDuty detector associated with the publishing destination.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
  DestinationType: Schema.String.annotate({
    description:
      "The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.",
  }),
  DestinationProperties: CFNDestinationProperties,
  Tags: Schema.optionalKey(Schema.Array(TagItem)),
});

export type AWSPublishingDestinationProps =
  typeof AWSPublishingDestinationPropsSchema.Type;

export const AWSPublishingDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "guardduty",
    resource: "publishingdestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DetectorId"]],
    },
    primaryIdentifier: ["/properties/DetectorId", "/properties/Id"],
  });

export const AWSPublishingDestinationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublishingDestinationResourceSchema,
);

export type AWSPublishingDestinationOutputs =
  typeof AWSPublishingDestinationOutputsSchema.Type;

export const AWSPublishingDestinationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the publishing destination.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the publishing destination.",
    }),
  ),
  PublishingFailureStartTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.",
    }),
  ),
  DetectorId: Schema.String.annotate({
    description:
      "The ID of the GuardDuty detector associated with the publishing destination.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(300)),
});

export type AWSPublishingDestinationRequest =
  typeof AWSPublishingDestinationRequestSchema.Type;

export const AWSPublishingDestinationRequestSchema = ResourceInputProperties;

/**
 * The AWSPublishingDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublishingDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("publishingdestination"),
});

/**
 * The AWSPublishingDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublishingDestinationResource<
  Props = AWSPublishingDestinationProps,
> extends ResourceDeclaration<
  typeof AWSPublishingDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPublishingDestinationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPublishingDestinationOutputsSchema.fields.Status),
    );
  }
  /**
   * The PublishingFailureStartTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublishingFailureStartTimestamp() {
    return this.readOutput(
      "PublishingFailureStartTimestamp",
      Schema.requiredKey(
        AWSPublishingDestinationOutputsSchema.fields
          .PublishingFailureStartTimestamp,
      ),
    );
  }
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      AWSPublishingDestinationOutputsSchema.fields.DetectorId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPublishingDestinationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPublishingDestinationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPublishingDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublishingDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublishingDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublishingDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublishingDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublishingDestinationResource(fields);
}

/**
 * The AWSPublishingDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublishingDestination = Effect.fn("AWSPublishingDestination")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPublishingDestinationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPublishingDestinationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPublishingDestinationResourceTypeSchema,
      {
        propsSchema: AWSPublishingDestinationPropsSchema,
        requestSchema: AWSPublishingDestinationRequestSchema,
        outputsSchema: AWSPublishingDestinationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPublishingDestinationResource =
      createAWSPublishingDestinationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
