// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSApiKeyProps = typeof AWSApiKeyPropsSchema.Type;

export const AWSApiKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "apikey",
  operation: "create",
  stateSecretOutputKeys: ["ApiKey"],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiKeyId"],
});

export const AWSApiKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    Expires: Schema.optionalKey(Schema.Finite),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  }),
  AWSApiKeyResourceSchema,
);

export type AWSApiKeyOutputs = typeof AWSApiKeyOutputsSchema.Type;

export const AWSApiKeyOutputsSchema = Schema.Struct({
  ApiKeyId: Schema.optionalKey(Schema.String),
  ApiKey: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSApiKeyRequest = typeof AWSApiKeyRequestSchema.Type;

export const AWSApiKeyRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Expires: Schema.optionalKey(Schema.Finite),
  ApiId: Schema.String,
});

export const AWSApiKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("apikey"),
});

/**
 * The AWSApiKeyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSApiKeyResource<Props = AWSApiKeyProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "apikey";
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
        service: "appsync",
        resource: "apikey",
      },
    });
  }
  /**
   * The ApiKeyId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiKeyId(): Required<AWSApiKeyOutputs>["ApiKeyId"] {
    const value: Required<AWSApiKeyOutputs>["ApiKeyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiKeyId",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKeyId),
      );
    return value;
  }
  /**
   * The ApiKey getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiKey(): Required<AWSApiKeyOutputs>["ApiKey"] {
    const value: Required<AWSApiKeyOutputs>["ApiKey"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiKey",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKey),
      );
    return value;
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSApiKeyOutputs>["Arn"] {
    const value: Required<AWSApiKeyOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.Arn),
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
  output<Name extends keyof typeof AWSApiKeyOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiKeyOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSApiKeyDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSApiKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiKeyResource<Props> {
  const resource: AWSApiKeyResource<Props> = new AWSApiKeyResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSApiKey = Effect.fn("AWSApiKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSApiKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiKeyPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiKeyResourceTypeSchema, {
    propsSchema: AWSApiKeyPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSApiKeyRequestSchema,
    outputsSchema: AWSApiKeyOutputsSchema,
    props,
  });
  const resource: AWSApiKeyResource = createAWSApiKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
