// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const TagsEntry = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "TagsEntry" });

const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  KmsDataKeyReusePeriodSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  Type: Schema.Literals(["CUSTOMER_MANAGED_KMS_KEY", "AWS_OWNED_KEY"]),
}).annotate({ identifier: "EncryptionConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(80)),
  Tags: Schema.optionalKey(Schema.Array(TagsEntry)),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type AWSActivityProps = typeof AWSActivityPropsSchema.Type;

export const AWSActivityResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "stepfunctions",
  resource: "activity",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EncryptionConfiguration"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSActivityPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSActivityResourceSchema,
);

export type AWSActivityOutputs = typeof AWSActivityOutputsSchema.Type;

export const AWSActivityOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSActivityRequest = typeof AWSActivityRequestSchema.Type;

export const AWSActivityRequestSchema = ResourceInputProperties;

/**
 * The AWSActivityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSActivityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("stepfunctions"),
  resource: Schema.tag("activity"),
});

/**
 * The AWSActivityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSActivityResource<
  Props = AWSActivityProps,
> extends ResourceDeclaration<
  typeof AWSActivityResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSActivityOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSActivityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSActivityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSActivityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSActivityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSActivityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSActivityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSActivityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSActivityResource(fields);
}

/**
 * The AWSActivity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSActivity = Effect.fn("AWSActivity")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSActivityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSActivityPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSActivityResourceTypeSchema,
    {
      propsSchema: AWSActivityPropsSchema,
      requestSchema: AWSActivityRequestSchema,
      outputsSchema: AWSActivityOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSActivityResource = createAWSActivityDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
