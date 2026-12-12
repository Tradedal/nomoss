// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\- ]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[_A-Za-z][_0-9A-Za-z]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)\\/[0-9A-Za-z_/-]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis\\/[0-9A-Za-z_-]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\- \\.]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z]+\\w*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:rds:[a-z0-9-]*:\\d{12}:cluster:[0-9A-Za-z_/-]*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]*:secretsmanager:[a-z0-9-]*:\\d{12}:secret:[0-9A-Za-z_/+=.@!-]*$",
      "u",
    ),
  ),
);

export const AssociateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
      schemaPattern,
    ),
    apiId: Schema.String,
  }),
);

export type AssociateApiRequest = {
  readonly domainName: typeof Schema.String.Type;
  readonly apiId: typeof Schema.String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema.String.Type;
};

export const InternalFailureException = AccessDeniedException;

export type InternalFailureException = {
  readonly message?: typeof Schema.String.Type;
};

export const NotFoundException = AccessDeniedException;

export type NotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException = {
  readonly message?: typeof Schema.String.Type;
};

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message?: typeof Schema.String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const CreateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    expires: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type CreateApiKeyRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly expires?: typeof Schema.Number.Type;
};

export const ApiKeyLimitExceededException = AccessDeniedException;

export type ApiKeyLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const ApiKeyValidityOutOfBoundsException = AccessDeniedException;

export type ApiKeyValidityOutOfBoundsException = {
  readonly message?: typeof Schema.String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const ApiLimitExceededException = AccessDeniedException;

export type ApiLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const DeleteApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
  }),
);

export type DeleteApiRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const DeleteApiCacheRequest = DeleteApiRequest;

export type DeleteApiCacheRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const DeleteApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    id: Schema.String,
  }),
);

export type DeleteApiKeyRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
};

export const DeleteChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.String,
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_3,
      ),
    }),
);

export type DeleteChannelNamespaceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
};

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
  }),
);

export type DeleteDataSourceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
};

export const DeleteDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
      schemaPattern,
    ),
  }),
);

export type DeleteDomainNameRequest = {
  readonly domainName: typeof Schema.String.Type;
};

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    functionId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
  }),
);

export type DeleteFunctionRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly functionId: typeof Schema.String.Type;
};

export const DeleteGraphqlApiRequest = DeleteApiRequest;

export type DeleteGraphqlApiRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const DeleteResolverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    fieldName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
  }),
);

export type DeleteResolverRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly fieldName: typeof Schema.String.Type;
};

export const DeleteTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
  }),
);

export type DeleteTypeRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
};

export const DisassociateApiRequest = DeleteDomainNameRequest;

export type DisassociateApiRequest = {
  readonly domainName: typeof Schema.String.Type;
};

export const DisassociateMergedGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceApiIdentifier: Schema.String,
      associationId: Schema.String,
    }),
  );

export type DisassociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: typeof Schema.String.Type;
  readonly associationId: typeof Schema.String.Type;
};

export const DisassociateSourceGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      mergedApiIdentifier: Schema.String,
      associationId: Schema.String,
    }),
  );

export type DisassociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly associationId: typeof Schema.String.Type;
};

export const EvaluateMappingTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      template: Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
        schemaPattern_7,
      ),
      context: Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
        Schema.isMaxCodePoints(28000).annotate({
          expected: "a string with at most 28000 code points",
        }),
        schemaPattern_7,
      ),
    }),
);

export type EvaluateMappingTemplateRequest = {
  readonly template: typeof Schema.String.Type;
  readonly context: typeof Schema.String.Type;
};

export const FlushApiCacheRequest = DeleteApiRequest;

export type FlushApiCacheRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetApiRequest = DeleteApiRequest;

export type GetApiRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetApiAssociationRequest = DeleteDomainNameRequest;

export type GetApiAssociationRequest = {
  readonly domainName: typeof Schema.String.Type;
};

export const GetApiCacheRequest = DeleteApiRequest;

export type GetApiCacheRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetChannelNamespaceRequest = DeleteChannelNamespaceRequest;

export type GetChannelNamespaceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
};

export const GetDataSourceRequest = DeleteDataSourceRequest;

export type GetDataSourceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
};

export const GetDataSourceIntrospectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
  );

export type GetDataSourceIntrospectionRequest = {
  readonly introspectionId: typeof Schema.String.Type;
  readonly includeModelsSDL?: typeof Schema.Boolean.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const GetDomainNameRequest = DeleteDomainNameRequest;

export type GetDomainNameRequest = {
  readonly domainName: typeof Schema.String.Type;
};

export const GetFunctionRequest = DeleteFunctionRequest;

export type GetFunctionRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly functionId: typeof Schema.String.Type;
};

export const GetGraphqlApiRequest = DeleteApiRequest;

export type GetGraphqlApiRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetGraphqlApiEnvironmentVariablesRequest = DeleteApiRequest;

export type GetGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetIntrospectionSchemaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
);

export type GetIntrospectionSchemaResponse = {
  readonly schema?: typeof Schema.Uint8Array.Type;
};

export const GraphQLSchemaException = AccessDeniedException;

export type GraphQLSchemaException = {
  readonly message?: typeof Schema.String.Type;
};

export const GetResolverRequest = DeleteResolverRequest;

export type GetResolverRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly fieldName: typeof Schema.String.Type;
};

export const GetSchemaCreationStatusRequest = DeleteApiRequest;

export type GetSchemaCreationStatusRequest = {
  readonly apiId: typeof Schema.String.Type;
};

export const GetSourceApiAssociationRequest =
  DisassociateSourceGraphqlApiRequest;

export type GetSourceApiAssociationRequest = {
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly associationId: typeof Schema.String.Type;
};

export const ListApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListApiKeysRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListApisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListApisRequest = {
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListChannelNamespacesRequest = ListApiKeysRequest;

export type ListChannelNamespacesRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListDataSourcesRequest = ListApiKeysRequest;

export type ListDataSourcesRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListDomainNamesRequest = ListApisRequest;

export type ListDomainNamesRequest = {
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListFunctionsRequest = ListApiKeysRequest;

export type ListFunctionsRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListResolversRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String,
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListResolversRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListResolversByFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.String,
      functionId: Schema.String,
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
);

export type ListResolversByFunctionRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly functionId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListSourceApiAssociationsRequest = ListApiKeysRequest;

export type ListSourceApiAssociationsRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinCodePoints(70).annotate({
        expected: "a string with at least 70 code points",
      }),
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema.String.Type;
};

export const StartSchemaCreationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    definition: Schema.String,
  }),
);

export type StartSchemaCreationRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly definition: typeof Schema.String.Type;
};

export const StartSchemaMergeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    associationId: Schema.String,
    mergedApiIdentifier: Schema.String,
  }),
);

export type StartSchemaMergeRequest = {
  readonly associationId: typeof Schema.String.Type;
  readonly mergedApiIdentifier: typeof Schema.String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinCodePoints(70).annotate({
        expected: "a string with at least 70 code points",
      }),
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
      schemaPattern_9,
    ),
    tagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_10,
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema.String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema.String.Type>;
};

export const UpdateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type UpdateApiKeyRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly expires?: typeof Schema.Number.Type;
};

export const UpdateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
      schemaPattern,
    ),
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateDomainNameRequest = {
  readonly domainName: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
};

export const BadRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "BadRequestReason" }),
);

export type BadRequestReason = typeof Schema.String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_11,
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const ApiCachingBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiCachingBehavior" }),
);

export type ApiCachingBehavior = typeof Schema.String.Type;

export const ApiCacheType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiCacheType" }),
);

export type ApiCacheType = typeof Schema.String.Type;

export const CacheHealthMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CacheHealthMetricsConfig" }),
);

export type CacheHealthMetricsConfig = typeof Schema.String.Type;

export const ApiKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ApiKey" }),
);

export type ApiKey = {
  readonly id?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly expires?: typeof Schema.Number.Type;
  readonly deletes?: typeof Schema.Number.Type;
};

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof Schema.String.Type;

export const LambdaDataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lambdaFunctionArn: Schema.String,
  }).annotate({ identifier: "LambdaDataSourceConfig" }),
);

export type LambdaDataSourceConfig = {
  readonly lambdaFunctionArn: typeof Schema.String.Type;
};

export const ElasticsearchDataSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      endpoint: Schema.String,
      awsRegion: Schema.String,
    }).annotate({ identifier: "ElasticsearchDataSourceConfig" }),
);

export type ElasticsearchDataSourceConfig = {
  readonly endpoint: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
};

export const OpenSearchServiceDataSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      endpoint: Schema.String,
      awsRegion: Schema.String,
    }).annotate({ identifier: "OpenSearchServiceDataSourceConfig" }),
  );

export type OpenSearchServiceDataSourceConfig = {
  readonly endpoint: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
};

export const EventBridgeDataSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      eventBusArn: Schema.String,
    }).annotate({ identifier: "EventBridgeDataSourceConfig" }),
);

export type EventBridgeDataSourceConfig = {
  readonly eventBusArn: typeof Schema.String.Type;
};

export const DataSourceLevelMetricsConfig = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "DataSourceLevelMetricsConfig" }),
);

export type DataSourceLevelMetricsConfig = typeof Schema.String.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof Schema.String.Type;

export const OpenIDConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "OpenIDConnectConfig" }),
);

export type OpenIDConnectConfig = {
  readonly issuer: typeof Schema.String.Type;
  readonly clientId?: typeof Schema.String.Type;
  readonly iatTTL?: typeof Schema.Number.Type;
  readonly authTTL?: typeof Schema.Number.Type;
};

export const LambdaAuthorizerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
  }).annotate({ identifier: "LambdaAuthorizerConfig" }),
);

export type LambdaAuthorizerConfig = {
  readonly authorizerResultTtlInSeconds?: typeof Schema.Number.Type;
  readonly authorizerUri: typeof Schema.String.Type;
  readonly identityValidationExpression?: typeof Schema.String.Type;
};

export const GraphQLApiType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "GraphQLApiType" }),
);

export type GraphQLApiType = typeof Schema.String.Type;

export const GraphQLApiVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "GraphQLApiVisibility" }),
);

export type GraphQLApiVisibility = typeof Schema.String.Type;

export const GraphQLApiIntrospectionConfig = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "GraphQLApiIntrospectionConfig" }),
);

export type GraphQLApiIntrospectionConfig = typeof Schema.String.Type;

export const ResolverKind = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResolverKind" }),
);

export type ResolverKind = typeof Schema.String.Type;

export const PipelineConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    functions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "PipelineConfig" }),
);

export type PipelineConfig = {
  readonly functions?: ReadonlyArray<typeof Schema.String.Type>;
};

export const CachingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ttl: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    cachingKeys: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "CachingConfig" }),
);

export type CachingConfig = {
  readonly ttl: typeof Schema.Number.Type;
  readonly cachingKeys?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResolverLevelMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResolverLevelMetricsConfig" }),
);

export type ResolverLevelMetricsConfig = typeof Schema.String.Type;

export const TypeDefinitionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TypeDefinitionFormat" }),
);

export type TypeDefinitionFormat = typeof Schema.String.Type;

export const SourceApiAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SourceApiAssociationStatus" }),
);

export type SourceApiAssociationStatus = typeof Schema.String.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = {
  readonly message?: typeof Schema.String.Type;
};

export const DataSourceIntrospectionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "DataSourceIntrospectionStatus" }),
);

export type DataSourceIntrospectionStatus = typeof Schema.String.Type;

export const EnvironmentVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "EnvironmentVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariableMap = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const OutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OutputType" }),
);

export type OutputType = typeof Schema.String.Type;

export const SchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SchemaStatus" }),
);

export type SchemaStatus = typeof Schema.String.Type;

export const Ownership = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Ownership" }),
);

export type Ownership = typeof Schema.String.Type;

export const SourceApiAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      mergedApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      mergedApiArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "SourceApiAssociationSummary" }),
);

export type SourceApiAssociationSummary = {
  readonly associationId?: typeof Schema.String.Type;
  readonly associationArn?: typeof Schema.String.Type;
  readonly sourceApiId?: typeof Schema.String.Type;
  readonly sourceApiArn?: typeof Schema.String.Type;
  readonly mergedApiId?: typeof Schema.String.Type;
  readonly mergedApiArn?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
};

export const MapOfStringToString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfStringToString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToString = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const RdsDataApiConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_14,
    ),
    secretArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_15,
    ),
    databaseName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  }).annotate({ identifier: "RdsDataApiConfig" }),
);

export type RdsDataApiConfig = {
  readonly resourceArn: typeof Schema.String.Type;
  readonly secretArn: typeof Schema.String.Type;
  readonly databaseName: typeof Schema.String.Type;
};

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = typeof Schema.String.Type;

export const MergeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MergeType" }),
);

export type MergeType = typeof Schema.String.Type;

export const ApiCacheStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiCacheStatus" }),
);

export type ApiCacheStatus = typeof Schema.String.Type;

export const DeltaSyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    baseTableTTL: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    deltaSyncTableName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    deltaSyncTableTTL: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "DeltaSyncConfig" }),
);

export type DeltaSyncConfig = {
  readonly baseTableTTL?: typeof Schema.Number.Type;
  readonly deltaSyncTableName?: typeof Schema.String.Type;
  readonly deltaSyncTableTTL?: typeof Schema.Number.Type;
};

export const RelationalDatabaseSourceType = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "RelationalDatabaseSourceType" }),
);

export type RelationalDatabaseSourceType = typeof Schema.String.Type;

export const RdsHttpEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    dbClusterIdentifier: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    databaseName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    awsSecretStoreArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "RdsHttpEndpointConfig" }),
);

export type RdsHttpEndpointConfig = {
  readonly awsRegion?: typeof Schema.String.Type;
  readonly dbClusterIdentifier?: typeof Schema.String.Type;
  readonly databaseName?: typeof Schema.String.Type;
  readonly schema?: typeof Schema.String.Type;
  readonly awsSecretStoreArn?: typeof Schema.String.Type;
};

export const ConflictHandlerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConflictHandlerType" }),
);

export type ConflictHandlerType = typeof Schema.String.Type;

export const ConflictDetectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConflictDetectionType" }),
);

export type ConflictDetectionType = typeof Schema.String.Type;

export const LambdaConflictHandlerConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      lambdaConflictHandlerArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }).annotate({ identifier: "LambdaConflictHandlerConfig" }),
);

export type LambdaConflictHandlerConfig = {
  readonly lambdaConflictHandlerArn?: typeof Schema.String.Type;
};

export const RuntimeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RuntimeName" }),
);

export type RuntimeName = typeof Schema.String.Type;

export const FieldLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FieldLogLevel" }),
);

export type FieldLogLevel = typeof Schema.String.Type;

export const DefaultAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DefaultAction" }),
);

export type DefaultAction = typeof Schema.String.Type;

export const CognitoUserPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    userPoolId: Schema.String,
    awsRegion: Schema.String,
    appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "CognitoUserPoolConfig" }),
);

export type CognitoUserPoolConfig = {
  readonly userPoolId: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
  readonly appIdClientRegex?: typeof Schema.String.Type;
};

export const ResolverLevelMetricsBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "ResolverLevelMetricsBehavior" }),
);

export type ResolverLevelMetricsBehavior = typeof Schema.String.Type;

export const DataSourceLevelMetricsBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "DataSourceLevelMetricsBehavior" }),
);

export type DataSourceLevelMetricsBehavior = typeof Schema.String.Type;

export const OperationLevelMetricsConfig = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "OperationLevelMetricsConfig" }),
);

export type OperationLevelMetricsConfig = typeof Schema.String.Type;

export const CodeErrorLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "CodeErrorLocation" }),
);

export type CodeErrorLocation = {
  readonly line?: typeof Schema.Number.Type;
  readonly column?: typeof Schema.Number.Type;
  readonly span?: typeof Schema.Number.Type;
};

export const CognitoConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    userPoolId: Schema.String,
    awsRegion: Schema.String,
    appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "CognitoConfig" }),
);

export type CognitoConfig = {
  readonly userPoolId: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
  readonly appIdClientRegex?: typeof Schema.String.Type;
};

export const EventLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EventLogLevel" }),
);

export type EventLogLevel = typeof Schema.String.Type;

export const HandlerBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "HandlerBehavior" }),
);

export type HandlerBehavior = typeof Schema.String.Type;

export const AuthorizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthorizationType" }),
);

export type AuthorizationType = typeof Schema.String.Type;

export const AwsIamConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    signingRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    signingServiceName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "AwsIamConfig" }),
);

export type AwsIamConfig = {
  readonly signingRegion?: typeof Schema.String.Type;
  readonly signingServiceName?: typeof Schema.String.Type;
};

export const DataSourceIntrospectionModelIndex =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      fields: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }).annotate({ identifier: "DataSourceIntrospectionModelIndex" }),
  );

export type DataSourceIntrospectionModelIndex = {
  readonly name?: typeof Schema.String.Type;
  readonly fields?: ReadonlyArray<typeof Schema.String.Type>;
};

export const DataSourceIntrospectionModelFieldType: Schema.Codec<DataSourceIntrospectionModelFieldType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      kind: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      type: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.suspend(
            (): Schema.Codec<DataSourceIntrospectionModelFieldType> =>
              DataSourceIntrospectionModelFieldType,
          ),
        ),
      ),
      values: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }).annotate({ identifier: "DataSourceIntrospectionModelFieldType" }),
  );

export type DataSourceIntrospectionModelFieldType = {
  readonly kind?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly values?: ReadonlyArray<typeof Schema.String.Type>;
};

export const InvokeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "InvokeType" }),
);

export type InvokeType = typeof Schema.String.Type;

export const CreateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
      schemaPattern,
    ),
    certificateArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_5,
    ),
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDomainNameRequest = {
  readonly domainName: typeof Schema.String.Type;
  readonly certificateArn: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinCodePoints(70).annotate({
        expected: "a string with at least 70 code points",
      }),
      Schema.isMaxCodePoints(75).annotate({
        expected: "a string with at most 75 code points",
      }),
      schemaPattern_9,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema.String.Type;
  readonly tags: TagMap;
};

export const DomainNameConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    certificateArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    appsyncDomainName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    hostedZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "DomainNameConfig" }),
);

export type DomainNameConfig = {
  readonly domainName?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly certificateArn?: typeof Schema.String.Type;
  readonly appsyncDomainName?: typeof Schema.String.Type;
  readonly hostedZoneId?: typeof Schema.String.Type;
  readonly tags?: TagMap;
  readonly domainNameArn?: typeof Schema.String.Type;
};

export const CreateApiCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type CreateApiCacheRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly ttl: typeof Schema.Number.Type;
  readonly transitEncryptionEnabled?: typeof Schema.Boolean.Type;
  readonly atRestEncryptionEnabled?: typeof Schema.Boolean.Type;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const UpdateApiCacheRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    ttl: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    apiCachingBehavior: ApiCachingBehavior,
    type: ApiCacheType,
    healthMetricsConfig: Schema.optionalKey(
      optionalRestJsonMember(CacheHealthMetricsConfig),
    ),
  }),
);

export type UpdateApiCacheRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly ttl: typeof Schema.Number.Type;
  readonly apiCachingBehavior: ApiCachingBehavior;
  readonly type: ApiCacheType;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const CreateApiKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiKey: Schema.optionalKey(optionalRestJsonMember(ApiKey)),
    }),
);

export type CreateApiKeyResponseContent = {
  readonly apiKey?: ApiKey;
};

export const ListApiKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiKeys: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiKey))),
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListApiKeysResponseContent = {
  readonly apiKeys?: ReadonlyArray<ApiKey>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateApiKeyResponseContent = CreateApiKeyResponseContent;

export type UpdateApiKeyResponseContent = {
  readonly apiKey?: ApiKey;
};

export const AuthMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authType: AuthenticationType,
  }).annotate({ identifier: "AuthMode" }),
);

export type AuthMode = {
  readonly authType: AuthenticationType;
};

export const CreateTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    definition: Schema.String,
    format: TypeDefinitionFormat,
  }),
);

export type CreateTypeRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly definition: typeof Schema.String.Type;
  readonly format: TypeDefinitionFormat;
};

export const GetTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    format: TypeDefinitionFormat,
  }),
);

export type GetTypeRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly format: TypeDefinitionFormat;
};

export const ListTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    format: TypeDefinitionFormat,
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListTypesRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListTypesByAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      mergedApiIdentifier: Schema.String,
      associationId: Schema.String,
      format: TypeDefinitionFormat,
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
);

export type ListTypesByAssociationRequest = {
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly associationId: typeof Schema.String.Type;
  readonly format: TypeDefinitionFormat;
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const UpdateTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    definition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    format: TypeDefinitionFormat,
  }),
);

export type UpdateTypeRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly definition?: typeof Schema.String.Type;
  readonly format: TypeDefinitionFormat;
};

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    definition: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    format: Schema.optionalKey(optionalRestJsonMember(TypeDefinitionFormat)),
  }).annotate({ identifier: "Type" }),
);

export type Type = {
  readonly name?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly arn?: typeof Schema.String.Type;
  readonly definition?: typeof Schema.String.Type;
  readonly format?: TypeDefinitionFormat;
};

export const DisassociateMergedGraphqlApiResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceApiAssociationStatus: Schema.optionalKey(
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
    Schema.Struct({
      evaluationResult: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_7,
          ),
        ),
      ),
      error: Schema.optionalKey(optionalRestJsonMember(ErrorDetail)),
      logs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      stash: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
      outErrors: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
    }),
  );

export type EvaluateMappingTemplateResponseContent = {
  readonly evaluationResult?: typeof Schema.String.Type;
  readonly error?: ErrorDetail;
  readonly logs?: ReadonlyArray<typeof Schema.String.Type>;
  readonly stash?: typeof Schema.String.Type;
  readonly outErrors?: typeof Schema.String.Type;
};

export const StartDataSourceIntrospectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      introspectionId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      introspectionStatus: Schema.optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionStatus),
      ),
      introspectionStatusDetail: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type StartDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: typeof Schema.String.Type;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: typeof Schema.String.Type;
};

export const GetGraphqlApiEnvironmentVariablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      environmentVariables: Schema.optionalKey(
        optionalRestJsonMember(EnvironmentVariableMap),
      ),
    }),
  );

export type GetGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      apiId: Schema.String,
      environmentVariables: EnvironmentVariableMap,
    }),
  );

export type PutGraphqlApiEnvironmentVariablesRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly environmentVariables: EnvironmentVariableMap;
};

export const PutGraphqlApiEnvironmentVariablesResponseContent =
  GetGraphqlApiEnvironmentVariablesResponseContent;

export type PutGraphqlApiEnvironmentVariablesResponseContent = {
  readonly environmentVariables?: EnvironmentVariableMap;
};

export const GetIntrospectionSchemaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.String,
      format: OutputType,
      includeDirectives: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
    }),
);

export type GetIntrospectionSchemaRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly format: OutputType;
  readonly includeDirectives?: typeof Schema.Boolean.Type;
};

export const GetSchemaCreationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(optionalRestJsonMember(SchemaStatus)),
      details: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetSchemaCreationStatusResponseContent = {
  readonly status?: SchemaStatus;
  readonly details?: typeof Schema.String.Type;
};

export const StartSchemaCreationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(optionalRestJsonMember(SchemaStatus)),
    }),
  );

export type StartSchemaCreationResponseContent = {
  readonly status?: SchemaStatus;
};

export const ListGraphqlApisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    apiType: Schema.optionalKey(optionalRestJsonMember(GraphQLApiType)),
    owner: Schema.optionalKey(optionalRestJsonMember(Ownership)),
  }),
);

export type ListGraphqlApisRequest = {
  readonly nextToken?: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly apiType?: GraphQLApiType;
  readonly owner?: Ownership;
};

export const ListSourceApiAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceApiAssociationSummaries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(SourceApiAssociationSummary)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListSourceApiAssociationsResponseContent = {
  readonly sourceApiAssociationSummaries?: ReadonlyArray<SourceApiAssociationSummary>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: MapOfStringToString;
};

export const StartDataSourceIntrospectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      rdsDataApiConfig: Schema.optionalKey(
        optionalRestJsonMember(RdsDataApiConfig),
      ),
    }),
  );

export type StartDataSourceIntrospectionRequest = {
  readonly rdsDataApiConfig?: RdsDataApiConfig;
};

export const ApiAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    associationStatus: Schema.optionalKey(
      optionalRestJsonMember(AssociationStatus),
    ),
    deploymentDetail: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ApiAssociation" }),
);

export type ApiAssociation = {
  readonly domainName?: typeof Schema.String.Type;
  readonly apiId?: typeof Schema.String.Type;
  readonly associationStatus?: AssociationStatus;
  readonly deploymentDetail?: typeof Schema.String.Type;
};

export const SourceApiAssociationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    mergeType: Schema.optionalKey(optionalRestJsonMember(MergeType)),
  }).annotate({ identifier: "SourceApiAssociationConfig" }),
);

export type SourceApiAssociationConfig = {
  readonly mergeType?: MergeType;
};

export const ApiCache = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ApiCache" }),
);

export type ApiCache = {
  readonly ttl?: typeof Schema.Number.Type;
  readonly apiCachingBehavior?: ApiCachingBehavior;
  readonly transitEncryptionEnabled?: typeof Schema.Boolean.Type;
  readonly atRestEncryptionEnabled?: typeof Schema.Boolean.Type;
  readonly type?: ApiCacheType;
  readonly status?: ApiCacheStatus;
  readonly healthMetricsConfig?: CacheHealthMetricsConfig;
};

export const DynamodbDataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableName: Schema.String,
    awsRegion: Schema.String,
    useCallerCredentials: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    deltaSyncConfig: Schema.optionalKey(
      optionalRestJsonMember(DeltaSyncConfig),
    ),
    versioned: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DynamodbDataSourceConfig" }),
);

export type DynamodbDataSourceConfig = {
  readonly tableName: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
  readonly useCallerCredentials?: typeof Schema.Boolean.Type;
  readonly deltaSyncConfig?: DeltaSyncConfig;
  readonly versioned?: typeof Schema.Boolean.Type;
};

export const RelationalDatabaseDataSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      relationalDatabaseSourceType: Schema.optionalKey(
        optionalRestJsonMember(RelationalDatabaseSourceType),
      ),
      rdsHttpEndpointConfig: Schema.optionalKey(
        optionalRestJsonMember(RdsHttpEndpointConfig),
      ),
    }).annotate({ identifier: "RelationalDatabaseDataSourceConfig" }),
  );

export type RelationalDatabaseDataSourceConfig = {
  readonly relationalDatabaseSourceType?: RelationalDatabaseSourceType;
  readonly rdsHttpEndpointConfig?: RdsHttpEndpointConfig;
};

export const SyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    conflictHandler: Schema.optionalKey(
      optionalRestJsonMember(ConflictHandlerType),
    ),
    conflictDetection: Schema.optionalKey(
      optionalRestJsonMember(ConflictDetectionType),
    ),
    lambdaConflictHandlerConfig: Schema.optionalKey(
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
  Schema.Struct({
    name: RuntimeName,
    runtimeVersion: Schema.String,
  }).annotate({ identifier: "AppSyncRuntime" }),
);

export type AppSyncRuntime = {
  readonly name: RuntimeName;
  readonly runtimeVersion: typeof Schema.String.Type;
};

export const LogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fieldLogLevel: FieldLogLevel,
    cloudWatchLogsRoleArn: Schema.String,
    excludeVerboseContent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "LogConfig" }),
);

export type LogConfig = {
  readonly fieldLogLevel: FieldLogLevel;
  readonly cloudWatchLogsRoleArn: typeof Schema.String.Type;
  readonly excludeVerboseContent?: typeof Schema.Boolean.Type;
};

export const UserPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    userPoolId: Schema.String,
    awsRegion: Schema.String,
    defaultAction: DefaultAction,
    appIdClientRegex: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "UserPoolConfig" }),
);

export type UserPoolConfig = {
  readonly userPoolId: typeof Schema.String.Type;
  readonly awsRegion: typeof Schema.String.Type;
  readonly defaultAction: DefaultAction;
  readonly appIdClientRegex?: typeof Schema.String.Type;
};

export const AdditionalAuthenticationProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }).annotate({ identifier: "AdditionalAuthenticationProvider" }),
  );

export type AdditionalAuthenticationProvider = {
  readonly authenticationType?: AuthenticationType;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly userPoolConfig?: CognitoUserPoolConfig;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
};

export const EnhancedMetricsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    location: Schema.optionalKey(optionalRestJsonMember(CodeErrorLocation)),
  }).annotate({ identifier: "CodeError" }),
);

export type CodeError = {
  readonly errorType?: typeof Schema.String.Type;
  readonly value?: typeof Schema.String.Type;
  readonly location?: CodeErrorLocation;
};

export const AuthProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authType: AuthenticationType,
    cognitoConfig: Schema.optionalKey(optionalRestJsonMember(CognitoConfig)),
    openIDConnectConfig: Schema.optionalKey(
      optionalRestJsonMember(OpenIDConnectConfig),
    ),
    lambdaAuthorizerConfig: Schema.optionalKey(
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
  Schema.Struct({
    logLevel: EventLogLevel,
    cloudWatchLogsRoleArn: Schema.String,
  }).annotate({ identifier: "EventLogConfig" }),
);

export type EventLogConfig = {
  readonly logLevel: EventLogLevel;
  readonly cloudWatchLogsRoleArn: typeof Schema.String.Type;
};

export const AuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorizationType: AuthorizationType,
    awsIamConfig: Schema.optionalKey(optionalRestJsonMember(AwsIamConfig)),
  }).annotate({ identifier: "AuthorizationConfig" }),
);

export type AuthorizationConfig = {
  readonly authorizationType: AuthorizationType;
  readonly awsIamConfig?: AwsIamConfig;
};

export const DataSourceIntrospectionModelField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }).annotate({ identifier: "DataSourceIntrospectionModelField" }),
  );

export type DataSourceIntrospectionModelField = {
  readonly name?: typeof Schema.String.Type;
  readonly type?: DataSourceIntrospectionModelFieldType;
  readonly length?: typeof Schema.Number.Type;
};

export const LambdaConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    invokeType: Schema.optionalKey(optionalRestJsonMember(InvokeType)),
  }).annotate({ identifier: "LambdaConfig" }),
);

export type LambdaConfig = {
  readonly invokeType?: InvokeType;
};

export const CreateDomainNameResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domainNameConfig: Schema.optionalKey(
        optionalRestJsonMember(DomainNameConfig),
      ),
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
    Schema.Struct({
      domainNameConfigs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DomainNameConfig)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListDomainNamesResponseContent = {
  readonly domainNameConfigs?: ReadonlyArray<DomainNameConfig>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateDomainNameResponseContent = CreateDomainNameResponseContent;

export type UpdateDomainNameResponseContent = {
  readonly domainNameConfig?: DomainNameConfig;
};

export const CreateTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(Type)),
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
  Schema.Struct({
    types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Type))),
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListTypesResponseContent = {
  readonly types?: ReadonlyArray<Type>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const ListTypesByAssociationResponseContent = ListTypesResponseContent;

export type ListTypesByAssociationResponseContent = {
  readonly types?: ReadonlyArray<Type>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateTypeResponseContent = CreateTypeResponseContent;

export type UpdateTypeResponseContent = {
  readonly type?: Type;
};

export const AssociateApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiAssociation: Schema.optionalKey(
        optionalRestJsonMember(ApiAssociation),
      ),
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
    Schema.Struct({
      sourceApiIdentifier: Schema.String,
      mergedApiIdentifier: Schema.String,
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceApiAssociationConfig: Schema.optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type AssociateMergedGraphqlApiRequest = {
  readonly sourceApiIdentifier: typeof Schema.String.Type;
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const AssociateSourceGraphqlApiRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      mergedApiIdentifier: Schema.String,
      sourceApiIdentifier: Schema.String,
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceApiAssociationConfig: Schema.optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type AssociateSourceGraphqlApiRequest = {
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly sourceApiIdentifier: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const UpdateSourceApiAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      associationId: Schema.String,
      mergedApiIdentifier: Schema.String,
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      sourceApiAssociationConfig: Schema.optionalKey(
        optionalRestJsonMember(SourceApiAssociationConfig),
      ),
    }),
  );

export type UpdateSourceApiAssociationRequest = {
  readonly associationId: typeof Schema.String.Type;
  readonly mergedApiIdentifier: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
};

export const SourceApiAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "SourceApiAssociation" }),
);

export type SourceApiAssociation = {
  readonly associationId?: typeof Schema.String.Type;
  readonly associationArn?: typeof Schema.String.Type;
  readonly sourceApiId?: typeof Schema.String.Type;
  readonly sourceApiArn?: typeof Schema.String.Type;
  readonly mergedApiArn?: typeof Schema.String.Type;
  readonly mergedApiId?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly sourceApiAssociationConfig?: SourceApiAssociationConfig;
  readonly sourceApiAssociationStatus?: SourceApiAssociationStatus;
  readonly sourceApiAssociationStatusDetail?: typeof Schema.String.Type;
  readonly lastSuccessfulMergeDate?: typeof Schema.Number.Type;
};

export const CreateApiCacheResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiCache: Schema.optionalKey(optionalRestJsonMember(ApiCache)),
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
  Schema.Struct({
    apiId: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    dataSourceName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    requestMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
  }),
);

export type CreateFunctionRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly dataSourceName: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly functionVersion?: typeof Schema.String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
};

export const CreateResolverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    typeName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    fieldName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    dataSourceName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    requestMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    kind: Schema.optionalKey(optionalRestJsonMember(ResolverKind)),
    pipelineConfig: Schema.optionalKey(optionalRestJsonMember(PipelineConfig)),
    syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
    cachingConfig: Schema.optionalKey(optionalRestJsonMember(CachingConfig)),
    maxBatchSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
    metricsConfig: Schema.optionalKey(
      optionalRestJsonMember(ResolverLevelMetricsConfig),
    ),
  }),
);

export type CreateResolverRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly fieldName: typeof Schema.String.Type;
  readonly dataSourceName?: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const EvaluateCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    runtime: AppSyncRuntime,
    code: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
    context: Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
      Schema.isMaxCodePoints(28000).annotate({
        expected: "a string with at most 28000 code points",
      }),
      schemaPattern_7,
    ),
    function: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type EvaluateCodeRequest = {
  readonly runtime: AppSyncRuntime;
  readonly code: typeof Schema.String.Type;
  readonly context: typeof Schema.String.Type;
  readonly function?: typeof Schema.String.Type;
};

export const UpdateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    functionId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    dataSourceName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
    ),
    requestMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateFunctionRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly functionId: typeof Schema.String.Type;
  readonly dataSourceName: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly functionVersion?: typeof Schema.String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
};

export const UpdateResolverRequest = CreateResolverRequest;

export type UpdateResolverRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly typeName: typeof Schema.String.Type;
  readonly fieldName: typeof Schema.String.Type;
  readonly dataSourceName?: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const FunctionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    functionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    functionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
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
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    requestMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    functionVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
    maxBatchSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionConfiguration" }),
);

export type FunctionConfiguration = {
  readonly functionId?: typeof Schema.String.Type;
  readonly functionArn?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly dataSourceName?: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly functionVersion?: typeof Schema.String.Type;
  readonly syncConfig?: SyncConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
};

export const Resolver = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    typeName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    fieldName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    dataSourceName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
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
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    responseMappingTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    kind: Schema.optionalKey(optionalRestJsonMember(ResolverKind)),
    pipelineConfig: Schema.optionalKey(optionalRestJsonMember(PipelineConfig)),
    syncConfig: Schema.optionalKey(optionalRestJsonMember(SyncConfig)),
    cachingConfig: Schema.optionalKey(optionalRestJsonMember(CachingConfig)),
    maxBatchSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
    metricsConfig: Schema.optionalKey(
      optionalRestJsonMember(ResolverLevelMetricsConfig),
    ),
  }).annotate({ identifier: "Resolver" }),
);

export type Resolver = {
  readonly typeName?: typeof Schema.String.Type;
  readonly fieldName?: typeof Schema.String.Type;
  readonly dataSourceName?: typeof Schema.String.Type;
  readonly resolverArn?: typeof Schema.String.Type;
  readonly requestMappingTemplate?: typeof Schema.String.Type;
  readonly responseMappingTemplate?: typeof Schema.String.Type;
  readonly kind?: ResolverKind;
  readonly pipelineConfig?: PipelineConfig;
  readonly syncConfig?: SyncConfig;
  readonly cachingConfig?: CachingConfig;
  readonly maxBatchSize?: typeof Schema.Number.Type;
  readonly runtime?: AppSyncRuntime;
  readonly code?: typeof Schema.String.Type;
  readonly metricsConfig?: ResolverLevelMetricsConfig;
};

export const CreateGraphqlApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    visibility: Schema.optionalKey(
      optionalRestJsonMember(GraphQLApiVisibility),
    ),
    ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    introspectionConfig: Schema.optionalKey(
      optionalRestJsonMember(GraphQLApiIntrospectionConfig),
    ),
    queryDepthLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: Schema.optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }),
);

export type CreateGraphqlApiRequest = {
  readonly name: typeof Schema.String.Type;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly tags?: TagMap;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema.Boolean.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: typeof Schema.String.Type;
  readonly visibility?: GraphQLApiVisibility;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema.Number.Type;
  readonly resolverCountLimit?: typeof Schema.Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const UpdateGraphqlApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: Schema.optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }),
);

export type UpdateGraphqlApiRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly logConfig?: LogConfig;
  readonly authenticationType: AuthenticationType;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema.Boolean.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly mergedApiExecutionRoleArn?: typeof Schema.String.Type;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema.Number.Type;
  readonly resolverCountLimit?: typeof Schema.Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const GraphqlApi = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    visibility: Schema.optionalKey(
      optionalRestJsonMember(GraphQLApiVisibility),
    ),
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
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
    ),
    resolverCountLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    enhancedMetricsConfig: Schema.optionalKey(
      optionalRestJsonMember(EnhancedMetricsConfig),
    ),
  }).annotate({ identifier: "GraphqlApi" }),
);

export type GraphqlApi = {
  readonly name?: typeof Schema.String.Type;
  readonly apiId?: typeof Schema.String.Type;
  readonly authenticationType?: AuthenticationType;
  readonly logConfig?: LogConfig;
  readonly userPoolConfig?: UserPoolConfig;
  readonly openIDConnectConfig?: OpenIDConnectConfig;
  readonly arn?: typeof Schema.String.Type;
  readonly uris?: MapOfStringToString;
  readonly tags?: MapOfStringToString;
  readonly additionalAuthenticationProviders?: ReadonlyArray<AdditionalAuthenticationProvider>;
  readonly xrayEnabled?: typeof Schema.Boolean.Type;
  readonly wafWebAclArn?: typeof Schema.String.Type;
  readonly lambdaAuthorizerConfig?: LambdaAuthorizerConfig;
  readonly dns?: MapOfStringToString;
  readonly visibility?: GraphQLApiVisibility;
  readonly apiType?: GraphQLApiType;
  readonly mergedApiExecutionRoleArn?: typeof Schema.String.Type;
  readonly owner?: typeof Schema.String.Type;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly introspectionConfig?: GraphQLApiIntrospectionConfig;
  readonly queryDepthLimit?: typeof Schema.Number.Type;
  readonly resolverCountLimit?: typeof Schema.Number.Type;
  readonly enhancedMetricsConfig?: EnhancedMetricsConfig;
};

export const BadRequestDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    codeErrors: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(CodeError)),
    ),
  }).annotate({ identifier: "BadRequestDetail" }),
);

export type BadRequestDetail = {
  readonly codeErrors?: ReadonlyArray<CodeError>;
};

export const EvaluateCodeErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    codeErrors: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(CodeError)),
    ),
  }).annotate({ identifier: "EvaluateCodeErrorDetail" }),
);

export type EvaluateCodeErrorDetail = {
  readonly message?: typeof Schema.String.Type;
  readonly codeErrors?: ReadonlyArray<CodeError>;
};

export const EventConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authProviders: Schema.Array(AuthProvider),
    connectionAuthModes: Schema.Array(AuthMode),
    defaultPublishAuthModes: Schema.Array(AuthMode),
    defaultSubscribeAuthModes: Schema.Array(AuthMode),
    logConfig: Schema.optionalKey(optionalRestJsonMember(EventLogConfig)),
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
  Schema.Struct({
    endpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizationConfig: Schema.optionalKey(
      optionalRestJsonMember(AuthorizationConfig),
    ),
  }).annotate({ identifier: "HttpDataSourceConfig" }),
);

export type HttpDataSourceConfig = {
  readonly endpoint?: typeof Schema.String.Type;
  readonly authorizationConfig?: AuthorizationConfig;
};

export const DataSourceIntrospectionModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    }).annotate({ identifier: "DataSourceIntrospectionModel" }),
);

export type DataSourceIntrospectionModel = {
  readonly name?: typeof Schema.String.Type;
  readonly fields?: ReadonlyArray<DataSourceIntrospectionModelField>;
  readonly primaryKey?: DataSourceIntrospectionModelIndex;
  readonly indexes?: ReadonlyArray<DataSourceIntrospectionModelIndex>;
  readonly sdl?: typeof Schema.String.Type;
};

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    dataSourceName: Schema.String,
    lambdaConfig: Schema.optionalKey(optionalRestJsonMember(LambdaConfig)),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = {
  readonly dataSourceName: typeof Schema.String.Type;
  readonly lambdaConfig?: LambdaConfig;
};

export const AssociateMergedGraphqlApiResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceApiAssociation: Schema.optionalKey(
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
    Schema.Struct({
      functionConfiguration: Schema.optionalKey(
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
    Schema.Struct({
      functions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FunctionConfiguration)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListFunctionsResponseContent = {
  readonly functions?: ReadonlyArray<FunctionConfiguration>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateFunctionResponseContent = CreateFunctionResponseContent;

export type UpdateFunctionResponseContent = {
  readonly functionConfiguration?: FunctionConfiguration;
};

export const CreateResolverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resolver: Schema.optionalKey(optionalRestJsonMember(Resolver)),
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
    Schema.Struct({
      resolvers: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Resolver)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListResolversResponseContent = {
  readonly resolvers?: ReadonlyArray<Resolver>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const ListResolversByFunctionResponseContent =
  ListResolversResponseContent;

export type ListResolversByFunctionResponseContent = {
  readonly resolvers?: ReadonlyArray<Resolver>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateResolverResponseContent = CreateResolverResponseContent;

export type UpdateResolverResponseContent = {
  readonly resolver?: Resolver;
};

export const CreateGraphqlApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      graphqlApi: Schema.optionalKey(optionalRestJsonMember(GraphqlApi)),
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
    Schema.Struct({
      graphqlApis: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(GraphqlApi)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListGraphqlApisResponseContent = {
  readonly graphqlApis?: ReadonlyArray<GraphqlApi>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateGraphqlApiResponseContent = CreateGraphqlApiResponseContent;

export type UpdateGraphqlApiResponseContent = {
  readonly graphqlApi?: GraphqlApi;
};

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    reason: Schema.optionalKey(optionalRestJsonMember(BadRequestReason)),
    detail: Schema.optionalKey(optionalRestJsonMember(BadRequestDetail)),
  }),
);

export type BadRequestException = {
  readonly message?: typeof Schema.String.Type;
  readonly reason?: BadRequestReason;
  readonly detail?: BadRequestDetail;
};

export const EvaluateCodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      evaluationResult: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_7,
          ),
        ),
      ),
      error: Schema.optionalKey(
        optionalRestJsonMember(EvaluateCodeErrorDetail),
      ),
      logs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      stash: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
      outErrors: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
    }),
);

export type EvaluateCodeResponseContent = {
  readonly evaluationResult?: typeof Schema.String.Type;
  readonly error?: EvaluateCodeErrorDetail;
  readonly logs?: ReadonlyArray<typeof Schema.String.Type>;
  readonly stash?: typeof Schema.String.Type;
  readonly outErrors?: typeof Schema.String.Type;
};

export const CreateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_2,
    ),
    ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    eventConfig: EventConfig,
  }),
);

export type CreateApiRequest = {
  readonly name: typeof Schema.String.Type;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly tags?: TagMap;
  readonly eventConfig: EventConfig;
};

export const UpdateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_2,
    ),
    ownerContact: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    eventConfig: EventConfig,
  }),
);

export type UpdateApiRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly eventConfig: EventConfig;
};

export const Api = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    ownerContact: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(250).annotate({
            expected: "a string with at most 250 code points",
          }),
          schemaPattern_12,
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
  }).annotate({ identifier: "Api" }),
);

export type Api = {
  readonly apiId?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type;
  readonly ownerContact?: typeof Schema.String.Type;
  readonly tags?: TagMap;
  readonly dns?: MapOfStringToString;
  readonly apiArn?: typeof Schema.String.Type;
  readonly created?: typeof Schema.Number.Type;
  readonly xrayEnabled?: typeof Schema.Boolean.Type;
  readonly wafWebAclArn?: typeof Schema.String.Type;
  readonly eventConfig?: EventConfig;
};

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65536).annotate({
        expected: "a string with at most 65536 code points",
      }),
      schemaPattern_4,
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
    httpConfig: Schema.optionalKey(
      optionalRestJsonMember(HttpDataSourceConfig),
    ),
    relationalDatabaseConfig: Schema.optionalKey(
      optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
    ),
    eventBridgeConfig: Schema.optionalKey(
      optionalRestJsonMember(EventBridgeDataSourceConfig),
    ),
    metricsConfig: Schema.optionalKey(
      optionalRestJsonMember(DataSourceLevelMetricsConfig),
    ),
  }),
);

export type CreateDataSourceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: typeof Schema.String.Type;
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
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly type: DataSourceType;
  readonly serviceRoleArn?: typeof Schema.String.Type;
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
  Schema.Struct({
    dataSourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_4,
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
    httpConfig: Schema.optionalKey(
      optionalRestJsonMember(HttpDataSourceConfig),
    ),
    relationalDatabaseConfig: Schema.optionalKey(
      optionalRestJsonMember(RelationalDatabaseDataSourceConfig),
    ),
    eventBridgeConfig: Schema.optionalKey(
      optionalRestJsonMember(EventBridgeDataSourceConfig),
    ),
    metricsConfig: Schema.optionalKey(
      optionalRestJsonMember(DataSourceLevelMetricsConfig),
    ),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly dataSourceArn?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type;
  readonly type?: DataSourceType;
  readonly serviceRoleArn?: typeof Schema.String.Type;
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
    Schema.Struct({
      models: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DataSourceIntrospectionModel)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "DataSourceIntrospectionResult" }),
);

export type DataSourceIntrospectionResult = {
  readonly models?: ReadonlyArray<DataSourceIntrospectionModel>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const HandlerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    behavior: HandlerBehavior,
    integration: Integration,
  }).annotate({ identifier: "HandlerConfig" }),
);

export type HandlerConfig = {
  readonly behavior: HandlerBehavior;
  readonly integration: Integration;
};

export const CreateApiResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    api: Schema.optionalKey(optionalRestJsonMember(Api)),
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
  Schema.Struct({
    apis: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Api))),
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListApisResponseContent = {
  readonly apis?: ReadonlyArray<Api>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateApiResponseContent = CreateApiResponseContent;

export type UpdateApiResponseContent = {
  readonly api?: Api;
};

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      dataSource: Schema.optionalKey(optionalRestJsonMember(DataSource)),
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
    Schema.Struct({
      dataSources: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DataSource)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListDataSourcesResponseContent = {
  readonly dataSources?: ReadonlyArray<DataSource>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateDataSourceResponseContent = CreateDataSourceResponseContent;

export type UpdateDataSourceResponseContent = {
  readonly dataSource?: DataSource;
};

export const GetDataSourceIntrospectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      introspectionId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      introspectionStatus: Schema.optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionStatus),
      ),
      introspectionStatusDetail: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      introspectionResult: Schema.optionalKey(
        optionalRestJsonMember(DataSourceIntrospectionResult),
      ),
    }),
  );

export type GetDataSourceIntrospectionResponseContent = {
  readonly introspectionId?: typeof Schema.String.Type;
  readonly introspectionStatus?: DataSourceIntrospectionStatus;
  readonly introspectionStatusDetail?: typeof Schema.String.Type;
  readonly introspectionResult?: DataSourceIntrospectionResult;
};

export const HandlerConfigs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    onPublish: Schema.optionalKey(optionalRestJsonMember(HandlerConfig)),
    onSubscribe: Schema.optionalKey(optionalRestJsonMember(HandlerConfig)),
  }).annotate({ identifier: "HandlerConfigs" }),
);

export type HandlerConfigs = {
  readonly onPublish?: HandlerConfig;
  readonly onSubscribe?: HandlerConfig;
};

export const CreateChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.String,
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_3,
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
            Schema.isMaxCodePoints(32768).annotate({
              expected: "a string with at most 32768 code points",
            }),
          ),
        ),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
      handlerConfigs: Schema.optionalKey(
        optionalRestJsonMember(HandlerConfigs),
      ),
    }),
);

export type CreateChannelNamespaceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema.String.Type;
  readonly tags?: TagMap;
  readonly handlerConfigs?: HandlerConfigs;
};

export const UpdateChannelNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.String,
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_3,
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
            Schema.isMaxCodePoints(32768).annotate({
              expected: "a string with at most 32768 code points",
            }),
          ),
        ),
      ),
      handlerConfigs: Schema.optionalKey(
        optionalRestJsonMember(HandlerConfigs),
      ),
    }),
);

export type UpdateChannelNamespaceRequest = {
  readonly apiId: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema.String.Type;
  readonly handlerConfigs?: HandlerConfigs;
};

export const ChannelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_3,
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
  }).annotate({ identifier: "ChannelNamespace" }),
);

export type ChannelNamespace = {
  readonly apiId?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type;
  readonly subscribeAuthModes?: ReadonlyArray<AuthMode>;
  readonly publishAuthModes?: ReadonlyArray<AuthMode>;
  readonly codeHandlers?: typeof Schema.String.Type;
  readonly tags?: TagMap;
  readonly channelNamespaceArn?: typeof Schema.String.Type;
  readonly created?: typeof Schema.Number.Type;
  readonly lastModified?: typeof Schema.Number.Type;
  readonly handlerConfigs?: HandlerConfigs;
};

export const CreateChannelNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      channelNamespace: Schema.optionalKey(
        optionalRestJsonMember(ChannelNamespace),
      ),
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
    Schema.Struct({
      channelNamespaces: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ChannelNamespace)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(65536).annotate({
              expected: "a string with at most 65536 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListChannelNamespacesResponseContent = {
  readonly channelNamespaces?: ReadonlyArray<ChannelNamespace>;
  readonly nextToken?: typeof Schema.String.Type;
};

export const UpdateChannelNamespaceResponseContent =
  CreateChannelNamespaceResponseContent;

export type UpdateChannelNamespaceResponseContent = {
  readonly channelNamespace?: ChannelNamespace;
};
