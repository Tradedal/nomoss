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

const ResourcePolicy = Schema.Union([
  Schema.Record(Schema.String, ResourceInputJsonSchema),
  Schema.String,
]).annotate({
  description:
    "A policy document containing permissions to add to the specified table bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "ResourcePolicy",
});

const TableBucketARN = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the table bucket to which the policy applies.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});

const ResourcePolicy_1 = Schema.Union([
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Schema.String,
]).annotate({
  description:
    "A policy document containing permissions to add to the specified table bucket. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "ResourcePolicy_1",
});

export type AWSTableBucketPolicyProps =
  typeof AWSTableBucketPolicyPropsSchema.Type;

export const AWSTableBucketPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3tables",
    resource: "tablebucketpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TableBucketARN"]],
    },
    primaryIdentifier: ["/properties/TableBucketARN"],
  });

export const AWSTableBucketPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourcePolicy: ResourcePolicy,
    TableBucketARN: TableBucketARN,
  }),
  AWSTableBucketPolicyResourceSchema,
);

export type AWSTableBucketPolicyOutputs =
  typeof AWSTableBucketPolicyOutputsSchema.Type;

export const AWSTableBucketPolicyOutputsSchema = Schema.Struct({
  TableBucketARN: TableBucketARN,
});

export type AWSTableBucketPolicyRequest =
  typeof AWSTableBucketPolicyRequestSchema.Type;

export const AWSTableBucketPolicyRequestSchema = Schema.Struct({
  ResourcePolicy: ResourcePolicy_1,
  TableBucketARN: TableBucketARN,
});

/**
 * The AWSTableBucketPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTableBucketPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3tables"),
  resource: Schema.tag("tablebucketpolicy"),
});

/**
 * The AWSTableBucketPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTableBucketPolicyResource<
  Props = AWSTableBucketPolicyProps,
> extends ResourceDeclaration<
  typeof AWSTableBucketPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The TableBucketARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableBucketARN() {
    return this.readOutput(
      "TableBucketARN",
      AWSTableBucketPolicyOutputsSchema.fields.TableBucketARN,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTableBucketPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTableBucketPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTableBucketPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTableBucketPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTableBucketPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableBucketPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTableBucketPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTableBucketPolicyResource(fields);
}

/**
 * The AWSTableBucketPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTableBucketPolicy = Effect.fn("AWSTableBucketPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTableBucketPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTableBucketPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTableBucketPolicyResourceTypeSchema,
      {
        propsSchema: AWSTableBucketPolicyPropsSchema,
        requestSchema: AWSTableBucketPolicyRequestSchema,
        outputsSchema: AWSTableBucketPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTableBucketPolicyResource =
      createAWSTableBucketPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
