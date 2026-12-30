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

const RevisionState = Schema.String.annotate({ identifier: "RevisionState" });

const RevisionError = Schema.Struct({
  attribute: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  errorCode: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  errorMessage: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "RevisionError" });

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

export type AWSWebFunctionRevisionProps =
  typeof AWSWebFunctionRevisionPropsSchema.Type;

export const AWSWebFunctionRevisionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "webfunctionrevision",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FunctionName"],
        ["Description"],
        ["KmsKeyArn"],
        ["BuildConfig"],
        ["ServiceConfig"],
      ],
    },
    primaryIdentifier: ["/properties/RevisionArn"],
  });

export const AWSWebFunctionRevisionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FunctionName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("webfunction"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ]),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_7,
      ),
    ),
    BuildConfig: ResourceInputProperties,
    ServiceConfig: ServiceConfig,
  }),
  AWSWebFunctionRevisionResourceSchema,
);

export type AWSWebFunctionRevisionOutputs =
  typeof AWSWebFunctionRevisionOutputsSchema.Type;

export const AWSWebFunctionRevisionOutputsSchema = Schema.Struct({
  FunctionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  RevisionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  RevisionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  State: RevisionState,
  StateReason: Schema.String,
  Errors: Schema.optionalKey(
    Schema.Array(RevisionError).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(50),
    ),
  ),
  CreatedAt: Schema.String.annotate({ format: "date-time" }),
});

export type AWSWebFunctionRevisionRequest =
  typeof AWSWebFunctionRevisionRequestSchema.Type;

export const AWSWebFunctionRevisionRequestSchema = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
  BuildConfig: ResourceInputProperties,
  ServiceConfig: ServiceConfig_1,
});

/**
 * The AWSWebFunctionRevisionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebFunctionRevisionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("webfunctionrevision"),
});

/**
 * The AWSWebFunctionRevisionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebFunctionRevisionResource<
  Props = AWSWebFunctionRevisionProps,
> extends ResourceDeclaration<
  typeof AWSWebFunctionRevisionResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      AWSWebFunctionRevisionOutputsSchema.fields.FunctionArn,
    );
  }
  /**
   * The RevisionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RevisionArn() {
    return this.readOutput(
      "RevisionArn",
      AWSWebFunctionRevisionOutputsSchema.fields.RevisionArn,
    );
  }
  /**
   * The RevisionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RevisionId() {
    return this.readOutput(
      "RevisionId",
      AWSWebFunctionRevisionOutputsSchema.fields.RevisionId,
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      AWSWebFunctionRevisionOutputsSchema.fields.State,
    );
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      AWSWebFunctionRevisionOutputsSchema.fields.StateReason,
    );
  }
  /**
   * The Errors getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Errors() {
    return this.readOutput(
      "Errors",
      Schema.requiredKey(AWSWebFunctionRevisionOutputsSchema.fields.Errors),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      AWSWebFunctionRevisionOutputsSchema.fields.CreatedAt,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebFunctionRevisionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSWebFunctionRevisionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWebFunctionRevisionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebFunctionRevisionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebFunctionRevisionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebFunctionRevisionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebFunctionRevisionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebFunctionRevisionResource(fields);
}

/**
 * The AWSWebFunctionRevision function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebFunctionRevision = Effect.fn("AWSWebFunctionRevision")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWebFunctionRevisionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWebFunctionRevisionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWebFunctionRevisionResourceTypeSchema,
      {
        propsSchema: AWSWebFunctionRevisionPropsSchema,
        requestSchema: AWSWebFunctionRevisionRequestSchema,
        outputsSchema: AWSWebFunctionRevisionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWebFunctionRevisionResource =
      createAWSWebFunctionRevisionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
