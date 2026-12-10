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
export interface AWSTopicInlinePolicyProps {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly TopicArn: string;
}
export const AWSTopicInlinePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sns",
    resource: "topicinlinepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TopicArn"]],
    },
    primaryIdentifier: ["/properties/TopicArn"],
  });
export const AWSTopicInlinePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document that contains permissions to add to the specified SNS topics.",
    }),
    TopicArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
    }),
  }),
  AWSTopicInlinePolicyResourceSchema,
);
export interface AWSTopicInlinePolicyOutputs {
  readonly TopicArn: string;
}
export const AWSTopicInlinePolicyOutputsSchema = Schema.Struct({
  TopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
  }),
});
export interface AWSTopicInlinePolicyRequest {
  readonly PolicyDocument: {
    readonly [x: string]: Schema.Json;
  };
  readonly TopicArn: string;
}
export const AWSTopicInlinePolicyRequestSchema = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document that contains permissions to add to the specified SNS topics.",
  }),
  TopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the topic to which you want to add the policy.",
  }),
});
/**
 * The AWSTopicInlinePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSTopicInlinePolicyRelationshipIssues = [];
export const AWSTopicInlinePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("topicinlinepolicy"),
});
/**
 * The AWSTopicInlinePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSTopicInlinePolicyResource<
  Props = AWSTopicInlinePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sns";
  readonly resource: "topicinlinepolicy";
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
        service: "sns",
        resource: "topicinlinepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get TopicArn(): Required<AWSTopicInlinePolicyOutputs>["TopicArn"] {
    const value: Required<AWSTopicInlinePolicyOutputs>["TopicArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TopicArn",
        AWSTopicInlinePolicyOutputsSchema.fields.TopicArn,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSTopicInlinePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTopicInlinePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSTopicInlinePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicInlinePolicyResource<Props> {
  const resource: AWSTopicInlinePolicyResource<Props> =
    new AWSTopicInlinePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSTopicInlinePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSTopicInlinePolicy = Effect.fn("AWSTopicInlinePolicy")(
  function* (input: { logicalId: string; props: AWSTopicInlinePolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSTopicInlinePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSTopicInlinePolicyResourceTypeSchema, {
      propsSchema: AWSTopicInlinePolicyPropsSchema,
      requestSchema: AWSTopicInlinePolicyRequestSchema,
      outputsSchema: AWSTopicInlinePolicyOutputsSchema,
      props,
    });
    const resource: AWSTopicInlinePolicyResource =
      createAWSTopicInlinePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
