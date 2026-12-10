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
    "The Amazon Resource Names (ARN) of the topics to which you want to add the policy. You can use the ``Ref`` function to specify an ``AWS::SNS::Topic`` resource.",
});
export interface AWSTopicPolicyProps {
  readonly Topics: ResourceInputItems;
  readonly PolicyDocument:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
}
export const AWSTopicPolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sns",
    resource: "topicpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);
export const AWSTopicPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Topics: ResourceInputItems,
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "A policy document that contains permissions to add to the specified SNS topics.",
    }),
  }),
  AWSTopicPolicyResourceSchema,
);
export interface AWSTopicPolicyOutputs {
  readonly Id?: string;
}
export const AWSTopicPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSTopicPolicyRequest {
  readonly Topics: ResourceInputItems;
  readonly PolicyDocument:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
}
export const AWSTopicPolicyRequestSchema = Schema.Struct({
  Topics: ResourceInputItems,
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "A policy document that contains permissions to add to the specified SNS topics.",
  }),
});
/**
 * The AWSTopicPolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSTopicPolicyRelationshipIssues = [];
export const AWSTopicPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("topicpolicy"),
});
/**
 * The AWSTopicPolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSTopicPolicyResource<
  Props = AWSTopicPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sns";
  readonly resource: "topicpolicy";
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
        resource: "topicpolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSTopicPolicyOutputs>["Id"] {
    const value: Required<AWSTopicPolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSTopicPolicyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSTopicPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTopicPolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSTopicPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicPolicyResource<Props> {
  const resource: AWSTopicPolicyResource<Props> =
    new AWSTopicPolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSTopicPolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSTopicPolicy = Effect.fn("AWSTopicPolicy")(function* (input: {
  logicalId: string;
  props: AWSTopicPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSTopicPolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSTopicPolicyResourceTypeSchema, {
    propsSchema: AWSTopicPolicyPropsSchema,
    requestSchema: AWSTopicPolicyRequestSchema,
    outputsSchema: AWSTopicPolicyOutputsSchema,
    props,
  });
  const resource: AWSTopicPolicyResource = createAWSTopicPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
