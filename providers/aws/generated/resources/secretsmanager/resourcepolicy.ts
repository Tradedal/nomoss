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
export interface AWSResourcePolicyProps {
  readonly SecretId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "secretsmanager";
        readonly resource: "secret";
      }>
    | string;
  readonly ResourcePolicy:
    | string
    | {
        readonly [x: string]: ResourceInputJson;
      };
  readonly BlockPublicPolicy?: boolean;
}
export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "secretsmanager",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecretId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SecretId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("secretsmanager"),
            resource: Schema.Literal("secret"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN or name of the secret to attach the resource-based policy.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
    ]),
    ResourcePolicy: Schema.Union([
      Schema.String,
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ]).annotate({
      description: "A JSON-formatted string for an AWS resource-based policy.",
    }),
    BlockPublicPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to block resource-based policies that allow broad access to the secret.",
      }),
    ),
  }),
  AWSResourcePolicyResourceSchema,
);
export interface AWSResourcePolicyOutputs {
  readonly Id?: string;
}
export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The Arn of the secret." }),
  ),
});
export interface AWSResourcePolicyRequest {
  readonly SecretId: string;
  readonly ResourcePolicy:
    | string
    | {
        readonly [x: string]: Schema.Json;
      };
  readonly BlockPublicPolicy?: boolean;
}
export const AWSResourcePolicyRequestSchema = Schema.Struct({
  SecretId: Schema.String.annotate({
    description:
      "The ARN or name of the secret to attach the resource-based policy.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ResourcePolicy: Schema.Union([
    Schema.String,
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    description: "A JSON-formatted string for an AWS resource-based policy.",
  }),
  BlockPublicPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to block resource-based policies that allow broad access to the secret.",
    }),
  ),
});
/**
 * The AWSResourcePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourcePolicyRelationshipIssues = [];
export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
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
  readonly service: "secretsmanager";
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
        service: "secretsmanager",
        resource: "resourcepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSResourcePolicyOutputs>["Id"] {
    const value: Required<AWSResourcePolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.Id),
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
