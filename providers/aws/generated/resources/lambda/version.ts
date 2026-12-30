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
  stableOutputsOnUpdate: ["FunctionArn", "Version"],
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
      }).check(Schema.isMaxCodePoints(256)),
    ),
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
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the Lambda function.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        resourcePattern_2,
      ),
    ]),
    ProvisionedConcurrencyConfig: Schema.optionalKey(
      ProvisionedConcurrencyConfiguration,
    ),
    RuntimePolicy: Schema.optionalKey(RuntimePolicy),
    FunctionScalingConfig: Schema.optionalKey(FunctionScalingConfig),
  }),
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

/**
 * The AWSVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("version"),
});

/**
 * The AWSVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVersionResource<
  Props = AWSVersionProps,
> extends ResourceDeclaration<typeof AWSVersionResourceTypeSchema.Type, Props> {
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      Schema.requiredKey(AWSVersionOutputsSchema.fields.FunctionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVersionOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVersionResource(fields);
}

/**
 * The AWSVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVersion = Effect.fn("AWSVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVersionPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVersionResourceTypeSchema,
    {
      propsSchema: AWSVersionPropsSchema,
      requestSchema: AWSVersionRequestSchema,
      outputsSchema: AWSVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVersionResource = createAWSVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
