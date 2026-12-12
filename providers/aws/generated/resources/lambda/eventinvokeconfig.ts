// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSEventInvokeConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("eventinvokeconfig"),
});

/**
 * The AWSEventInvokeConfigResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSEventInvokeConfigResource<
  Props = AWSEventInvokeConfigProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "eventinvokeconfig";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "lambda",
        resource: "eventinvokeconfig",
      },
    });
  }
  /**
   * The FunctionName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get FunctionName(): Required<AWSEventInvokeConfigOutputs>["FunctionName"] {
    const value: Required<AWSEventInvokeConfigOutputs>["FunctionName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FunctionName",
        AWSEventInvokeConfigOutputsSchema.fields.FunctionName,
      );
    return value;
  }
  /**
   * The Qualifier getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Qualifier(): Required<AWSEventInvokeConfigOutputs>["Qualifier"] {
    const value: Required<AWSEventInvokeConfigOutputs>["Qualifier"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Qualifier",
        AWSEventInvokeConfigOutputsSchema.fields.Qualifier,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSEventInvokeConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEventInvokeConfigOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSEventInvokeConfigDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSEventInvokeConfigDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventInvokeConfigResource<Props> {
  const resource: AWSEventInvokeConfigResource<Props> =
    new AWSEventInvokeConfigResource<Props>(key, props, binding);
  return resource;
}

export const AWSEventInvokeConfig = Effect.fn("AWSEventInvokeConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSEventInvokeConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSEventInvokeConfigPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSEventInvokeConfigResourceTypeSchema, {
      propsSchema: AWSEventInvokeConfigPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSEventInvokeConfigRequestSchema,
      outputsSchema: AWSEventInvokeConfigOutputsSchema,
      props,
    });
    const resource: AWSEventInvokeConfigResource =
      createAWSEventInvokeConfigDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
