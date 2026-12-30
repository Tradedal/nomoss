// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the event bus.",
});

const ResourceInputProperties = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ description: "Dead Letter Queue for the event bus." });

const ResourceInputProperties_1 = Schema.Struct({
  IncludeDetail: Schema.optionalKey(
    Schema.Literals(["FULL", "NONE"]).annotate({
      description:
        "Configures whether or not to include event detail, input transformer details, target properties, and target input in the applicable log messages.",
    }),
  ),
  Level: Schema.optionalKey(
    Schema.Literals(["INFO", "ERROR", "TRACE", "OFF"]).annotate({
      description:
        "Configures the log level of the EventBus and determines which log messages are sent to Ingestion Hub for delivery.",
    }),
  ),
}).annotate({
  description: "The logging configuration settings for vended logs.",
});

export type AWSEventBusProps = typeof AWSEventBusPropsSchema.Type;

export const AWSEventBusResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "eventbus",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSEventBusPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EventSourceName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.",
      }),
    ),
    Name: Schema.String.annotate({ description: "The name of the event bus." }),
    Tags: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the event bus.",
      }),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Kms Key Identifier used to encrypt events at rest in the event bus.",
      }),
    ),
    Policy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "A JSON string that describes the permission policy statement for the event bus.",
      }),
    ),
    DeadLetterConfig: Schema.optionalKey(ResourceInputProperties),
    LogConfig: Schema.optionalKey(ResourceInputProperties_1),
  }),
  AWSEventBusResourceSchema,
);

export type AWSEventBusOutputs = typeof AWSEventBusOutputsSchema.Type;

export const AWSEventBusOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the event bus.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the event bus." }),
});

export type AWSEventBusRequest = typeof AWSEventBusRequestSchema.Type;

export const AWSEventBusRequestSchema = Schema.Struct({
  EventSourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the event bus." }),
  Tags: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the event bus.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Kms Key Identifier used to encrypt events at rest in the event bus.",
    }),
  ),
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "A JSON string that describes the permission policy statement for the event bus.",
    }),
  ),
  DeadLetterConfig: Schema.optionalKey(ResourceInputProperties),
  LogConfig: Schema.optionalKey(ResourceInputProperties_1),
});

/**
 * The AWSEventBusResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventBusResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("eventbus"),
});

/**
 * The AWSEventBusResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventBusResource<
  Props = AWSEventBusProps,
> extends ResourceDeclaration<
  typeof AWSEventBusResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEventBusOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSEventBusOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventBusOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventBusOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventBusDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventBusDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventBusResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBusResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventBusResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventBusResource(fields);
}

/**
 * The AWSEventBus function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventBus = Effect.fn("AWSEventBus")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventBusProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventBusPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventBusResourceTypeSchema,
    {
      propsSchema: AWSEventBusPropsSchema,
      requestSchema: AWSEventBusRequestSchema,
      outputsSchema: AWSEventBusOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventBusResource = createAWSEventBusDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
