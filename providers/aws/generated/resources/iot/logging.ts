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
  new globalThis.RegExp("^(?!aws\\/)[a-zA-Z0-9_\\-/.#]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "ERROR",
  "WARN",
  "INFO",
  "DEBUG",
  "DISABLED",
]).annotate({
  description:
    "The log level to use. Valid values are: ERROR, WARN, INFO, DEBUG, or DISABLED.",
});

const EventConfiguration = Schema.Struct({
  EventType: Schema.String.annotate({
    description:
      "The type of event to log. These include event types like Connect, Publish, and Disconnect.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  LogLevel: Schema.optionalKey(
    Schema.Literals(["ERROR", "WARN", "INFO", "DEBUG", "DISABLED"]).annotate({
      description:
        "The logging level for the specified event type. Determines the verbosity of log messages generated for this event type.",
    }),
  ),
  LogDestination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "CloudWatch Log Group for event-based logging. Specifies where log events should be sent. The log destination for event-based logging overrides default Log Group for the specified event type and applies to all resources associated with that event.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "Configuration for event-based logging that specifies which event types to log and their logging settings. Used for account-level logging overrides.",
  identifier: "EventConfiguration",
});

const ResourceInputItems = Schema.Array(EventConfiguration).annotate({
  description:
    "Configurations for event-based logging that specifies which event types to log and their logging settings. Overrides account-level logging for the specified event",
});

export type AWSLoggingProps = typeof AWSLoggingPropsSchema.Type;

export const AWSLoggingResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "logging",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AccountId"]],
  },
  primaryIdentifier: ["/properties/AccountId"],
});

export const AWSLoggingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccountId: Schema.String.annotate({
      description:
        "Your 12-digit account ID (used as the primary identifier for the CloudFormation resource).",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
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
          "The ARN of the role that allows IoT to write to Cloudwatch logs.",
      }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
    ]),
    DefaultLogLevel: ResourceInputAlternatives,
    EventConfigurations: Schema.optionalKey(ResourceInputItems),
  }),
  AWSLoggingResourceSchema,
);

export type AWSLoggingOutputs = typeof AWSLoggingOutputsSchema.Type;

export const AWSLoggingOutputsSchema = Schema.Struct({
  AccountId: Schema.String.annotate({
    description:
      "Your 12-digit account ID (used as the primary identifier for the CloudFormation resource).",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_2,
  ),
});

export type AWSLoggingRequest = typeof AWSLoggingRequestSchema.Type;

export const AWSLoggingRequestSchema = Schema.Struct({
  AccountId: Schema.String.annotate({
    description:
      "Your 12-digit account ID (used as the primary identifier for the CloudFormation resource).",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_2,
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that allows IoT to write to Cloudwatch logs.",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  DefaultLogLevel: ResourceInputAlternatives,
  EventConfigurations: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSLoggingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("logging"),
});

/**
 * The AWSLoggingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggingResource<
  Props = AWSLoggingProps,
> extends ResourceDeclaration<typeof AWSLoggingResourceTypeSchema.Type, Props> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSLoggingOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoggingOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLoggingOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLoggingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggingResource(fields);
}

/**
 * The AWSLogging function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogging = Effect.fn("AWSLogging")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLoggingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLoggingPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLoggingResourceTypeSchema,
    {
      propsSchema: AWSLoggingPropsSchema,
      requestSchema: AWSLoggingRequestSchema,
      outputsSchema: AWSLoggingOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLoggingResource = createAWSLoggingDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
