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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Policy = Schema.Union([
  Schema.Record(Schema.String, ResourceInputJsonSchema),
  Schema.String,
]).annotate({
  description:
    "A policy document containing permissions to add to the specified vector bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "Policy",
});

const VectorBucketArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the vector bucket.",
  examples: ["arn:aws:s3vectors:us-east-1:123456789012:bucket/myvectorbucket"],
  identifier: "VectorBucketArn",
});

const VectorBucketName = Schema.String.annotate({
  description: "The name of the vector bucket",
}).check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "VectorBucketName",
  }),
);

const Policy_1 = Schema.Union([
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Schema.String,
]).annotate({
  description:
    "A policy document containing permissions to add to the specified vector bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "Policy_1",
});

export type AWSVectorBucketPolicyProps =
  typeof AWSVectorBucketPolicyPropsSchema.Type;

export const AWSVectorBucketPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3vectors",
    resource: "vectorbucketpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VectorBucketArn"], ["VectorBucketName"]],
    },
    primaryIdentifier: ["/properties/VectorBucketArn"],
  });

export const AWSVectorBucketPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Policy: Policy,
    VectorBucketArn: Schema.optionalKey(VectorBucketArn),
    VectorBucketName: Schema.optionalKey(VectorBucketName),
  }),
  AWSVectorBucketPolicyResourceSchema,
);

export type AWSVectorBucketPolicyOutputs =
  typeof AWSVectorBucketPolicyOutputsSchema.Type;

export const AWSVectorBucketPolicyOutputsSchema = Schema.Struct({
  VectorBucketArn: Schema.optionalKey(VectorBucketArn),
});

export type AWSVectorBucketPolicyRequest =
  typeof AWSVectorBucketPolicyRequestSchema.Type;

export const AWSVectorBucketPolicyRequestSchema = Schema.Struct({
  Policy: Policy_1,
  VectorBucketArn: Schema.optionalKey(VectorBucketArn),
  VectorBucketName: Schema.optionalKey(VectorBucketName),
});

/**
 * The AWSVectorBucketPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVectorBucketPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3vectors"),
  resource: Schema.tag("vectorbucketpolicy"),
});

/**
 * The AWSVectorBucketPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVectorBucketPolicyResource<
  Props = AWSVectorBucketPolicyProps,
> extends ResourceDeclaration<
  typeof AWSVectorBucketPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The VectorBucketArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VectorBucketArn() {
    return this.readOutput(
      "VectorBucketArn",
      Schema.requiredKey(
        AWSVectorBucketPolicyOutputsSchema.fields.VectorBucketArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVectorBucketPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVectorBucketPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVectorBucketPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVectorBucketPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVectorBucketPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVectorBucketPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVectorBucketPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVectorBucketPolicyResource(fields);
}

/**
 * The AWSVectorBucketPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVectorBucketPolicy = Effect.fn("AWSVectorBucketPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVectorBucketPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVectorBucketPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVectorBucketPolicyResourceTypeSchema,
      {
        propsSchema: AWSVectorBucketPolicyPropsSchema,
        requestSchema: AWSVectorBucketPolicyRequestSchema,
        outputsSchema: AWSVectorBucketPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVectorBucketPolicyResource =
      createAWSVectorBucketPolicyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
