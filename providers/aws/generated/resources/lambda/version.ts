// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface ProvisionedConcurrencyConfiguration {
  readonly ProvisionedConcurrentExecutions: number;
}

const ProvisionedConcurrencyConfiguration = Schema.Struct({
  ProvisionedConcurrentExecutions: Schema.Number.annotate({
    description:
      "The amount of provisioned concurrency to allocate for the version.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "A provisioned concurrency configuration for a function's version.",
  identifier: "ProvisionedConcurrencyConfiguration",
});

interface RuntimePolicy {
  readonly RuntimeVersionArn?: string;
  readonly UpdateRuntimeOn: string;
}

const RuntimePolicy = Schema.Struct({
  RuntimeVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the runtime the function is configured to use. If the runtime update mode is manual, the ARN is returned, otherwise null is returned.",
    })
      .check(
        Schema.isMinCodePoints(26).annotate({
          expected: "a string with at least 26 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+$",
        }),
      ),
  ),
  UpdateRuntimeOn: Schema.String.annotate({
    description: "The runtime update mode.",
  }),
}).annotate({
  description: "Runtime Management Config of a function.",
  identifier: "RuntimePolicy",
});

interface FunctionScalingConfig {
  readonly MinExecutionEnvironments?: number;
  readonly MaxExecutionEnvironments?: number;
}

const FunctionScalingConfig = Schema.Struct({
  MinExecutionEnvironments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of execution environments to maintain for the function.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxExecutionEnvironments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of execution environments that can be provisioned for the function.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({
  description:
    "Configuration that defines the scaling behavior for a Lambda Managed Instances function, including the minimum and maximum number of execution environments that can be provisioned.",
  identifier: "FunctionScalingConfig",
});

export interface AWSVersionProps {
  readonly CodeSha256?: string;
  readonly Description?: string;
  readonly FunctionName: string;
  readonly ProvisionedConcurrencyConfig?: ProvisionedConcurrencyConfiguration;
  readonly RuntimePolicy?: RuntimePolicy;
  readonly FunctionScalingConfig?: FunctionScalingConfig;
}

export const AWSVersionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lambda",
  resource: "version",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["FunctionName"],
      ["Description"],
      ["CodeSha256"],
      ["ProvisionedConcurrencyConfig"],
      ["RuntimePolicy"],
    ],
  },
  primaryIdentifier: ["/properties/FunctionArn"],
});

export const AWSVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CodeSha256: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. Updates are not supported for this property.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description for the version to override the description in the function configuration. Updates are not supported for this property.",
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
    FunctionName: Schema.String.annotate({
      description: "The name of the Lambda function.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
        }),
      ),
    ProvisionedConcurrencyConfig: Schema.optionalKey(
      ProvisionedConcurrencyConfiguration,
    ),
    RuntimePolicy: Schema.optionalKey(RuntimePolicy),
    FunctionScalingConfig: Schema.optionalKey(FunctionScalingConfig),
  }),
  AWSVersionResourceSchema,
);

export interface AWSVersionOutputs {
  readonly Version?: string;
  readonly FunctionArn?: string;
}

export const AWSVersionOutputsSchema = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The version number." }),
  ),
  FunctionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the version." }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  ),
});

export interface AWSVersionRequest {
  readonly CodeSha256?: string;
  readonly Description?: string;
  readonly FunctionName: string;
  readonly ProvisionedConcurrencyConfig?: ProvisionedConcurrencyConfiguration;
  readonly RuntimePolicy?: RuntimePolicy;
  readonly FunctionScalingConfig?: FunctionScalingConfig;
}

export const AWSVersionRequestSchema = Schema.Struct({
  CodeSha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. Updates are not supported for this property.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description for the version to override the description in the function configuration. Updates are not supported for this property.",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  ProvisionedConcurrencyConfig: Schema.optionalKey(
    ProvisionedConcurrencyConfiguration,
  ),
  RuntimePolicy: Schema.optionalKey(RuntimePolicy),
  FunctionScalingConfig: Schema.optionalKey(FunctionScalingConfig),
});

/**
 * The AWSVersionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVersionRelationshipIssues = [
  {
    propertyPath: ["FunctionName"],
    sourceType: "AWS::Lambda::Function",
    sourceProperties: [["FunctionName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("version"),
});

/**
 * The AWSVersionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSVersionResource<
  Props = AWSVersionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "version";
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
        resource: "version",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Version(): Required<AWSVersionOutputs>["Version"] {
    const value: Required<AWSVersionOutputs>["Version"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Version",
        Schema.requiredKey(AWSVersionOutputsSchema.fields.Version),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn(): Required<AWSVersionOutputs>["FunctionArn"] {
    const value: Required<AWSVersionOutputs>["FunctionArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FunctionArn",
        Schema.requiredKey(AWSVersionOutputsSchema.fields.FunctionArn),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSVersionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVersionResource<Props> {
  const resource: AWSVersionResource<Props> = new AWSVersionResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSVersion resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVersion = Effect.fn("AWSVersion")(function* (input: {
  logicalId: string;
  props: AWSVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSVersionPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSVersionResourceTypeSchema, {
    propsSchema: AWSVersionPropsSchema,
    requestSchema: AWSVersionRequestSchema,
    outputsSchema: AWSVersionOutputsSchema,
    props,
  });

  const resource: AWSVersionResource = createAWSVersionDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
