// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(un)?authenticated$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w.;_/-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w._:/-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w_]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotAuthorizedException = InvalidParameterException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceConflictException = InvalidParameterException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const TooManyRequestsException = InvalidParameterException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalErrorException = InvalidParameterException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ExternalServiceException = InvalidParameterException;

export type ExternalServiceException = typeof ExternalServiceException.Type;

export const InvalidIdentityPoolConfigurationException =
  InvalidParameterException;

export type InvalidIdentityPoolConfigurationException =
  typeof InvalidIdentityPoolConfigurationException.Type;

export const DeveloperUserAlreadyRegisteredException =
  InvalidParameterException;

export type DeveloperUserAlreadyRegisteredException =
  typeof DeveloperUserAlreadyRegisteredException.Type;

export const ConcurrentModificationException = InvalidParameterException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const IdentityPoolName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "IdentityPoolName" }),
  ),
);

export type IdentityPoolName = typeof IdentityPoolName.Type;

export const DeveloperProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "DeveloperProviderName" }),
  ),
);

export type DeveloperProviderName = typeof DeveloperProviderName.Type;

export const ARNString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ARNString",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ARNString = typeof ARNString.Type;

export const IdentityPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(55).annotate({
      expected: "a string with at most 55 code points",
    }),
    schemaPattern_3.annotate({ identifier: "IdentityPoolId" }),
  ),
);

export type IdentityPoolId = typeof IdentityPoolId.Type;

export const IdentityId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(55).annotate({
      expected: "a string with at most 55 code points",
    }),
    schemaPattern_3.annotate({ identifier: "IdentityId" }),
  ),
);

export type IdentityId = typeof IdentityId.Type;

export const IdentityProviderName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "IdentityProviderName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type IdentityProviderName = typeof IdentityProviderName.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: Schema.optionalKey(Schema.String),
    SecretKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SessionToken: Schema.optionalKey(Schema.String),
    Expiration: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = typeof Credentials.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(15).annotate({
      expected: "a string with at most 15 code points",
    }),
    schemaPattern_4.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const PaginationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65535).annotate({
      expected: "a string with at most 65535 code points",
    }),
    schemaPattern_6.annotate({ identifier: "PaginationKey" }),
  ),
);

export type PaginationKey = typeof PaginationKey.Type;

export const DeveloperUserIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DeveloperUserIdentifier",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DeveloperUserIdentifier = typeof DeveloperUserIdentifier.Type;

export const TagKeysType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKeysType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKeysType = typeof TagKeysType.Type;

export const IdentityProviderId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_7.annotate({ identifier: "IdentityProviderId" }),
  ),
);

export type IdentityProviderId = typeof IdentityProviderId.Type;

export const CognitoIdentityProviderName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_8.annotate({ identifier: "CognitoIdentityProviderName" }),
    ),
);

export type CognitoIdentityProviderName =
  typeof CognitoIdentityProviderName.Type;

export const CognitoIdentityProviderClientId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_9.annotate({
        identifier: "CognitoIdentityProviderClientId",
      }),
    ),
);

export type CognitoIdentityProviderClientId =
  typeof CognitoIdentityProviderClientId.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValueType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AccessDenied"),
    Schema.Literal("InternalServerError"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const IdentityProviderToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50000).annotate({
      identifier: "IdentityProviderToken",
      expected: "a string with at most 50000 code points",
    }),
  ),
);

export type IdentityProviderToken = typeof IdentityProviderToken.Type;

export const PrincipalTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "PrincipalTagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type PrincipalTagValue = typeof PrincipalTagValue.Type;

export const RoleMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Token"), Schema.Literal("Rules")]).annotate({
    identifier: "RoleMappingType",
  }),
);

export type RoleMappingType = typeof RoleMappingType.Type;

export const AmbiguousRoleResolutionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("AuthenticatedRole"),
      Schema.Literal("Deny"),
    ]).annotate({ identifier: "AmbiguousRoleResolutionType" }),
);

export type AmbiguousRoleResolutionType =
  typeof AmbiguousRoleResolutionType.Type;

export const ClaimName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_10.annotate({ identifier: "ClaimName" }),
  ),
);

export type ClaimName = typeof ClaimName.Type;

export const MappingRuleMatchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Equals"),
    Schema.Literal("Contains"),
    Schema.Literal("StartsWith"),
    Schema.Literal("NotEqual"),
  ]).annotate({ identifier: "MappingRuleMatchType" }),
);

export type MappingRuleMatchType = typeof MappingRuleMatchType.Type;

export const ClaimValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ClaimValue",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ClaimValue = typeof ClaimValue.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ARNString,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const RolesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ARNString).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "RolesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RolesMap = typeof RolesMap.Type;

export const DeleteIdentityPoolInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolId: IdentityPoolId,
  }),
);

export type DeleteIdentityPoolInput = typeof DeleteIdentityPoolInput.Type;

export const DescribeIdentityPoolInput = DeleteIdentityPoolInput;

export type DescribeIdentityPoolInput = typeof DescribeIdentityPoolInput.Type;

export const GetIdentityPoolRolesInput = DeleteIdentityPoolInput;

export type GetIdentityPoolRolesInput = typeof GetIdentityPoolRolesInput.Type;

export const IdentityPoolShortDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityPoolId: Schema.optionalKey(IdentityPoolId),
      IdentityPoolName: Schema.optionalKey(IdentityPoolName),
    }).annotate({ identifier: "IdentityPoolShortDescription" }),
);

export type IdentityPoolShortDescription =
  typeof IdentityPoolShortDescription.Type;

export const DeleteIdentitiesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityIdsToDelete: Schema.Array(IdentityId).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(60).annotate({
        expected: "a value with a length of at most 60",
      }),
    ),
  }),
);

export type DeleteIdentitiesInput = typeof DeleteIdentitiesInput.Type;

export const DescribeIdentityInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: IdentityId,
  }),
);

export type DescribeIdentityInput = typeof DescribeIdentityInput.Type;

export const GetIdResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: Schema.optionalKey(IdentityId),
  }),
);

export type GetIdResponse = typeof GetIdResponse.Type;

export const GetOpenIdTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: Schema.optionalKey(IdentityId),
    Token: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  }),
);

export type GetOpenIdTokenResponse = typeof GetOpenIdTokenResponse.Type;

export const GetOpenIdTokenForDeveloperIdentityResponse =
  GetOpenIdTokenResponse;

export type GetOpenIdTokenForDeveloperIdentityResponse =
  typeof GetOpenIdTokenForDeveloperIdentityResponse.Type;

export const MergeDeveloperIdentitiesResponse = GetIdResponse;

export type MergeDeveloperIdentitiesResponse =
  typeof MergeDeveloperIdentitiesResponse.Type;

export const IdentityDescription1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: Schema.optionalKey(IdentityId),
    Logins: Schema.optionalKey(Schema.Array(IdentityProviderName)),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type IdentityDescription1 = typeof IdentityDescription1.Type;

export const GetPrincipalTagAttributeMapInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityPoolId: IdentityPoolId,
      IdentityProviderName: IdentityProviderName,
    }),
  );

export type GetPrincipalTagAttributeMapInput =
  typeof GetPrincipalTagAttributeMapInput.Type;

export const IdentityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: Schema.optionalKey(IdentityId),
    Logins: Schema.optionalKey(Schema.Array(IdentityProviderName)),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "IdentityDescription" }),
);

export type IdentityDescription = typeof IdentityDescription.Type;

export const GetCredentialsForIdentityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityId: Schema.optionalKey(IdentityId),
      Credentials: Schema.optionalKey(Credentials),
    }),
  );

export type GetCredentialsForIdentityResponse =
  typeof GetCredentialsForIdentityResponse.Type;

export const ListIdentitiesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolId: IdentityPoolId,
    MaxResults: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
    HideDisabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type ListIdentitiesInput = typeof ListIdentitiesInput.Type;

export const ListIdentityPoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListIdentityPoolsInput = typeof ListIdentityPoolsInput.Type;

export const LookupDeveloperIdentityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityPoolId: IdentityPoolId,
      IdentityId: Schema.optionalKey(IdentityId),
      DeveloperUserIdentifier: Schema.optionalKey(DeveloperUserIdentifier),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type LookupDeveloperIdentityInput =
  typeof LookupDeveloperIdentityInput.Type;

export const LookupDeveloperIdentityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityId: Schema.optionalKey(IdentityId),
      DeveloperUserIdentifierList: Schema.optionalKey(
        Schema.Array(DeveloperUserIdentifier),
      ),
      NextToken: Schema.optionalKey(PaginationKey),
    }),
);

export type LookupDeveloperIdentityResponse =
  typeof LookupDeveloperIdentityResponse.Type;

export const MergeDeveloperIdentitiesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceUserIdentifier: DeveloperUserIdentifier,
      DestinationUserIdentifier: DeveloperUserIdentifier,
      DeveloperProviderName: DeveloperProviderName,
      IdentityPoolId: IdentityPoolId,
    }),
);

export type MergeDeveloperIdentitiesInput =
  typeof MergeDeveloperIdentitiesInput.Type;

export const UnlinkDeveloperIdentityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityId: IdentityId,
      IdentityPoolId: IdentityPoolId,
      DeveloperProviderName: DeveloperProviderName,
      DeveloperUserIdentifier: DeveloperUserIdentifier,
    }),
);

export type UnlinkDeveloperIdentityInput =
  typeof UnlinkDeveloperIdentityInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ARNString,
    TagKeys: Schema.Array(TagKeysType),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const IdentityProviders = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, IdentityProviderId).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "IdentityProviders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityProviders = typeof IdentityProviders.Type;

export const CognitoIdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProviderName: Schema.optionalKey(CognitoIdentityProviderName),
    ClientId: Schema.optionalKey(CognitoIdentityProviderClientId),
    ServerSideTokenCheck: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "CognitoIdentityProvider" }),
);

export type CognitoIdentityProvider = typeof CognitoIdentityProvider.Type;

export const IdentityPoolTagsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TagValueType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "IdentityPoolTagsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityPoolTagsType = typeof IdentityPoolTagsType.Type;

export const UnprocessedIdentityId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: Schema.optionalKey(IdentityId),
    ErrorCode: Schema.optionalKey(ErrorCode),
  }).annotate({ identifier: "UnprocessedIdentityId" }),
);

export type UnprocessedIdentityId = typeof UnprocessedIdentityId.Type;

export const LoginsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, IdentityProviderToken).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "LoginsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LoginsMap = typeof LoginsMap.Type;

export const PrincipalTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, PrincipalTagValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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
      ),
    ).annotate({
      identifier: "PrincipalTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PrincipalTags = typeof PrincipalTags.Type;

export const MappingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Claim: ClaimName,
    MatchType: MappingRuleMatchType,
    Value: ClaimValue,
    RoleARN: ARNString,
  }).annotate({ identifier: "MappingRule" }),
);

export type MappingRule = typeof MappingRule.Type;

export const ListIdentityPoolsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPools: Schema.optionalKey(
      Schema.Array(IdentityPoolShortDescription),
    ),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListIdentityPoolsResponse = typeof ListIdentityPoolsResponse.Type;

export const ListIdentitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolId: Schema.optionalKey(IdentityPoolId),
    Identities: Schema.optionalKey(Schema.Array(IdentityDescription)),
    NextToken: Schema.optionalKey(PaginationKey),
  }),
);

export type ListIdentitiesResponse = typeof ListIdentitiesResponse.Type;

export const CreateIdentityPoolInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolName: IdentityPoolName,
    AllowUnauthenticatedIdentities: Schema.Boolean.annotate({ default: false }),
    AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
    SupportedLoginProviders: Schema.optionalKey(IdentityProviders),
    DeveloperProviderName: Schema.optionalKey(DeveloperProviderName),
    OpenIdConnectProviderARNs: Schema.optionalKey(Schema.Array(ARNString)),
    CognitoIdentityProviders: Schema.optionalKey(
      Schema.Array(CognitoIdentityProvider),
    ),
    SamlProviderARNs: Schema.optionalKey(Schema.Array(ARNString)),
    IdentityPoolTags: Schema.optionalKey(IdentityPoolTagsType),
  }),
);

export type CreateIdentityPoolInput = typeof CreateIdentityPoolInput.Type;

export const IdentityPool = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolId: IdentityPoolId,
    IdentityPoolName: IdentityPoolName,
    AllowUnauthenticatedIdentities: Schema.Boolean.annotate({ default: false }),
    AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
    SupportedLoginProviders: Schema.optionalKey(IdentityProviders),
    DeveloperProviderName: Schema.optionalKey(DeveloperProviderName),
    OpenIdConnectProviderARNs: Schema.optionalKey(Schema.Array(ARNString)),
    CognitoIdentityProviders: Schema.optionalKey(
      Schema.Array(CognitoIdentityProvider),
    ),
    SamlProviderARNs: Schema.optionalKey(Schema.Array(ARNString)),
    IdentityPoolTags: Schema.optionalKey(IdentityPoolTagsType),
  }),
);

export type IdentityPool = typeof IdentityPool.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(IdentityPoolTagsType),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ARNString,
    Tags: IdentityPoolTagsType,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteIdentitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UnprocessedIdentityIds: Schema.optionalKey(
      Schema.Array(UnprocessedIdentityId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
    ),
  }),
);

export type DeleteIdentitiesResponse = typeof DeleteIdentitiesResponse.Type;

export const GetCredentialsForIdentityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityId: IdentityId,
      Logins: Schema.optionalKey(LoginsMap),
      CustomRoleArn: Schema.optionalKey(ARNString),
    }),
);

export type GetCredentialsForIdentityInput =
  typeof GetCredentialsForIdentityInput.Type;

export const GetIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    IdentityPoolId: IdentityPoolId,
    Logins: Schema.optionalKey(LoginsMap),
  }),
);

export type GetIdInput = typeof GetIdInput.Type;

export const GetOpenIdTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: IdentityId,
    Logins: Schema.optionalKey(LoginsMap),
  }),
);

export type GetOpenIdTokenInput = typeof GetOpenIdTokenInput.Type;

export const UnlinkIdentityInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityId: IdentityId,
    Logins: LoginsMap,
    LoginsToRemove: Schema.Array(IdentityProviderName),
  }),
);

export type UnlinkIdentityInput = typeof UnlinkIdentityInput.Type;

export const GetOpenIdTokenForDeveloperIdentityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityPoolId: IdentityPoolId,
      IdentityId: Schema.optionalKey(IdentityId),
      Logins: LoginsMap,
      PrincipalTags: Schema.optionalKey(PrincipalTags),
      TokenDuration: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    }),
  );

export type GetOpenIdTokenForDeveloperIdentityInput =
  typeof GetOpenIdTokenForDeveloperIdentityInput.Type;

export const GetPrincipalTagAttributeMapResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityPoolId: Schema.optionalKey(IdentityPoolId),
      IdentityProviderName: Schema.optionalKey(IdentityProviderName),
      UseDefaults: Schema.optionalKey(Schema.Boolean),
      PrincipalTags: Schema.optionalKey(PrincipalTags),
    }),
  );

export type GetPrincipalTagAttributeMapResponse =
  typeof GetPrincipalTagAttributeMapResponse.Type;

export const SetPrincipalTagAttributeMapInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityPoolId: IdentityPoolId,
      IdentityProviderName: IdentityProviderName,
      UseDefaults: Schema.optionalKey(Schema.Boolean),
      PrincipalTags: Schema.optionalKey(PrincipalTags),
    }),
  );

export type SetPrincipalTagAttributeMapInput =
  typeof SetPrincipalTagAttributeMapInput.Type;

export const SetPrincipalTagAttributeMapResponse =
  GetPrincipalTagAttributeMapResponse;

export type SetPrincipalTagAttributeMapResponse =
  typeof SetPrincipalTagAttributeMapResponse.Type;

export const RulesConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rules: Schema.Array(MappingRule).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(400).annotate({
        expected: "a value with a length of at most 400",
      }),
    ),
  }).annotate({ identifier: "RulesConfigurationType" }),
);

export type RulesConfigurationType = typeof RulesConfigurationType.Type;

export const RoleMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: RoleMappingType,
    AmbiguousRoleResolution: Schema.optionalKey(AmbiguousRoleResolutionType),
    RulesConfiguration: Schema.optionalKey(RulesConfigurationType),
  }).annotate({ identifier: "RoleMapping" }),
);

export type RoleMapping = typeof RoleMapping.Type;

export const RoleMappingMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, RoleMapping).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "RoleMappingMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RoleMappingMap = typeof RoleMappingMap.Type;

export const GetIdentityPoolRolesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityPoolId: Schema.optionalKey(IdentityPoolId),
      Roles: Schema.optionalKey(RolesMap),
      RoleMappings: Schema.optionalKey(RoleMappingMap),
    }),
);

export type GetIdentityPoolRolesResponse =
  typeof GetIdentityPoolRolesResponse.Type;

export const SetIdentityPoolRolesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityPoolId: IdentityPoolId,
    Roles: RolesMap,
    RoleMappings: Schema.optionalKey(RoleMappingMap),
  }),
);

export type SetIdentityPoolRolesInput = typeof SetIdentityPoolRolesInput.Type;
