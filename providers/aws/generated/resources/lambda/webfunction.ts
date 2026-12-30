// Generated from the native AWS SDK schemas. Do not edit.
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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([a-z0-9][a-z0-9\\.\\-]{1,61}[a-z0-9])$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z][a-z0-9]*(\\.[a-z0-9]+)*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\.\\-_/#]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:network-connector:[a-zA-Z0-9_-]+:[0-9]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^([a-z]{2,}-){2,}[0-9]$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\.:/=+\\-@]*$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\.:/=+\\-@]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-z-]*):kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
    "u",
  ),
);

const S3Object = Schema.Struct({
  bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  versionId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "S3Object" });

const CodeConfig = Schema.Struct({ s3Object: S3Object }).annotate({
  identifier: "CodeConfig",
});

const RuntimeConfig = Schema.Struct({
  runtime: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(30),
    resourcePattern_2,
  ),
}).annotate({ identifier: "RuntimeConfig" });

const ResourceInputProperties = Schema.Struct({
  codeConfig: Schema.Union([
    CodeConfig,
    Schema.Struct({
      _tag: Schema.Literal("Asset"),
      source: Schema.Union([
        Schema.Struct({
          _tag: Schema.Literal("File"),
          path: Schema.String.check(Schema.isMinLength(1)),
          preserveInternalLinks: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          _tag: Schema.Literal("Build"),
          path: Schema.String.check(Schema.isMinLength(1)),
          platform: Schema.Literals(["node", "browser", "neutral"]),
          target: Schema.String.check(Schema.isMinLength(1)),
          format: Schema.Literals(["esm", "cjs"]),
          external: Schema.Array(Schema.String),
        }),
      ]),
      digest: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
    }),
  ]),
  runtimeConfig: RuntimeConfig,
});

const EnvironmentVariables = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1)),
    ResourceOutputSchema(Schema.String.check(Schema.isMinLength(1))).annotate({
      expected: "ResourceOutput",
    }),
  ]),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(Schema.isMinLength(1), resourcePattern_3),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EnvironmentVariables",
    }),
  );

const ApplicationLogLevel = Schema.String.annotate({
  identifier: "ApplicationLogLevel",
});

const SystemLogLevel = Schema.String.annotate({ identifier: "SystemLogLevel" });

const LoggingConfig = Schema.Struct({
  logGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_4,
    ),
  ),
  applicationLogLevel: Schema.optionalKey(ApplicationLogLevel),
  systemLogLevel: Schema.optionalKey(SystemLogLevel),
}).annotate({ identifier: "LoggingConfig" });

const TelemetryConfig = Schema.Struct({
  loggingConfig: Schema.optionalKey(LoggingConfig),
}).annotate({ identifier: "TelemetryConfig" });

const ServiceConfig = Schema.Struct({
  executionRoleArn: Schema.Union([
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
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ]),
  timeoutSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(3),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  egressNetworkConnectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  maxConcurrencyPerEnvironment: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(128),
    ),
  ),
  environmentVariables: Schema.optionalKey(EnvironmentVariables),
  telemetryConfig: Schema.optionalKey(TelemetryConfig),
}).annotate({ identifier: "ServiceConfig" });

const EndpointType = Schema.String.annotate({ identifier: "EndpointType" });

const AuthType = Schema.String.annotate({ identifier: "AuthType" });

const AutoDeploymentMode = Schema.String.annotate({
  identifier: "AutoDeploymentMode",
});

const ScalingConfig = Schema.Struct({
  maxEnvironments: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
}).annotate({ identifier: "ScalingConfig" });

const ThrottleConfig = Schema.Struct({
  rateLimit: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "ThrottleConfig" });

const EndpointConfig = Schema.Struct({
  endpointName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  endpointType: EndpointType,
  authType: AuthType,
  autoDeploymentMode: Schema.optionalKey(AutoDeploymentMode),
  regions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(50),
        resourcePattern_7,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
  ),
  scalingConfig: Schema.optionalKey(ScalingConfig),
  throttleConfig: Schema.optionalKey(ThrottleConfig),
}).annotate({ identifier: "EndpointConfig" });

const Tags = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_8),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_8),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200),
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_9,
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

const FunctionState = Schema.String.annotate({ identifier: "FunctionState" });

const EnvironmentVariables_1 = Schema.Record(
  Schema.String,
  Schema.String.check(Schema.isMinLength(1)),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(Schema.isMinLength(1), resourcePattern_3),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EnvironmentVariables_1",
    }),
  );

const ServiceConfig_1 = Schema.Struct({
  executionRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  timeoutSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(3),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  egressNetworkConnectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  maxConcurrencyPerEnvironment: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(128),
    ),
  ),
  environmentVariables: Schema.optionalKey(EnvironmentVariables_1),
  telemetryConfig: Schema.optionalKey(TelemetryConfig),
}).annotate({ identifier: "ServiceConfig_1" });

const Tags_1 = Schema.Record(
  Schema.String,
  Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_8),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200),
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_9,
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags_1",
  }),
);

export type AWSWebFunctionProps = typeof AWSWebFunctionPropsSchema.Type;

export const AWSWebFunctionResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "lambda",
    resource: "webfunction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FunctionName"], ["RevisionConfig"], ["EndpointConfig"]],
    },
    stableOutputsOnUpdate: ["FunctionArn"],
    primaryIdentifier: ["/properties/FunctionArn"],
  },
);

export const AWSWebFunctionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
    RevisionConfig: Schema.optionalKey(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(256)),
        ),
        kmsKeyArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(20),
            Schema.isMaxCodePoints(2048),
            resourcePattern_10,
          ),
        ),
        buildConfig: ResourceInputProperties,
        serviceConfig: ServiceConfig,
      }),
    ),
    EndpointConfig: Schema.optionalKey(EndpointConfig),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSWebFunctionResourceSchema,
);

export type AWSWebFunctionOutputs = typeof AWSWebFunctionOutputsSchema.Type;

export const AWSWebFunctionOutputsSchema = Schema.Struct({
  FunctionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  State: FunctionState,
  StateReason: Schema.String,
  CreatedAt: Schema.String.annotate({ format: "date-time" }),
  UpdatedAt: Schema.String.annotate({ format: "date-time" }),
});

export type AWSWebFunctionRequest = typeof AWSWebFunctionRequestSchema.Type;

export const AWSWebFunctionRequestSchema = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  RevisionConfig: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(256)),
      ),
      kmsKeyArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(2048),
          resourcePattern_10,
        ),
      ),
      buildConfig: ResourceInputProperties,
      serviceConfig: ServiceConfig_1,
    }),
  ),
  EndpointConfig: Schema.optionalKey(EndpointConfig),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSWebFunctionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("webfunction"),
});

/**
 * The AWSWebFunctionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebFunctionResource<
  Props = AWSWebFunctionProps,
> extends ResourceDeclaration<
  typeof AWSWebFunctionResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      AWSWebFunctionOutputsSchema.fields.FunctionArn,
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput("State", AWSWebFunctionOutputsSchema.fields.State);
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      AWSWebFunctionOutputsSchema.fields.StateReason,
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      AWSWebFunctionOutputsSchema.fields.CreatedAt,
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      AWSWebFunctionOutputsSchema.fields.UpdatedAt,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebFunctionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWebFunctionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebFunctionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebFunctionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebFunctionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebFunctionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebFunctionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebFunctionResource(fields);
}

/**
 * The AWSWebFunction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebFunction = Effect.fn("AWSWebFunction")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebFunctionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebFunctionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebFunctionResourceTypeSchema,
    {
      propsSchema: AWSWebFunctionPropsSchema,
      requestSchema: AWSWebFunctionRequestSchema,
      outputsSchema: AWSWebFunctionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebFunctionResource = createAWSWebFunctionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
