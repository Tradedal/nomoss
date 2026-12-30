// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSLogStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("logstream"),
});

/**
 * The AWSLogStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogStreamResource<
  Props = AWSLogStreamProps,
> extends ResourceDeclaration<
  typeof AWSLogStreamResourceTypeSchema.Type,
  Props
> {
  /**
   * The LogGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName() {
    return this.readOutput(
      "LogGroupName",
      AWSLogStreamOutputsSchema.fields.LogGroupName,
    );
  }
  /**
   * The LogStreamName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogStreamName() {
    return this.readOutput(
      "LogStreamName",
      Schema.requiredKey(AWSLogStreamOutputsSchema.fields.LogStreamName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLogStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLogStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLogStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogStreamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLogStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogStreamResource(fields);
}

/**
 * The AWSLogStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogStream = Effect.fn("AWSLogStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLogStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLogStreamPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLogStreamResourceTypeSchema,
    {
      propsSchema: AWSLogStreamPropsSchema,
      requestSchema: AWSLogStreamRequestSchema,
      outputsSchema: AWSLogStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLogStreamResource = createAWSLogStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
