// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type StageKey = {
  readonly restApiId?: string;
  readonly stageName?: string;
};

export const StageKey = Schema.Struct({
  restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "StageKey" });

export type MapOfStringToString = { readonly [x: string]: string };

export const MapOfStringToString = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfStringToString",
  }),
);

export type AuthorizerType = string;

export const AuthorizerType = Schema.String.annotate({
  identifier: "AuthorizerType",
});

export type CacheClusterSize = string;

export const CacheClusterSize = Schema.String.annotate({
  identifier: "CacheClusterSize",
});

export type DeploymentCanarySettings = {
  readonly percentTraffic?: number;
  readonly stageVariableOverrides?: MapOfStringToString;
  readonly useStageCache?: boolean;
};

export const DeploymentCanarySettings = Schema.Struct({
  percentTraffic: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0, format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  stageVariableOverrides: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  useStageCache: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "DeploymentCanarySettings" });

export type MethodSnapshot = {
  readonly authorizationType?: string;
  readonly apiKeyRequired?: boolean;
};

export const MethodSnapshot = Schema.Struct({
  authorizationType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "MethodSnapshot" });

export type MapOfMethodSnapshot = { readonly [x: string]: MethodSnapshot };

export const MapOfMethodSnapshot = Schema.Record(
  Schema.String,
  MethodSnapshot,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfMethodSnapshot",
  }),
);

export type PathToMapOfMethodSnapshot = {
  readonly [x: string]: MapOfMethodSnapshot;
};

export const PathToMapOfMethodSnapshot = Schema.Record(
  Schema.String,
  MapOfMethodSnapshot,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "PathToMapOfMethodSnapshot",
  }),
);

export type DocumentationPartType = string;

export const DocumentationPartType = Schema.String.annotate({
  identifier: "DocumentationPartType",
});

export type DocumentationPartLocation = {
  readonly type: DocumentationPartType;
  readonly path?: string;
  readonly method?: string;
  readonly statusCode?: string;
  readonly name?: string;
};

export const DocumentationPartLocation = Schema.Struct({
  type: DocumentationPartType,
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  method: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-5]\\d\\d|\\*|\\s*)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([1-5]\\d\\d|\\*|\\s*)$",
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DocumentationPartLocation" });

export type EndpointType = string;

export const EndpointType = Schema.String.annotate({
  identifier: "EndpointType",
});

export type IpAddressType = string;

export const IpAddressType = Schema.String.annotate({
  identifier: "IpAddressType",
});

export type EndpointConfiguration = {
  readonly types?: globalThis.ReadonlyArray<EndpointType>;
  readonly ipAddressType?: IpAddressType;
  readonly vpcEndpointIds?: globalThis.ReadonlyArray<string>;
};

export const EndpointConfiguration = Schema.Struct({
  types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(EndpointType))),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  vpcEndpointIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "EndpointConfiguration" });

export type SecurityPolicy = string;

export const SecurityPolicy = Schema.String.annotate({
  identifier: "SecurityPolicy",
});

export type EndpointAccessMode = string;

export const EndpointAccessMode = Schema.String.annotate({
  identifier: "EndpointAccessMode",
});

export type MutualTlsAuthenticationInput = {
  readonly truststoreUri?: string;
  readonly truststoreVersion?: string;
};

export const MutualTlsAuthenticationInput = Schema.Struct({
  truststoreUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  truststoreVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "MutualTlsAuthenticationInput" });

export type RoutingMode = string;

export const RoutingMode = Schema.String.annotate({
  identifier: "RoutingMode",
});

export type DomainNameStatus = string;

export const DomainNameStatus = Schema.String.annotate({
  identifier: "DomainNameStatus",
});

export type MutualTlsAuthentication = {
  readonly truststoreUri?: string;
  readonly truststoreVersion?: string;
  readonly truststoreWarnings?: globalThis.ReadonlyArray<string>;
};

export const MutualTlsAuthentication = Schema.Struct({
  truststoreUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  truststoreVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  truststoreWarnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "MutualTlsAuthentication" });

export type AccessAssociationSourceType = string;

export const AccessAssociationSourceType = Schema.String.annotate({
  identifier: "AccessAssociationSourceType",
});

export type MapOfStringToBoolean = { readonly [x: string]: boolean };

export const MapOfStringToBoolean = Schema.Record(
  Schema.String,
  Schema.Boolean,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfStringToBoolean",
  }),
);

export type MethodResponse = {
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToBoolean;
  readonly responseModels?: MapOfStringToString;
};

export const MethodResponse = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  responseModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
}).annotate({ identifier: "MethodResponse" });

export type MapOfMethodResponse = { readonly [x: string]: MethodResponse };

export const MapOfMethodResponse = Schema.Record(
  Schema.String,
  MethodResponse,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfMethodResponse",
  }),
);

export type IntegrationType = string;

export const IntegrationType = Schema.String.annotate({
  identifier: "IntegrationType",
});

export type ConnectionType = string;

export const ConnectionType = Schema.String.annotate({
  identifier: "ConnectionType",
});

export type ContentHandlingStrategy = string;

export const ContentHandlingStrategy = Schema.String.annotate({
  identifier: "ContentHandlingStrategy",
});

export type IntegrationResponse = {
  readonly statusCode?: string;
  readonly selectionPattern?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly contentHandling?: ContentHandlingStrategy;
};

export const IntegrationResponse = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
}).annotate({ identifier: "IntegrationResponse" });

export type MapOfIntegrationResponse = {
  readonly [x: string]: IntegrationResponse;
};

export const MapOfIntegrationResponse = Schema.Record(
  Schema.String,
  IntegrationResponse,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfIntegrationResponse",
  }),
);

export type TlsConfig = { readonly insecureSkipVerification?: boolean };

export const TlsConfig = Schema.Struct({
  insecureSkipVerification: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "TlsConfig" });

export type ResponseTransferMode = string;

export const ResponseTransferMode = Schema.String.annotate({
  identifier: "ResponseTransferMode",
});

export type Integration = {
  readonly type?: IntegrationType;
  readonly httpMethod?: string;
  readonly uri?: string;
  readonly connectionType?: ConnectionType;
  readonly connectionId?: string;
  readonly credentials?: string;
  readonly requestParameters?: MapOfStringToString;
  readonly requestTemplates?: MapOfStringToString;
  readonly passthroughBehavior?: string;
  readonly contentHandling?: ContentHandlingStrategy;
  readonly timeoutInMillis?: number;
  readonly cacheNamespace?: string;
  readonly cacheKeyParameters?: globalThis.ReadonlyArray<string>;
  readonly integrationResponses?: MapOfIntegrationResponse;
  readonly tlsConfig?: TlsConfig;
  readonly responseTransferMode?: ResponseTransferMode;
  readonly integrationTarget?: string;
};

export const Integration = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheKeyParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  integrationResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfIntegrationResponse),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  responseTransferMode: Schema.optionalKey(
    optionalRestJsonMember(ResponseTransferMode),
  ),
  integrationTarget: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Integration" });

export type Method = {
  readonly httpMethod?: string;
  readonly authorizationType?: string;
  readonly authorizerId?: string;
  readonly apiKeyRequired?: boolean;
  readonly requestValidatorId?: string;
  readonly operationName?: string;
  readonly requestParameters?: MapOfStringToBoolean;
  readonly requestModels?: MapOfStringToString;
  readonly methodResponses?: MapOfMethodResponse;
  readonly methodIntegration?: Integration;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
};

export const Method = Schema.Struct({
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  requestValidatorId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  requestModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  methodResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodResponse),
  ),
  methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "Method" });

export type MapOfMethod = { readonly [x: string]: Method };

export const MapOfMethod = Schema.Record(Schema.String, Method).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfMethod",
  }),
);

export type ApiKeySourceType = string;

export const ApiKeySourceType = Schema.String.annotate({
  identifier: "ApiKeySourceType",
});

export type ApiStatus = string;

export const ApiStatus = Schema.String.annotate({ identifier: "ApiStatus" });

export type CanarySettings = {
  readonly percentTraffic?: number;
  readonly deploymentId?: string;
  readonly stageVariableOverrides?: MapOfStringToString;
  readonly useStageCache?: boolean;
};

export const CanarySettings = Schema.Struct({
  percentTraffic: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0, format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageVariableOverrides: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  useStageCache: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "CanarySettings" });

export type CacheClusterStatus = string;

export const CacheClusterStatus = Schema.String.annotate({
  identifier: "CacheClusterStatus",
});

export type UnauthorizedCacheControlHeaderStrategy = string;

export const UnauthorizedCacheControlHeaderStrategy = Schema.String.annotate({
  identifier: "UnauthorizedCacheControlHeaderStrategy",
});

export type MethodSetting = {
  readonly metricsEnabled?: boolean;
  readonly loggingLevel?: string;
  readonly dataTraceEnabled?: boolean;
  readonly throttlingBurstLimit?: number;
  readonly throttlingRateLimit?: number;
  readonly cachingEnabled?: boolean;
  readonly cacheTtlInSeconds?: number;
  readonly cacheDataEncrypted?: boolean;
  readonly requireAuthorizationForCacheControl?: boolean;
  readonly unauthorizedCacheControlHeaderStrategy?: UnauthorizedCacheControlHeaderStrategy;
};

export const MethodSetting = Schema.Struct({
  metricsEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  loggingLevel: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dataTraceEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  throttlingBurstLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  throttlingRateLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0, format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cachingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cacheDataEncrypted: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  requireAuthorizationForCacheControl: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  unauthorizedCacheControlHeaderStrategy: Schema.optionalKey(
    optionalRestJsonMember(UnauthorizedCacheControlHeaderStrategy),
  ),
}).annotate({ identifier: "MethodSetting" });

export type MapOfMethodSettings = { readonly [x: string]: MethodSetting };

export const MapOfMethodSettings = Schema.Record(
  Schema.String,
  MethodSetting,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfMethodSettings",
  }),
);

export type AccessLogSettings = {
  readonly format?: string;
  readonly destinationArn?: string;
};

export const AccessLogSettings = Schema.Struct({
  format: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  destinationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AccessLogSettings" });

export type ThrottleSettings = {
  readonly burstLimit?: number;
  readonly rateLimit?: number;
};

export const ThrottleSettings = Schema.Struct({
  burstLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  rateLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0, format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ThrottleSettings" });

export type MapOfApiStageThrottleSettings = {
  readonly [x: string]: ThrottleSettings;
};

export const MapOfApiStageThrottleSettings = Schema.Record(
  Schema.String,
  ThrottleSettings,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfApiStageThrottleSettings",
  }),
);

export type ApiStage = {
  readonly apiId?: string;
  readonly stage?: string;
  readonly throttle?: MapOfApiStageThrottleSettings;
};

export const ApiStage = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  throttle: Schema.optionalKey(
    optionalRestJsonMember(MapOfApiStageThrottleSettings),
  ),
}).annotate({ identifier: "ApiStage" });

export type QuotaPeriodType = string;

export const QuotaPeriodType = Schema.String.annotate({
  identifier: "QuotaPeriodType",
});

export type QuotaSettings = {
  readonly limit?: number;
  readonly offset?: number;
  readonly period?: QuotaPeriodType;
};

export const QuotaSettings = Schema.Struct({
  limit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  offset: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  period: Schema.optionalKey(optionalRestJsonMember(QuotaPeriodType)),
}).annotate({ identifier: "QuotaSettings" });

export type VpcLinkStatus = string;

export const VpcLinkStatus = Schema.String.annotate({
  identifier: "VpcLinkStatus",
});

export type GatewayResponseType = string;

export const GatewayResponseType = Schema.String.annotate({
  identifier: "GatewayResponseType",
});

export type ApiKey = {
  readonly id?: string;
  readonly value?: string;
  readonly name?: string;
  readonly customerId?: string;
  readonly description?: string;
  readonly enabled?: boolean;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
  readonly stageKeys?: globalThis.ReadonlyArray<string>;
  readonly tags?: MapOfStringToString;
};

export const ApiKey = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  stageKeys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
}).annotate({ identifier: "ApiKey" });

export type Authorizer = {
  readonly id?: string;
  readonly name?: string;
  readonly type?: AuthorizerType;
  readonly providerARNs?: globalThis.ReadonlyArray<string>;
  readonly authType?: string;
  readonly authorizerUri?: string;
  readonly authorizerCredentials?: string;
  readonly identitySource?: string;
  readonly identityValidationExpression?: string;
  readonly authorizerResultTtlInSeconds?: number;
};

export const Authorizer = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  providerARNs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
}).annotate({ identifier: "Authorizer" });

export type BasePathMapping = {
  readonly basePath?: string;
  readonly restApiId?: string;
  readonly stage?: string;
};

export const BasePathMapping = Schema.Struct({
  basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "BasePathMapping" });

export type ClientCertificate = {
  readonly clientCertificateId?: string;
  readonly description?: string;
  readonly pemEncodedCertificate?: string;
  readonly createdDate?: number;
  readonly expirationDate?: number;
  readonly tags?: MapOfStringToString;
};

export const ClientCertificate = Schema.Struct({
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pemEncodedCertificate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  expirationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
}).annotate({ identifier: "ClientCertificate" });

export type Deployment = {
  readonly id?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly apiSummary?: PathToMapOfMethodSnapshot;
};

export const Deployment = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  apiSummary: Schema.optionalKey(
    optionalRestJsonMember(PathToMapOfMethodSnapshot),
  ),
}).annotate({ identifier: "Deployment" });

export type LocationStatusType = string;

export const LocationStatusType = Schema.String.annotate({
  identifier: "LocationStatusType",
});

export type DocumentationPart = {
  readonly id?: string;
  readonly location?: DocumentationPartLocation;
  readonly properties?: string;
};

export const DocumentationPart = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  location: Schema.optionalKey(
    optionalRestJsonMember(DocumentationPartLocation),
  ),
  properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DocumentationPart" });

export type DocumentationVersion = {
  readonly version?: string;
  readonly createdDate?: number;
  readonly description?: string;
};

export const DocumentationVersion = Schema.Struct({
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DocumentationVersion" });

export type ResourceOwner = string;

export const ResourceOwner = Schema.String.annotate({
  identifier: "ResourceOwner",
});

export type DomainNameAccessAssociation = {
  readonly domainNameAccessAssociationArn?: string;
  readonly domainNameArn?: string;
  readonly accessAssociationSourceType?: AccessAssociationSourceType;
  readonly accessAssociationSource?: string;
  readonly tags?: MapOfStringToString;
};

export const DomainNameAccessAssociation = Schema.Struct({
  domainNameAccessAssociationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  accessAssociationSourceType: Schema.optionalKey(
    optionalRestJsonMember(AccessAssociationSourceType),
  ),
  accessAssociationSource: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
}).annotate({ identifier: "DomainNameAccessAssociation" });

export type DomainName = {
  readonly domainName?: string;
  readonly domainNameId?: string;
  readonly domainNameArn?: string;
  readonly certificateName?: string;
  readonly certificateArn?: string;
  readonly certificateUploadDate?: number;
  readonly regionalDomainName?: string;
  readonly regionalHostedZoneId?: string;
  readonly regionalCertificateName?: string;
  readonly regionalCertificateArn?: string;
  readonly distributionDomainName?: string;
  readonly distributionHostedZoneId?: string;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly domainNameStatus?: DomainNameStatus;
  readonly domainNameStatusMessage?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly tags?: MapOfStringToString;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly ownershipVerificationCertificateArn?: string;
  readonly managementPolicy?: string;
  readonly policy?: string;
  readonly routingMode?: RoutingMode;
};

export const DomainName = Schema.Struct({
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateUploadDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  regionalDomainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  regionalHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionDomainName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  domainNameStatus: Schema.optionalKey(
    optionalRestJsonMember(DomainNameStatus),
  ),
  domainNameStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  managementPolicy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
}).annotate({ identifier: "DomainName" });

export type GatewayResponse = {
  readonly responseType?: GatewayResponseType;
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly defaultResponse?: boolean;
};

export const GatewayResponse = Schema.Struct({
  responseType: Schema.optionalKey(optionalRestJsonMember(GatewayResponseType)),
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  defaultResponse: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "GatewayResponse" });

export type Model = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly schema?: string;
  readonly contentType?: string;
};

export const Model = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Model" });

export type RequestValidator = {
  readonly id?: string;
  readonly name?: string;
  readonly validateRequestBody?: boolean;
  readonly validateRequestParameters?: boolean;
};

export const RequestValidator = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validateRequestBody: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  validateRequestParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "RequestValidator" });

export type Resource = {
  readonly id?: string;
  readonly parentId?: string;
  readonly pathPart?: string;
  readonly path?: string;
  readonly resourceMethods?: MapOfMethod;
};

export const Resource = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
}).annotate({ identifier: "Resource" });

export type RestApi = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const RestApi = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "RestApi" });

export type SdkConfigurationProperty = {
  readonly name?: string;
  readonly friendlyName?: string;
  readonly description?: string;
  readonly required?: boolean;
  readonly defaultValue?: string;
};

export const SdkConfigurationProperty = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  required: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  defaultValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "SdkConfigurationProperty" });

export type SdkType = {
  readonly id?: string;
  readonly friendlyName?: string;
  readonly description?: string;
  readonly configurationProperties?: globalThis.ReadonlyArray<SdkConfigurationProperty>;
};

export const SdkType = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configurationProperties: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SdkConfigurationProperty)),
  ),
}).annotate({ identifier: "SdkType" });

export type Stage = {
  readonly deploymentId?: string;
  readonly clientCertificateId?: string;
  readonly stageName?: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly cacheClusterStatus?: CacheClusterStatus;
  readonly methodSettings?: MapOfMethodSettings;
  readonly variables?: MapOfStringToString;
  readonly documentationVersion?: string;
  readonly accessLogSettings?: AccessLogSettings;
  readonly canarySettings?: CanarySettings;
  readonly tracingEnabled?: boolean;
  readonly webAclArn?: string;
  readonly tags?: MapOfStringToString;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
};

export const Stage = Schema.Struct({
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  cacheClusterStatus: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterStatus),
  ),
  methodSettings: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodSettings),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  documentationVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
  tracingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "Stage" });

export type MapOfKeyUsages = {
  readonly [x: string]: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<number>
  >;
};

export const MapOfKeyUsages = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.Array(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfKeyUsages",
  }),
);

export type UsagePlanKey = {
  readonly id?: string;
  readonly type?: string;
  readonly value?: string;
  readonly name?: string;
};

export const UsagePlanKey = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "UsagePlanKey" });

export type UsagePlan = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly apiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly throttle?: ThrottleSettings;
  readonly quota?: QuotaSettings;
  readonly productCode?: string;
  readonly tags?: MapOfStringToString;
};

export const UsagePlan = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiStages: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiStage))),
  throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
  quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
  productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
}).annotate({ identifier: "UsagePlan" });

export type VpcLink = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly targetArns?: globalThis.ReadonlyArray<string>;
  readonly status?: VpcLinkStatus;
  readonly statusMessage?: string;
  readonly tags?: MapOfStringToString;
};

export const VpcLink = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  targetArns: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
}).annotate({ identifier: "VpcLink" });

export type ApiKeysFormat = string;

export const ApiKeysFormat = Schema.String.annotate({
  identifier: "ApiKeysFormat",
});

export type PutMode = string;

export const PutMode = Schema.String.annotate({ identifier: "PutMode" });

export type MapOfStringToList = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const MapOfStringToList = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapOfStringToList",
  }),
);

export type Op = string;

export const Op = Schema.String.annotate({ identifier: "Op" });

export type PatchOperation = {
  readonly op?: Op;
  readonly path?: string;
  readonly value?: string;
  readonly from?: string;
};

export const PatchOperation = Schema.Struct({
  op: Schema.optionalKey(optionalRestJsonMember(Op)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  from: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "PatchOperation" });

export type CreateApiKeyRequest = {
  readonly name?: string;
  readonly description?: string;
  readonly enabled?: boolean;
  readonly generateDistinctId?: boolean;
  readonly value?: string;
  readonly stageKeys?: globalThis.ReadonlyArray<StageKey>;
  readonly customerId?: string;
  readonly tags?: MapOfStringToString;
};

export const CreateApiKeyRequest = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  generateDistinctId: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageKeys: Schema.optionalKey(optionalRestJsonMember(Schema.Array(StageKey))),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateApiKeyResponseContent = {
  readonly id?: string;
  readonly value?: string;
  readonly name?: string;
  readonly customerId?: string;
  readonly description?: string;
  readonly enabled?: boolean;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
  readonly stageKeys?: globalThis.ReadonlyArray<string>;
  readonly tags?: MapOfStringToString;
};

export const CreateApiKeyResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  stageKeys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type BadRequestException = { readonly message?: string };

export const BadRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type LimitExceededException = {
  readonly retryAfterSeconds?: string;
  readonly message?: string;
};

export const LimitExceededException = Schema.Struct({
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = {
  readonly retryAfterSeconds?: string;
  readonly message?: string;
};

export const TooManyRequestsException = Schema.Struct({
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnauthorizedException = { readonly message?: string };

export const UnauthorizedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateAuthorizerRequest = {
  readonly restApiId: string;
  readonly name: string;
  readonly type: AuthorizerType;
  readonly providerARNs?: globalThis.ReadonlyArray<string>;
  readonly authType?: string;
  readonly authorizerUri?: string;
  readonly authorizerCredentials?: string;
  readonly identitySource?: string;
  readonly identityValidationExpression?: string;
  readonly authorizerResultTtlInSeconds?: number;
};

export const CreateAuthorizerRequest = Schema.Struct({
  restApiId: Schema.String,
  name: Schema.String,
  type: AuthorizerType,
  providerARNs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
});

export type CreateAuthorizerResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly type?: AuthorizerType;
  readonly providerARNs?: globalThis.ReadonlyArray<string>;
  readonly authType?: string;
  readonly authorizerUri?: string;
  readonly authorizerCredentials?: string;
  readonly identitySource?: string;
  readonly identityValidationExpression?: string;
  readonly authorizerResultTtlInSeconds?: number;
};

export const CreateAuthorizerResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  providerARNs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
});

export type CreateBasePathMappingRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly basePath?: string;
  readonly restApiId: string;
  readonly stage?: string;
};

export const CreateBasePathMappingRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restApiId: Schema.String,
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBasePathMappingResponseContent = {
  readonly basePath?: string;
  readonly restApiId?: string;
  readonly stage?: string;
};

export const CreateBasePathMappingResponseContent = Schema.Struct({
  basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDeploymentRequest = {
  readonly restApiId: string;
  readonly stageName?: string;
  readonly stageDescription?: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly variables?: MapOfStringToString;
  readonly canarySettings?: DeploymentCanarySettings;
  readonly tracingEnabled?: boolean;
};

export const CreateDeploymentRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageDescription: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  canarySettings: Schema.optionalKey(
    optionalRestJsonMember(DeploymentCanarySettings),
  ),
  tracingEnabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type CreateDeploymentResponseContent = {
  readonly id?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly apiSummary?: PathToMapOfMethodSnapshot;
};

export const CreateDeploymentResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  apiSummary: Schema.optionalKey(
    optionalRestJsonMember(PathToMapOfMethodSnapshot),
  ),
});

export type ServiceUnavailableException = {
  readonly retryAfterSeconds?: string;
  readonly message?: string;
};

export const ServiceUnavailableException = Schema.Struct({
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDocumentationPartRequest = {
  readonly restApiId: string;
  readonly location: DocumentationPartLocation;
  readonly properties: string;
};

export const CreateDocumentationPartRequest = Schema.Struct({
  restApiId: Schema.String,
  location: DocumentationPartLocation,
  properties: Schema.String,
});

export type CreateDocumentationPartResponseContent = {
  readonly id?: string;
  readonly location?: DocumentationPartLocation;
  readonly properties?: string;
};

export const CreateDocumentationPartResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  location: Schema.optionalKey(
    optionalRestJsonMember(DocumentationPartLocation),
  ),
  properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDocumentationVersionRequest = {
  readonly restApiId: string;
  readonly documentationVersion: string;
  readonly stageName?: string;
  readonly description?: string;
};

export const CreateDocumentationVersionRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationVersion: Schema.String,
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDocumentationVersionResponseContent = {
  readonly version?: string;
  readonly createdDate?: number;
  readonly description?: string;
};

export const CreateDocumentationVersionResponseContent = Schema.Struct({
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDomainNameRequest = {
  readonly domainName: string;
  readonly certificateName?: string;
  readonly certificateBody?: string;
  readonly certificatePrivateKey?: string;
  readonly certificateChain?: string;
  readonly certificateArn?: string;
  readonly regionalCertificateName?: string;
  readonly regionalCertificateArn?: string;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly tags?: MapOfStringToString;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly mutualTlsAuthentication?: MutualTlsAuthenticationInput;
  readonly ownershipVerificationCertificateArn?: string;
  readonly policy?: string;
  readonly routingMode?: RoutingMode;
};

export const CreateDomainNameRequest = Schema.Struct({
  domainName: Schema.String,
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateBody: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificatePrivateKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  certificateChain: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  regionalCertificateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthenticationInput),
  ),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
});

export type CreateDomainNameResponseContent = {
  readonly domainName?: string;
  readonly domainNameId?: string;
  readonly domainNameArn?: string;
  readonly certificateName?: string;
  readonly certificateArn?: string;
  readonly certificateUploadDate?: number;
  readonly regionalDomainName?: string;
  readonly regionalHostedZoneId?: string;
  readonly regionalCertificateName?: string;
  readonly regionalCertificateArn?: string;
  readonly distributionDomainName?: string;
  readonly distributionHostedZoneId?: string;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly domainNameStatus?: DomainNameStatus;
  readonly domainNameStatusMessage?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly tags?: MapOfStringToString;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly ownershipVerificationCertificateArn?: string;
  readonly managementPolicy?: string;
  readonly policy?: string;
  readonly routingMode?: RoutingMode;
};

export const CreateDomainNameResponseContent = Schema.Struct({
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateUploadDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  regionalDomainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  regionalHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionDomainName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  domainNameStatus: Schema.optionalKey(
    optionalRestJsonMember(DomainNameStatus),
  ),
  domainNameStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  managementPolicy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
});

export type CreateDomainNameAccessAssociationRequest = {
  readonly domainNameArn: string;
  readonly accessAssociationSourceType: AccessAssociationSourceType;
  readonly accessAssociationSource: string;
  readonly tags?: MapOfStringToString;
};

export const CreateDomainNameAccessAssociationRequest = Schema.Struct({
  domainNameArn: Schema.String,
  accessAssociationSourceType: AccessAssociationSourceType,
  accessAssociationSource: Schema.String,
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateDomainNameAccessAssociationResponseContent = {
  readonly domainNameAccessAssociationArn?: string;
  readonly domainNameArn?: string;
  readonly accessAssociationSourceType?: AccessAssociationSourceType;
  readonly accessAssociationSource?: string;
  readonly tags?: MapOfStringToString;
};

export const CreateDomainNameAccessAssociationResponseContent = Schema.Struct({
  domainNameAccessAssociationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  accessAssociationSourceType: Schema.optionalKey(
    optionalRestJsonMember(AccessAssociationSourceType),
  ),
  accessAssociationSource: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateModelRequest = {
  readonly restApiId: string;
  readonly name: string;
  readonly description?: string;
  readonly schema?: string;
  readonly contentType: string;
};

export const CreateModelRequest = Schema.Struct({
  restApiId: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentType: Schema.String,
});

export type CreateModelResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly schema?: string;
  readonly contentType?: string;
};

export const CreateModelResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateRequestValidatorRequest = {
  readonly restApiId: string;
  readonly name?: string;
  readonly validateRequestBody?: boolean;
  readonly validateRequestParameters?: boolean;
};

export const CreateRequestValidatorRequest = Schema.Struct({
  restApiId: Schema.String,
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validateRequestBody: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  validateRequestParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type CreateRequestValidatorResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly validateRequestBody?: boolean;
  readonly validateRequestParameters?: boolean;
};

export const CreateRequestValidatorResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validateRequestBody: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  validateRequestParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type CreateResourceRequest = {
  readonly restApiId: string;
  readonly parentId: string;
  readonly pathPart: string;
};

export const CreateResourceRequest = Schema.Struct({
  restApiId: Schema.String,
  parentId: Schema.String,
  pathPart: Schema.String,
});

export type CreateResourceResponseContent = {
  readonly id?: string;
  readonly parentId?: string;
  readonly pathPart?: string;
  readonly path?: string;
  readonly resourceMethods?: MapOfMethod;
};

export const CreateResourceResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
});

export type CreateRestApiRequest = {
  readonly name: string;
  readonly description?: string;
  readonly version?: string;
  readonly cloneFrom?: string;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
};

export const CreateRestApiRequest = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cloneFrom: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
});

export type CreateRestApiResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const CreateRestApiResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateStageRequest = {
  readonly restApiId: string;
  readonly stageName: string;
  readonly deploymentId: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly variables?: MapOfStringToString;
  readonly documentationVersion?: string;
  readonly canarySettings?: CanarySettings;
  readonly tracingEnabled?: boolean;
  readonly tags?: MapOfStringToString;
};

export const CreateStageRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
  deploymentId: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  documentationVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
  tracingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateStageResponseContent = {
  readonly deploymentId?: string;
  readonly clientCertificateId?: string;
  readonly stageName?: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly cacheClusterStatus?: CacheClusterStatus;
  readonly methodSettings?: MapOfMethodSettings;
  readonly variables?: MapOfStringToString;
  readonly documentationVersion?: string;
  readonly accessLogSettings?: AccessLogSettings;
  readonly canarySettings?: CanarySettings;
  readonly tracingEnabled?: boolean;
  readonly webAclArn?: string;
  readonly tags?: MapOfStringToString;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
};

export const CreateStageResponseContent = Schema.Struct({
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  cacheClusterStatus: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterStatus),
  ),
  methodSettings: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodSettings),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  documentationVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
  tracingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type CreateUsagePlanRequest = {
  readonly name: string;
  readonly description?: string;
  readonly apiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly throttle?: ThrottleSettings;
  readonly quota?: QuotaSettings;
  readonly tags?: MapOfStringToString;
};

export const CreateUsagePlanRequest = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiStages: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiStage))),
  throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
  quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateUsagePlanResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly apiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly throttle?: ThrottleSettings;
  readonly quota?: QuotaSettings;
  readonly productCode?: string;
  readonly tags?: MapOfStringToString;
};

export const CreateUsagePlanResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiStages: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiStage))),
  throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
  quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
  productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateUsagePlanKeyRequest = {
  readonly usagePlanId: string;
  readonly keyId: string;
  readonly keyType: string;
};

export const CreateUsagePlanKeyRequest = Schema.Struct({
  usagePlanId: Schema.String,
  keyId: Schema.String,
  keyType: Schema.String,
});

export type CreateUsagePlanKeyResponseContent = {
  readonly id?: string;
  readonly type?: string;
  readonly value?: string;
  readonly name?: string;
};

export const CreateUsagePlanKeyResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateVpcLinkRequest = {
  readonly name: string;
  readonly description?: string;
  readonly targetArns: globalThis.ReadonlyArray<string>;
  readonly tags?: MapOfStringToString;
};

export const CreateVpcLinkRequest = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  targetArns: Schema.Array(Schema.String),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type CreateVpcLinkResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly targetArns?: globalThis.ReadonlyArray<string>;
  readonly status?: VpcLinkStatus;
  readonly statusMessage?: string;
  readonly tags?: MapOfStringToString;
};

export const CreateVpcLinkResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  targetArns: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type DeleteApiKeyRequest = { readonly apiKey: string };

export const DeleteApiKeyRequest = Schema.Struct({ apiKey: Schema.String });

export type DeleteAuthorizerRequest = {
  readonly restApiId: string;
  readonly authorizerId: string;
};

export const DeleteAuthorizerRequest = Schema.Struct({
  restApiId: Schema.String,
  authorizerId: Schema.String,
});

export type DeleteBasePathMappingRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly basePath: string;
};

export const DeleteBasePathMappingRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  basePath: Schema.String,
});

export type DeleteClientCertificateRequest = {
  readonly clientCertificateId: string;
};

export const DeleteClientCertificateRequest = Schema.Struct({
  clientCertificateId: Schema.String,
});

export type DeleteDeploymentRequest = {
  readonly restApiId: string;
  readonly deploymentId: string;
};

export const DeleteDeploymentRequest = Schema.Struct({
  restApiId: Schema.String,
  deploymentId: Schema.String,
});

export type DeleteDocumentationPartRequest = {
  readonly restApiId: string;
  readonly documentationPartId: string;
};

export const DeleteDocumentationPartRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationPartId: Schema.String,
});

export type DeleteDocumentationVersionRequest = {
  readonly restApiId: string;
  readonly documentationVersion: string;
};

export const DeleteDocumentationVersionRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationVersion: Schema.String,
});

export type DeleteDomainNameRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
};

export const DeleteDomainNameRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteDomainNameAccessAssociationRequest = {
  readonly domainNameAccessAssociationArn: string;
};

export const DeleteDomainNameAccessAssociationRequest = Schema.Struct({
  domainNameAccessAssociationArn: Schema.String,
});

export type DeleteGatewayResponseRequest = {
  readonly restApiId: string;
  readonly responseType: GatewayResponseType;
};

export const DeleteGatewayResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  responseType: GatewayResponseType,
});

export type DeleteIntegrationRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
};

export const DeleteIntegrationRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
});

export type DeleteIntegrationResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
};

export const DeleteIntegrationResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
});

export type DeleteMethodRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
};

export const DeleteMethodRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
});

export type DeleteMethodResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
};

export const DeleteMethodResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
});

export type DeleteModelRequest = {
  readonly restApiId: string;
  readonly modelName: string;
};

export const DeleteModelRequest = Schema.Struct({
  restApiId: Schema.String,
  modelName: Schema.String,
});

export type DeleteRequestValidatorRequest = {
  readonly restApiId: string;
  readonly requestValidatorId: string;
};

export const DeleteRequestValidatorRequest = Schema.Struct({
  restApiId: Schema.String,
  requestValidatorId: Schema.String,
});

export type DeleteResourceRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
};

export const DeleteResourceRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
});

export type DeleteRestApiRequest = { readonly restApiId: string };

export const DeleteRestApiRequest = Schema.Struct({ restApiId: Schema.String });

export type DeleteStageRequest = {
  readonly restApiId: string;
  readonly stageName: string;
};

export const DeleteStageRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
});

export type DeleteUsagePlanRequest = { readonly usagePlanId: string };

export const DeleteUsagePlanRequest = Schema.Struct({
  usagePlanId: Schema.String,
});

export type DeleteUsagePlanKeyRequest = {
  readonly usagePlanId: string;
  readonly keyId: string;
};

export const DeleteUsagePlanKeyRequest = Schema.Struct({
  usagePlanId: Schema.String,
  keyId: Schema.String,
});

export type DeleteVpcLinkRequest = { readonly vpcLinkId: string };

export const DeleteVpcLinkRequest = Schema.Struct({ vpcLinkId: Schema.String });

export type FlushStageAuthorizersCacheRequest = {
  readonly restApiId: string;
  readonly stageName: string;
};

export const FlushStageAuthorizersCacheRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
});

export type FlushStageCacheRequest = {
  readonly restApiId: string;
  readonly stageName: string;
};

export const FlushStageCacheRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
});

export type GenerateClientCertificateRequest = {
  readonly description?: string;
  readonly tags?: MapOfStringToString;
};

export const GenerateClientCertificateRequest = Schema.Struct({
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GenerateClientCertificateResponseContent = {
  readonly clientCertificateId?: string;
  readonly description?: string;
  readonly pemEncodedCertificate?: string;
  readonly createdDate?: number;
  readonly expirationDate?: number;
  readonly tags?: MapOfStringToString;
};

export const GenerateClientCertificateResponseContent = Schema.Struct({
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pemEncodedCertificate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  expirationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetAccountRequest = { readonly [x: string]: never };

export const GetAccountRequest = Schema.Record(Schema.String, Schema.Never);

export type GetAccountResponseContent = {
  readonly cloudwatchRoleArn?: string;
  readonly throttleSettings?: ThrottleSettings;
  readonly features?: globalThis.ReadonlyArray<string>;
  readonly apiKeyVersion?: string;
};

export const GetAccountResponseContent = Schema.Struct({
  cloudwatchRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  throttleSettings: Schema.optionalKey(
    optionalRestJsonMember(ThrottleSettings),
  ),
  features: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  apiKeyVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetApiKeyRequest = {
  readonly apiKey: string;
  readonly includeValue?: boolean;
};

export const GetApiKeyRequest = Schema.Struct({
  apiKey: Schema.String,
  includeValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type GetApiKeyResponseContent = {
  readonly id?: string;
  readonly value?: string;
  readonly name?: string;
  readonly customerId?: string;
  readonly description?: string;
  readonly enabled?: boolean;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
  readonly stageKeys?: globalThis.ReadonlyArray<string>;
  readonly tags?: MapOfStringToString;
};

export const GetApiKeyResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  stageKeys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetApiKeysRequest = {
  readonly position?: string;
  readonly limit?: number;
  readonly nameQuery?: string;
  readonly customerId?: string;
  readonly includeValues?: boolean;
};

export const GetApiKeysRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  includeValues: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type GetApiKeysResponseContent = {
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly item?: globalThis.ReadonlyArray<ApiKey>;
  readonly position?: string;
};

export const GetApiKeysResponseContent = Schema.Struct({
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiKey))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetAuthorizerRequest = {
  readonly restApiId: string;
  readonly authorizerId: string;
};

export const GetAuthorizerRequest = Schema.Struct({
  restApiId: Schema.String,
  authorizerId: Schema.String,
});

export type GetAuthorizerResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly type?: AuthorizerType;
  readonly providerARNs?: globalThis.ReadonlyArray<string>;
  readonly authType?: string;
  readonly authorizerUri?: string;
  readonly authorizerCredentials?: string;
  readonly identitySource?: string;
  readonly identityValidationExpression?: string;
  readonly authorizerResultTtlInSeconds?: number;
};

export const GetAuthorizerResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  providerARNs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
});

export type GetAuthorizersRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetAuthorizersRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetAuthorizersResponseContent = {
  readonly item?: globalThis.ReadonlyArray<Authorizer>;
  readonly position?: string;
};

export const GetAuthorizersResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Authorizer))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetBasePathMappingRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly basePath: string;
};

export const GetBasePathMappingRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  basePath: Schema.String,
});

export type GetBasePathMappingResponseContent = {
  readonly basePath?: string;
  readonly restApiId?: string;
  readonly stage?: string;
};

export const GetBasePathMappingResponseContent = Schema.Struct({
  basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetBasePathMappingsRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetBasePathMappingsRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetBasePathMappingsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<BasePathMapping>;
  readonly position?: string;
};

export const GetBasePathMappingsResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BasePathMapping)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetClientCertificateRequest = {
  readonly clientCertificateId: string;
};

export const GetClientCertificateRequest = Schema.Struct({
  clientCertificateId: Schema.String,
});

export type GetClientCertificateResponseContent = {
  readonly clientCertificateId?: string;
  readonly description?: string;
  readonly pemEncodedCertificate?: string;
  readonly createdDate?: number;
  readonly expirationDate?: number;
  readonly tags?: MapOfStringToString;
};

export const GetClientCertificateResponseContent = Schema.Struct({
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pemEncodedCertificate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  expirationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetClientCertificatesRequest = {
  readonly position?: string;
  readonly limit?: number;
};

export const GetClientCertificatesRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetClientCertificatesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<ClientCertificate>;
  readonly position?: string;
};

export const GetClientCertificatesResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ClientCertificate)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDeploymentRequest = {
  readonly restApiId: string;
  readonly deploymentId: string;
  readonly embed?: globalThis.ReadonlyArray<string>;
};

export const GetDeploymentRequest = Schema.Struct({
  restApiId: Schema.String,
  deploymentId: Schema.String,
  embed: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type GetDeploymentResponseContent = {
  readonly id?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly apiSummary?: PathToMapOfMethodSnapshot;
};

export const GetDeploymentResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  apiSummary: Schema.optionalKey(
    optionalRestJsonMember(PathToMapOfMethodSnapshot),
  ),
});

export type GetDeploymentsRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetDeploymentsRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetDeploymentsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<Deployment>;
  readonly position?: string;
};

export const GetDeploymentsResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Deployment))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDocumentationPartRequest = {
  readonly restApiId: string;
  readonly documentationPartId: string;
};

export const GetDocumentationPartRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationPartId: Schema.String,
});

export type GetDocumentationPartResponseContent = {
  readonly id?: string;
  readonly location?: DocumentationPartLocation;
  readonly properties?: string;
};

export const GetDocumentationPartResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  location: Schema.optionalKey(
    optionalRestJsonMember(DocumentationPartLocation),
  ),
  properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDocumentationPartsRequest = {
  readonly restApiId: string;
  readonly type?: DocumentationPartType;
  readonly nameQuery?: string;
  readonly path?: string;
  readonly position?: string;
  readonly limit?: number;
  readonly locationStatus?: LocationStatusType;
};

export const GetDocumentationPartsRequest = Schema.Struct({
  restApiId: Schema.String,
  type: Schema.optionalKey(optionalRestJsonMember(DocumentationPartType)),
  nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  locationStatus: Schema.optionalKey(
    optionalRestJsonMember(LocationStatusType),
  ),
});

export type GetDocumentationPartsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<DocumentationPart>;
  readonly position?: string;
};

export const GetDocumentationPartsResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DocumentationPart)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDocumentationVersionRequest = {
  readonly restApiId: string;
  readonly documentationVersion: string;
};

export const GetDocumentationVersionRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationVersion: Schema.String,
});

export type GetDocumentationVersionResponseContent = {
  readonly version?: string;
  readonly createdDate?: number;
  readonly description?: string;
};

export const GetDocumentationVersionResponseContent = Schema.Struct({
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDocumentationVersionsRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetDocumentationVersionsRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetDocumentationVersionsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<DocumentationVersion>;
  readonly position?: string;
};

export const GetDocumentationVersionsResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DocumentationVersion)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDomainNameRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
};

export const GetDomainNameRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDomainNameResponseContent = {
  readonly domainName?: string;
  readonly domainNameId?: string;
  readonly domainNameArn?: string;
  readonly certificateName?: string;
  readonly certificateArn?: string;
  readonly certificateUploadDate?: number;
  readonly regionalDomainName?: string;
  readonly regionalHostedZoneId?: string;
  readonly regionalCertificateName?: string;
  readonly regionalCertificateArn?: string;
  readonly distributionDomainName?: string;
  readonly distributionHostedZoneId?: string;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly domainNameStatus?: DomainNameStatus;
  readonly domainNameStatusMessage?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly tags?: MapOfStringToString;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly ownershipVerificationCertificateArn?: string;
  readonly managementPolicy?: string;
  readonly policy?: string;
  readonly routingMode?: RoutingMode;
};

export const GetDomainNameResponseContent = Schema.Struct({
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateUploadDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  regionalDomainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  regionalHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionDomainName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  domainNameStatus: Schema.optionalKey(
    optionalRestJsonMember(DomainNameStatus),
  ),
  domainNameStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  managementPolicy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
});

export type GetDomainNameAccessAssociationsRequest = {
  readonly position?: string;
  readonly limit?: number;
  readonly resourceOwner?: ResourceOwner;
};

export const GetDomainNameAccessAssociationsRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  resourceOwner: Schema.optionalKey(optionalRestJsonMember(ResourceOwner)),
});

export type GetDomainNameAccessAssociationsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<DomainNameAccessAssociation>;
  readonly position?: string;
};

export const GetDomainNameAccessAssociationsResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameAccessAssociation)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDomainNamesRequest = {
  readonly position?: string;
  readonly limit?: number;
  readonly resourceOwner?: ResourceOwner;
};

export const GetDomainNamesRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  resourceOwner: Schema.optionalKey(optionalRestJsonMember(ResourceOwner)),
});

export type GetDomainNamesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<DomainName>;
  readonly position?: string;
};

export const GetDomainNamesResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(DomainName))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetExportRequest = {
  readonly restApiId: string;
  readonly stageName: string;
  readonly exportType: string;
  readonly parameters?: MapOfStringToString;
  readonly accepts?: string;
};

export const GetExportRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
  exportType: Schema.String,
  parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  accepts: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ExportResponse = {
  readonly contentType?: string;
  readonly contentDisposition?: string;
  readonly body?: globalThis.Uint8Array;
};

export const ExportResponse = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentDisposition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  body: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
});

export type GetGatewayResponseRequest = {
  readonly restApiId: string;
  readonly responseType: GatewayResponseType;
};

export const GetGatewayResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  responseType: GatewayResponseType,
});

export type GetGatewayResponseResponseContent = {
  readonly responseType?: GatewayResponseType;
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly defaultResponse?: boolean;
};

export const GetGatewayResponseResponseContent = Schema.Struct({
  responseType: Schema.optionalKey(optionalRestJsonMember(GatewayResponseType)),
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  defaultResponse: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type GetGatewayResponsesRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetGatewayResponsesRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetGatewayResponsesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<GatewayResponse>;
  readonly position?: string;
};

export const GetGatewayResponsesResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(GatewayResponse)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetIntegrationRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
};

export const GetIntegrationRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
});

export type GetIntegrationResponseContent = {
  readonly type?: IntegrationType;
  readonly httpMethod?: string;
  readonly uri?: string;
  readonly connectionType?: ConnectionType;
  readonly connectionId?: string;
  readonly credentials?: string;
  readonly requestParameters?: MapOfStringToString;
  readonly requestTemplates?: MapOfStringToString;
  readonly passthroughBehavior?: string;
  readonly contentHandling?: ContentHandlingStrategy;
  readonly timeoutInMillis?: number;
  readonly cacheNamespace?: string;
  readonly cacheKeyParameters?: globalThis.ReadonlyArray<string>;
  readonly integrationResponses?: MapOfIntegrationResponse;
  readonly tlsConfig?: TlsConfig;
  readonly responseTransferMode?: ResponseTransferMode;
  readonly integrationTarget?: string;
};

export const GetIntegrationResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheKeyParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  integrationResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfIntegrationResponse),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  responseTransferMode: Schema.optionalKey(
    optionalRestJsonMember(ResponseTransferMode),
  ),
  integrationTarget: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetIntegrationResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
};

export const GetIntegrationResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
});

export type GetIntegrationResponseResponseContent = {
  readonly statusCode?: string;
  readonly selectionPattern?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly contentHandling?: ContentHandlingStrategy;
};

export const GetIntegrationResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
});

export type GetMethodRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
};

export const GetMethodRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
});

export type GetMethodResponseContent = {
  readonly httpMethod?: string;
  readonly authorizationType?: string;
  readonly authorizerId?: string;
  readonly apiKeyRequired?: boolean;
  readonly requestValidatorId?: string;
  readonly operationName?: string;
  readonly requestParameters?: MapOfStringToBoolean;
  readonly requestModels?: MapOfStringToString;
  readonly methodResponses?: MapOfMethodResponse;
  readonly methodIntegration?: Integration;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
};

export const GetMethodResponseContent = Schema.Struct({
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  requestValidatorId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  requestModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  methodResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodResponse),
  ),
  methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type GetMethodResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
};

export const GetMethodResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
});

export type GetMethodResponseResponseContent = {
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToBoolean;
  readonly responseModels?: MapOfStringToString;
};

export const GetMethodResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  responseModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type GetModelRequest = {
  readonly restApiId: string;
  readonly modelName: string;
  readonly flatten?: boolean;
};

export const GetModelRequest = Schema.Struct({
  restApiId: Schema.String,
  modelName: Schema.String,
  flatten: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type GetModelResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly schema?: string;
  readonly contentType?: string;
};

export const GetModelResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetModelTemplateRequest = {
  readonly restApiId: string;
  readonly modelName: string;
};

export const GetModelTemplateRequest = Schema.Struct({
  restApiId: Schema.String,
  modelName: Schema.String,
});

export type GetModelTemplateResponseContent = { readonly value?: string };

export const GetModelTemplateResponseContent = Schema.Struct({
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetModelsRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetModelsRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetModelsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<Model>;
  readonly position?: string;
};

export const GetModelsResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Model))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRequestValidatorRequest = {
  readonly restApiId: string;
  readonly requestValidatorId: string;
};

export const GetRequestValidatorRequest = Schema.Struct({
  restApiId: Schema.String,
  requestValidatorId: Schema.String,
});

export type GetRequestValidatorResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly validateRequestBody?: boolean;
  readonly validateRequestParameters?: boolean;
};

export const GetRequestValidatorResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validateRequestBody: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  validateRequestParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type GetRequestValidatorsRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetRequestValidatorsRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetRequestValidatorsResponseContent = {
  readonly item?: globalThis.ReadonlyArray<RequestValidator>;
  readonly position?: string;
};

export const GetRequestValidatorsResponseContent = Schema.Struct({
  item: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RequestValidator)),
  ),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetResourceRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly embed?: globalThis.ReadonlyArray<string>;
};

export const GetResourceRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  embed: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type GetResourceResponseContent = {
  readonly id?: string;
  readonly parentId?: string;
  readonly pathPart?: string;
  readonly path?: string;
  readonly resourceMethods?: MapOfMethod;
};

export const GetResourceResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
});

export type GetResourcesRequest = {
  readonly restApiId: string;
  readonly position?: string;
  readonly limit?: number;
  readonly embed?: globalThis.ReadonlyArray<string>;
};

export const GetResourcesRequest = Schema.Struct({
  restApiId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  embed: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type GetResourcesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<Resource>;
  readonly position?: string;
};

export const GetResourcesResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Resource))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRestApiRequest = { readonly restApiId: string };

export const GetRestApiRequest = Schema.Struct({ restApiId: Schema.String });

export type GetRestApiResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const GetRestApiResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRestApisRequest = {
  readonly position?: string;
  readonly limit?: number;
};

export const GetRestApisRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetRestApisResponseContent = {
  readonly item?: globalThis.ReadonlyArray<RestApi>;
  readonly position?: string;
};

export const GetRestApisResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(RestApi))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetSdkRequest = {
  readonly restApiId: string;
  readonly stageName: string;
  readonly sdkType: string;
  readonly parameters?: MapOfStringToString;
};

export const GetSdkRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
  sdkType: Schema.String,
  parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type SdkResponse = {
  readonly contentType?: string;
  readonly contentDisposition?: string;
  readonly body?: globalThis.Uint8Array;
};

export const SdkResponse = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentDisposition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  body: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
});

export type GetSdkTypeRequest = { readonly id: string };

export const GetSdkTypeRequest = Schema.Struct({ id: Schema.String });

export type GetSdkTypeResponseContent = {
  readonly id?: string;
  readonly friendlyName?: string;
  readonly description?: string;
  readonly configurationProperties?: globalThis.ReadonlyArray<SdkConfigurationProperty>;
};

export const GetSdkTypeResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configurationProperties: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SdkConfigurationProperty)),
  ),
});

export type GetSdkTypesRequest = {
  readonly position?: string;
  readonly limit?: number;
};

export const GetSdkTypesRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetSdkTypesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<SdkType>;
};

export const GetSdkTypesResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(SdkType))),
});

export type GetStageRequest = {
  readonly restApiId: string;
  readonly stageName: string;
};

export const GetStageRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
});

export type GetStageResponseContent = {
  readonly deploymentId?: string;
  readonly clientCertificateId?: string;
  readonly stageName?: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly cacheClusterStatus?: CacheClusterStatus;
  readonly methodSettings?: MapOfMethodSettings;
  readonly variables?: MapOfStringToString;
  readonly documentationVersion?: string;
  readonly accessLogSettings?: AccessLogSettings;
  readonly canarySettings?: CanarySettings;
  readonly tracingEnabled?: boolean;
  readonly webAclArn?: string;
  readonly tags?: MapOfStringToString;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
};

export const GetStageResponseContent = Schema.Struct({
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  cacheClusterStatus: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterStatus),
  ),
  methodSettings: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodSettings),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  documentationVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
  tracingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type GetStagesRequest = {
  readonly restApiId: string;
  readonly deploymentId?: string;
};

export const GetStagesRequest = Schema.Struct({
  restApiId: Schema.String,
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetStagesResponseContent = {
  readonly item?: globalThis.ReadonlyArray<Stage>;
};

export const GetStagesResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Stage))),
});

export type GetTagsRequest = {
  readonly resourceArn: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetTagsRequest = Schema.Struct({
  resourceArn: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetTagsResponseContent = { readonly tags?: MapOfStringToString };

export const GetTagsResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetUsageRequest = {
  readonly usagePlanId: string;
  readonly keyId?: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly position?: string;
  readonly limit?: number;
};

export const GetUsageRequest = Schema.Struct({
  usagePlanId: Schema.String,
  keyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  startDate: Schema.String,
  endDate: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetUsageResponseContent = {
  readonly usagePlanId?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly values?: MapOfKeyUsages;
  readonly position?: string;
};

export const GetUsageResponseContent = Schema.Struct({
  usagePlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  startDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  endDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  values: Schema.optionalKey(optionalRestJsonMember(MapOfKeyUsages)),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetUsagePlanRequest = { readonly usagePlanId: string };

export const GetUsagePlanRequest = Schema.Struct({
  usagePlanId: Schema.String,
});

export type GetUsagePlanResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly apiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly throttle?: ThrottleSettings;
  readonly quota?: QuotaSettings;
  readonly productCode?: string;
  readonly tags?: MapOfStringToString;
};

export const GetUsagePlanResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiStages: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiStage))),
  throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
  quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
  productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetUsagePlanKeyRequest = {
  readonly usagePlanId: string;
  readonly keyId: string;
};

export const GetUsagePlanKeyRequest = Schema.Struct({
  usagePlanId: Schema.String,
  keyId: Schema.String,
});

export type GetUsagePlanKeyResponseContent = {
  readonly id?: string;
  readonly type?: string;
  readonly value?: string;
  readonly name?: string;
};

export const GetUsagePlanKeyResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetUsagePlanKeysRequest = {
  readonly usagePlanId: string;
  readonly position?: string;
  readonly limit?: number;
  readonly nameQuery?: string;
};

export const GetUsagePlanKeysRequest = Schema.Struct({
  usagePlanId: Schema.String,
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetUsagePlanKeysResponseContent = {
  readonly item?: globalThis.ReadonlyArray<UsagePlanKey>;
  readonly position?: string;
};

export const GetUsagePlanKeysResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(UsagePlanKey))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetUsagePlansRequest = {
  readonly position?: string;
  readonly keyId?: string;
  readonly limit?: number;
};

export const GetUsagePlansRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  keyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetUsagePlansResponseContent = {
  readonly item?: globalThis.ReadonlyArray<UsagePlan>;
  readonly position?: string;
};

export const GetUsagePlansResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(UsagePlan))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetVpcLinkRequest = { readonly vpcLinkId: string };

export const GetVpcLinkRequest = Schema.Struct({ vpcLinkId: Schema.String });

export type GetVpcLinkResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly targetArns?: globalThis.ReadonlyArray<string>;
  readonly status?: VpcLinkStatus;
  readonly statusMessage?: string;
  readonly tags?: MapOfStringToString;
};

export const GetVpcLinkResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  targetArns: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type GetVpcLinksRequest = {
  readonly position?: string;
  readonly limit?: number;
};

export const GetVpcLinksRequest = Schema.Struct({
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  limit: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetVpcLinksResponseContent = {
  readonly item?: globalThis.ReadonlyArray<VpcLink>;
  readonly position?: string;
};

export const GetVpcLinksResponseContent = Schema.Struct({
  item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(VpcLink))),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ImportApiKeysRequest = {
  readonly body: globalThis.Uint8Array;
  readonly format: ApiKeysFormat;
  readonly failOnWarnings?: boolean;
};

export const ImportApiKeysRequest = Schema.Struct({
  body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  format: ApiKeysFormat,
  failOnWarnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type ImportApiKeysResponseContent = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly warnings?: globalThis.ReadonlyArray<string>;
};

export const ImportApiKeysResponseContent = Schema.Struct({
  ids: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Schema.String))),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type ImportDocumentationPartsRequest = {
  readonly restApiId: string;
  readonly mode?: PutMode;
  readonly failOnWarnings?: boolean;
  readonly body: globalThis.Uint8Array;
};

export const ImportDocumentationPartsRequest = Schema.Struct({
  restApiId: Schema.String,
  mode: Schema.optionalKey(optionalRestJsonMember(PutMode)),
  failOnWarnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
});

export type ImportDocumentationPartsResponseContent = {
  readonly ids?: globalThis.ReadonlyArray<string>;
  readonly warnings?: globalThis.ReadonlyArray<string>;
};

export const ImportDocumentationPartsResponseContent = Schema.Struct({
  ids: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Schema.String))),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type ImportRestApiRequest = {
  readonly failOnWarnings?: boolean;
  readonly parameters?: MapOfStringToString;
  readonly body: globalThis.Uint8Array;
};

export const ImportRestApiRequest = Schema.Struct({
  failOnWarnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
});

export type ImportRestApiResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const ImportRestApiResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutGatewayResponseRequest = {
  readonly restApiId: string;
  readonly responseType: GatewayResponseType;
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
};

export const PutGatewayResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  responseType: GatewayResponseType,
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type PutGatewayResponseResponseContent = {
  readonly responseType?: GatewayResponseType;
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly defaultResponse?: boolean;
};

export const PutGatewayResponseResponseContent = Schema.Struct({
  responseType: Schema.optionalKey(optionalRestJsonMember(GatewayResponseType)),
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  defaultResponse: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type PutIntegrationRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly requestHttpMethod: string;
  readonly type: IntegrationType;
  readonly httpMethod?: string;
  readonly uri?: string;
  readonly connectionType?: ConnectionType;
  readonly connectionId?: string;
  readonly credentials?: string;
  readonly requestParameters?: MapOfStringToString;
  readonly requestTemplates?: MapOfStringToString;
  readonly passthroughBehavior?: string;
  readonly cacheNamespace?: string;
  readonly cacheKeyParameters?: globalThis.ReadonlyArray<string>;
  readonly contentHandling?: ContentHandlingStrategy;
  readonly timeoutInMillis?: number;
  readonly tlsConfig?: TlsConfig;
  readonly responseTransferMode?: ResponseTransferMode;
  readonly integrationTarget?: string;
};

export const PutIntegrationRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  requestHttpMethod: Schema.String,
  type: IntegrationType,
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheKeyParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  timeoutInMillis: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  responseTransferMode: Schema.optionalKey(
    optionalRestJsonMember(ResponseTransferMode),
  ),
  integrationTarget: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutIntegrationResponseContent = {
  readonly type?: IntegrationType;
  readonly httpMethod?: string;
  readonly uri?: string;
  readonly connectionType?: ConnectionType;
  readonly connectionId?: string;
  readonly credentials?: string;
  readonly requestParameters?: MapOfStringToString;
  readonly requestTemplates?: MapOfStringToString;
  readonly passthroughBehavior?: string;
  readonly contentHandling?: ContentHandlingStrategy;
  readonly timeoutInMillis?: number;
  readonly cacheNamespace?: string;
  readonly cacheKeyParameters?: globalThis.ReadonlyArray<string>;
  readonly integrationResponses?: MapOfIntegrationResponse;
  readonly tlsConfig?: TlsConfig;
  readonly responseTransferMode?: ResponseTransferMode;
  readonly integrationTarget?: string;
};

export const PutIntegrationResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheKeyParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  integrationResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfIntegrationResponse),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  responseTransferMode: Schema.optionalKey(
    optionalRestJsonMember(ResponseTransferMode),
  ),
  integrationTarget: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutIntegrationResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
  readonly selectionPattern?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly contentHandling?: ContentHandlingStrategy;
};

export const PutIntegrationResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
  selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
});

export type PutIntegrationResponseResponseContent = {
  readonly statusCode?: string;
  readonly selectionPattern?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly contentHandling?: ContentHandlingStrategy;
};

export const PutIntegrationResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
});

export type PutMethodRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly authorizationType: string;
  readonly authorizerId?: string;
  readonly apiKeyRequired?: boolean;
  readonly operationName?: string;
  readonly requestParameters?: MapOfStringToBoolean;
  readonly requestModels?: MapOfStringToString;
  readonly requestValidatorId?: string;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
};

export const PutMethodRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  authorizationType: Schema.String,
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  requestModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestValidatorId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type PutMethodResponseContent = {
  readonly httpMethod?: string;
  readonly authorizationType?: string;
  readonly authorizerId?: string;
  readonly apiKeyRequired?: boolean;
  readonly requestValidatorId?: string;
  readonly operationName?: string;
  readonly requestParameters?: MapOfStringToBoolean;
  readonly requestModels?: MapOfStringToString;
  readonly methodResponses?: MapOfMethodResponse;
  readonly methodIntegration?: Integration;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
};

export const PutMethodResponseContent = Schema.Struct({
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  requestValidatorId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  requestModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  methodResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodResponse),
  ),
  methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type PutMethodResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
  readonly responseParameters?: MapOfStringToBoolean;
  readonly responseModels?: MapOfStringToString;
};

export const PutMethodResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  responseModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type PutMethodResponseResponseContent = {
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToBoolean;
  readonly responseModels?: MapOfStringToString;
};

export const PutMethodResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  responseModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type PutRestApiRequest = {
  readonly restApiId: string;
  readonly mode?: PutMode;
  readonly failOnWarnings?: boolean;
  readonly parameters?: MapOfStringToString;
  readonly body: globalThis.Uint8Array;
};

export const PutRestApiRequest = Schema.Struct({
  restApiId: Schema.String,
  mode: Schema.optionalKey(optionalRestJsonMember(PutMode)),
  failOnWarnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
});

export type PutRestApiResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const PutRestApiResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type RejectDomainNameAccessAssociationRequest = {
  readonly domainNameAccessAssociationArn: string;
  readonly domainNameArn: string;
};

export const RejectDomainNameAccessAssociationRequest = Schema.Struct({
  domainNameAccessAssociationArn: Schema.String,
  domainNameArn: Schema.String,
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: MapOfStringToString;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tags: MapOfStringToString,
});

export type TestInvokeAuthorizerRequest = {
  readonly restApiId: string;
  readonly authorizerId: string;
  readonly headers?: MapOfStringToString;
  readonly multiValueHeaders?: MapOfStringToList;
  readonly pathWithQueryString?: string;
  readonly body?: string;
  readonly stageVariables?: MapOfStringToString;
  readonly additionalContext?: MapOfStringToString;
};

export const TestInvokeAuthorizerRequest = Schema.Struct({
  restApiId: Schema.String,
  authorizerId: Schema.String,
  headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  multiValueHeaders: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToList),
  ),
  pathWithQueryString: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageVariables: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  additionalContext: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type TestInvokeAuthorizerResponseContent = {
  readonly clientStatus?: number;
  readonly log?: string;
  readonly latency?: number;
  readonly principalId?: string;
  readonly policy?: string;
  readonly authorization?: MapOfStringToList;
  readonly claims?: MapOfStringToString;
};

export const TestInvokeAuthorizerResponseContent = Schema.Struct({
  clientStatus: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  log: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  latency: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  principalId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorization: Schema.optionalKey(optionalRestJsonMember(MapOfStringToList)),
  claims: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type TestInvokeMethodRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly pathWithQueryString?: string;
  readonly body?: string;
  readonly headers?: MapOfStringToString;
  readonly multiValueHeaders?: MapOfStringToList;
  readonly clientCertificateId?: string;
  readonly stageVariables?: MapOfStringToString;
};

export const TestInvokeMethodRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  pathWithQueryString: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  multiValueHeaders: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToList),
  ),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  stageVariables: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type TestInvokeMethodResponseContent = {
  readonly status?: number;
  readonly body?: string;
  readonly headers?: MapOfStringToString;
  readonly multiValueHeaders?: MapOfStringToList;
  readonly log?: string;
  readonly latency?: number;
};

export const TestInvokeMethodResponseContent = Schema.Struct({
  status: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  multiValueHeaders: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToList),
  ),
  log: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  latency: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tagKeys: Schema.Array(Schema.String),
});

export type UpdateAccountRequest = {
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateAccountRequest = Schema.Struct({
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateAccountResponseContent = {
  readonly cloudwatchRoleArn?: string;
  readonly throttleSettings?: ThrottleSettings;
  readonly features?: globalThis.ReadonlyArray<string>;
  readonly apiKeyVersion?: string;
};

export const UpdateAccountResponseContent = Schema.Struct({
  cloudwatchRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  throttleSettings: Schema.optionalKey(
    optionalRestJsonMember(ThrottleSettings),
  ),
  features: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  apiKeyVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateApiKeyRequest = {
  readonly apiKey: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateApiKeyRequest = Schema.Struct({
  apiKey: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateApiKeyResponseContent = {
  readonly id?: string;
  readonly value?: string;
  readonly name?: string;
  readonly customerId?: string;
  readonly description?: string;
  readonly enabled?: boolean;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
  readonly stageKeys?: globalThis.ReadonlyArray<string>;
  readonly tags?: MapOfStringToString;
};

export const UpdateApiKeyResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  stageKeys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type UpdateAuthorizerRequest = {
  readonly restApiId: string;
  readonly authorizerId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateAuthorizerRequest = Schema.Struct({
  restApiId: Schema.String,
  authorizerId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateAuthorizerResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly type?: AuthorizerType;
  readonly providerARNs?: globalThis.ReadonlyArray<string>;
  readonly authType?: string;
  readonly authorizerUri?: string;
  readonly authorizerCredentials?: string;
  readonly identitySource?: string;
  readonly identityValidationExpression?: string;
  readonly authorizerResultTtlInSeconds?: number;
};

export const UpdateAuthorizerResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  providerARNs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
});

export type UpdateBasePathMappingRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly basePath: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateBasePathMappingRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  basePath: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateBasePathMappingResponseContent = {
  readonly basePath?: string;
  readonly restApiId?: string;
  readonly stage?: string;
};

export const UpdateBasePathMappingResponseContent = Schema.Struct({
  basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateClientCertificateRequest = {
  readonly clientCertificateId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateClientCertificateRequest = Schema.Struct({
  clientCertificateId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateClientCertificateResponseContent = {
  readonly clientCertificateId?: string;
  readonly description?: string;
  readonly pemEncodedCertificate?: string;
  readonly createdDate?: number;
  readonly expirationDate?: number;
  readonly tags?: MapOfStringToString;
};

export const UpdateClientCertificateResponseContent = Schema.Struct({
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pemEncodedCertificate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  expirationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type UpdateDeploymentRequest = {
  readonly restApiId: string;
  readonly deploymentId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateDeploymentRequest = Schema.Struct({
  restApiId: Schema.String,
  deploymentId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateDeploymentResponseContent = {
  readonly id?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly apiSummary?: PathToMapOfMethodSnapshot;
};

export const UpdateDeploymentResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  apiSummary: Schema.optionalKey(
    optionalRestJsonMember(PathToMapOfMethodSnapshot),
  ),
});

export type UpdateDocumentationPartRequest = {
  readonly restApiId: string;
  readonly documentationPartId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateDocumentationPartRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationPartId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateDocumentationPartResponseContent = {
  readonly id?: string;
  readonly location?: DocumentationPartLocation;
  readonly properties?: string;
};

export const UpdateDocumentationPartResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  location: Schema.optionalKey(
    optionalRestJsonMember(DocumentationPartLocation),
  ),
  properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateDocumentationVersionRequest = {
  readonly restApiId: string;
  readonly documentationVersion: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateDocumentationVersionRequest = Schema.Struct({
  restApiId: Schema.String,
  documentationVersion: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateDocumentationVersionResponseContent = {
  readonly version?: string;
  readonly createdDate?: number;
  readonly description?: string;
};

export const UpdateDocumentationVersionResponseContent = Schema.Struct({
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateDomainNameRequest = {
  readonly domainName: string;
  readonly domainNameId?: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateDomainNameRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateDomainNameResponseContent = {
  readonly domainName?: string;
  readonly domainNameId?: string;
  readonly domainNameArn?: string;
  readonly certificateName?: string;
  readonly certificateArn?: string;
  readonly certificateUploadDate?: number;
  readonly regionalDomainName?: string;
  readonly regionalHostedZoneId?: string;
  readonly regionalCertificateName?: string;
  readonly regionalCertificateArn?: string;
  readonly distributionDomainName?: string;
  readonly distributionHostedZoneId?: string;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly domainNameStatus?: DomainNameStatus;
  readonly domainNameStatusMessage?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly tags?: MapOfStringToString;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly ownershipVerificationCertificateArn?: string;
  readonly managementPolicy?: string;
  readonly policy?: string;
  readonly routingMode?: RoutingMode;
};

export const UpdateDomainNameResponseContent = Schema.Struct({
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateUploadDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  regionalDomainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  regionalHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  regionalCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionDomainName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  distributionHostedZoneId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  domainNameStatus: Schema.optionalKey(
    optionalRestJsonMember(DomainNameStatus),
  ),
  domainNameStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  managementPolicy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
});

export type UpdateGatewayResponseRequest = {
  readonly restApiId: string;
  readonly responseType: GatewayResponseType;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateGatewayResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  responseType: GatewayResponseType,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateGatewayResponseResponseContent = {
  readonly responseType?: GatewayResponseType;
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly defaultResponse?: boolean;
};

export const UpdateGatewayResponseResponseContent = Schema.Struct({
  responseType: Schema.optionalKey(optionalRestJsonMember(GatewayResponseType)),
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  defaultResponse: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type UpdateIntegrationRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateIntegrationRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateIntegrationResponseContent = {
  readonly type?: IntegrationType;
  readonly httpMethod?: string;
  readonly uri?: string;
  readonly connectionType?: ConnectionType;
  readonly connectionId?: string;
  readonly credentials?: string;
  readonly requestParameters?: MapOfStringToString;
  readonly requestTemplates?: MapOfStringToString;
  readonly passthroughBehavior?: string;
  readonly contentHandling?: ContentHandlingStrategy;
  readonly timeoutInMillis?: number;
  readonly cacheNamespace?: string;
  readonly cacheKeyParameters?: globalThis.ReadonlyArray<string>;
  readonly integrationResponses?: MapOfIntegrationResponse;
  readonly tlsConfig?: TlsConfig;
  readonly responseTransferMode?: ResponseTransferMode;
  readonly integrationTarget?: string;
};

export const UpdateIntegrationResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
  connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  requestTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  passthroughBehavior: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  timeoutInMillis: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheKeyParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  integrationResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfIntegrationResponse),
  ),
  tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  responseTransferMode: Schema.optionalKey(
    optionalRestJsonMember(ResponseTransferMode),
  ),
  integrationTarget: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateIntegrationResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateIntegrationResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateIntegrationResponseResponseContent = {
  readonly statusCode?: string;
  readonly selectionPattern?: string;
  readonly responseParameters?: MapOfStringToString;
  readonly responseTemplates?: MapOfStringToString;
  readonly contentHandling?: ContentHandlingStrategy;
};

export const UpdateIntegrationResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  responseTemplates: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  contentHandling: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
});

export type UpdateMethodRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateMethodRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateMethodResponseContent = {
  readonly httpMethod?: string;
  readonly authorizationType?: string;
  readonly authorizerId?: string;
  readonly apiKeyRequired?: boolean;
  readonly requestValidatorId?: string;
  readonly operationName?: string;
  readonly requestParameters?: MapOfStringToBoolean;
  readonly requestModels?: MapOfStringToString;
  readonly methodResponses?: MapOfMethodResponse;
  readonly methodIntegration?: Integration;
  readonly authorizationScopes?: globalThis.ReadonlyArray<string>;
};

export const UpdateMethodResponseContent = Schema.Struct({
  httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  requestValidatorId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  requestModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
  methodResponses: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodResponse),
  ),
  methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
  authorizationScopes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type UpdateMethodResponseRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly httpMethod: string;
  readonly statusCode: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateMethodResponseRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  httpMethod: Schema.String,
  statusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^[1-5]\\d\\d$",
    }),
  ),
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateMethodResponseResponseContent = {
  readonly statusCode?: string;
  readonly responseParameters?: MapOfStringToBoolean;
  readonly responseModels?: MapOfStringToString;
};

export const UpdateMethodResponseResponseContent = Schema.Struct({
  statusCode: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")).annotate({
          expected: "a string matching the RegExp ^[1-5]\\d\\d$",
        }),
      ),
    ),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToBoolean),
  ),
  responseModels: Schema.optionalKey(
    optionalRestJsonMember(MapOfStringToString),
  ),
});

export type UpdateModelRequest = {
  readonly restApiId: string;
  readonly modelName: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateModelRequest = Schema.Struct({
  restApiId: Schema.String,
  modelName: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateModelResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly schema?: string;
  readonly contentType?: string;
};

export const UpdateModelResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateRequestValidatorRequest = {
  readonly restApiId: string;
  readonly requestValidatorId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateRequestValidatorRequest = Schema.Struct({
  restApiId: Schema.String,
  requestValidatorId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateRequestValidatorResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly validateRequestBody?: boolean;
  readonly validateRequestParameters?: boolean;
};

export const UpdateRequestValidatorResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validateRequestBody: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  validateRequestParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type UpdateResourceRequest = {
  readonly restApiId: string;
  readonly resourceId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateResourceRequest = Schema.Struct({
  restApiId: Schema.String,
  resourceId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateResourceResponseContent = {
  readonly id?: string;
  readonly parentId?: string;
  readonly pathPart?: string;
  readonly path?: string;
  readonly resourceMethods?: MapOfMethod;
};

export const UpdateResourceResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
});

export type UpdateRestApiRequest = {
  readonly restApiId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateRestApiRequest = Schema.Struct({
  restApiId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateRestApiResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly createdDate?: number;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
  readonly binaryMediaTypes?: globalThis.ReadonlyArray<string>;
  readonly minimumCompressionSize?: number;
  readonly apiKeySource?: ApiKeySourceType;
  readonly endpointConfiguration?: EndpointConfiguration;
  readonly policy?: string;
  readonly tags?: MapOfStringToString;
  readonly disableExecuteApiEndpoint?: boolean;
  readonly rootResourceId?: string;
  readonly securityPolicy?: SecurityPolicy;
  readonly endpointAccessMode?: EndpointAccessMode;
  readonly apiStatus?: ApiStatus;
  readonly apiStatusMessage?: string;
};

export const UpdateRestApiResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  binaryMediaTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  minimumCompressionSize: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfiguration),
  ),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  disableExecuteApiEndpoint: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  endpointAccessMode: Schema.optionalKey(
    optionalRestJsonMember(EndpointAccessMode),
  ),
  apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
  apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateStageRequest = {
  readonly restApiId: string;
  readonly stageName: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateStageRequest = Schema.Struct({
  restApiId: Schema.String,
  stageName: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateStageResponseContent = {
  readonly deploymentId?: string;
  readonly clientCertificateId?: string;
  readonly stageName?: string;
  readonly description?: string;
  readonly cacheClusterEnabled?: boolean;
  readonly cacheClusterSize?: CacheClusterSize;
  readonly cacheClusterStatus?: CacheClusterStatus;
  readonly methodSettings?: MapOfMethodSettings;
  readonly variables?: MapOfStringToString;
  readonly documentationVersion?: string;
  readonly accessLogSettings?: AccessLogSettings;
  readonly canarySettings?: CanarySettings;
  readonly tracingEnabled?: boolean;
  readonly webAclArn?: string;
  readonly tags?: MapOfStringToString;
  readonly createdDate?: number;
  readonly lastUpdatedDate?: number;
};

export const UpdateStageResponseContent = Schema.Struct({
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientCertificateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  cacheClusterEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  cacheClusterSize: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterSize),
  ),
  cacheClusterStatus: Schema.optionalKey(
    optionalRestJsonMember(CacheClusterStatus),
  ),
  methodSettings: Schema.optionalKey(
    optionalRestJsonMember(MapOfMethodSettings),
  ),
  variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  documentationVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  accessLogSettings: Schema.optionalKey(
    optionalRestJsonMember(AccessLogSettings),
  ),
  canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
  tracingEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastUpdatedDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type UpdateUsageRequest = {
  readonly usagePlanId: string;
  readonly keyId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateUsageRequest = Schema.Struct({
  usagePlanId: Schema.String,
  keyId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateUsageResponseContent = {
  readonly usagePlanId?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly values?: MapOfKeyUsages;
  readonly position?: string;
};

export const UpdateUsageResponseContent = Schema.Struct({
  usagePlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  startDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  endDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  values: Schema.optionalKey(optionalRestJsonMember(MapOfKeyUsages)),
  position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateUsagePlanRequest = {
  readonly usagePlanId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateUsagePlanRequest = Schema.Struct({
  usagePlanId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateUsagePlanResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly apiStages?: globalThis.ReadonlyArray<ApiStage>;
  readonly throttle?: ThrottleSettings;
  readonly quota?: QuotaSettings;
  readonly productCode?: string;
  readonly tags?: MapOfStringToString;
};

export const UpdateUsagePlanResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiStages: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiStage))),
  throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
  quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
  productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type UpdateVpcLinkRequest = {
  readonly vpcLinkId: string;
  readonly patchOperations?: globalThis.ReadonlyArray<PatchOperation>;
};

export const UpdateVpcLinkRequest = Schema.Struct({
  vpcLinkId: Schema.String,
  patchOperations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PatchOperation)),
  ),
});

export type UpdateVpcLinkResponseContent = {
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly targetArns?: globalThis.ReadonlyArray<string>;
  readonly status?: VpcLinkStatus;
  readonly statusMessage?: string;
  readonly tags?: MapOfStringToString;
};

export const UpdateVpcLinkResponseContent = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  targetArns: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});
