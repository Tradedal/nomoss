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

export const AWSApiKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("apikey"),
});

/**
 * The AWSApiKeyResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSApiKeyResource<Props = AWSApiKeyProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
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
        service: "apigateway",
        resource: "apikey",
      },
    });
  }
  /**
   * The APIKeyId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get APIKeyId(): Required<AWSApiKeyOutputs>["APIKeyId"] {
    const value: Required<AWSApiKeyOutputs>["APIKeyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "APIKeyId",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.APIKeyId),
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
