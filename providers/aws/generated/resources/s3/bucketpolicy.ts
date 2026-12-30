// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSBucketPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBucketPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("bucketpolicy"),
});

/**
 * The AWSBucketPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBucketPolicyResource<
  Props = AWSBucketPolicyProps,
> extends ResourceDeclaration<
  typeof AWSBucketPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Bucket getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Bucket() {
    return this.readOutput(
      "Bucket",
      AWSBucketPolicyOutputsSchema.fields.Bucket,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBucketPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBucketPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBucketPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBucketPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBucketPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBucketPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBucketPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBucketPolicyResource(fields);
}

/**
 * The AWSBucketPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBucketPolicy = Effect.fn("AWSBucketPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBucketPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBucketPolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBucketPolicyResourceTypeSchema,
    {
      propsSchema: AWSBucketPolicyPropsSchema,
      requestSchema: AWSBucketPolicyRequestSchema,
      outputsSchema: AWSBucketPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBucketPolicyResource = createAWSBucketPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
