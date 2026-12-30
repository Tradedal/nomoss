// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-/.#]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^:*]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::[0-9]{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]+:lambda:[a-z0-9-]*:[a-z0-9]*:microvm-image:.+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z-]*:kms:[a-z0-9-]+:[0-9]{12}:(key|alias)\\/[a-zA-Z0-9:/_-]+|alias\\/[a-zA-Z0-9:/_-]+|[a-zA-Z0-9-]+)$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
).check(Schema.isMaxLength(10));

const IdlePolicy = Schema.Struct({
  maxIdleDurationSeconds: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(60),
  ),
  suspendedDurationSeconds: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
  ),
  autoResumeEnabled: Schema.Boolean,
}).annotate({ identifier: "IdlePolicy" });

const LoggingDisabled = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({ identifier: "LoggingDisabled" });

const CloudWatchLogging = Schema.Struct({
  logGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  logStream: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "CloudWatchLogging" });

const ResourceInputProperties = Schema.Struct({
  cloudWatch: CloudWatchLogging,
}).annotate({ title: "cloudWatch" });

const Logging = Schema.Union([
  Schema.Struct({ disabled: LoggingDisabled }).annotate({ title: "disabled" }),
  ResourceInputProperties,
]).annotate({ identifier: "Logging" });

const MicrovmState = Schema.String.annotate({ identifier: "MicrovmState" });

const LoggingDisabled_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "LoggingDisabled_1" });

const Logging_1 = Schema.Union([
  Schema.Struct({ disabled: LoggingDisabled_1 }).annotate({
    title: "disabled",
  }),
  ResourceInputProperties,
]).annotate({ identifier: "Logging_1" });

export type AWSMicrovmProps = typeof AWSMicrovmPropsSchema.Type;

export const AWSMicrovmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lambda",
  resource: "microvm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["IngressNetworkConnectors"],
      ["EgressNetworkConnectors"],
      ["ImageIdentifier"],
      ["ImageVersion"],
      ["ExecutionRoleArn"],
      ["IdlePolicy"],
      ["Logging"],
      ["KmsKeyIdentifier"],
      ["RunHookPayload"],
      ["MaximumDurationInSeconds"],
    ],
  },
  primaryIdentifier: ["/properties/MicrovmId"],
});

export const AWSMicrovmPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IngressNetworkConnectors: Schema.optionalKey(ResourceInputItems),
    EgressNetworkConnectors: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("lambda"),
                resource: Schema.Literal("networkconnector"),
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
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ]),
      ).check(Schema.isMaxLength(10)),
    ),
    ImageIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("microvmimage"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ImageArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ]),
    ImageVersion: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("microvmimage"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["LatestActiveImageVersion"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
          resourcePattern_3,
        ),
      ]),
    ),
    ExecutionRoleArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_4,
      ),
    ),
    IdlePolicy: Schema.optionalKey(IdlePolicy),
    Logging: Schema.optionalKey(Logging),
    RunHookPayload: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }).check(
        Schema.isMaxCodePoints(4096),
      ),
    ),
    MaximumDurationInSeconds: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(28800),
      ),
    ),
  }),
  AWSMicrovmResourceSchema,
);

export type AWSMicrovmOutputs = typeof AWSMicrovmOutputsSchema.Type;

export const AWSMicrovmOutputsSchema = Schema.Struct({
  MicrovmId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  State: MicrovmState,
  Endpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  ImageArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  StartedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite(),
  ),
  TerminatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
  ),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
});

export type AWSMicrovmRequest = typeof AWSMicrovmRequestSchema.Type;

export const AWSMicrovmRequestSchema = Schema.Struct({
  IngressNetworkConnectors: Schema.optionalKey(ResourceInputItems),
  EgressNetworkConnectors: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).check(Schema.isMaxLength(10)),
  ),
  ImageIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ImageVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  IdlePolicy: Schema.optionalKey(IdlePolicy),
  Logging: Schema.optionalKey(Logging_1),
  RunHookPayload: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMaxCodePoints(4096),
    ),
  ),
  MaximumDurationInSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
});

/**
 * The AWSMicrovmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMicrovmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("microvm"),
});

/**
 * The AWSMicrovmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMicrovmResource<
  Props = AWSMicrovmProps,
> extends ResourceDeclaration<typeof AWSMicrovmResourceTypeSchema.Type, Props> {
  /**
   * The MicrovmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MicrovmId() {
    return this.readOutput(
      "MicrovmId",
      AWSMicrovmOutputsSchema.fields.MicrovmId,
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput("State", AWSMicrovmOutputsSchema.fields.State);
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput("Endpoint", AWSMicrovmOutputsSchema.fields.Endpoint);
  }
  /**
   * The ImageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageArn() {
    return this.readOutput("ImageArn", AWSMicrovmOutputsSchema.fields.ImageArn);
  }
  /**
   * The StartedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StartedAt() {
    return this.readOutput(
      "StartedAt",
      AWSMicrovmOutputsSchema.fields.StartedAt,
    );
  }
  /**
   * The TerminatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminatedAt() {
    return this.readOutput(
      "TerminatedAt",
      Schema.requiredKey(AWSMicrovmOutputsSchema.fields.TerminatedAt),
    );
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      Schema.requiredKey(AWSMicrovmOutputsSchema.fields.StateReason),
    );
  }
  /**
   * The KmsKeyIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KmsKeyIdentifier() {
    return this.readOutput(
      "KmsKeyIdentifier",
      Schema.requiredKey(AWSMicrovmOutputsSchema.fields.KmsKeyIdentifier),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMicrovmOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMicrovmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMicrovmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMicrovmDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMicrovmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMicrovmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMicrovmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMicrovmResource(fields);
}

/**
 * The AWSMicrovm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMicrovm = Effect.fn("AWSMicrovm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMicrovmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMicrovmPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMicrovmResourceTypeSchema,
    {
      propsSchema: AWSMicrovmPropsSchema,
      requestSchema: AWSMicrovmRequestSchema,
      outputsSchema: AWSMicrovmOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMicrovmResource = createAWSMicrovmDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
