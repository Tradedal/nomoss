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
export interface AWSResourcePolicyProps {
  readonly ResourceArn: string;
  readonly Policy:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
}
export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/PolicyId", "/properties/ResourceArn"],
  });
export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.String.annotate({
      description: "Arn of OpsItemGroup etc.",
    }),
    Policy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({ description: "Actual policy statement." }),
  }),
  AWSResourcePolicyResourceSchema,
);
export interface AWSResourcePolicyOutputs {
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
  readonly ResourceArn: string;
}
export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  PolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "An unique identifier within the policies of a resource. ",
    }),
  ),
  PolicyHash: Schema.optionalKey(
    Schema.String.annotate({
      description: "A snapshot identifier for the policy over time.",
    }),
  ),
  ResourceArn: Schema.String.annotate({
    description: "Arn of OpsItemGroup etc.",
  }),
});
export interface AWSResourcePolicyRequest {
  readonly ResourceArn: string;
  readonly Policy:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
}
export const AWSResourcePolicyRequestSchema = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description: "Arn of OpsItemGroup etc.",
  }),
  Policy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({ description: "Actual policy statement." }),
});
/**
 * The AWSResourcePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourcePolicyRelationshipIssues = [];
export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("resourcepolicy"),
});
/**
 * The AWSResourcePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSResourcePolicyResource<
  Props = AWSResourcePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "resourcepolicy";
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
        service: "ssm",
        resource: "resourcepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PolicyId(): Required<AWSResourcePolicyOutputs>["PolicyId"] {
    const value: Required<AWSResourcePolicyOutputs>["PolicyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyId",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.PolicyId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PolicyHash(): Required<AWSResourcePolicyOutputs>["PolicyHash"] {
    const value: Required<AWSResourcePolicyOutputs>["PolicyHash"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyHash",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.PolicyHash),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn(): Required<AWSResourcePolicyOutputs>["ResourceArn"] {
    const value: Required<AWSResourcePolicyOutputs>["ResourceArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResourceArn",
        AWSResourcePolicyOutputsSchema.fields.ResourceArn,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSResourcePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourcePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSResourcePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourcePolicyResource<Props> {
  const resource: AWSResourcePolicyResource<Props> =
    new AWSResourcePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSResourcePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResourcePolicy = Effect.fn("AWSResourcePolicy")(
  function* (input: { logicalId: string; props: AWSResourcePolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourcePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourcePolicyResourceTypeSchema, {
      propsSchema: AWSResourcePolicyPropsSchema,
      requestSchema: AWSResourcePolicyRequestSchema,
      outputsSchema: AWSResourcePolicyOutputsSchema,
      props,
    });
    const resource: AWSResourcePolicyResource =
      createAWSResourcePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
