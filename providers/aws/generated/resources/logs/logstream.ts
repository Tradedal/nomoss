// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSLogStreamProps = typeof AWSLogStreamPropsSchema.Type;

export const AWSLogStreamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "logs",
  resource: "logstream",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LogGroupName"], ["LogStreamName"]],
  },
  primaryIdentifier: ["/properties/LogGroupName", "/properties/LogStreamName"],
});

export const AWSLogStreamPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LogStreamName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the log stream. The name must be unique wihtin the log group.",
      }),
    ),
    LogGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the log group where the log stream is created.",
      }),
    ]),
  }),
  AWSLogStreamResourceSchema,
);

export type AWSLogStreamOutputs = typeof AWSLogStreamOutputsSchema.Type;

export const AWSLogStreamOutputsSchema = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description: "The name of the log group where the log stream is created.",
  }),
  LogStreamName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log stream. The name must be unique wihtin the log group.",
    }),
  ),
});

export type AWSLogStreamRequest = typeof AWSLogStreamRequestSchema.Type;

export const AWSLogStreamRequestSchema = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log stream. The name must be unique wihtin the log group.",
    }),
  ),
  LogGroupName: Schema.String.annotate({
    description: "The name of the log group where the log stream is created.",
  }),
});

export const AWSLogStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("logstream"),
});

/**
 * The AWSLogStreamResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSLogStreamResource<
  Props = AWSLogStreamProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "logstream";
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
        service: "logs",
        resource: "logstream",
      },
    });
  }
  /**
   * The LogGroupName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LogGroupName(): Required<AWSLogStreamOutputs>["LogGroupName"] {
    const value: Required<AWSLogStreamOutputs>["LogGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogGroupName",
        AWSLogStreamOutputsSchema.fields.LogGroupName,
      );
    return value;
  }
  /**
   * The LogStreamName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LogStreamName(): Required<AWSLogStreamOutputs>["LogStreamName"] {
    const value: Required<AWSLogStreamOutputs>["LogStreamName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogStreamName",
        Schema.requiredKey(AWSLogStreamOutputsSchema.fields.LogStreamName),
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
  output<Name extends keyof typeof AWSLogStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSLogStreamOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSLogStreamDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSLogStreamDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogStreamResource<Props> {
  const resource: AWSLogStreamResource<Props> = new AWSLogStreamResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSLogStream = Effect.fn("AWSLogStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSLogStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSLogStreamPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSLogStreamResourceTypeSchema, {
    propsSchema: AWSLogStreamPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSLogStreamRequestSchema,
    outputsSchema: AWSLogStreamOutputsSchema,
    props,
  });
  const resource: AWSLogStreamResource = createAWSLogStreamDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
