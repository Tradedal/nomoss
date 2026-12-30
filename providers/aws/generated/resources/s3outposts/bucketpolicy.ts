// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]+:s3-outposts:[a-zA-Z0-9\\-]+:\\d{12}:outpost\\/[^:]+\\/bucket\\/[^:]+$",
    "u",
  ),
);

export type AWSBucketPolicyProps = typeof AWSBucketPolicyPropsSchema.Type;

export const AWSBucketPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3outposts",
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
    Bucket: Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the specified bucket.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document containing permissions to add to the specified bucket.",
    }),
  }),
  AWSBucketPolicyResourceSchema,
);

export type AWSBucketPolicyOutputs = typeof AWSBucketPolicyOutputsSchema.Type;

export const AWSBucketPolicyOutputsSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the specified bucket.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
});

export type AWSBucketPolicyRequest = typeof AWSBucketPolicyRequestSchema.Type;

export const AWSBucketPolicyRequestSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the specified bucket.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document containing permissions to add to the specified bucket.",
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
  service: Schema.tag("s3outposts"),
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
