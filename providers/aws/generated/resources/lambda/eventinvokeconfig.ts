// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface OnFailure {
  readonly Destination:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
}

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
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  ]),
}).annotate({
  description: "The destination configuration for failed invocations.",
  identifier: "OnFailure",
});

interface OnSuccess {
  readonly Destination:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
}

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
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(350).annotate({
          expected: "a string with at most 350 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  ]),
}).annotate({
  description: "The destination configuration for successful invocations.",
  identifier: "OnSuccess",
});

interface DestinationConfig {
  readonly OnFailure?: OnFailure;
  readonly OnSuccess?: OnSuccess;
}

const DestinationConfig = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure),
  OnSuccess: Schema.optionalKey(OnSuccess),
}).annotate({
  description:
    "A destination for events after they have been sent to a function for processing.",
  identifier: "DestinationConfig",
});

interface OnFailure_1 {
  readonly Destination: string;
}

const OnFailure_1 = Schema.Struct({
  Destination: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination resource.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(350).annotate({
        expected: "a string with at most 350 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
      }),
    ),
}).annotate({
  description: "The destination configuration for failed invocations.",
  identifier: "OnFailure_1",
});

interface OnSuccess_1 {
  readonly Destination: string;
}

const OnSuccess_1 = Schema.Struct({
  Destination: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination resource.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(350).annotate({
        expected: "a string with at most 350 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]+(-[a-z]+)+-\\d{1})?:(\\d{12})?:(.*)",
      }),
    ),
}).annotate({
  description: "The destination configuration for successful invocations.",
  identifier: "OnSuccess_1",
});

interface DestinationConfig_1 {
  readonly OnFailure?: OnFailure_1;
  readonly OnSuccess?: OnSuccess_1;
}

const DestinationConfig_1 = Schema.Struct({
  OnFailure: Schema.optionalKey(OnFailure_1),
  OnSuccess: Schema.optionalKey(OnSuccess_1),
}).annotate({
  description:
    "A destination for events after they have been sent to a function for processing.",
  identifier: "DestinationConfig_1",
});

export interface AWSEventInvokeConfigProps {
  readonly DestinationConfig?: DestinationConfig;
  readonly FunctionName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly MaximumEventAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly Qualifier:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
}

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
      }).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
        }),
      ),
    ]),
    MaximumEventAgeInSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum age of a request that Lambda sends to a function for processing.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(21600).annotate({
            expected: "a value less than or equal to 21600",
          }),
        ),
    ),
    MaximumRetryAttempts: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of times to retry when the function returns an error.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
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
      }).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
        }),
      ),
    ]),
  }),
  AWSEventInvokeConfigResourceSchema,
);

export interface AWSEventInvokeConfigOutputs {
  readonly FunctionName: string;
  readonly Qualifier: string;
}

export const AWSEventInvokeConfigOutputsSchema = Schema.Struct({
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
    }),
  ),
  Qualifier: Schema.String.annotate({
    description: "The identifier of a version or alias.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
    }),
  ),
});

export interface AWSEventInvokeConfigRequest {
  readonly DestinationConfig?: DestinationConfig_1;
  readonly FunctionName: string;
  readonly MaximumEventAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly Qualifier: string;
}

export const AWSEventInvokeConfigRequestSchema = Schema.Struct({
  DestinationConfig: Schema.optionalKey(DestinationConfig_1),
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]+(-[a-z]+)+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
    }),
  ),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum age of a request that Lambda sends to a function for processing.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of times to retry when the function returns an error.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2).annotate({
          expected: "a value less than or equal to 2",
        }),
      ),
  ),
  Qualifier: Schema.String.annotate({
    description: "The identifier of a version or alias.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9$_-]{1,129}$",
    }),
  ),
});

/**
 * The AWSEventInvokeConfigRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEventInvokeConfigRelationshipIssues = [];

export const AWSEventInvokeConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("eventinvokeconfig"),
});

/**
 * The AWSEventInvokeConfigResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSEventInvokeConfig resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEventInvokeConfig = Effect.fn("AWSEventInvokeConfig")(
  function* (input: { logicalId: string; props: AWSEventInvokeConfigProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSEventInvokeConfigPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSEventInvokeConfigResourceTypeSchema, {
      propsSchema: AWSEventInvokeConfigPropsSchema,
      requestSchema: AWSEventInvokeConfigRequestSchema,
      outputsSchema: AWSEventInvokeConfigOutputsSchema,
      props,
    });

    const resource: AWSEventInvokeConfigResource =
      createAWSEventInvokeConfigDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
