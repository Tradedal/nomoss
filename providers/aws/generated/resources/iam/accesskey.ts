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

const ResourceInputProperties = Schema.Struct({
  Serial: Schema.optionalKey(Schema.Int),
  Status: Schema.optionalKey(Schema.String),
  UserName: Schema.String,
});

export type AWSAccessKeyProps = typeof AWSAccessKeyPropsSchema.Type;

export const AWSAccessKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iam",
  resource: "accesskey",
  operation: "create",
  stateSecretOutputKeys: ["SecretAccessKey"],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserName"], ["Serial"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAccessKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessKeyResourceSchema,
);

export type AWSAccessKeyOutputs = typeof AWSAccessKeyOutputsSchema.Type;

export const AWSAccessKeyOutputsSchema = Schema.Struct({
  SecretAccessKey: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAccessKeyRequest = typeof AWSAccessKeyRequestSchema.Type;

export const AWSAccessKeyRequestSchema = ResourceInputProperties;

export const AWSAccessKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("accesskey"),
});

/**
 * The AWSAccessKeyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSAccessKeyResource<
  Props = AWSAccessKeyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "accesskey";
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
        service: "iam",
        resource: "accesskey",
      },
    });
  }
  /**
   * The SecretAccessKey getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SecretAccessKey(): Required<AWSAccessKeyOutputs>["SecretAccessKey"] {
    const value: Required<AWSAccessKeyOutputs>["SecretAccessKey"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SecretAccessKey",
        Schema.requiredKey(AWSAccessKeyOutputsSchema.fields.SecretAccessKey),
      );
    return value;
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSAccessKeyOutputs>["Id"] {
    const value: Required<AWSAccessKeyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSAccessKeyOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSAccessKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAccessKeyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSAccessKeyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSAccessKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessKeyResource<Props> {
  const resource: AWSAccessKeyResource<Props> = new AWSAccessKeyResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSAccessKey = Effect.fn("AWSAccessKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSAccessKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAccessKeyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSAccessKeyResourceTypeSchema, {
    propsSchema: AWSAccessKeyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSAccessKeyRequestSchema,
    outputsSchema: AWSAccessKeyOutputsSchema,
    props,
  });
  const resource: AWSAccessKeyResource = createAWSAccessKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
