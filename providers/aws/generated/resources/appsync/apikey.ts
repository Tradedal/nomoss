// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSApiKeyProps = typeof AWSApiKeyPropsSchema.Type;

export const AWSApiKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "apikey",
  operation: "create",
  stateSecretOutputKeys: ["ApiKey", "ApiKeyId", "Arn"],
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

/**
 * The AWSApiKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("apikey"),
});

/**
 * The AWSApiKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiKeyResource<
  Props = AWSApiKeyProps,
> extends ResourceDeclaration<typeof AWSApiKeyResourceTypeSchema.Type, Props> {
  /**
   * The ApiKeyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiKeyId() {
    return this.readOutput(
      "ApiKeyId",
      Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKeyId),
    );
  }
  /**
   * The ApiKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiKey() {
    return this.readOutput(
      "ApiKey",
      Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKey),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApiKeyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApiKeyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSApiKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApiKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiKeyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSApiKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiKeyResource(fields);
}

/**
 * The AWSApiKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiKey = Effect.fn("AWSApiKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApiKeyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApiKeyResourceTypeSchema,
    {
      propsSchema: AWSApiKeyPropsSchema,
      requestSchema: AWSApiKeyRequestSchema,
      outputsSchema: AWSApiKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApiKeyResource = createAWSApiKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
