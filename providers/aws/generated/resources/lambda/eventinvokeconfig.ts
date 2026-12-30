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
  new globalThis.RegExp(
    "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
    "u",
  ),
);

const OnFailure = Schema.Struct({
  Destination: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sqs"),
          resource: Schema.Literal("queue"),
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the destination resource.",
    }).check(Schema.isMaxCodePoints(350), resourcePattern_1),
  ]),
}).annotate({
  description: "The destination configuration for failed invocations.",
  identifier: "OnFailure",
});

const OnSuccess = Schema.Struct({
  Destination: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("eventbus"),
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
          service: Schema.Literal("sqs"),
          resource: Schema.Literal("queue"),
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
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the destination resource.",
    }).check(Schema.isMaxCodePoints(350), resourcePattern_1),
  ]),
}).annotate({
  description: "The destination configuration for successful invocations.",
  identifier: "OnSuccess",
});

const DestinationConfig = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure),
  OnSuccess: Schema.optionalKey(OnSuccess),
}).annotate({
  description:
    "A destination for events after they have been sent to a function for processing.",
  identifier: "DestinationConfig",
});

const OnFailure_1 = Schema.Struct({
  Destination: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination resource.",
  }).check(Schema.isMaxCodePoints(350), resourcePattern_1),
}).annotate({
  description: "The destination configuration for failed invocations.",
  identifier: "OnFailure_1",
});

const OnSuccess_1 = Schema.Struct({
  Destination: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination resource.",
  }).check(Schema.isMaxCodePoints(350), resourcePattern_1),
}).annotate({
  description: "The destination configuration for successful invocations.",
  identifier: "OnSuccess_1",
});

const DestinationConfig_1 = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure_1),
  OnSuccess: Schema.optionalKey(OnSuccess_1),
}).annotate({
  description:
    "A destination for events after they have been sent to a function for processing.",
  identifier: "DestinationConfig_1",
});

export type AWSEventInvokeConfigProps =
  typeof AWSEventInvokeConfigPropsSchema.Type;

export const AWSEventInvokeConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "eventinvokeconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FunctionName"], ["Qualifier"]],
    },
    primaryIdentifier: ["/properties/FunctionName", "/properties/Qualifier"],
  });

export const AWSEventInvokeConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DestinationConfig: Schema.optionalKey(DestinationConfig),
    FunctionName: Schema.Union([
      Schema.Union([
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
                source: ["FunctionName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the Lambda function.",
      }).check(resourcePattern_2),
    ]),
    MaximumEventAgeInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum age of a request that Lambda sends to a function for processing.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(60),
        Schema.isLessThanOrEqualTo(21600),
      ),
    ),
    MaximumRetryAttempts: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of times to retry when the function returns an error.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2),
      ),
    ),
    Qualifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Version"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of a version or alias.",
      }).check(resourcePattern_3),
    ]),
  }),
  AWSEventInvokeConfigResourceSchema,
);

export type AWSEventInvokeConfigOutputs =
  typeof AWSEventInvokeConfigOutputsSchema.Type;

export const AWSEventInvokeConfigOutputsSchema = Schema.Struct({
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }).check(resourcePattern_2),
  Qualifier: Schema.String.annotate({
    description: "The identifier of a version or alias.",
  }).check(resourcePattern_3),
});

export type AWSEventInvokeConfigRequest =
  typeof AWSEventInvokeConfigRequestSchema.Type;

export const AWSEventInvokeConfigRequestSchema = Schema.Struct({
  DestinationConfig: Schema.optionalKey(DestinationConfig_1),
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }).check(resourcePattern_2),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum age of a request that Lambda sends to a function for processing.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(21600),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of times to retry when the function returns an error.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  Qualifier: Schema.String.annotate({
    description: "The identifier of a version or alias.",
  }).check(resourcePattern_3),
});

/**
 * The AWSEventInvokeConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventInvokeConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("eventinvokeconfig"),
});

/**
 * The AWSEventInvokeConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventInvokeConfigResource<
  Props = AWSEventInvokeConfigProps,
> extends ResourceDeclaration<
  typeof AWSEventInvokeConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionName() {
    return this.readOutput(
      "FunctionName",
      AWSEventInvokeConfigOutputsSchema.fields.FunctionName,
    );
  }
  /**
   * The Qualifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Qualifier() {
    return this.readOutput(
      "Qualifier",
      AWSEventInvokeConfigOutputsSchema.fields.Qualifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventInvokeConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventInvokeConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventInvokeConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventInvokeConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventInvokeConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventInvokeConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventInvokeConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventInvokeConfigResource(fields);
}

/**
 * The AWSEventInvokeConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventInvokeConfig = Effect.fn("AWSEventInvokeConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventInvokeConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventInvokeConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventInvokeConfigResourceTypeSchema,
      {
        propsSchema: AWSEventInvokeConfigPropsSchema,
        requestSchema: AWSEventInvokeConfigRequestSchema,
        outputsSchema: AWSEventInvokeConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventInvokeConfigResource =
      createAWSEventInvokeConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
