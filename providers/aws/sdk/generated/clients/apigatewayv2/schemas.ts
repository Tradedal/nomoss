// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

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

export type IpAddressType = string;

export const IpAddressType = Schema.String.annotate({
  identifier: "IpAddressType",
});

export type ProtocolType = string;

export const ProtocolType = Schema.String.annotate({
  identifier: "ProtocolType",
});

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type AuthorizerType = string;

export const AuthorizerType = Schema.String.annotate({
  identifier: "AuthorizerType",
});

export type JWTConfiguration = {
  readonly audience?: globalThis.ReadonlyArray<string>;
  readonly issuer?: string;
};

export const JWTConfiguration = Schema.Struct({
  audience: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  issuer: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "JWTConfiguration" });

export type DeploymentStatus = string;

export const DeploymentStatus = Schema.String.annotate({
  identifier: "DeploymentStatus",
});

export type DomainNameStatus = string;

export const DomainNameStatus = Schema.String.annotate({
  identifier: "DomainNameStatus",
});

export type EndpointType = string;

export const EndpointType = Schema.String.annotate({
  identifier: "EndpointType",
});

export type SecurityPolicy = string;

export const SecurityPolicy = Schema.String.annotate({
  identifier: "SecurityPolicy",
});

export type DomainNameConfiguration = {
  readonly apiGatewayDomainName?: string;
  readonly certificateArn?: string;
  readonly certificateName?: string;
  readonly certificateUploadDate?: string;
  readonly domainNameStatus?: DomainNameStatus;
  readonly domainNameStatusMessage?: string;
  readonly endpointType?: EndpointType;
  readonly hostedZoneId?: string;
  readonly ipAddressType?: IpAddressType;
  readonly securityPolicy?: SecurityPolicy;
  readonly ownershipVerificationCertificateArn?: string;
};

export const DomainNameConfiguration = Schema.Struct({
  apiGatewayDomainName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  certificateUploadDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  domainNameStatus: Schema.optionalKey(
    optionalRestJsonMember(DomainNameStatus),
  ),
  domainNameStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  endpointType: Schema.optionalKey(optionalRestJsonMember(EndpointType)),
  hostedZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
  securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
  ownershipVerificationCertificateArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "DomainNameConfiguration" });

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

export type ConnectionType = string;

export const ConnectionType = Schema.String.annotate({
  identifier: "ConnectionType",
});

export type ContentHandlingStrategy = string;

export const ContentHandlingStrategy = Schema.String.annotate({
  identifier: "ContentHandlingStrategy",
});

export type IntegrationType = string;

export const IntegrationType = Schema.String.annotate({
  identifier: "IntegrationType",
});

export type PassthroughBehavior = string;

export const PassthroughBehavior = Schema.String.annotate({
  identifier: "PassthroughBehavior",
});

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

export type CognitoConfig = {
  readonly appClientId: string;
  readonly userPoolArn: string;
  readonly userPoolDomain: string;
};

export const CognitoConfig = Schema.Struct({
  appClientId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  userPoolArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  userPoolDomain: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
}).annotate({ identifier: "CognitoConfig" });

export type None = { readonly [x: string]: Schema.Json };

export const None = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "None" });

export type Authorization = {
  readonly cognitoConfig?: CognitoConfig;
  readonly none?: None;
};

export const Authorization = Schema.Struct({
  cognitoConfig: Schema.optionalKey(optionalRestJsonMember(CognitoConfig)),
  none: Schema.optionalKey(optionalRestJsonMember(None)),
}).annotate({ identifier: "Authorization" });

export type ACMManaged = {
  readonly certificateArn: string;
  readonly domainName: string;
};

export const ACMManaged = Schema.Struct({
  certificateArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  domainName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "ACMManaged" });

export type EndpointConfigurationRequest = {
  readonly acmManaged?: ACMManaged;
  readonly none?: None;
};

export const EndpointConfigurationRequest = Schema.Struct({
  acmManaged: Schema.optionalKey(optionalRestJsonMember(ACMManaged)),
  none: Schema.optionalKey(optionalRestJsonMember(None)),
}).annotate({ identifier: "EndpointConfigurationRequest" });

export type CustomColors = {
  readonly accentColor: string;
  readonly backgroundColor: string;
  readonly errorValidationColor: string;
  readonly headerColor: string;
  readonly navigationColor: string;
  readonly textColor: string;
};

export const CustomColors = Schema.Struct({
  accentColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  backgroundColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  errorValidationColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  headerColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  navigationColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
  textColor: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  ),
}).annotate({ identifier: "CustomColors" });

export type PortalTheme = {
  readonly customColors: CustomColors;
  readonly logoLastUploaded?: string;
};

export const PortalTheme = Schema.Struct({
  customColors: CustomColors,
  logoLastUploaded: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
}).annotate({ identifier: "PortalTheme" });

export type PortalContent = {
  readonly description?: string;
  readonly displayName: string;
  readonly theme: PortalTheme;
};

export const PortalContent = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  theme: PortalTheme,
}).annotate({ identifier: "PortalContent" });

export type EndpointConfigurationResponse = {
  readonly certificateArn?: string;
  readonly domainName?: string;
  readonly portalDefaultDomainName: string;
  readonly portalDomainHostedZoneId: string;
};

export const EndpointConfigurationResponse = Schema.Struct({
  certificateArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  domainName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  portalDefaultDomainName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  portalDomainHostedZoneId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
}).annotate({ identifier: "EndpointConfigurationResponse" });

export type PublishStatus = string;

export const PublishStatus = Schema.String.annotate({
  identifier: "PublishStatus",
});

export type StatusException = {
  readonly exception?: string;
  readonly message?: string;
};

export const StatusException = Schema.Struct({
  exception: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  message: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "StatusException" });

export type Section = {
  readonly productRestEndpointPageArns: globalThis.ReadonlyArray<string>;
  readonly sectionName: string;
};

export const Section = Schema.Struct({
  productRestEndpointPageArns: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  sectionName: Schema.String,
}).annotate({ identifier: "Section" });

export type DisplayOrder = {
  readonly contents?: globalThis.ReadonlyArray<Section>;
  readonly overviewPageArn?: string;
  readonly productPageArns?: globalThis.ReadonlyArray<string>;
};

export const DisplayOrder = Schema.Struct({
  contents: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Section))),
  overviewPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productPageArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
}).annotate({ identifier: "DisplayOrder" });

export type DisplayContent = { readonly body: string; readonly title: string };

export const DisplayContent = Schema.Struct({
  body: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(32768).annotate({
      expected: "a string with at most 32768 code points",
    }),
  ),
  title: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "DisplayContent" });

export type DisplayContentOverrides = {
  readonly body?: string;
  readonly endpoint?: string;
  readonly operationName?: string;
};

export const DisplayContentOverrides = Schema.Struct({
  body: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
    ),
  ),
  endpoint: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  operationName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "DisplayContentOverrides" });

export type EndpointDisplayContent = {
  readonly none?: None;
  readonly overrides?: DisplayContentOverrides;
};

export const EndpointDisplayContent = Schema.Struct({
  none: Schema.optionalKey(optionalRestJsonMember(None)),
  overrides: Schema.optionalKey(
    optionalRestJsonMember(DisplayContentOverrides),
  ),
}).annotate({ identifier: "EndpointDisplayContent" });

export type IdentifierParts = {
  readonly method: string;
  readonly path: string;
  readonly restApiId: string;
  readonly stage: string;
};

export const IdentifierParts = Schema.Struct({
  method: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
  ),
  path: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
  restApiId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  stage: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "IdentifierParts" });

export type RestEndpointIdentifier = {
  readonly identifierParts?: IdentifierParts;
};

export const RestEndpointIdentifier = Schema.Struct({
  identifierParts: Schema.optionalKey(optionalRestJsonMember(IdentifierParts)),
}).annotate({ identifier: "RestEndpointIdentifier" });

export type TryItState = string;

export const TryItState = Schema.String.annotate({ identifier: "TryItState" });

export type EndpointDisplayContentResponse = {
  readonly body?: string;
  readonly endpoint: string;
  readonly operationName?: string;
};

export const EndpointDisplayContentResponse = Schema.Struct({
  body: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
        }),
      ),
    ),
  ),
  endpoint: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  operationName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "EndpointDisplayContentResponse" });

export type Status = string;

export const Status = Schema.String.annotate({ identifier: "Status" });

export type AuthorizationType = string;

export const AuthorizationType = Schema.String.annotate({
  identifier: "AuthorizationType",
});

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

export type RoutingRuleActionInvokeApi = {
  readonly apiId: string;
  readonly stage: string;
  readonly stripBasePath?: boolean;
};

export const RoutingRuleActionInvokeApi = Schema.Struct({
  apiId: Schema.String,
  stage: Schema.String,
  stripBasePath: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "RoutingRuleActionInvokeApi" });

export type RoutingRuleAction = {
  readonly invokeApi: RoutingRuleActionInvokeApi;
};

export const RoutingRuleAction = Schema.Struct({
  invokeApi: RoutingRuleActionInvokeApi,
}).annotate({ identifier: "RoutingRuleAction" });

export type RoutingRuleMatchBasePaths = {
  readonly anyOf: globalThis.ReadonlyArray<string>;
};

export const RoutingRuleMatchBasePaths = Schema.Struct({
  anyOf: Schema.Array(Schema.String),
}).annotate({ identifier: "RoutingRuleMatchBasePaths" });

export type RoutingRuleMatchHeaderValue = {
  readonly header: string;
  readonly valueGlob: string;
};

export const RoutingRuleMatchHeaderValue = Schema.Struct({
  header: Schema.String,
  valueGlob: Schema.String,
}).annotate({ identifier: "RoutingRuleMatchHeaderValue" });

export type RoutingRuleMatchHeaders = {
  readonly anyOf: globalThis.ReadonlyArray<RoutingRuleMatchHeaderValue>;
};

export const RoutingRuleMatchHeaders = Schema.Struct({
  anyOf: Schema.Array(RoutingRuleMatchHeaderValue),
}).annotate({ identifier: "RoutingRuleMatchHeaders" });

export type RoutingRuleCondition = {
  readonly matchBasePaths?: RoutingRuleMatchBasePaths;
  readonly matchHeaders?: RoutingRuleMatchHeaders;
};

export const RoutingRuleCondition = Schema.Struct({
  matchBasePaths: Schema.optionalKey(
    optionalRestJsonMember(RoutingRuleMatchBasePaths),
  ),
  matchHeaders: Schema.optionalKey(
    optionalRestJsonMember(RoutingRuleMatchHeaders),
  ),
}).annotate({ identifier: "RoutingRuleCondition" });

export type AccessLogSettings = {
  readonly destinationArn?: string;
  readonly format?: string;
};

export const AccessLogSettings = Schema.Struct({
  destinationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  format: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AccessLogSettings" });

export type LoggingLevel = string;

export const LoggingLevel = Schema.String.annotate({
  identifier: "LoggingLevel",
});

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

export type VpcLinkStatus = string;

export const VpcLinkStatus = Schema.String.annotate({
  identifier: "VpcLinkStatus",
});

export type VpcLinkVersion = string;

export const VpcLinkVersion = Schema.String.annotate({
  identifier: "VpcLinkVersion",
});

export type ApiMapping = {
  readonly apiId: string;
  readonly apiMappingId?: string;
  readonly apiMappingKey?: string;
  readonly stage: string;
};

export const ApiMapping = Schema.Struct({
  apiId: Schema.String,
  apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.String,
}).annotate({ identifier: "ApiMapping" });

export type Api = {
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
  readonly name: string;
  readonly protocolType: ProtocolType;
  readonly routeSelectionExpression: string;
  readonly tags?: Tags;
  readonly version?: string;
  readonly warnings?: globalThis.ReadonlyArray<string>;
};

export const Api = Schema.Struct({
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
  name: Schema.String,
  protocolType: ProtocolType,
  routeSelectionExpression: Schema.String,
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warnings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "Api" });

export type Authorizer = {
  readonly authorizerCredentialsArn?: string;
  readonly authorizerId?: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType?: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource?: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name: string;
};

export const Authorizer = Schema.Struct({
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.String,
}).annotate({ identifier: "Authorizer" });

export type Deployment = {
  readonly autoDeployed?: boolean;
  readonly createdDate?: string;
  readonly deploymentId?: string;
  readonly deploymentStatus?: DeploymentStatus;
  readonly deploymentStatusMessage?: string;
  readonly description?: string;
};

export const Deployment = Schema.Struct({
  autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deploymentStatus: Schema.optionalKey(
    optionalRestJsonMember(DeploymentStatus),
  ),
  deploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Deployment" });

export type DomainName = {
  readonly apiMappingSelectionExpression?: string;
  readonly domainName: string;
  readonly domainNameArn?: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly routingMode?: RoutingMode;
  readonly tags?: Tags;
};

export const DomainName = Schema.Struct({
  apiMappingSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainName: Schema.String,
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "DomainName" });

export type IntegrationResponse = {
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly integrationResponseId?: string;
  readonly integrationResponseKey: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const IntegrationResponse = Schema.Struct({
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  integrationResponseId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationResponseKey: Schema.String,
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "IntegrationResponse" });

export type Integration = {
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

export const Integration = Schema.Struct({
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
}).annotate({ identifier: "Integration" });

export type Model = {
  readonly contentType?: string;
  readonly description?: string;
  readonly modelId?: string;
  readonly name: string;
  readonly schema?: string;
};

export const Model = Schema.Struct({
  contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.String,
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Model" });

export type PreviewStatus = string;

export const PreviewStatus = Schema.String.annotate({
  identifier: "PreviewStatus",
});

export type Preview = {
  readonly previewStatus: PreviewStatus;
  readonly previewUrl?: string;
  readonly statusException?: StatusException;
};

export const Preview = Schema.Struct({
  previewStatus: PreviewStatus,
  previewUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
}).annotate({ identifier: "Preview" });

export type RouteResponse = {
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly routeResponseId?: string;
  readonly routeResponseKey: string;
};

export const RouteResponse = Schema.Struct({
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeResponseId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseKey: Schema.String,
}).annotate({ identifier: "RouteResponse" });

export type Route = {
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
  readonly routeKey: string;
  readonly routeResponseSelectionExpression?: string;
  readonly target?: string;
};

export const Route = Schema.Struct({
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
  routeKey: Schema.String,
  routeResponseSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Route" });

export type Stage = {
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
  readonly stageName: string;
  readonly stageVariables?: StageVariablesMap;
  readonly tags?: Tags;
};

export const Stage = Schema.Struct({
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
  stageName: Schema.String,
  stageVariables: Schema.optionalKey(optionalRestJsonMember(StageVariablesMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "Stage" });

export type VpcLink = {
  readonly createdDate?: string;
  readonly name: string;
  readonly securityGroupIds: globalThis.ReadonlyArray<string>;
  readonly subnetIds: globalThis.ReadonlyArray<string>;
  readonly tags?: Tags;
  readonly vpcLinkId: string;
  readonly vpcLinkStatus?: VpcLinkStatus;
  readonly vpcLinkStatusMessage?: string;
  readonly vpcLinkVersion?: VpcLinkVersion;
};

export const VpcLink = Schema.Struct({
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  name: Schema.String,
  securityGroupIds: Schema.Array(Schema.String),
  subnetIds: Schema.Array(Schema.String),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  vpcLinkId: Schema.String,
  vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  vpcLinkStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  vpcLinkVersion: Schema.optionalKey(optionalRestJsonMember(VpcLinkVersion)),
}).annotate({ identifier: "VpcLink" });

export type PortalProductSummary = {
  readonly description: string;
  readonly displayName: string;
  readonly lastModified: string;
  readonly portalProductArn: string;
  readonly portalProductId: string;
  readonly tags?: Tags;
};

export const PortalProductSummary = Schema.Struct({
  description: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  displayName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  lastModified: Schema.String.annotate({ format: "date-time" }),
  portalProductArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  portalProductId: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9]+$",
      }),
    ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "PortalProductSummary" });

export type PortalSummary = {
  readonly authorization: Authorization;
  readonly endpointConfiguration: EndpointConfigurationResponse;
  readonly includedPortalProductArns: globalThis.ReadonlyArray<string>;
  readonly lastModified: string;
  readonly lastPublished?: string;
  readonly lastPublishedDescription?: string;
  readonly portalArn: string;
  readonly portalContent: PortalContent;
  readonly portalId: string;
  readonly preview?: Preview;
  readonly publishStatus?: PublishStatus;
  readonly rumAppMonitorName?: string;
  readonly statusException?: StatusException;
  readonly tags?: Tags;
};

export const PortalSummary = Schema.Struct({
  authorization: Authorization,
  endpointConfiguration: EndpointConfigurationResponse,
  includedPortalProductArns: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  lastModified: Schema.String.annotate({ format: "date-time" }),
  lastPublished: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublishedDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  portalArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  portalContent: PortalContent,
  portalId: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9]+$",
      }),
    ),
  preview: Schema.optionalKey(optionalRestJsonMember(Preview)),
  publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
}).annotate({ identifier: "PortalSummary" });

export type ProductPageSummaryNoBody = {
  readonly lastModified: string;
  readonly pageTitle: string;
  readonly productPageArn: string;
  readonly productPageId: string;
};

export const ProductPageSummaryNoBody = Schema.Struct({
  lastModified: Schema.String.annotate({ format: "date-time" }),
  pageTitle: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  productPageArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  productPageId: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9]+$",
      }),
    ),
}).annotate({ identifier: "ProductPageSummaryNoBody" });

export type ProductRestEndpointPageSummaryNoBody = {
  readonly endpoint: string;
  readonly lastModified: string;
  readonly operationName?: string;
  readonly productRestEndpointPageArn: string;
  readonly productRestEndpointPageId: string;
  readonly restEndpointIdentifier: RestEndpointIdentifier;
  readonly status: Status;
  readonly statusException?: StatusException;
  readonly tryItState: TryItState;
};

export const ProductRestEndpointPageSummaryNoBody = Schema.Struct({
  endpoint: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  lastModified: Schema.String.annotate({ format: "date-time" }),
  operationName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  productRestEndpointPageArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  productRestEndpointPageId: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9]+$",
      }),
    ),
  restEndpointIdentifier: RestEndpointIdentifier,
  status: Status,
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tryItState: TryItState,
}).annotate({ identifier: "ProductRestEndpointPageSummaryNoBody" });

export type RoutingRule = {
  readonly actions?: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions?: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly priority?: number;
  readonly routingRuleArn?: string;
  readonly routingRuleId?: string;
};

export const RoutingRule = Schema.Struct({
  actions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
  ),
  conditions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
  ),
  priority: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
  routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "RoutingRule" });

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

export type CreateApiMappingRequest = {
  readonly apiId: string;
  readonly apiMappingKey?: string;
  readonly DomainName: string;
  readonly stage: string;
};

export const CreateApiMappingRequest = Schema.Struct({
  apiId: Schema.String,
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DomainName: Schema.String,
  stage: Schema.String,
});

export type CreateApiMappingResponseContent = {
  readonly apiId?: string;
  readonly apiMappingId?: string;
  readonly apiMappingKey?: string;
  readonly stage?: string;
};

export const CreateApiMappingResponseContent = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateAuthorizerRequest = {
  readonly ApiId: string;
  readonly authorizerCredentialsArn?: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name: string;
};

export const CreateAuthorizerRequest = Schema.Struct({
  ApiId: Schema.String,
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: AuthorizerType,
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.Array(Schema.String),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.String,
});

export type CreateAuthorizerResponseContent = {
  readonly authorizerCredentialsArn?: string;
  readonly authorizerId?: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType?: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource?: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name?: string;
};

export const CreateAuthorizerResponseContent = Schema.Struct({
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDeploymentRequest = {
  readonly ApiId: string;
  readonly description?: string;
  readonly stageName?: string;
};

export const CreateDeploymentRequest = Schema.Struct({
  ApiId: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDeploymentResponseContent = {
  readonly autoDeployed?: boolean;
  readonly createdDate?: string;
  readonly deploymentId?: string;
  readonly deploymentStatus?: DeploymentStatus;
  readonly deploymentStatusMessage?: string;
  readonly description?: string;
};

export const CreateDeploymentResponseContent = Schema.Struct({
  autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deploymentStatus: Schema.optionalKey(
    optionalRestJsonMember(DeploymentStatus),
  ),
  deploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDomainNameRequest = {
  readonly domainName: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthenticationInput;
  readonly routingMode?: RoutingMode;
  readonly tags?: Tags;
};

export const CreateDomainNameRequest = Schema.Struct({
  domainName: Schema.String,
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthenticationInput),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateDomainNameResponseContent = {
  readonly apiMappingSelectionExpression?: string;
  readonly domainName?: string;
  readonly domainNameArn?: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly routingMode?: RoutingMode;
  readonly tags?: Tags;
};

export const CreateDomainNameResponseContent = Schema.Struct({
  apiMappingSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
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

export type CreateIntegrationResponseRequest = {
  readonly ApiId: string;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly IntegrationId: string;
  readonly integrationResponseKey: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const CreateIntegrationResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  IntegrationId: Schema.String,
  integrationResponseKey: Schema.String,
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type CreateIntegrationResponseResponseContent = {
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly integrationResponseId?: string;
  readonly integrationResponseKey?: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const CreateIntegrationResponseResponseContent = Schema.Struct({
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  integrationResponseId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationResponseKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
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

export type CreatePortalRequest = {
  readonly authorization: Authorization;
  readonly endpointConfiguration: EndpointConfigurationRequest;
  readonly includedPortalProductArns?: globalThis.ReadonlyArray<string>;
  readonly logoUri?: string;
  readonly portalContent: PortalContent;
  readonly rumAppMonitorName?: string;
  readonly tags?: Tags;
};

export const CreatePortalRequest = Schema.Struct({
  authorization: Authorization,
  endpointConfiguration: EndpointConfigurationRequest,
  includedPortalProductArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
  logoUri: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1092).annotate({
          expected: "a string with at most 1092 code points",
        }),
      ),
    ),
  ),
  portalContent: PortalContent,
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreatePortalResponseContent = {
  readonly authorization?: Authorization;
  readonly endpointConfiguration?: EndpointConfigurationResponse;
  readonly includedPortalProductArns?: globalThis.ReadonlyArray<string>;
  readonly lastModified?: string;
  readonly lastPublished?: string;
  readonly lastPublishedDescription?: string;
  readonly portalArn?: string;
  readonly portalContent?: PortalContent;
  readonly portalId?: string;
  readonly publishStatus?: PublishStatus;
  readonly rumAppMonitorName?: string;
  readonly statusException?: StatusException;
  readonly tags?: Tags;
};

export const CreatePortalResponseContent = Schema.Struct({
  authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfigurationResponse),
  ),
  includedPortalProductArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublished: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublishedDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  portalArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
  portalId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreatePortalProductRequest = {
  readonly description?: string;
  readonly displayName: string;
  readonly tags?: Tags;
};

export const CreatePortalProductRequest = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreatePortalProductResponseContent = {
  readonly description?: string;
  readonly displayName?: string;
  readonly displayOrder?: DisplayOrder;
  readonly lastModified?: string;
  readonly portalProductArn?: string;
  readonly portalProductId?: string;
  readonly tags?: Tags;
};

export const CreatePortalProductResponseContent = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  portalProductArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalProductId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateProductPageRequest = {
  readonly displayContent: DisplayContent;
  readonly PortalProductId: string;
};

export const CreateProductPageRequest = Schema.Struct({
  displayContent: DisplayContent,
  PortalProductId: Schema.String,
});

export type CreateProductPageResponseContent = {
  readonly displayContent?: DisplayContent;
  readonly lastModified?: string;
  readonly productPageArn?: string;
  readonly productPageId?: string;
};

export const CreateProductPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(optionalRestJsonMember(DisplayContent)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
});

export type CreateProductRestEndpointPageRequest = {
  readonly displayContent?: EndpointDisplayContent;
  readonly PortalProductId: string;
  readonly restEndpointIdentifier: RestEndpointIdentifier;
  readonly tryItState?: TryItState;
};

export const CreateProductRestEndpointPageRequest = Schema.Struct({
  displayContent: Schema.optionalKey(
    optionalRestJsonMember(EndpointDisplayContent),
  ),
  PortalProductId: Schema.String,
  restEndpointIdentifier: RestEndpointIdentifier,
  tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
});

export type CreateProductRestEndpointPageResponseContent = {
  readonly displayContent?: EndpointDisplayContentResponse;
  readonly lastModified?: string;
  readonly productRestEndpointPageArn?: string;
  readonly productRestEndpointPageId?: string;
  readonly restEndpointIdentifier?: RestEndpointIdentifier;
  readonly status?: Status;
  readonly statusException?: StatusException;
  readonly tryItState?: TryItState;
};

export const CreateProductRestEndpointPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(
    optionalRestJsonMember(EndpointDisplayContentResponse),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productRestEndpointPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productRestEndpointPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  restEndpointIdentifier: Schema.optionalKey(
    optionalRestJsonMember(RestEndpointIdentifier),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(Status)),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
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

export type CreateRouteResponseRequest = {
  readonly ApiId: string;
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly RouteId: string;
  readonly routeResponseKey: string;
};

export const CreateRouteResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  RouteId: Schema.String,
  routeResponseKey: Schema.String,
});

export type CreateRouteResponseResponseContent = {
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly routeResponseId?: string;
  readonly routeResponseKey?: string;
};

export const CreateRouteResponseResponseContent = Schema.Struct({
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeResponseId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateRoutingRuleRequest = {
  readonly actions: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly DomainName: string;
  readonly DomainNameId?: string;
  readonly priority: number;
};

export const CreateRoutingRuleRequest = Schema.Struct({
  actions: Schema.Array(RoutingRuleAction),
  conditions: Schema.Array(RoutingRuleCondition),
  DomainName: Schema.String,
  DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  priority: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000000).annotate({
      expected: "a value less than or equal to 1000000",
    }),
  ),
});

export type CreateRoutingRuleResponseContent = {
  readonly actions?: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions?: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly priority?: number;
  readonly routingRuleArn?: string;
  readonly routingRuleId?: string;
};

export const CreateRoutingRuleResponseContent = Schema.Struct({
  actions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
  ),
  conditions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
  ),
  priority: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
  routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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

export type CreateVpcLinkRequest = {
  readonly name: string;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly subnetIds: globalThis.ReadonlyArray<string>;
  readonly tags?: Tags;
};

export const CreateVpcLinkRequest = Schema.Struct({
  name: Schema.String,
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  subnetIds: Schema.Array(Schema.String),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateVpcLinkResponseContent = {
  readonly createdDate?: string;
  readonly name?: string;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly tags?: Tags;
  readonly vpcLinkId?: string;
  readonly vpcLinkStatus?: VpcLinkStatus;
  readonly vpcLinkStatusMessage?: string;
  readonly vpcLinkVersion?: VpcLinkVersion;
};

export const CreateVpcLinkResponseContent = Schema.Struct({
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  subnetIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  vpcLinkId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  vpcLinkStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  vpcLinkVersion: Schema.optionalKey(optionalRestJsonMember(VpcLinkVersion)),
});

export type DeleteAccessLogSettingsRequest = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const DeleteAccessLogSettingsRequest = Schema.Struct({
  ApiId: Schema.String,
  StageName: Schema.String,
});

export type DeleteApiRequest = { readonly ApiId: string };

export const DeleteApiRequest = Schema.Struct({ ApiId: Schema.String });

export type DeleteApiMappingRequest = {
  readonly ApiMappingId: string;
  readonly DomainName: string;
};

export const DeleteApiMappingRequest = Schema.Struct({
  ApiMappingId: Schema.String,
  DomainName: Schema.String,
});

export type DeleteAuthorizerRequest = {
  readonly ApiId: string;
  readonly AuthorizerId: string;
};

export const DeleteAuthorizerRequest = Schema.Struct({
  ApiId: Schema.String,
  AuthorizerId: Schema.String,
});

export type DeleteCorsConfigurationRequest = { readonly ApiId: string };

export const DeleteCorsConfigurationRequest = Schema.Struct({
  ApiId: Schema.String,
});

export type DeleteDeploymentRequest = {
  readonly ApiId: string;
  readonly DeploymentId: string;
};

export const DeleteDeploymentRequest = Schema.Struct({
  ApiId: Schema.String,
  DeploymentId: Schema.String,
});

export type DeleteDomainNameRequest = { readonly DomainName: string };

export const DeleteDomainNameRequest = Schema.Struct({
  DomainName: Schema.String,
});

export type DeleteIntegrationRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
};

export const DeleteIntegrationRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
});

export type DeleteIntegrationResponseRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
  readonly IntegrationResponseId: string;
};

export const DeleteIntegrationResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
  IntegrationResponseId: Schema.String,
});

export type DeleteModelRequest = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const DeleteModelRequest = Schema.Struct({
  ApiId: Schema.String,
  ModelId: Schema.String,
});

export type DeletePortalRequest = { readonly PortalId: string };

export const DeletePortalRequest = Schema.Struct({ PortalId: Schema.String });

export type DeletePortalProductRequest = { readonly PortalProductId: string };

export const DeletePortalProductRequest = Schema.Struct({
  PortalProductId: Schema.String,
});

export type DeletePortalProductSharingPolicyRequest = {
  readonly PortalProductId: string;
};

export const DeletePortalProductSharingPolicyRequest = Schema.Struct({
  PortalProductId: Schema.String,
});

export type DeleteProductPageRequest = {
  readonly PortalProductId: string;
  readonly ProductPageId: string;
};

export const DeleteProductPageRequest = Schema.Struct({
  PortalProductId: Schema.String,
  ProductPageId: Schema.String,
});

export type DeleteProductRestEndpointPageRequest = {
  readonly PortalProductId: string;
  readonly ProductRestEndpointPageId: string;
};

export const DeleteProductRestEndpointPageRequest = Schema.Struct({
  PortalProductId: Schema.String,
  ProductRestEndpointPageId: Schema.String,
});

export type DeleteRouteRequest = {
  readonly ApiId: string;
  readonly RouteId: string;
};

export const DeleteRouteRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteId: Schema.String,
});

export type DeleteRouteRequestParameterRequest = {
  readonly ApiId: string;
  readonly RequestParameterKey: string;
  readonly RouteId: string;
};

export const DeleteRouteRequestParameterRequest = Schema.Struct({
  ApiId: Schema.String,
  RequestParameterKey: Schema.String,
  RouteId: Schema.String,
});

export type DeleteRouteResponseRequest = {
  readonly ApiId: string;
  readonly RouteId: string;
  readonly RouteResponseId: string;
};

export const DeleteRouteResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteId: Schema.String,
  RouteResponseId: Schema.String,
});

export type DeleteRouteSettingsRequest = {
  readonly ApiId: string;
  readonly RouteKey: string;
  readonly StageName: string;
};

export const DeleteRouteSettingsRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteKey: Schema.String,
  StageName: Schema.String,
});

export type DeleteRoutingRuleRequest = {
  readonly DomainName: string;
  readonly DomainNameId?: string;
  readonly RoutingRuleId: string;
};

export const DeleteRoutingRuleRequest = Schema.Struct({
  DomainName: Schema.String,
  DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RoutingRuleId: Schema.String,
});

export type DeleteStageRequest = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const DeleteStageRequest = Schema.Struct({
  ApiId: Schema.String,
  StageName: Schema.String,
});

export type DeleteVpcLinkRequest = { readonly VpcLinkId: string };

export const DeleteVpcLinkRequest = Schema.Struct({ VpcLinkId: Schema.String });

export type DisablePortalRequest = { readonly PortalId: string };

export const DisablePortalRequest = Schema.Struct({ PortalId: Schema.String });

export type ExportApiRequest = {
  readonly ApiId: string;
  readonly ExportVersion?: string;
  readonly IncludeExtensions?: boolean;
  readonly OutputType: string;
  readonly Specification: string;
  readonly StageName?: string;
};

export const ExportApiRequest = Schema.Struct({
  ApiId: Schema.String,
  ExportVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IncludeExtensions: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  OutputType: Schema.String,
  Specification: Schema.String,
  StageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ExportApiResponse = { readonly body?: globalThis.Uint8Array };

export const ExportApiResponse = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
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

export type GetApiMappingRequest = {
  readonly ApiMappingId: string;
  readonly DomainName: string;
};

export const GetApiMappingRequest = Schema.Struct({
  ApiMappingId: Schema.String,
  DomainName: Schema.String,
});

export type GetApiMappingResponseContent = {
  readonly apiId?: string;
  readonly apiMappingId?: string;
  readonly apiMappingKey?: string;
  readonly stage?: string;
};

export const GetApiMappingResponseContent = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetApiMappingsRequest = {
  readonly DomainName: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetApiMappingsRequest = Schema.Struct({
  DomainName: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetApiMappingsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<ApiMapping>;
  readonly nextToken?: string;
};

export const GetApiMappingsResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiMapping))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetApisRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetApisRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetApisResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Api>;
  readonly nextToken?: string;
};

export const GetApisResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Api))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetAuthorizerRequest = {
  readonly ApiId: string;
  readonly AuthorizerId: string;
};

export const GetAuthorizerRequest = Schema.Struct({
  ApiId: Schema.String,
  AuthorizerId: Schema.String,
});

export type GetAuthorizerResponseContent = {
  readonly authorizerCredentialsArn?: string;
  readonly authorizerId?: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType?: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource?: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name?: string;
};

export const GetAuthorizerResponseContent = Schema.Struct({
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetAuthorizersRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetAuthorizersRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetAuthorizersResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Authorizer>;
  readonly nextToken?: string;
};

export const GetAuthorizersResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Authorizer))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDeploymentRequest = {
  readonly ApiId: string;
  readonly DeploymentId: string;
};

export const GetDeploymentRequest = Schema.Struct({
  ApiId: Schema.String,
  DeploymentId: Schema.String,
});

export type GetDeploymentResponseContent = {
  readonly autoDeployed?: boolean;
  readonly createdDate?: string;
  readonly deploymentId?: string;
  readonly deploymentStatus?: DeploymentStatus;
  readonly deploymentStatusMessage?: string;
  readonly description?: string;
};

export const GetDeploymentResponseContent = Schema.Struct({
  autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deploymentStatus: Schema.optionalKey(
    optionalRestJsonMember(DeploymentStatus),
  ),
  deploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDeploymentsRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetDeploymentsRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDeploymentsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Deployment>;
  readonly nextToken?: string;
};

export const GetDeploymentsResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Deployment))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDomainNameRequest = { readonly DomainName: string };

export const GetDomainNameRequest = Schema.Struct({
  DomainName: Schema.String,
});

export type GetDomainNameResponseContent = {
  readonly apiMappingSelectionExpression?: string;
  readonly domainName?: string;
  readonly domainNameArn?: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly routingMode?: RoutingMode;
  readonly tags?: Tags;
};

export const GetDomainNameResponseContent = Schema.Struct({
  apiMappingSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type GetDomainNamesRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetDomainNamesRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetDomainNamesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<DomainName>;
  readonly nextToken?: string;
};

export const GetDomainNamesResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(DomainName))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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

export type GetIntegrationResponseRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
  readonly IntegrationResponseId: string;
};

export const GetIntegrationResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
  IntegrationResponseId: Schema.String,
});

export type GetIntegrationResponseResponseContent = {
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly integrationResponseId?: string;
  readonly integrationResponseKey?: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const GetIntegrationResponseResponseContent = Schema.Struct({
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  integrationResponseId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationResponseKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type GetIntegrationResponsesRequest = {
  readonly ApiId: string;
  readonly IntegrationId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetIntegrationResponsesRequest = Schema.Struct({
  ApiId: Schema.String,
  IntegrationId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetIntegrationResponsesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<IntegrationResponse>;
  readonly nextToken?: string;
};

export const GetIntegrationResponsesResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(IntegrationResponse)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetIntegrationsRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetIntegrationsRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetIntegrationsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Integration>;
  readonly nextToken?: string;
};

export const GetIntegrationsResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Integration))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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

export type GetModelTemplateRequest = {
  readonly ApiId: string;
  readonly ModelId: string;
};

export const GetModelTemplateRequest = Schema.Struct({
  ApiId: Schema.String,
  ModelId: Schema.String,
});

export type GetModelTemplateResponseContent = { readonly value?: string };

export const GetModelTemplateResponseContent = Schema.Struct({
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetModelsRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetModelsRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetModelsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Model>;
  readonly nextToken?: string;
};

export const GetModelsResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Model))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetPortalRequest = { readonly PortalId: string };

export const GetPortalRequest = Schema.Struct({ PortalId: Schema.String });

export type GetPortalResponseContent = {
  readonly authorization?: Authorization;
  readonly endpointConfiguration?: EndpointConfigurationResponse;
  readonly includedPortalProductArns?: globalThis.ReadonlyArray<string>;
  readonly lastModified?: string;
  readonly lastPublished?: string;
  readonly lastPublishedDescription?: string;
  readonly portalArn?: string;
  readonly portalContent?: PortalContent;
  readonly portalId?: string;
  readonly preview?: Preview;
  readonly publishStatus?: PublishStatus;
  readonly rumAppMonitorName?: string;
  readonly statusException?: StatusException;
  readonly tags?: Tags;
};

export const GetPortalResponseContent = Schema.Struct({
  authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfigurationResponse),
  ),
  includedPortalProductArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublished: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublishedDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  portalArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
  portalId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  preview: Schema.optionalKey(optionalRestJsonMember(Preview)),
  publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type GetPortalProductRequest = {
  readonly PortalProductId: string;
  readonly ResourceOwnerAccountId?: string;
};

export const GetPortalProductRequest = Schema.Struct({
  PortalProductId: Schema.String,
  ResourceOwnerAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type GetPortalProductResponseContent = {
  readonly description?: string;
  readonly displayName?: string;
  readonly displayOrder?: DisplayOrder;
  readonly lastModified?: string;
  readonly portalProductArn?: string;
  readonly portalProductId?: string;
  readonly tags?: Tags;
};

export const GetPortalProductResponseContent = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  portalProductArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalProductId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type GetPortalProductSharingPolicyRequest = {
  readonly PortalProductId: string;
};

export const GetPortalProductSharingPolicyRequest = Schema.Struct({
  PortalProductId: Schema.String,
});

export type GetPortalProductSharingPolicyResponseContent = {
  readonly policyDocument?: string;
  readonly portalProductId?: string;
};

export const GetPortalProductSharingPolicyResponseContent = Schema.Struct({
  policyDocument: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(307200).annotate({
          expected: "a string with at most 307200 code points",
        }),
      ),
    ),
  ),
  portalProductId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
});

export type GetProductPageRequest = {
  readonly PortalProductId: string;
  readonly ProductPageId: string;
  readonly ResourceOwnerAccountId?: string;
};

export const GetProductPageRequest = Schema.Struct({
  PortalProductId: Schema.String,
  ProductPageId: Schema.String,
  ResourceOwnerAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type GetProductPageResponseContent = {
  readonly displayContent?: DisplayContent;
  readonly lastModified?: string;
  readonly productPageArn?: string;
  readonly productPageId?: string;
};

export const GetProductPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(optionalRestJsonMember(DisplayContent)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
});

export type GetProductRestEndpointPageRequest = {
  readonly IncludeRawDisplayContent?: string;
  readonly PortalProductId: string;
  readonly ProductRestEndpointPageId: string;
  readonly ResourceOwnerAccountId?: string;
};

export const GetProductRestEndpointPageRequest = Schema.Struct({
  IncludeRawDisplayContent: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  PortalProductId: Schema.String,
  ProductRestEndpointPageId: Schema.String,
  ResourceOwnerAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type GetProductRestEndpointPageResponseContent = {
  readonly displayContent?: EndpointDisplayContentResponse;
  readonly lastModified?: string;
  readonly productRestEndpointPageArn?: string;
  readonly productRestEndpointPageId?: string;
  readonly rawDisplayContent?: string;
  readonly restEndpointIdentifier?: RestEndpointIdentifier;
  readonly status?: Status;
  readonly statusException?: StatusException;
  readonly tryItState?: TryItState;
};

export const GetProductRestEndpointPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(
    optionalRestJsonMember(EndpointDisplayContentResponse),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productRestEndpointPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productRestEndpointPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  rawDisplayContent: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  restEndpointIdentifier: Schema.optionalKey(
    optionalRestJsonMember(RestEndpointIdentifier),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(Status)),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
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

export type GetRouteResponseRequest = {
  readonly ApiId: string;
  readonly RouteId: string;
  readonly RouteResponseId: string;
};

export const GetRouteResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  RouteId: Schema.String,
  RouteResponseId: Schema.String,
});

export type GetRouteResponseResponseContent = {
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly routeResponseId?: string;
  readonly routeResponseKey?: string;
};

export const GetRouteResponseResponseContent = Schema.Struct({
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeResponseId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRouteResponsesRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
  readonly RouteId: string;
};

export const GetRouteResponsesRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RouteId: Schema.String,
});

export type GetRouteResponsesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<RouteResponse>;
  readonly nextToken?: string;
};

export const GetRouteResponsesResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RouteResponse)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRoutesRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetRoutesRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRoutesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Route>;
  readonly nextToken?: string;
};

export const GetRoutesResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Route))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetRoutingRuleRequest = {
  readonly DomainName: string;
  readonly DomainNameId?: string;
  readonly RoutingRuleId: string;
};

export const GetRoutingRuleRequest = Schema.Struct({
  DomainName: Schema.String,
  DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RoutingRuleId: Schema.String,
});

export type GetRoutingRuleResponseContent = {
  readonly actions?: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions?: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly priority?: number;
  readonly routingRuleArn?: string;
  readonly routingRuleId?: string;
};

export const GetRoutingRuleResponseContent = Schema.Struct({
  actions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
  ),
  conditions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
  ),
  priority: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
  routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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

export type GetStagesRequest = {
  readonly ApiId: string;
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetStagesRequest = Schema.Struct({
  ApiId: Schema.String,
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetStagesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<Stage>;
  readonly nextToken?: string;
};

export const GetStagesResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Stage))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetTagsRequest = { readonly ResourceArn: string };

export const GetTagsRequest = Schema.Struct({ ResourceArn: Schema.String });

export type GetTagsResponseContent = { readonly tags?: Tags };

export const GetTagsResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type GetVpcLinkRequest = { readonly VpcLinkId: string };

export const GetVpcLinkRequest = Schema.Struct({ VpcLinkId: Schema.String });

export type GetVpcLinkResponseContent = {
  readonly createdDate?: string;
  readonly name?: string;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly tags?: Tags;
  readonly vpcLinkId?: string;
  readonly vpcLinkStatus?: VpcLinkStatus;
  readonly vpcLinkStatusMessage?: string;
  readonly vpcLinkVersion?: VpcLinkVersion;
};

export const GetVpcLinkResponseContent = Schema.Struct({
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  subnetIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  vpcLinkId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  vpcLinkStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  vpcLinkVersion: Schema.optionalKey(optionalRestJsonMember(VpcLinkVersion)),
});

export type GetVpcLinksRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const GetVpcLinksRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetVpcLinksResponseContent = {
  readonly items?: globalThis.ReadonlyArray<VpcLink>;
  readonly nextToken?: string;
};

export const GetVpcLinksResponseContent = Schema.Struct({
  items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(VpcLink))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ImportApiRequest = {
  readonly Basepath?: string;
  readonly body: string;
  readonly FailOnWarnings?: boolean;
};

export const ImportApiRequest = Schema.Struct({
  Basepath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  body: Schema.String,
  FailOnWarnings: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type ImportApiResponseContent = {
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

export const ImportApiResponseContent = Schema.Struct({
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

export type ListPortalProductsRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
  readonly ResourceOwner?: string;
};

export const ListPortalProductsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceOwner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListPortalProductsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<PortalProductSummary>;
  readonly nextToken?: string;
};

export const ListPortalProductsResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PortalProductSummary)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListPortalsRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
};

export const ListPortalsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListPortalsResponseContent = {
  readonly items?: globalThis.ReadonlyArray<PortalSummary>;
  readonly nextToken?: string;
};

export const ListPortalsResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PortalSummary)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListProductPagesRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
  readonly PortalProductId: string;
  readonly ResourceOwnerAccountId?: string;
};

export const ListProductPagesRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  PortalProductId: Schema.String,
  ResourceOwnerAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type ListProductPagesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<ProductPageSummaryNoBody>;
  readonly nextToken?: string;
};

export const ListProductPagesResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ProductPageSummaryNoBody)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListProductRestEndpointPagesRequest = {
  readonly MaxResults?: string;
  readonly NextToken?: string;
  readonly PortalProductId: string;
  readonly ResourceOwnerAccountId?: string;
};

export const ListProductRestEndpointPagesRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  PortalProductId: Schema.String,
  ResourceOwnerAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type ListProductRestEndpointPagesResponseContent = {
  readonly items?: globalThis.ReadonlyArray<ProductRestEndpointPageSummaryNoBody>;
  readonly nextToken?: string;
};

export const ListProductRestEndpointPagesResponseContent = Schema.Struct({
  items: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ProductRestEndpointPageSummaryNoBody)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRoutingRulesRequest = {
  readonly DomainName: string;
  readonly DomainNameId?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListRoutingRulesRequest = Schema.Struct({
  DomainName: Schema.String,
  DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRoutingRulesResponseContent = {
  readonly nextToken?: string;
  readonly routingRules?: globalThis.ReadonlyArray<RoutingRule>;
};

export const ListRoutingRulesResponseContent = Schema.Struct({
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingRules: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRule)),
  ),
});

export type PreviewPortalRequest = { readonly PortalId: string };

export const PreviewPortalRequest = Schema.Struct({ PortalId: Schema.String });

export type PublishPortalRequest = {
  readonly description?: string;
  readonly PortalId: string;
};

export const PublishPortalRequest = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  PortalId: Schema.String,
});

export type PutPortalProductSharingPolicyRequest = {
  readonly policyDocument: string;
  readonly PortalProductId: string;
};

export const PutPortalProductSharingPolicyRequest = Schema.Struct({
  policyDocument: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(307200).annotate({
      expected: "a string with at most 307200 code points",
    }),
  ),
  PortalProductId: Schema.String,
});

export type PutRoutingRuleRequest = {
  readonly actions: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly DomainName: string;
  readonly DomainNameId?: string;
  readonly priority: number;
  readonly RoutingRuleId: string;
};

export const PutRoutingRuleRequest = Schema.Struct({
  actions: Schema.Array(RoutingRuleAction),
  conditions: Schema.Array(RoutingRuleCondition),
  DomainName: Schema.String,
  DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  priority: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(1000000).annotate({
      expected: "a value less than or equal to 1000000",
    }),
  ),
  RoutingRuleId: Schema.String,
});

export type PutRoutingRuleResponseContent = {
  readonly actions?: globalThis.ReadonlyArray<RoutingRuleAction>;
  readonly conditions?: globalThis.ReadonlyArray<RoutingRuleCondition>;
  readonly priority?: number;
  readonly routingRuleArn?: string;
  readonly routingRuleId?: string;
};

export const PutRoutingRuleResponseContent = Schema.Struct({
  actions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
  ),
  conditions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
  ),
  priority: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
  routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ReimportApiRequest = {
  readonly ApiId: string;
  readonly Basepath?: string;
  readonly body: string;
  readonly FailOnWarnings?: boolean;
};

export const ReimportApiRequest = Schema.Struct({
  ApiId: Schema.String,
  Basepath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  body: Schema.String,
  FailOnWarnings: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type ReimportApiResponseContent = {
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

export const ReimportApiResponseContent = Schema.Struct({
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

export type ResetAuthorizersCacheRequest = {
  readonly ApiId: string;
  readonly StageName: string;
};

export const ResetAuthorizersCacheRequest = Schema.Struct({
  ApiId: Schema.String,
  StageName: Schema.String,
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly tags?: Tags;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
  TagKeys: Schema.Array(Schema.String),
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

export type UpdateApiMappingRequest = {
  readonly apiId: string;
  readonly ApiMappingId: string;
  readonly apiMappingKey?: string;
  readonly DomainName: string;
  readonly stage?: string;
};

export const UpdateApiMappingRequest = Schema.Struct({
  apiId: Schema.String,
  ApiMappingId: Schema.String,
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  DomainName: Schema.String,
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateApiMappingResponseContent = {
  readonly apiId?: string;
  readonly apiMappingId?: string;
  readonly apiMappingKey?: string;
  readonly stage?: string;
};

export const UpdateApiMappingResponseContent = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateAuthorizerRequest = {
  readonly ApiId: string;
  readonly authorizerCredentialsArn?: string;
  readonly AuthorizerId: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType?: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource?: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name?: string;
};

export const UpdateAuthorizerRequest = Schema.Struct({
  ApiId: Schema.String,
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  AuthorizerId: Schema.String,
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateAuthorizerResponseContent = {
  readonly authorizerCredentialsArn?: string;
  readonly authorizerId?: string;
  readonly authorizerPayloadFormatVersion?: string;
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerType?: AuthorizerType;
  readonly authorizerUri?: string;
  readonly enableSimpleResponses?: boolean;
  readonly identitySource?: globalThis.ReadonlyArray<string>;
  readonly identityValidationExpression?: string;
  readonly jwtConfiguration?: JWTConfiguration;
  readonly name?: string;
};

export const UpdateAuthorizerResponseContent = Schema.Struct({
  authorizerCredentialsArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizerPayloadFormatVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
  ),
  authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
  authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  enableSimpleResponses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  identitySource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  jwtConfiguration: Schema.optionalKey(
    optionalRestJsonMember(JWTConfiguration),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateDeploymentRequest = {
  readonly ApiId: string;
  readonly DeploymentId: string;
  readonly description?: string;
};

export const UpdateDeploymentRequest = Schema.Struct({
  ApiId: Schema.String,
  DeploymentId: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateDeploymentResponseContent = {
  readonly autoDeployed?: boolean;
  readonly createdDate?: string;
  readonly deploymentId?: string;
  readonly deploymentStatus?: DeploymentStatus;
  readonly deploymentStatusMessage?: string;
  readonly description?: string;
};

export const UpdateDeploymentResponseContent = Schema.Struct({
  autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deploymentStatus: Schema.optionalKey(
    optionalRestJsonMember(DeploymentStatus),
  ),
  deploymentStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateDomainNameRequest = {
  readonly DomainName: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthenticationInput;
  readonly routingMode?: RoutingMode;
};

export const UpdateDomainNameRequest = Schema.Struct({
  DomainName: Schema.String,
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthenticationInput),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
});

export type UpdateDomainNameResponseContent = {
  readonly apiMappingSelectionExpression?: string;
  readonly domainName?: string;
  readonly domainNameArn?: string;
  readonly domainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly mutualTlsAuthentication?: MutualTlsAuthentication;
  readonly routingMode?: RoutingMode;
  readonly tags?: Tags;
};

export const UpdateDomainNameResponseContent = Schema.Struct({
  apiMappingSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  domainNameConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
  ),
  mutualTlsAuthentication: Schema.optionalKey(
    optionalRestJsonMember(MutualTlsAuthentication),
  ),
  routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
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

export type UpdateIntegrationResponseRequest = {
  readonly ApiId: string;
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly IntegrationId: string;
  readonly IntegrationResponseId: string;
  readonly integrationResponseKey?: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const UpdateIntegrationResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  IntegrationId: Schema.String,
  IntegrationResponseId: Schema.String,
  integrationResponseKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type UpdateIntegrationResponseResponseContent = {
  readonly contentHandlingStrategy?: ContentHandlingStrategy;
  readonly integrationResponseId?: string;
  readonly integrationResponseKey?: string;
  readonly responseParameters?: IntegrationParameters;
  readonly responseTemplates?: TemplateMap;
  readonly templateSelectionExpression?: string;
};

export const UpdateIntegrationResponseResponseContent = Schema.Struct({
  contentHandlingStrategy: Schema.optionalKey(
    optionalRestJsonMember(ContentHandlingStrategy),
  ),
  integrationResponseId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  integrationResponseKey: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(IntegrationParameters),
  ),
  responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
  templateSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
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

export type UpdatePortalRequest = {
  readonly authorization?: Authorization;
  readonly endpointConfiguration?: EndpointConfigurationRequest;
  readonly includedPortalProductArns?: globalThis.ReadonlyArray<string>;
  readonly logoUri?: string;
  readonly portalContent?: PortalContent;
  readonly PortalId: string;
  readonly rumAppMonitorName?: string;
};

export const UpdatePortalRequest = Schema.Struct({
  authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfigurationRequest),
  ),
  includedPortalProductArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
  logoUri: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1092).annotate({
          expected: "a string with at most 1092 code points",
        }),
      ),
    ),
  ),
  portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
  PortalId: Schema.String,
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
});

export type UpdatePortalResponseContent = {
  readonly authorization?: Authorization;
  readonly endpointConfiguration?: EndpointConfigurationResponse;
  readonly includedPortalProductArns?: globalThis.ReadonlyArray<string>;
  readonly lastModified?: string;
  readonly lastPublished?: string;
  readonly lastPublishedDescription?: string;
  readonly portalArn?: string;
  readonly portalContent?: PortalContent;
  readonly portalId?: string;
  readonly preview?: Preview;
  readonly publishStatus?: PublishStatus;
  readonly rumAppMonitorName?: string;
  readonly statusException?: StatusException;
  readonly tags?: Tags;
};

export const UpdatePortalResponseContent = Schema.Struct({
  authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
  endpointConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EndpointConfigurationResponse),
  ),
  includedPortalProductArns: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublished: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  lastPublishedDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  portalArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
  portalId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  preview: Schema.optionalKey(optionalRestJsonMember(Preview)),
  publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
  rumAppMonitorName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UpdatePortalProductRequest = {
  readonly description?: string;
  readonly displayName?: string;
  readonly displayOrder?: DisplayOrder;
  readonly PortalProductId: string;
};

export const UpdatePortalProductRequest = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
  PortalProductId: Schema.String,
});

export type UpdatePortalProductResponseContent = {
  readonly description?: string;
  readonly displayName?: string;
  readonly displayOrder?: DisplayOrder;
  readonly lastModified?: string;
  readonly portalProductArn?: string;
  readonly portalProductId?: string;
  readonly tags?: Tags;
};

export const UpdatePortalProductResponseContent = Schema.Struct({
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  ),
  displayName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  portalProductArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  portalProductId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type UpdateProductPageRequest = {
  readonly displayContent?: DisplayContent;
  readonly PortalProductId: string;
  readonly ProductPageId: string;
};

export const UpdateProductPageRequest = Schema.Struct({
  displayContent: Schema.optionalKey(optionalRestJsonMember(DisplayContent)),
  PortalProductId: Schema.String,
  ProductPageId: Schema.String,
});

export type UpdateProductPageResponseContent = {
  readonly displayContent?: DisplayContent;
  readonly lastModified?: string;
  readonly productPageArn?: string;
  readonly productPageId?: string;
};

export const UpdateProductPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(optionalRestJsonMember(DisplayContent)),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
});

export type UpdateProductRestEndpointPageRequest = {
  readonly displayContent?: EndpointDisplayContent;
  readonly PortalProductId: string;
  readonly ProductRestEndpointPageId: string;
  readonly tryItState?: TryItState;
};

export const UpdateProductRestEndpointPageRequest = Schema.Struct({
  displayContent: Schema.optionalKey(
    optionalRestJsonMember(EndpointDisplayContent),
  ),
  PortalProductId: Schema.String,
  ProductRestEndpointPageId: Schema.String,
  tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
});

export type UpdateProductRestEndpointPageResponseContent = {
  readonly displayContent?: EndpointDisplayContentResponse;
  readonly lastModified?: string;
  readonly productRestEndpointPageArn?: string;
  readonly productRestEndpointPageId?: string;
  readonly restEndpointIdentifier?: RestEndpointIdentifier;
  readonly status?: Status;
  readonly statusException?: StatusException;
  readonly tryItState?: TryItState;
};

export const UpdateProductRestEndpointPageResponseContent = Schema.Struct({
  displayContent: Schema.optionalKey(
    optionalRestJsonMember(EndpointDisplayContentResponse),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  productRestEndpointPageArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  productRestEndpointPageId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+$",
          }),
        ),
    ),
  ),
  restEndpointIdentifier: Schema.optionalKey(
    optionalRestJsonMember(RestEndpointIdentifier),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(Status)),
  statusException: Schema.optionalKey(optionalRestJsonMember(StatusException)),
  tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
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

export type UpdateRouteResponseRequest = {
  readonly ApiId: string;
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly RouteId: string;
  readonly RouteResponseId: string;
  readonly routeResponseKey?: string;
};

export const UpdateRouteResponseRequest = Schema.Struct({
  ApiId: Schema.String,
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  RouteId: Schema.String,
  RouteResponseId: Schema.String,
  routeResponseKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateRouteResponseResponseContent = {
  readonly modelSelectionExpression?: string;
  readonly responseModels?: RouteModels;
  readonly responseParameters?: RouteParameters;
  readonly routeResponseId?: string;
  readonly routeResponseKey?: string;
};

export const UpdateRouteResponseResponseContent = Schema.Struct({
  modelSelectionExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
  responseParameters: Schema.optionalKey(
    optionalRestJsonMember(RouteParameters),
  ),
  routeResponseId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  routeResponseKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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

export type UpdateVpcLinkRequest = {
  readonly name?: string;
  readonly VpcLinkId: string;
};

export const UpdateVpcLinkRequest = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VpcLinkId: Schema.String,
});

export type UpdateVpcLinkResponseContent = {
  readonly createdDate?: string;
  readonly name?: string;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly tags?: Tags;
  readonly vpcLinkId?: string;
  readonly vpcLinkStatus?: VpcLinkStatus;
  readonly vpcLinkStatusMessage?: string;
  readonly vpcLinkVersion?: VpcLinkVersion;
};

export const UpdateVpcLinkResponseContent = Schema.Struct({
  createdDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  subnetIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  vpcLinkId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
  vpcLinkStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  vpcLinkVersion: Schema.optionalKey(optionalRestJsonMember(VpcLinkVersion)),
});
