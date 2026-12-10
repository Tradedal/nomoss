// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface StageKey {
  readonly RestApiId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly StageName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "stage";
      }>
    | string;
}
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
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({ description: "" });
interface StageKey_1 {
  readonly RestApiId?: string;
  readonly StageName?: string;
}
const StageKey_1 = Schema.Struct({
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
}).annotate({
  description:
    "``StageKey`` is a property of the [AWS::ApiGateway::ApiKey](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-apikey.html) resource that specifies the stage to associate with the API key. This association allows only clients with the key to make requests to methods in that stage.",
  identifier: "StageKey_1",
});
export interface AWSApiKeyProps {
  readonly CustomerId?: string;
  readonly Description?: string;
  readonly Enabled?: boolean;
  readonly GenerateDistinctId?: boolean;
  readonly Name?: string;
  readonly StageKeys?: globalThis.ReadonlyArray<StageKey>;
  readonly Tags?: ResourceInputItems;
  readonly Value?: string;
}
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
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    Value: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  }),
  AWSApiKeyResourceSchema,
);
export interface AWSApiKeyOutputs {
  readonly APIKeyId?: string;
}
export const AWSApiKeyOutputsSchema = Schema.Struct({
  APIKeyId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSApiKeyRequest {
  readonly CustomerId?: string;
  readonly Description?: string;
  readonly Enabled?: boolean;
  readonly GenerateDistinctId?: boolean;
  readonly Name?: string;
  readonly StageKeys?: globalThis.ReadonlyArray<StageKey_1>;
  readonly Tags?: ResourceInputItems;
  readonly Value?: string;
}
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
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  Value: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
/**
 * The AWSApiKeyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiKeyRelationshipIssues = [];
export const AWSApiKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("apikey"),
});
/**
 * The AWSApiKeyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSApiKey resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApiKey = Effect.fn("AWSApiKey")(function* (input: {
  logicalId: string;
  props: AWSApiKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiKeyPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiKeyResourceTypeSchema, {
    propsSchema: AWSApiKeyPropsSchema,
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
