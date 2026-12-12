// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSBucketPolicyProps = typeof AWSBucketPolicyPropsSchema.Type;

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

export type AWSBucketPolicyOutputs = typeof AWSBucketPolicyOutputsSchema.Type;

export const AWSBucketPolicyOutputsSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket to which the policy applies.",
  }),
});

export type AWSBucketPolicyRequest = typeof AWSBucketPolicyRequestSchema.Type;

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

export const AWSBucketPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3"),
  resource: Schema.Literal("bucketpolicy"),
});

/**
 * The AWSBucketPolicyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Bucket getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSBucketPolicyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSBucketPolicy = Effect.fn("AWSBucketPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
