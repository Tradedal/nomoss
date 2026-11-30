// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export type Cors = {
  readonly allowCredentials?: boolean;
  readonly allowHeaders?: globalThis.ReadonlyArray<string>;
  readonly allowMethods?: globalThis.ReadonlyArray<string>;
  readonly allowOrigins?: globalThis.ReadonlyArray<string>;
  readonly exposeHeaders?: globalThis.ReadonlyArray<string>;
  readonly maxAge?: number;
};

export const Cors = Schema.Struct({
  allowCredentials: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  allowHeaders: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  allowMethods: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  allowOrigins: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  exposeHeaders: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  maxAge: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "Cors" });

export type IpAddressType = "ipv4" | "dualstack" | string;

export const IpAddressType = Schema.Union([
  Schema.Literal("ipv4"),
  Schema.Literal("dualstack"),
  Schema.String,
]).annotate({ identifier: "IpAddressType" });

export type ProtocolType = "WEBSOCKET" | "HTTP" | string;

export const ProtocolType = Schema.Union([
  Schema.Literal("WEBSOCKET"),
  Schema.Literal("HTTP"),
  Schema.String,
]).annotate({ identifier: "ProtocolType" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type ConnectionType = "INTERNET" | "VPC_LINK" | string;

export const ConnectionType = Schema.Union([
  Schema.Literal("INTERNET"),
  Schema.Literal("VPC_LINK"),
  Schema.String,
]).annotate({ identifier: "ConnectionType" });

export type ContentHandlingStrategy =
  | "CONVERT_TO_BINARY"
  | "CONVERT_TO_TEXT"
  | string;

export const ContentHandlingStrategy = Schema.Union([
  Schema.Literal("CONVERT_TO_BINARY"),
  Schema.Literal("CONVERT_TO_TEXT"),
  Schema.String,
]).annotate({ identifier: "ContentHandlingStrategy" });

export type IntegrationType =
  | "AWS"
  | "HTTP"
  | "MOCK"
  | "HTTP_PROXY"
  | "AWS_PROXY"
  | string;

export const IntegrationType = Schema.Union([
  Schema.Literal("AWS"),
  Schema.Literal("HTTP"),
  Schema.Literal("MOCK"),
  Schema.Literal("HTTP_PROXY"),
  Schema.Literal("AWS_PROXY"),
  Schema.String,
]).annotate({ identifier: "IntegrationType" });

export type PassthroughBehavior =
  | "WHEN_NO_MATCH"
  | "NEVER"
  | "WHEN_NO_TEMPLATES"
  | string;

export const PassthroughBehavior = Schema.Union([
  Schema.Literal("WHEN_NO_MATCH"),
  Schema.Literal("NEVER"),
  Schema.Literal("WHEN_NO_TEMPLATES"),
  Schema.String,
]).annotate({ identifier: "PassthroughBehavior" });

export type IntegrationParameters = { readonly [x: string]: string };

export const IntegrationParameters = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "IntegrationParameters",
  }),
);

export type TemplateMap = { readonly [x: string]: string };

export const TemplateMap = Schema.Record(Schema.String, Schema.String).check(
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
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResponseParameters",
  }),
);

export type TlsConfigInput = { readonly serverNameToVerify?: string };

export const TlsConfigInput = Schema.Struct({
  serverNameToVerify: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "TlsConfigInput" });

export type TlsConfig = { readonly serverNameToVerify?: string };

export const TlsConfig = Schema.Struct({
  serverNameToVerify: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "TlsConfig" });

export type AuthorizationType = "NONE" | "AWS_IAM" | "CUSTOM" | "JWT" | string;

export const AuthorizationType = Schema.Union([
  Schema.Literal("NONE"),
  Schema.Literal("AWS_IAM"),
  Schema.Literal("CUSTOM"),
  Schema.Literal("JWT"),
  Schema.String,
]).annotate({ identifier: "AuthorizationType" });

export type RouteModels = { readonly [x: string]: string };

export const RouteModels = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "RouteModels",
  }),
);

export type ParameterConstraints = { readonly required?: boolean };

export const ParameterConstraints = Schema.Struct({
  required: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "ParameterConstraints" });

export type RouteParameters = { readonly [x: string]: ParameterConstraints };

export const RouteParameters = Schema.Record(
  Schema.String,
  ParameterConstraints,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "RouteParameters",
  }),
);

export type AccessLogSettings = {
  readonly destinationArn?: string;
  readonly format?: string;
};

export const AccessLogSettings = Schema.Struct({
  destinationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  format: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AccessLogSettings" });

export type LoggingLevel = "ERROR" | "INFO" | "OFF" | string;

export const LoggingLevel = Schema.Union([
  Schema.Literal("ERROR"),
  Schema.Literal("INFO"),
  Schema.Literal("OFF"),
  Schema.String,
]).annotate({ identifier: "LoggingLevel" });

export type RouteSettings = {
  readonly dataTraceEnabled?: boolean;
  readonly detailedMetricsEnabled?: boolean;
  readonly loggingLevel?: LoggingLevel;
  readonly throttlingBurstLimit?: number;
  readonly throttlingRateLimit?: number;
};

export const RouteSettings = Schema.Struct({
  dataTraceEnabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  detailedMetricsEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  loggingLevel: Schema.optionalKey(optionalRestJsonMember(LoggingLevel)),
  throttlingBurstLimit: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  throttlingRateLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "RouteSettings" });

export type RouteSettingsMap = { readonly [x: string]: RouteSettings };

export const RouteSettingsMap = Schema.Record(
  Schema.String,
  RouteSettings,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "RouteSettingsMap",
  }),
);

export type StageVariablesMap = { readonly [x: string]: string };

export const StageVariablesMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "StageVariablesMap",
  }),
);

export type CreateApiRequest = {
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
};

export const CreateApiRequest = Schema.Struct({
  apiKeySelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSchemaValidation: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  name: Schema.String,
  protocolType: ProtocolType,
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
};

export const CreateApiResponseContent = Schema.Struct({
  apiEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeySelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSchemaValidation: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  importInfo: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  protocolType: Schema.optionalKey(optionalRestJsonMember(ProtocolType)),
  routeSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type BadRequestException = { readonly message?: string };

export const BadRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NotFoundException = {
  readonly message?: string;
  readonly resourceType?: string;
};

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = {
  readonly limitType?: string;
  readonly message?: string;
};

export const TooManyRequestsException = Schema.Struct({
  limitType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateIntegrationRequest = {
  readonly ApiId: string;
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
};

export const CreateIntegrationRequest = Schema.Struct({
  ApiId: Schema.String,
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationSubtype: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationType: IntegrationType,
  integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(PassthroughBehavior),
  ),
  payloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(ResponseParameters),
  ),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
    ),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfigInput)),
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
};

export const CreateIntegrationResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationSubtype: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationType: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(PassthroughBehavior),
  ),
  payloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(ResponseParameters),
  ),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
    ),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
});

export type CreateModelRequest = {
  readonly ApiId: string;
  readonly contentType?: string;
  readonly description?: string;
  readonly name: string;
  readonly schema: string;
};

export const CreateModelRequest = Schema.Struct({
  ApiId: Schema.String,
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.String,
  schema: Schema.String,
});

export type CreateModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
};

export const CreateModelResponseContent = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateRouteRequest = {
  readonly ApiId: string;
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
};

export const CreateRouteRequest = Schema.Struct({
  ApiId: Schema.String,
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authorizationType: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationType),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeKey: Schema.String,
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
};

export const CreateRouteResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authorizationType: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationType),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateStageRequest = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly ApiId: string;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly stageName: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
};

export const CreateStageRequest = Schema.Struct({
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  ApiId: Schema.String,
  autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  defaultRouteSettings: Schema.optionalKey(
    optionalRestJsonMember(RouteSettings),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
  stageName: Schema.String,
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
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
};

export const CreateStageResponseContent = Schema.Struct({
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  defaultRouteSettings: Schema.optionalKey(
    optionalRestJsonMember(RouteSettings),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lastDeploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type DeleteApiRequest = { readonly ApiId: string };

export const DeleteApiRequest = Schema.Struct({ ApiId: Schema.String });

export type DeleteIntegrationRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const DeleteIntegrationRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
});

export type DeleteModelRequest = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const DeleteModelRequest = Schema.Struct({
  ApiId: Schema.String,
  ModelId: Schema.String,
});

export type DeleteRouteRequest = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const DeleteRouteRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteId: Schema.String,
});

export type DeleteStageRequest = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const DeleteStageRequest = Schema.Struct({
  ApiId: Schema.String,
  StageName: Schema.String,
});

export type GetApiRequest = { readonly ApiId: string };

export const GetApiRequest = Schema.Struct({ ApiId: Schema.String });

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
};

export const GetApiResponseContent = Schema.Struct({
  apiEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeySelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSchemaValidation: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  importInfo: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  protocolType: Schema.optionalKey(optionalRestJsonMember(ProtocolType)),
  routeSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type GetIntegrationRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const GetIntegrationRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
});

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
};

export const GetIntegrationResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationSubtype: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationType: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(PassthroughBehavior),
  ),
  payloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(ResponseParameters),
  ),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
    ),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
});

export type GetModelRequest = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const GetModelRequest = Schema.Struct({
  ApiId: Schema.String,
  ModelId: Schema.String,
});

export type GetModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
};

export const GetModelResponseContent = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRouteRequest = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const GetRouteRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteId: Schema.String,
});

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
};

export const GetRouteResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authorizationType: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationType),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetStageRequest = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const GetStageRequest = Schema.Struct({
  ApiId: Schema.String,
  StageName: Schema.String,
});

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
};

export const GetStageResponseContent = Schema.Struct({
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  defaultRouteSettings: Schema.optionalKey(
    optionalRestJsonMember(RouteSettings),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lastDeploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UpdateApiRequest = {
  readonly ApiId: string;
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
};

export const UpdateApiRequest = Schema.Struct({
  ApiId: Schema.String,
  apiKeySelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSchemaValidation: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
};

export const UpdateApiResponseContent = Schema.Struct({
  apiEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeySelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSchemaValidation: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  importInfo: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  protocolType: Schema.optionalKey(optionalRestJsonMember(ProtocolType)),
  routeSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type UpdateIntegrationRequest = {
  readonly ApiId: string;
  readonly connectionId?: string;
  readonly connectionType?: ConnectionType;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly credentialsArn?: string;
  readonly description?: string;
  readonly IntegrationId: string;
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
};

export const UpdateIntegrationRequest = Schema.Struct({
  ApiId: Schema.String,
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IntegrationId: Schema.String,
  integrationMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationSubtype: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationType: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(PassthroughBehavior),
  ),
  payloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(ResponseParameters),
  ),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
    ),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfigInput)),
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
};

export const UpdateIntegrationResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationSubtype: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  integrationType: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(PassthroughBehavior),
  ),
  payloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(ResponseParameters),
  ),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
    ),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
});

export type UpdateModelRequest = {
  readonly ApiId: string;
  readonly contentType?: string;
  readonly description?: string;
  readonly ModelId: string;
  readonly name?: string;
  readonly schema?: string;
};

export const UpdateModelRequest = Schema.Struct({
  ApiId: Schema.String,
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ModelId: Schema.String,
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateModelResponseContent = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name?: string;
  readonly schema?: string;
};

export const UpdateModelResponseContent = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateRouteRequest = {
  readonly ApiId: string;
  readonly apiKeyRequired?: boolean;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
  readonly authorizationType?: AuthorizationType;
  readonly authorizerId?: string;
  readonly modelSelectionExpression?: string;
  readonly operationName?: string;
  readonly requestModels?: RouteModels;
  readonly requestParameters?: RouteParameters;
  readonly RouteId: string;
  readonly routeKey?: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
};

export const UpdateRouteRequest = Schema.Struct({
  ApiId: Schema.String,
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authorizationType: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationType),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  RouteId: Schema.String,
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
};

export const UpdateRouteResponseContent = Schema.Struct({
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authorizationType: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationType),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateStageRequest = {
  readonly accessLogSettings?: AccessLogSettings;
  readonly ApiId: string;
  readonly autoDeploy?: boolean;
  readonly clientCertificateId?: string;
  readonly defaultRouteSettings?: RouteSettings;
  readonly deploymentId?: string;
  readonly description?: string;
  readonly routeSettings?: RouteSettingsMap;
  readonly StageName: string;
  readonly stageVariables?: StageVariablesMap;
};

export const UpdateStageRequest = Schema.Struct({
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  ApiId: Schema.String,
  autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  defaultRouteSettings: Schema.optionalKey(
    optionalRestJsonMember(RouteSettings),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
  StageName: Schema.String,
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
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
};

export const UpdateStageResponseContent = Schema.Struct({
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  apiGatewayManaged: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  defaultRouteSettings: Schema.optionalKey(
    optionalRestJsonMember(RouteSettings),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lastDeploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export const apiGatewayV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.apigatewayv2#ApiGatewayV2",
  version: "2018-11-29",
  protocol: "restJson1",
  signingName: "apigateway",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const apiGatewayV2Errors = {
  BadRequestException: {
    name: "BadRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BadRequestException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  NotFoundException: {
    name: "NotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
};

const createApiOperation = {
  name: "CreateApi",
  method: "POST",
  path: "/v2/apis",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateApiRequest.mapFields(
      Fx.Struct.pick([
        "ipAddressType",
        "routeSelectionExpression",
        "description",
        "disableExecuteApiEndpoint",
        "disableSchemaValidation",
        "name",
        "target",
        "corsConfiguration",
        "credentialsArn",
        "version",
        "protocolType",
        "routeKey",
        "tags",
        "apiKeySelectionExpression",
      ]),
    ),
  },
  input: CreateApiRequest,
  output: CreateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createIntegrationOperation = {
  name: "CreateIntegration",
  method: "POST",
  path: "/v2/apis/:ApiId/integrations",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateIntegrationRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateIntegrationRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "templateSelectionExpression",
        "connectionType",
        "responseParameters",
        "integrationMethod",
        "passthroughBehavior",
        "requestParameters",
        "connectionId",
        "integrationUri",
        "payloadFormatVersion",
        "credentialsArn",
        "requestTemplates",
        "timeoutInMillis",
        "tlsConfig",
        "contentHandlingStrategy",
        "integrationSubtype",
        "integrationType",
      ]),
    ),
  },
  input: CreateIntegrationRequest,
  output: CreateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createModelOperation = {
  name: "CreateModel",
  method: "POST",
  path: "/v2/apis/:ApiId/models",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateModelRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: CreateModelRequest,
  output: CreateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createRouteOperation = {
  name: "CreateRoute",
  method: "POST",
  path: "/v2/apis/:ApiId/routes",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateRouteRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateRouteRequest.mapFields(
      Fx.Struct.pick([
        "target",
        "routeResponseSelectionExpression",
        "authorizerId",
        "operationName",
        "requestModels",
        "apiKeyRequired",
        "authorizationScopes",
        "routeKey",
        "authorizationType",
        "modelSelectionExpression",
        "requestParameters",
      ]),
    ),
  },
  input: CreateRouteRequest,
  output: CreateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createStageOperation = {
  name: "CreateStage",
  method: "POST",
  path: "/v2/apis/:ApiId/stages",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateStageRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateStageRequest.mapFields(
      Fx.Struct.pick([
        "clientCertificateId",
        "deploymentId",
        "accessLogSettings",
        "autoDeploy",
        "description",
        "routeSettings",
        "stageName",
        "stageVariables",
        "defaultRouteSettings",
        "tags",
      ]),
    ),
  },
  input: CreateStageRequest,
  output: CreateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteApiOperation = {
  name: "DeleteApi",
  method: "DELETE",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: DeleteApiRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteIntegrationOperation = {
  name: "DeleteIntegration",
  method: "DELETE",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: DeleteIntegrationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteModelOperation = {
  name: "DeleteModel",
  method: "DELETE",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
  },
  input: DeleteModelRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteOperation = {
  name: "DeleteRoute",
  method: "DELETE",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
  },
  input: DeleteRouteRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteStageOperation = {
  name: "DeleteStage",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: DeleteStageRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApiOperation = {
  name: "GetApi",
  method: "GET",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: GetApiRequest,
  output: GetApiResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationOperation = {
  name: "GetIntegration",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: GetIntegrationRequest,
  output: GetIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getModelOperation = {
  name: "GetModel",
  method: "GET",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
  },
  input: GetModelRequest,
  output: GetModelResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRouteOperation = {
  name: "GetRoute",
  method: "GET",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
  },
  input: GetRouteRequest,
  output: GetRouteResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getStageOperation = {
  name: "GetStage",
  method: "GET",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetStageRequest.mapFields(Fx.Struct.pick(["StageName", "ApiId"])),
  },
  input: GetStageRequest,
  output: GetStageResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateApiOperation = {
  name: "UpdateApi",
  method: "PATCH",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: UpdateApiRequest.mapFields(
      Fx.Struct.pick([
        "ipAddressType",
        "routeSelectionExpression",
        "description",
        "disableExecuteApiEndpoint",
        "disableSchemaValidation",
        "name",
        "target",
        "corsConfiguration",
        "credentialsArn",
        "version",
        "routeKey",
        "apiKeySelectionExpression",
      ]),
    ),
  },
  input: UpdateApiRequest,
  output: UpdateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateIntegrationOperation = {
  name: "UpdateIntegration",
  method: "PATCH",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
    payload: UpdateIntegrationRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "templateSelectionExpression",
        "connectionType",
        "responseParameters",
        "integrationMethod",
        "passthroughBehavior",
        "requestParameters",
        "connectionId",
        "integrationUri",
        "payloadFormatVersion",
        "credentialsArn",
        "requestTemplates",
        "timeoutInMillis",
        "tlsConfig",
        "contentHandlingStrategy",
        "integrationSubtype",
        "integrationType",
      ]),
    ),
  },
  input: UpdateIntegrationRequest,
  output: UpdateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateModelOperation = {
  name: "UpdateModel",
  method: "PATCH",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: UpdateModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
    payload: UpdateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: UpdateModelRequest,
  output: UpdateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateRouteOperation = {
  name: "UpdateRoute",
  method: "PATCH",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: UpdateRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
    payload: UpdateRouteRequest.mapFields(
      Fx.Struct.pick([
        "operationName",
        "requestModels",
        "authorizationScopes",
        "requestParameters",
        "target",
        "routeResponseSelectionExpression",
        "authorizerId",
        "apiKeyRequired",
        "routeKey",
        "authorizationType",
        "modelSelectionExpression",
      ]),
    ),
  },
  input: UpdateRouteRequest,
  output: UpdateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateStageOperation = {
  name: "UpdateStage",
  method: "PATCH",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
    payload: UpdateStageRequest.mapFields(
      Fx.Struct.pick([
        "clientCertificateId",
        "deploymentId",
        "accessLogSettings",
        "autoDeploy",
        "description",
        "routeSettings",
        "stageVariables",
        "defaultRouteSettings",
      ]),
    ),
  },
  input: UpdateStageRequest,
  output: UpdateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

/** The makeApiGatewayV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApiGatewayV2Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(apiGatewayV2Service);
  return {
    /** Creates an Api resource. */
    createApi: bindOperation(createApiOperation),
    /** Creates an Integration. */
    createIntegration: bindOperation(createIntegrationOperation),
    /** Creates a Model for an API. */
    createModel: bindOperation(createModelOperation),
    /** Creates a Route for an API. */
    createRoute: bindOperation(createRouteOperation),
    /** Creates a Stage for an API. */
    createStage: bindOperation(createStageOperation),
    /** Deletes an Api resource. Success means AWS accepted the request. */
    deleteApi: bindOperation(deleteApiOperation),
    /** Deletes an Integration. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation),
    /** Deletes a Model. Success means AWS accepted the request. */
    deleteModel: bindOperation(deleteModelOperation),
    /** Deletes a Route. Success means AWS accepted the request. */
    deleteRoute: bindOperation(deleteRouteOperation),
    /** Deletes a Stage. Success means AWS accepted the request. */
    deleteStage: bindOperation(deleteStageOperation),
    /** Gets an Api resource. */
    getApi: bindOperation(getApiOperation),
    /** Gets an Integration. */
    getIntegration: bindOperation(getIntegrationOperation),
    /** Gets a Model. */
    getModel: bindOperation(getModelOperation),
    /** Gets a Route. */
    getRoute: bindOperation(getRouteOperation),
    /** Gets a Stage. */
    getStage: bindOperation(getStageOperation),
    /** Updates an Api resource. */
    updateApi: bindOperation(updateApiOperation),
    /** Updates an Integration. */
    updateIntegration: bindOperation(updateIntegrationOperation),
    /** Updates a Model. */
    updateModel: bindOperation(updateModelOperation),
    /** Updates a Route. */
    updateRoute: bindOperation(updateRouteOperation),
    /** Updates a Stage. */
    updateStage: bindOperation(updateStageOperation),
  };
});
