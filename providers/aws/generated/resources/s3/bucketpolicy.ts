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
export interface AWSBucketPolicyProps {
  readonly Bucket:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly PolicyDocument:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
}
export const AWSBucketPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "bucketpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Bucket"]],
    },
    primaryIdentifier: ["/properties/Bucket"],
  });
export const AWSBucketPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Bucket: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the Amazon S3 bucket to which the policy applies.",
      }),
    ]),
    PolicyDocument: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "A policy document containing permissions to add to the specified bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM. For more information, see the AWS::IAM::Policy [PolicyDocument](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html#cfn-iam-policy-policydocument) resource description in this guide and [Access Policy Language Overview](https://docs.aws.amazon.com/AmazonS3/latest/dev/access-policy-language-overview.html) in the *Amazon S3 User Guide*.",
    }),
  }),
  AWSBucketPolicyResourceSchema,
);
export interface AWSBucketPolicyOutputs {
  readonly Bucket: string;
}
export const AWSBucketPolicyOutputsSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket to which the policy applies.",
  }),
});
export interface AWSBucketPolicyRequest {
  readonly Bucket: string;
  readonly PolicyDocument:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
}
export const AWSBucketPolicyRequestSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket to which the policy applies.",
  }),
  PolicyDocument: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "A policy document containing permissions to add to the specified bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM. For more information, see the AWS::IAM::Policy [PolicyDocument](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html#cfn-iam-policy-policydocument) resource description in this guide and [Access Policy Language Overview](https://docs.aws.amazon.com/AmazonS3/latest/dev/access-policy-language-overview.html) in the *Amazon S3 User Guide*.",
  }),
});
/**
 * The AWSBucketPolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSBucketPolicyRelationshipIssues = [];
export const AWSBucketPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3"),
  resource: Schema.Literal("bucketpolicy"),
});
/**
 * The AWSBucketPolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSBucketPolicyResource<
  Props = AWSBucketPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "s3";
  readonly resource: "bucketpolicy";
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
        service: "s3",
        resource: "bucketpolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Bucket(): Required<AWSBucketPolicyOutputs>["Bucket"] {
    const value: Required<AWSBucketPolicyOutputs>["Bucket"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Bucket",
        AWSBucketPolicyOutputsSchema.fields.Bucket,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSBucketPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSBucketPolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSBucketPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBucketPolicyResource<Props> {
  const resource: AWSBucketPolicyResource<Props> =
    new AWSBucketPolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSBucketPolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSBucketPolicy = Effect.fn("AWSBucketPolicy")(function* (input: {
  logicalId: string;
  props: AWSBucketPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSBucketPolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSBucketPolicyResourceTypeSchema, {
    propsSchema: AWSBucketPolicyPropsSchema,
    requestSchema: AWSBucketPolicyRequestSchema,
    outputsSchema: AWSBucketPolicyOutputsSchema,
    props,
  });
  const resource: AWSBucketPolicyResource = createAWSBucketPolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
