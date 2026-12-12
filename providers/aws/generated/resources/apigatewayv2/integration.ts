// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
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

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws|aws-cn|aws-us-gov):iam::[0-9]*:(role|user|group)\\/.*",
    "u",
  ),
);

const ResponseParameter = Schema.Struct({
  Destination: Schema.optionalKey(Schema.String),
  Source: Schema.optionalKey(Schema.String),
}).annotate({
  description: "response parameter",
  identifier: "ResponseParameter",
});

const ResponseParameterList = Schema.Array(ResponseParameter).annotate({
  description: "list of response parameters",
  identifier: "ResponseParameterList",
});

const ResponseParameterMap = Schema.Struct({
  ResponseParameters: Schema.optionalKey(ResponseParameterList),
}).annotate({
  description: "map of response parameter lists",
  identifier: "ResponseParameterMap",
});

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  ResponseParameterMap,
).annotate({
  description:
    "Parameters that transform the HTTP response from a backend integration before returning the response to clients. Supported only for HTTP APIs.",
});

const TlsConfig = Schema.Struct({
  ServerNameToVerify: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "The TlsConfig property specifies the TLS configuration for a private integration. Supported only for HTTP APIs.",
  identifier: "TlsConfig",
});

export type AWSIntegrationProps = typeof AWSIntegrationPropsSchema.Type;

export const AWSIntegrationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "apigatewayv2",
    resource: "integration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"]],
    },
    primaryIdentifier: ["/properties/ApiId", "/properties/IntegrationId"],
  },
);

export const AWSIntegrationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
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
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
    ConnectionId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigatewayv2"),
              resource: Schema.Literal("vpclink"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VpcLinkId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the VPC link for a private integration. Supported only for HTTP APIs.",
        }),
      ]),
    ),
    ConnectionType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.",
      }),
    ),
    ContentHandlingStrategy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT.",
      }),
    ),
    CredentialsArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter.",
        }).check(resourcePattern_2),
      ]),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the integration.",
      }),
    ),
    IntegrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "Specifies the integration's HTTP method type.",
      }),
    ),
    IntegrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke.",
      }),
    ),
    IntegrationType: Schema.String.annotate({
      description: "The integration type of an integration.",
    }),
    IntegrationUri: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("function"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "For a Lambda integration, specify the URI of a Lambda function. For an HTTP integration, specify a fully-qualified URL. For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service.",
        }),
      ]),
    ),
    PassthroughBehavior: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.",
      }),
    ),
    PayloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the format of the payload sent to an integration. Required for HTTP APIs. For HTTP APIs, supported values for Lambda proxy integrations are 1.0 and 2.0 For all other integrations, 1.0 is the only supported value.",
      }),
    ),
    RequestParameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "A key-value map specifying parameters." }),
    ),
    RequestTemplates: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "A map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client.",
      }),
    ),
    ResponseParameters: Schema.optionalKey(ResourceInputProperties),
    TemplateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The template selection expression for the integration. Supported only for WebSocket APIs.",
      }),
    ),
    TimeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Custom timeout between 50 and 29000 milliseconds for WebSocket APIs and between 50 and 30000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.",
      }).check(Schema.isInt()),
    ),
    TlsConfig: Schema.optionalKey(TlsConfig),
  }),
  AWSIntegrationResourceSchema,
);

export type AWSIntegrationOutputs = typeof AWSIntegrationOutputsSchema.Type;

export const AWSIntegrationOutputsSchema = Schema.Struct({
  IntegrationId: Schema.optionalKey(
    Schema.String.annotate({ description: "The integration ID." }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

export type AWSIntegrationRequest = typeof AWSIntegrationRequestSchema.Type;

export const AWSIntegrationRequestSchema = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  ConnectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the VPC link for a private integration. Supported only for HTTP APIs.",
    }),
  ),
  ConnectionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.",
    }),
  ),
  ContentHandlingStrategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT.",
    }),
  ),
  CredentialsArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter.",
    }).check(resourcePattern_2),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the integration.",
    }),
  ),
  IntegrationMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the integration's HTTP method type.",
    }),
  ),
  IntegrationSubtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke.",
    }),
  ),
  IntegrationType: Schema.String.annotate({
    description: "The integration type of an integration.",
  }),
  IntegrationUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For a Lambda integration, specify the URI of a Lambda function. For an HTTP integration, specify a fully-qualified URL. For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service.",
    }),
  ),
  PassthroughBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.",
    }),
  ),
  PayloadFormatVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the format of the payload sent to an integration. Required for HTTP APIs. For HTTP APIs, supported values for Lambda proxy integrations are 1.0 and 2.0 For all other integrations, 1.0 is the only supported value.",
    }),
  ),
  RequestParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "A key-value map specifying parameters." }),
  ),
  RequestTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client.",
    }),
  ),
  ResponseParameters: Schema.optionalKey(ResourceInputProperties),
  TemplateSelectionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The template selection expression for the integration. Supported only for WebSocket APIs.",
    }),
  ),
  TimeoutInMillis: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Custom timeout between 50 and 29000 milliseconds for WebSocket APIs and between 50 and 30000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.",
    }).check(Schema.isInt()),
  ),
  TlsConfig: Schema.optionalKey(TlsConfig),
});

export const AWSIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("integration"),
});

/**
 * The AWSIntegrationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSIntegrationResource<
  Props = AWSIntegrationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "integration";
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
        service: "apigatewayv2",
        resource: "integration",
      },
    });
  }
  /**
   * The IntegrationId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get IntegrationId(): Required<AWSIntegrationOutputs>["IntegrationId"] {
    const value: Required<AWSIntegrationOutputs>["IntegrationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "IntegrationId",
        Schema.requiredKey(AWSIntegrationOutputsSchema.fields.IntegrationId),
      );
    return value;
  }
  /**
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ApiId(): Required<AWSIntegrationOutputs>["ApiId"] {
    const value: Required<AWSIntegrationOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSIntegrationOutputsSchema.fields.ApiId,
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
  output<Name extends keyof typeof AWSIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSIntegrationOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSIntegrationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSIntegrationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResource<Props> {
  const resource: AWSIntegrationResource<Props> =
    new AWSIntegrationResource<Props>(key, props, binding);
  return resource;
}

export const AWSIntegration = Effect.fn("AWSIntegration")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSIntegrationPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSIntegrationResourceTypeSchema, {
    propsSchema: AWSIntegrationPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSIntegrationRequestSchema,
    outputsSchema: AWSIntegrationOutputsSchema,
    props,
  });
  const resource: AWSIntegrationResource = createAWSIntegrationDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
