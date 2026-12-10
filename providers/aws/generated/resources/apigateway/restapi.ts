// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);
interface S3Location {
  readonly Bucket?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly ETag?: string;
  readonly Version?: string;
  readonly Key?: string;
}
const S3Location = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the S3 bucket where the OpenAPI file is stored.",
      }),
    ]),
  ),
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 ETag (a file checksum) of the OpenAPI file. If you don't specify a value, API Gateway skips ETag validation of your OpenAPI file.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For versioning-enabled buckets, a specific version of the OpenAPI file.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The file name of the OpenAPI file (Amazon S3 object name).",
    }),
  ),
}).annotate({
  description:
    "``S3Location`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource that specifies the Amazon S3 location of a OpenAPI (formerly Swagger) file that defines a set of RESTful APIs in JSON or YAML.\n  On January 1, 2016, the Swagger Specification was donated to the [OpenAPI initiative](https://docs.aws.amazon.com/https://www.openapis.org/), becoming the foundation of the OpenAPI Specification.",
  identifier: "S3Location",
});
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({ description: "" })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({ description: "" })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface EndpointConfiguration {
  readonly IpAddressType?: string;
  readonly Types?: ResourceInputItems_1;
  readonly VpcEndpointIds?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpcendpoint";
      }>
    | string
  >;
}
const EndpointConfiguration = Schema.Struct({
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Types: Schema.optionalKey(ResourceInputItems_1),
  VpcEndpointIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpcendpoint"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    )
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "The ``EndpointConfiguration`` property type specifies the endpoint types and IP address types of a REST API.\n ``EndpointConfiguration`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource.",
  identifier: "EndpointConfiguration",
});
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }),
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
type ResourceInputItems_2 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_2 = Schema.Array(Tag).annotate({ description: "" });
interface S3Location_1 {
  readonly Bucket?: string;
  readonly ETag?: string;
  readonly Version?: string;
  readonly Key?: string;
}
const S3Location_1 = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket where the OpenAPI file is stored.",
    }),
  ),
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 ETag (a file checksum) of the OpenAPI file. If you don't specify a value, API Gateway skips ETag validation of your OpenAPI file.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For versioning-enabled buckets, a specific version of the OpenAPI file.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The file name of the OpenAPI file (Amazon S3 object name).",
    }),
  ),
}).annotate({
  description:
    "``S3Location`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource that specifies the Amazon S3 location of a OpenAPI (formerly Swagger) file that defines a set of RESTful APIs in JSON or YAML.\n  On January 1, 2016, the Swagger Specification was donated to the [OpenAPI initiative](https://docs.aws.amazon.com/https://www.openapis.org/), becoming the foundation of the OpenAPI Specification.",
  identifier: "S3Location_1",
});
interface EndpointConfiguration_1 {
  readonly IpAddressType?: string;
  readonly Types?: ResourceInputItems_1;
  readonly VpcEndpointIds?: globalThis.ReadonlyArray<string>;
}
const EndpointConfiguration_1 = Schema.Struct({
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Types: Schema.optionalKey(ResourceInputItems_1),
  VpcEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "The ``EndpointConfiguration`` property type specifies the endpoint types and IP address types of a REST API.\n ``EndpointConfiguration`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource.",
  identifier: "EndpointConfiguration_1",
});
export interface AWSRestApiProps {
  readonly Policy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly BodyS3Location?: S3Location;
  readonly Description?: string;
  readonly MinimumCompressionSize?: number;
  readonly Parameters?:
    | {
        readonly [x: string]: string | ResourceOutput<string>;
      }
    | string;
  readonly CloneFrom?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly Mode?: string;
  readonly DisableExecuteApiEndpoint?: boolean;
  readonly FailOnWarnings?: boolean;
  readonly BinaryMediaTypes?: ResourceInputItems;
  readonly Name?: string;
  readonly SecurityPolicy?: string;
  readonly ApiKeySourceType?: string;
  readonly EndpointConfiguration?: EndpointConfiguration;
  readonly Body?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly Tags?: ResourceInputItems_2;
  readonly EndpointAccessMode?: string;
}
export const AWSRestApiResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "restapi",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/RestApiId"],
});
export const AWSRestApiPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Policy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          'A policy document that contains the permissions for the ``RestApi`` resource. To set the ARN for the policy, use the ``!Join`` intrinsic function with ``""`` as delimiter and values of ``"execute-api:/"`` and ``"*"``.',
      }),
    ),
    BodyS3Location: Schema.optionalKey(S3Location),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    MinimumCompressionSize: Schema.optionalKey(
      Schema.Number.annotate({ description: "" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Parameters: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String.check(
            resourcePattern_1.annotate({
              expected: "a string matching the RegExp [a-zA-Z0-9]+",
            }),
          ),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
        Schema.String,
      ]).annotate({ description: "" }),
    ),
    CloneFrom: Schema.optionalKey(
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
    Mode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This property applies only when you use OpenAPI to define your REST API. The ``Mode`` determines how API Gateway handles resource updates.\n Valid values are ``overwrite`` or ``merge``. \n For ``overwrite``, the new API definition replaces the existing one. The existing API identifier remains unchanged.\n  For ``merge``, the new API definition is merged with the existing API.\n If you don't specify this property, a default value is chosen. For REST APIs created before March 29, 2021, the default is ``overwrite``. For REST APIs created after March 29, 2021, the new API definition takes precedence, but any container types such as endpoint configurations and binary media types are merged with the existing API. \n Use the default mode to define top-level ``RestApi`` properties in addition to using OpenAPI. Generally, it's preferred to use API Gateway's OpenAPI extensions to model these properties.",
      }),
    ),
    DisableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    FailOnWarnings: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    BinaryMediaTypes: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the RestApi. A name is required if the REST API is not based on an OpenAPI specification.",
      }),
    ),
    SecurityPolicy: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    ApiKeySourceType: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    EndpointConfiguration: Schema.optionalKey(EndpointConfiguration),
    Body: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "An OpenAPI specification that defines a set of RESTful APIs in JSON format. For YAML templates, you can also provide the specification in YAML format.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    EndpointAccessMode: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
  }),
  AWSRestApiResourceSchema,
);
export interface AWSRestApiOutputs {
  readonly RestApiId?: string;
  readonly RootResourceId?: string;
}
export const AWSRestApiOutputsSchema = Schema.Struct({
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RootResourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
export interface AWSRestApiRequest {
  readonly Policy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly BodyS3Location?: S3Location_1;
  readonly Description?: string;
  readonly MinimumCompressionSize?: number;
  readonly Parameters?:
    | {
        readonly [x: string]: string;
      }
    | string;
  readonly CloneFrom?: string;
  readonly Mode?: string;
  readonly DisableExecuteApiEndpoint?: boolean;
  readonly FailOnWarnings?: boolean;
  readonly BinaryMediaTypes?: ResourceInputItems;
  readonly Name?: string;
  readonly SecurityPolicy?: string;
  readonly ApiKeySourceType?: string;
  readonly EndpointConfiguration?: EndpointConfiguration_1;
  readonly Body?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly Tags?: ResourceInputItems_2;
  readonly EndpointAccessMode?: string;
}
export const AWSRestApiRequestSchema = Schema.Struct({
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        'A policy document that contains the permissions for the ``RestApi`` resource. To set the ARN for the policy, use the ``!Join`` intrinsic function with ``""`` as delimiter and values of ``"execute-api:/"`` and ``"*"``.',
    }),
  ),
  BodyS3Location: Schema.optionalKey(S3Location_1),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  MinimumCompressionSize: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Parameters: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
        Schema.String,
      ),
      Schema.String,
    ]).annotate({ description: "" }),
  ),
  CloneFrom: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This property applies only when you use OpenAPI to define your REST API. The ``Mode`` determines how API Gateway handles resource updates.\n Valid values are ``overwrite`` or ``merge``. \n For ``overwrite``, the new API definition replaces the existing one. The existing API identifier remains unchanged.\n  For ``merge``, the new API definition is merged with the existing API.\n If you don't specify this property, a default value is chosen. For REST APIs created before March 29, 2021, the default is ``overwrite``. For REST APIs created after March 29, 2021, the new API definition takes precedence, but any container types such as endpoint configurations and binary media types are merged with the existing API. \n Use the default mode to define top-level ``RestApi`` properties in addition to using OpenAPI. Generally, it's preferred to use API Gateway's OpenAPI extensions to model these properties.",
    }),
  ),
  DisableExecuteApiEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  FailOnWarnings: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  BinaryMediaTypes: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the RestApi. A name is required if the REST API is not based on an OpenAPI specification.",
    }),
  ),
  SecurityPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ApiKeySourceType: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  EndpointConfiguration: Schema.optionalKey(EndpointConfiguration_1),
  Body: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "An OpenAPI specification that defines a set of RESTful APIs in JSON format. For YAML templates, you can also provide the specification in YAML format.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  EndpointAccessMode: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
/**
 * The AWSRestApiRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRestApiRelationshipIssues = [];
export const AWSRestApiResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("restapi"),
});
/**
 * The AWSRestApiResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSRestApiResource<
  Props = AWSRestApiProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "restapi";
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
        resource: "restapi",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSRestApiOutputs>["RestApiId"] {
    const value: Required<AWSRestApiOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        Schema.requiredKey(AWSRestApiOutputsSchema.fields.RestApiId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RootResourceId(): Required<AWSRestApiOutputs>["RootResourceId"] {
    const value: Required<AWSRestApiOutputs>["RootResourceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RootResourceId",
        Schema.requiredKey(AWSRestApiOutputsSchema.fields.RootResourceId),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSRestApiOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRestApiOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSRestApiDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRestApiResource<Props> {
  const resource: AWSRestApiResource<Props> = new AWSRestApiResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSRestApi resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRestApi = Effect.fn("AWSRestApi")(function* (input: {
  logicalId: string;
  props: AWSRestApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRestApiPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRestApiResourceTypeSchema, {
    propsSchema: AWSRestApiPropsSchema,
    requestSchema: AWSRestApiRequestSchema,
    outputsSchema: AWSRestApiOutputsSchema,
    props,
  });
  const resource: AWSRestApiResource = createAWSRestApiDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
