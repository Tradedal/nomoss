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

const StageKey = Schema.Struct({
  RestApiId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
  StageName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("stage"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["StageName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
}).annotate({
  description:
    "``StageKey`` is a property of the [AWS::ApiGateway::ApiKey](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-apikey.html) resource that specifies the stage to associate with the API key. This association allows only clients with the key to make requests to methods in that stage.",
  identifier: "StageKey",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({ description: "" });

const StageKey_1 = Schema.Struct({
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``StageKey`` is a property of the [AWS::ApiGateway::ApiKey](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-apikey.html) resource that specifies the stage to associate with the API key. This association allows only clients with the key to make requests to methods in that stage.",
  identifier: "StageKey_1",
});

export type AWSApiKeyProps = typeof AWSApiKeyPropsSchema.Type;

export const AWSApiKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "apikey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GenerateDistinctId"], ["Name"], ["Value"]],
  },
  primaryIdentifier: ["/properties/APIKeyId"],
});

export const AWSApiKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CustomerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
    GenerateDistinctId: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A name for the API key. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the API key name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }),
    ),
    StageKeys: Schema.optionalKey(
      Schema.Array(StageKey)
        .annotate({ description: "" })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    Value: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  }),
  AWSApiKeyResourceSchema,
);

export type AWSApiKeyOutputs = typeof AWSApiKeyOutputsSchema.Type;

export const AWSApiKeyOutputsSchema = Schema.Struct({
  APIKeyId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSApiKeyRequest = typeof AWSApiKeyRequestSchema.Type;

export const AWSApiKeyRequestSchema = Schema.Struct({
  CustomerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
  GenerateDistinctId: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the API key. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the API key name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
  StageKeys: Schema.optionalKey(
    Schema.Array(StageKey_1)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  Value: Schema.optionalKey(Schema.String.annotate({ description: "" })),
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
  service: Schema.tag("apigateway"),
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
   * The APIKeyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get APIKeyId() {
    return this.readOutput(
      "APIKeyId",
      Schema.requiredKey(AWSApiKeyOutputsSchema.fields.APIKeyId),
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
