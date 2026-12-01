// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type AssociationStatus = string;

export const AssociationStatus = Schema.String.annotate({
  identifier: "AssociationStatus",
});

export type ApiAssociation = {
  readonly domainName?: string;
  readonly apiId?: string;
  readonly associationStatus?: AssociationStatus;
  readonly deploymentDetail?: string;
};

export const ApiAssociation = Schema.Struct({
  domainName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          }),
        ),
    ),
  ),
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationStatus: Schema.optionalKey(
    optionalRestJsonMember(AssociationStatus),
  ),
  deploymentDetail: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ApiAssociation" });

export type BadRequestReason = string;

export const BadRequestReason = Schema.String.annotate({
  identifier: "BadRequestReason",
});

export type CodeErrorLocation = {
  readonly line?: number;
  readonly column?: number;
  readonly span?: number;
};

export const CodeErrorLocation = Schema.Struct({
  line: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  column: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  span: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "CodeErrorLocation" });

export type CodeError = {
  readonly errorType?: string;
  readonly value?: string;
  readonly location?: CodeErrorLocation;
};

export const CodeError = Schema.Struct({
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  location: Schema.optionalKey(optionalRestJsonMember(CodeErrorLocation)),
}).annotate({ identifier: "CodeError" });

export type BadRequestDetail = {
  readonly codeErrors?: globalThis.ReadonlyArray<CodeError>;
};

export const BadRequestDetail = Schema.Struct({
  codeErrors: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CodeError)),
  ),
}).annotate({ identifier: "BadRequestDetail" });

export type MergeType = string;

export const MergeType = Schema.String.annotate({ identifier: "MergeType" });

export type SourceApiAssociationConfig = { readonly mergeType?: MergeType };

export const SourceApiAssociationConfig = Schema.Struct({
  mergeType: Schema.optionalKey(optionalRestJsonMember(MergeType)),
}).annotate({ identifier: "SourceApiAssociationConfig" });

export type SourceApiAssociationStatus = string;

export const SourceApiAssociationStatus = Schema.String.annotate({
  identifier: "SourceApiAssociationStatus",
});

export type SourceApiAssociation = {
  readonly associationId?: string;
  readonly associationArn?: string;
  readonly sourceApiId?: string;
  readonly sourceApiArn?: string;
  readonly mergedApiArn?: string;
  readonly mergedApiId?: string;
  readonly description?: string;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
  readonly sourceApiAssociationStatusDetail?: string;
  readonly lastSuccessfulMergeDate?: number;
};

export const SourceApiAssociation = Schema.Struct({
  associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  mergedApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  mergedApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiAssociationConfig: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationConfig),
  ),
  sourceApiAssociationStatus: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationStatus),
  ),
  sourceApiAssociationStatusDetail: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  lastSuccessfulMergeDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "SourceApiAssociation" });

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\s\\w+-=\\.:/@]*$",
      }),
    ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(?!aws:)[ a-zA-Z+-=._:/]+$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TagMap",
    }),
  );

export type AuthenticationType = string;

export const AuthenticationType = Schema.String.annotate({
  identifier: "AuthenticationType",
});

export type CognitoConfig = {
  readonly userPoolId: string;
  readonly awsRegion: string;
  readonly appIdClientRegex?: string;
};

export const CognitoConfig = Schema.Struct({
  userPoolId: Schema.String,
  awsRegion: Schema.String,
  appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "CognitoConfig" });

export type OpenIDConnectConfig = {
  readonly issuer: string;
  readonly clientId?: string;
  readonly iatTTL?: number;
  readonly authTTL?: number;
};

export const OpenIDConnectConfig = Schema.Struct({
  issuer: Schema.String,
  clientId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  iatTTL: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  authTTL: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "OpenIDConnectConfig" });

export type LambdaAuthorizerConfig = {
  readonly authorizerResultTtlInSeconds?: number;
  readonly authorizerUri: string;
  readonly identityValidationExpression?: string;
};

export const LambdaAuthorizerConfig = Schema.Struct({
  authorizerResultTtlInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
    ),
  ),
  authorizerUri: Schema.String,
  identityValidationExpression: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "LambdaAuthorizerConfig" });

export type AuthProvider = {
  readonly authType: AuthenticationType;
  readonly cognitoConfig?: CognitoConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
};

export const AuthProvider = Schema.Struct({
  authType: AuthenticationType,
  cognitoConfig: Schema.optionalKey(optionalRestJsonMember(CognitoConfig)),
  openIDConnectConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenIDConnectConfig),
  ),
  lambdaAuthorizerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaAuthorizerConfig),
  ),
}).annotate({ identifier: "AuthProvider" });

export type AuthMode = { readonly authType: AuthenticationType };

export const AuthMode = Schema.Struct({
  authType: AuthenticationType,
}).annotate({ identifier: "AuthMode" });

export type EventLogLevel = string;

export const EventLogLevel = Schema.String.annotate({
  identifier: "EventLogLevel",
});

export type EventLogConfig = {
  readonly logLevel: EventLogLevel;
  readonly cloudWatchLogsRoleArn: string;
};

export const EventLogConfig = Schema.Struct({
  logLevel: EventLogLevel,
  cloudWatchLogsRoleArn: Schema.String,
}).annotate({ identifier: "EventLogConfig" });

export type EventConfig = {
  readonly authProviders: globalThis.ReadonlyArray<AuthProvider>;
  readonly connectionAuthModes: globalThis.ReadonlyArray<AuthMode>;
  readonly defaultPublishAuthModes: globalThis.ReadonlyArray<AuthMode>;
  readonly defaultSubscribeAuthModes: globalThis.ReadonlyArray<AuthMode>;
  readonly logConfig?: EventLogConfig;
};

export const EventConfig = Schema.Struct({
  authProviders: Schema.Array(AuthProvider),
  connectionAuthModes: Schema.Array(AuthMode),
  defaultPublishAuthModes: Schema.Array(AuthMode),
  defaultSubscribeAuthModes: Schema.Array(AuthMode),
  logConfig: Schema.optionalKey(optionalRestJsonMember(EventLogConfig)),
}).annotate({ identifier: "EventConfig" });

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

export type Api = {
  readonly apiId?: string;
  readonly name?: string;
  readonly ownerContact?: string;
  readonly tags?: TagMap;
  readonly dns?: MapOfStringToString;
  readonly apiArn?: string;
  readonly created?: number;
  readonly xrayEnabled?: boolean;
  readonly wafWebAclArn?: string;
  readonly eventConfig?: EventConfig;
};

export const Api = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9_\\- ]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9_\\- ]+$",
          }),
        ),
    ),
  ),
  ownerContact: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(250).annotate({
            expected: "a string with at most 250 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9_\\- \\.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9_\\- \\.]+$",
          }),
        ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  dns: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  apiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  created: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  xrayEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  wafWebAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  eventConfig: Schema.optionalKey(optionalRestJsonMember(EventConfig)),
}).annotate({ identifier: "Api" });

export type ApiCachingBehavior = string;

export const ApiCachingBehavior = Schema.String.annotate({
  identifier: "ApiCachingBehavior",
});

export type ApiCacheType = string;

export const ApiCacheType = Schema.String.annotate({
  identifier: "ApiCacheType",
});

export type CacheHealthMetricsConfig = string;

export const CacheHealthMetricsConfig = Schema.String.annotate({
  identifier: "CacheHealthMetricsConfig",
});

export type ApiCacheStatus = string;

export const ApiCacheStatus = Schema.String.annotate({
  identifier: "ApiCacheStatus",
});

export type ApiCache = {
  readonly ttl?: number;
  readonly apiCachingBehavior?: ApiCachingBehavior;
  readonly transitEncryptionEnabled?: boolean;
  readonly atRestEncryptionEnabled?: boolean;
  readonly type?: ApiCacheType;
  readonly status?: ApiCacheStatus;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const ApiCache = Schema.Struct({
  ttl: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  apiCachingBehavior: Schema.optionalKey(
    optionalRestJsonMember(ApiCachingBehavior),
  ),
  transitEncryptionEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  atRestEncryptionEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  type: Schema.optionalKey(optionalRestJsonMember(ApiCacheType)),
  status: Schema.optionalKey(optionalRestJsonMember(ApiCacheStatus)),
  healthMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(CacheHealthMetricsConfig),
  ),
}).annotate({ identifier: "ApiCache" });

export type ApiKey = {
  readonly id?: string;
  readonly description?: string;
  readonly expires?: number;
  readonly deletes?: number;
};

export const ApiKey = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  expires: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  deletes: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ApiKey" });

export type HandlerBehavior = string;

export const HandlerBehavior = Schema.String.annotate({
  identifier: "HandlerBehavior",
});

export type InvokeType = string;

export const InvokeType = Schema.String.annotate({ identifier: "InvokeType" });

export type LambdaConfig = { readonly invokeType?: InvokeType };

export const LambdaConfig = Schema.Struct({
  invokeType: Schema.optionalKey(optionalRestJsonMember(InvokeType)),
}).annotate({ identifier: "LambdaConfig" });

export type Integration = {
  readonly dataSourceName: string;
  readonly lambdaConfig?: LambdaConfig;
};

export const Integration = Schema.Struct({
  dataSourceName: Schema.String,
  lambdaConfig: Schema.optionalKey(optionalRestJsonMember(LambdaConfig)),
}).annotate({ identifier: "Integration" });

export type HandlerConfig = {
  readonly behavior: HandlerBehavior;
  readonly integration: Integration;
};

export const HandlerConfig = Schema.Struct({
  behavior: HandlerBehavior,
  integration: Integration,
}).annotate({ identifier: "HandlerConfig" });

export type HandlerConfigs = {
  readonly onPublish?: HandlerConfig;
  readonly onSubscribe?: HandlerConfig;
};

export const HandlerConfigs = Schema.Struct({
  onPublish: Schema.optionalKey(optionalRestJsonMember(HandlerConfig)),
  onSubscribe: Schema.optionalKey(optionalRestJsonMember(HandlerConfig)),
}).annotate({ identifier: "HandlerConfigs" });

export type ChannelNamespace = {
  readonly apiId?: string;
  readonly name?: string;
  readonly subscribeAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly codeHandlers?: string;
  readonly tags?: TagMap;
  readonly channelNamespaceArn?: string;
  readonly created?: number;
  readonly lastModified?: number;
  readonly handlerConfigs?: HandlerConfigs;
};

export const ChannelNamespace = Schema.Struct({
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
          }),
        ),
    ),
  ),
  subscribeAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  publishAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  codeHandlers: Schema.optionalKey(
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
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  channelNamespaceArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  created: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastModified: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  handlerConfigs: Schema.optionalKey(optionalRestJsonMember(HandlerConfigs)),
}).annotate({ identifier: "ChannelNamespace" });

export type DataSourceType = string;

export const DataSourceType = Schema.String.annotate({
  identifier: "DataSourceType",
});

export type DeltaSyncConfig = {
  readonly baseTableTTL?: number;
  readonly deltaSyncTableName?: string;
  readonly deltaSyncTableTTL?: number;
};

export const DeltaSyncConfig = Schema.Struct({
  baseTableTTL: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  deltaSyncTableName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deltaSyncTableTTL: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "DeltaSyncConfig" });

export type DynamodbDataSourceConfig = {
  readonly tableName: string;
  readonly awsRegion: string;
  readonly useCallerCredentials?: boolean;
  readonly deltaSyncConfig?: DeltaSyncConfig;
  readonly versioned?: boolean;
};

export const DynamodbDataSourceConfig = Schema.Struct({
  tableName: Schema.String,
  awsRegion: Schema.String,
  useCallerCredentials: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  deltaSyncConfig: Schema.optionalKey(optionalRestJsonMember(DeltaSyncConfig)),
  versioned: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "DynamodbDataSourceConfig" });

export type LambdaDataSourceConfig = { readonly lambdaFunctionArn: string };

export const LambdaDataSourceConfig = Schema.Struct({
  lambdaFunctionArn: Schema.String,
}).annotate({ identifier: "LambdaDataSourceConfig" });

export type ElasticsearchDataSourceConfig = {
  readonly endpoint: string;
  readonly awsRegion: string;
};

export const ElasticsearchDataSourceConfig = Schema.Struct({
  endpoint: Schema.String,
  awsRegion: Schema.String,
}).annotate({ identifier: "ElasticsearchDataSourceConfig" });

export type OpenSearchServiceDataSourceConfig = {
  readonly endpoint: string;
  readonly awsRegion: string;
};

export const OpenSearchServiceDataSourceConfig = Schema.Struct({
  endpoint: Schema.String,
  awsRegion: Schema.String,
}).annotate({ identifier: "OpenSearchServiceDataSourceConfig" });

export type AuthorizationType = string;

export const AuthorizationType = Schema.String.annotate({
  identifier: "AuthorizationType",
});

export type AwsIamConfig = {
  readonly signingRegion?: string;
  readonly signingServiceName?: string;
};

export const AwsIamConfig = Schema.Struct({
  signingRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  signingServiceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AwsIamConfig" });

export type AuthorizationConfig = {
  readonly authorizationType: AuthorizationType;
  readonly awsIamConfig?: AwsIamConfig;
};

export const AuthorizationConfig = Schema.Struct({
  authorizationType: AuthorizationType,
  awsIamConfig: Schema.optionalKey(optionalRestJsonMember(AwsIamConfig)),
}).annotate({ identifier: "AuthorizationConfig" });

export type HttpDataSourceConfig = {
  readonly endpoint?: string;
  readonly authorizationConfig?: AuthorizationConfig;
};

export const HttpDataSourceConfig = Schema.Struct({
  endpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authorizationConfig: Schema.optionalKey(
    optionalRestJsonMember(AuthorizationConfig),
  ),
}).annotate({ identifier: "HttpDataSourceConfig" });

export type RelationalDatabaseSourceType = string;

export const RelationalDatabaseSourceType = Schema.String.annotate({
  identifier: "RelationalDatabaseSourceType",
});

export type RdsHttpEndpointConfig = {
  readonly awsRegion?: string;
  readonly dbClusterIdentifier?: string;
  readonly databaseName?: string;
  readonly schema?: string;
  readonly awsSecretStoreArn?: string;
};

export const RdsHttpEndpointConfig = Schema.Struct({
  awsRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dbClusterIdentifier: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  databaseName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  awsSecretStoreArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "RdsHttpEndpointConfig" });

export type RelationalDatabaseDataSourceConfig = {
  readonly relationalDatabaseSourceType?: RelationalDatabaseSourceType;
  readonly rdsHttpEndpointConfig?: RdsHttpEndpointConfig;
};

export const RelationalDatabaseDataSourceConfig = Schema.Struct({
  relationalDatabaseSourceType: Schema.optionalKey(
    optionalRestJsonMember(RelationalDatabaseSourceType),
  ),
  rdsHttpEndpointConfig: Schema.optionalKey(
    optionalRestJsonMember(RdsHttpEndpointConfig),
  ),
}).annotate({ identifier: "RelationalDatabaseDataSourceConfig" });

export type EventBridgeDataSourceConfig = { readonly eventBusArn: string };

export const EventBridgeDataSourceConfig = Schema.Struct({
  eventBusArn: Schema.String,
}).annotate({ identifier: "EventBridgeDataSourceConfig" });

export type DataSourceLevelMetricsConfig = string;

export const DataSourceLevelMetricsConfig = Schema.String.annotate({
  identifier: "DataSourceLevelMetricsConfig",
});

export type DataSource = {
  readonly dataSourceArn?: string;
  readonly name?: string;
  readonly description?: string;
  readonly type?: DataSourceType;
  readonly serviceRoleArn?: string;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const DataSource = Schema.Struct({
  dataSourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(DataSourceType)),
  serviceRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dynamodbConfig: Schema.optionalKey(
    optionalRestJsonMember(DynamodbDataSourceConfig),
  ),
  lambdaConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaDataSourceConfig),
  ),
  elasticsearchConfig: Schema.optionalKey(
    optionalRestJsonMember(ElasticsearchDataSourceConfig),
  ),
  openSearchServiceConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenSearchServiceDataSourceConfig),
  ),
  httpConfig: Schema.optionalKey(optionalRestJsonMember(HttpDataSourceConfig)),
  relationalDatabaseConfig: Schema.optionalKey(
    optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
  ),
  eventBridgeConfig: Schema.optionalKey(
    optionalRestJsonMember(EventBridgeDataSourceConfig),
  ),
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(DataSourceLevelMetricsConfig),
  ),
}).annotate({ identifier: "DataSource" });

export type DomainNameConfig = {
  readonly domainName?: string;
  readonly description?: string;
  readonly certificateArn?: string;
  readonly appsyncDomainName?: string;
  readonly hostedZoneId?: string;
  readonly tags?: TagMap;
  readonly domainNameArn?: string;
};

export const DomainNameConfig = Schema.Struct({
  domainName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          }),
        ),
    ),
  ),
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  certificateArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
          }),
        ),
    ),
  ),
  appsyncDomainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  hostedZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DomainNameConfig" });

export type ConflictHandlerType = string;

export const ConflictHandlerType = Schema.String.annotate({
  identifier: "ConflictHandlerType",
});

export type ConflictDetectionType = string;

export const ConflictDetectionType = Schema.String.annotate({
  identifier: "ConflictDetectionType",
});

export type LambdaConflictHandlerConfig = {
  readonly lambdaConflictHandlerArn?: string;
};

export const LambdaConflictHandlerConfig = Schema.Struct({
  lambdaConflictHandlerArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "LambdaConflictHandlerConfig" });

export type SyncConfig = {
  readonly conflictHandler?: ConflictHandlerType;
  readonly conflictDetection?: ConflictDetectionType;
  readonly lambdaConflictHandlerConfig?: LambdaConflictHandlerConfig;
};

export const SyncConfig = Schema.Struct({
  conflictHandler: Schema.optionalKey(
    optionalRestJsonMember(ConflictHandlerType),
  ),
  conflictDetection: Schema.optionalKey(
    optionalRestJsonMember(ConflictDetectionType),
  ),
  lambdaConflictHandlerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaConflictHandlerConfig),
  ),
}).annotate({ identifier: "SyncConfig" });

export type RuntimeName = string;

export const RuntimeName = Schema.String.annotate({
  identifier: "RuntimeName",
});

export type AppSyncRuntime = {
  readonly name: RuntimeName;
  readonly runtimeVersion: string;
};

export const AppSyncRuntime = Schema.Struct({
  name: RuntimeName,
  runtimeVersion: Schema.String,
}).annotate({ identifier: "AppSyncRuntime" });

export type FunctionConfiguration = {
  readonly functionId?: string;
  readonly functionArn?: string;
  readonly name?: string;
  readonly description?: string;
  readonly dataSourceName?: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly functionVersion?: string;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
};

export const FunctionConfiguration = Schema.Struct({
  functionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  functionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dataSourceName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
}).annotate({ identifier: "FunctionConfiguration" });

export type FieldLogLevel = string;

export const FieldLogLevel = Schema.String.annotate({
  identifier: "FieldLogLevel",
});

export type LogConfig = {
  readonly fieldLogLevel: FieldLogLevel;
  readonly cloudWatchLogsRoleArn: string;
  readonly excludeVerboseContent?: boolean;
};

export const LogConfig = Schema.Struct({
  fieldLogLevel: FieldLogLevel,
  cloudWatchLogsRoleArn: Schema.String,
  excludeVerboseContent: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "LogConfig" });

export type DefaultAction = string;

export const DefaultAction = Schema.String.annotate({
  identifier: "DefaultAction",
});

export type UserPoolConfig = {
  readonly userPoolId: string;
  readonly awsRegion: string;
  readonly defaultAction: DefaultAction;
  readonly appIdClientRegex?: string;
};

export const UserPoolConfig = Schema.Struct({
  userPoolId: Schema.String,
  awsRegion: Schema.String,
  defaultAction: DefaultAction,
  appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "UserPoolConfig" });

export type CognitoUserPoolConfig = {
  readonly userPoolId: string;
  readonly awsRegion: string;
  readonly appIdClientRegex?: string;
};

export const CognitoUserPoolConfig = Schema.Struct({
  userPoolId: Schema.String,
  awsRegion: Schema.String,
  appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "CognitoUserPoolConfig" });

export type AdditionalAuthenticationProvider = {
  readonly authenticationType?: AuthenticationType;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly userPoolConfig?: CognitoUserPoolConfig;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
};

export const AdditionalAuthenticationProvider = Schema.Struct({
  authenticationType: Schema.optionalKey(
    optionalRestJsonMember(AuthenticationType),
  ),
  openIDConnectConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenIDConnectConfig),
  ),
  userPoolConfig: Schema.optionalKey(
    optionalRestJsonMember(CognitoUserPoolConfig),
  ),
  lambdaAuthorizerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaAuthorizerConfig),
  ),
}).annotate({ identifier: "AdditionalAuthenticationProvider" });

export type GraphQLApiType = string;

export const GraphQLApiType = Schema.String.annotate({
  identifier: "GraphQLApiType",
});

export type GraphQLApiVisibility = string;

export const GraphQLApiVisibility = Schema.String.annotate({
  identifier: "GraphQLApiVisibility",
});

export type GraphQLApiIntrospectionConfig = string;

export const GraphQLApiIntrospectionConfig = Schema.String.annotate({
  identifier: "GraphQLApiIntrospectionConfig",
});

export type ResolverLevelMetricsBehavior = string;

export const ResolverLevelMetricsBehavior = Schema.String.annotate({
  identifier: "ResolverLevelMetricsBehavior",
});

export type DataSourceLevelMetricsBehavior = string;

export const DataSourceLevelMetricsBehavior = Schema.String.annotate({
  identifier: "DataSourceLevelMetricsBehavior",
});

export type OperationLevelMetricsConfig = string;

export const OperationLevelMetricsConfig = Schema.String.annotate({
  identifier: "OperationLevelMetricsConfig",
});

export type EnhancedMetricsConfig = {
  readonly resolverLevelMetricsBehavior: ResolverLevelMetricsBehavior;
  readonly dataSourceLevelMetricsBehavior: DataSourceLevelMetricsBehavior;
  readonly operationLevelMetricsConfig: OperationLevelMetricsConfig;
};

export const EnhancedMetricsConfig = Schema.Struct({
  resolverLevelMetricsBehavior: ResolverLevelMetricsBehavior,
  dataSourceLevelMetricsBehavior: DataSourceLevelMetricsBehavior,
  operationLevelMetricsConfig: OperationLevelMetricsConfig,
}).annotate({ identifier: "EnhancedMetricsConfig" });

export type GraphqlApi = {
  readonly name?: string;
  readonly apiId?: string;
  readonly authenticationType?: AuthenticationType;
  readonly logConfig?: LogConfig;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly arn?: string;
  readonly uris?: MapOfStringToString;
  readonly tags?: MapOfStringToString;
  readonly additionalAuthenticationProviders?: globalThis.ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: boolean;
  readonly wafWebAclArn?: string;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly dns?: MapOfStringToString;
  readonly visibility?: GraphQLApiVisibility;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: string;
  readonly owner?: string;
  readonly ownerContact?: string;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: number;
  readonly resolverCountLimit?: number;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const GraphqlApi = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  authenticationType: Schema.optionalKey(
    optionalRestJsonMember(AuthenticationType),
  ),
  logConfig: Schema.optionalKey(optionalRestJsonMember(LogConfig)),
  userPoolConfig: Schema.optionalKey(optionalRestJsonMember(UserPoolConfig)),
  openIDConnectConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenIDConnectConfig),
  ),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  uris: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  additionalAuthenticationProviders: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AdditionalAuthenticationProvider)),
  ),
  xrayEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  wafWebAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lambdaAuthorizerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaAuthorizerConfig),
  ),
  dns: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  visibility: Schema.optionalKey(optionalRestJsonMember(GraphQLApiVisibility)),
  apiType: Schema.optionalKey(optionalRestJsonMember(GraphQLApiType)),
  mergedApiExecutionRoleArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  owner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  introspectionConfig: Schema.optionalKey(
    optionalRestJsonMember(GraphQLApiIntrospectionConfig),
  ),
  queryDepthLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
    ),
  ),
  resolverCountLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
    ),
  ),
  enhancedMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(EnhancedMetricsConfig),
  ),
}).annotate({ identifier: "GraphqlApi" });

export type ResolverKind = string;

export const ResolverKind = Schema.String.annotate({
  identifier: "ResolverKind",
});

export type PipelineConfig = {
  readonly functions?: globalThis.ReadonlyArray<string>;
};

export const PipelineConfig = Schema.Struct({
  functions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "PipelineConfig" });

export type CachingConfig = {
  readonly ttl: number;
  readonly cachingKeys?: globalThis.ReadonlyArray<string>;
};

export const CachingConfig = Schema.Struct({
  ttl: Schema.Number.annotate({ default: 0 }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  cachingKeys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "CachingConfig" });

export type ResolverLevelMetricsConfig = string;

export const ResolverLevelMetricsConfig = Schema.String.annotate({
  identifier: "ResolverLevelMetricsConfig",
});

export type Resolver = {
  readonly typeName?: string;
  readonly fieldName?: string;
  readonly dataSourceName?: string;
  readonly resolverArn?: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const Resolver = Schema.Struct({
  typeName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  fieldName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  dataSourceName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  resolverArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  kind: Schema.optionalKey(optionalRestJsonMember(ResolverKind)),
  pipelineConfig: Schema.optionalKey(optionalRestJsonMember(PipelineConfig)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  cachingConfig: Schema.optionalKey(optionalRestJsonMember(CachingConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(ResolverLevelMetricsConfig),
  ),
}).annotate({ identifier: "Resolver" });

export type TypeDefinitionFormat = string;

export const TypeDefinitionFormat = Schema.String.annotate({
  identifier: "TypeDefinitionFormat",
});

export type Type = {
  readonly name?: string;
  readonly description?: string;
  readonly arn?: string;
  readonly definition?: string;
  readonly format?: TypeDefinitionFormat;
};

export const Type = Schema.Struct({
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  definition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  format: Schema.optionalKey(optionalRestJsonMember(TypeDefinitionFormat)),
}).annotate({ identifier: "Type" });

export type EvaluateCodeErrorDetail = {
  readonly message?: string;
  readonly codeErrors?: globalThis.ReadonlyArray<CodeError>;
};

export const EvaluateCodeErrorDetail = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  codeErrors: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CodeError)),
  ),
}).annotate({ identifier: "EvaluateCodeErrorDetail" });

export type ErrorDetail = { readonly message?: string };

export const ErrorDetail = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ErrorDetail" });

export type DataSourceIntrospectionStatus = string;

export const DataSourceIntrospectionStatus = Schema.String.annotate({
  identifier: "DataSourceIntrospectionStatus",
});

export type DataSourceIntrospectionModelFieldType = {
  readonly kind?: string;
  readonly name?: string;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly values?: globalThis.ReadonlyArray<string>;
};

export const DataSourceIntrospectionModelFieldType = Schema.Struct({
  kind: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.suspend(
        (): Schema.Codec<DataSourceIntrospectionModelFieldType, unknown> =>
          DataSourceIntrospectionModelFieldType,
      ),
    ),
  ),
  values: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "DataSourceIntrospectionModelFieldType" });

export type DataSourceIntrospectionModelField = {
  readonly name?: string;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly length?: number;
};

export const DataSourceIntrospectionModelField = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(
    optionalRestJsonMember(DataSourceIntrospectionModelFieldType),
  ),
  length: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "DataSourceIntrospectionModelField" });

export type DataSourceIntrospectionModelIndex = {
  readonly name?: string;
  readonly fields?: globalThis.ReadonlyArray<string>;
};

export const DataSourceIntrospectionModelIndex = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fields: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "DataSourceIntrospectionModelIndex" });

export type DataSourceIntrospectionModel = {
  readonly name?: string;
  readonly fields?: globalThis.ReadonlyArray<DataSourceIntrospectionModelField>;
  readonly primaryKey?: DataSourceIntrospectionModelIndex;
  readonly indexes?: globalThis.ReadonlyArray<DataSourceIntrospectionModelIndex>;
  readonly sdl?: string;
};

export const DataSourceIntrospectionModel = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fields: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DataSourceIntrospectionModelField)),
  ),
  primaryKey: Schema.optionalKey(
    optionalRestJsonMember(DataSourceIntrospectionModelIndex),
  ),
  indexes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DataSourceIntrospectionModelIndex)),
  ),
  sdl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DataSourceIntrospectionModel" });

export type DataSourceIntrospectionResult = {
  readonly models?: globalThis.ReadonlyArray<DataSourceIntrospectionModel>;
  readonly nextToken?: string;
};

export const DataSourceIntrospectionResult = Schema.Struct({
  models: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DataSourceIntrospectionModel)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "DataSourceIntrospectionResult" });

export type EnvironmentVariableMap = { readonly [x: string]: string };

export const EnvironmentVariableMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z]+\\w*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z]+\\w*$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EnvironmentVariableMap",
    }),
  );

export type OutputType = string;

export const OutputType = Schema.String.annotate({ identifier: "OutputType" });

export type SchemaStatus = string;

export const SchemaStatus = Schema.String.annotate({
  identifier: "SchemaStatus",
});

export type Ownership = string;

export const Ownership = Schema.String.annotate({ identifier: "Ownership" });

export type SourceApiAssociationSummary = {
  readonly associationId?: string;
  readonly associationArn?: string;
  readonly sourceApiId?: string;
  readonly sourceApiArn?: string;
  readonly mergedApiId?: string;
  readonly mergedApiArn?: string;
  readonly description?: string;
};

export const SourceApiAssociationSummary = Schema.Struct({
  associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  mergedApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  mergedApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "SourceApiAssociationSummary" });

export type RdsDataApiConfig = {
  readonly resourceArn: string;
  readonly secretArn: string;
  readonly databaseName: string;
};

export const RdsDataApiConfig = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z-]*:rds:[a-z0-9-]*:\\d{12}:cluster:[0-9A-Za-z_/-]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z-]*:rds:[a-z0-9-]*:\\d{12}:cluster:[0-9A-Za-z_/-]*$",
      }),
    ),
  secretArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z-]*:secretsmanager:[a-z0-9-]*:\\d{12}:secret:[0-9A-Za-z_/+=.@!-]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z-]*:secretsmanager:[a-z0-9-]*:\\d{12}:secret:[0-9A-Za-z_/+=.@!-]*$",
      }),
    ),
  databaseName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "RdsDataApiConfig" });

export type AssociateApiRequest = {
  readonly domainName: string;
  readonly apiId: string;
};

export const AssociateApiRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
  apiId: Schema.String,
});

export type AssociateApiResponseContent = {
  readonly apiAssociation?: ApiAssociation;
};

export const AssociateApiResponseContent = Schema.Struct({
  apiAssociation: Schema.optionalKey(optionalRestJsonMember(ApiAssociation)),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type BadRequestException = {
  readonly message?: string;
  readonly reason?: BadRequestReason;
  readonly detail?: BadRequestDetail;
};

export const BadRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  reason: Schema.optionalKey(optionalRestJsonMember(BadRequestReason)),
  detail: Schema.optionalKey(optionalRestJsonMember(BadRequestDetail)),
});

export type InternalFailureException = { readonly message?: string };

export const InternalFailureException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: string;
  readonly mergedApiIdentifier: string;
  readonly description?: string;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const AssociateMergedGraphqlApiRequest = Schema.Struct({
  sourceApiIdentifier: Schema.String,
  mergedApiIdentifier: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiAssociationConfig: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationConfig),
  ),
});

export type AssociateMergedGraphqlApiResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const AssociateMergedGraphqlApiResponseContent = Schema.Struct({
  sourceApiAssociation: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociation),
  ),
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UnauthorizedException = { readonly message?: string };

export const UnauthorizedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: string;
  readonly sourceApiIdentifier: string;
  readonly description?: string;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const AssociateSourceGraphqlApiRequest = Schema.Struct({
  mergedApiIdentifier: Schema.String,
  sourceApiIdentifier: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiAssociationConfig: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationConfig),
  ),
});

export type AssociateSourceGraphqlApiResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const AssociateSourceGraphqlApiResponseContent = Schema.Struct({
  sourceApiAssociation: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociation),
  ),
});

export type CreateApiRequest = {
  readonly name: string;
  readonly ownerContact?: string;
  readonly tags?: TagMap;
  readonly eventConfig: EventConfig;
};

export const CreateApiRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9_\\- ]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_\\- ]+$",
      }),
    ),
  ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  eventConfig: EventConfig,
});

export type CreateApiResponseContent = { readonly api?: Api };

export const CreateApiResponseContent = Schema.Struct({
  api: Schema.optionalKey(optionalRestJsonMember(Api)),
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateApiCacheRequest = {
  readonly apiId: string;
  readonly ttl: number;
  readonly transitEncryptionEnabled?: boolean;
  readonly atRestEncryptionEnabled?: boolean;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const CreateApiCacheRequest = Schema.Struct({
  apiId: Schema.String,
  ttl: Schema.Number.annotate({ default: 0 }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  transitEncryptionEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  atRestEncryptionEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  apiCachingBehavior: ApiCachingBehavior,
  type: ApiCacheType,
  healthMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(CacheHealthMetricsConfig),
  ),
});

export type CreateApiCacheResponseContent = { readonly apiCache?: ApiCache };

export const CreateApiCacheResponseContent = Schema.Struct({
  apiCache: Schema.optionalKey(optionalRestJsonMember(ApiCache)),
});

export type CreateApiKeyRequest = {
  readonly apiId: string;
  readonly description?: string;
  readonly expires?: number;
};

export const CreateApiKeyRequest = Schema.Struct({
  apiId: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  expires: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type CreateApiKeyResponseContent = { readonly apiKey?: ApiKey };

export const CreateApiKeyResponseContent = Schema.Struct({
  apiKey: Schema.optionalKey(optionalRestJsonMember(ApiKey)),
});

export type ApiKeyLimitExceededException = { readonly message?: string };

export const ApiKeyLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ApiKeyValidityOutOfBoundsException = { readonly message?: string };

export const ApiKeyValidityOutOfBoundsException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateChannelNamespaceRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly subscribeAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly codeHandlers?: string;
  readonly tags?: TagMap;
  readonly handlerConfigs?: HandlerConfigs;
};

export const CreateChannelNamespaceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      }),
    ),
  subscribeAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  publishAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  codeHandlers: Schema.optionalKey(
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
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  handlerConfigs: Schema.optionalKey(optionalRestJsonMember(HandlerConfigs)),
});

export type CreateChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};

export const CreateChannelNamespaceResponseContent = Schema.Struct({
  channelNamespace: Schema.optionalKey(
    optionalRestJsonMember(ChannelNamespace),
  ),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateDataSourceRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly description?: string;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: string;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const CreateDataSourceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: DataSourceType,
  serviceRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dynamodbConfig: Schema.optionalKey(
    optionalRestJsonMember(DynamodbDataSourceConfig),
  ),
  lambdaConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaDataSourceConfig),
  ),
  elasticsearchConfig: Schema.optionalKey(
    optionalRestJsonMember(ElasticsearchDataSourceConfig),
  ),
  openSearchServiceConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenSearchServiceDataSourceConfig),
  ),
  httpConfig: Schema.optionalKey(optionalRestJsonMember(HttpDataSourceConfig)),
  relationalDatabaseConfig: Schema.optionalKey(
    optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
  ),
  eventBridgeConfig: Schema.optionalKey(
    optionalRestJsonMember(EventBridgeDataSourceConfig),
  ),
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(DataSourceLevelMetricsConfig),
  ),
});

export type CreateDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const CreateDataSourceResponseContent = Schema.Struct({
  dataSource: Schema.optionalKey(optionalRestJsonMember(DataSource)),
});

export type CreateDomainNameRequest = {
  readonly domainName: string;
  readonly certificateArn: string;
  readonly description?: string;
  readonly tags?: TagMap;
};

export const CreateDomainNameRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
  certificateArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
      }),
    ),
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type CreateDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const CreateDomainNameResponseContent = Schema.Struct({
  domainNameConfig: Schema.optionalKey(
    optionalRestJsonMember(DomainNameConfig),
  ),
});

export type CreateFunctionRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly description?: string;
  readonly dataSourceName: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly functionVersion?: string;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
};

export const CreateFunctionRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dataSourceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
});

export type CreateFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const CreateFunctionResponseContent = Schema.Struct({
  functionConfiguration: Schema.optionalKey(
    optionalRestJsonMember(FunctionConfiguration),
  ),
});

export type CreateGraphqlApiRequest = {
  readonly name: string;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly tags?: TagMap;
  readonly additionalAuthenticationProviders?: globalThis.ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: boolean;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: string;
  readonly visibility?: GraphQLApiVisibility;
  readonly ownerContact?: string;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: number;
  readonly resolverCountLimit?: number;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const CreateGraphqlApiRequest = Schema.Struct({
  name: Schema.String,
  logConfig: Schema.optionalKey(optionalRestJsonMember(LogConfig)),
  authenticationType: AuthenticationType,
  userPoolConfig: Schema.optionalKey(optionalRestJsonMember(UserPoolConfig)),
  openIDConnectConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenIDConnectConfig),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  additionalAuthenticationProviders: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AdditionalAuthenticationProvider)),
  ),
  xrayEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  lambdaAuthorizerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaAuthorizerConfig),
  ),
  apiType: Schema.optionalKey(optionalRestJsonMember(GraphQLApiType)),
  mergedApiExecutionRoleArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  visibility: Schema.optionalKey(optionalRestJsonMember(GraphQLApiVisibility)),
  ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  introspectionConfig: Schema.optionalKey(
    optionalRestJsonMember(GraphQLApiIntrospectionConfig),
  ),
  queryDepthLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
    ),
  ),
  resolverCountLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
    ),
  ),
  enhancedMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(EnhancedMetricsConfig),
  ),
});

export type CreateGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const CreateGraphqlApiResponseContent = Schema.Struct({
  graphqlApi: Schema.optionalKey(optionalRestJsonMember(GraphqlApi)),
});

export type ApiLimitExceededException = { readonly message?: string };

export const ApiLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateResolverRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly fieldName: string;
  readonly dataSourceName?: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const CreateResolverRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  fieldName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  dataSourceName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  kind: Schema.optionalKey(optionalRestJsonMember(ResolverKind)),
  pipelineConfig: Schema.optionalKey(optionalRestJsonMember(PipelineConfig)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  cachingConfig: Schema.optionalKey(optionalRestJsonMember(CachingConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(ResolverLevelMetricsConfig),
  ),
});

export type CreateResolverResponseContent = { readonly resolver?: Resolver };

export const CreateResolverResponseContent = Schema.Struct({
  resolver: Schema.optionalKey(optionalRestJsonMember(Resolver)),
});

export type CreateTypeRequest = {
  readonly apiId: string;
  readonly definition: string;
  readonly format: TypeDefinitionFormat;
};

export const CreateTypeRequest = Schema.Struct({
  apiId: Schema.String,
  definition: Schema.String,
  format: TypeDefinitionFormat,
});

export type CreateTypeResponseContent = { readonly type?: Type };

export const CreateTypeResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(Type)),
});

export type DeleteApiRequest = { readonly apiId: string };

export const DeleteApiRequest = Schema.Struct({ apiId: Schema.String });

export type DeleteApiCacheRequest = { readonly apiId: string };

export const DeleteApiCacheRequest = Schema.Struct({ apiId: Schema.String });

export type DeleteApiKeyRequest = {
  readonly apiId: string;
  readonly id: string;
};

export const DeleteApiKeyRequest = Schema.Struct({
  apiId: Schema.String,
  id: Schema.String,
});

export type DeleteChannelNamespaceRequest = {
  readonly apiId: string;
  readonly name: string;
};

export const DeleteChannelNamespaceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      }),
    ),
});

export type DeleteDataSourceRequest = {
  readonly apiId: string;
  readonly name: string;
};

export const DeleteDataSourceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type DeleteDomainNameRequest = { readonly domainName: string };

export const DeleteDomainNameRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
});

export type DeleteFunctionRequest = {
  readonly apiId: string;
  readonly functionId: string;
};

export const DeleteFunctionRequest = Schema.Struct({
  apiId: Schema.String,
  functionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type DeleteGraphqlApiRequest = { readonly apiId: string };

export const DeleteGraphqlApiRequest = Schema.Struct({ apiId: Schema.String });

export type DeleteResolverRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly fieldName: string;
};

export const DeleteResolverRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  fieldName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type DeleteTypeRequest = {
  readonly apiId: string;
  readonly typeName: string;
};

export const DeleteTypeRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type DisassociateApiRequest = { readonly domainName: string };

export const DisassociateApiRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
});

export type DisassociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: string;
  readonly associationId: string;
};

export const DisassociateMergedGraphqlApiRequest = Schema.Struct({
  sourceApiIdentifier: Schema.String,
  associationId: Schema.String,
});

export type DisassociateMergedGraphqlApiResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const DisassociateMergedGraphqlApiResponseContent = Schema.Struct({
  sourceApiAssociationStatus: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationStatus),
  ),
});

export type DisassociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: string;
  readonly associationId: string;
};

export const DisassociateSourceGraphqlApiRequest = Schema.Struct({
  mergedApiIdentifier: Schema.String,
  associationId: Schema.String,
});

export type DisassociateSourceGraphqlApiResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const DisassociateSourceGraphqlApiResponseContent = Schema.Struct({
  sourceApiAssociationStatus: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationStatus),
  ),
});

export type EvaluateCodeRequest = {
  readonly runtime: AppSyncRuntime;
  readonly code: string;
  readonly context: string;
  readonly function?: string;
};

export const EvaluateCodeRequest = Schema.Struct({
  runtime: AppSyncRuntime,
  code: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(32768).annotate({
      expected: "a string with at most 32768 code points",
    }),
  ),
  context: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(28000).annotate({
        expected: "a string with at most 28000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  function: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type EvaluateCodeResponseContent = {
  readonly evaluationResult?: string;
  readonly error?: EvaluateCodeErrorDetail;
  readonly logs?: globalThis.ReadonlyArray<string>;
  readonly stash?: string;
  readonly outErrors?: string;
};

export const EvaluateCodeResponseContent = Schema.Struct({
  evaluationResult: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]*$",
          }),
        ),
    ),
  ),
  error: Schema.optionalKey(optionalRestJsonMember(EvaluateCodeErrorDetail)),
  logs: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Schema.String))),
  stash: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
    ),
  ),
  outErrors: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
    ),
  ),
});

export type EvaluateMappingTemplateRequest = {
  readonly template: string;
  readonly context: string;
};

export const EvaluateMappingTemplateRequest = Schema.Struct({
  template: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  context: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(28000).annotate({
        expected: "a string with at most 28000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
});

export type EvaluateMappingTemplateResponseContent = {
  readonly evaluationResult?: string;
  readonly error?: ErrorDetail;
  readonly logs?: globalThis.ReadonlyArray<string>;
  readonly stash?: string;
  readonly outErrors?: string;
};

export const EvaluateMappingTemplateResponseContent = Schema.Struct({
  evaluationResult: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]*$",
          }),
        ),
    ),
  ),
  error: Schema.optionalKey(optionalRestJsonMember(ErrorDetail)),
  logs: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Schema.String))),
  stash: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
    ),
  ),
  outErrors: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
    ),
  ),
});

export type FlushApiCacheRequest = { readonly apiId: string };

export const FlushApiCacheRequest = Schema.Struct({ apiId: Schema.String });

export type GetApiRequest = { readonly apiId: string };

export const GetApiRequest = Schema.Struct({ apiId: Schema.String });

export type GetApiResponseContent = { readonly api?: Api };

export const GetApiResponseContent = Schema.Struct({
  api: Schema.optionalKey(optionalRestJsonMember(Api)),
});

export type GetApiAssociationRequest = { readonly domainName: string };

export const GetApiAssociationRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
});

export type GetApiAssociationResponseContent = {
  readonly apiAssociation?: ApiAssociation;
};

export const GetApiAssociationResponseContent = Schema.Struct({
  apiAssociation: Schema.optionalKey(optionalRestJsonMember(ApiAssociation)),
});

export type GetApiCacheRequest = { readonly apiId: string };

export const GetApiCacheRequest = Schema.Struct({ apiId: Schema.String });

export type GetApiCacheResponseContent = { readonly apiCache?: ApiCache };

export const GetApiCacheResponseContent = Schema.Struct({
  apiCache: Schema.optionalKey(optionalRestJsonMember(ApiCache)),
});

export type GetChannelNamespaceRequest = {
  readonly apiId: string;
  readonly name: string;
};

export const GetChannelNamespaceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      }),
    ),
});

export type GetChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};

export const GetChannelNamespaceResponseContent = Schema.Struct({
  channelNamespace: Schema.optionalKey(
    optionalRestJsonMember(ChannelNamespace),
  ),
});

export type GetDataSourceRequest = {
  readonly apiId: string;
  readonly name: string;
};

export const GetDataSourceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type GetDataSourceResponseContent = { readonly dataSource?: DataSource };

export const GetDataSourceResponseContent = Schema.Struct({
  dataSource: Schema.optionalKey(optionalRestJsonMember(DataSource)),
});

export type GetDataSourceIntrospectionRequest = {
  readonly introspectionId: string;
  readonly includeModelsSDL?: boolean;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const GetDataSourceIntrospectionRequest = Schema.Struct({
  introspectionId: Schema.String,
  includeModelsSDL: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type GetDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: string;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: string;
  readonly introspectionResult?: DataSourceIntrospectionResult;
};

export const GetDataSourceIntrospectionResponseContent = Schema.Struct({
  introspectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  introspectionStatus: Schema.optionalKey(
    optionalRestJsonMember(DataSourceIntrospectionStatus),
  ),
  introspectionStatusDetail: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  introspectionResult: Schema.optionalKey(
    optionalRestJsonMember(DataSourceIntrospectionResult),
  ),
});

export type GetDomainNameRequest = { readonly domainName: string };

export const GetDomainNameRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
});

export type GetDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const GetDomainNameResponseContent = Schema.Struct({
  domainNameConfig: Schema.optionalKey(
    optionalRestJsonMember(DomainNameConfig),
  ),
});

export type GetFunctionRequest = {
  readonly apiId: string;
  readonly functionId: string;
};

export const GetFunctionRequest = Schema.Struct({
  apiId: Schema.String,
  functionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type GetFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const GetFunctionResponseContent = Schema.Struct({
  functionConfiguration: Schema.optionalKey(
    optionalRestJsonMember(FunctionConfiguration),
  ),
});

export type GetGraphqlApiRequest = { readonly apiId: string };

export const GetGraphqlApiRequest = Schema.Struct({ apiId: Schema.String });

export type GetGraphqlApiResponseContent = { readonly graphqlApi?: GraphqlApi };

export const GetGraphqlApiResponseContent = Schema.Struct({
  graphqlApi: Schema.optionalKey(optionalRestJsonMember(GraphqlApi)),
});

export type GetGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: string;
};

export const GetGraphqlApiEnvironmentVariablesRequest = Schema.Struct({
  apiId: Schema.String,
});

export type GetGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const GetGraphqlApiEnvironmentVariablesResponseContent = Schema.Struct({
  environmentVariables: Schema.optionalKey(
    optionalRestJsonMember(EnvironmentVariableMap),
  ),
});

export type GetIntrospectionSchemaRequest = {
  readonly apiId: string;
  readonly format: OutputType;
  readonly includeDirectives?: boolean;
};

export const GetIntrospectionSchemaRequest = Schema.Struct({
  apiId: Schema.String,
  format: OutputType,
  includeDirectives: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type GetIntrospectionSchemaResponse = {
  readonly schema?: globalThis.Uint8Array;
};

export const GetIntrospectionSchemaResponse = Schema.Struct({
  schema: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
});

export type GraphQLSchemaException = { readonly message?: string };

export const GraphQLSchemaException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetResolverRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly fieldName: string;
};

export const GetResolverRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  fieldName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
});

export type GetResolverResponseContent = { readonly resolver?: Resolver };

export const GetResolverResponseContent = Schema.Struct({
  resolver: Schema.optionalKey(optionalRestJsonMember(Resolver)),
});

export type GetSchemaCreationStatusRequest = { readonly apiId: string };

export const GetSchemaCreationStatusRequest = Schema.Struct({
  apiId: Schema.String,
});

export type GetSchemaCreationStatusResponseContent = {
  readonly status?: SchemaStatus;
  readonly details?: string;
};

export const GetSchemaCreationStatusResponseContent = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(SchemaStatus)),
  details: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetSourceApiAssociationRequest = {
  readonly mergedApiIdentifier: string;
  readonly associationId: string;
};

export const GetSourceApiAssociationRequest = Schema.Struct({
  mergedApiIdentifier: Schema.String,
  associationId: Schema.String,
});

export type GetSourceApiAssociationResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const GetSourceApiAssociationResponseContent = Schema.Struct({
  sourceApiAssociation: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociation),
  ),
});

export type GetTypeRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly format: TypeDefinitionFormat;
};

export const GetTypeRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  format: TypeDefinitionFormat,
});

export type GetTypeResponseContent = { readonly type?: Type };

export const GetTypeResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(Type)),
});

export type ListApiKeysRequest = {
  readonly apiId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListApiKeysRequest = Schema.Struct({
  apiId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListApiKeysResponseContent = {
  readonly apiKeys?: globalThis.ReadonlyArray<ApiKey>;
  readonly nextToken?: string;
};

export const ListApiKeysResponseContent = Schema.Struct({
  apiKeys: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiKey))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListApisRequest = {
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListApisRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListApisResponseContent = {
  readonly apis?: globalThis.ReadonlyArray<Api>;
  readonly nextToken?: string;
};

export const ListApisResponseContent = Schema.Struct({
  apis: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Api))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListChannelNamespacesRequest = {
  readonly apiId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListChannelNamespacesRequest = Schema.Struct({
  apiId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListChannelNamespacesResponseContent = {
  readonly channelNamespaces?: globalThis.ReadonlyArray<ChannelNamespace>;
  readonly nextToken?: string;
};

export const ListChannelNamespacesResponseContent = Schema.Struct({
  channelNamespaces: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ChannelNamespace)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListDataSourcesRequest = {
  readonly apiId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListDataSourcesRequest = Schema.Struct({
  apiId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListDataSourcesResponseContent = {
  readonly dataSources?: globalThis.ReadonlyArray<DataSource>;
  readonly nextToken?: string;
};

export const ListDataSourcesResponseContent = Schema.Struct({
  dataSources: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DataSource)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListDomainNamesRequest = {
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListDomainNamesRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListDomainNamesResponseContent = {
  readonly domainNameConfigs?: globalThis.ReadonlyArray<DomainNameConfig>;
  readonly nextToken?: string;
};

export const ListDomainNamesResponseContent = Schema.Struct({
  domainNameConfigs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DomainNameConfig)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListFunctionsRequest = {
  readonly apiId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListFunctionsRequest = Schema.Struct({
  apiId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListFunctionsResponseContent = {
  readonly functions?: globalThis.ReadonlyArray<FunctionConfiguration>;
  readonly nextToken?: string;
};

export const ListFunctionsResponseContent = Schema.Struct({
  functions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FunctionConfiguration)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListGraphqlApisRequest = {
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly apiType?: GraphQLApiType;
  readonly owner?: Ownership;
};

export const ListGraphqlApisRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
  apiType: Schema.optionalKey(optionalRestJsonMember(GraphQLApiType)),
  owner: Schema.optionalKey(optionalRestJsonMember(Ownership)),
});

export type ListGraphqlApisResponseContent = {
  readonly graphqlApis?: globalThis.ReadonlyArray<GraphqlApi>;
  readonly nextToken?: string;
};

export const ListGraphqlApisResponseContent = Schema.Struct({
  graphqlApis: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(GraphqlApi)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListResolversRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListResolversRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListResolversResponseContent = {
  readonly resolvers?: globalThis.ReadonlyArray<Resolver>;
  readonly nextToken?: string;
};

export const ListResolversResponseContent = Schema.Struct({
  resolvers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Resolver))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListResolversByFunctionRequest = {
  readonly apiId: string;
  readonly functionId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListResolversByFunctionRequest = Schema.Struct({
  apiId: Schema.String,
  functionId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListResolversByFunctionResponseContent = {
  readonly resolvers?: globalThis.ReadonlyArray<Resolver>;
  readonly nextToken?: string;
};

export const ListResolversByFunctionResponseContent = Schema.Struct({
  resolvers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Resolver))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListSourceApiAssociationsRequest = {
  readonly apiId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListSourceApiAssociationsRequest = Schema.Struct({
  apiId: Schema.String,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListSourceApiAssociationsResponseContent = {
  readonly sourceApiAssociationSummaries?: globalThis.ReadonlyArray<SourceApiAssociationSummary>;
  readonly nextToken?: string;
};

export const ListSourceApiAssociationsResponseContent = Schema.Struct({
  sourceApiAssociationSummaries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(SourceApiAssociationSummary)),
  ),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinCodePoints(70).annotate({
      expected: "a string with at least 70 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
      }),
    ),
});

export type ListTagsForResourceResponseContent = {
  readonly tags?: MapOfStringToString;
};

export const ListTagsForResourceResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
});

export type ListTypesRequest = {
  readonly apiId: string;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListTypesRequest = Schema.Struct({
  apiId: Schema.String,
  format: TypeDefinitionFormat,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListTypesResponseContent = {
  readonly types?: globalThis.ReadonlyArray<Type>;
  readonly nextToken?: string;
};

export const ListTypesResponseContent = Schema.Struct({
  types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Type))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type ListTypesByAssociationRequest = {
  readonly mergedApiIdentifier: string;
  readonly associationId: string;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListTypesByAssociationRequest = Schema.Struct({
  mergedApiIdentifier: Schema.String,
  associationId: Schema.String,
  format: TypeDefinitionFormat,
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
    ),
  ),
});

export type ListTypesByAssociationResponseContent = {
  readonly types?: globalThis.ReadonlyArray<Type>;
  readonly nextToken?: string;
};

export const ListTypesByAssociationResponseContent = Schema.Struct({
  types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Type))),
  nextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\S]+$",
          }),
        ),
    ),
  ),
});

export type PutGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: string;
  readonly environmentVariables: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesRequest = Schema.Struct({
  apiId: Schema.String,
  environmentVariables: EnvironmentVariableMap,
});

export type PutGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesResponseContent = Schema.Struct({
  environmentVariables: Schema.optionalKey(
    optionalRestJsonMember(EnvironmentVariableMap),
  ),
});

export type StartDataSourceIntrospectionRequest = {
  readonly rdsDataApiConfig?: RdsDataApiConfig;
};

export const StartDataSourceIntrospectionRequest = Schema.Struct({
  rdsDataApiConfig: Schema.optionalKey(
    optionalRestJsonMember(RdsDataApiConfig),
  ),
});

export type StartDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: string;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: string;
};

export const StartDataSourceIntrospectionResponseContent = Schema.Struct({
  introspectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  introspectionStatus: Schema.optionalKey(
    optionalRestJsonMember(DataSourceIntrospectionStatus),
  ),
  introspectionStatusDetail: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type StartSchemaCreationRequest = {
  readonly apiId: string;
  readonly definition: string;
};

export const StartSchemaCreationRequest = Schema.Struct({
  apiId: Schema.String,
  definition: Schema.String.annotate({ contentEncoding: "byte" }),
});

export type StartSchemaCreationResponseContent = {
  readonly status?: SchemaStatus;
};

export const StartSchemaCreationResponseContent = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(SchemaStatus)),
});

export type StartSchemaMergeRequest = {
  readonly associationId: string;
  readonly mergedApiIdentifier: string;
};

export const StartSchemaMergeRequest = Schema.Struct({
  associationId: Schema.String,
  mergedApiIdentifier: Schema.String,
});

export type StartSchemaMergeResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const StartSchemaMergeResponseContent = Schema.Struct({
  sourceApiAssociationStatus: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationStatus),
  ),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: TagMap;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinCodePoints(70).annotate({
      expected: "a string with at least 70 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
      }),
    ),
  tags: TagMap,
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinCodePoints(70).annotate({
      expected: "a string with at least 70 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
      }),
    ),
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(?!aws:)[ a-zA-Z+-=._:/]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UpdateApiRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly ownerContact?: string;
  readonly eventConfig: EventConfig;
};

export const UpdateApiRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9_\\- ]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_\\- ]+$",
      }),
    ),
  ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  eventConfig: EventConfig,
});

export type UpdateApiResponseContent = { readonly api?: Api };

export const UpdateApiResponseContent = Schema.Struct({
  api: Schema.optionalKey(optionalRestJsonMember(Api)),
});

export type UpdateApiCacheRequest = {
  readonly apiId: string;
  readonly ttl: number;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const UpdateApiCacheRequest = Schema.Struct({
  apiId: Schema.String,
  ttl: Schema.Number.annotate({ default: 0 }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  apiCachingBehavior: ApiCachingBehavior,
  type: ApiCacheType,
  healthMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(CacheHealthMetricsConfig),
  ),
});

export type UpdateApiCacheResponseContent = { readonly apiCache?: ApiCache };

export const UpdateApiCacheResponseContent = Schema.Struct({
  apiCache: Schema.optionalKey(optionalRestJsonMember(ApiCache)),
});

export type UpdateApiKeyRequest = {
  readonly apiId: string;
  readonly id: string;
  readonly description?: string;
  readonly expires?: number;
};

export const UpdateApiKeyRequest = Schema.Struct({
  apiId: Schema.String,
  id: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  expires: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type UpdateApiKeyResponseContent = { readonly apiKey?: ApiKey };

export const UpdateApiKeyResponseContent = Schema.Struct({
  apiKey: Schema.optionalKey(optionalRestJsonMember(ApiKey)),
});

export type UpdateChannelNamespaceRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly subscribeAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: globalThis.ReadonlyArray<AuthMode>;
  readonly codeHandlers?: string;
  readonly handlerConfigs?: HandlerConfigs;
};

export const UpdateChannelNamespaceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      }),
    ),
  subscribeAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  publishAuthModes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AuthMode)),
  ),
  codeHandlers: Schema.optionalKey(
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
  handlerConfigs: Schema.optionalKey(optionalRestJsonMember(HandlerConfigs)),
});

export type UpdateChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};

export const UpdateChannelNamespaceResponseContent = Schema.Struct({
  channelNamespace: Schema.optionalKey(
    optionalRestJsonMember(ChannelNamespace),
  ),
});

export type UpdateDataSourceRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly description?: string;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: string;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const UpdateDataSourceRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: DataSourceType,
  serviceRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  dynamodbConfig: Schema.optionalKey(
    optionalRestJsonMember(DynamodbDataSourceConfig),
  ),
  lambdaConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaDataSourceConfig),
  ),
  elasticsearchConfig: Schema.optionalKey(
    optionalRestJsonMember(ElasticsearchDataSourceConfig),
  ),
  openSearchServiceConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenSearchServiceDataSourceConfig),
  ),
  httpConfig: Schema.optionalKey(optionalRestJsonMember(HttpDataSourceConfig)),
  relationalDatabaseConfig: Schema.optionalKey(
    optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
  ),
  eventBridgeConfig: Schema.optionalKey(
    optionalRestJsonMember(EventBridgeDataSourceConfig),
  ),
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(DataSourceLevelMetricsConfig),
  ),
});

export type UpdateDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const UpdateDataSourceResponseContent = Schema.Struct({
  dataSource: Schema.optionalKey(optionalRestJsonMember(DataSource)),
});

export type UpdateDomainNameRequest = {
  readonly domainName: string;
  readonly description?: string;
};

export const UpdateDomainNameRequest = Schema.Struct({
  domainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      }),
    ),
  description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
});

export type UpdateDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const UpdateDomainNameResponseContent = Schema.Struct({
  domainNameConfig: Schema.optionalKey(
    optionalRestJsonMember(DomainNameConfig),
  ),
});

export type UpdateFunctionRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly description?: string;
  readonly functionId: string;
  readonly dataSourceName: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly functionVersion?: string;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
};

export const UpdateFunctionRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  functionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  dataSourceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
});

export type UpdateFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const UpdateFunctionResponseContent = Schema.Struct({
  functionConfiguration: Schema.optionalKey(
    optionalRestJsonMember(FunctionConfiguration),
  ),
});

export type UpdateGraphqlApiRequest = {
  readonly apiId: string;
  readonly name: string;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly additionalAuthenticationProviders?: globalThis.ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: boolean;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly mergedApiExecutionRoleArn?: string;
  readonly ownerContact?: string;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: number;
  readonly resolverCountLimit?: number;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const UpdateGraphqlApiRequest = Schema.Struct({
  apiId: Schema.String,
  name: Schema.String,
  logConfig: Schema.optionalKey(optionalRestJsonMember(LogConfig)),
  authenticationType: AuthenticationType,
  userPoolConfig: Schema.optionalKey(optionalRestJsonMember(UserPoolConfig)),
  openIDConnectConfig: Schema.optionalKey(
    optionalRestJsonMember(OpenIDConnectConfig),
  ),
  additionalAuthenticationProviders: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AdditionalAuthenticationProvider)),
  ),
  xrayEnabled: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  lambdaAuthorizerConfig: Schema.optionalKey(
    optionalRestJsonMember(LambdaAuthorizerConfig),
  ),
  mergedApiExecutionRoleArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  introspectionConfig: Schema.optionalKey(
    optionalRestJsonMember(GraphQLApiIntrospectionConfig),
  ),
  queryDepthLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
    ),
  ),
  resolverCountLimit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
    ),
  ),
  enhancedMetricsConfig: Schema.optionalKey(
    optionalRestJsonMember(EnhancedMetricsConfig),
  ),
});

export type UpdateGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const UpdateGraphqlApiResponseContent = Schema.Struct({
  graphqlApi: Schema.optionalKey(optionalRestJsonMember(GraphqlApi)),
});

export type UpdateResolverRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly fieldName: string;
  readonly dataSourceName?: string;
  readonly requestMappingTemplate?: string;
  readonly responseMappingTemplate?: string;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: number;
  readonly runtime?: AppSyncRuntime;
  readonly code?: string;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const UpdateResolverRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  fieldName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  dataSourceName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
          }),
        ),
    ),
  ),
  requestMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  responseMappingTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  kind: Schema.optionalKey(optionalRestJsonMember(ResolverKind)),
  pipelineConfig: Schema.optionalKey(optionalRestJsonMember(PipelineConfig)),
  syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
  cachingConfig: Schema.optionalKey(optionalRestJsonMember(CachingConfig)),
  maxBatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
    ),
  ),
  runtime: Schema.optionalKey(optionalRestJsonMember(AppSyncRuntime)),
  code: Schema.optionalKey(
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
  metricsConfig: Schema.optionalKey(
    optionalRestJsonMember(ResolverLevelMetricsConfig),
  ),
});

export type UpdateResolverResponseContent = { readonly resolver?: Resolver };

export const UpdateResolverResponseContent = Schema.Struct({
  resolver: Schema.optionalKey(optionalRestJsonMember(Resolver)),
});

export type UpdateSourceApiAssociationRequest = {
  readonly associationId: string;
  readonly mergedApiIdentifier: string;
  readonly description?: string;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const UpdateSourceApiAssociationRequest = Schema.Struct({
  associationId: Schema.String,
  mergedApiIdentifier: Schema.String,
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceApiAssociationConfig: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociationConfig),
  ),
});

export type UpdateSourceApiAssociationResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const UpdateSourceApiAssociationResponseContent = Schema.Struct({
  sourceApiAssociation: Schema.optionalKey(
    optionalRestJsonMember(SourceApiAssociation),
  ),
});

export type UpdateTypeRequest = {
  readonly apiId: string;
  readonly typeName: string;
  readonly definition?: string;
  readonly format: TypeDefinitionFormat;
};

export const UpdateTypeRequest = Schema.Struct({
  apiId: Schema.String,
  typeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[_A-Za-z][_0-9A-Za-z]*$",
      }),
    ),
  definition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  format: TypeDefinitionFormat,
});

export type UpdateTypeResponseContent = { readonly type?: Type };

export const UpdateTypeResponseContent = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(Type)),
});
