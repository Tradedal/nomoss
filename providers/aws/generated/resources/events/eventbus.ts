// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSEventBusResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("eventbus"),
});

/**
 * The AWSEventBusResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSEventBusResource<
  Props = AWSEventBusProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "eventbus";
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
        service: "events",
        resource: "eventbus",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSEventBusOutputs>["Arn"] {
    const value: Required<AWSEventBusOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSEventBusOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSEventBusOutputs>["Name"] {
    const value: Required<AWSEventBusOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        AWSEventBusOutputsSchema.fields.Name,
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
  output<Name extends keyof typeof AWSEventBusOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEventBusOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSEventBusDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSEventBusDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBusResource<Props> {
  const resource: AWSEventBusResource<Props> = new AWSEventBusResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSEventBus = Effect.fn("AWSEventBus")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSEventBusProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSEventBusPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSEventBusResourceTypeSchema, {
    propsSchema: AWSEventBusPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSEventBusRequestSchema,
    outputsSchema: AWSEventBusOutputsSchema,
    props,
  });
  const resource: AWSEventBusResource = createAWSEventBusDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
