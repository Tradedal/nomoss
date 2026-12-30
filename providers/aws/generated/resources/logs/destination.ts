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
  new globalThis.RegExp("^[^:*]{1,512}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, - and @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., :, /, =, +, - and @.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSDestinationProps = typeof AWSDestinationPropsSchema.Type;

export const AWSDestinationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "logs",
    resource: "destination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DestinationName"]],
    },
    primaryIdentifier: ["/properties/DestinationName"],
  },
);

export const AWSDestinationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(ResourceInputItems),
    DestinationName: Schema.String.annotate({
      description: "The name of the destination resource",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
    DestinationPolicy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An IAM policy document that governs which AWS accounts can create subscription filters against this destination.",
      }).check(Schema.isMinLength(1)),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
      Schema.String.annotate({
        description:
          "The ARN of an IAM role that permits CloudWatch Logs to send data to the specified AWS resource",
      }).check(Schema.isMinLength(1)),
    ]),
    TargetArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesisfirehose"),
            resource: Schema.Literal("deliverystream"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesis"),
            resource: Schema.Literal("stream"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
      Schema.String.annotate({
        description:
          "The ARN of the physical target where the log events are delivered (for example, a Kinesis stream)",
      }).check(Schema.isMinLength(1)),
    ]),
  }),
  AWSDestinationResourceSchema,
);

export type AWSDestinationOutputs = typeof AWSDestinationOutputsSchema.Type;

export const AWSDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  DestinationName: Schema.String.annotate({
    description: "The name of the destination resource",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
});

export type AWSDestinationRequest = typeof AWSDestinationRequestSchema.Type;

export const AWSDestinationRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(ResourceInputItems),
  DestinationName: Schema.String.annotate({
    description: "The name of the destination resource",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  DestinationPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An IAM policy document that governs which AWS accounts can create subscription filters against this destination.",
    }).check(Schema.isMinLength(1)),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of an IAM role that permits CloudWatch Logs to send data to the specified AWS resource",
  }).check(Schema.isMinLength(1)),
  TargetArn: Schema.String.annotate({
    description:
      "The ARN of the physical target where the log events are delivered (for example, a Kinesis stream)",
  }).check(Schema.isMinLength(1)),
});

/**
 * The AWSDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("destination"),
});

/**
 * The AWSDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDestinationResource<
  Props = AWSDestinationProps,
> extends ResourceDeclaration<
  typeof AWSDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDestinationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DestinationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationName() {
    return this.readOutput(
      "DestinationName",
      AWSDestinationOutputsSchema.fields.DestinationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDestinationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDestinationResource(fields);
}

/**
 * The AWSDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDestination = Effect.fn("AWSDestination")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDestinationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDestinationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDestinationResourceTypeSchema,
    {
      propsSchema: AWSDestinationPropsSchema,
      requestSchema: AWSDestinationRequestSchema,
      outputsSchema: AWSDestinationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDestinationResource = createAWSDestinationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
