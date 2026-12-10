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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The URLs of the queues to which you want to add the policy. You can use the ``Ref`` function to specify an ``AWS::SQS::Queue`` resource.",
});
export interface AWSQueuePolicyProps {
  readonly PolicyDocument:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly Queues: ResourceInputItems;
}
export const AWSQueuePolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sqs",
    resource: "queuepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);
export const AWSQueuePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "A policy document that contains the permissions for the specified SQS queues. For more information about SQS policies, see [Using custom policies with the access policy language](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-creating-custom-policies.html) in the *Developer Guide*.",
    }),
    Queues: ResourceInputItems,
  }),
  AWSQueuePolicyResourceSchema,
);
export interface AWSQueuePolicyOutputs {
  readonly Id?: string;
}
export const AWSQueuePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSQueuePolicyRequest {
  readonly PolicyDocument:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly Queues: ResourceInputItems;
}
export const AWSQueuePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "A policy document that contains the permissions for the specified SQS queues. For more information about SQS policies, see [Using custom policies with the access policy language](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-creating-custom-policies.html) in the *Developer Guide*.",
  }),
  Queues: ResourceInputItems,
});
/**
 * The AWSQueuePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSQueuePolicyRelationshipIssues = [];
export const AWSQueuePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sqs"),
  resource: Schema.Literal("queuepolicy"),
});
/**
 * The AWSQueuePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSQueuePolicyResource<
  Props = AWSQueuePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sqs";
  readonly resource: "queuepolicy";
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
        resource: "queuepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSQueuePolicyOutputs>["Id"] {
    const value: Required<AWSQueuePolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSQueuePolicyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSQueuePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSQueuePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSQueuePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueuePolicyResource<Props> {
  const resource: AWSQueuePolicyResource<Props> =
    new AWSQueuePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSQueuePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSQueuePolicy = Effect.fn("AWSQueuePolicy")(function* (input: {
  logicalId: string;
  props: AWSQueuePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSQueuePolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSQueuePolicyResourceTypeSchema, {
    propsSchema: AWSQueuePolicyPropsSchema,
    requestSchema: AWSQueuePolicyRequestSchema,
    outputsSchema: AWSQueuePolicyOutputsSchema,
    props,
  });
  const resource: AWSQueuePolicyResource = createAWSQueuePolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
