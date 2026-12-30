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
    "A policy document containing permissions to add to the specified table. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "ResourcePolicy",
});

const TableARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table.",
  examples: [
    "arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket/table/813aadd1-a378-4d0f-8467-e3247306f309",
  ],
  identifier: "TableARN",
});

const TableBucketARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table bucket.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});

const Namespace = Schema.String.annotate({
  description: "The namespace that the table belongs to.",
  identifier: "Namespace",
});

const TableName = Schema.String.annotate({
  description: "The name for the table.",
  identifier: "TableName",
});

const ResourcePolicy_1 = Schema.Union([
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Schema.String,
]).annotate({
  description:
    "A policy document containing permissions to add to the specified table. In IAM, you must provide policy documents in JSON format. However, in CloudFormation you can provide the policy in JSON or YAML format because CloudFormation converts YAML to JSON before submitting it to IAM.",
  identifier: "ResourcePolicy_1",
});

export type AWSTablePolicyProps = typeof AWSTablePolicyPropsSchema.Type;

export const AWSTablePolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3tables",
    resource: "tablepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TableARN"]],
    },
    primaryIdentifier: ["/properties/TableARN"],
  },
);

export const AWSTablePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({ ResourcePolicy: ResourcePolicy, TableARN: TableARN }),
  AWSTablePolicyResourceSchema,
);

export type AWSTablePolicyOutputs = typeof AWSTablePolicyOutputsSchema.Type;

export const AWSTablePolicyOutputsSchema = Schema.Struct({
  TableBucketARN: Schema.optionalKey(TableBucketARN),
  Namespace: Schema.optionalKey(Namespace),
  TableName: Schema.optionalKey(TableName),
  TableARN: TableARN,
});

export type AWSTablePolicyRequest = typeof AWSTablePolicyRequestSchema.Type;

export const AWSTablePolicyRequestSchema = Schema.Struct({
  ResourcePolicy: ResourcePolicy_1,
  TableARN: TableARN,
});

/**
 * The AWSTablePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTablePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3tables"),
  resource: Schema.tag("tablepolicy"),
});

/**
 * The AWSTablePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTablePolicyResource<
  Props = AWSTablePolicyProps,
> extends ResourceDeclaration<
  typeof AWSTablePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The TableBucketARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableBucketARN() {
    return this.readOutput(
      "TableBucketARN",
      Schema.requiredKey(AWSTablePolicyOutputsSchema.fields.TableBucketARN),
    );
  }
  /**
   * The Namespace getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Namespace() {
    return this.readOutput(
      "Namespace",
      Schema.requiredKey(AWSTablePolicyOutputsSchema.fields.Namespace),
    );
  }
  /**
   * The TableName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableName() {
    return this.readOutput(
      "TableName",
      Schema.requiredKey(AWSTablePolicyOutputsSchema.fields.TableName),
    );
  }
  /**
   * The TableARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableARN() {
    return this.readOutput(
      "TableARN",
      AWSTablePolicyOutputsSchema.fields.TableARN,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTablePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTablePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTablePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTablePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTablePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTablePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTablePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTablePolicyResource(fields);
}

/**
 * The AWSTablePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTablePolicy = Effect.fn("AWSTablePolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTablePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTablePolicyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTablePolicyResourceTypeSchema,
    {
      propsSchema: AWSTablePolicyPropsSchema,
      requestSchema: AWSTablePolicyRequestSchema,
      outputsSchema: AWSTablePolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTablePolicyResource = createAWSTablePolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
