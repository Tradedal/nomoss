// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSActivityResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("activity"),
});

/**
 * The AWSActivityResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSActivityResource<
  Props = AWSActivityProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "stepfunctions";
  readonly resource: "activity";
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
        service: "stepfunctions",
        resource: "activity",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSActivityOutputs>["Arn"] {
    const value: Required<AWSActivityOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSActivityOutputsSchema.fields.Arn),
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
  output<Name extends keyof typeof AWSActivityOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSActivityOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSActivityDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSActivityDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSActivityResource<Props> {
  const resource: AWSActivityResource<Props> = new AWSActivityResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSActivity = Effect.fn("AWSActivity")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSActivityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSActivityPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSActivityResourceTypeSchema, {
    propsSchema: AWSActivityPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSActivityRequestSchema,
    outputsSchema: AWSActivityOutputsSchema,
    props,
  });
  const resource: AWSActivityResource = createAWSActivityDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
