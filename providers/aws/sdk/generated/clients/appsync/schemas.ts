// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\- ]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\- \\.]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]+\\w*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:rds:[a-z0-9-]*:\\d{12}:cluster:[0-9A-Za-z_/-]*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:secretsmanager:[a-z0-9-]*:\\d{12}:secret:[0-9A-Za-z_/+=.@!-]*$",
      "u",
    ),
  ),
);

export const AssociateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern,
    ),
    apiId: Schema_String,
  }),
);

export type AssociateApiRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly apiId: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalFailureException = AccessDeniedException;

export type InternalFailureException = {
  readonly message?: typeof Schema_String.Type;
};

export const NotFoundException = AccessDeniedException;

export type NotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException = {
  readonly message?: typeof Schema_String.Type;
};

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    expires: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateApiKeyRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly expires?: typeof Schema_Number.Type;
};

export const ApiKeyLimitExceededException = AccessDeniedException;

export type ApiKeyLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ApiKeyValidityOutOfBoundsException = AccessDeniedException;

export type ApiKeyValidityOutOfBoundsException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ApiLimitExceededException = AccessDeniedException;

export type ApiLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
  }),
);

export type DeleteApiRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const DeleteApiCacheRequest = DeleteApiRequest;

export type DeleteApiCacheRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const DeleteApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    id: Schema_String,
  }),
);

export type DeleteApiKeyRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DeleteChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiId: Schema_String,
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_3,
      ),
    }),
);

export type DeleteChannelNamespaceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
  }),
);

export type DeleteDataSourceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const DeleteDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern,
    ),
  }),
);

export type DeleteDomainNameRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    functionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
  }),
);

export type DeleteFunctionRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly functionId: typeof Schema_String.Type;
};

export const DeleteGraphqlApiRequest = DeleteApiRequest;

export type DeleteGraphqlApiRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const DeleteResolverRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    fieldName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
  }),
);

export type DeleteResolverRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly fieldName: typeof Schema_String.Type;
};

export const DeleteTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
  }),
);

export type DeleteTypeRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
};

export const DisassociateApiRequest = DeleteDomainNameRequest;

export type DisassociateApiRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const DisassociateMergedGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceApiIdentifier: Schema_String,
      associationId: Schema_String,
    }),
  );

export type DisassociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const DisassociateSourceGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mergedApiIdentifier: Schema_String,
      associationId: Schema_String,
    }),
  );

export type DisassociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const EvaluateMappingTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      template: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(65536),
        schemaPattern_7,
      ),
      context: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(28000),
        schemaPattern_7,
      ),
    }),
);

export type EvaluateMappingTemplateRequest = {
  readonly template: typeof Schema_String.Type;
  readonly context: typeof Schema_String.Type;
};

export const FlushApiCacheRequest = DeleteApiRequest;

export type FlushApiCacheRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetApiRequest = DeleteApiRequest;

export type GetApiRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetApiAssociationRequest = DeleteDomainNameRequest;

export type GetApiAssociationRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const GetApiCacheRequest = DeleteApiRequest;

export type GetApiCacheRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetChannelNamespaceRequest = DeleteChannelNamespaceRequest;

export type GetChannelNamespaceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetDataSourceRequest = DeleteDataSourceRequest;

export type GetDataSourceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetDataSourceIntrospectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      introspectionId: Schema_String,
      includeModelsSDL: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
  );

export type GetDataSourceIntrospectionRequest = {
  readonly introspectionId: typeof Schema_String.Type;
  readonly includeModelsSDL?: typeof Schema_Boolean.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetDomainNameRequest = DeleteDomainNameRequest;

export type GetDomainNameRequest = {
  readonly domainName: typeof Schema_String.Type;
};

export const GetFunctionRequest = DeleteFunctionRequest;

export type GetFunctionRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly functionId: typeof Schema_String.Type;
};

export const GetGraphqlApiRequest = DeleteApiRequest;

export type GetGraphqlApiRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetGraphqlApiEnvironmentVariablesRequest = DeleteApiRequest;

export type GetGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetIntrospectionSchemaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      schema: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
);

export type GetIntrospectionSchemaResponse = {
  readonly schema?: typeof Schema_Uint8Array.Type;
};

export const GraphQLSchemaException = AccessDeniedException;

export type GraphQLSchemaException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetResolverRequest = DeleteResolverRequest;

export type GetResolverRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly fieldName: typeof Schema_String.Type;
};

export const GetSchemaCreationStatusRequest = DeleteApiRequest;

export type GetSchemaCreationStatusRequest = {
  readonly apiId: typeof Schema_String.Type;
};

export const GetSourceApiAssociationRequest =
  DisassociateSourceGraphqlApiRequest;

export type GetSourceApiAssociationRequest = {
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const ListApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListApiKeysRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListApisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListApisRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListChannelNamespacesRequest = ListApiKeysRequest;

export type ListChannelNamespacesRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDataSourcesRequest = ListApiKeysRequest;

export type ListDataSourcesRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDomainNamesRequest = ListApisRequest;

export type ListDomainNamesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFunctionsRequest = ListApiKeysRequest;

export type ListFunctionsRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListResolversRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String,
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListResolversRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListResolversByFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiId: Schema_String,
      functionId: Schema_String,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
);

export type ListResolversByFunctionRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly functionId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSourceApiAssociationsRequest = ListApiKeysRequest;

export type ListSourceApiAssociationsRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(75),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const StartSchemaCreationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    definition: Schema_String,
  }),
);

export type StartSchemaCreationRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
};

export const StartSchemaMergeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: Schema_String,
    mergedApiIdentifier: Schema_String,
  }),
);

export type StartSchemaMergeRequest = {
  readonly associationId: typeof Schema_String.Type;
  readonly mergedApiIdentifier: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(75),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    id: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    expires: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type UpdateApiKeyRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly expires?: typeof Schema_Number.Type;
};

export const UpdateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateDomainNameRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const BadRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BadRequestReason" }),
);

export type BadRequestReason = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ApiCachingBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiCachingBehavior" }),
);

export type ApiCachingBehavior = typeof Schema_String.Type;

export const ApiCacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiCacheType" }),
);

export type ApiCacheType = typeof Schema_String.Type;

export const CacheHealthMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CacheHealthMetricsConfig" }),
);

export type CacheHealthMetricsConfig = typeof Schema_String.Type;

export const ApiKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    expires: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    deletes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ApiKey" }),
);

export type ApiKey = {
  readonly id?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly expires?: typeof Schema_Number.Type;
  readonly deletes?: typeof Schema_Number.Type;
};

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof Schema_String.Type;

export const LambdaDataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lambdaFunctionArn: Schema_String,
  }).annotate({ identifier: "LambdaDataSourceConfig" }),
);

export type LambdaDataSourceConfig = {
  readonly lambdaFunctionArn: typeof Schema_String.Type;
};

export const ElasticsearchDataSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: Schema_String,
      awsRegion: Schema_String,
    }).annotate({ identifier: "ElasticsearchDataSourceConfig" }),
);

export type ElasticsearchDataSourceConfig = {
  readonly endpoint: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
};

export const OpenSearchServiceDataSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpoint: Schema_String,
      awsRegion: Schema_String,
    }).annotate({ identifier: "OpenSearchServiceDataSourceConfig" }),
  );

export type OpenSearchServiceDataSourceConfig = {
  readonly endpoint: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
};

export const EventBridgeDataSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventBusArn: Schema_String,
    }).annotate({ identifier: "EventBridgeDataSourceConfig" }),
);

export type EventBridgeDataSourceConfig = {
  readonly eventBusArn: typeof Schema_String.Type;
};

export const DataSourceLevelMetricsConfig = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataSourceLevelMetricsConfig" }),
);

export type DataSourceLevelMetricsConfig = typeof Schema_String.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof Schema_String.Type;

export const OpenIDConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuer: Schema_String,
    clientId: optionalKey(optionalRestJsonMember(Schema_String)),
    iatTTL: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    authTTL: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "OpenIDConnectConfig" }),
);

export type OpenIDConnectConfig = {
  readonly issuer: typeof Schema_String.Type;
  readonly clientId?: typeof Schema_String.Type;
  readonly iatTTL?: typeof Schema_Number.Type;
  readonly authTTL?: typeof Schema_Number.Type;
};

export const LambdaAuthorizerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizerResultTtlInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    authorizerUri: Schema_String,
    identityValidationExpression: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "LambdaAuthorizerConfig" }),
);

export type LambdaAuthorizerConfig = {
  readonly authorizerResultTtlInSeconds?: typeof Schema_Number.Type;
  readonly authorizerUri: typeof Schema_String.Type;
  readonly identityValidationExpression?: typeof Schema_String.Type;
};

export const GraphQLApiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GraphQLApiType" }),
);

export type GraphQLApiType = typeof Schema_String.Type;

export const GraphQLApiVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GraphQLApiVisibility" }),
);

export type GraphQLApiVisibility = typeof Schema_String.Type;

export const GraphQLApiIntrospectionConfig = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GraphQLApiIntrospectionConfig" }),
);

export type GraphQLApiIntrospectionConfig = typeof Schema_String.Type;

export const ResolverKind = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolverKind" }),
);

export type ResolverKind = typeof Schema_String.Type;

export const PipelineConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functions: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "PipelineConfig" }),
);

export type PipelineConfig = {
  readonly functions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CachingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ttl: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    cachingKeys: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "CachingConfig" }),
);

export type CachingConfig = {
  readonly ttl: typeof Schema_Number.Type;
  readonly cachingKeys?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ResolverLevelMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolverLevelMetricsConfig" }),
);

export type ResolverLevelMetricsConfig = typeof Schema_String.Type;

export const TypeDefinitionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TypeDefinitionFormat" }),
);

export type TypeDefinitionFormat = typeof Schema_String.Type;

export const SourceApiAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceApiAssociationStatus" }),
);

export type SourceApiAssociationStatus = typeof Schema_String.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = {
  readonly message?: typeof Schema_String.Type;
};

export const DataSourceIntrospectionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataSourceIntrospectionStatus" }),
);

export type DataSourceIntrospectionStatus = typeof Schema_String.Type;

export const EnvironmentVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "EnvironmentVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariableMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const OutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputType" }),
);

export type OutputType = typeof Schema_String.Type;

export const SchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaStatus" }),
);

export type SchemaStatus = typeof Schema_String.Type;

export const Ownership = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ownership" }),
);

export type Ownership = typeof Schema_String.Type;

export const SourceApiAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      associationId: optionalKey(optionalRestJsonMember(Schema_String)),
      associationArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceApiId: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceApiArn: optionalKey(optionalRestJsonMember(Schema_String)),
      mergedApiId: optionalKey(optionalRestJsonMember(Schema_String)),
      mergedApiArn: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SourceApiAssociationSummary" }),
);

export type SourceApiAssociationSummary = {
  readonly associationId?: typeof Schema_String.Type;
  readonly associationArn?: typeof Schema_String.Type;
  readonly sourceApiId?: typeof Schema_String.Type;
  readonly sourceApiArn?: typeof Schema_String.Type;
  readonly mergedApiId?: typeof Schema_String.Type;
  readonly mergedApiArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const MapOfStringToString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfStringToString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToString = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RdsDataApiConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    secretArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    databaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "RdsDataApiConfig" }),
);

export type RdsDataApiConfig = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
};

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = typeof Schema_String.Type;

export const MergeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MergeType" }),
);

export type MergeType = typeof Schema_String.Type;

export const ApiCacheStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiCacheStatus" }),
);

export type ApiCacheStatus = typeof Schema_String.Type;

export const DeltaSyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseTableTTL: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    deltaSyncTableName: optionalKey(optionalRestJsonMember(Schema_String)),
    deltaSyncTableTTL: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DeltaSyncConfig" }),
);

export type DeltaSyncConfig = {
  readonly baseTableTTL?: typeof Schema_Number.Type;
  readonly deltaSyncTableName?: typeof Schema_String.Type;
  readonly deltaSyncTableTTL?: typeof Schema_Number.Type;
};

export const RelationalDatabaseSourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RelationalDatabaseSourceType" }),
);

export type RelationalDatabaseSourceType = typeof Schema_String.Type;

export const RdsHttpEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    databaseName: optionalKey(optionalRestJsonMember(Schema_String)),
    schema: optionalKey(optionalRestJsonMember(Schema_String)),
    awsSecretStoreArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsHttpEndpointConfig" }),
);

export type RdsHttpEndpointConfig = {
  readonly awsRegion?: typeof Schema_String.Type;
  readonly dbClusterIdentifier?: typeof Schema_String.Type;
  readonly databaseName?: typeof Schema_String.Type;
  readonly schema?: typeof Schema_String.Type;
  readonly awsSecretStoreArn?: typeof Schema_String.Type;
};

export const ConflictHandlerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictHandlerType" }),
);

export type ConflictHandlerType = typeof Schema_String.Type;

export const ConflictDetectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictDetectionType" }),
);

export type ConflictDetectionType = typeof Schema_String.Type;

export const LambdaConflictHandlerConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lambdaConflictHandlerArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "LambdaConflictHandlerConfig" }),
);

export type LambdaConflictHandlerConfig = {
  readonly lambdaConflictHandlerArn?: typeof Schema_String.Type;
};

export const RuntimeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeName" }),
);

export type RuntimeName = typeof Schema_String.Type;

export const FieldLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldLogLevel" }),
);

export type FieldLogLevel = typeof Schema_String.Type;

export const DefaultAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultAction" }),
);

export type DefaultAction = typeof Schema_String.Type;

export const CognitoUserPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userPoolId: Schema_String,
    awsRegion: Schema_String,
    appIdClientRegex: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CognitoUserPoolConfig" }),
);

export type CognitoUserPoolConfig = {
  readonly userPoolId: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
  readonly appIdClientRegex?: typeof Schema_String.Type;
};

export const ResolverLevelMetricsBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResolverLevelMetricsBehavior" }),
);

export type ResolverLevelMetricsBehavior = typeof Schema_String.Type;

export const DataSourceLevelMetricsBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DataSourceLevelMetricsBehavior" }),
);

export type DataSourceLevelMetricsBehavior = typeof Schema_String.Type;

export const OperationLevelMetricsConfig = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OperationLevelMetricsConfig" }),
);

export type OperationLevelMetricsConfig = typeof Schema_String.Type;

export const CodeErrorLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    line: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    column: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    span: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CodeErrorLocation" }),
);

export type CodeErrorLocation = {
  readonly line?: typeof Schema_Number.Type;
  readonly column?: typeof Schema_Number.Type;
  readonly span?: typeof Schema_Number.Type;
};

export const CognitoConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userPoolId: Schema_String,
    awsRegion: Schema_String,
    appIdClientRegex: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CognitoConfig" }),
);

export type CognitoConfig = {
  readonly userPoolId: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
  readonly appIdClientRegex?: typeof Schema_String.Type;
};

export const EventLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventLogLevel" }),
);

export type EventLogLevel = typeof Schema_String.Type;

export const HandlerBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HandlerBehavior" }),
);

export type HandlerBehavior = typeof Schema_String.Type;

export const AuthorizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorizationType" }),
);

export type AuthorizationType = typeof Schema_String.Type;

export const AwsIamConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signingRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    signingServiceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AwsIamConfig" }),
);

export type AwsIamConfig = {
  readonly signingRegion?: typeof Schema_String.Type;
  readonly signingServiceName?: typeof Schema_String.Type;
};

export const DataSourceIntrospectionModelIndex =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      fields: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "DataSourceIntrospectionModelIndex" }),
  );

export type DataSourceIntrospectionModelIndex = {
  readonly name?: typeof Schema_String.Type;
  readonly fields?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataSourceIntrospectionModelFieldType: Codec<DataSourceIntrospectionModelFieldType> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kind: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<DataSourceIntrospectionModelFieldType> =>
              DataSourceIntrospectionModelFieldType,
          ),
        ),
      ),
      values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "DataSourceIntrospectionModelFieldType" }),
  );

export type DataSourceIntrospectionModelFieldType = {
  readonly kind?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const InvokeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvokeType" }),
);

export type InvokeType = typeof Schema_String.Type;

export const CreateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern,
    ),
    certificateArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainNameRequest = {
  readonly domainName: typeof Schema_String.Type;
  readonly certificateArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(75),
      schemaPattern_9,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateApiCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    ttl: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    transitEncryptionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    atRestEncryptionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    apiCachingBehavior: ApiCachingBehavior,
    type: ApiCacheType,
    healthMetricsConfig: optionalKey(
      optionalRestJsonMember(CacheHealthMetricsConfig),
    ),
  }),
);

export type CreateApiCacheRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly ttl: typeof Schema_Number.Type;
  readonly transitEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly atRestEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const UpdateApiCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    ttl: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    apiCachingBehavior: ApiCachingBehavior,
    type: ApiCacheType,
    healthMetricsConfig: optionalKey(
      optionalRestJsonMember(CacheHealthMetricsConfig),
    ),
  }),
);

export type UpdateApiCacheRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly ttl: typeof Schema_Number.Type;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const CreateApiKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiKey: optionalKey(optionalRestJsonMember(ApiKey)),
    }),
);

export type CreateApiKeyResponseContent = {
  readonly apiKey?: ApiKey;
};

export const ListApiKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKeys: optionalKey(optionalRestJsonMember(Schema_Array(ApiKey))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListApiKeysResponseContent = {
  readonly apiKeys?: ReadonlyArray<ApiKey>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateApiKeyResponseContent = CreateApiKeyResponseContent;

export type UpdateApiKeyResponseContent = {
  readonly apiKey?: ApiKey;
};

export const AuthMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authType: AuthenticationType,
  }).annotate({ identifier: "AuthMode" }),
);

export type AuthMode = {
  readonly authType: AuthenticationType;
};

export const CreateTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    definition: Schema_String,
    format: TypeDefinitionFormat,
  }),
);

export type CreateTypeRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly format: TypeDefinitionFormat;
};

export const GetTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    format: TypeDefinitionFormat,
  }),
);

export type GetTypeRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly format: TypeDefinitionFormat;
};

export const ListTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    format: TypeDefinitionFormat,
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListTypesRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTypesByAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mergedApiIdentifier: Schema_String,
      associationId: Schema_String,
      format: TypeDefinitionFormat,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
);

export type ListTypesByAssociationRequest = {
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const UpdateTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    definition: optionalKey(optionalRestJsonMember(Schema_String)),
    format: TypeDefinitionFormat,
  }),
);

export type UpdateTypeRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly definition?: typeof Schema_String.Type;
  readonly format: TypeDefinitionFormat;
};

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    definition: optionalKey(optionalRestJsonMember(Schema_String)),
    format: optionalKey(optionalRestJsonMember(TypeDefinitionFormat)),
  }).annotate({ identifier: "Type" }),
);

export type Type = {
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly definition?: typeof Schema_String.Type;
  readonly format?: TypeDefinitionFormat;
};

export const DisassociateMergedGraphqlApiResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceApiAssociationStatus: optionalKey(
        optionalRestJsonMember(SourceApiAssociationStatus),
      ),
    }),
  );

export type DisassociateMergedGraphqlApiResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const DisassociateSourceGraphqlApiResponseContent =
  DisassociateMergedGraphqlApiResponseContent;

export type DisassociateSourceGraphqlApiResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const StartSchemaMergeResponseContent =
  DisassociateMergedGraphqlApiResponseContent;

export type StartSchemaMergeResponseContent = {
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
};

export const EvaluateMappingTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      evaluationResult: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(65536),
            schemaPattern_7,
          ),
        ),
      ),
      error: optionalKey(optionalRestJsonMember(ErrorDetail)),
      logs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      stash: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      outErrors: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type EvaluateMappingTemplateResponseContent = {
  readonly evaluationResult?: typeof Schema_String.Type;
  readonly error?: ErrorDetail;
  readonly logs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stash?: typeof Schema_String.Type;
  readonly outErrors?: typeof Schema_String.Type;
};

export const StartDataSourceIntrospectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      introspectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      introspectionStatus: optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionStatus),
      ),
      introspectionStatusDetail: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type StartDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: typeof Schema_String.Type;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: typeof Schema_String.Type;
};

export const GetGraphqlApiEnvironmentVariablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariableMap),
      ),
    }),
  );

export type GetGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apiId: Schema_String,
      environmentVariables: EnvironmentVariableMap,
    }),
  );

export type PutGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly environmentVariables: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesResponseContent =
  GetGraphqlApiEnvironmentVariablesResponseContent;

export type PutGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const GetIntrospectionSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiId: Schema_String,
      format: OutputType,
      includeDirectives: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type GetIntrospectionSchemaRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly format: OutputType;
  readonly includeDirectives?: typeof Schema_Boolean.Type;
};

export const GetSchemaCreationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(SchemaStatus)),
      details: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSchemaCreationStatusResponseContent = {
  readonly status?: SchemaStatus;
  readonly details?: typeof Schema_String.Type;
};

export const StartSchemaCreationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(SchemaStatus)),
    }),
  );

export type StartSchemaCreationResponseContent = {
  readonly status?: SchemaStatus;
};

export const ListGraphqlApisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    apiType: optionalKey(optionalRestJsonMember(GraphQLApiType)),
    owner: optionalKey(optionalRestJsonMember(Ownership)),
  }),
);

export type ListGraphqlApisRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly apiType?: GraphQLApiType;
  readonly owner?: Ownership;
};

export const ListSourceApiAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceApiAssociationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(SourceApiAssociationSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListSourceApiAssociationsResponseContent = {
  readonly sourceApiAssociationSummaries?: ReadonlyArray<SourceApiAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: MapOfStringToString;
};

export const DomainNameConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    appsyncDomainName: optionalKey(optionalRestJsonMember(Schema_String)),
    hostedZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    domainNameArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainNameConfig" }),
);

export type DomainNameConfig = {
  readonly domainName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly certificateArn?: typeof Schema_String.Type;
  readonly appsyncDomainName?: typeof Schema_String.Type;
  readonly hostedZoneId?: typeof Schema_String.Type;
  readonly tags?: MapOfStringToString;
  readonly domainNameArn?: typeof Schema_String.Type;
};

export const StartDataSourceIntrospectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rdsDataApiConfig: optionalKey(optionalRestJsonMember(RdsDataApiConfig)),
    }),
  );

export type StartDataSourceIntrospectionRequest = {
  readonly rdsDataApiConfig?: RdsDataApiConfig;
};

export const ApiAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern,
        ),
      ),
    ),
    apiId: optionalKey(optionalRestJsonMember(Schema_String)),
    associationStatus: optionalKey(optionalRestJsonMember(AssociationStatus)),
    deploymentDetail: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApiAssociation" }),
);

export type ApiAssociation = {
  readonly domainName?: typeof Schema_String.Type;
  readonly apiId?: typeof Schema_String.Type;
  readonly associationStatus?: AssociationStatus;
  readonly deploymentDetail?: typeof Schema_String.Type;
};

export const SourceApiAssociationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mergeType: optionalKey(optionalRestJsonMember(MergeType)),
  }).annotate({ identifier: "SourceApiAssociationConfig" }),
);

export type SourceApiAssociationConfig = {
  readonly mergeType?: MergeType;
};

export const ApiCache = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ttl: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    apiCachingBehavior: optionalKey(optionalRestJsonMember(ApiCachingBehavior)),
    transitEncryptionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    atRestEncryptionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    type: optionalKey(optionalRestJsonMember(ApiCacheType)),
    status: optionalKey(optionalRestJsonMember(ApiCacheStatus)),
    healthMetricsConfig: optionalKey(
      optionalRestJsonMember(CacheHealthMetricsConfig),
    ),
  }).annotate({ identifier: "ApiCache" }),
);

export type ApiCache = {
  readonly ttl?: typeof Schema_Number.Type;
  readonly apiCachingBehavior?: ApiCachingBehavior;
  readonly transitEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly atRestEncryptionEnabled?: typeof Schema_Boolean.Type;
  readonly type?: ApiCacheType;
  readonly status?: ApiCacheStatus;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const DynamodbDataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableName: Schema_String,
    awsRegion: Schema_String,
    useCallerCredentials: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    deltaSyncConfig: optionalKey(optionalRestJsonMember(DeltaSyncConfig)),
    versioned: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DynamodbDataSourceConfig" }),
);

export type DynamodbDataSourceConfig = {
  readonly tableName: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
  readonly useCallerCredentials?: typeof Schema_Boolean.Type;
  readonly deltaSyncConfig?: DeltaSyncConfig;
  readonly versioned?: typeof Schema_Boolean.Type;
};

export const RelationalDatabaseDataSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationalDatabaseSourceType: optionalKey(
        optionalRestJsonMember(RelationalDatabaseSourceType),
      ),
      rdsHttpEndpointConfig: optionalKey(
        optionalRestJsonMember(RdsHttpEndpointConfig),
      ),
    }).annotate({ identifier: "RelationalDatabaseDataSourceConfig" }),
  );

export type RelationalDatabaseDataSourceConfig = {
  readonly relationalDatabaseSourceType?: RelationalDatabaseSourceType;
  readonly rdsHttpEndpointConfig?: RdsHttpEndpointConfig;
};

export const SyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    conflictHandler: optionalKey(optionalRestJsonMember(ConflictHandlerType)),
    conflictDetection: optionalKey(
      optionalRestJsonMember(ConflictDetectionType),
    ),
    lambdaConflictHandlerConfig: optionalKey(
      optionalRestJsonMember(LambdaConflictHandlerConfig),
    ),
  }).annotate({ identifier: "SyncConfig" }),
);

export type SyncConfig = {
  readonly conflictHandler?: ConflictHandlerType;
  readonly conflictDetection?: ConflictDetectionType;
  readonly lambdaConflictHandlerConfig?: LambdaConflictHandlerConfig;
};

export const AppSyncRuntime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RuntimeName,
    runtimeVersion: Schema_String,
  }).annotate({ identifier: "AppSyncRuntime" }),
);

export type AppSyncRuntime = {
  readonly name: RuntimeName;
  readonly runtimeVersion: typeof Schema_String.Type;
};

export const LogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldLogLevel: FieldLogLevel,
    cloudWatchLogsRoleArn: Schema_String,
    excludeVerboseContent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "LogConfig" }),
);

export type LogConfig = {
  readonly fieldLogLevel: FieldLogLevel;
  readonly cloudWatchLogsRoleArn: typeof Schema_String.Type;
  readonly excludeVerboseContent?: typeof Schema_Boolean.Type;
};

export const UserPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userPoolId: Schema_String,
    awsRegion: Schema_String,
    defaultAction: DefaultAction,
    appIdClientRegex: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserPoolConfig" }),
);

export type UserPoolConfig = {
  readonly userPoolId: typeof Schema_String.Type;
  readonly awsRegion: typeof Schema_String.Type;
  readonly defaultAction: DefaultAction;
  readonly appIdClientRegex?: typeof Schema_String.Type;
};

export const AdditionalAuthenticationProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authenticationType: optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      openIDConnectConfig: optionalKey(
        optionalRestJsonMember(OpenIDConnectConfig),
      ),
      userPoolConfig: optionalKey(
        optionalRestJsonMember(CognitoUserPoolConfig),
      ),
      lambdaAuthorizerConfig: optionalKey(
        optionalRestJsonMember(LambdaAuthorizerConfig),
      ),
    }).annotate({ identifier: "AdditionalAuthenticationProvider" }),
  );

export type AdditionalAuthenticationProvider = {
  readonly authenticationType?: AuthenticationType;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly userPoolConfig?: CognitoUserPoolConfig;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
};

export const EnhancedMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resolverLevelMetricsBehavior: ResolverLevelMetricsBehavior,
    dataSourceLevelMetricsBehavior: DataSourceLevelMetricsBehavior,
    operationLevelMetricsConfig: OperationLevelMetricsConfig,
  }).annotate({ identifier: "EnhancedMetricsConfig" }),
);

export type EnhancedMetricsConfig = {
  readonly resolverLevelMetricsBehavior: ResolverLevelMetricsBehavior;
  readonly dataSourceLevelMetricsBehavior: DataSourceLevelMetricsBehavior;
  readonly operationLevelMetricsConfig: OperationLevelMetricsConfig;
};

export const CodeError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorType: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    location: optionalKey(optionalRestJsonMember(CodeErrorLocation)),
  }).annotate({ identifier: "CodeError" }),
);

export type CodeError = {
  readonly errorType?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
  readonly location?: CodeErrorLocation;
};

export const AuthProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authType: AuthenticationType,
    cognitoConfig: optionalKey(optionalRestJsonMember(CognitoConfig)),
    openIDConnectConfig: optionalKey(
      optionalRestJsonMember(OpenIDConnectConfig),
    ),
    lambdaAuthorizerConfig: optionalKey(
      optionalRestJsonMember(LambdaAuthorizerConfig),
    ),
  }).annotate({ identifier: "AuthProvider" }),
);

export type AuthProvider = {
  readonly authType: AuthenticationType;
  readonly cognitoConfig?: CognitoConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
};

export const EventLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logLevel: EventLogLevel,
    cloudWatchLogsRoleArn: Schema_String,
  }).annotate({ identifier: "EventLogConfig" }),
);

export type EventLogConfig = {
  readonly logLevel: EventLogLevel;
  readonly cloudWatchLogsRoleArn: typeof Schema_String.Type;
};

export const AuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationType: AuthorizationType,
    awsIamConfig: optionalKey(optionalRestJsonMember(AwsIamConfig)),
  }).annotate({ identifier: "AuthorizationConfig" }),
);

export type AuthorizationConfig = {
  readonly authorizationType: AuthorizationType;
  readonly awsIamConfig?: AwsIamConfig;
};

export const DataSourceIntrospectionModelField =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionModelFieldType),
      ),
      length: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DataSourceIntrospectionModelField" }),
  );

export type DataSourceIntrospectionModelField = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly length?: typeof Schema_Number.Type;
};

export const LambdaConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    invokeType: optionalKey(optionalRestJsonMember(InvokeType)),
  }).annotate({ identifier: "LambdaConfig" }),
);

export type LambdaConfig = {
  readonly invokeType?: InvokeType;
};

export const CreateTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(Type)),
  }),
);

export type CreateTypeResponseContent = {
  readonly type?: Type;
};

export const GetTypeResponseContent = CreateTypeResponseContent;

export type GetTypeResponseContent = {
  readonly type?: Type;
};

export const ListTypesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    types: optionalKey(optionalRestJsonMember(Schema_Array(Type))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListTypesResponseContent = {
  readonly types?: ReadonlyArray<Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTypesByAssociationResponseContent = ListTypesResponseContent;

export type ListTypesByAssociationResponseContent = {
  readonly types?: ReadonlyArray<Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateTypeResponseContent = CreateTypeResponseContent;

export type UpdateTypeResponseContent = {
  readonly type?: Type;
};

export const CreateDomainNameResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainNameConfig: optionalKey(optionalRestJsonMember(DomainNameConfig)),
    }),
);

export type CreateDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const GetDomainNameResponseContent = CreateDomainNameResponseContent;

export type GetDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const ListDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainNameConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainNameConfig)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListDomainNamesResponseContent = {
  readonly domainNameConfigs?: ReadonlyArray<DomainNameConfig>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateDomainNameResponseContent = CreateDomainNameResponseContent;

export type UpdateDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const AssociateApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiAssociation: optionalKey(optionalRestJsonMember(ApiAssociation)),
    }),
);

export type AssociateApiResponseContent = {
  readonly apiAssociation?: ApiAssociation;
};

export const GetApiAssociationResponseContent = AssociateApiResponseContent;

export type GetApiAssociationResponseContent = {
  readonly apiAssociation?: ApiAssociation;
};

export const AssociateMergedGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceApiIdentifier: Schema_String,
      mergedApiIdentifier: Schema_String,
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceApiAssociationConfig: optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type AssociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: typeof Schema_String.Type;
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const AssociateSourceGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mergedApiIdentifier: Schema_String,
      sourceApiIdentifier: Schema_String,
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceApiAssociationConfig: optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type AssociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly sourceApiIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const UpdateSourceApiAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associationId: Schema_String,
      mergedApiIdentifier: Schema_String,
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceApiAssociationConfig: optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type UpdateSourceApiAssociationRequest = {
  readonly associationId: typeof Schema_String.Type;
  readonly mergedApiIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const SourceApiAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: optionalKey(optionalRestJsonMember(Schema_String)),
    associationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceApiId: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceApiArn: optionalKey(optionalRestJsonMember(Schema_String)),
    mergedApiArn: optionalKey(optionalRestJsonMember(Schema_String)),
    mergedApiId: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceApiAssociationConfig: optionalKey(
      optionalRestJsonMember(SourceApiAssociationConfig),
    ),
    sourceApiAssociationStatus: optionalKey(
      optionalRestJsonMember(SourceApiAssociationStatus),
    ),
    sourceApiAssociationStatusDetail: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    lastSuccessfulMergeDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SourceApiAssociation" }),
);

export type SourceApiAssociation = {
  readonly associationId?: typeof Schema_String.Type;
  readonly associationArn?: typeof Schema_String.Type;
  readonly sourceApiId?: typeof Schema_String.Type;
  readonly sourceApiArn?: typeof Schema_String.Type;
  readonly mergedApiArn?: typeof Schema_String.Type;
  readonly mergedApiId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
  readonly sourceApiAssociationStatusDetail?: typeof Schema_String.Type;
  readonly lastSuccessfulMergeDate?: typeof Schema_Number.Type;
};

export const CreateApiCacheResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiCache: optionalKey(optionalRestJsonMember(ApiCache)),
    }),
);

export type CreateApiCacheResponseContent = {
  readonly apiCache?: ApiCache;
};

export const GetApiCacheResponseContent = CreateApiCacheResponseContent;

export type GetApiCacheResponseContent = {
  readonly apiCache?: ApiCache;
};

export const UpdateApiCacheResponseContent = CreateApiCacheResponseContent;

export type UpdateApiCacheResponseContent = {
  readonly apiCache?: ApiCache;
};

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    dataSourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    requestMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    syncConfig: optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    runtime: optionalKey(optionalRestJsonMember(AppSyncRuntime)),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }),
);

export type CreateFunctionRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dataSourceName: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly functionVersion?: typeof Schema_String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
};

export const CreateResolverRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    typeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    fieldName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    dataSourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    requestMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    kind: optionalKey(optionalRestJsonMember(ResolverKind)),
    pipelineConfig: optionalKey(optionalRestJsonMember(PipelineConfig)),
    syncConfig: optionalKey(optionalRestJsonMember(SyncConfig)),
    cachingConfig: optionalKey(optionalRestJsonMember(CachingConfig)),
    maxBatchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    runtime: optionalKey(optionalRestJsonMember(AppSyncRuntime)),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
    metricsConfig: optionalKey(
      optionalRestJsonMember(ResolverLevelMetricsConfig),
    ),
  }),
);

export type CreateResolverRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly fieldName: typeof Schema_String.Type;
  readonly dataSourceName?: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const EvaluateCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtime: AppSyncRuntime,
    code: Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
    context: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(28000),
      schemaPattern_7,
    ),
    function: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type EvaluateCodeRequest = {
  readonly runtime: AppSyncRuntime;
  readonly code: typeof Schema_String.Type;
  readonly context: typeof Schema_String.Type;
  readonly function?: typeof Schema_String.Type;
};

export const UpdateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    functionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    dataSourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    requestMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    syncConfig: optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    runtime: optionalKey(optionalRestJsonMember(AppSyncRuntime)),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }),
);

export type UpdateFunctionRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly functionId: typeof Schema_String.Type;
  readonly dataSourceName: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly functionVersion?: typeof Schema_String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
};

export const UpdateResolverRequest = CreateResolverRequest;

export type UpdateResolverRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly fieldName: typeof Schema_String.Type;
  readonly dataSourceName?: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const FunctionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionId: optionalKey(optionalRestJsonMember(Schema_String)),
    functionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    dataSourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    requestMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    syncConfig: optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    runtime: optionalKey(optionalRestJsonMember(AppSyncRuntime)),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }).annotate({ identifier: "FunctionConfiguration" }),
);

export type FunctionConfiguration = {
  readonly functionId?: typeof Schema_String.Type;
  readonly functionArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dataSourceName?: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly functionVersion?: typeof Schema_String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
};

export const Resolver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    typeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    fieldName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    dataSourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    resolverArn: optionalKey(optionalRestJsonMember(Schema_String)),
    requestMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_6,
        ),
      ),
    ),
    kind: optionalKey(optionalRestJsonMember(ResolverKind)),
    pipelineConfig: optionalKey(optionalRestJsonMember(PipelineConfig)),
    syncConfig: optionalKey(optionalRestJsonMember(SyncConfig)),
    cachingConfig: optionalKey(optionalRestJsonMember(CachingConfig)),
    maxBatchSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    runtime: optionalKey(optionalRestJsonMember(AppSyncRuntime)),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
    metricsConfig: optionalKey(
      optionalRestJsonMember(ResolverLevelMetricsConfig),
    ),
  }).annotate({ identifier: "Resolver" }),
);

export type Resolver = {
  readonly typeName?: typeof Schema_String.Type;
  readonly fieldName?: typeof Schema_String.Type;
  readonly dataSourceName?: typeof Schema_String.Type;
  readonly resolverArn?: typeof Schema_String.Type;
  readonly requestMappingTemplate?: typeof Schema_String.Type;
  readonly responseMappingTemplate?: typeof Schema_String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema_Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema_String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const CreateGraphqlApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    logConfig: optionalKey(optionalRestJsonMember(LogConfig)),
    authenticationType: AuthenticationType,
    userPoolConfig: optionalKey(optionalRestJsonMember(UserPoolConfig)),
    openIDConnectConfig: optionalKey(
      optionalRestJsonMember(OpenIDConnectConfig),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    additionalAuthenticationProviders: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalAuthenticationProvider)),
    ),
    xrayEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    lambdaAuthorizerConfig: optionalKey(
      optionalRestJsonMember(LambdaAuthorizerConfig),
    ),
    apiType: optionalKey(optionalRestJsonMember(GraphQLApiType)),
    mergedApiExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    visibility: optionalKey(optionalRestJsonMember(GraphQLApiVisibility)),
    ownerContact: optionalKey(optionalRestJsonMember(Schema_String)),
    introspectionConfig: optionalKey(
      optionalRestJsonMember(GraphQLApiIntrospectionConfig),
    ),
    queryDepthLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }),
);

export type CreateGraphqlApiRequest = {
  readonly name: typeof Schema_String.Type;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly tags?: TagMap;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema_Boolean.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: typeof Schema_String.Type;
  readonly visibility?: GraphQLApiVisibility;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema_Number.Type;
  readonly resolverCountLimit?: typeof Schema_Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const UpdateGraphqlApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String,
    logConfig: optionalKey(optionalRestJsonMember(LogConfig)),
    authenticationType: AuthenticationType,
    userPoolConfig: optionalKey(optionalRestJsonMember(UserPoolConfig)),
    openIDConnectConfig: optionalKey(
      optionalRestJsonMember(OpenIDConnectConfig),
    ),
    additionalAuthenticationProviders: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalAuthenticationProvider)),
    ),
    xrayEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    lambdaAuthorizerConfig: optionalKey(
      optionalRestJsonMember(LambdaAuthorizerConfig),
    ),
    mergedApiExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ownerContact: optionalKey(optionalRestJsonMember(Schema_String)),
    introspectionConfig: optionalKey(
      optionalRestJsonMember(GraphQLApiIntrospectionConfig),
    ),
    queryDepthLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }),
);

export type UpdateGraphqlApiRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema_Boolean.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly mergedApiExecutionRoleArn?: typeof Schema_String.Type;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema_Number.Type;
  readonly resolverCountLimit?: typeof Schema_Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const GraphqlApi = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    apiId: optionalKey(optionalRestJsonMember(Schema_String)),
    authenticationType: optionalKey(optionalRestJsonMember(AuthenticationType)),
    logConfig: optionalKey(optionalRestJsonMember(LogConfig)),
    userPoolConfig: optionalKey(optionalRestJsonMember(UserPoolConfig)),
    openIDConnectConfig: optionalKey(
      optionalRestJsonMember(OpenIDConnectConfig),
    ),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    uris: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    additionalAuthenticationProviders: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalAuthenticationProvider)),
    ),
    xrayEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    wafWebAclArn: optionalKey(optionalRestJsonMember(Schema_String)),
    lambdaAuthorizerConfig: optionalKey(
      optionalRestJsonMember(LambdaAuthorizerConfig),
    ),
    dns: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    visibility: optionalKey(optionalRestJsonMember(GraphQLApiVisibility)),
    apiType: optionalKey(optionalRestJsonMember(GraphQLApiType)),
    mergedApiExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    owner: optionalKey(optionalRestJsonMember(Schema_String)),
    ownerContact: optionalKey(optionalRestJsonMember(Schema_String)),
    introspectionConfig: optionalKey(
      optionalRestJsonMember(GraphQLApiIntrospectionConfig),
    ),
    queryDepthLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }).annotate({ identifier: "GraphqlApi" }),
);

export type GraphqlApi = {
  readonly name?: typeof Schema_String.Type;
  readonly apiId?: typeof Schema_String.Type;
  readonly authenticationType?: AuthenticationType;
  readonly logConfig?: LogConfig;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly arn?: typeof Schema_String.Type;
  readonly uris?: MapOfStringToString;
  readonly tags?: MapOfStringToString;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema_Boolean.Type;
  readonly wafWebAclArn?: typeof Schema_String.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly dns?: MapOfStringToString;
  readonly visibility?: GraphQLApiVisibility;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: typeof Schema_String.Type;
  readonly owner?: typeof Schema_String.Type;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema_Number.Type;
  readonly resolverCountLimit?: typeof Schema_Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const BadRequestDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeErrors: optionalKey(optionalRestJsonMember(Schema_Array(CodeError))),
  }).annotate({ identifier: "BadRequestDetail" }),
);

export type BadRequestDetail = {
  readonly codeErrors?: ReadonlyArray<CodeError>;
};

export const EvaluateCodeErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    codeErrors: optionalKey(optionalRestJsonMember(Schema_Array(CodeError))),
  }).annotate({ identifier: "EvaluateCodeErrorDetail" }),
);

export type EvaluateCodeErrorDetail = {
  readonly message?: typeof Schema_String.Type;
  readonly codeErrors?: ReadonlyArray<CodeError>;
};

export const EventConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authProviders: Schema_Array(AuthProvider),
    connectionAuthModes: Schema_Array(AuthMode),
    defaultPublishAuthModes: Schema_Array(AuthMode),
    defaultSubscribeAuthModes: Schema_Array(AuthMode),
    logConfig: optionalKey(optionalRestJsonMember(EventLogConfig)),
  }).annotate({ identifier: "EventConfig" }),
);

export type EventConfig = {
  readonly authProviders: ReadonlyArray<AuthProvider>;
  readonly connectionAuthModes: ReadonlyArray<AuthMode>;
  readonly defaultPublishAuthModes: ReadonlyArray<AuthMode>;
  readonly defaultSubscribeAuthModes: ReadonlyArray<AuthMode>;
  readonly logConfig?: EventLogConfig;
};

export const HttpDataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizationConfig: optionalKey(
      optionalRestJsonMember(AuthorizationConfig),
    ),
  }).annotate({ identifier: "HttpDataSourceConfig" }),
);

export type HttpDataSourceConfig = {
  readonly endpoint?: typeof Schema_String.Type;
  readonly authorizationConfig?: AuthorizationConfig;
};

export const DataSourceIntrospectionModel = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      fields: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceIntrospectionModelField)),
      ),
      primaryKey: optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionModelIndex),
      ),
      indexes: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceIntrospectionModelIndex)),
      ),
      sdl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DataSourceIntrospectionModel" }),
);

export type DataSourceIntrospectionModel = {
  readonly name?: typeof Schema_String.Type;
  readonly fields?: ReadonlyArray<DataSourceIntrospectionModelField>;
  readonly primaryKey?: DataSourceIntrospectionModelIndex;
  readonly indexes?: ReadonlyArray<DataSourceIntrospectionModelIndex>;
  readonly sdl?: typeof Schema_String.Type;
};

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceName: Schema_String,
    lambdaConfig: optionalKey(optionalRestJsonMember(LambdaConfig)),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = {
  readonly dataSourceName: typeof Schema_String.Type;
  readonly lambdaConfig?: LambdaConfig;
};

export const AssociateMergedGraphqlApiResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceApiAssociation: optionalKey(
        optionalRestJsonMember(SourceApiAssociation),
      ),
    }),
  );

export type AssociateMergedGraphqlApiResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const AssociateSourceGraphqlApiResponseContent =
  AssociateMergedGraphqlApiResponseContent;

export type AssociateSourceGraphqlApiResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const GetSourceApiAssociationResponseContent =
  AssociateMergedGraphqlApiResponseContent;

export type GetSourceApiAssociationResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const UpdateSourceApiAssociationResponseContent =
  AssociateMergedGraphqlApiResponseContent;

export type UpdateSourceApiAssociationResponseContent = {
  readonly sourceApiAssociation?: SourceApiAssociation;
};

export const CreateFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functionConfiguration: optionalKey(
        optionalRestJsonMember(FunctionConfiguration),
      ),
    }),
);

export type CreateFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const GetFunctionResponseContent = CreateFunctionResponseContent;

export type GetFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functions: optionalKey(
        optionalRestJsonMember(Schema_Array(FunctionConfiguration)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListFunctionsResponseContent = {
  readonly functions?: ReadonlyArray<FunctionConfiguration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateFunctionResponseContent = CreateFunctionResponseContent;

export type UpdateFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const CreateResolverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resolver: optionalKey(optionalRestJsonMember(Resolver)),
    }),
);

export type CreateResolverResponseContent = {
  readonly resolver?: Resolver;
};

export const GetResolverResponseContent = CreateResolverResponseContent;

export type GetResolverResponseContent = {
  readonly resolver?: Resolver;
};

export const ListResolversResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resolvers: optionalKey(optionalRestJsonMember(Schema_Array(Resolver))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListResolversResponseContent = {
  readonly resolvers?: ReadonlyArray<Resolver>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListResolversByFunctionResponseContent =
  ListResolversResponseContent;

export type ListResolversByFunctionResponseContent = {
  readonly resolvers?: ReadonlyArray<Resolver>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateResolverResponseContent = CreateResolverResponseContent;

export type UpdateResolverResponseContent = {
  readonly resolver?: Resolver;
};

export const CreateGraphqlApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphqlApi: optionalKey(optionalRestJsonMember(GraphqlApi)),
    }),
);

export type CreateGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const GetGraphqlApiResponseContent = CreateGraphqlApiResponseContent;

export type GetGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const ListGraphqlApisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      graphqlApis: optionalKey(
        optionalRestJsonMember(Schema_Array(GraphqlApi)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListGraphqlApisResponseContent = {
  readonly graphqlApis?: ReadonlyArray<GraphqlApi>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateGraphqlApiResponseContent = CreateGraphqlApiResponseContent;

export type UpdateGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: optionalKey(optionalRestJsonMember(BadRequestReason)),
    detail: optionalKey(optionalRestJsonMember(BadRequestDetail)),
  }),
);

export type BadRequestException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: BadRequestReason;
  readonly detail?: BadRequestDetail;
};

export const EvaluateCodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      evaluationResult: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(65536),
            schemaPattern_7,
          ),
        ),
      ),
      error: optionalKey(optionalRestJsonMember(EvaluateCodeErrorDetail)),
      logs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      stash: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      outErrors: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type EvaluateCodeResponseContent = {
  readonly evaluationResult?: typeof Schema_String.Type;
  readonly error?: EvaluateCodeErrorDetail;
  readonly logs?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stash?: typeof Schema_String.Type;
  readonly outErrors?: typeof Schema_String.Type;
};

export const CreateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ownerContact: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    eventConfig: EventConfig,
  }),
);

export type CreateApiRequest = {
  readonly name: typeof Schema_String.Type;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly eventConfig: EventConfig;
};

export const UpdateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ownerContact: optionalKey(optionalRestJsonMember(Schema_String)),
    eventConfig: EventConfig,
  }),
);

export type UpdateApiRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly eventConfig: EventConfig;
};

export const Api = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ownerContact: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    dns: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    apiArn: optionalKey(optionalRestJsonMember(Schema_String)),
    created: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    xrayEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    wafWebAclArn: optionalKey(optionalRestJsonMember(Schema_String)),
    eventConfig: optionalKey(optionalRestJsonMember(EventConfig)),
  }).annotate({ identifier: "Api" }),
);

export type Api = {
  readonly apiId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly ownerContact?: typeof Schema_String.Type;
  readonly tags?: MapOfStringToString;
  readonly dns?: MapOfStringToString;
  readonly apiArn?: typeof Schema_String.Type;
  readonly created?: typeof Schema_Number.Type;
  readonly xrayEnabled?: typeof Schema_Boolean.Type;
  readonly wafWebAclArn?: typeof Schema_String.Type;
  readonly eventConfig?: EventConfig;
};

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: Schema_String,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65536),
      schemaPattern_4,
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    type: DataSourceType,
    serviceRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    dynamodbConfig: optionalKey(
      optionalRestJsonMember(DynamodbDataSourceConfig),
    ),
    lambdaConfig: optionalKey(optionalRestJsonMember(LambdaDataSourceConfig)),
    elasticsearchConfig: optionalKey(
      optionalRestJsonMember(ElasticsearchDataSourceConfig),
    ),
    openSearchServiceConfig: optionalKey(
      optionalRestJsonMember(OpenSearchServiceDataSourceConfig),
    ),
    httpConfig: optionalKey(optionalRestJsonMember(HttpDataSourceConfig)),
    relationalDatabaseConfig: optionalKey(
      optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
    ),
    eventBridgeConfig: optionalKey(
      optionalRestJsonMember(EventBridgeDataSourceConfig),
    ),
    metricsConfig: optionalKey(
      optionalRestJsonMember(DataSourceLevelMetricsConfig),
    ),
  }),
);

export type CreateDataSourceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: typeof Schema_String.Type;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const UpdateDataSourceRequest = CreateDataSourceRequest;

export type UpdateDataSourceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: typeof Schema_String.Type;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(DataSourceType)),
    serviceRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    dynamodbConfig: optionalKey(
      optionalRestJsonMember(DynamodbDataSourceConfig),
    ),
    lambdaConfig: optionalKey(optionalRestJsonMember(LambdaDataSourceConfig)),
    elasticsearchConfig: optionalKey(
      optionalRestJsonMember(ElasticsearchDataSourceConfig),
    ),
    openSearchServiceConfig: optionalKey(
      optionalRestJsonMember(OpenSearchServiceDataSourceConfig),
    ),
    httpConfig: optionalKey(optionalRestJsonMember(HttpDataSourceConfig)),
    relationalDatabaseConfig: optionalKey(
      optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
    ),
    eventBridgeConfig: optionalKey(
      optionalRestJsonMember(EventBridgeDataSourceConfig),
    ),
    metricsConfig: optionalKey(
      optionalRestJsonMember(DataSourceLevelMetricsConfig),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly dataSourceArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: DataSourceType;
  readonly serviceRoleArn?: typeof Schema_String.Type;
  readonly dynamodbConfig?: DynamodbDataSourceConfig;
  readonly lambdaConfig?: LambdaDataSourceConfig;
  readonly elasticsearchConfig?: ElasticsearchDataSourceConfig;
  readonly openSearchServiceConfig?: OpenSearchServiceDataSourceConfig;
  readonly httpConfig?: HttpDataSourceConfig;
  readonly relationalDatabaseConfig?: RelationalDatabaseDataSourceConfig;
  readonly eventBridgeConfig?: EventBridgeDataSourceConfig;
  readonly metricsConfig?: DataSourceLevelMetricsConfig;
};

export const DataSourceIntrospectionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      models: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceIntrospectionModel)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "DataSourceIntrospectionResult" }),
);

export type DataSourceIntrospectionResult = {
  readonly models?: ReadonlyArray<DataSourceIntrospectionModel>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const HandlerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    behavior: HandlerBehavior,
    integration: Integration,
  }).annotate({ identifier: "HandlerConfig" }),
);

export type HandlerConfig = {
  readonly behavior: HandlerBehavior;
  readonly integration: Integration;
};

export const CreateApiResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    api: optionalKey(optionalRestJsonMember(Api)),
  }),
);

export type CreateApiResponseContent = {
  readonly api?: Api;
};

export const GetApiResponseContent = CreateApiResponseContent;

export type GetApiResponseContent = {
  readonly api?: Api;
};

export const ListApisResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apis: optionalKey(optionalRestJsonMember(Schema_Array(Api))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(65536),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListApisResponseContent = {
  readonly apis?: ReadonlyArray<Api>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateApiResponseContent = CreateApiResponseContent;

export type UpdateApiResponseContent = {
  readonly api?: Api;
};

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataSource: optionalKey(optionalRestJsonMember(DataSource)),
    }),
);

export type CreateDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const GetDataSourceResponseContent = CreateDataSourceResponseContent;

export type GetDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataSources: optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListDataSourcesResponseContent = {
  readonly dataSources?: ReadonlyArray<DataSource>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateDataSourceResponseContent = CreateDataSourceResponseContent;

export type UpdateDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const GetDataSourceIntrospectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      introspectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      introspectionStatus: optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionStatus),
      ),
      introspectionStatusDetail: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      introspectionResult: optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionResult),
      ),
    }),
  );

export type GetDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: typeof Schema_String.Type;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: typeof Schema_String.Type;
  readonly introspectionResult?: DataSourceIntrospectionResult;
};

export const HandlerConfigs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    onPublish: optionalKey(optionalRestJsonMember(HandlerConfig)),
    onSubscribe: optionalKey(optionalRestJsonMember(HandlerConfig)),
  }).annotate({ identifier: "HandlerConfigs" }),
);

export type HandlerConfigs = {
  readonly onPublish?: HandlerConfig;
  readonly onSubscribe?: HandlerConfig;
};

export const CreateChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiId: Schema_String,
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_3,
      ),
      subscribeAuthModes: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthMode)),
      ),
      publishAuthModes: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthMode)),
      ),
      codeHandlers: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      handlerConfigs: optionalKey(optionalRestJsonMember(HandlerConfigs)),
    }),
);

export type CreateChannelNamespaceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly handlerConfigs?: HandlerConfigs;
};

export const UpdateChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiId: Schema_String,
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_3,
      ),
      subscribeAuthModes: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthMode)),
      ),
      publishAuthModes: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthMode)),
      ),
      codeHandlers: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
        ),
      ),
      handlerConfigs: optionalKey(optionalRestJsonMember(HandlerConfigs)),
    }),
);

export type UpdateChannelNamespaceRequest = {
  readonly apiId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema_String.Type;
  readonly handlerConfigs?: HandlerConfigs;
};

export const ChannelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    subscribeAuthModes: optionalKey(
      optionalRestJsonMember(Schema_Array(AuthMode)),
    ),
    publishAuthModes: optionalKey(
      optionalRestJsonMember(Schema_Array(AuthMode)),
    ),
    codeHandlers: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    channelNamespaceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    created: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    handlerConfigs: optionalKey(optionalRestJsonMember(HandlerConfigs)),
  }).annotate({ identifier: "ChannelNamespace" }),
);

export type ChannelNamespace = {
  readonly apiId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema_String.Type;
  readonly tags?: MapOfStringToString;
  readonly channelNamespaceArn?: typeof Schema_String.Type;
  readonly created?: typeof Schema_Number.Type;
  readonly lastModified?: typeof Schema_Number.Type;
  readonly handlerConfigs?: HandlerConfigs;
};

export const CreateChannelNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelNamespace: optionalKey(optionalRestJsonMember(ChannelNamespace)),
    }),
  );

export type CreateChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};

export const GetChannelNamespaceResponseContent =
  CreateChannelNamespaceResponseContent;

export type GetChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};

export const ListChannelNamespacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelNamespaces: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelNamespace)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(65536),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListChannelNamespacesResponseContent = {
  readonly channelNamespaces?: ReadonlyArray<ChannelNamespace>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateChannelNamespaceResponseContent =
  CreateChannelNamespaceResponseContent;

export type UpdateChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};
