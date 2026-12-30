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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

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

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({ description: "" })
  .check(Schema.isUnique());

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({ description: "" })
  .check(Schema.isUnique());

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
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The ``EndpointConfiguration`` property type specifies the endpoint types and IP address types of a REST API.\n ``EndpointConfiguration`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource.",
  identifier: "EndpointConfiguration",
});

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

const ResourceInputItems_2 = Schema.Array(Tag).annotate({ description: "" });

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

const EndpointConfiguration_1 = Schema.Struct({
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Types: Schema.optionalKey(ResourceInputItems_1),
  VpcEndpointIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The ``EndpointConfiguration`` property type specifies the endpoint types and IP address types of a REST API.\n ``EndpointConfiguration`` is a property of the [AWS::ApiGateway::RestApi](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-restapi.html) resource.",
  identifier: "EndpointConfiguration_1",
});

export type AWSRestApiProps = typeof AWSRestApiPropsSchema.Type;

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
      Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
    ),
    Parameters: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String.check(resourcePattern_1),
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
          "This property applies only when you use OpenAPI to define your REST API. The ``Mode`` determines how API Gateway handles resource updates.\n Valid values are ``overwrite`` or ``merge``.\n For ``overwrite``, the new API definition replaces the existing one. The existing API identifier remains unchanged.\n  For ``merge``, the new API definition is merged with the existing API.\n If you don't specify this property, a default value is chosen. For REST APIs created before March 29, 2021, the default is ``overwrite``. For REST APIs created after March 29, 2021, the new API definition takes precedence, but any container types such as endpoint configurations and binary media types are merged with the existing API.\n Use the default mode to define top-level ``RestApi`` properties in addition to using OpenAPI. Generally, it's preferred to use API Gateway's OpenAPI extensions to model these properties.",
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

export type AWSRestApiOutputs = typeof AWSRestApiOutputsSchema.Type;

export const AWSRestApiOutputsSchema = Schema.Struct({
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RootResourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSRestApiRequest = typeof AWSRestApiRequestSchema.Type;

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
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  Parameters: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
      Schema.String,
    ]).annotate({ description: "" }),
  ),
  CloneFrom: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This property applies only when you use OpenAPI to define your REST API. The ``Mode`` determines how API Gateway handles resource updates.\n Valid values are ``overwrite`` or ``merge``.\n For ``overwrite``, the new API definition replaces the existing one. The existing API identifier remains unchanged.\n  For ``merge``, the new API definition is merged with the existing API.\n If you don't specify this property, a default value is chosen. For REST APIs created before March 29, 2021, the default is ``overwrite``. For REST APIs created after March 29, 2021, the new API definition takes precedence, but any container types such as endpoint configurations and binary media types are merged with the existing API.\n Use the default mode to define top-level ``RestApi`` properties in addition to using OpenAPI. Generally, it's preferred to use API Gateway's OpenAPI extensions to model these properties.",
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
 * The AWSRestApiResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRestApiResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("restapi"),
});

/**
 * The AWSRestApiResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRestApiResource<
  Props = AWSRestApiProps,
> extends ResourceDeclaration<typeof AWSRestApiResourceTypeSchema.Type, Props> {
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput(
      "RestApiId",
      Schema.requiredKey(AWSRestApiOutputsSchema.fields.RestApiId),
    );
  }
  /**
   * The RootResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RootResourceId() {
    return this.readOutput(
      "RootResourceId",
      Schema.requiredKey(AWSRestApiOutputsSchema.fields.RootResourceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRestApiOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRestApiOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRestApiDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRestApiDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRestApiResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRestApiResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRestApiResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRestApiResource(fields);
}

/**
 * The AWSRestApi function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRestApi = Effect.fn("AWSRestApi")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRestApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRestApiPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRestApiResourceTypeSchema,
    {
      propsSchema: AWSRestApiPropsSchema,
      requestSchema: AWSRestApiRequestSchema,
      outputsSchema: AWSRestApiOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRestApiResource = createAWSRestApiDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
