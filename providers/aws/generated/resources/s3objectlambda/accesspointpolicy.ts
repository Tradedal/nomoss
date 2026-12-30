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
  new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
);

export type AWSAccessPointPolicyProps =
  typeof AWSAccessPointPolicyPropsSchema.Type;

export const AWSAccessPointPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3objectlambda",
    resource: "accesspointpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ObjectLambdaAccessPoint"]],
    },
    primaryIdentifier: ["/properties/ObjectLambdaAccessPoint"],
  });

export const AWSAccessPointPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ObjectLambdaAccessPoint: Schema.String.annotate({
      description:
        "The name of the Amazon S3 ObjectLambdaAccessPoint to which the policy applies.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(45),
      resourcePattern_1,
    ),
    PolicyDocument: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({
      description:
        "A policy document containing permissions to add to the specified ObjectLambdaAccessPoint. For more information, see Access Policy Language Overview (https://docs.aws.amazon.com/AmazonS3/latest/dev/access-policy-language-overview.html) in the Amazon Simple Storage Service Developer Guide. ",
    }),
  }),
  AWSAccessPointPolicyResourceSchema,
);

export type AWSAccessPointPolicyOutputs =
  typeof AWSAccessPointPolicyOutputsSchema.Type;

export const AWSAccessPointPolicyOutputsSchema = Schema.Struct({
  ObjectLambdaAccessPoint: Schema.String.annotate({
    description:
      "The name of the Amazon S3 ObjectLambdaAccessPoint to which the policy applies.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(45),
    resourcePattern_1,
  ),
});

export type AWSAccessPointPolicyRequest =
  typeof AWSAccessPointPolicyRequestSchema.Type;

export const AWSAccessPointPolicyRequestSchema = Schema.Struct({
  ObjectLambdaAccessPoint: Schema.String.annotate({
    description:
      "The name of the Amazon S3 ObjectLambdaAccessPoint to which the policy applies.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(45),
    resourcePattern_1,
  ),
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document containing permissions to add to the specified ObjectLambdaAccessPoint. For more information, see Access Policy Language Overview (https://docs.aws.amazon.com/AmazonS3/latest/dev/access-policy-language-overview.html) in the Amazon Simple Storage Service Developer Guide. ",
  }),
});

/**
 * The AWSAccessPointPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPointPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3objectlambda"),
  resource: Schema.tag("accesspointpolicy"),
});

/**
 * The AWSAccessPointPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPointPolicyResource<
  Props = AWSAccessPointPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAccessPointPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The ObjectLambdaAccessPoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ObjectLambdaAccessPoint() {
    return this.readOutput(
      "ObjectLambdaAccessPoint",
      AWSAccessPointPolicyOutputsSchema.fields.ObjectLambdaAccessPoint,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPointPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPointPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPointPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPointPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPointPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPointPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPointPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPointPolicyResource(fields);
}

/**
 * The AWSAccessPointPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPointPolicy = Effect.fn("AWSAccessPointPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccessPointPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAccessPointPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccessPointPolicyResourceTypeSchema,
      {
        propsSchema: AWSAccessPointPolicyPropsSchema,
        requestSchema: AWSAccessPointPolicyRequestSchema,
        outputsSchema: AWSAccessPointPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccessPointPolicyResource =
      createAWSAccessPointPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
