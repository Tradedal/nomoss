// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
export interface AWSQueueInlinePolicyProps {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly Queue:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | string;
}
export const AWSQueueInlinePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sqs",
    resource: "queueinlinepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Queue"]],
    },
    primaryIdentifier: ["/properties/Queue"],
  });
export const AWSQueueInlinePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document that contains permissions to add to the specified SQS queue",
    }),
    Queue: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["QueueUrl"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The URL of the SQS queue." }),
    ]),
  }),
  AWSQueueInlinePolicyResourceSchema,
);
export interface AWSQueueInlinePolicyOutputs {
  readonly Queue: string;
}
export const AWSQueueInlinePolicyOutputsSchema = Schema.Struct({
  Queue: Schema.String.annotate({ description: "The URL of the SQS queue." }),
});
export interface AWSQueueInlinePolicyRequest {
  readonly PolicyDocument: {
    readonly [x: string]: Schema.Json;
  };
  readonly Queue: string;
}
export const AWSQueueInlinePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document that contains permissions to add to the specified SQS queue",
  }),
  Queue: Schema.String.annotate({ description: "The URL of the SQS queue." }),
});
/**
 * The AWSQueueInlinePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSQueueInlinePolicyRelationshipIssues = [];
export const AWSQueueInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sqs"),
  resource: Schema.Literal("queueinlinepolicy"),
});
/**
 * The AWSQueueInlinePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSQueueInlinePolicyResource<
  Props = AWSQueueInlinePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sqs";
  readonly resource: "queueinlinepolicy";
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
        service: "sqs",
        resource: "queueinlinepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Queue(): Required<AWSQueueInlinePolicyOutputs>["Queue"] {
    const value: Required<AWSQueueInlinePolicyOutputs>["Queue"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Queue",
        AWSQueueInlinePolicyOutputsSchema.fields.Queue,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSQueueInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSQueueInlinePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSQueueInlinePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueInlinePolicyResource<Props> {
  const resource: AWSQueueInlinePolicyResource<Props> =
    new AWSQueueInlinePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSQueueInlinePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSQueueInlinePolicy = Effect.fn("AWSQueueInlinePolicy")(
  function* (input: { logicalId: string; props: AWSQueueInlinePolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSQueueInlinePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSQueueInlinePolicyResourceTypeSchema, {
      propsSchema: AWSQueueInlinePolicyPropsSchema,
      requestSchema: AWSQueueInlinePolicyRequestSchema,
      outputsSchema: AWSQueueInlinePolicyOutputsSchema,
      props,
    });
    const resource: AWSQueueInlinePolicyResource =
      createAWSQueueInlinePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
