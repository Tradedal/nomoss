// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const ProvisionedConcurrencyConfiguration = Schema.Struct({
  ProvisionedConcurrentExecutions: Schema.Number.annotate({
    description:
      "The amount of provisioned concurrency to allocate for the version.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "A provisioned concurrency configuration for a function's version.",
  identifier: "ProvisionedConcurrencyConfiguration",
});

const RuntimePolicy = Schema.Struct({
  RuntimeVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the runtime the function is configured to use. If the runtime update mode is manual, the ARN is returned, otherwise null is returned.",
    }).check(
      Schema.isMinCodePoints(26),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  UpdateRuntimeOn: Schema.String.annotate({
    description: "The runtime update mode.",
  }),
}).annotate({
  description: "Runtime Management Config of a function.",
  identifier: "RuntimePolicy",
});

const FunctionScalingConfig = Schema.Struct({
  MinExecutionEnvironments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of execution environments to maintain for the function.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  MaxExecutionEnvironments: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of execution environments that can be provisioned for the function.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description:
    "Configuration that defines the scaling behavior for a Lambda Managed Instances function, including the minimum and maximum number of execution environments that can be provisioned.",
  identifier: "FunctionScalingConfig",
});

const ResourceInputProperties = Schema.Struct({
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
    }).check(Schema.isMaxCodePoints(256)),
  ),
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(140),
    resourcePattern_2,
  ),
  ProvisionedConcurrencyConfig: Schema.optionalKey(
    ProvisionedConcurrencyConfiguration,
  ),
  RuntimePolicy: Schema.optionalKey(RuntimePolicy),
  FunctionScalingConfig: Schema.optionalKey(FunctionScalingConfig),
});

export type AWSVersionProps = typeof AWSVersionPropsSchema.Type;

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
  ResourceInputProperties,
  AWSVersionResourceSchema,
);

export type AWSVersionOutputs = typeof AWSVersionOutputsSchema.Type;

export const AWSVersionOutputsSchema = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The version number." }),
  ),
  FunctionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the version." }).check(
      resourcePattern_2,
    ),
  ),
});

export type AWSVersionRequest = typeof AWSVersionRequestSchema.Type;

export const AWSVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSVersionRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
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
 * The AWSVersionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Version getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The FunctionArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSVersionOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVersionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVersionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSVersion = Effect.fn("AWSVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSVersionPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSVersionResourceTypeSchema, {
    propsSchema: AWSVersionPropsSchema,
    retainOnDelete: input.retainOnDelete,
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
