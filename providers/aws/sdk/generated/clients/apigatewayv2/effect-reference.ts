import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import type * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import type { SchemaError } from "effect/Schema";
import * as Schema from "effect/Schema";

export type Cors = {
  readonly allowCredentials?: boolean;
  readonly allowHeaders?: globalThis.ReadonlyArray<string>;
  readonly allowMethods?: globalThis.ReadonlyArray<string>;
  readonly allowOrigins?: globalThis.ReadonlyArray<string>;
  readonly exposeHeaders?: globalThis.ReadonlyArray<string>;
  readonly maxAge?: number;
} & { readonly [x: string]: Schema.Json };

export const Cors = Schema.StructWithRest(
  Schema.Struct({
    allowCredentials: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.</p>",
      }),
    ),
    allowHeaders: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>Represents a collection of allowed headers. Supported only for HTTP APIs.</p>",
      }),
    ),
    allowMethods: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description:
          "<p>Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.</p>",
      }),
    ),
    allowOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>Represents a collection of allowed origins. Supported only for HTTP APIs.</p>",
      }),
    ),
    exposeHeaders: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>Represents a collection of exposed headers. Supported only for HTTP APIs.</p>",
      }),
    ),
    maxAge: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    '<p>Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.</p>',
  identifier: "Cors",
});

export type IpAddressType = "ipv4" | "dualstack";

export const IpAddressType = Schema.Literals(["ipv4", "dualstack"]).annotate({
  description:
    "<p>The IP address types that can invoke your API or domain name.</p>",
  identifier: "IpAddressType",
});

export type ProtocolType = "WEBSOCKET" | "HTTP";

export const ProtocolType = Schema.Literals(["WEBSOCKET", "HTTP"]).annotate({
  description: "Represents a protocol type.",
  identifier: "ProtocolType",
});

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: "<p>A string with a length between [0-1600].</p>",
  }),
)
  .annotate({
    description:
      "<p>Represents a collection of tags associated with the resource.</p>",
  })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Tags",
    }),
  );

export type CreateApiRequestContent = {
  readonly apiKeySelectionExpression?: string;
  readonly corsConfiguration?: Cors;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly disableSchemaValidation?: boolean;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly ipAddressType?: IpAddressType;
  readonly name: string;
  readonly protocolType: ProtocolType;
  readonly routeKey?: string;
  readonly routeSelectionExpression?: string;
  readonly tags?: Tags;
  readonly target?: string;
  readonly version?: string;
} & { readonly [x: string]: Schema.Json };

export const CreateApiRequestContent = Schema.StructWithRest(
  Schema.Struct({
    apiKeySelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.</p>',
      }),
    ),
    corsConfiguration: Schema.optionalKey(Cors),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null. Currently, this property is not used for HTTP integrations. Supported only for HTTP APIs.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the API.</p>",
      }),
    ),
    disableSchemaValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Avoid validating models when creating a deployment. Supported only for WebSocket APIs.</p>",
      }),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.</p>",
      }),
    ),
    ipAddressType: Schema.optionalKey(IpAddressType),
    name: Schema.String.annotate({
      description: "<p>The name of the API.</p>",
    }),
    protocolType: ProtocolType,
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. If you don't specify a routeKey, a default route of $default is created. The $default route acts as a catch-all for any request made to your API, for a particular stage. The $default route key can't be modified. You can add routes after creating the API, and you can update the route keys of additional routes. Supported only for HTTP APIs.</p>",
      }),
    ),
    routeSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.</p>",
      }),
    ),
    tags: Schema.optionalKey(Tags),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. Quick create produces an API with an integration, a default catch-all route, and a default stage which is configured to automatically deploy changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. Supported only for HTTP APIs.</p>",
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>A version identifier for the API.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Creates a new Api resource to represent an API.</p>",
  identifier: "CreateApiRequestContent",
});

export type CreateApiResponseContent = {
  readonly apiEndpoint?: string;
  readonly apiGatewayManaged?: boolean;
  readonly apiId?: string;
  readonly apiKeySelectionExpression?: string;
  readonly corsConfiguration?: Cors;
  readonly createdDate?: string;
  readonly description?: string;
  readonly disableSchemaValidation?: boolean;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly importInfo?: globalThis.ReadonlyArray<string>;
  readonly ipAddressType?: IpAddressType;
  readonly name?: string;
  readonly protocolType?: ProtocolType;
  readonly routeSelectionExpression?: string;
  readonly tags?: Tags;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const CreateApiResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiEndpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.</p>",
      }),
    ),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.</p>",
      }),
    ),
    apiId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The API ID.</p>" }),
    ),
    apiKeySelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.</p>',
      }),
    ),
    corsConfiguration: Schema.optionalKey(Cors),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the API was created.</p>",
        format: "date-time",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the API.</p>",
      }),
    ),
    disableSchemaValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Avoid validating models when creating a deployment. Supported only for WebSocket APIs.</p>",
      }),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.</p>",
      }),
    ),
    importInfo: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.</p>",
      }),
    ),
    ipAddressType: Schema.optionalKey(IpAddressType),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the API.</p>" }),
    ),
    protocolType: Schema.optionalKey(ProtocolType),
    routeSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.</p>",
      }),
    ),
    tags: Schema.optionalKey(Tags),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>A version identifier for the API.</p>",
      }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The warning messages reported when failonwarnings is turned on during API import.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateApiResponseContent" });

export type BadRequestExceptionResponseContent = {
  readonly message?: string;
} & { readonly [x: string]: Schema.Json };

export const BadRequestExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Describes the error encountered.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The request is not valid, for example, the input is incomplete or incorrect. See the accompanying error message for details.</p>",
  identifier: "BadRequestExceptionResponseContent",
});

export type NotFoundExceptionResponseContent = {
  readonly message?: string;
  readonly resourceType?: string;
} & { readonly [x: string]: Schema.Json };

export const NotFoundExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Describes the error encountered.</p>",
      }),
    ),
    resourceType: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The resource type.</p>" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The resource specified in the request was not found. See the message field for more information.</p>",
  identifier: "NotFoundExceptionResponseContent",
});

export type ConflictExceptionResponseContent = { readonly message?: string } & {
  readonly [x: string]: Schema.Json;
};

export const ConflictExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Describes the error encountered.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The requested operation would cause a conflict with the current state of a service resource associated with the request. Resolve the conflict before retrying this request. See the accompanying error message for details.</p>",
  identifier: "ConflictExceptionResponseContent",
});

export type TooManyRequestsExceptionResponseContent = {
  readonly limitType?: string;
  readonly message?: string;
} & { readonly [x: string]: Schema.Json };

export const TooManyRequestsExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({
    limitType: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The limit type.</p>" }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Describes the error encountered.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>A limit has been exceeded. See the accompanying error message for details.</p>",
  identifier: "TooManyRequestsExceptionResponseContent",
});

export type ConnectionType = "INTERNET" | "VPC_LINK";

export const ConnectionType = Schema.Literals([
  "INTERNET",
  "VPC_LINK",
]).annotate({
  description: "<p>Represents a connection type.</p>",
  identifier: "ConnectionType",
});

export type ContentHandlingStrategy = "CONVERT_TO_BINARY" | "CONVERT_TO_TEXT";

export const ContentHandlingStrategy = Schema.Literals([
  "CONVERT_TO_BINARY",
  "CONVERT_TO_TEXT",
]).annotate({
  description:
    "<p>Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.</p>",
  identifier: "ContentHandlingStrategy",
});

export type IntegrationType =
  | "AWS"
  | "HTTP"
  | "MOCK"
  | "HTTP_PROXY"
  | "AWS_PROXY";

export const IntegrationType = Schema.Literals([
  "AWS",
  "HTTP",
  "MOCK",
  "HTTP_PROXY",
  "AWS_PROXY",
]).annotate({
  description: "<p>Represents an API method integration type.</p>",
  identifier: "IntegrationType",
});

export type PassthroughBehavior =
  | "WHEN_NO_MATCH"
  | "NEVER"
  | "WHEN_NO_TEMPLATES";

export const PassthroughBehavior = Schema.Literals([
  "WHEN_NO_MATCH",
  "NEVER",
  "WHEN_NO_TEMPLATES",
]).annotate({
  description:
    "<p>Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.</p>",
  identifier: "PassthroughBehavior",
});

export type IntegrationParameters = { readonly [x: string]: string };

export const IntegrationParameters = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: "<p>A string with a length between [1-512].</p>",
  }),
)
  .annotate({
    description:
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
  })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "IntegrationParameters",
    }),
  );

export type TemplateMap = { readonly [x: string]: string };

export const TemplateMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: "<p>A string with a length between [0-32768].</p>",
  }),
)
  .annotate({
    description:
      "<p>A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.</p>",
  })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TemplateMap",
    }),
  );

export type ResponseParameters = {
  readonly [x: string]: IntegrationParameters;
};

export const ResponseParameters = Schema.Record(
  Schema.String,
  IntegrationParameters,
)
  .annotate({
    description:
      "<p>Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.</p>",
  })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ResponseParameters",
    }),
  );

export type TlsConfigInput = { readonly serverNameToVerify?: string } & {
  readonly [x: string]: Schema.Json;
};

export const TlsConfigInput = Schema.StructWithRest(
  Schema.Struct({
    serverNameToVerify: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.</p>",
  identifier: "TlsConfigInput",
});

export type CreateIntegrationRequestContent = {
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly integrationMethod?: string;
  readonly integrationSubtype?: string;
  readonly integrationType: IntegrationType;
  readonly integrationUri?: string;
  readonly passthroughBehavior?: PassthroughBehavior;
  readonly payloadFormatVersion?: string;
  readonly requestParameters?: IntegrationParameters;
  readonly requestTemplates?: TemplateMap;
  readonly responseParameters?: ResponseParameters;
  readonly templateSelectionExpression?: string;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfigInput;
} & { readonly [x: string]: Schema.Json };

export const CreateIntegrationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    connectionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ID of the VPC link for a private integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    connectionType: Schema.optionalKey(ConnectionType),
    contentHandlingStrategy: Schema.optionalKey(ContentHandlingStrategy),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the integration.</p>",
      }),
    ),
    integrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Specifies the integration's HTTP method type.</p>",
      }),
    ),
    integrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.</p>',
      }),
    ),
    integrationType: IntegrationType,
    integrationUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
      }),
    ),
    passthroughBehavior: Schema.optionalKey(PassthroughBehavior),
    payloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the only supported value. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html">Working with AWS Lambda proxy integrations for HTTP APIs</a>.</p>',
      }),
    ),
    requestParameters: Schema.optionalKey(IntegrationParameters),
    requestTemplates: Schema.optionalKey(TemplateMap),
    responseParameters: Schema.optionalKey(ResponseParameters),
    templateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The template selection expression for the integration.</p>",
      }),
    ),
    timeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
    ),
    tlsConfig: Schema.optionalKey(TlsConfigInput),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>Creates a new Integration resource to represent an integration.</p>",
  identifier: "CreateIntegrationRequestContent",
});

export type TlsConfig = { readonly serverNameToVerify?: string } & {
  readonly [x: string]: Schema.Json;
};

export const TlsConfig = Schema.StructWithRest(
  Schema.Struct({
    serverNameToVerify: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.</p>",
  identifier: "TlsConfig",
});

export type CreateIntegrationResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly integrationId?: string;
  readonly integrationMethod?: string;
  readonly integrationResponseSelectionExpression?: string;
  readonly integrationSubtype?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationUri?: string;
  readonly passthroughBehavior?: PassthroughBehavior;
  readonly payloadFormatVersion?: string;
  readonly requestParameters?: IntegrationParameters;
  readonly requestTemplates?: TemplateMap;
  readonly responseParameters?: ResponseParameters;
  readonly templateSelectionExpression?: string;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfig;
} & { readonly [x: string]: Schema.Json };

export const CreateIntegrationResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.</p>",
      }),
    ),
    connectionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ID of the VPC link for a private integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    connectionType: Schema.optionalKey(ConnectionType),
    contentHandlingStrategy: Schema.optionalKey(ContentHandlingStrategy),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the description of an integration.</p>",
      }),
    ),
    integrationId: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the identifier of an integration.</p>",
      }),
    ),
    integrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Specifies the integration's HTTP method type.</p>",
      }),
    ),
    integrationResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.</p>',
      }),
    ),
    integrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.</p>',
      }),
    ),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
      }),
    ),
    passthroughBehavior: Schema.optionalKey(PassthroughBehavior),
    payloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the only supported value. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html">Working with AWS Lambda proxy integrations for HTTP APIs</a>.</p>',
      }),
    ),
    requestParameters: Schema.optionalKey(IntegrationParameters),
    requestTemplates: Schema.optionalKey(TemplateMap),
    responseParameters: Schema.optionalKey(ResponseParameters),
    templateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The template selection expression for the integration. Supported only for WebSocket APIs.</p>",
      }),
    ),
    timeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
    ),
    tlsConfig: Schema.optionalKey(TlsConfig),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateIntegrationResponseContent" });

export type CreateModelRequestContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly name: string;
  readonly schema: string;
} & { readonly [x: string]: Schema.Json };

export const CreateModelRequestContent = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The content-type for the model, for example, "application/json".</p>',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the model.</p>",
      }),
    ),
    name: Schema.String.annotate({
      description: "<p>The name of the model. Must be alphanumeric.</p>",
    }),
    schema: Schema.String.annotate({
      description:
        "<p>The schema for the model. For application/json models, this should be JSON schema draft 4 model.</p>",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Creates a new Model.</p>",
  identifier: "CreateModelRequestContent",
});

export type CreateModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
} & { readonly [x: string]: Schema.Json };

export const CreateModelResponseContent = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The content-type for the model, for example, "application/json".</p>',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the model.</p>",
      }),
    ),
    modelId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The model identifier.</p>" }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The name of the model. Must be alphanumeric.</p>",
      }),
    ),
    schema: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The schema for the model. For application/json models, this should be JSON schema draft 4 model.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateModelResponseContent" });

export type AuthorizationType = "NONE" | "AWS_IAM" | "CUSTOM" | "JWT";

export const AuthorizationType = Schema.Literals([
  "NONE",
  "AWS_IAM",
  "CUSTOM",
  "JWT",
]).annotate({
  description:
    "<p>The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.</p>",
  identifier: "AuthorizationType",
});

export type RouteModels = { readonly [x: string]: string };

export const RouteModels = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: "<p>A string with a length between [1-128].</p>",
  }),
)
  .annotate({ description: "<p>The route models.</p>" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RouteModels",
    }),
  );

export type ParameterConstraints = { readonly required?: boolean } & {
  readonly [x: string]: Schema.Json;
};

export const ParameterConstraints = Schema.StructWithRest(
  Schema.Struct({
    required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "<p>Whether or not the parameter is required.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>Validation constraints imposed on parameters of a request (path, query string, headers).</p>",
  identifier: "ParameterConstraints",
});

export type RouteParameters = { readonly [x: string]: ParameterConstraints };

export const RouteParameters = Schema.Record(
  Schema.String,
  ParameterConstraints,
)
  .annotate({ description: "<p>The route parameters.</p>" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RouteParameters",
    }),
  );

export type CreateRouteRequestContent = {
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly routeKey: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
} & { readonly [x: string]: Schema.Json };

export const CreateRouteRequestContent = Schema.StructWithRest(
  Schema.Struct({
    apiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API key is required for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    authorizationScopes: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description: "<p>The authorization scopes supported by this route.</p>",
      }),
    ),
    authorizationType: Schema.optionalKey(AuthorizationType),
    authorizerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.</p>",
      }),
    ),
    modelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The model selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    operationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The operation name for the route.</p>",
      }),
    ),
    requestModels: Schema.optionalKey(RouteModels),
    requestParameters: Schema.optionalKey(RouteParameters),
    routeKey: Schema.String.annotate({
      description: "<p>The route key for the route.</p>",
    }),
    routeResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route response selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The target for the route.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Creates a new Route resource to represent a route.</p>",
  identifier: "CreateRouteRequestContent",
});

export type CreateRouteResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly routeId?: string;
  readonly routeKey?: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
} & { readonly [x: string]: Schema.Json };

export const CreateRouteResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.</p>",
      }),
    ),
    apiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API key is required for this route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    authorizationScopes: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description:
          "<p>A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.</p>",
      }),
    ),
    authorizationType: Schema.optionalKey(AuthorizationType),
    authorizerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.</p>",
      }),
    ),
    modelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The model selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    operationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The operation name for the route.</p>",
      }),
    ),
    requestModels: Schema.optionalKey(RouteModels),
    requestParameters: Schema.optionalKey(RouteParameters),
    routeId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The route ID.</p>" }),
    ),
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The route key for the route.</p>",
      }),
    ),
    routeResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route response selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The target for the route.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateRouteResponseContent" });

export type AccessLogSettings = {
  readonly destinationArn?: string;
  readonly format?: string;
} & { readonly [x: string]: Schema.Json };

export const AccessLogSettings = Schema.StructWithRest(
  Schema.Struct({
    destinationArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ARN of the CloudWatch Logs log group to receive access logs.</p>",
      }),
    ),
    format: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Settings for logging access in a stage.</p>",
  identifier: "AccessLogSettings",
});

export type LoggingLevel = "ERROR" | "INFO" | "OFF";

export const LoggingLevel = Schema.Literals(["ERROR", "INFO", "OFF"]).annotate({
  description: "<p>The logging level.</p>",
  identifier: "LoggingLevel",
});

export type RouteSettings = {
  readonly dataTraceEnabled?: boolean;
  readonly detailedMetricsEnabled?: boolean;
  readonly loggingLevel?: LoggingLevel;
  readonly throttlingBurstLimit?: number;
  readonly throttlingRateLimit?: number;
} & { readonly [x: string]: Schema.Json };

export const RouteSettings = Schema.StructWithRest(
  Schema.Struct({
    dataTraceEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.</p>",
      }),
    ),
    detailedMetricsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "<p>Specifies whether detailed metrics are enabled.</p>",
      }),
    ),
    loggingLevel: Schema.optionalKey(LoggingLevel),
    throttlingBurstLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description: "<p>Specifies the throttling burst limit.</p>",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    throttlingRateLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description: "<p>Specifies the throttling rate limit.</p>",
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Represents a collection of route settings.</p>",
  identifier: "RouteSettings",
});

export type RouteSettingsMap = { readonly [x: string]: RouteSettings };

export const RouteSettingsMap = Schema.Record(Schema.String, RouteSettings)
  .annotate({ description: "<p>The route settings map.</p>" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RouteSettingsMap",
    }),
  );

export type StageVariablesMap = { readonly [x: string]: string };

export const StageVariablesMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({
    description: "<p>A string with a length between [0-2048].</p>",
  }),
)
  .annotate({ description: "<p>The stage variable map.</p>" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "StageVariablesMap",
    }),
  );

export type CreateStageRequestContent = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageName: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
} & { readonly [x: string]: Schema.Json };

export const CreateStageRequestContent = Schema.StructWithRest(
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(AccessLogSettings),
    autoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether updates to an API automatically trigger a new deployment. The default value is false.</p>",
      }),
    ),
    clientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.</p>",
      }),
    ),
    defaultRouteSettings: Schema.optionalKey(RouteSettings),
    deploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The deployment identifier of the API stage.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description for the API stage.</p>",
      }),
    ),
    routeSettings: Schema.optionalKey(RouteSettingsMap),
    stageName: Schema.String.annotate({
      description: "<p>The name of the stage.</p>",
    }),
    stageVariables: Schema.optionalKey(StageVariablesMap),
    tags: Schema.optionalKey(Tags),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Creates a new Stage resource to represent a stage.</p>",
  identifier: "CreateStageRequestContent",
});

export type CreateStageResponseContent = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly apiGatewayManaged?: boolean;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly createdDate?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly lastDeploymentStatusMessage?: string;
  readonly lastUpdatedDate?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageName?: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
} & { readonly [x: string]: Schema.Json };

export const CreateStageResponseContent = Schema.StructWithRest(
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(AccessLogSettings),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.</p>",
      }),
    ),
    autoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether updates to an API automatically trigger a new deployment. The default value is false.</p>",
      }),
    ),
    clientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.</p>",
      }),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was created.</p>",
        format: "date-time",
      }),
    ),
    defaultRouteSettings: Schema.optionalKey(RouteSettings),
    deploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the stage.</p>",
      }),
    ),
    lastDeploymentStatusMessage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.</p>",
      }),
    ),
    lastUpdatedDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was last updated.</p>",
        format: "date-time",
      }),
    ),
    routeSettings: Schema.optionalKey(RouteSettingsMap),
    stageName: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the stage.</p>" }),
    ),
    stageVariables: Schema.optionalKey(StageVariablesMap),
    tags: Schema.optionalKey(Tags),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "CreateStageResponseContent" });

export type GetApiResponseContent = {
  readonly apiEndpoint?: string;
  readonly apiGatewayManaged?: boolean;
  readonly apiId?: string;
  readonly apiKeySelectionExpression?: string;
  readonly corsConfiguration?: Cors;
  readonly createdDate?: string;
  readonly description?: string;
  readonly disableSchemaValidation?: boolean;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly importInfo?: globalThis.ReadonlyArray<string>;
  readonly ipAddressType?: IpAddressType;
  readonly name?: string;
  readonly protocolType?: ProtocolType;
  readonly routeSelectionExpression?: string;
  readonly tags?: Tags;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const GetApiResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiEndpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.</p>",
      }),
    ),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.</p>",
      }),
    ),
    apiId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The API ID.</p>" }),
    ),
    apiKeySelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.</p>',
      }),
    ),
    corsConfiguration: Schema.optionalKey(Cors),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the API was created.</p>",
        format: "date-time",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the API.</p>",
      }),
    ),
    disableSchemaValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Avoid validating models when creating a deployment. Supported only for WebSocket APIs.</p>",
      }),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.</p>",
      }),
    ),
    importInfo: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.</p>",
      }),
    ),
    ipAddressType: Schema.optionalKey(IpAddressType),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the API.</p>" }),
    ),
    protocolType: Schema.optionalKey(ProtocolType),
    routeSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.</p>",
      }),
    ),
    tags: Schema.optionalKey(Tags),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>A version identifier for the API.</p>",
      }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The warning messages reported when failonwarnings is turned on during API import.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetApiResponseContent" });

export type UpdateApiRequestContent = {
  readonly apiKeySelectionExpression?: string;
  readonly corsConfiguration?: Cors;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly disableSchemaValidation?: boolean;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly ipAddressType?: IpAddressType;
  readonly name?: string;
  readonly routeKey?: string;
  readonly routeSelectionExpression?: string;
  readonly target?: string;
  readonly version?: string;
} & { readonly [x: string]: Schema.Json };

export const UpdateApiRequestContent = Schema.StructWithRest(
  Schema.Struct({
    apiKeySelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.</p>',
      }),
    ),
    corsConfiguration: Schema.optionalKey(Cors),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter. Currently, this property is not used for HTTP integrations. If provided, this value replaces the credentials associated with the quick create integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the API.</p>",
      }),
    ),
    disableSchemaValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Avoid validating models when creating a deployment. Supported only for WebSocket APIs.</p>",
      }),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.</p>",
      }),
    ),
    ipAddressType: Schema.optionalKey(IpAddressType),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the API.</p>" }),
    ),
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. If not specified, the route created using quick create is kept. Otherwise, this value replaces the route key of the quick create route. Additional routes may still be added after the API is updated. Supported only for HTTP APIs.</p>",
      }),
    ),
    routeSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>This property is part of quick create. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. The value provided updates the integration URI and integration type. You can update a quick-created target, but you can't remove it from an API. Supported only for HTTP APIs.</p>",
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>A version identifier for the API.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Updates an Api.</p>",
  identifier: "UpdateApiRequestContent",
});

export type UpdateApiResponseContent = {
  readonly apiEndpoint?: string;
  readonly apiGatewayManaged?: boolean;
  readonly apiId?: string;
  readonly apiKeySelectionExpression?: string;
  readonly corsConfiguration?: Cors;
  readonly createdDate?: string;
  readonly description?: string;
  readonly disableSchemaValidation?: boolean;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly importInfo?: globalThis.ReadonlyArray<string>;
  readonly ipAddressType?: IpAddressType;
  readonly name?: string;
  readonly protocolType?: ProtocolType;
  readonly routeSelectionExpression?: string;
  readonly tags?: Tags;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const UpdateApiResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiEndpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.</p>",
      }),
    ),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.</p>",
      }),
    ),
    apiId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The API ID.</p>" }),
    ),
    apiKeySelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.</p>',
      }),
    ),
    corsConfiguration: Schema.optionalKey(Cors),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the API was created.</p>",
        format: "date-time",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the API.</p>",
      }),
    ),
    disableSchemaValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Avoid validating models when creating a deployment. Supported only for WebSocket APIs.</p>",
      }),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.</p>",
      }),
    ),
    importInfo: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.</p>",
      }),
    ),
    ipAddressType: Schema.optionalKey(IpAddressType),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the API.</p>" }),
    ),
    protocolType: Schema.optionalKey(ProtocolType),
    routeSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.</p>",
      }),
    ),
    tags: Schema.optionalKey(Tags),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>A version identifier for the API.</p>",
      }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "<p>The warning messages reported when failonwarnings is turned on during API import.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UpdateApiResponseContent" });

export type GetIntegrationResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly integrationId?: string;
  readonly integrationMethod?: string;
  readonly integrationResponseSelectionExpression?: string;
  readonly integrationSubtype?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationUri?: string;
  readonly passthroughBehavior?: PassthroughBehavior;
  readonly payloadFormatVersion?: string;
  readonly requestParameters?: IntegrationParameters;
  readonly requestTemplates?: TemplateMap;
  readonly responseParameters?: ResponseParameters;
  readonly templateSelectionExpression?: string;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfig;
} & { readonly [x: string]: Schema.Json };

export const GetIntegrationResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.</p>",
      }),
    ),
    connectionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ID of the VPC link for a private integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    connectionType: Schema.optionalKey(ConnectionType),
    contentHandlingStrategy: Schema.optionalKey(ContentHandlingStrategy),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the description of an integration.</p>",
      }),
    ),
    integrationId: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the identifier of an integration.</p>",
      }),
    ),
    integrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Specifies the integration's HTTP method type.</p>",
      }),
    ),
    integrationResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.</p>',
      }),
    ),
    integrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.</p>',
      }),
    ),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
      }),
    ),
    passthroughBehavior: Schema.optionalKey(PassthroughBehavior),
    payloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the only supported value. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html">Working with AWS Lambda proxy integrations for HTTP APIs</a>.</p>',
      }),
    ),
    requestParameters: Schema.optionalKey(IntegrationParameters),
    requestTemplates: Schema.optionalKey(TemplateMap),
    responseParameters: Schema.optionalKey(ResponseParameters),
    templateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The template selection expression for the integration. Supported only for WebSocket APIs.</p>",
      }),
    ),
    timeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
    ),
    tlsConfig: Schema.optionalKey(TlsConfig),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetIntegrationResponseContent" });

export type UpdateIntegrationRequestContent = {
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly integrationMethod?: string;
  readonly integrationSubtype?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationUri?: string;
  readonly passthroughBehavior?: PassthroughBehavior;
  readonly payloadFormatVersion?: string;
  readonly requestParameters?: IntegrationParameters;
  readonly requestTemplates?: TemplateMap;
  readonly responseParameters?: ResponseParameters;
  readonly templateSelectionExpression?: string;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfigInput;
} & { readonly [x: string]: Schema.Json };

export const UpdateIntegrationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    connectionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ID of the VPC link for a private integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    connectionType: Schema.optionalKey(ConnectionType),
    contentHandlingStrategy: Schema.optionalKey(ContentHandlingStrategy),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the integration</p>",
      }),
    ),
    integrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Specifies the integration's HTTP method type.</p>",
      }),
    ),
    integrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.</p>',
      }),
    ),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
      }),
    ),
    passthroughBehavior: Schema.optionalKey(PassthroughBehavior),
    payloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the only supported value. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html">Working with AWS Lambda proxy integrations for HTTP APIs</a>.</p>',
      }),
    ),
    requestParameters: Schema.optionalKey(IntegrationParameters),
    requestTemplates: Schema.optionalKey(TemplateMap),
    responseParameters: Schema.optionalKey(ResponseParameters),
    templateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The template selection expression for the integration.</p>",
      }),
    ),
    timeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
    ),
    tlsConfig: Schema.optionalKey(TlsConfigInput),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Updates an Integration.</p>",
  identifier: "UpdateIntegrationRequestContent",
});

export type UpdateIntegrationResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly integrationId?: string;
  readonly integrationMethod?: string;
  readonly integrationResponseSelectionExpression?: string;
  readonly integrationSubtype?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationUri?: string;
  readonly passthroughBehavior?: PassthroughBehavior;
  readonly payloadFormatVersion?: string;
  readonly requestParameters?: IntegrationParameters;
  readonly requestTemplates?: TemplateMap;
  readonly responseParameters?: ResponseParameters;
  readonly templateSelectionExpression?: string;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfig;
} & { readonly [x: string]: Schema.Json };

export const UpdateIntegrationResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.</p>",
      }),
    ),
    connectionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The ID of the VPC link for a private integration. Supported only for HTTP APIs.</p>",
      }),
    ),
    connectionType: Schema.optionalKey(ConnectionType),
    contentHandlingStrategy: Schema.optionalKey(ContentHandlingStrategy),
    credentialsArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the description of an integration.</p>",
      }),
    ),
    integrationId: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Represents the identifier of an integration.</p>",
      }),
    ),
    integrationMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>Specifies the integration's HTTP method type.</p>",
      }),
    ),
    integrationResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.</p>',
      }),
    ),
    integrationSubtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.</p>',
      }),
    ),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
      }),
    ),
    passthroughBehavior: Schema.optionalKey(PassthroughBehavior),
    payloadFormatVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the format of the payload sent to an integration. Required for HTTP APIs. Supported values for Lambda proxy integrations are 1.0 and 2.0. For all other integrations, 1.0 is the only supported value. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html">Working with AWS Lambda proxy integrations for HTTP APIs</a>.</p>',
      }),
    ),
    requestParameters: Schema.optionalKey(IntegrationParameters),
    requestTemplates: Schema.optionalKey(TemplateMap),
    responseParameters: Schema.optionalKey(ResponseParameters),
    templateSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The template selection expression for the integration. Supported only for WebSocket APIs.</p>",
      }),
    ),
    timeoutInMillis: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.</p>",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
    ),
    tlsConfig: Schema.optionalKey(TlsConfig),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UpdateIntegrationResponseContent" });

export type GetModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
} & { readonly [x: string]: Schema.Json };

export const GetModelResponseContent = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The content-type for the model, for example, "application/json".</p>',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the model.</p>",
      }),
    ),
    modelId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The model identifier.</p>" }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The name of the model. Must be alphanumeric.</p>",
      }),
    ),
    schema: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The schema for the model. For application/json models, this should be JSON schema draft 4 model.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetModelResponseContent" });

export type UpdateModelRequestContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly name?: string;
  readonly schema?: string;
} & { readonly [x: string]: Schema.Json };

export const UpdateModelRequestContent = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The content-type for the model, for example, "application/json".</p>',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the model.</p>",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the model.</p>" }),
    ),
    schema: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The schema for the model. For application/json models, this should be JSON schema draft 4 model.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Updates a Model.</p>",
  identifier: "UpdateModelRequestContent",
});

export type UpdateModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
} & { readonly [x: string]: Schema.Json };

export const UpdateModelResponseContent = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>The content-type for the model, for example, "application/json".</p>',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the model.</p>",
      }),
    ),
    modelId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The model identifier.</p>" }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The name of the model. Must be alphanumeric.</p>",
      }),
    ),
    schema: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The schema for the model. For application/json models, this should be JSON schema draft 4 model.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UpdateModelResponseContent" });

export type GetRouteResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly routeId?: string;
  readonly routeKey?: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
} & { readonly [x: string]: Schema.Json };

export const GetRouteResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.</p>",
      }),
    ),
    apiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API key is required for this route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    authorizationScopes: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description:
          "<p>A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.</p>",
      }),
    ),
    authorizationType: Schema.optionalKey(AuthorizationType),
    authorizerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.</p>",
      }),
    ),
    modelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The model selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    operationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The operation name for the route.</p>",
      }),
    ),
    requestModels: Schema.optionalKey(RouteModels),
    requestParameters: Schema.optionalKey(RouteParameters),
    routeId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The route ID.</p>" }),
    ),
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The route key for the route.</p>",
      }),
    ),
    routeResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route response selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The target for the route.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetRouteResponseContent" });

export type UpdateRouteRequestContent = {
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly routeKey?: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
} & { readonly [x: string]: Schema.Json };

export const UpdateRouteRequestContent = Schema.StructWithRest(
  Schema.Struct({
    apiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API key is required for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    authorizationScopes: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description: "<p>The authorization scopes supported by this route.</p>",
      }),
    ),
    authorizationType: Schema.optionalKey(AuthorizationType),
    authorizerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.</p>",
      }),
    ),
    modelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The model selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    operationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The operation name for the route.</p>",
      }),
    ),
    requestModels: Schema.optionalKey(RouteModels),
    requestParameters: Schema.optionalKey(RouteParameters),
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The route key for the route.</p>",
      }),
    ),
    routeResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route response selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The target for the route.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Updates a Route.</p>",
  identifier: "UpdateRouteRequestContent",
});

export type UpdateRouteResponseContent = {
  readonly apiGatewayManaged?: boolean;
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly routeId?: string;
  readonly routeKey?: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
} & { readonly [x: string]: Schema.Json };

export const UpdateRouteResponseContent = Schema.StructWithRest(
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.</p>",
      }),
    ),
    apiKeyRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether an API key is required for this route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    authorizationScopes: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "<p>A string with a length between [1-64].</p>",
        }),
      ).annotate({
        description:
          "<p>A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.</p>",
      }),
    ),
    authorizationType: Schema.optionalKey(AuthorizationType),
    authorizerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.</p>",
      }),
    ),
    modelSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The model selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    operationName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The operation name for the route.</p>",
      }),
    ),
    requestModels: Schema.optionalKey(RouteModels),
    requestParameters: Schema.optionalKey(RouteParameters),
    routeId: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The route ID.</p>" }),
    ),
    routeKey: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The route key for the route.</p>",
      }),
    ),
    routeResponseSelectionExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The route response selection expression for the route. Supported only for WebSocket APIs.</p>",
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The target for the route.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UpdateRouteResponseContent" });

export type GetStageResponseContent = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly apiGatewayManaged?: boolean;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly createdDate?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly lastDeploymentStatusMessage?: string;
  readonly lastUpdatedDate?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageName?: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
} & { readonly [x: string]: Schema.Json };

export const GetStageResponseContent = Schema.StructWithRest(
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(AccessLogSettings),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.</p>",
      }),
    ),
    autoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether updates to an API automatically trigger a new deployment. The default value is false.</p>",
      }),
    ),
    clientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.</p>",
      }),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was created.</p>",
        format: "date-time",
      }),
    ),
    defaultRouteSettings: Schema.optionalKey(RouteSettings),
    deploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the stage.</p>",
      }),
    ),
    lastDeploymentStatusMessage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.</p>",
      }),
    ),
    lastUpdatedDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was last updated.</p>",
        format: "date-time",
      }),
    ),
    routeSettings: Schema.optionalKey(RouteSettingsMap),
    stageName: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the stage.</p>" }),
    ),
    stageVariables: Schema.optionalKey(StageVariablesMap),
    tags: Schema.optionalKey(Tags),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetStageResponseContent" });

export type UpdateStageRequestContent = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageVariables?: StageVariablesMap;
} & { readonly [x: string]: Schema.Json };

export const UpdateStageRequestContent = Schema.StructWithRest(
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(AccessLogSettings),
    autoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether updates to an API automatically trigger a new deployment. The default value is false.</p>",
      }),
    ),
    clientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of a client certificate for a Stage.</p>",
      }),
    ),
    defaultRouteSettings: Schema.optionalKey(RouteSettings),
    deploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description for the API stage.</p>",
      }),
    ),
    routeSettings: Schema.optionalKey(RouteSettingsMap),
    stageVariables: Schema.optionalKey(StageVariablesMap),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "<p>Updates a Stage.</p>",
  identifier: "UpdateStageRequestContent",
});

export type UpdateStageResponseContent = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly apiGatewayManaged?: boolean;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly createdDate?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly lastDeploymentStatusMessage?: string;
  readonly lastUpdatedDate?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageName?: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
} & { readonly [x: string]: Schema.Json };

export const UpdateStageResponseContent = Schema.StructWithRest(
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(AccessLogSettings),
    apiGatewayManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.</p>",
      }),
    ),
    autoDeploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "<p>Specifies whether updates to an API automatically trigger a new deployment. The default value is false.</p>",
      }),
    ),
    clientCertificateId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.</p>",
      }),
    ),
    createdDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was created.</p>",
        format: "date-time",
      }),
    ),
    defaultRouteSettings: Schema.optionalKey(RouteSettings),
    deploymentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.</p>",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The description of the stage.</p>",
      }),
    ),
    lastDeploymentStatusMessage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.</p>",
      }),
    ),
    lastUpdatedDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The timestamp when the stage was last updated.</p>",
        format: "date-time",
      }),
    ),
    routeSettings: Schema.optionalKey(RouteSettingsMap),
    stageName: Schema.optionalKey(
      Schema.String.annotate({ description: "<p>The name of the stage.</p>" }),
    ),
    stageVariables: Schema.optionalKey(StageVariablesMap),
    tags: Schema.optionalKey(Tags),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UpdateStageResponseContent" });

export type CreateApiRequestJson = CreateApiRequestContent;

export const CreateApiRequestJson = CreateApiRequestContent;

export type CreateApi201 = CreateApiResponseContent;

export const CreateApi201 = CreateApiResponseContent;

export type CreateApi400 = BadRequestExceptionResponseContent;

export const CreateApi400 = BadRequestExceptionResponseContent;

export type CreateApi404 = NotFoundExceptionResponseContent;

export const CreateApi404 = NotFoundExceptionResponseContent;

export type CreateApi409 = ConflictExceptionResponseContent;

export const CreateApi409 = ConflictExceptionResponseContent;

export type CreateApi429 = TooManyRequestsExceptionResponseContent;

export const CreateApi429 = TooManyRequestsExceptionResponseContent;

export type CreateIntegrationPathParams = { readonly ApiId: string };

export const CreateIntegrationPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type CreateIntegrationRequestJson = CreateIntegrationRequestContent;

export const CreateIntegrationRequestJson = CreateIntegrationRequestContent;

export type CreateIntegration201 = CreateIntegrationResponseContent;

export const CreateIntegration201 = CreateIntegrationResponseContent;

export type CreateIntegration400 = BadRequestExceptionResponseContent;

export const CreateIntegration400 = BadRequestExceptionResponseContent;

export type CreateIntegration404 = NotFoundExceptionResponseContent;

export const CreateIntegration404 = NotFoundExceptionResponseContent;

export type CreateIntegration409 = ConflictExceptionResponseContent;

export const CreateIntegration409 = ConflictExceptionResponseContent;

export type CreateIntegration429 = TooManyRequestsExceptionResponseContent;

export const CreateIntegration429 = TooManyRequestsExceptionResponseContent;

export type CreateModelPathParams = { readonly ApiId: string };

export const CreateModelPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type CreateModelRequestJson = CreateModelRequestContent;

export const CreateModelRequestJson = CreateModelRequestContent;

export type CreateModel201 = CreateModelResponseContent;

export const CreateModel201 = CreateModelResponseContent;

export type CreateModel400 = BadRequestExceptionResponseContent;

export const CreateModel400 = BadRequestExceptionResponseContent;

export type CreateModel404 = NotFoundExceptionResponseContent;

export const CreateModel404 = NotFoundExceptionResponseContent;

export type CreateModel409 = ConflictExceptionResponseContent;

export const CreateModel409 = ConflictExceptionResponseContent;

export type CreateModel429 = TooManyRequestsExceptionResponseContent;

export const CreateModel429 = TooManyRequestsExceptionResponseContent;

export type CreateRoutePathParams = { readonly ApiId: string };

export const CreateRoutePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type CreateRouteRequestJson = CreateRouteRequestContent;

export const CreateRouteRequestJson = CreateRouteRequestContent;

export type CreateRoute201 = CreateRouteResponseContent;

export const CreateRoute201 = CreateRouteResponseContent;

export type CreateRoute400 = BadRequestExceptionResponseContent;

export const CreateRoute400 = BadRequestExceptionResponseContent;

export type CreateRoute404 = NotFoundExceptionResponseContent;

export const CreateRoute404 = NotFoundExceptionResponseContent;

export type CreateRoute409 = ConflictExceptionResponseContent;

export const CreateRoute409 = ConflictExceptionResponseContent;

export type CreateRoute429 = TooManyRequestsExceptionResponseContent;

export const CreateRoute429 = TooManyRequestsExceptionResponseContent;

export type CreateStagePathParams = { readonly ApiId: string };

export const CreateStagePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type CreateStageRequestJson = CreateStageRequestContent;

export const CreateStageRequestJson = CreateStageRequestContent;

export type CreateStage201 = CreateStageResponseContent;

export const CreateStage201 = CreateStageResponseContent;

export type CreateStage400 = BadRequestExceptionResponseContent;

export const CreateStage400 = BadRequestExceptionResponseContent;

export type CreateStage404 = NotFoundExceptionResponseContent;

export const CreateStage404 = NotFoundExceptionResponseContent;

export type CreateStage409 = ConflictExceptionResponseContent;

export const CreateStage409 = ConflictExceptionResponseContent;

export type CreateStage429 = TooManyRequestsExceptionResponseContent;

export const CreateStage429 = TooManyRequestsExceptionResponseContent;

export type GetApiPathParams = { readonly ApiId: string };

export const GetApiPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type GetApi200 = GetApiResponseContent;

export const GetApi200 = GetApiResponseContent;

export type GetApi404 = NotFoundExceptionResponseContent;

export const GetApi404 = NotFoundExceptionResponseContent;

export type GetApi429 = TooManyRequestsExceptionResponseContent;

export const GetApi429 = TooManyRequestsExceptionResponseContent;

export type DeleteApiPathParams = { readonly ApiId: string };

export const DeleteApiPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type DeleteApi404 = NotFoundExceptionResponseContent;

export const DeleteApi404 = NotFoundExceptionResponseContent;

export type DeleteApi429 = TooManyRequestsExceptionResponseContent;

export const DeleteApi429 = TooManyRequestsExceptionResponseContent;

export type UpdateApiPathParams = { readonly ApiId: string };

export const UpdateApiPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
});

export type UpdateApiRequestJson = UpdateApiRequestContent;

export const UpdateApiRequestJson = UpdateApiRequestContent;

export type UpdateApi200 = UpdateApiResponseContent;

export const UpdateApi200 = UpdateApiResponseContent;

export type UpdateApi400 = BadRequestExceptionResponseContent;

export const UpdateApi400 = BadRequestExceptionResponseContent;

export type UpdateApi404 = NotFoundExceptionResponseContent;

export const UpdateApi404 = NotFoundExceptionResponseContent;

export type UpdateApi409 = ConflictExceptionResponseContent;

export const UpdateApi409 = ConflictExceptionResponseContent;

export type UpdateApi429 = TooManyRequestsExceptionResponseContent;

export const UpdateApi429 = TooManyRequestsExceptionResponseContent;

export type GetIntegrationPathParams = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const GetIntegrationPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  IntegrationId: Schema.String.annotate({
    description: "<p>The integration ID.</p>",
  }),
});

export type GetIntegration200 = GetIntegrationResponseContent;

export const GetIntegration200 = GetIntegrationResponseContent;

export type GetIntegration404 = NotFoundExceptionResponseContent;

export const GetIntegration404 = NotFoundExceptionResponseContent;

export type GetIntegration429 = TooManyRequestsExceptionResponseContent;

export const GetIntegration429 = TooManyRequestsExceptionResponseContent;

export type DeleteIntegrationPathParams = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const DeleteIntegrationPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  IntegrationId: Schema.String.annotate({
    description: "<p>The integration ID.</p>",
  }),
});

export type DeleteIntegration404 = NotFoundExceptionResponseContent;

export const DeleteIntegration404 = NotFoundExceptionResponseContent;

export type DeleteIntegration429 = TooManyRequestsExceptionResponseContent;

export const DeleteIntegration429 = TooManyRequestsExceptionResponseContent;

export type UpdateIntegrationPathParams = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const UpdateIntegrationPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  IntegrationId: Schema.String.annotate({
    description: "<p>The integration ID.</p>",
  }),
});

export type UpdateIntegrationRequestJson = UpdateIntegrationRequestContent;

export const UpdateIntegrationRequestJson = UpdateIntegrationRequestContent;

export type UpdateIntegration200 = UpdateIntegrationResponseContent;

export const UpdateIntegration200 = UpdateIntegrationResponseContent;

export type UpdateIntegration400 = BadRequestExceptionResponseContent;

export const UpdateIntegration400 = BadRequestExceptionResponseContent;

export type UpdateIntegration404 = NotFoundExceptionResponseContent;

export const UpdateIntegration404 = NotFoundExceptionResponseContent;

export type UpdateIntegration409 = ConflictExceptionResponseContent;

export const UpdateIntegration409 = ConflictExceptionResponseContent;

export type UpdateIntegration429 = TooManyRequestsExceptionResponseContent;

export const UpdateIntegration429 = TooManyRequestsExceptionResponseContent;

export type GetModelPathParams = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const GetModelPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  ModelId: Schema.String.annotate({ description: "<p>The model ID.</p>" }),
});

export type GetModel200 = GetModelResponseContent;

export const GetModel200 = GetModelResponseContent;

export type GetModel404 = NotFoundExceptionResponseContent;

export const GetModel404 = NotFoundExceptionResponseContent;

export type GetModel429 = TooManyRequestsExceptionResponseContent;

export const GetModel429 = TooManyRequestsExceptionResponseContent;

export type DeleteModelPathParams = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const DeleteModelPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  ModelId: Schema.String.annotate({ description: "<p>The model ID.</p>" }),
});

export type DeleteModel404 = NotFoundExceptionResponseContent;

export const DeleteModel404 = NotFoundExceptionResponseContent;

export type DeleteModel429 = TooManyRequestsExceptionResponseContent;

export const DeleteModel429 = TooManyRequestsExceptionResponseContent;

export type UpdateModelPathParams = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const UpdateModelPathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  ModelId: Schema.String.annotate({ description: "<p>The model ID.</p>" }),
});

export type UpdateModelRequestJson = UpdateModelRequestContent;

export const UpdateModelRequestJson = UpdateModelRequestContent;

export type UpdateModel201 = UpdateModelResponseContent;

export const UpdateModel201 = UpdateModelResponseContent;

export type UpdateModel400 = BadRequestExceptionResponseContent;

export const UpdateModel400 = BadRequestExceptionResponseContent;

export type UpdateModel404 = NotFoundExceptionResponseContent;

export const UpdateModel404 = NotFoundExceptionResponseContent;

export type UpdateModel409 = ConflictExceptionResponseContent;

export const UpdateModel409 = ConflictExceptionResponseContent;

export type UpdateModel429 = TooManyRequestsExceptionResponseContent;

export const UpdateModel429 = TooManyRequestsExceptionResponseContent;

export type GetRoutePathParams = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const GetRoutePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  RouteId: Schema.String.annotate({ description: "<p>The route ID.</p>" }),
});

export type GetRoute200 = GetRouteResponseContent;

export const GetRoute200 = GetRouteResponseContent;

export type GetRoute404 = NotFoundExceptionResponseContent;

export const GetRoute404 = NotFoundExceptionResponseContent;

export type GetRoute429 = TooManyRequestsExceptionResponseContent;

export const GetRoute429 = TooManyRequestsExceptionResponseContent;

export type DeleteRoutePathParams = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const DeleteRoutePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  RouteId: Schema.String.annotate({ description: "<p>The route ID.</p>" }),
});

export type DeleteRoute404 = NotFoundExceptionResponseContent;

export const DeleteRoute404 = NotFoundExceptionResponseContent;

export type DeleteRoute429 = TooManyRequestsExceptionResponseContent;

export const DeleteRoute429 = TooManyRequestsExceptionResponseContent;

export type UpdateRoutePathParams = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const UpdateRoutePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  RouteId: Schema.String.annotate({ description: "<p>The route ID.</p>" }),
});

export type UpdateRouteRequestJson = UpdateRouteRequestContent;

export const UpdateRouteRequestJson = UpdateRouteRequestContent;

export type UpdateRoute201 = UpdateRouteResponseContent;

export const UpdateRoute201 = UpdateRouteResponseContent;

export type UpdateRoute400 = BadRequestExceptionResponseContent;

export const UpdateRoute400 = BadRequestExceptionResponseContent;

export type UpdateRoute404 = NotFoundExceptionResponseContent;

export const UpdateRoute404 = NotFoundExceptionResponseContent;

export type UpdateRoute409 = ConflictExceptionResponseContent;

export const UpdateRoute409 = ConflictExceptionResponseContent;

export type UpdateRoute429 = TooManyRequestsExceptionResponseContent;

export const UpdateRoute429 = TooManyRequestsExceptionResponseContent;

export type GetStagePathParams = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const GetStagePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  StageName: Schema.String.annotate({
    description:
      "<p>The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.</p>",
  }),
});

export type GetStage200 = GetStageResponseContent;

export const GetStage200 = GetStageResponseContent;

export type GetStage404 = NotFoundExceptionResponseContent;

export const GetStage404 = NotFoundExceptionResponseContent;

export type GetStage429 = TooManyRequestsExceptionResponseContent;

export const GetStage429 = TooManyRequestsExceptionResponseContent;

export type DeleteStagePathParams = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const DeleteStagePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  StageName: Schema.String.annotate({
    description:
      "<p>The stage name. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.</p>",
  }),
});

export type DeleteStage404 = NotFoundExceptionResponseContent;

export const DeleteStage404 = NotFoundExceptionResponseContent;

export type DeleteStage429 = TooManyRequestsExceptionResponseContent;

export const DeleteStage429 = TooManyRequestsExceptionResponseContent;

export type UpdateStagePathParams = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const UpdateStagePathParams = Schema.Struct({
  ApiId: Schema.String.annotate({ description: "<p>The API identifier.</p>" }),
  StageName: Schema.String.annotate({
    description:
      "<p>The stage name. Stage names can contain only alphanumeric characters, hyphens, and underscores, or be $default. Maximum length is 128 characters.</p>",
  }),
});

export type UpdateStageRequestJson = UpdateStageRequestContent;

export const UpdateStageRequestJson = UpdateStageRequestContent;

export type UpdateStage200 = UpdateStageResponseContent;

export const UpdateStage200 = UpdateStageResponseContent;

export type UpdateStage400 = BadRequestExceptionResponseContent;

export const UpdateStage400 = BadRequestExceptionResponseContent;

export type UpdateStage404 = NotFoundExceptionResponseContent;

export const UpdateStage404 = NotFoundExceptionResponseContent;

export type UpdateStage409 = ConflictExceptionResponseContent;

export const UpdateStage409 = ConflictExceptionResponseContent;

export type UpdateStage429 = TooManyRequestsExceptionResponseContent;

export const UpdateStage429 = TooManyRequestsExceptionResponseContent;

export interface OperationConfig {
  /**
   * Whether or not the response should be included in the value returned from
   * an operation.
   *
   * If set to `true`, a tuple of `[A, HttpClientResponse]` will be returned,
   * where `A` is the success type of the operation.
   *
   * If set to `false`, only the success type of the operation will be returned.
   */
  readonly includeResponse?: boolean | undefined;
}

/**
 * A utility type which optionally includes the response in the return result
 * of an operation based upon the value of the `includeResponse` configuration
 * option.
 */
export type WithOptionalResponse<
  A,
  Config extends OperationConfig | undefined,
> = Config extends {
  readonly includeResponse: true;
}
  ? [A, HttpClientResponse.HttpClientResponse]
  : Config extends { readonly includeResponse?: false | undefined } | undefined
    ? A
    : A | [A, HttpClientResponse.HttpClientResponse];

export const make = <E, R>(
  httpClient: HttpClient.HttpClient.With<E, R>,
  options: {
    readonly transformClient?:
      | ((
          client: HttpClient.HttpClient.With<E, R>,
        ) => Effect.Effect<HttpClient.HttpClient.With<E, R>>)
      | undefined;
  } = {},
): ApiGatewayV2Client<E, R> => {
  const unexpectedStatus = (response: HttpClientResponse.HttpClientResponse) =>
    Effect.flatMap(
      Effect.orElseSucceed(response.json, () => "Unexpected status code"),
      (description) =>
        Effect.fail(
          new HttpClientError.HttpClientError({
            reason: new HttpClientError.StatusCodeError({
              request: response.request,
              response,
              description:
                typeof description === "string"
                  ? description
                  : JSON.stringify(description),
            }),
          }),
        ),
    );
  const withResponse =
    <Config extends OperationConfig>(config: Config | undefined) =>
    (
      f: (
        response: HttpClientResponse.HttpClientResponse,
      ) => Effect.Effect<any, any>,
    ): ((
      request: HttpClientRequest.HttpClientRequest,
    ) => Effect.Effect<any, any, R>) => {
      const withOptionalResponse = (
        config?.includeResponse
          ? (response: HttpClientResponse.HttpClientResponse) =>
              Effect.map(f(response), (a) => [a, response])
          : (response: HttpClientResponse.HttpClientResponse) => f(response)
      ) as any;
      return options?.transformClient
        ? (request) =>
            Effect.flatMap(
              Effect.flatMap(options.transformClient!(httpClient), (client) =>
                client.execute(request),
              ),
              withOptionalResponse,
            )
        : (request) =>
            Effect.flatMap(httpClient.execute(request), withOptionalResponse);
    };
  const __encodePathParam = (
    name: string,
    value: unknown,
    style: "simple" | "label" | "matrix",
    explode: boolean,
  ): string => {
    const encode = (value: unknown): string => {
      if (
        typeof value !== "string" &&
        typeof value !== "number" &&
        typeof value !== "boolean"
      ) {
        throw new TypeError(
          "Path parameters must be scalars or arrays of scalars",
        );
      }
      return encodeURIComponent(String(value)).replace(
        /[!'()*]/g,
        (char) => "%" + char.charCodeAt(0).toString(16).toUpperCase(),
      );
    };
    const values = Array.isArray(value) ? value.map(encode) : [encode(value)];
    if (values.length === 0)
      throw new TypeError("Path parameter arrays must be non-empty");
    switch (style) {
      case "simple": {
        const result = values.join(",");
        if (result === "")
          throw new TypeError("Path parameters must be non-empty");
        return result;
      }
      case "label":
        return "." + values.join(explode ? "." : ",");
      case "matrix": {
        const prefix = ";" + encode(name);
        return explode
          ? values
              .map((value) => prefix + (value === "" ? "" : "=" + value))
              .join("")
          : prefix + "=" + values.join(",");
      }
    }
  };
  const __makePathRequest = (
    method: (url: string) => HttpClientRequest.HttpClientRequest,
    parameters: ReadonlyArray<unknown>,
    getPath: () => string,
  ) =>
    Effect.suspend(() => {
      const fail = (description: string, cause?: unknown) =>
        Effect.fail(
          new HttpClientError.HttpClientError({
            reason: new HttpClientError.InvalidUrlError({
              request: method(""),
              cause,
              description,
            }),
          }),
        );
      if (
        parameters.some(
          (value) =>
            typeof value === "string" &&
            (value === "" || /^(?:\.|%2e){1,2}$/i.test(value)),
        )
      ) {
        return fail(
          "Path parameters must be non-empty and cannot be dot segments",
        );
      }
      let path: string;
      try {
        path = getPath();
      } catch (cause) {
        return fail("Failed to encode path parameter", cause);
      }
      if (
        path.split("/").some((segment) => /^(?:\.|%2e){1,2}$/i.test(segment))
      ) {
        return fail("Request paths cannot contain dot segments");
      }
      return Effect.succeed(method(path));
    });
  const decodeSuccess =
    <Schema extends Schema.Constraint>(schema: Schema) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      HttpClientResponse.schemaBodyJson(schema)(response);
  const decodeError =
    <const Tag extends string, Schema extends Schema.Constraint>(
      tag: Tag,
      schema: Schema,
    ) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      Effect.flatMap(
        HttpClientResponse.schemaBodyJson(schema)(response),
        (cause) => Effect.fail(ApiGatewayV2ClientError(tag, cause, response)),
      );
  return {
    httpClient,
    CreateApi: (options: Parameters<ApiGatewayV2Client["CreateApi"]>[0]) =>
      HttpClientRequest.post("/v2/apis").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(CreateApi201),
            "400": decodeError("CreateApi400", CreateApi400),
            "404": decodeError("CreateApi404", CreateApi404),
            "409": decodeError("CreateApi409", CreateApi409),
            "429": decodeError("CreateApi429", CreateApi429),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    CreateIntegration: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["CreateIntegration"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.post,
        [ApiId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/integrations",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(CreateIntegration201),
                "400": decodeError(
                  "CreateIntegration400",
                  CreateIntegration400,
                ),
                "404": decodeError(
                  "CreateIntegration404",
                  CreateIntegration404,
                ),
                "409": decodeError(
                  "CreateIntegration409",
                  CreateIntegration409,
                ),
                "429": decodeError(
                  "CreateIntegration429",
                  CreateIntegration429,
                ),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    CreateModel: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["CreateModel"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.post,
        [ApiId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/models",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(CreateModel201),
                "400": decodeError("CreateModel400", CreateModel400),
                "404": decodeError("CreateModel404", CreateModel404),
                "409": decodeError("CreateModel409", CreateModel409),
                "429": decodeError("CreateModel429", CreateModel429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    CreateRoute: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["CreateRoute"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.post,
        [ApiId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/routes",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(CreateRoute201),
                "400": decodeError("CreateRoute400", CreateRoute400),
                "404": decodeError("CreateRoute404", CreateRoute404),
                "409": decodeError("CreateRoute409", CreateRoute409),
                "429": decodeError("CreateRoute429", CreateRoute429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    CreateStage: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["CreateStage"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.post,
        [ApiId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/stages",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(CreateStage201),
                "400": decodeError("CreateStage400", CreateStage400),
                "404": decodeError("CreateStage404", CreateStage404),
                "409": decodeError("CreateStage409", CreateStage409),
                "429": decodeError("CreateStage429", CreateStage429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    GetApi: (ApiId, options: Parameters<ApiGatewayV2Client["GetApi"]>[1]) =>
      __makePathRequest(
        HttpClientRequest.get,
        [ApiId],
        () =>
          "/v2/apis/" + __encodePathParam("ApiId", ApiId, "simple", false) + "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(GetApi200),
                "404": decodeError("GetApi404", GetApi404),
                "429": decodeError("GetApi429", GetApi429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    DeleteApi: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["DeleteApi"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.delete,
        [ApiId],
        () =>
          "/v2/apis/" + __encodePathParam("ApiId", ApiId, "simple", false) + "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "404": decodeError("DeleteApi404", DeleteApi404),
                "429": decodeError("DeleteApi429", DeleteApi429),
                "204": () => Effect.void,
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    UpdateApi: (
      ApiId,
      options: Parameters<ApiGatewayV2Client["UpdateApi"]>[1],
    ) =>
      __makePathRequest(
        HttpClientRequest.patch,
        [ApiId],
        () =>
          "/v2/apis/" + __encodePathParam("ApiId", ApiId, "simple", false) + "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(UpdateApi200),
                "400": decodeError("UpdateApi400", UpdateApi400),
                "404": decodeError("UpdateApi404", UpdateApi404),
                "409": decodeError("UpdateApi409", UpdateApi409),
                "429": decodeError("UpdateApi429", UpdateApi429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    GetIntegration: (
      ApiId,
      IntegrationId,
      options: Parameters<ApiGatewayV2Client["GetIntegration"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.get,
        [ApiId, IntegrationId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/integrations/" +
          __encodePathParam("IntegrationId", IntegrationId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(GetIntegration200),
                "404": decodeError("GetIntegration404", GetIntegration404),
                "429": decodeError("GetIntegration429", GetIntegration429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    DeleteIntegration: (
      ApiId,
      IntegrationId,
      options: Parameters<ApiGatewayV2Client["DeleteIntegration"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.delete,
        [ApiId, IntegrationId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/integrations/" +
          __encodePathParam("IntegrationId", IntegrationId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "404": decodeError(
                  "DeleteIntegration404",
                  DeleteIntegration404,
                ),
                "429": decodeError(
                  "DeleteIntegration429",
                  DeleteIntegration429,
                ),
                "204": () => Effect.void,
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    UpdateIntegration: (
      ApiId,
      IntegrationId,
      options: Parameters<ApiGatewayV2Client["UpdateIntegration"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.patch,
        [ApiId, IntegrationId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/integrations/" +
          __encodePathParam("IntegrationId", IntegrationId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(UpdateIntegration200),
                "400": decodeError(
                  "UpdateIntegration400",
                  UpdateIntegration400,
                ),
                "404": decodeError(
                  "UpdateIntegration404",
                  UpdateIntegration404,
                ),
                "409": decodeError(
                  "UpdateIntegration409",
                  UpdateIntegration409,
                ),
                "429": decodeError(
                  "UpdateIntegration429",
                  UpdateIntegration429,
                ),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    GetModel: (
      ApiId,
      ModelId,
      options: Parameters<ApiGatewayV2Client["GetModel"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.get,
        [ApiId, ModelId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/models/" +
          __encodePathParam("ModelId", ModelId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(GetModel200),
                "404": decodeError("GetModel404", GetModel404),
                "429": decodeError("GetModel429", GetModel429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    DeleteModel: (
      ApiId,
      ModelId,
      options: Parameters<ApiGatewayV2Client["DeleteModel"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.delete,
        [ApiId, ModelId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/models/" +
          __encodePathParam("ModelId", ModelId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "404": decodeError("DeleteModel404", DeleteModel404),
                "429": decodeError("DeleteModel429", DeleteModel429),
                "204": () => Effect.void,
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    UpdateModel: (
      ApiId,
      ModelId,
      options: Parameters<ApiGatewayV2Client["UpdateModel"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.patch,
        [ApiId, ModelId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/models/" +
          __encodePathParam("ModelId", ModelId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(UpdateModel201),
                "400": decodeError("UpdateModel400", UpdateModel400),
                "404": decodeError("UpdateModel404", UpdateModel404),
                "409": decodeError("UpdateModel409", UpdateModel409),
                "429": decodeError("UpdateModel429", UpdateModel429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    GetRoute: (
      ApiId,
      RouteId,
      options: Parameters<ApiGatewayV2Client["GetRoute"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.get,
        [ApiId, RouteId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/routes/" +
          __encodePathParam("RouteId", RouteId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(GetRoute200),
                "404": decodeError("GetRoute404", GetRoute404),
                "429": decodeError("GetRoute429", GetRoute429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    DeleteRoute: (
      ApiId,
      RouteId,
      options: Parameters<ApiGatewayV2Client["DeleteRoute"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.delete,
        [ApiId, RouteId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/routes/" +
          __encodePathParam("RouteId", RouteId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "404": decodeError("DeleteRoute404", DeleteRoute404),
                "429": decodeError("DeleteRoute429", DeleteRoute429),
                "204": () => Effect.void,
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    UpdateRoute: (
      ApiId,
      RouteId,
      options: Parameters<ApiGatewayV2Client["UpdateRoute"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.patch,
        [ApiId, RouteId],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/routes/" +
          __encodePathParam("RouteId", RouteId, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(UpdateRoute201),
                "400": decodeError("UpdateRoute400", UpdateRoute400),
                "404": decodeError("UpdateRoute404", UpdateRoute404),
                "409": decodeError("UpdateRoute409", UpdateRoute409),
                "429": decodeError("UpdateRoute429", UpdateRoute429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    GetStage: (
      ApiId,
      StageName,
      options: Parameters<ApiGatewayV2Client["GetStage"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.get,
        [ApiId, StageName],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/stages/" +
          __encodePathParam("StageName", StageName, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(GetStage200),
                "404": decodeError("GetStage404", GetStage404),
                "429": decodeError("GetStage429", GetStage429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    DeleteStage: (
      ApiId,
      StageName,
      options: Parameters<ApiGatewayV2Client["DeleteStage"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.delete,
        [ApiId, StageName],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/stages/" +
          __encodePathParam("StageName", StageName, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            withResponse(options?.config)(
              HttpClientResponse.matchStatus({
                "404": decodeError("DeleteStage404", DeleteStage404),
                "429": decodeError("DeleteStage429", DeleteStage429),
                "204": () => Effect.void,
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
    UpdateStage: (
      ApiId,
      StageName,
      options: Parameters<ApiGatewayV2Client["UpdateStage"]>[2],
    ) =>
      __makePathRequest(
        HttpClientRequest.patch,
        [ApiId, StageName],
        () =>
          "/v2/apis/" +
          __encodePathParam("ApiId", ApiId, "simple", false) +
          "/stages/" +
          __encodePathParam("StageName", StageName, "simple", false) +
          "",
      ).pipe(
        Effect.flatMap((request) =>
          request.pipe(
            HttpClientRequest.bodyJsonUnsafe(options.payload),
            withResponse(options.config)(
              HttpClientResponse.matchStatus({
                "2xx": decodeSuccess(UpdateStage200),
                "400": decodeError("UpdateStage400", UpdateStage400),
                "404": decodeError("UpdateStage404", UpdateStage404),
                "409": decodeError("UpdateStage409", UpdateStage409),
                "429": decodeError("UpdateStage429", UpdateStage429),
                orElse: unexpectedStatus,
              }),
            ),
          ),
        ),
      ),
  };
};

export interface ApiGatewayV2Client<
  E = HttpClientError.HttpClientError,
  R = never,
> {
  readonly httpClient: HttpClient.HttpClient.With<E, R>;
  /**
   * <p>Creates an Api resource.</p>
   */
  readonly CreateApi: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof CreateApiRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<CreateApi201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateApi400", CreateApi400>
      | ApiGatewayV2ClientError<"CreateApi404", CreateApi404>
      | ApiGatewayV2ClientError<"CreateApi409", CreateApi409>
      | ApiGatewayV2ClientError<"CreateApi429", CreateApi429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof CreateApiRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<CreateApi201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateApi400", CreateApi400>
      | ApiGatewayV2ClientError<"CreateApi404", CreateApi404>
      | ApiGatewayV2ClientError<"CreateApi409", CreateApi409>
      | ApiGatewayV2ClientError<"CreateApi429", CreateApi429>,
      R
    >;
  };
  /**
   * <p>Creates an Integration.</p>
   */
  readonly CreateIntegration: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateIntegrationPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateIntegrationRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateIntegration201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateIntegration400", CreateIntegration400>
      | ApiGatewayV2ClientError<"CreateIntegration404", CreateIntegration404>
      | ApiGatewayV2ClientError<"CreateIntegration409", CreateIntegration409>
      | ApiGatewayV2ClientError<"CreateIntegration429", CreateIntegration429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateIntegrationPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateIntegrationRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateIntegration201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateIntegration400", CreateIntegration400>
      | ApiGatewayV2ClientError<"CreateIntegration404", CreateIntegration404>
      | ApiGatewayV2ClientError<"CreateIntegration409", CreateIntegration409>
      | ApiGatewayV2ClientError<"CreateIntegration429", CreateIntegration429>,
      R
    >;
  };
  /**
   * <p>Creates a Model for an API.</p>
   */
  readonly CreateModel: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateModelPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateModelRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateModel201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateModel400", CreateModel400>
      | ApiGatewayV2ClientError<"CreateModel404", CreateModel404>
      | ApiGatewayV2ClientError<"CreateModel409", CreateModel409>
      | ApiGatewayV2ClientError<"CreateModel429", CreateModel429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateModelPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateModelRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateModel201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateModel400", CreateModel400>
      | ApiGatewayV2ClientError<"CreateModel404", CreateModel404>
      | ApiGatewayV2ClientError<"CreateModel409", CreateModel409>
      | ApiGatewayV2ClientError<"CreateModel429", CreateModel429>,
      R
    >;
  };
  /**
   * <p>Creates a Route for an API.</p>
   */
  readonly CreateRoute: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateRoutePathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateRouteRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateRoute201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateRoute400", CreateRoute400>
      | ApiGatewayV2ClientError<"CreateRoute404", CreateRoute404>
      | ApiGatewayV2ClientError<"CreateRoute409", CreateRoute409>
      | ApiGatewayV2ClientError<"CreateRoute429", CreateRoute429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateRoutePathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateRouteRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateRoute201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateRoute400", CreateRoute400>
      | ApiGatewayV2ClientError<"CreateRoute404", CreateRoute404>
      | ApiGatewayV2ClientError<"CreateRoute409", CreateRoute409>
      | ApiGatewayV2ClientError<"CreateRoute429", CreateRoute429>,
      R
    >;
  };
  /**
   * <p>Creates a Stage for an API.</p>
   */
  readonly CreateStage: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateStagePathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateStageRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateStage201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateStage400", CreateStage400>
      | ApiGatewayV2ClientError<"CreateStage404", CreateStage404>
      | ApiGatewayV2ClientError<"CreateStage409", CreateStage409>
      | ApiGatewayV2ClientError<"CreateStage429", CreateStage429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof CreateStagePathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof CreateStageRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<CreateStage201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"CreateStage400", CreateStage400>
      | ApiGatewayV2ClientError<"CreateStage404", CreateStage404>
      | ApiGatewayV2ClientError<"CreateStage409", CreateStage409>
      | ApiGatewayV2ClientError<"CreateStage429", CreateStage429>,
      R
    >;
  };
  /**
   * <p>Gets an Api resource.</p>
   */
  readonly GetApi: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetApiPathParams.Encoded)["ApiId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<GetApi200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetApi404", GetApi404>
      | ApiGatewayV2ClientError<"GetApi429", GetApi429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetApiPathParams.Encoded)["ApiId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<GetApi200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetApi404", GetApi404>
      | ApiGatewayV2ClientError<"GetApi429", GetApi429>,
      R
    >;
  };
  /**
   * <p>Deletes an Api resource.</p>
   */
  readonly DeleteApi: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteApiPathParams.Encoded)["ApiId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteApi404", DeleteApi404>
      | ApiGatewayV2ClientError<"DeleteApi429", DeleteApi429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteApiPathParams.Encoded)["ApiId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteApi404", DeleteApi404>
      | ApiGatewayV2ClientError<"DeleteApi429", DeleteApi429>,
      R
    >;
  };
  /**
   * <p>Updates an Api resource.</p>
   */
  readonly UpdateApi: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateApiPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof UpdateApiRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateApi200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateApi400", UpdateApi400>
      | ApiGatewayV2ClientError<"UpdateApi404", UpdateApi404>
      | ApiGatewayV2ClientError<"UpdateApi409", UpdateApi409>
      | ApiGatewayV2ClientError<"UpdateApi429", UpdateApi429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateApiPathParams.Encoded)["ApiId"],
      options: {
        readonly payload: typeof UpdateApiRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateApi200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateApi400", UpdateApi400>
      | ApiGatewayV2ClientError<"UpdateApi404", UpdateApi404>
      | ApiGatewayV2ClientError<"UpdateApi409", UpdateApi409>
      | ApiGatewayV2ClientError<"UpdateApi429", UpdateApi429>,
      R
    >;
  };
  /**
   * <p>Gets an Integration.</p>
   */
  readonly GetIntegration: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof GetIntegrationPathParams.Encoded)["IntegrationId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<GetIntegration200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetIntegration404", GetIntegration404>
      | ApiGatewayV2ClientError<"GetIntegration429", GetIntegration429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof GetIntegrationPathParams.Encoded)["IntegrationId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<GetIntegration200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetIntegration404", GetIntegration404>
      | ApiGatewayV2ClientError<"GetIntegration429", GetIntegration429>,
      R
    >;
  };
  /**
   * <p>Deletes an Integration.</p>
   */
  readonly DeleteIntegration: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof DeleteIntegrationPathParams.Encoded)["IntegrationId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteIntegration404", DeleteIntegration404>
      | ApiGatewayV2ClientError<"DeleteIntegration429", DeleteIntegration429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof DeleteIntegrationPathParams.Encoded)["IntegrationId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteIntegration404", DeleteIntegration404>
      | ApiGatewayV2ClientError<"DeleteIntegration429", DeleteIntegration429>,
      R
    >;
  };
  /**
   * <p>Updates an Integration.</p>
   */
  readonly UpdateIntegration: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof UpdateIntegrationPathParams.Encoded)["IntegrationId"],
      options: {
        readonly payload: typeof UpdateIntegrationRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateIntegration200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateIntegration400", UpdateIntegration400>
      | ApiGatewayV2ClientError<"UpdateIntegration404", UpdateIntegration404>
      | ApiGatewayV2ClientError<"UpdateIntegration409", UpdateIntegration409>
      | ApiGatewayV2ClientError<"UpdateIntegration429", UpdateIntegration429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateIntegrationPathParams.Encoded)["ApiId"],
      IntegrationId: (typeof UpdateIntegrationPathParams.Encoded)["IntegrationId"],
      options: {
        readonly payload: typeof UpdateIntegrationRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateIntegration200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateIntegration400", UpdateIntegration400>
      | ApiGatewayV2ClientError<"UpdateIntegration404", UpdateIntegration404>
      | ApiGatewayV2ClientError<"UpdateIntegration409", UpdateIntegration409>
      | ApiGatewayV2ClientError<"UpdateIntegration429", UpdateIntegration429>,
      R
    >;
  };
  /**
   * <p>Gets a Model.</p>
   */
  readonly GetModel: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof GetModelPathParams.Encoded)["ModelId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<GetModel200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetModel404", GetModel404>
      | ApiGatewayV2ClientError<"GetModel429", GetModel429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof GetModelPathParams.Encoded)["ModelId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<GetModel200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetModel404", GetModel404>
      | ApiGatewayV2ClientError<"GetModel429", GetModel429>,
      R
    >;
  };
  /**
   * <p>Deletes a Model.</p>
   */
  readonly DeleteModel: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof DeleteModelPathParams.Encoded)["ModelId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteModel404", DeleteModel404>
      | ApiGatewayV2ClientError<"DeleteModel429", DeleteModel429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof DeleteModelPathParams.Encoded)["ModelId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteModel404", DeleteModel404>
      | ApiGatewayV2ClientError<"DeleteModel429", DeleteModel429>,
      R
    >;
  };
  /**
   * <p>Updates a Model.</p>
   */
  readonly UpdateModel: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof UpdateModelPathParams.Encoded)["ModelId"],
      options: {
        readonly payload: typeof UpdateModelRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateModel201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateModel400", UpdateModel400>
      | ApiGatewayV2ClientError<"UpdateModel404", UpdateModel404>
      | ApiGatewayV2ClientError<"UpdateModel409", UpdateModel409>
      | ApiGatewayV2ClientError<"UpdateModel429", UpdateModel429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateModelPathParams.Encoded)["ApiId"],
      ModelId: (typeof UpdateModelPathParams.Encoded)["ModelId"],
      options: {
        readonly payload: typeof UpdateModelRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateModel201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateModel400", UpdateModel400>
      | ApiGatewayV2ClientError<"UpdateModel404", UpdateModel404>
      | ApiGatewayV2ClientError<"UpdateModel409", UpdateModel409>
      | ApiGatewayV2ClientError<"UpdateModel429", UpdateModel429>,
      R
    >;
  };
  /**
   * <p>Gets a Route.</p>
   */
  readonly GetRoute: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof GetRoutePathParams.Encoded)["RouteId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<GetRoute200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetRoute404", GetRoute404>
      | ApiGatewayV2ClientError<"GetRoute429", GetRoute429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof GetRoutePathParams.Encoded)["RouteId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<GetRoute200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetRoute404", GetRoute404>
      | ApiGatewayV2ClientError<"GetRoute429", GetRoute429>,
      R
    >;
  };
  /**
   * <p>Deletes a Route.</p>
   */
  readonly DeleteRoute: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof DeleteRoutePathParams.Encoded)["RouteId"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteRoute404", DeleteRoute404>
      | ApiGatewayV2ClientError<"DeleteRoute429", DeleteRoute429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof DeleteRoutePathParams.Encoded)["RouteId"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteRoute404", DeleteRoute404>
      | ApiGatewayV2ClientError<"DeleteRoute429", DeleteRoute429>,
      R
    >;
  };
  /**
   * <p>Updates a Route.</p>
   */
  readonly UpdateRoute: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof UpdateRoutePathParams.Encoded)["RouteId"],
      options: {
        readonly payload: typeof UpdateRouteRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateRoute201, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateRoute400", UpdateRoute400>
      | ApiGatewayV2ClientError<"UpdateRoute404", UpdateRoute404>
      | ApiGatewayV2ClientError<"UpdateRoute409", UpdateRoute409>
      | ApiGatewayV2ClientError<"UpdateRoute429", UpdateRoute429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateRoutePathParams.Encoded)["ApiId"],
      RouteId: (typeof UpdateRoutePathParams.Encoded)["RouteId"],
      options: {
        readonly payload: typeof UpdateRouteRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateRoute201, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateRoute400", UpdateRoute400>
      | ApiGatewayV2ClientError<"UpdateRoute404", UpdateRoute404>
      | ApiGatewayV2ClientError<"UpdateRoute409", UpdateRoute409>
      | ApiGatewayV2ClientError<"UpdateRoute429", UpdateRoute429>,
      R
    >;
  };
  /**
   * <p>Gets a Stage.</p>
   */
  readonly GetStage: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetStagePathParams.Encoded)["ApiId"],
      StageName: (typeof GetStagePathParams.Encoded)["StageName"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<GetStage200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetStage404", GetStage404>
      | ApiGatewayV2ClientError<"GetStage429", GetStage429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof GetStagePathParams.Encoded)["ApiId"],
      StageName: (typeof GetStagePathParams.Encoded)["StageName"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<GetStage200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"GetStage404", GetStage404>
      | ApiGatewayV2ClientError<"GetStage429", GetStage429>,
      R
    >;
  };
  /**
   * <p>Deletes a Stage.</p>
   */
  readonly DeleteStage: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteStagePathParams.Encoded)["ApiId"],
      StageName: (typeof DeleteStagePathParams.Encoded)["StageName"],
      options: { readonly config: Config },
    ): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteStage404", DeleteStage404>
      | ApiGatewayV2ClientError<"DeleteStage429", DeleteStage429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof DeleteStagePathParams.Encoded)["ApiId"],
      StageName: (typeof DeleteStagePathParams.Encoded)["StageName"],
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"DeleteStage404", DeleteStage404>
      | ApiGatewayV2ClientError<"DeleteStage429", DeleteStage429>,
      R
    >;
  };
  /**
   * <p>Updates a Stage.</p>
   */
  readonly UpdateStage: {
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateStagePathParams.Encoded)["ApiId"],
      StageName: (typeof UpdateStagePathParams.Encoded)["StageName"],
      options: {
        readonly payload: typeof UpdateStageRequestJson.Encoded;
        readonly config: Config;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateStage200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateStage400", UpdateStage400>
      | ApiGatewayV2ClientError<"UpdateStage404", UpdateStage404>
      | ApiGatewayV2ClientError<"UpdateStage409", UpdateStage409>
      | ApiGatewayV2ClientError<"UpdateStage429", UpdateStage429>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      ApiId: (typeof UpdateStagePathParams.Encoded)["ApiId"],
      StageName: (typeof UpdateStagePathParams.Encoded)["StageName"],
      options: {
        readonly payload: typeof UpdateStageRequestJson.Encoded;
        readonly config?: Config | undefined;
      },
    ): Effect.Effect<
      WithOptionalResponse<UpdateStage200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | ApiGatewayV2ClientError<"UpdateStage400", UpdateStage400>
      | ApiGatewayV2ClientError<"UpdateStage404", UpdateStage404>
      | ApiGatewayV2ClientError<"UpdateStage409", UpdateStage409>
      | ApiGatewayV2ClientError<"UpdateStage429", UpdateStage429>,
      R
    >;
  };
}

export interface ApiGatewayV2ClientError<Tag extends string, E> {
  readonly _tag: Tag;
  readonly request: HttpClientRequest.HttpClientRequest;
  readonly response: HttpClientResponse.HttpClientResponse;
  readonly cause: E;
}

class ApiGatewayV2ClientErrorImpl extends Data.Error<{
  _tag: string;
  cause: any;
  request: HttpClientRequest.HttpClientRequest;
  response: HttpClientResponse.HttpClientResponse;
}> {}

export const ApiGatewayV2ClientError = <Tag extends string, E>(
  tag: Tag,
  cause: E,
  response: HttpClientResponse.HttpClientResponse,
): ApiGatewayV2ClientError<Tag, E> =>
  new ApiGatewayV2ClientErrorImpl({
    _tag: tag,
    cause,
    response,
    request: response.request,
  }) as any;
