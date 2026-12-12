// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-.]{1,126}[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws(-cn)?:cloudfront::[0-9]+:", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:cloudfront::[0-9]{12}:key-value-store\\/[0-9a-fA-F-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:cloudfront::[0-9]{12}:function\\/[a-zA-Z0-9-_]{1,64}$",
      "u",
    ),
  ),
);

export const AssociateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetDistributionId: Schema.String,
    Alias: Schema.String,
  }),
);

export type AssociateAliasRequest = {
  readonly TargetDistributionId: typeof Schema.String.Type;
  readonly Alias: typeof Schema.String.Type;
};

export const AccessDenied = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type AccessDenied = {
  readonly Message?: typeof Schema.String.Type;
};

export const IllegalUpdate = AccessDenied;

export type IllegalUpdate = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidArgument = AccessDenied;

export type InvalidArgument = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchDistribution = AccessDenied;

export type NoSuchDistribution = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionCNAMEs = AccessDenied;

export type TooManyDistributionCNAMEs = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociateDistributionTenantWebACLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String,
        WebACLArn: Schema.String,
        IfMatch: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type AssociateDistributionTenantWebACLRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly WebACLArn: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const AssociateDistributionTenantWebACLResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        WebACLArn: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type AssociateDistributionTenantWebACLResult = {
  readonly Id?: typeof Schema.String.Type;
  readonly WebACLArn?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const EntityLimitExceeded = AccessDenied;

export type EntityLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const EntityNotFound = AccessDenied;

export type EntityNotFound = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidIfMatchVersion = AccessDenied;

export type InvalidIfMatchVersion = {
  readonly Message?: typeof Schema.String.Type;
};

export const PreconditionFailed = AccessDenied;

export type PreconditionFailed = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociateDistributionWebACLRequest =
  AssociateDistributionTenantWebACLRequest;

export type AssociateDistributionWebACLRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly WebACLArn: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const AssociateDistributionWebACLResult =
  AssociateDistributionTenantWebACLResult;

export type AssociateDistributionWebACLResult = {
  readonly Id?: typeof Schema.String.Type;
  readonly WebACLArn?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const CopyDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PrimaryDistributionId: Schema.String,
      Staging: Schema.optionalKey(Schema.Boolean),
      IfMatch: Schema.optionalKey(Schema.String),
      CallerReference: Schema.String,
      Enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
);

export type CopyDistributionRequest = {
  readonly PrimaryDistributionId: typeof Schema.String.Type;
  readonly Staging?: typeof Schema.Boolean.Type;
  readonly IfMatch?: typeof Schema.String.Type;
  readonly CallerReference: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const CNAMEAlreadyExists = AccessDenied;

export type CNAMEAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const DistributionAlreadyExists = AccessDenied;

export type DistributionAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior =
  AccessDenied;

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior = {
  readonly Message?: typeof Schema.String.Type;
};

export const InconsistentQuantities = AccessDenied;

export type InconsistentQuantities = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDefaultRootObject = AccessDenied;

export type InvalidDefaultRootObject = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidErrorCode = AccessDenied;

export type InvalidErrorCode = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidForwardCookies = AccessDenied;

export type InvalidForwardCookies = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidFunctionAssociation = AccessDenied;

export type InvalidFunctionAssociation = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidGeoRestrictionParameter = AccessDenied;

export type InvalidGeoRestrictionParameter = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidHeadersForS3Origin = AccessDenied;

export type InvalidHeadersForS3Origin = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidLambdaFunctionAssociation = AccessDenied;

export type InvalidLambdaFunctionAssociation = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidLocationCode = AccessDenied;

export type InvalidLocationCode = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidMinimumProtocolVersion = AccessDenied;

export type InvalidMinimumProtocolVersion = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOrigin = AccessDenied;

export type InvalidOrigin = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOriginAccessControl = AccessDenied;

export type InvalidOriginAccessControl = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOriginAccessIdentity = AccessDenied;

export type InvalidOriginAccessIdentity = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOriginKeepaliveTimeout = AccessDenied;

export type InvalidOriginKeepaliveTimeout = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOriginReadTimeout = AccessDenied;

export type InvalidOriginReadTimeout = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidProtocolSettings = AccessDenied;

export type InvalidProtocolSettings = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidQueryStringParameters = AccessDenied;

export type InvalidQueryStringParameters = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidRelativePath = AccessDenied;

export type InvalidRelativePath = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidRequiredProtocol = AccessDenied;

export type InvalidRequiredProtocol = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidResponseCode = AccessDenied;

export type InvalidResponseCode = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTTLOrder = AccessDenied;

export type InvalidTTLOrder = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidViewerCertificate = AccessDenied;

export type InvalidViewerCertificate = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidWebACLId = AccessDenied;

export type InvalidWebACLId = {
  readonly Message?: typeof Schema.String.Type;
};

export const MissingBody = AccessDenied;

export type MissingBody = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchCachePolicy = AccessDenied;

export type NoSuchCachePolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchFieldLevelEncryptionConfig = AccessDenied;

export type NoSuchFieldLevelEncryptionConfig = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchOrigin = AccessDenied;

export type NoSuchOrigin = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchOriginRequestPolicy = AccessDenied;

export type NoSuchOriginRequestPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchRealtimeLogConfig = AccessDenied;

export type NoSuchRealtimeLogConfig = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchResponseHeadersPolicy = AccessDenied;

export type NoSuchResponseHeadersPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const RealtimeLogConfigOwnerMismatch = AccessDenied;

export type RealtimeLogConfigOwnerMismatch = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCacheBehaviors = AccessDenied;

export type TooManyCacheBehaviors = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCertificates = AccessDenied;

export type TooManyCertificates = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCookieNamesInWhiteList = AccessDenied;

export type TooManyCookieNamesInWhiteList = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributions = AccessDenied;

export type TooManyDistributions = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToCachePolicy = AccessDenied;

export type TooManyDistributionsAssociatedToCachePolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfig =
  AccessDenied;

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfig = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToKeyGroup = AccessDenied;

export type TooManyDistributionsAssociatedToKeyGroup = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToOriginAccessControl = AccessDenied;

export type TooManyDistributionsAssociatedToOriginAccessControl = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToOriginRequestPolicy = AccessDenied;

export type TooManyDistributionsAssociatedToOriginRequestPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsAssociatedToResponseHeadersPolicy =
  AccessDenied;

export type TooManyDistributionsAssociatedToResponseHeadersPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsWithFunctionAssociations = AccessDenied;

export type TooManyDistributionsWithFunctionAssociations = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsWithLambdaAssociations = AccessDenied;

export type TooManyDistributionsWithLambdaAssociations = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyDistributionsWithSingleFunctionARN = AccessDenied;

export type TooManyDistributionsWithSingleFunctionARN = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFunctionAssociations = AccessDenied;

export type TooManyFunctionAssociations = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyHeadersInForwardedValues = AccessDenied;

export type TooManyHeadersInForwardedValues = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyKeyGroupsAssociatedToDistribution = AccessDenied;

export type TooManyKeyGroupsAssociatedToDistribution = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyLambdaFunctionAssociations = AccessDenied;

export type TooManyLambdaFunctionAssociations = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyOriginCustomHeaders = AccessDenied;

export type TooManyOriginCustomHeaders = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyOriginGroupsPerDistribution = AccessDenied;

export type TooManyOriginGroupsPerDistribution = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyOrigins = AccessDenied;

export type TooManyOrigins = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyQueryStringParameters = AccessDenied;

export type TooManyQueryStringParameters = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyTrustedSigners = AccessDenied;

export type TooManyTrustedSigners = {
  readonly Message?: typeof Schema.String.Type;
};

export const TrustedKeyGroupDoesNotExist = AccessDenied;

export type TrustedKeyGroupDoesNotExist = {
  readonly Message?: typeof Schema.String.Type;
};

export const TrustedSignerDoesNotExist = AccessDenied;

export type TrustedSignerDoesNotExist = {
  readonly Message?: typeof Schema.String.Type;
};

export const EntityAlreadyExists = AccessDenied;

export type EntityAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTagging = AccessDenied;

export type InvalidTagging = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedOperation = AccessDenied;

export type UnsupportedOperation = {
  readonly Message?: typeof Schema.String.Type;
};

export const CachePolicyAlreadyExists = AccessDenied;

export type CachePolicyAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCachePolicies = AccessDenied;

export type TooManyCachePolicies = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCookiesInCachePolicy = AccessDenied;

export type TooManyCookiesInCachePolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyHeadersInCachePolicy = AccessDenied;

export type TooManyHeadersInCachePolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyQueryStringsInCachePolicy = AccessDenied;

export type TooManyQueryStringsInCachePolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const CloudFrontOriginAccessIdentityAlreadyExists = AccessDenied;

export type CloudFrontOriginAccessIdentityAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCloudFrontOriginAccessIdentities = AccessDenied;

export type TooManyCloudFrontOriginAccessIdentities = {
  readonly Message?: typeof Schema.String.Type;
};

export const EntitySizeLimitExceeded = AccessDenied;

export type EntitySizeLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const ContinuousDeploymentPolicyAlreadyExists = AccessDenied;

export type ContinuousDeploymentPolicyAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const StagingDistributionInUse = AccessDenied;

export type StagingDistributionInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyContinuousDeploymentPolicies = AccessDenied;

export type TooManyContinuousDeploymentPolicies = {
  readonly Message?: typeof Schema.String.Type;
};

export const ContinuousDeploymentPolicyInUse = AccessDenied;

export type ContinuousDeploymentPolicyInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const IllegalOriginAccessConfiguration = AccessDenied;

export type IllegalOriginAccessConfiguration = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDomainNameForOriginAccessControl = AccessDenied;

export type InvalidDomainNameForOriginAccessControl = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchContinuousDeploymentPolicy = AccessDenied;

export type NoSuchContinuousDeploymentPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAssociation = AccessDenied;

export type InvalidAssociation = {
  readonly Message?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionConfigAlreadyExists = AccessDenied;

export type FieldLevelEncryptionConfigAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchFieldLevelEncryptionProfile = AccessDenied;

export type NoSuchFieldLevelEncryptionProfile = {
  readonly Message?: typeof Schema.String.Type;
};

export const QueryArgProfileEmpty = AccessDenied;

export type QueryArgProfileEmpty = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionConfigs = AccessDenied;

export type TooManyFieldLevelEncryptionConfigs = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionContentTypeProfiles = AccessDenied;

export type TooManyFieldLevelEncryptionContentTypeProfiles = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionQueryArgProfiles = AccessDenied;

export type TooManyFieldLevelEncryptionQueryArgProfiles = {
  readonly Message?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionProfileAlreadyExists = AccessDenied;

export type FieldLevelEncryptionProfileAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionProfileSizeExceeded = AccessDenied;

export type FieldLevelEncryptionProfileSizeExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchPublicKey = AccessDenied;

export type NoSuchPublicKey = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionEncryptionEntities = AccessDenied;

export type TooManyFieldLevelEncryptionEncryptionEntities = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionFieldPatterns = AccessDenied;

export type TooManyFieldLevelEncryptionFieldPatterns = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFieldLevelEncryptionProfiles = AccessDenied;

export type TooManyFieldLevelEncryptionProfiles = {
  readonly Message?: typeof Schema.String.Type;
};

export const FunctionAlreadyExists = AccessDenied;

export type FunctionAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const FunctionSizeLimitExceeded = AccessDenied;

export type FunctionSizeLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyFunctions = AccessDenied;

export type TooManyFunctions = {
  readonly Message?: typeof Schema.String.Type;
};

export const BatchTooLarge = AccessDenied;

export type BatchTooLarge = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyInvalidationsInProgress = AccessDenied;

export type TooManyInvalidationsInProgress = {
  readonly Message?: typeof Schema.String.Type;
};

export const KeyGroupAlreadyExists = AccessDenied;

export type KeyGroupAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyKeyGroups = AccessDenied;

export type TooManyKeyGroups = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyPublicKeysInKeyGroup = AccessDenied;

export type TooManyPublicKeysInKeyGroup = {
  readonly Message?: typeof Schema.String.Type;
};

export const MonitoringSubscriptionAlreadyExists = AccessDenied;

export type MonitoringSubscriptionAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const OriginAccessControlAlreadyExists = AccessDenied;

export type OriginAccessControlAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyOriginAccessControls = AccessDenied;

export type TooManyOriginAccessControls = {
  readonly Message?: typeof Schema.String.Type;
};

export const OriginRequestPolicyAlreadyExists = AccessDenied;

export type OriginRequestPolicyAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCookiesInOriginRequestPolicy = AccessDenied;

export type TooManyCookiesInOriginRequestPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyHeadersInOriginRequestPolicy = AccessDenied;

export type TooManyHeadersInOriginRequestPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyOriginRequestPolicies = AccessDenied;

export type TooManyOriginRequestPolicies = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyQueryStringsInOriginRequestPolicy = AccessDenied;

export type TooManyQueryStringsInOriginRequestPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const PublicKeyAlreadyExists = AccessDenied;

export type PublicKeyAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyPublicKeys = AccessDenied;

export type TooManyPublicKeys = {
  readonly Message?: typeof Schema.String.Type;
};

export const RealtimeLogConfigAlreadyExists = AccessDenied;

export type RealtimeLogConfigAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyRealtimeLogConfigs = AccessDenied;

export type TooManyRealtimeLogConfigs = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyAlreadyExists = AccessDenied;

export type ResponseHeadersPolicyAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooLongCSPInResponseHeadersPolicy = AccessDenied;

export type TooLongCSPInResponseHeadersPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyCustomHeadersInResponseHeadersPolicy = AccessDenied;

export type TooManyCustomHeadersInResponseHeadersPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyRemoveHeadersInResponseHeadersPolicy = AccessDenied;

export type TooManyRemoveHeadersInResponseHeadersPolicy = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyResponseHeadersPolicies = AccessDenied;

export type TooManyResponseHeadersPolicies = {
  readonly Message?: typeof Schema.String.Type;
};

export const StreamingDistributionAlreadyExists = AccessDenied;

export type StreamingDistributionAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyStreamingDistributionCNAMEs = AccessDenied;

export type TooManyStreamingDistributionCNAMEs = {
  readonly Message?: typeof Schema.String.Type;
};

export const TooManyStreamingDistributions = AccessDenied;

export type TooManyStreamingDistributions = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteAnycastIpListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    IfMatch: Schema.String,
  }),
);

export type DeleteAnycastIpListRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const CannotDeleteEntityWhileInUse = AccessDenied;

export type CannotDeleteEntityWhileInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const IllegalDelete = AccessDenied;

export type IllegalDelete = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteCachePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteCachePolicyRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const CachePolicyInUse = AccessDenied;

export type CachePolicyInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteCloudFrontOriginAccessIdentityRequest =
  DeleteCachePolicyRequest;

export type DeleteCloudFrontOriginAccessIdentityRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const CloudFrontOriginAccessIdentityInUse = AccessDenied;

export type CloudFrontOriginAccessIdentityInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchCloudFrontOriginAccessIdentity = AccessDenied;

export type NoSuchCloudFrontOriginAccessIdentity = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteConnectionFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
      IfMatch: Schema.String,
    }),
);

export type DeleteConnectionFunctionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const DeleteConnectionGroupRequest = DeleteAnycastIpListRequest;

export type DeleteConnectionGroupRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const ResourceNotDisabled = AccessDenied;

export type ResourceNotDisabled = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteContinuousDeploymentPolicyRequest = DeleteCachePolicyRequest;

export type DeleteContinuousDeploymentPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const DeleteDistributionRequest = DeleteCachePolicyRequest;

export type DeleteDistributionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const DistributionNotDisabled = AccessDenied;

export type DistributionNotDisabled = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceInUse = AccessDenied;

export type ResourceInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteDistributionTenantRequest = DeleteAnycastIpListRequest;

export type DeleteDistributionTenantRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const DeleteFieldLevelEncryptionConfigRequest = DeleteCachePolicyRequest;

export type DeleteFieldLevelEncryptionConfigRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionConfigInUse = AccessDenied;

export type FieldLevelEncryptionConfigInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteFieldLevelEncryptionProfileRequest =
  DeleteCachePolicyRequest;

export type DeleteFieldLevelEncryptionProfileRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionProfileInUse = AccessDenied;

export type FieldLevelEncryptionProfileInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    IfMatch: Schema.String,
  }),
);

export type DeleteFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const FunctionInUse = AccessDenied;

export type FunctionInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoSuchFunctionExists = AccessDenied;

export type NoSuchFunctionExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteKeyGroupRequest = DeleteCachePolicyRequest;

export type DeleteKeyGroupRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const NoSuchResource = AccessDenied;

export type NoSuchResource = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteKeyValueStoreRequest = DeleteFunctionRequest;

export type DeleteKeyValueStoreRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const DeleteMonitoringSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DistributionId: Schema.String,
    }),
  );

export type DeleteMonitoringSubscriptionRequest = {
  readonly DistributionId: typeof Schema.String.Type;
};

export const DeleteMonitoringSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlEmptyStructure(Schema.Record(Schema.String, Schema.Never)),
  );

export type DeleteMonitoringSubscriptionResult = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const NoSuchMonitoringSubscription = AccessDenied;

export type NoSuchMonitoringSubscription = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteOriginAccessControlRequest = DeleteCachePolicyRequest;

export type DeleteOriginAccessControlRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const NoSuchOriginAccessControl = AccessDenied;

export type NoSuchOriginAccessControl = {
  readonly Message?: typeof Schema.String.Type;
};

export const OriginAccessControlInUse = AccessDenied;

export type OriginAccessControlInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteOriginRequestPolicyRequest = DeleteCachePolicyRequest;

export type DeleteOriginRequestPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const OriginRequestPolicyInUse = AccessDenied;

export type OriginRequestPolicyInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeletePublicKeyRequest = DeleteCachePolicyRequest;

export type DeletePublicKeyRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const PublicKeyInUse = AccessDenied;

export type PublicKeyInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteRealtimeLogConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
        ARN: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DeleteRealtimeLogConfigRequest = {
  readonly Name?: typeof Schema.String.Type;
  readonly ARN?: typeof Schema.String.Type;
};

export const RealtimeLogConfigInUse = AccessDenied;

export type RealtimeLogConfigInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ResourceArn: Schema.String,
      }),
    ),
);

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: typeof Schema.String.Type;
};

export const DeleteResponseHeadersPolicyRequest = DeleteCachePolicyRequest;

export type DeleteResponseHeadersPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyInUse = AccessDenied;

export type ResponseHeadersPolicyInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteStreamingDistributionRequest = DeleteCachePolicyRequest;

export type DeleteStreamingDistributionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const NoSuchStreamingDistribution = AccessDenied;

export type NoSuchStreamingDistribution = {
  readonly Message?: typeof Schema.String.Type;
};

export const StreamingDistributionNotDisabled = AccessDenied;

export type StreamingDistributionNotDisabled = {
  readonly Message?: typeof Schema.String.Type;
};

export const DeleteTrustStoreRequest = DeleteConnectionFunctionRequest;

export type DeleteTrustStoreRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const DeleteVpcOriginRequest = DeleteAnycastIpListRequest;

export type DeleteVpcOriginRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const DescribeKeyValueStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    }),
);

export type DescribeKeyValueStoreRequest = {
  readonly Name: typeof Schema.String.Type;
};

export const DisassociateDistributionTenantWebACLRequest =
  DeleteCachePolicyRequest;

export type DisassociateDistributionTenantWebACLRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const DisassociateDistributionTenantWebACLResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DisassociateDistributionTenantWebACLResult = {
  readonly Id?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const DisassociateDistributionWebACLRequest = DeleteCachePolicyRequest;

export type DisassociateDistributionWebACLRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const DisassociateDistributionWebACLResult =
  DisassociateDistributionTenantWebACLResult;

export type DisassociateDistributionWebACLResult = {
  readonly Id?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetAnycastIpListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
  }),
);

export type GetAnycastIpListRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetCachePolicyRequest = GetAnycastIpListRequest;

export type GetCachePolicyRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetCachePolicyConfigRequest = GetAnycastIpListRequest;

export type GetCachePolicyConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetCloudFrontOriginAccessIdentityRequest = GetAnycastIpListRequest;

export type GetCloudFrontOriginAccessIdentityRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetCloudFrontOriginAccessIdentityConfigRequest =
  GetAnycastIpListRequest;

export type GetCloudFrontOriginAccessIdentityConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetConnectionFunctionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionCode: Schema.optionalKey(
          Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
        ),
        ETag: Schema.optionalKey(Schema.String),
        ContentType: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetConnectionFunctionResult = {
  readonly ConnectionFunctionCode?: typeof Schema.Uint8Array.Type;
  readonly ETag?: typeof Schema.String.Type;
  readonly ContentType?: typeof Schema.String.Type;
};

export const GetConnectionGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: Schema.String,
  }),
);

export type GetConnectionGroupRequest = {
  readonly Identifier: typeof Schema.String.Type;
};

export const GetConnectionGroupByRoutingEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RoutingEndpoint: Schema.String,
    }),
  );

export type GetConnectionGroupByRoutingEndpointRequest = {
  readonly RoutingEndpoint: typeof Schema.String.Type;
};

export const GetContinuousDeploymentPolicyRequest = GetAnycastIpListRequest;

export type GetContinuousDeploymentPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetContinuousDeploymentPolicyConfigRequest =
  GetAnycastIpListRequest;

export type GetContinuousDeploymentPolicyConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetDistributionRequest = GetAnycastIpListRequest;

export type GetDistributionRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetDistributionConfigRequest = GetAnycastIpListRequest;

export type GetDistributionConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetDistributionTenantRequest = GetConnectionGroupRequest;

export type GetDistributionTenantRequest = {
  readonly Identifier: typeof Schema.String.Type;
};

export const GetDistributionTenantByDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Domain: Schema.String,
    }),
  );

export type GetDistributionTenantByDomainRequest = {
  readonly Domain: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionRequest = GetAnycastIpListRequest;

export type GetFieldLevelEncryptionRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionConfigRequest = GetAnycastIpListRequest;

export type GetFieldLevelEncryptionConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionProfileRequest = GetAnycastIpListRequest;

export type GetFieldLevelEncryptionProfileRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionProfileConfigRequest =
  GetAnycastIpListRequest;

export type GetFieldLevelEncryptionProfileConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetFunctionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionCode: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      ETag: Schema.optionalKey(Schema.String),
      ContentType: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetFunctionResult = {
  readonly FunctionCode?: typeof Schema.Uint8Array.Type;
  readonly ETag?: typeof Schema.String.Type;
  readonly ContentType?: typeof Schema.String.Type;
};

export const GetInvalidationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionId: Schema.String,
    Id: Schema.String,
  }),
);

export type GetInvalidationRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly Id: typeof Schema.String.Type;
};

export const NoSuchInvalidation = AccessDenied;

export type NoSuchInvalidation = {
  readonly Message?: typeof Schema.String.Type;
};

export const GetInvalidationForDistributionTenantRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DistributionTenantId: Schema.String,
      Id: Schema.String,
    }),
  );

export type GetInvalidationForDistributionTenantRequest = {
  readonly DistributionTenantId: typeof Schema.String.Type;
  readonly Id: typeof Schema.String.Type;
};

export const GetKeyGroupRequest = GetAnycastIpListRequest;

export type GetKeyGroupRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetKeyGroupConfigRequest = GetAnycastIpListRequest;

export type GetKeyGroupConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetManagedCertificateDetailsRequest = GetConnectionGroupRequest;

export type GetManagedCertificateDetailsRequest = {
  readonly Identifier: typeof Schema.String.Type;
};

export const GetMonitoringSubscriptionRequest =
  DeleteMonitoringSubscriptionRequest;

export type GetMonitoringSubscriptionRequest = {
  readonly DistributionId: typeof Schema.String.Type;
};

export const GetOriginAccessControlRequest = GetAnycastIpListRequest;

export type GetOriginAccessControlRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetOriginAccessControlConfigRequest = GetAnycastIpListRequest;

export type GetOriginAccessControlConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetOriginRequestPolicyRequest = GetAnycastIpListRequest;

export type GetOriginRequestPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetOriginRequestPolicyConfigRequest = GetAnycastIpListRequest;

export type GetOriginRequestPolicyConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetPublicKeyRequest = GetAnycastIpListRequest;

export type GetPublicKeyRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetPublicKeyConfigRequest = GetAnycastIpListRequest;

export type GetPublicKeyConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetRealtimeLogConfigRequest = DeleteRealtimeLogConfigRequest;

export type GetRealtimeLogConfigRequest = {
  readonly Name?: typeof Schema.String.Type;
  readonly ARN?: typeof Schema.String.Type;
};

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = {
  readonly ResourceArn: typeof Schema.String.Type;
};

export const GetResourcePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceArn: Schema.optionalKey(Schema.String),
      PolicyDocument: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetResourcePolicyResult = {
  readonly ResourceArn?: typeof Schema.String.Type;
  readonly PolicyDocument?: typeof Schema.String.Type;
};

export const GetResponseHeadersPolicyRequest = GetAnycastIpListRequest;

export type GetResponseHeadersPolicyRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetResponseHeadersPolicyConfigRequest = GetAnycastIpListRequest;

export type GetResponseHeadersPolicyConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetStreamingDistributionRequest = GetAnycastIpListRequest;

export type GetStreamingDistributionRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetStreamingDistributionConfigRequest = GetAnycastIpListRequest;

export type GetStreamingDistributionConfigRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const GetTrustStoreRequest = GetConnectionGroupRequest;

export type GetTrustStoreRequest = {
  readonly Identifier: typeof Schema.String.Type;
};

export const GetVpcOriginRequest = GetAnycastIpListRequest;

export type GetVpcOriginRequest = {
  readonly Id: typeof Schema.String.Type;
};

export const ListAnycastIpListsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListAnycastIpListsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListCloudFrontOriginAccessIdentitiesRequest =
  ListAnycastIpListsRequest;

export type ListCloudFrontOriginAccessIdentitiesRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListConflictingAliasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DistributionId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(25).annotate({
          expected: "a string with at most 25 code points",
        }),
      ),
      Alias: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      ),
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListConflictingAliasesRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly Alias: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListContinuousDeploymentPoliciesRequest =
  ListAnycastIpListsRequest;

export type ListContinuousDeploymentPoliciesRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionTenantsByCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        WebACLArn: Schema.optionalKey(Schema.String),
        CertificateArn: Schema.optionalKey(Schema.String),
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type ListDistributionTenantsByCustomizationRequest = {
  readonly WebACLArn?: typeof Schema.String.Type;
  readonly CertificateArn?: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionsRequest = ListAnycastIpListsRequest;

export type ListDistributionsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionsByAnycastIpListIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AnycastIpListId: Schema.String,
    }),
  );

export type ListDistributionsByAnycastIpListIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly AnycastIpListId: typeof Schema.String.Type;
};

export const ListDistributionsByCachePolicyIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CachePolicyId: Schema.String,
    }),
  );

export type ListDistributionsByCachePolicyIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly CachePolicyId: typeof Schema.String.Type;
};

export const ListDistributionsByConnectionFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ConnectionFunctionIdentifier: Schema.String,
    }),
  );

export type ListDistributionsByConnectionFunctionRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly ConnectionFunctionIdentifier: typeof Schema.String.Type;
};

export const ListDistributionsByKeyGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KeyGroupId: Schema.String,
    }),
  );

export type ListDistributionsByKeyGroupRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly KeyGroupId: typeof Schema.String.Type;
};

export const ListDistributionsByOriginRequestPolicyIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OriginRequestPolicyId: Schema.String,
    }),
  );

export type ListDistributionsByOriginRequestPolicyIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly OriginRequestPolicyId: typeof Schema.String.Type;
};

export const ListDistributionsByOwnedResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListDistributionsByOwnedResourceRequest = {
  readonly ResourceArn: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionsByRealtimeLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        RealtimeLogConfigName: Schema.optionalKey(Schema.String),
        RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type ListDistributionsByRealtimeLogConfigRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly RealtimeLogConfigName?: typeof Schema.String.Type;
  readonly RealtimeLogConfigArn?: typeof Schema.String.Type;
};

export const ListDistributionsByResponseHeadersPolicyIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ResponseHeadersPolicyId: Schema.String,
    }),
  );

export type ListDistributionsByResponseHeadersPolicyIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly ResponseHeadersPolicyId: typeof Schema.String.Type;
};

export const ListDistributionsByTrustStoreRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustStoreIdentifier: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListDistributionsByTrustStoreRequest = {
  readonly TrustStoreIdentifier: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionsByVpcOriginIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      VpcOriginId: Schema.String,
    }),
  );

export type ListDistributionsByVpcOriginIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly VpcOriginId: typeof Schema.String.Type;
};

export const ListDistributionsByWebACLIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      WebACLId: Schema.String,
    }),
  );

export type ListDistributionsByWebACLIdRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly WebACLId: typeof Schema.String.Type;
};

export const ListFieldLevelEncryptionConfigsRequest = ListAnycastIpListsRequest;

export type ListFieldLevelEncryptionConfigsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListFieldLevelEncryptionProfilesRequest =
  ListAnycastIpListsRequest;

export type ListFieldLevelEncryptionProfilesRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListInvalidationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionId: Schema.String,
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type ListInvalidationsRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListInvalidationsForDistributionTenantRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListInvalidationsForDistributionTenantRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListKeyGroupsRequest = ListAnycastIpListsRequest;

export type ListKeyGroupsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListKeyValueStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListKeyValueStoresRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Status?: typeof Schema.String.Type;
};

export const ListOriginAccessControlsRequest = ListAnycastIpListsRequest;

export type ListOriginAccessControlsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListPublicKeysRequest = ListAnycastIpListsRequest;

export type ListPublicKeysRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListRealtimeLogConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type ListRealtimeLogConfigsRequest = {
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Marker?: typeof Schema.String.Type;
};

export const ListStreamingDistributionsRequest = ListAnycastIpListsRequest;

export type ListStreamingDistributionsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(schemaPattern_3),
  }),
);

export type ListTagsForResourceRequest = {
  readonly Resource: typeof Schema.String.Type;
};

export const ListTrustStoresRequest = ListAnycastIpListsRequest;

export type ListTrustStoresRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListVpcOriginsRequest = ListAnycastIpListsRequest;

export type ListVpcOriginsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const PublishConnectionFunctionRequest = DeleteConnectionFunctionRequest;

export type PublishConnectionFunctionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const PublishFunctionRequest = DeleteFunctionRequest;

export type PublishFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceArn: Schema.String,
      PolicyDocument: Schema.String,
    }),
  ),
);

export type PutResourcePolicyRequest = {
  readonly ResourceArn: typeof Schema.String.Type;
  readonly PolicyDocument: typeof Schema.String.Type;
};

export const PutResourcePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceArn: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type PutResourcePolicyResult = {
  readonly ResourceArn?: typeof Schema.String.Type;
};

export const TestFunctionFailed = AccessDenied;

export type TestFunctionFailed = {
  readonly Message?: typeof Schema.String.Type;
};

export const UpdateConnectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String,
        Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
        IfMatch: Schema.String,
        AnycastIpListId: Schema.optionalKey(Schema.String),
        Enabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type UpdateConnectionGroupRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly Ipv6Enabled?: typeof Schema.Boolean.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const UpdateDistributionWithStagingConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      StagingDistributionId: Schema.optionalKey(Schema.String),
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateDistributionWithStagingConfigRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly StagingDistributionId?: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const UpdateDomainAssociationResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Domain: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type UpdateDomainAssociationResult = {
  readonly Domain?: typeof Schema.String.Type;
  readonly ResourceId?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateKeyValueStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Comment: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
      IfMatch: Schema.String,
    }),
  ),
);

export type UpdateKeyValueStoreRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly Comment: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const CannotChangeImmutablePublicKeyFields = AccessDenied;

export type CannotChangeImmutablePublicKeyFields = {
  readonly Message?: typeof Schema.String.Type;
};

export const CannotUpdateEntityWhileInUse = AccessDenied;

export type CannotUpdateEntityWhileInUse = {
  readonly Message?: typeof Schema.String.Type;
};

export const VerifyDnsConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Domain: Schema.optionalKey(Schema.String),
        Identifier: Schema.String,
      }),
    ),
);

export type VerifyDnsConfigurationRequest = {
  readonly Domain?: typeof Schema.String.Type;
  readonly Identifier: typeof Schema.String.Type;
};

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("ipv6"),
    Schema.Literal("dualstack"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = "ipv4" | "ipv6" | "dualstack";

export const CloudFrontOriginAccessIdentityConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CallerReference: Schema.String,
      Comment: Schema.String,
    }).annotate({ identifier: "CloudFrontOriginAccessIdentityConfig" }),
  );

export type CloudFrontOriginAccessIdentityConfig = {
  readonly CallerReference: typeof Schema.String.Type;
  readonly Comment: typeof Schema.String.Type;
};

export const DomainItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.String,
  }).annotate({ identifier: "DomainItem" }),
);

export type DomainItem = {
  readonly Domain: typeof Schema.String.Type;
};

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_4,
    ),
    Value: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = {
  readonly Name: typeof Schema.String.Type;
  readonly Value: typeof Schema.String.Type;
};

export const KeyGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Items: awsXmlList(Schema.Array(Schema.String), "PublicKey"),
    Comment: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KeyGroupConfig" }),
);

export type KeyGroupConfig = {
  readonly Name: typeof Schema.String.Type;
  readonly Items: ReadonlyArray<typeof Schema.String.Type>;
  readonly Comment?: typeof Schema.String.Type;
};

export const KeyValueStore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Id: Schema.String,
    Comment: Schema.String,
    ARN: Schema.String,
    Status: Schema.optionalKey(Schema.String),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "KeyValueStore" }),
);

export type KeyValueStore = {
  readonly Name: typeof Schema.String.Type;
  readonly Id: typeof Schema.String.Type;
  readonly Comment: typeof Schema.String.Type;
  readonly ARN: typeof Schema.String.Type;
  readonly Status?: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
};

export const PublicKeyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallerReference: Schema.String,
    Name: Schema.String,
    EncodedKey: Schema.String,
    Comment: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PublicKeyConfig" }),
);

export type PublicKeyConfig = {
  readonly CallerReference: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly EncodedKey: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
};

export const FunctionStage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DEVELOPMENT"),
    Schema.Literal("LIVE"),
  ]).annotate({ identifier: "FunctionStage" }),
);

export type FunctionStage = "DEVELOPMENT" | "LIVE";

export const CachePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("managed"), Schema.Literal("custom")]).annotate({
    identifier: "CachePolicyType",
  }),
);

export type CachePolicyType = "managed" | "custom";

export const ConnectionGroupAssociationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AnycastIpListId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "ConnectionGroupAssociationFilter" }),
    ),
  );

export type ConnectionGroupAssociationFilter = {
  readonly AnycastIpListId?: typeof Schema.String.Type;
};

export const ConnectionGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Name: Schema.String,
    Arn: Schema.String,
    RoutingEndpoint: Schema.String,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    ETag: Schema.String,
    AnycastIpListId: Schema.optionalKey(Schema.String),
    Enabled: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(Schema.String),
    IsDefault: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ConnectionGroupSummary" }),
);

export type ConnectionGroupSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly RoutingEndpoint: typeof Schema.String.Type;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly ETag: typeof Schema.String.Type;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly Status?: typeof Schema.String.Type;
  readonly IsDefault?: typeof Schema.Boolean.Type;
};

export const DistributionTenantAssociationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DistributionId: Schema.optionalKey(Schema.String),
        ConnectionGroupId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "DistributionTenantAssociationFilter" }),
    ),
  );

export type DistributionTenantAssociationFilter = {
  readonly DistributionId?: typeof Schema.String.Type;
  readonly ConnectionGroupId?: typeof Schema.String.Type;
};

export const DistributionIdList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "DistributionId"),
    ),
  }).annotate({ identifier: "DistributionIdList" }),
);

export type DistributionIdList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("direct"),
    Schema.Literal("tenant-only"),
  ]).annotate({ identifier: "ConnectionMode" }),
);

export type ConnectionMode = "direct" | "tenant-only";

export const DistributionResourceId = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DistributionId: Schema.optionalKey(Schema.String),
      DistributionTenantId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DistributionResourceId" }),
  ),
);

export type DistributionResourceId = {
  readonly DistributionId?: typeof Schema.String.Type;
  readonly DistributionTenantId?: typeof Schema.String.Type;
};

export const OriginRequestPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("managed"), Schema.Literal("custom")]).annotate({
    identifier: "OriginRequestPolicyType",
  }),
);

export type OriginRequestPolicyType = "managed" | "custom";

export const ResponseHeadersPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("managed"), Schema.Literal("custom")]).annotate({
    identifier: "ResponseHeadersPolicyType",
  }),
);

export type ResponseHeadersPolicyType = "managed" | "custom";

export const TagKeys = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
              schemaPattern_5,
            ),
          ),
          "Key",
        ),
      ),
    }).annotate({ identifier: "TagKeys" }),
  ),
);

export type TagKeys = {
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_5,
    ),
    Value: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern_5,
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: typeof Schema.String.Type;
  readonly Value?: typeof Schema.String.Type;
};

export const IpamCidrStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("provisioned"),
    Schema.Literal("failed-provision"),
    Schema.Literal("provisioning"),
    Schema.Literal("deprovisioned"),
    Schema.Literal("failed-deprovision"),
    Schema.Literal("deprovisioning"),
    Schema.Literal("advertised"),
    Schema.Literal("failed-advertise"),
    Schema.Literal("advertising"),
    Schema.Literal("withdrawn"),
    Schema.Literal("failed-withdraw"),
    Schema.Literal("withdrawing"),
  ]).annotate({ identifier: "IpamCidrStatus" }),
);

export type IpamCidrStatus =
  | "provisioned"
  | "failed-provision"
  | "provisioning"
  | "deprovisioned"
  | "failed-deprovision"
  | "deprovisioning"
  | "advertised"
  | "failed-advertise"
  | "advertising"
  | "withdrawn"
  | "failed-withdraw"
  | "withdrawing";

export const FunctionRuntime = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cloudfront-js-1.0"),
    Schema.Literal("cloudfront-js-2.0"),
  ]).annotate({ identifier: "FunctionRuntime" }),
);

export type FunctionRuntime = "cloudfront-js-1.0" | "cloudfront-js-2.0";

export const StagingDistributionDnsNames = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "DnsName"),
      ),
    }).annotate({ identifier: "StagingDistributionDnsNames" }),
);

export type StagingDistributionDnsNames = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const Aliases = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "CNAME")),
  }).annotate({ identifier: "Aliases" }),
);

export type Aliases = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
      IncludeCookies: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Bucket: Schema.optionalKey(Schema.String.annotate({ default: "" })),
      Prefix: Schema.optionalKey(Schema.String.annotate({ default: "" })),
    }).annotate({ identifier: "LoggingConfig" }),
  ),
);

export type LoggingConfig = {
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly IncludeCookies?: typeof Schema.Boolean.Type;
  readonly Bucket?: typeof Schema.String.Type;
  readonly Prefix?: typeof Schema.String.Type;
};

export const PriceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PriceClass_100"),
    Schema.Literal("PriceClass_200"),
    Schema.Literal("PriceClass_All"),
    Schema.Literal("None"),
  ]).annotate({ identifier: "PriceClass" }),
);

export type PriceClass =
  | "PriceClass_100"
  | "PriceClass_200"
  | "PriceClass_All"
  | "None";

export const HttpVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("http1.1"),
    Schema.Literal("http2"),
    Schema.Literal("http3"),
    Schema.Literal("http2and3"),
  ]).annotate({ identifier: "HttpVersion" }),
);

export type HttpVersion = "http1.1" | "http2" | "http3" | "http2and3";

export const ConnectionFunctionAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    }).annotate({ identifier: "ConnectionFunctionAssociation" }),
);

export type ConnectionFunctionAssociation = {
  readonly Id: typeof Schema.String.Type;
};

export const CacheTagConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HeaderName: Schema.String,
  }).annotate({ identifier: "CacheTagConfig" }),
);

export type CacheTagConfig = {
  readonly HeaderName: typeof Schema.String.Type;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String,
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly Arn: typeof Schema.String.Type;
};

export const ValidationTokenHost = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cloudfront"),
    Schema.Literal("self-hosted"),
  ]).annotate({ identifier: "ValidationTokenHost" }),
);

export type ValidationTokenHost = "cloudfront" | "self-hosted";

export const CertificateTransparencyLoggingPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "CertificateTransparencyLoggingPreference" }),
  );

export type CertificateTransparencyLoggingPreference = "enabled" | "disabled";

export const Paths = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Path")),
  }).annotate({ identifier: "Paths" }),
);

export type Paths = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ImportSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("S3").annotate({ identifier: "ImportSourceType" }),
);

export type ImportSourceType = "S3";

export const OriginAccessControlSigningProtocols =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("sigv4"), Schema.Literal("sigv4a")]).annotate({
      identifier: "OriginAccessControlSigningProtocols",
    }),
  );

export type OriginAccessControlSigningProtocols = "sigv4" | "sigv4a";

export const OriginAccessControlSigningBehaviors =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("never"),
      Schema.Literal("always"),
      Schema.Literal("no-override"),
      Schema.Literal("always-amz-auth"),
    ]).annotate({ identifier: "OriginAccessControlSigningBehaviors" }),
  );

export type OriginAccessControlSigningBehaviors =
  | "never"
  | "always"
  | "no-override"
  | "always-amz-auth";

export const OriginAccessControlOriginTypes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("s3"),
      Schema.Literal("mediastore"),
      Schema.Literal("mediapackagev2"),
      Schema.Literal("lambda"),
    ]).annotate({ identifier: "OriginAccessControlOriginTypes" }),
);

export type OriginAccessControlOriginTypes =
  | "s3"
  | "mediastore"
  | "mediapackagev2"
  | "lambda";

export const KinesisStreamConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleARN: Schema.String,
    StreamARN: Schema.String,
  }).annotate({ identifier: "KinesisStreamConfig" }),
);

export type KinesisStreamConfig = {
  readonly RoleARN: typeof Schema.String.Type;
  readonly StreamARN: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyServerTimingHeadersConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Enabled: Schema.Boolean,
      SamplingRate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({
      identifier: "ResponseHeadersPolicyServerTimingHeadersConfig",
    }),
  );

export type ResponseHeadersPolicyServerTimingHeadersConfig = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly SamplingRate?: typeof Schema.Number.Type;
};

export const S3Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
    OriginAccessIdentity: Schema.String,
  }).annotate({ identifier: "S3Origin" }),
);

export type S3Origin = {
  readonly DomainName: typeof Schema.String.Type;
  readonly OriginAccessIdentity: typeof Schema.String.Type;
};

export const StreamingLoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Bucket: Schema.String,
    Prefix: Schema.String,
  }).annotate({ identifier: "StreamingLoggingConfig" }),
);

export type StreamingLoggingConfig = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Bucket: typeof Schema.String.Type;
  readonly Prefix: typeof Schema.String.Type;
};

export const TrustedSigners = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "AwsAccountNumber"),
    ),
  }).annotate({ identifier: "TrustedSigners" }),
);

export type TrustedSigners = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const CaCertificatesBundleS3Location = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String,
      Region: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
        schemaPattern_6,
      ),
      Version: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CaCertificatesBundleS3Location" }),
);

export type CaCertificatesBundleS3Location = {
  readonly Bucket: typeof Schema.String.Type;
  readonly Key: typeof Schema.String.Type;
  readonly Region: typeof Schema.String.Type;
  readonly Version?: typeof Schema.String.Type;
};

export const TrustStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("active"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "TrustStoreStatus" }),
);

export type TrustStoreStatus = "pending" | "active" | "failed";

export const OriginProtocolPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("http-only"),
    Schema.Literal("match-viewer"),
    Schema.Literal("https-only"),
  ]).annotate({ identifier: "OriginProtocolPolicy" }),
);

export type OriginProtocolPolicy = "http-only" | "match-viewer" | "https-only";

export const VpcIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("dualstack")]).annotate({
    identifier: "VpcIpAddressType",
  }),
);

export type VpcIpAddressType = "ipv4" | "dualstack";

export const ManagedCertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending-validation"),
    Schema.Literal("issued"),
    Schema.Literal("inactive"),
    Schema.Literal("expired"),
    Schema.Literal("validation-timed-out"),
    Schema.Literal("revoked"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "ManagedCertificateStatus" }),
);

export type ManagedCertificateStatus =
  | "pending-validation"
  | "issued"
  | "inactive"
  | "expired"
  | "validation-timed-out"
  | "revoked"
  | "failed";

export const ValidationTokenDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.String,
    RedirectTo: Schema.optionalKey(Schema.String),
    RedirectFrom: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ValidationTokenDetail" }),
);

export type ValidationTokenDetail = {
  readonly Domain: typeof Schema.String.Type;
  readonly RedirectTo?: typeof Schema.String.Type;
  readonly RedirectFrom?: typeof Schema.String.Type;
};

export const CloudFrontOriginAccessIdentitySummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      S3CanonicalUserId: Schema.String,
      Comment: Schema.String,
    }).annotate({ identifier: "CloudFrontOriginAccessIdentitySummary" }),
  );

export type CloudFrontOriginAccessIdentitySummary = {
  readonly Id: typeof Schema.String.Type;
  readonly S3CanonicalUserId: typeof Schema.String.Type;
  readonly Comment: typeof Schema.String.Type;
};

export const ConflictingAlias = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Alias: Schema.optionalKey(Schema.String),
      DistributionId: Schema.optionalKey(Schema.String),
      AccountId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ConflictingAlias" }),
  ),
);

export type ConflictingAlias = {
  readonly Alias?: typeof Schema.String.Type;
  readonly DistributionId?: typeof Schema.String.Type;
  readonly AccountId?: typeof Schema.String.Type;
};

export const DistributionIdOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionId: Schema.String,
    OwnerAccountId: Schema.String,
  }).annotate({ identifier: "DistributionIdOwner" }),
);

export type DistributionIdOwner = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly OwnerAccountId: typeof Schema.String.Type;
};

export const DistributionResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("distribution"),
    Schema.Literal("distribution-tenant"),
  ]).annotate({ identifier: "DistributionResourceType" }),
);

export type DistributionResourceType = "distribution" | "distribution-tenant";

export const InvalidationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    CreateTime: Schema.String.annotate({ format: "date-time" }),
    Status: Schema.String,
  }).annotate({ identifier: "InvalidationSummary" }),
);

export type InvalidationSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly CreateTime: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
};

export const PublicKeySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Name: Schema.String,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    EncodedKey: Schema.String,
    Comment: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PublicKeySummary" }),
);

export type PublicKeySummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly EncodedKey: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
};

export const DnsConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("valid-configuration"),
    Schema.Literal("invalid-configuration"),
    Schema.Literal("unknown-configuration"),
  ]).annotate({ identifier: "DnsConfigurationStatus" }),
);

export type DnsConfigurationStatus =
  | "valid-configuration"
  | "invalid-configuration"
  | "unknown-configuration";

export const ICPRecordalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("APPROVED"),
    Schema.Literal("SUSPENDED"),
    Schema.Literal("PENDING"),
  ]).annotate({ identifier: "ICPRecordalStatus" }),
);

export type ICPRecordalStatus = "APPROVED" | "SUSPENDED" | "PENDING";

export const KeyValueStoreAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyValueStoreARN: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(85).annotate({
        expected: "a string with at most 85 code points",
      }),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "KeyValueStoreAssociation" }),
);

export type KeyValueStoreAssociation = {
  readonly KeyValueStoreARN: typeof Schema.String.Type;
};

export const ContinuousDeploymentSingleHeaderConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Header: Schema.String,
      Value: Schema.String,
    }).annotate({ identifier: "ContinuousDeploymentSingleHeaderConfig" }),
  );

export type ContinuousDeploymentSingleHeaderConfig = {
  readonly Header: typeof Schema.String.Type;
  readonly Value: typeof Schema.String.Type;
};

export const ContinuousDeploymentPolicyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("SingleWeight"),
      Schema.Literal("SingleHeader"),
    ]).annotate({ identifier: "ContinuousDeploymentPolicyType" }),
);

export type ContinuousDeploymentPolicyType = "SingleWeight" | "SingleHeader";

export const TrustedKeyGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "KeyGroup"),
    ),
  }).annotate({ identifier: "TrustedKeyGroups" }),
);

export type TrustedKeyGroups = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ViewerProtocolPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("allow-all"),
    Schema.Literal("https-only"),
    Schema.Literal("redirect-to-https"),
  ]).annotate({ identifier: "ViewerProtocolPolicy" }),
);

export type ViewerProtocolPolicy =
  | "allow-all"
  | "https-only"
  | "redirect-to-https";

export const GrpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
  }).annotate({ identifier: "GrpcConfig" }),
);

export type GrpcConfig = {
  readonly Enabled: typeof Schema.Boolean.Type;
};

export const CustomErrorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ResponsePagePath: Schema.optionalKey(Schema.String),
    ResponseCode: Schema.optionalKey(Schema.String),
    ErrorCachingMinTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CustomErrorResponse" }),
);

export type CustomErrorResponse = {
  readonly ErrorCode: typeof Schema.Number.Type;
  readonly ResponsePagePath?: typeof Schema.String.Type;
  readonly ResponseCode?: typeof Schema.String.Type;
  readonly ErrorCachingMinTTL?: typeof Schema.Number.Type;
};

export const SSLSupportMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("sni-only"),
    Schema.Literal("vip"),
    Schema.Literal("static-ip"),
  ]).annotate({ identifier: "SSLSupportMethod" }),
);

export type SSLSupportMethod = "sni-only" | "vip" | "static-ip";

export const MinimumProtocolVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SSLv3"),
    Schema.Literal("TLSv1"),
    Schema.Literal("TLSv1_2016"),
    Schema.Literal("TLSv1.1_2016"),
    Schema.Literal("TLSv1.2_2018"),
    Schema.Literal("TLSv1.2_2019"),
    Schema.Literal("TLSv1.2_2021"),
    Schema.Literal("TLSv1.3_2025"),
    Schema.Literal("TLSv1.2_2025"),
  ]).annotate({ identifier: "MinimumProtocolVersion" }),
);

export type MinimumProtocolVersion =
  | "SSLv3"
  | "TLSv1"
  | "TLSv1_2016"
  | "TLSv1.1_2016"
  | "TLSv1.2_2018"
  | "TLSv1.2_2019"
  | "TLSv1.2_2021"
  | "TLSv1.3_2025"
  | "TLSv1.2_2025";

export const CertificateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cloudfront"),
    Schema.Literal("iam"),
    Schema.Literal("acm"),
  ]).annotate({ identifier: "CertificateSource" }),
);

export type CertificateSource = "cloudfront" | "iam" | "acm";

export const ViewerMtlsMode: Schema.Codec<ViewerMtlsMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("required"),
      Schema.Literal("optional"),
      Schema.Literal("passthrough"),
    ]).annotate({ identifier: "ViewerMtlsMode" }),
  );

export type ViewerMtlsMode = "required" | "optional" | "passthrough";

export const TrustStoreConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrustStoreId: Schema.String,
    AdvertiseTrustStoreCaNames: Schema.optionalKey(Schema.Boolean),
    IgnoreCertificateExpiry: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TrustStoreConfig" }),
);

export type TrustStoreConfig = {
  readonly TrustStoreId: typeof Schema.String.Type;
  readonly AdvertiseTrustStoreCaNames?: typeof Schema.Boolean.Type;
  readonly IgnoreCertificateExpiry?: typeof Schema.Boolean.Type;
};

export const CustomizationActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("override"),
    Schema.Literal("disable"),
  ]).annotate({ identifier: "CustomizationActionType" }),
);

export type CustomizationActionType = "override" | "disable";

export const GeoRestrictionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("blacklist"),
    Schema.Literal("whitelist"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "GeoRestrictionType" }),
);

export type GeoRestrictionType = "blacklist" | "whitelist" | "none";

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("active"), Schema.Literal("inactive")]).annotate(
    { identifier: "DomainStatus" },
  ),
);

export type DomainStatus = "active" | "inactive";

export const RealtimeMetricsSubscriptionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "RealtimeMetricsSubscriptionStatus" }),
  );

export type RealtimeMetricsSubscriptionStatus = "Enabled" | "Disabled";

export const OriginRequestPolicyHeaderBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("none"),
      Schema.Literal("whitelist"),
      Schema.Literal("allViewer"),
      Schema.Literal("allViewerAndWhitelistCloudFront"),
      Schema.Literal("allExcept"),
    ]).annotate({ identifier: "OriginRequestPolicyHeaderBehavior" }),
  );

export type OriginRequestPolicyHeaderBehavior =
  | "none"
  | "whitelist"
  | "allViewer"
  | "allViewerAndWhitelistCloudFront"
  | "allExcept";

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
  }).annotate({ identifier: "Headers" }),
);

export type Headers = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const OriginRequestPolicyCookieBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("none"),
      Schema.Literal("whitelist"),
      Schema.Literal("all"),
      Schema.Literal("allExcept"),
    ]).annotate({ identifier: "OriginRequestPolicyCookieBehavior" }),
  );

export type OriginRequestPolicyCookieBehavior =
  | "none"
  | "whitelist"
  | "all"
  | "allExcept";

export const CookieNames = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
  }).annotate({ identifier: "CookieNames" }),
);

export type CookieNames = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const OriginRequestPolicyQueryStringBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("none"),
      Schema.Literal("whitelist"),
      Schema.Literal("all"),
      Schema.Literal("allExcept"),
    ]).annotate({ identifier: "OriginRequestPolicyQueryStringBehavior" }),
  );

export type OriginRequestPolicyQueryStringBehavior =
  | "none"
  | "whitelist"
  | "all"
  | "allExcept";

export const QueryStringNames = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
  }).annotate({ identifier: "QueryStringNames" }),
);

export type QueryStringNames = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResponseHeadersPolicyAccessControlAllowOrigins =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: awsXmlList(Schema.Array(Schema.String), "Origin"),
    }).annotate({
      identifier: "ResponseHeadersPolicyAccessControlAllowOrigins",
    }),
  );

export type ResponseHeadersPolicyAccessControlAllowOrigins = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResponseHeadersPolicyAccessControlAllowHeaders =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: awsXmlList(Schema.Array(Schema.String), "Header"),
    }).annotate({
      identifier: "ResponseHeadersPolicyAccessControlAllowHeaders",
    }),
  );

export type ResponseHeadersPolicyAccessControlAllowHeaders = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResponseHeadersPolicyAccessControlExposeHeaders =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "Header"),
      ),
    }).annotate({
      identifier: "ResponseHeadersPolicyAccessControlExposeHeaders",
    }),
  );

export type ResponseHeadersPolicyAccessControlExposeHeaders = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResponseHeadersPolicyXSSProtection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
      Protection: Schema.Boolean,
      ModeBlock: Schema.optionalKey(Schema.Boolean),
      ReportUri: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ResponseHeadersPolicyXSSProtection" }),
  );

export type ResponseHeadersPolicyXSSProtection = {
  readonly Override: typeof Schema.Boolean.Type;
  readonly Protection: typeof Schema.Boolean.Type;
  readonly ModeBlock?: typeof Schema.Boolean.Type;
  readonly ReportUri?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyContentSecurityPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
      ContentSecurityPolicy: Schema.String,
    }).annotate({ identifier: "ResponseHeadersPolicyContentSecurityPolicy" }),
  );

export type ResponseHeadersPolicyContentSecurityPolicy = {
  readonly Override: typeof Schema.Boolean.Type;
  readonly ContentSecurityPolicy: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyContentTypeOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
    }).annotate({ identifier: "ResponseHeadersPolicyContentTypeOptions" }),
  );

export type ResponseHeadersPolicyContentTypeOptions = {
  readonly Override: typeof Schema.Boolean.Type;
};

export const ResponseHeadersPolicyStrictTransportSecurity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
      IncludeSubdomains: Schema.optionalKey(Schema.Boolean),
      Preload: Schema.optionalKey(Schema.Boolean),
      AccessControlMaxAgeSec: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({ identifier: "ResponseHeadersPolicyStrictTransportSecurity" }),
  );

export type ResponseHeadersPolicyStrictTransportSecurity = {
  readonly Override: typeof Schema.Boolean.Type;
  readonly IncludeSubdomains?: typeof Schema.Boolean.Type;
  readonly Preload?: typeof Schema.Boolean.Type;
  readonly AccessControlMaxAgeSec: typeof Schema.Number.Type;
};

export const ResponseHeadersPolicyCustomHeader =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Header: Schema.String,
      Value: Schema.String,
      Override: Schema.Boolean,
    }).annotate({ identifier: "ResponseHeadersPolicyCustomHeader" }),
  );

export type ResponseHeadersPolicyCustomHeader = {
  readonly Header: typeof Schema.String.Type;
  readonly Value: typeof Schema.String.Type;
  readonly Override: typeof Schema.Boolean.Type;
};

export const ResponseHeadersPolicyRemoveHeader =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Header: Schema.String,
    }).annotate({ identifier: "ResponseHeadersPolicyRemoveHeader" }),
  );

export type ResponseHeadersPolicyRemoveHeader = {
  readonly Header: typeof Schema.String.Type;
};

export const SslProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SSLv3"),
    Schema.Literal("TLSv1"),
    Schema.Literal("TLSv1.1"),
    Schema.Literal("TLSv1.2"),
  ]).annotate({ identifier: "SslProtocol" }),
);

export type SslProtocol = "SSLv3" | "TLSv1" | "TLSv1.1" | "TLSv1.2";

export const KeyPairIds = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "KeyPairId"),
    ),
  }).annotate({ identifier: "KeyPairIds" }),
);

export type KeyPairIds = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const CachePolicyHeaderBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("none"), Schema.Literal("whitelist")]).annotate({
    identifier: "CachePolicyHeaderBehavior",
  }),
);

export type CachePolicyHeaderBehavior = "none" | "whitelist";

export const CachePolicyCookieBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("none"),
    Schema.Literal("whitelist"),
    Schema.Literal("allExcept"),
    Schema.Literal("all"),
  ]).annotate({ identifier: "CachePolicyCookieBehavior" }),
);

export type CachePolicyCookieBehavior =
  | "none"
  | "whitelist"
  | "allExcept"
  | "all";

export const CachePolicyQueryStringBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("none"),
      Schema.Literal("whitelist"),
      Schema.Literal("allExcept"),
      Schema.Literal("all"),
    ]).annotate({ identifier: "CachePolicyQueryStringBehavior" }),
);

export type CachePolicyQueryStringBehavior =
  | "none"
  | "whitelist"
  | "allExcept"
  | "all";

export const SessionStickinessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdleTTL: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    MaximumTTL: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "SessionStickinessConfig" }),
);

export type SessionStickinessConfig = {
  readonly IdleTTL: typeof Schema.Number.Type;
  readonly MaximumTTL: typeof Schema.Number.Type;
};

export const S3OriginConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OriginAccessIdentity: Schema.String.annotate({ default: "" }),
    OriginReadTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "S3OriginConfig" }),
);

export type S3OriginConfig = {
  readonly OriginAccessIdentity: typeof Schema.String.Type;
  readonly OriginReadTimeout?: typeof Schema.Number.Type;
};

export const VpcOriginConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcOriginId: Schema.String,
    OwnerAccountId: Schema.optionalKey(Schema.String),
    OriginReadTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OriginKeepaliveTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "VpcOriginConfig" }),
);

export type VpcOriginConfig = {
  readonly VpcOriginId: typeof Schema.String.Type;
  readonly OwnerAccountId?: typeof Schema.String.Type;
  readonly OriginReadTimeout?: typeof Schema.Number.Type;
  readonly OriginKeepaliveTimeout?: typeof Schema.Number.Type;
};

export const OriginShield = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    OriginShieldRegion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
        schemaPattern_6,
      ),
    ),
  }).annotate({ identifier: "OriginShield" }),
);

export type OriginShield = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly OriginShieldRegion?: typeof Schema.String.Type;
};

export const OriginGroupSelectionCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("default"),
      Schema.Literal("media-quality-based"),
    ]).annotate({ identifier: "OriginGroupSelectionCriteria" }),
);

export type OriginGroupSelectionCriteria = "default" | "media-quality-based";

export const Method = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GET"),
    Schema.Literal("HEAD"),
    Schema.Literal("POST"),
    Schema.Literal("PUT"),
    Schema.Literal("PATCH"),
    Schema.Literal("OPTIONS"),
    Schema.Literal("DELETE"),
  ]).annotate({ identifier: "Method" }),
);

export type Method =
  | "GET"
  | "HEAD"
  | "POST"
  | "PUT"
  | "PATCH"
  | "OPTIONS"
  | "DELETE";

export const QueryStringCacheKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
  }).annotate({ identifier: "QueryStringCacheKeys" }),
);

export type QueryStringCacheKeys = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const QueryArgProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryArg: Schema.String,
    ProfileId: Schema.String,
  }).annotate({ identifier: "QueryArgProfile" }),
);

export type QueryArgProfile = {
  readonly QueryArg: typeof Schema.String.Type;
  readonly ProfileId: typeof Schema.String.Type;
};

export const FieldPatterns = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "FieldPattern"),
    ),
  }).annotate({ identifier: "FieldPatterns" }),
);

export type FieldPatterns = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const ResponseHeadersPolicyAccessControlAllowMethodsValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("GET"),
      Schema.Literal("POST"),
      Schema.Literal("OPTIONS"),
      Schema.Literal("PUT"),
      Schema.Literal("DELETE"),
      Schema.Literal("PATCH"),
      Schema.Literal("HEAD"),
      Schema.Literal("ALL"),
    ]).annotate({
      identifier: "ResponseHeadersPolicyAccessControlAllowMethodsValues",
    }),
  );

export type ResponseHeadersPolicyAccessControlAllowMethodsValues =
  | "GET"
  | "POST"
  | "OPTIONS"
  | "PUT"
  | "DELETE"
  | "PATCH"
  | "HEAD"
  | "ALL";

export const FrameOptionsList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("DENY"), Schema.Literal("SAMEORIGIN")]).annotate(
    { identifier: "FrameOptionsList" },
  ),
);

export type FrameOptionsList = "DENY" | "SAMEORIGIN";

export const ReferrerPolicyList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("no-referrer"),
    Schema.Literal("no-referrer-when-downgrade"),
    Schema.Literal("origin"),
    Schema.Literal("origin-when-cross-origin"),
    Schema.Literal("same-origin"),
    Schema.Literal("strict-origin"),
    Schema.Literal("strict-origin-when-cross-origin"),
    Schema.Literal("unsafe-url"),
  ]).annotate({ identifier: "ReferrerPolicyList" }),
);

export type ReferrerPolicyList =
  | "no-referrer"
  | "no-referrer-when-downgrade"
  | "origin"
  | "origin-when-cross-origin"
  | "same-origin"
  | "strict-origin"
  | "strict-origin-when-cross-origin"
  | "unsafe-url";

export const OriginCustomHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HeaderName: Schema.String,
    HeaderValue: Schema.String.annotate({ format: "password" }),
  }).annotate({ identifier: "OriginCustomHeader" }),
);

export type OriginCustomHeader = {
  readonly HeaderName: typeof Schema.String.Type;
  readonly HeaderValue: typeof Schema.String.Type;
};

export const OriginMtlsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientCertificateArn: Schema.String,
  }).annotate({ identifier: "OriginMtlsConfig" }),
);

export type OriginMtlsConfig = {
  readonly ClientCertificateArn: typeof Schema.String.Type;
};

export const StatusCodes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(
      Schema.Array(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "StatusCode",
    ),
  }).annotate({ identifier: "StatusCodes" }),
);

export type StatusCodes = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<typeof Schema.Number.Type>;
};

export const OriginGroupMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OriginId: Schema.String,
  }).annotate({ identifier: "OriginGroupMember" }),
);

export type OriginGroupMember = {
  readonly OriginId: typeof Schema.String.Type;
};

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("viewer-request"),
    Schema.Literal("viewer-response"),
    Schema.Literal("origin-request"),
    Schema.Literal("origin-response"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType =
  | "viewer-request"
  | "viewer-response"
  | "origin-request"
  | "origin-response";

export const ItemSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("none"),
    Schema.Literal("whitelist"),
    Schema.Literal("all"),
  ]).annotate({ identifier: "ItemSelection" }),
);

export type ItemSelection = "none" | "whitelist" | "all";

export const StringSchemaConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    DefaultValue: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Required: Schema.Boolean,
  }).annotate({ identifier: "StringSchemaConfig" }),
);

export type StringSchemaConfig = {
  readonly Comment?: typeof Schema.String.Type;
  readonly DefaultValue?: typeof Schema.String.Type;
  readonly Required: typeof Schema.Boolean.Type;
};

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("URLEncoded").annotate({ identifier: "Format" }),
);

export type Format = "URLEncoded";

export const CreateCloudFrontOriginAccessIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CloudFrontOriginAccessIdentityConfig:
        CloudFrontOriginAccessIdentityConfig,
    }),
  );

export type CreateCloudFrontOriginAccessIdentityRequest = {
  readonly CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig;
};

export const GetCloudFrontOriginAccessIdentityConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CloudFrontOriginAccessIdentityConfig: Schema.optionalKey(
          CloudFrontOriginAccessIdentityConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetCloudFrontOriginAccessIdentityConfigResult = {
  readonly CloudFrontOriginAccessIdentityConfig?: CloudFrontOriginAccessIdentityConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateCloudFrontOriginAccessIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CloudFrontOriginAccessIdentityConfig:
        CloudFrontOriginAccessIdentityConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateCloudFrontOriginAccessIdentityRequest = {
  readonly CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const CloudFrontOriginAccessIdentity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      S3CanonicalUserId: Schema.String,
      CloudFrontOriginAccessIdentityConfig: Schema.optionalKey(
        CloudFrontOriginAccessIdentityConfig,
      ),
    }).annotate({ identifier: "CloudFrontOriginAccessIdentity" }),
);

export type CloudFrontOriginAccessIdentity = {
  readonly Id: typeof Schema.String.Type;
  readonly S3CanonicalUserId: typeof Schema.String.Type;
  readonly CloudFrontOriginAccessIdentityConfig?: CloudFrontOriginAccessIdentityConfig;
};

export const CreateKeyGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyGroupConfig: KeyGroupConfig,
  }),
);

export type CreateKeyGroupRequest = {
  readonly KeyGroupConfig: KeyGroupConfig;
};

export const GetKeyGroupConfigResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyGroupConfig: Schema.optionalKey(KeyGroupConfig),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetKeyGroupConfigResult = {
  readonly KeyGroupConfig?: KeyGroupConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateKeyGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyGroupConfig: KeyGroupConfig,
    Id: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateKeyGroupRequest = {
  readonly KeyGroupConfig: KeyGroupConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const KeyGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    KeyGroupConfig: KeyGroupConfig,
  }).annotate({ identifier: "KeyGroup" }),
);

export type KeyGroup = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly KeyGroupConfig: KeyGroupConfig;
};

export const CreateKeyValueStoreResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyValueStore: Schema.optionalKey(KeyValueStore),
      ETag: Schema.optionalKey(Schema.String),
      Location: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: typeof Schema.String.Type;
  readonly Location?: typeof Schema.String.Type;
};

export const DescribeKeyValueStoreResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        KeyValueStore: Schema.optionalKey(KeyValueStore),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateKeyValueStoreResult = DescribeKeyValueStoreResult;

export type UpdateKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: typeof Schema.String.Type;
};

export const KeyValueStoreList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(KeyValueStore), "KeyValueStore"),
    ),
  }).annotate({ identifier: "KeyValueStoreList" }),
);

export type KeyValueStoreList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<KeyValueStore>;
};

export const CreatePublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicKeyConfig: PublicKeyConfig,
  }),
);

export type CreatePublicKeyRequest = {
  readonly PublicKeyConfig: PublicKeyConfig;
};

export const GetPublicKeyConfigResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicKeyConfig: Schema.optionalKey(PublicKeyConfig),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetPublicKeyConfigResult = {
  readonly PublicKeyConfig?: PublicKeyConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdatePublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicKeyConfig: PublicKeyConfig,
    Id: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type UpdatePublicKeyRequest = {
  readonly PublicKeyConfig: PublicKeyConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const PublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    PublicKeyConfig: PublicKeyConfig,
  }).annotate({ identifier: "PublicKey" }),
);

export type PublicKey = {
  readonly Id: typeof Schema.String.Type;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly PublicKeyConfig: PublicKeyConfig;
};

export const DescribeConnectionFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Identifier: Schema.String,
      Stage: Schema.optionalKey(FunctionStage),
    }),
  );

export type DescribeConnectionFunctionRequest = {
  readonly Identifier: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
};

export const DescribeFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Stage: Schema.optionalKey(FunctionStage),
  }),
);

export type DescribeFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
};

export const GetConnectionFunctionRequest = DescribeConnectionFunctionRequest;

export type GetConnectionFunctionRequest = {
  readonly Identifier: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
};

export const GetFunctionRequest = DescribeFunctionRequest;

export type GetFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
};

export const ListConnectionFunctionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        Stage: Schema.optionalKey(FunctionStage),
      }),
    ),
);

export type ListConnectionFunctionsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Stage?: FunctionStage;
};

export const ListFunctionsRequest = ListConnectionFunctionsRequest;

export type ListFunctionsRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Stage?: FunctionStage;
};

export const TestConnectionFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        IfMatch: Schema.String,
        Stage: Schema.optionalKey(FunctionStage),
        ConnectionObject: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(40960).annotate({
            expected: "a string with at most 40960 code points",
          }),
        ),
      }),
    ),
);

export type TestConnectionFunctionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
  readonly ConnectionObject: typeof Schema.String.Type;
};

export const TestFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      IfMatch: Schema.String,
      Stage: Schema.optionalKey(FunctionStage),
      EventObject: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
    }),
  ),
);

export type TestFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
  readonly EventObject: typeof Schema.String.Type;
};

export const FunctionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionARN: Schema.String,
    Stage: Schema.optionalKey(FunctionStage),
    CreatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FunctionMetadata" }),
);

export type FunctionMetadata = {
  readonly FunctionARN: typeof Schema.String.Type;
  readonly Stage?: FunctionStage;
  readonly CreatedTime?: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
};

export const ListCachePoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(CachePolicyType),
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListCachePoliciesRequest = {
  readonly Type?: CachePolicyType;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListConnectionGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AssociationFilter: Schema.optionalKey(ConnectionGroupAssociationFilter),
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type ListConnectionGroupsRequest = {
  readonly AssociationFilter?: ConnectionGroupAssociationFilter;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListConnectionGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextMarker: Schema.optionalKey(Schema.String),
      ConnectionGroups: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ConnectionGroupSummary),
          "ConnectionGroupSummary",
        ),
      ),
    }),
  ),
);

export type ListConnectionGroupsResult = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly ConnectionGroups?: ReadonlyArray<ConnectionGroupSummary>;
};

export const ListDistributionTenantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AssociationFilter: Schema.optionalKey(
          DistributionTenantAssociationFilter,
        ),
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type ListDistributionTenantsRequest = {
  readonly AssociationFilter?: DistributionTenantAssociationFilter;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListDistributionsByCachePolicyIdResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DistributionIdList: Schema.optionalKey(DistributionIdList),
      }),
    ),
  );

export type ListDistributionsByCachePolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByKeyGroupResult =
  ListDistributionsByCachePolicyIdResult;

export type ListDistributionsByKeyGroupResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByOriginRequestPolicyIdResult =
  ListDistributionsByCachePolicyIdResult;

export type ListDistributionsByOriginRequestPolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByResponseHeadersPolicyIdResult =
  ListDistributionsByCachePolicyIdResult;

export type ListDistributionsByResponseHeadersPolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByVpcOriginIdResult =
  ListDistributionsByCachePolicyIdResult;

export type ListDistributionsByVpcOriginIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByConnectionModeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ConnectionMode: ConnectionMode,
    }),
  );

export type ListDistributionsByConnectionModeRequest = {
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly ConnectionMode: ConnectionMode;
};

export const ListDomainConflictsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Domain: Schema.String,
      DomainControlValidationResource: DistributionResourceId,
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListDomainConflictsRequest = {
  readonly Domain: typeof Schema.String.Type;
  readonly DomainControlValidationResource: DistributionResourceId;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Marker?: typeof Schema.String.Type;
};

export const UpdateDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Domain: Schema.String,
        TargetResource: DistributionResourceId,
        IfMatch: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type UpdateDomainAssociationRequest = {
  readonly Domain: typeof Schema.String.Type;
  readonly TargetResource: DistributionResourceId;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const ListOriginRequestPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Type: Schema.optionalKey(OriginRequestPolicyType),
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type ListOriginRequestPoliciesRequest = {
  readonly Type?: OriginRequestPolicyType;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const ListResponseHeadersPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Type: Schema.optionalKey(ResponseHeadersPolicyType),
        Marker: Schema.optionalKey(Schema.String),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type ListResponseHeadersPoliciesRequest = {
  readonly Type?: ResponseHeadersPolicyType;
  readonly Marker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(schemaPattern_3),
    TagKeys: TagKeys,
  }),
);

export type UntagResourceRequest = {
  readonly Resource: typeof Schema.String.Type;
  readonly TagKeys: TagKeys;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Items: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag")),
    }).annotate({ identifier: "Tags" }),
  ),
);

export type Tags = {
  readonly Items?: ReadonlyArray<Tag>;
};

export const IpamCidrConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
    IpamPoolArn: Schema.String,
    AnycastIp: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(IpamCidrStatus),
  }).annotate({ identifier: "IpamCidrConfig" }),
);

export type IpamCidrConfig = {
  readonly Cidr: typeof Schema.String.Type;
  readonly IpamPoolArn: typeof Schema.String.Type;
  readonly AnycastIp?: typeof Schema.String.Type;
  readonly Status?: IpamCidrStatus;
};

export const ManagedCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ValidationTokenHost: ValidationTokenHost,
    PrimaryDomainName: Schema.optionalKey(Schema.String),
    CertificateTransparencyLoggingPreference: Schema.optionalKey(
      CertificateTransparencyLoggingPreference,
    ),
  }).annotate({ identifier: "ManagedCertificateRequest" }),
);

export type ManagedCertificateRequest = {
  readonly ValidationTokenHost: ValidationTokenHost;
  readonly PrimaryDomainName?: typeof Schema.String.Type;
  readonly CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference;
};

export const InvalidationBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Paths: Paths,
    CallerReference: Schema.String,
  }).annotate({ identifier: "InvalidationBatch" }),
);

export type InvalidationBatch = {
  readonly Paths: Paths;
  readonly CallerReference: typeof Schema.String.Type;
};

export const ImportSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceType: ImportSourceType,
    SourceARN: Schema.String,
  }).annotate({ identifier: "ImportSource" }),
);

export type ImportSource = {
  readonly SourceType: ImportSourceType;
  readonly SourceARN: typeof Schema.String.Type;
};

export const OriginAccessControlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    SigningProtocol: OriginAccessControlSigningProtocols,
    SigningBehavior: OriginAccessControlSigningBehaviors,
    OriginAccessControlOriginType: OriginAccessControlOriginTypes,
  }).annotate({ identifier: "OriginAccessControlConfig" }),
);

export type OriginAccessControlConfig = {
  readonly Name: typeof Schema.String.Type;
  readonly Description?: typeof Schema.String.Type;
  readonly SigningProtocol: OriginAccessControlSigningProtocols;
  readonly SigningBehavior: OriginAccessControlSigningBehaviors;
  readonly OriginAccessControlOriginType: OriginAccessControlOriginTypes;
};

export const OriginAccessControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Description: Schema.String,
    Name: Schema.String,
    SigningProtocol: OriginAccessControlSigningProtocols,
    SigningBehavior: OriginAccessControlSigningBehaviors,
    OriginAccessControlOriginType: OriginAccessControlOriginTypes,
  }).annotate({ identifier: "OriginAccessControlSummary" }),
);

export type OriginAccessControlSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Description: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly SigningProtocol: OriginAccessControlSigningProtocols;
  readonly SigningBehavior: OriginAccessControlSigningBehaviors;
  readonly OriginAccessControlOriginType: OriginAccessControlOriginTypes;
};

export const EndPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamType: Schema.String,
    KinesisStreamConfig: Schema.optionalKey(KinesisStreamConfig),
  }).annotate({ identifier: "EndPoint" }),
);

export type EndPoint = {
  readonly StreamType: typeof Schema.String.Type;
  readonly KinesisStreamConfig?: KinesisStreamConfig;
};

export const StreamingDistributionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CallerReference: Schema.String,
      S3Origin: S3Origin,
      Aliases: Schema.optionalKey(Aliases),
      Comment: Schema.String,
      Logging: Schema.optionalKey(StreamingLoggingConfig),
      TrustedSigners: TrustedSigners,
      PriceClass: Schema.optionalKey(PriceClass),
      Enabled: Schema.Boolean,
    }).annotate({ identifier: "StreamingDistributionConfig" }),
);

export type StreamingDistributionConfig = {
  readonly CallerReference: typeof Schema.String.Type;
  readonly S3Origin: S3Origin;
  readonly Aliases?: Aliases;
  readonly Comment: typeof Schema.String.Type;
  readonly Logging?: StreamingLoggingConfig;
  readonly TrustedSigners: TrustedSigners;
  readonly PriceClass?: PriceClass;
  readonly Enabled: typeof Schema.Boolean.Type;
};

export const StreamingDistributionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      ARN: Schema.String,
      Status: Schema.String,
      LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
      DomainName: Schema.String,
      S3Origin: S3Origin,
      Aliases: Aliases,
      TrustedSigners: TrustedSigners,
      Comment: Schema.String,
      PriceClass: PriceClass,
      Enabled: Schema.Boolean,
    }).annotate({ identifier: "StreamingDistributionSummary" }),
);

export type StreamingDistributionSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly ARN: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly DomainName: typeof Schema.String.Type;
  readonly S3Origin: S3Origin;
  readonly Aliases: Aliases;
  readonly TrustedSigners: TrustedSigners;
  readonly Comment: typeof Schema.String.Type;
  readonly PriceClass: PriceClass;
  readonly Enabled: typeof Schema.Boolean.Type;
};

export const CaCertificatesBundleSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        CaCertificatesBundleS3Location: CaCertificatesBundleS3Location,
      }).annotate({ title: "CaCertificatesBundleS3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaCertificatesBundleSource" }),
);

export type CaCertificatesBundleSource = {
  readonly CaCertificatesBundleS3Location: CaCertificatesBundleS3Location;
};

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(TrustStoreStatus),
      NumberOfCaCertificates: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Reason: Schema.optionalKey(Schema.String),
      UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TrustStore" }),
  ),
);

export type TrustStore = {
  readonly Id?: typeof Schema.String.Type;
  readonly Arn?: typeof Schema.String.Type;
  readonly Name?: typeof Schema.String.Type;
  readonly Status?: TrustStoreStatus;
  readonly NumberOfCaCertificates?: typeof Schema.Number.Type;
  readonly LastModifiedTime?: typeof Schema.String.Type;
  readonly Reason?: typeof Schema.String.Type;
  readonly UseClientCertificateOCSPEndpoint?: typeof Schema.Boolean.Type;
};

export const TrustStoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Arn: Schema.String,
    Name: Schema.String,
    Status: TrustStoreStatus,
    NumberOfCaCertificates: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    Reason: Schema.optionalKey(Schema.String),
    ETag: Schema.String,
  }).annotate({ identifier: "TrustStoreSummary" }),
);

export type TrustStoreSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Status: TrustStoreStatus;
  readonly NumberOfCaCertificates: typeof Schema.Number.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly Reason?: typeof Schema.String.Type;
  readonly ETag: typeof Schema.String.Type;
};

export const VpcOriginSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Name: Schema.String,
    Status: Schema.String,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    Arn: Schema.String,
    AccountId: Schema.optionalKey(Schema.String),
    OriginEndpointArn: Schema.String,
    IpAddressType: Schema.optionalKey(VpcIpAddressType),
  }).annotate({ identifier: "VpcOriginSummary" }),
);

export type VpcOriginSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly AccountId?: typeof Schema.String.Type;
  readonly OriginEndpointArn: typeof Schema.String.Type;
  readonly IpAddressType?: VpcIpAddressType;
};

export const ManagedCertificateDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CertificateArn: Schema.optionalKey(Schema.String),
      CertificateStatus: Schema.optionalKey(ManagedCertificateStatus),
      ValidationTokenHost: Schema.optionalKey(ValidationTokenHost),
      ValidationTokenDetails: Schema.optionalKey(
        awsXmlList(Schema.Array(ValidationTokenDetail), "member"),
      ),
    }).annotate({ identifier: "ManagedCertificateDetails" }),
  ),
);

export type ManagedCertificateDetails = {
  readonly CertificateArn?: typeof Schema.String.Type;
  readonly CertificateStatus?: ManagedCertificateStatus;
  readonly ValidationTokenHost?: ValidationTokenHost;
  readonly ValidationTokenDetails?: ReadonlyArray<ValidationTokenDetail>;
};

export const CloudFrontOriginAccessIdentityList =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.String,
      NextMarker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      IsTruncated: Schema.Boolean,
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(CloudFrontOriginAccessIdentitySummary),
          "CloudFrontOriginAccessIdentitySummary",
        ),
      ),
    }).annotate({ identifier: "CloudFrontOriginAccessIdentityList" }),
  );

export type CloudFrontOriginAccessIdentityList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<CloudFrontOriginAccessIdentitySummary>;
};

export const ConflictingAliasesList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextMarker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Quantity: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Items: Schema.optionalKey(
        awsXmlList(Schema.Array(ConflictingAlias), "ConflictingAlias"),
      ),
    }).annotate({ identifier: "ConflictingAliasesList" }),
  ),
);

export type ConflictingAliasesList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems?: typeof Schema.Number.Type;
  readonly Quantity?: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ConflictingAlias>;
};

export const DistributionIdOwnerList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(DistributionIdOwner), "DistributionIdOwner"),
    ),
  }).annotate({ identifier: "DistributionIdOwnerList" }),
);

export type DistributionIdOwnerList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<DistributionIdOwner>;
};

export const DomainConflict = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.String,
    ResourceType: DistributionResourceType,
    ResourceId: Schema.String,
    AccountId: Schema.String,
  }).annotate({ identifier: "DomainConflict" }),
);

export type DomainConflict = {
  readonly Domain: typeof Schema.String.Type;
  readonly ResourceType: DistributionResourceType;
  readonly ResourceId: typeof Schema.String.Type;
  readonly AccountId: typeof Schema.String.Type;
};

export const InvalidationList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(InvalidationSummary), "InvalidationSummary"),
    ),
  }).annotate({ identifier: "InvalidationList" }),
);

export type InvalidationList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<InvalidationSummary>;
};

export const PublicKeyList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(PublicKeySummary), "PublicKeySummary"),
    ),
  }).annotate({ identifier: "PublicKeyList" }),
);

export type PublicKeyList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<PublicKeySummary>;
};

export const DnsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.String,
    Status: DnsConfigurationStatus,
    Reason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DnsConfiguration" }),
);

export type DnsConfiguration = {
  readonly Domain: typeof Schema.String.Type;
  readonly Status: DnsConfigurationStatus;
  readonly Reason?: typeof Schema.String.Type;
};

export const AliasICPRecordal = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CNAME: Schema.optionalKey(Schema.String),
      ICPRecordalStatus: Schema.optionalKey(ICPRecordalStatus),
    }).annotate({ identifier: "AliasICPRecordal" }),
  ),
);

export type AliasICPRecordal = {
  readonly CNAME?: typeof Schema.String.Type;
  readonly ICPRecordalStatus?: ICPRecordalStatus;
};

export const KeyValueStoreAssociations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(KeyValueStoreAssociation),
        "KeyValueStoreAssociation",
      ),
    ),
  }).annotate({ identifier: "KeyValueStoreAssociations" }),
);

export type KeyValueStoreAssociations = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<KeyValueStoreAssociation>;
};

export const CustomErrorResponses = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(CustomErrorResponse), "CustomErrorResponse"),
    ),
  }).annotate({ identifier: "CustomErrorResponses" }),
);

export type CustomErrorResponses = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<CustomErrorResponse>;
};

export const ViewerCertificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CloudFrontDefaultCertificate: Schema.optionalKey(Schema.Boolean),
      IAMCertificateId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      ACMCertificateArn: Schema.optionalKey(Schema.String),
      SSLSupportMethod: Schema.optionalKey(SSLSupportMethod),
      MinimumProtocolVersion: Schema.optionalKey(MinimumProtocolVersion),
      Certificate: Schema.optionalKey(Schema.String),
      CertificateSource: Schema.optionalKey(CertificateSource),
    }).annotate({ identifier: "ViewerCertificate" }),
  ),
);

export type ViewerCertificate = {
  readonly CloudFrontDefaultCertificate?: typeof Schema.Boolean.Type;
  readonly IAMCertificateId?: typeof Schema.String.Type;
  readonly ACMCertificateArn?: typeof Schema.String.Type;
  readonly SSLSupportMethod?: SSLSupportMethod;
  readonly MinimumProtocolVersion?: MinimumProtocolVersion;
  readonly Certificate?: typeof Schema.String.Type;
  readonly CertificateSource?: CertificateSource;
};

export const ViewerMtlsConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Mode: Schema.optionalKey(
        Schema.suspend(
          (): Schema.Codec<ViewerMtlsMode> => ViewerMtlsMode,
        ).annotate({ default: "required" }),
      ),
      TrustStoreConfig: Schema.optionalKey(TrustStoreConfig),
    }).annotate({ identifier: "ViewerMtlsConfig" }),
  ),
);

export type ViewerMtlsConfig = {
  readonly Mode?: ViewerMtlsMode;
  readonly TrustStoreConfig?: TrustStoreConfig;
};

export const WebAclCustomization = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Action: CustomizationActionType,
    Arn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "WebAclCustomization" }),
);

export type WebAclCustomization = {
  readonly Action: CustomizationActionType;
  readonly Arn?: typeof Schema.String.Type;
};

export const GeoRestrictionCustomization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestrictionType: GeoRestrictionType,
      Locations: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "Location"),
      ),
    }).annotate({ identifier: "GeoRestrictionCustomization" }),
);

export type GeoRestrictionCustomization = {
  readonly RestrictionType: GeoRestrictionType;
  readonly Locations?: ReadonlyArray<typeof Schema.String.Type>;
};

export const GeoRestriction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RestrictionType: GeoRestrictionType,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Location"),
    ),
  }).annotate({ identifier: "GeoRestriction" }),
);

export type GeoRestriction = {
  readonly RestrictionType: GeoRestrictionType;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<typeof Schema.String.Type>;
};

export const DomainResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.String,
    Status: Schema.optionalKey(DomainStatus),
  }).annotate({ identifier: "DomainResult" }),
);

export type DomainResult = {
  readonly Domain: typeof Schema.String.Type;
  readonly Status?: DomainStatus;
};

export const RealtimeMetricsSubscriptionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RealtimeMetricsSubscriptionStatus: RealtimeMetricsSubscriptionStatus,
    }).annotate({ identifier: "RealtimeMetricsSubscriptionConfig" }),
  );

export type RealtimeMetricsSubscriptionConfig = {
  readonly RealtimeMetricsSubscriptionStatus: RealtimeMetricsSubscriptionStatus;
};

export const OriginRequestPolicyHeadersConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HeaderBehavior: OriginRequestPolicyHeaderBehavior,
      Headers: Schema.optionalKey(Headers),
    }).annotate({ identifier: "OriginRequestPolicyHeadersConfig" }),
  );

export type OriginRequestPolicyHeadersConfig = {
  readonly HeaderBehavior: OriginRequestPolicyHeaderBehavior;
  readonly Headers?: Headers;
};

export const OriginRequestPolicyCookiesConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CookieBehavior: OriginRequestPolicyCookieBehavior,
      Cookies: Schema.optionalKey(CookieNames),
    }).annotate({ identifier: "OriginRequestPolicyCookiesConfig" }),
  );

export type OriginRequestPolicyCookiesConfig = {
  readonly CookieBehavior: OriginRequestPolicyCookieBehavior;
  readonly Cookies?: CookieNames;
};

export const OriginRequestPolicyQueryStringsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      QueryStringBehavior: OriginRequestPolicyQueryStringBehavior,
      QueryStrings: Schema.optionalKey(QueryStringNames),
    }).annotate({ identifier: "OriginRequestPolicyQueryStringsConfig" }),
  );

export type OriginRequestPolicyQueryStringsConfig = {
  readonly QueryStringBehavior: OriginRequestPolicyQueryStringBehavior;
  readonly QueryStrings?: QueryStringNames;
};

export const ResponseHeadersPolicyCustomHeadersConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResponseHeadersPolicyCustomHeader),
          "ResponseHeadersPolicyCustomHeader",
        ),
      ),
    }).annotate({ identifier: "ResponseHeadersPolicyCustomHeadersConfig" }),
  );

export type ResponseHeadersPolicyCustomHeadersConfig = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ResponseHeadersPolicyCustomHeader>;
};

export const ResponseHeadersPolicyRemoveHeadersConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResponseHeadersPolicyRemoveHeader),
          "ResponseHeadersPolicyRemoveHeader",
        ),
      ),
    }).annotate({ identifier: "ResponseHeadersPolicyRemoveHeadersConfig" }),
  );

export type ResponseHeadersPolicyRemoveHeadersConfig = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ResponseHeadersPolicyRemoveHeader>;
};

export const OriginSslProtocols = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(Schema.Array(SslProtocol), "SslProtocol"),
  }).annotate({ identifier: "OriginSslProtocols" }),
);

export type OriginSslProtocols = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<SslProtocol>;
};

export const Signer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AwsAccountNumber: Schema.optionalKey(Schema.String),
      KeyPairIds: Schema.optionalKey(KeyPairIds),
    }).annotate({ identifier: "Signer" }),
  ),
);

export type Signer = {
  readonly AwsAccountNumber?: typeof Schema.String.Type;
  readonly KeyPairIds?: KeyPairIds;
};

export const KGKeyPairIds = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyGroupId: Schema.optionalKey(Schema.String),
      KeyPairIds: Schema.optionalKey(KeyPairIds),
    }).annotate({ identifier: "KGKeyPairIds" }),
  ),
);

export type KGKeyPairIds = {
  readonly KeyGroupId?: typeof Schema.String.Type;
  readonly KeyPairIds?: KeyPairIds;
};

export const CachePolicyHeadersConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HeaderBehavior: CachePolicyHeaderBehavior,
    Headers: Schema.optionalKey(Headers),
  }).annotate({ identifier: "CachePolicyHeadersConfig" }),
);

export type CachePolicyHeadersConfig = {
  readonly HeaderBehavior: CachePolicyHeaderBehavior;
  readonly Headers?: Headers;
};

export const CachePolicyCookiesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CookieBehavior: CachePolicyCookieBehavior,
    Cookies: Schema.optionalKey(CookieNames),
  }).annotate({ identifier: "CachePolicyCookiesConfig" }),
);

export type CachePolicyCookiesConfig = {
  readonly CookieBehavior: CachePolicyCookieBehavior;
  readonly Cookies?: CookieNames;
};

export const CachePolicyQueryStringsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      QueryStringBehavior: CachePolicyQueryStringBehavior,
      QueryStrings: Schema.optionalKey(QueryStringNames),
    }).annotate({ identifier: "CachePolicyQueryStringsConfig" }),
);

export type CachePolicyQueryStringsConfig = {
  readonly QueryStringBehavior: CachePolicyQueryStringBehavior;
  readonly QueryStrings?: QueryStringNames;
};

export const ContinuousDeploymentSingleWeightConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Weight: Schema.Number.annotate({ format: "float" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      SessionStickinessConfig: Schema.optionalKey(SessionStickinessConfig),
    }).annotate({ identifier: "ContinuousDeploymentSingleWeightConfig" }),
  );

export type ContinuousDeploymentSingleWeightConfig = {
  readonly Weight: typeof Schema.Number.Type;
  readonly SessionStickinessConfig?: SessionStickinessConfig;
};

export const CachedMethods = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(Schema.Array(Method), "Method"),
  }).annotate({ identifier: "CachedMethods" }),
);

export type CachedMethods = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<Method>;
};

export const QueryArgProfiles = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(QueryArgProfile), "QueryArgProfile"),
    ),
  }).annotate({ identifier: "QueryArgProfiles" }),
);

export type QueryArgProfiles = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<QueryArgProfile>;
};

export const EncryptionEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicKeyId: Schema.String,
    ProviderId: Schema.String,
    FieldPatterns: FieldPatterns,
  }).annotate({ identifier: "EncryptionEntity" }),
);

export type EncryptionEntity = {
  readonly PublicKeyId: typeof Schema.String.Type;
  readonly ProviderId: typeof Schema.String.Type;
  readonly FieldPatterns: FieldPatterns;
};

export const ResponseHeadersPolicyAccessControlAllowMethods =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: awsXmlList(
        Schema.Array(ResponseHeadersPolicyAccessControlAllowMethodsValues),
        "Method",
      ),
    }).annotate({
      identifier: "ResponseHeadersPolicyAccessControlAllowMethods",
    }),
  );

export type ResponseHeadersPolicyAccessControlAllowMethods = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<ResponseHeadersPolicyAccessControlAllowMethodsValues>;
};

export const ResponseHeadersPolicyFrameOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
      FrameOption: FrameOptionsList,
    }).annotate({ identifier: "ResponseHeadersPolicyFrameOptions" }),
  );

export type ResponseHeadersPolicyFrameOptions = {
  readonly Override: typeof Schema.Boolean.Type;
  readonly FrameOption: FrameOptionsList;
};

export const ResponseHeadersPolicyReferrerPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Override: Schema.Boolean,
      ReferrerPolicy: ReferrerPolicyList,
    }).annotate({ identifier: "ResponseHeadersPolicyReferrerPolicy" }),
  );

export type ResponseHeadersPolicyReferrerPolicy = {
  readonly Override: typeof Schema.Boolean.Type;
  readonly ReferrerPolicy: ReferrerPolicyList;
};

export const CustomHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(OriginCustomHeader), "OriginCustomHeader"),
    ),
  }).annotate({ identifier: "CustomHeaders" }),
);

export type CustomHeaders = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<OriginCustomHeader>;
};

export const OriginGroupFailoverCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StatusCodes: StatusCodes,
    }).annotate({ identifier: "OriginGroupFailoverCriteria" }),
);

export type OriginGroupFailoverCriteria = {
  readonly StatusCodes: StatusCodes;
};

export const OriginGroupMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(
      Schema.Array(OriginGroupMember).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
      "OriginGroupMember",
    ),
  }).annotate({ identifier: "OriginGroupMembers" }),
);

export type OriginGroupMembers = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<OriginGroupMember>;
};

export const LambdaFunctionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LambdaFunctionARN: Schema.String,
    EventType: EventType,
    IncludeBody: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "LambdaFunctionAssociation" }),
);

export type LambdaFunctionAssociation = {
  readonly LambdaFunctionARN: typeof Schema.String.Type;
  readonly EventType: EventType;
  readonly IncludeBody?: typeof Schema.Boolean.Type;
};

export const FunctionAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionARN: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(108).annotate({
        expected: "a string with at most 108 code points",
      }),
      schemaPattern_8,
    ),
    EventType: EventType,
  }).annotate({ identifier: "FunctionAssociation" }),
);

export type FunctionAssociation = {
  readonly FunctionARN: typeof Schema.String.Type;
  readonly EventType: EventType;
};

export const CookiePreference = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Forward: ItemSelection,
    WhitelistedNames: Schema.optionalKey(CookieNames),
  }).annotate({ identifier: "CookiePreference" }),
);

export type CookiePreference = {
  readonly Forward: ItemSelection;
  readonly WhitelistedNames?: CookieNames;
};

export const ParameterDefinitionSchema = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StringSchema: Schema.optionalKey(StringSchemaConfig),
    }).annotate({ identifier: "ParameterDefinitionSchema" }),
  ),
);

export type ParameterDefinitionSchema = {
  readonly StringSchema?: StringSchemaConfig;
};

export const ContentTypeProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Format: Format,
    ProfileId: Schema.optionalKey(Schema.String),
    ContentType: Schema.String,
  }).annotate({ identifier: "ContentTypeProfile" }),
);

export type ContentTypeProfile = {
  readonly Format: Format;
  readonly ProfileId?: typeof Schema.String.Type;
  readonly ContentType: typeof Schema.String.Type;
};

export const CreateCloudFrontOriginAccessIdentityResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CloudFrontOriginAccessIdentity: Schema.optionalKey(
          CloudFrontOriginAccessIdentity,
        ),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetCloudFrontOriginAccessIdentityResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CloudFrontOriginAccessIdentity: Schema.optionalKey(
          CloudFrontOriginAccessIdentity,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateCloudFrontOriginAccessIdentityResult =
  GetCloudFrontOriginAccessIdentityResult;

export type UpdateCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateKeyGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyGroup: Schema.optionalKey(KeyGroup),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetKeyGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyGroup: Schema.optionalKey(KeyGroup),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateKeyGroupResult = GetKeyGroupResult;

export type UpdateKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const KeyGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyGroup: KeyGroup,
  }).annotate({ identifier: "KeyGroupSummary" }),
);

export type KeyGroupSummary = {
  readonly KeyGroup: KeyGroup;
};

export const ListKeyValueStoresResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyValueStoreList: Schema.optionalKey(KeyValueStoreList),
    }),
  ),
);

export type ListKeyValueStoresResult = {
  readonly KeyValueStoreList?: KeyValueStoreList;
};

export const CreatePublicKeyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicKey: Schema.optionalKey(PublicKey),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreatePublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetPublicKeyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicKey: Schema.optionalKey(PublicKey),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetPublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdatePublicKeyResult = GetPublicKeyResult;

export type UpdatePublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateConnectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.String,
        Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
        Tags: Schema.optionalKey(Tags),
        AnycastIpListId: Schema.optionalKey(Schema.String),
        Enabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type CreateConnectionGroupRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly Ipv6Enabled?: typeof Schema.Boolean.Type;
  readonly Tags?: Tags;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Tags,
  }),
);

export type ListTagsForResourceResult = {
  readonly Tags: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(schemaPattern_3),
    Tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly Resource: typeof Schema.String.Type;
  readonly Tags: Tags;
};

export const ConnectionGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      Arn: Schema.optionalKey(Schema.String),
      CreatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Tags: Schema.optionalKey(Tags),
      Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
      RoutingEndpoint: Schema.optionalKey(Schema.String),
      AnycastIpListId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      Enabled: Schema.optionalKey(Schema.Boolean),
      IsDefault: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ConnectionGroup" }),
  ),
);

export type ConnectionGroup = {
  readonly Id?: typeof Schema.String.Type;
  readonly Name?: typeof Schema.String.Type;
  readonly Arn?: typeof Schema.String.Type;
  readonly CreatedTime?: typeof Schema.String.Type;
  readonly LastModifiedTime?: typeof Schema.String.Type;
  readonly Tags?: Tags;
  readonly Ipv6Enabled?: typeof Schema.Boolean.Type;
  readonly RoutingEndpoint?: typeof Schema.String.Type;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly Status?: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly IsDefault?: typeof Schema.Boolean.Type;
};

export const CreateAnycastIpListRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      IpCount: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Tags: Schema.optionalKey(Tags),
      IpAddressType: Schema.optionalKey(IpAddressType),
      IpamCidrConfigs: Schema.optionalKey(
        awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
      ),
    }),
  ),
);

export type CreateAnycastIpListRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IpCount: typeof Schema.Number.Type;
  readonly Tags?: Tags;
  readonly IpAddressType?: IpAddressType;
  readonly IpamCidrConfigs?: ReadonlyArray<IpamCidrConfig>;
};

export const UpdateAnycastIpListRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.String,
      IpAddressType: Schema.optionalKey(IpAddressType),
      IpamCidrConfigs: Schema.optionalKey(
        awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
      ),
      IfMatch: Schema.String,
    }),
  ),
);

export type UpdateAnycastIpListRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IpAddressType?: IpAddressType;
  readonly IpamCidrConfigs?: ReadonlyArray<IpamCidrConfig>;
  readonly IfMatch: typeof Schema.String.Type;
};

export const IpamConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IpamCidrConfigs: awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
  }).annotate({ identifier: "IpamConfig" }),
);

export type IpamConfig = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly IpamCidrConfigs: ReadonlyArray<IpamCidrConfig>;
};

export const CreateInvalidationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionId: Schema.String,
    InvalidationBatch: InvalidationBatch,
  }),
);

export type CreateInvalidationRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly InvalidationBatch: InvalidationBatch;
};

export const CreateInvalidationForDistributionTenantRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      InvalidationBatch: InvalidationBatch,
    }),
  );

export type CreateInvalidationForDistributionTenantRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly InvalidationBatch: InvalidationBatch;
};

export const Invalidation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Status: Schema.String,
    CreateTime: Schema.String.annotate({ format: "date-time" }),
    InvalidationBatch: InvalidationBatch,
  }).annotate({ identifier: "Invalidation" }),
);

export type Invalidation = {
  readonly Id: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly CreateTime: typeof Schema.String.Type;
  readonly InvalidationBatch: InvalidationBatch;
};

export const CreateKeyValueStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Comment: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      ImportSource: Schema.optionalKey(ImportSource),
      Tags: Schema.optionalKey(Tags),
    }),
  ),
);

export type CreateKeyValueStoreRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
  readonly ImportSource?: ImportSource;
  readonly Tags?: Tags;
};

export const CreateOriginAccessControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OriginAccessControlConfig: OriginAccessControlConfig,
    }),
  );

export type CreateOriginAccessControlRequest = {
  readonly OriginAccessControlConfig: OriginAccessControlConfig;
};

export const GetOriginAccessControlConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OriginAccessControlConfig: Schema.optionalKey(
          OriginAccessControlConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetOriginAccessControlConfigResult = {
  readonly OriginAccessControlConfig?: OriginAccessControlConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateOriginAccessControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OriginAccessControlConfig: OriginAccessControlConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateOriginAccessControlRequest = {
  readonly OriginAccessControlConfig: OriginAccessControlConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const OriginAccessControl = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    OriginAccessControlConfig: Schema.optionalKey(OriginAccessControlConfig),
  }).annotate({ identifier: "OriginAccessControl" }),
);

export type OriginAccessControl = {
  readonly Id: typeof Schema.String.Type;
  readonly OriginAccessControlConfig?: OriginAccessControlConfig;
};

export const OriginAccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(OriginAccessControlSummary),
        "OriginAccessControlSummary",
      ),
    ),
  }).annotate({ identifier: "OriginAccessControlList" }),
);

export type OriginAccessControlList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<OriginAccessControlSummary>;
};

export const CreateRealtimeLogConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        EndPoints: awsXmlList(Schema.Array(EndPoint), "member"),
        Fields: awsXmlList(Schema.Array(Schema.String), "Field"),
        Name: Schema.String,
        SamplingRate: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      }),
    ),
);

export type CreateRealtimeLogConfigRequest = {
  readonly EndPoints: ReadonlyArray<EndPoint>;
  readonly Fields: ReadonlyArray<typeof Schema.String.Type>;
  readonly Name: typeof Schema.String.Type;
  readonly SamplingRate: typeof Schema.Number.Type;
};

export const UpdateRealtimeLogConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        EndPoints: Schema.optionalKey(
          awsXmlList(Schema.Array(EndPoint), "member"),
        ),
        Fields: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "Field"),
        ),
        Name: Schema.optionalKey(Schema.String),
        ARN: Schema.optionalKey(Schema.String),
        SamplingRate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type UpdateRealtimeLogConfigRequest = {
  readonly EndPoints?: ReadonlyArray<EndPoint>;
  readonly Fields?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Name?: typeof Schema.String.Type;
  readonly ARN?: typeof Schema.String.Type;
  readonly SamplingRate?: typeof Schema.Number.Type;
};

export const RealtimeLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.String,
    Name: Schema.String,
    SamplingRate: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndPoints: awsXmlList(Schema.Array(EndPoint), "member"),
    Fields: awsXmlList(Schema.Array(Schema.String), "Field"),
  }).annotate({ identifier: "RealtimeLogConfig" }),
);

export type RealtimeLogConfig = {
  readonly ARN: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly SamplingRate: typeof Schema.Number.Type;
  readonly EndPoints: ReadonlyArray<EndPoint>;
  readonly Fields: ReadonlyArray<typeof Schema.String.Type>;
};

export const CreateStreamingDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamingDistributionConfig: StreamingDistributionConfig,
    }),
  );

export type CreateStreamingDistributionRequest = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
};

export const GetStreamingDistributionConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        StreamingDistributionConfig: Schema.optionalKey(
          StreamingDistributionConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetStreamingDistributionConfigResult = {
  readonly StreamingDistributionConfig?: StreamingDistributionConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateStreamingDistributionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamingDistributionConfig: StreamingDistributionConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateStreamingDistributionRequest = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const StreamingDistributionConfigWithTags =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamingDistributionConfig: StreamingDistributionConfig,
      Tags: Tags,
    }).annotate({ identifier: "StreamingDistributionConfigWithTags" }),
  );

export type StreamingDistributionConfigWithTags = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
  readonly Tags: Tags;
};

export const StreamingDistributionList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(StreamingDistributionSummary),
        "StreamingDistributionSummary",
      ),
    ),
  }).annotate({ identifier: "StreamingDistributionList" }),
);

export type StreamingDistributionList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<StreamingDistributionSummary>;
};

export const CreateTrustStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String,
      CaCertificatesBundleSource: CaCertificatesBundleSource,
      UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
      Tags: Schema.optionalKey(Tags),
    }),
  ),
);

export type CreateTrustStoreRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly CaCertificatesBundleSource: CaCertificatesBundleSource;
  readonly UseClientCertificateOCSPEndpoint?: typeof Schema.Boolean.Type;
  readonly Tags?: Tags;
};

export const UpdateTrustStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    CaCertificatesBundleSource: Schema.optionalKey(CaCertificatesBundleSource),
    UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
    IfMatch: Schema.String,
  }),
);

export type UpdateTrustStoreRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly CaCertificatesBundleSource?: CaCertificatesBundleSource;
  readonly UseClientCertificateOCSPEndpoint?: typeof Schema.Boolean.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const CreateTrustStoreResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TrustStore: Schema.optionalKey(TrustStore),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetTrustStoreResult = CreateTrustStoreResult;

export type GetTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateTrustStoreResult = CreateTrustStoreResult;

export type UpdateTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListTrustStoresResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextMarker: Schema.optionalKey(Schema.String),
      TrustStoreList: Schema.optionalKey(
        awsXmlList(Schema.Array(TrustStoreSummary), "TrustStoreSummary"),
      ),
    }),
  ),
);

export type ListTrustStoresResult = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly TrustStoreList?: ReadonlyArray<TrustStoreSummary>;
};

export const VpcOriginList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(VpcOriginSummary), "VpcOriginSummary"),
    ),
  }).annotate({ identifier: "VpcOriginList" }),
);

export type VpcOriginList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<VpcOriginSummary>;
};

export const GetManagedCertificateDetailsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ManagedCertificateDetails: Schema.optionalKey(
          ManagedCertificateDetails,
        ),
      }),
    ),
  );

export type GetManagedCertificateDetailsResult = {
  readonly ManagedCertificateDetails?: ManagedCertificateDetails;
};

export const ListCloudFrontOriginAccessIdentitiesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CloudFrontOriginAccessIdentityList: Schema.optionalKey(
          CloudFrontOriginAccessIdentityList,
        ),
      }),
    ),
  );

export type ListCloudFrontOriginAccessIdentitiesResult = {
  readonly CloudFrontOriginAccessIdentityList?: CloudFrontOriginAccessIdentityList;
};

export const ListConflictingAliasesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConflictingAliasesList: Schema.optionalKey(ConflictingAliasesList),
      }),
    ),
);

export type ListConflictingAliasesResult = {
  readonly ConflictingAliasesList?: ConflictingAliasesList;
};

export const ListDistributionsByOwnedResourceResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DistributionList: Schema.optionalKey(DistributionIdOwnerList),
      }),
    ),
  );

export type ListDistributionsByOwnedResourceResult = {
  readonly DistributionList?: DistributionIdOwnerList;
};

export const ListDomainConflictsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DomainConflicts: Schema.optionalKey(
        awsXmlList(Schema.Array(DomainConflict), "DomainConflicts"),
      ),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListDomainConflictsResult = {
  readonly DomainConflicts?: ReadonlyArray<DomainConflict>;
  readonly NextMarker?: typeof Schema.String.Type;
};

export const ListInvalidationsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InvalidationList: Schema.optionalKey(InvalidationList),
    }),
  ),
);

export type ListInvalidationsResult = {
  readonly InvalidationList?: InvalidationList;
};

export const ListInvalidationsForDistributionTenantResult =
  ListInvalidationsResult;

export type ListInvalidationsForDistributionTenantResult = {
  readonly InvalidationList?: InvalidationList;
};

export const ListPublicKeysResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicKeyList: Schema.optionalKey(PublicKeyList),
    }),
  ),
);

export type ListPublicKeysResult = {
  readonly PublicKeyList?: PublicKeyList;
};

export const VerifyDnsConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DnsConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(DnsConfiguration), "DnsConfiguration"),
        ),
      }),
    ),
);

export type VerifyDnsConfigurationResult = {
  readonly DnsConfigurationList?: ReadonlyArray<DnsConfiguration>;
};

export const FunctionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.String,
    Runtime: FunctionRuntime,
    KeyValueStoreAssociations: Schema.optionalKey(KeyValueStoreAssociations),
  }).annotate({ identifier: "FunctionConfig" }),
);

export type FunctionConfig = {
  readonly Comment: typeof Schema.String.Type;
  readonly Runtime: FunctionRuntime;
  readonly KeyValueStoreAssociations?: KeyValueStoreAssociations;
};

export const Customizations = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      WebAcl: Schema.optionalKey(WebAclCustomization),
      Certificate: Schema.optionalKey(Certificate),
      GeoRestrictions: Schema.optionalKey(GeoRestrictionCustomization),
    }).annotate({ identifier: "Customizations" }),
  ),
);

export type Customizations = {
  readonly WebAcl?: WebAclCustomization;
  readonly Certificate?: Certificate;
  readonly GeoRestrictions?: GeoRestrictionCustomization;
};

export const Restrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GeoRestriction: GeoRestriction,
  }).annotate({ identifier: "Restrictions" }),
);

export type Restrictions = {
  readonly GeoRestriction: GeoRestriction;
};

export const MonitoringSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RealtimeMetricsSubscriptionConfig: Schema.optionalKey(
        RealtimeMetricsSubscriptionConfig,
      ),
    }).annotate({ identifier: "MonitoringSubscription" }),
  ),
);

export type MonitoringSubscription = {
  readonly RealtimeMetricsSubscriptionConfig?: RealtimeMetricsSubscriptionConfig;
};

export const OriginRequestPolicyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.optionalKey(Schema.String),
    Name: Schema.String,
    HeadersConfig: OriginRequestPolicyHeadersConfig,
    CookiesConfig: OriginRequestPolicyCookiesConfig,
    QueryStringsConfig: OriginRequestPolicyQueryStringsConfig,
  }).annotate({ identifier: "OriginRequestPolicyConfig" }),
);

export type OriginRequestPolicyConfig = {
  readonly Comment?: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly HeadersConfig: OriginRequestPolicyHeadersConfig;
  readonly CookiesConfig: OriginRequestPolicyCookiesConfig;
  readonly QueryStringsConfig: OriginRequestPolicyQueryStringsConfig;
};

export const VpcOriginEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Arn: Schema.String,
    HTTPPort: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    HTTPSPort: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    OriginProtocolPolicy: OriginProtocolPolicy,
    OriginSslProtocols: Schema.optionalKey(OriginSslProtocols),
    IpAddressType: Schema.optionalKey(VpcIpAddressType),
  }).annotate({ identifier: "VpcOriginEndpointConfig" }),
);

export type VpcOriginEndpointConfig = {
  readonly Name: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly HTTPPort: typeof Schema.Number.Type;
  readonly HTTPSPort: typeof Schema.Number.Type;
  readonly OriginProtocolPolicy: OriginProtocolPolicy;
  readonly OriginSslProtocols?: OriginSslProtocols;
  readonly IpAddressType?: VpcIpAddressType;
};

export const CustomOriginConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HTTPPort: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    HTTPSPort: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    OriginProtocolPolicy: OriginProtocolPolicy,
    OriginSslProtocols: Schema.optionalKey(OriginSslProtocols),
    OriginReadTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OriginKeepaliveTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IpAddressType: Schema.optionalKey(IpAddressType),
    OriginMtlsConfig: Schema.optionalKey(OriginMtlsConfig),
  }).annotate({ identifier: "CustomOriginConfig" }),
);

export type CustomOriginConfig = {
  readonly HTTPPort: typeof Schema.Number.Type;
  readonly HTTPSPort: typeof Schema.Number.Type;
  readonly OriginProtocolPolicy: OriginProtocolPolicy;
  readonly OriginSslProtocols?: OriginSslProtocols;
  readonly OriginReadTimeout?: typeof Schema.Number.Type;
  readonly OriginKeepaliveTimeout?: typeof Schema.Number.Type;
  readonly IpAddressType?: IpAddressType;
  readonly OriginMtlsConfig?: OriginMtlsConfig;
};

export const ActiveTrustedSigners = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Signer), "Signer")),
  }).annotate({ identifier: "ActiveTrustedSigners" }),
);

export type ActiveTrustedSigners = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<Signer>;
};

export const ActiveTrustedKeyGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(KGKeyPairIds), "KeyGroup"),
    ),
  }).annotate({ identifier: "ActiveTrustedKeyGroups" }),
);

export type ActiveTrustedKeyGroups = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<KGKeyPairIds>;
};

export const ParametersInCacheKeyAndForwardedToOrigin =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnableAcceptEncodingGzip: Schema.Boolean,
      EnableAcceptEncodingBrotli: Schema.optionalKey(Schema.Boolean),
      HeadersConfig: CachePolicyHeadersConfig,
      CookiesConfig: CachePolicyCookiesConfig,
      QueryStringsConfig: CachePolicyQueryStringsConfig,
    }).annotate({ identifier: "ParametersInCacheKeyAndForwardedToOrigin" }),
  );

export type ParametersInCacheKeyAndForwardedToOrigin = {
  readonly EnableAcceptEncodingGzip: typeof Schema.Boolean.Type;
  readonly EnableAcceptEncodingBrotli?: typeof Schema.Boolean.Type;
  readonly HeadersConfig: CachePolicyHeadersConfig;
  readonly CookiesConfig: CachePolicyCookiesConfig;
  readonly QueryStringsConfig: CachePolicyQueryStringsConfig;
};

export const TrafficConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SingleWeightConfig: Schema.optionalKey(
      ContinuousDeploymentSingleWeightConfig,
    ),
    SingleHeaderConfig: Schema.optionalKey(
      ContinuousDeploymentSingleHeaderConfig,
    ),
    Type: ContinuousDeploymentPolicyType,
  }).annotate({ identifier: "TrafficConfig" }),
);

export type TrafficConfig = {
  readonly SingleWeightConfig?: ContinuousDeploymentSingleWeightConfig;
  readonly SingleHeaderConfig?: ContinuousDeploymentSingleHeaderConfig;
  readonly Type: ContinuousDeploymentPolicyType;
};

export const AllowedMethods = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(Schema.Array(Method), "Method"),
    CachedMethods: Schema.optionalKey(CachedMethods),
  }).annotate({ identifier: "AllowedMethods" }),
);

export type AllowedMethods = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<Method>;
  readonly CachedMethods?: CachedMethods;
};

export const QueryArgProfileConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ForwardWhenQueryArgProfileIsUnknown: Schema.Boolean,
    QueryArgProfiles: Schema.optionalKey(QueryArgProfiles),
  }).annotate({ identifier: "QueryArgProfileConfig" }),
);

export type QueryArgProfileConfig = {
  readonly ForwardWhenQueryArgProfileIsUnknown: typeof Schema.Boolean.Type;
  readonly QueryArgProfiles?: QueryArgProfiles;
};

export const EncryptionEntities = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(EncryptionEntity), "EncryptionEntity"),
    ),
  }).annotate({ identifier: "EncryptionEntities" }),
);

export type EncryptionEntities = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<EncryptionEntity>;
};

export const ResponseHeadersPolicyCorsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessControlAllowOrigins: ResponseHeadersPolicyAccessControlAllowOrigins,
      AccessControlAllowHeaders: ResponseHeadersPolicyAccessControlAllowHeaders,
      AccessControlAllowMethods: ResponseHeadersPolicyAccessControlAllowMethods,
      AccessControlAllowCredentials: Schema.Boolean,
      AccessControlExposeHeaders: Schema.optionalKey(
        ResponseHeadersPolicyAccessControlExposeHeaders,
      ),
      AccessControlMaxAgeSec: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OriginOverride: Schema.Boolean,
    }).annotate({ identifier: "ResponseHeadersPolicyCorsConfig" }),
);

export type ResponseHeadersPolicyCorsConfig = {
  readonly AccessControlAllowOrigins: ResponseHeadersPolicyAccessControlAllowOrigins;
  readonly AccessControlAllowHeaders: ResponseHeadersPolicyAccessControlAllowHeaders;
  readonly AccessControlAllowMethods: ResponseHeadersPolicyAccessControlAllowMethods;
  readonly AccessControlAllowCredentials: typeof Schema.Boolean.Type;
  readonly AccessControlExposeHeaders?: ResponseHeadersPolicyAccessControlExposeHeaders;
  readonly AccessControlMaxAgeSec?: typeof Schema.Number.Type;
  readonly OriginOverride: typeof Schema.Boolean.Type;
};

export const ResponseHeadersPolicySecurityHeadersConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        XSSProtection: Schema.optionalKey(ResponseHeadersPolicyXSSProtection),
        FrameOptions: Schema.optionalKey(ResponseHeadersPolicyFrameOptions),
        ReferrerPolicy: Schema.optionalKey(ResponseHeadersPolicyReferrerPolicy),
        ContentSecurityPolicy: Schema.optionalKey(
          ResponseHeadersPolicyContentSecurityPolicy,
        ),
        ContentTypeOptions: Schema.optionalKey(
          ResponseHeadersPolicyContentTypeOptions,
        ),
        StrictTransportSecurity: Schema.optionalKey(
          ResponseHeadersPolicyStrictTransportSecurity,
        ),
      }).annotate({ identifier: "ResponseHeadersPolicySecurityHeadersConfig" }),
    ),
  );

export type ResponseHeadersPolicySecurityHeadersConfig = {
  readonly XSSProtection?: ResponseHeadersPolicyXSSProtection;
  readonly FrameOptions?: ResponseHeadersPolicyFrameOptions;
  readonly ReferrerPolicy?: ResponseHeadersPolicyReferrerPolicy;
  readonly ContentSecurityPolicy?: ResponseHeadersPolicyContentSecurityPolicy;
  readonly ContentTypeOptions?: ResponseHeadersPolicyContentTypeOptions;
  readonly StrictTransportSecurity?: ResponseHeadersPolicyStrictTransportSecurity;
};

export const OriginGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    FailoverCriteria: OriginGroupFailoverCriteria,
    Members: OriginGroupMembers,
    SelectionCriteria: Schema.optionalKey(OriginGroupSelectionCriteria),
  }).annotate({ identifier: "OriginGroup" }),
);

export type OriginGroup = {
  readonly Id: typeof Schema.String.Type;
  readonly FailoverCriteria: OriginGroupFailoverCriteria;
  readonly Members: OriginGroupMembers;
  readonly SelectionCriteria?: OriginGroupSelectionCriteria;
};

export const LambdaFunctionAssociations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(LambdaFunctionAssociation),
        "LambdaFunctionAssociation",
      ),
    ),
  }).annotate({ identifier: "LambdaFunctionAssociations" }),
);

export type LambdaFunctionAssociations = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<LambdaFunctionAssociation>;
};

export const FunctionAssociations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(FunctionAssociation), "FunctionAssociation"),
    ),
  }).annotate({ identifier: "FunctionAssociations" }),
);

export type FunctionAssociations = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<FunctionAssociation>;
};

export const ForwardedValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryString: Schema.Boolean,
    Cookies: CookiePreference,
    Headers: Schema.optionalKey(Headers),
    QueryStringCacheKeys: Schema.optionalKey(QueryStringCacheKeys),
  }).annotate({ identifier: "ForwardedValues" }),
);

export type ForwardedValues = {
  readonly QueryString: typeof Schema.Boolean.Type;
  readonly Cookies: CookiePreference;
  readonly Headers?: Headers;
  readonly QueryStringCacheKeys?: QueryStringCacheKeys;
};

export const ParameterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_4,
    ),
    Definition: ParameterDefinitionSchema,
  }).annotate({ identifier: "ParameterDefinition" }),
);

export type ParameterDefinition = {
  readonly Name: typeof Schema.String.Type;
  readonly Definition: ParameterDefinitionSchema;
};

export const ContentTypeProfiles = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(ContentTypeProfile), "ContentTypeProfile"),
    ),
  }).annotate({ identifier: "ContentTypeProfiles" }),
);

export type ContentTypeProfiles = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ContentTypeProfile>;
};

export const KeyGroupList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(KeyGroupSummary), "KeyGroupSummary"),
    ),
  }).annotate({ identifier: "KeyGroupList" }),
);

export type KeyGroupList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<KeyGroupSummary>;
};

export const CreateConnectionGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionGroup: Schema.optionalKey(ConnectionGroup),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type CreateConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetConnectionGroupResult = CreateConnectionGroupResult;

export type GetConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetConnectionGroupByRoutingEndpointResult =
  CreateConnectionGroupResult;

export type GetConnectionGroupByRoutingEndpointResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateConnectionGroupResult = CreateConnectionGroupResult;

export type UpdateConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: typeof Schema.String.Type;
};

export const AnycastIpList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Status: Schema.String,
    Arn: Schema.String,
    IpAddressType: Schema.optionalKey(IpAddressType),
    IpamConfig: Schema.optionalKey(IpamConfig),
    AnycastIps: awsXmlList(Schema.Array(Schema.String), "AnycastIp"),
    IpCount: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AnycastIpList" }),
);

export type AnycastIpList = {
  readonly Id: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly IpAddressType?: IpAddressType;
  readonly IpamConfig?: IpamConfig;
  readonly AnycastIps: ReadonlyArray<typeof Schema.String.Type>;
  readonly IpCount: typeof Schema.Number.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
};

export const AnycastIpListSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Status: Schema.String,
    Arn: Schema.String,
    IpCount: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    IpAddressType: Schema.optionalKey(IpAddressType),
    ETag: Schema.optionalKey(Schema.String),
    IpamConfig: Schema.optionalKey(IpamConfig),
  }).annotate({ identifier: "AnycastIpListSummary" }),
);

export type AnycastIpListSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly IpCount: typeof Schema.Number.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly IpAddressType?: IpAddressType;
  readonly ETag?: typeof Schema.String.Type;
  readonly IpamConfig?: IpamConfig;
};

export const CreateInvalidationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Location: Schema.optionalKey(Schema.String),
      Invalidation: Schema.optionalKey(Invalidation),
    }),
  ),
);

export type CreateInvalidationResult = {
  readonly Location?: typeof Schema.String.Type;
  readonly Invalidation?: Invalidation;
};

export const CreateInvalidationForDistributionTenantResult =
  CreateInvalidationResult;

export type CreateInvalidationForDistributionTenantResult = {
  readonly Location?: typeof Schema.String.Type;
  readonly Invalidation?: Invalidation;
};

export const GetInvalidationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Invalidation: Schema.optionalKey(Invalidation),
    }),
  ),
);

export type GetInvalidationResult = {
  readonly Invalidation?: Invalidation;
};

export const GetInvalidationForDistributionTenantResult = GetInvalidationResult;

export type GetInvalidationForDistributionTenantResult = {
  readonly Invalidation?: Invalidation;
};

export const CreateOriginAccessControlResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginAccessControl: Schema.optionalKey(OriginAccessControl),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type CreateOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetOriginAccessControlResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginAccessControl: Schema.optionalKey(OriginAccessControl),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateOriginAccessControlResult = GetOriginAccessControlResult;

export type UpdateOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListOriginAccessControlsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginAccessControlList: Schema.optionalKey(OriginAccessControlList),
      }),
    ),
);

export type ListOriginAccessControlsResult = {
  readonly OriginAccessControlList?: OriginAccessControlList;
};

export const CreateRealtimeLogConfigResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        RealtimeLogConfig: Schema.optionalKey(RealtimeLogConfig),
      }),
    ),
);

export type CreateRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const GetRealtimeLogConfigResult = CreateRealtimeLogConfigResult;

export type GetRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const UpdateRealtimeLogConfigResult = CreateRealtimeLogConfigResult;

export type UpdateRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const RealtimeLogConfigs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(RealtimeLogConfig), "member"),
    ),
    IsTruncated: Schema.Boolean,
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RealtimeLogConfigs" }),
);

export type RealtimeLogConfigs = {
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<RealtimeLogConfig>;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
};

export const CreateStreamingDistributionWithTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamingDistributionConfigWithTags: StreamingDistributionConfigWithTags,
    }),
  );

export type CreateStreamingDistributionWithTagsRequest = {
  readonly StreamingDistributionConfigWithTags: StreamingDistributionConfigWithTags;
};

export const ListStreamingDistributionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        StreamingDistributionList: Schema.optionalKey(
          StreamingDistributionList,
        ),
      }),
    ),
  );

export type ListStreamingDistributionsResult = {
  readonly StreamingDistributionList?: StreamingDistributionList;
};

export const ListVpcOriginsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VpcOriginList: Schema.optionalKey(VpcOriginList),
    }),
  ),
);

export type ListVpcOriginsResult = {
  readonly VpcOriginList?: VpcOriginList;
};

export const CreateConnectionFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        ConnectionFunctionConfig: FunctionConfig,
        ConnectionFunctionCode: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(40960).annotate({
            expected: "a string with at most 40960 code points",
          }),
        ),
        Tags: Schema.optionalKey(Tags),
      }),
    ),
);

export type CreateConnectionFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionCode: typeof Schema.String.Type;
  readonly Tags?: Tags;
};

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      FunctionConfig: FunctionConfig,
      FunctionCode: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
      Tags: Schema.optionalKey(Tags),
    }),
  ),
);

export type CreateFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionCode: typeof Schema.String.Type;
  readonly Tags?: Tags;
};

export const UpdateConnectionFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        IfMatch: Schema.String,
        ConnectionFunctionConfig: FunctionConfig,
        ConnectionFunctionCode: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(40960).annotate({
            expected: "a string with at most 40960 code points",
          }),
        ),
      }),
    ),
);

export type UpdateConnectionFunctionRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionCode: typeof Schema.String.Type;
};

export const UpdateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      IfMatch: Schema.String,
      FunctionConfig: FunctionConfig,
      FunctionCode: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
    }),
  ),
);

export type UpdateFunctionRequest = {
  readonly Name: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionCode: typeof Schema.String.Type;
};

export const ConnectionFunctionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    ConnectionFunctionConfig: FunctionConfig,
    ConnectionFunctionArn: Schema.String,
    Status: Schema.String,
    Stage: FunctionStage,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ConnectionFunctionSummary" }),
);

export type ConnectionFunctionSummary = {
  readonly Name: typeof Schema.String.Type;
  readonly Id: typeof Schema.String.Type;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionArn: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly Stage: FunctionStage;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
};

export const FunctionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Status: Schema.optionalKey(Schema.String),
    FunctionConfig: FunctionConfig,
    FunctionMetadata: FunctionMetadata,
  }).annotate({ identifier: "FunctionSummary" }),
);

export type FunctionSummary = {
  readonly Name: typeof Schema.String.Type;
  readonly Status?: typeof Schema.String.Type;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionMetadata: FunctionMetadata;
};

export const CreateDistributionTenantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DistributionId: Schema.String,
        Name: Schema.String.check(schemaPattern_2),
        Domains: awsXmlList(Schema.Array(DomainItem), "member"),
        Tags: Schema.optionalKey(Tags),
        Customizations: Schema.optionalKey(Customizations),
        Parameters: Schema.optionalKey(
          awsXmlList(Schema.Array(Parameter), "member"),
        ),
        ConnectionGroupId: Schema.optionalKey(Schema.String),
        ManagedCertificateRequest: Schema.optionalKey(
          ManagedCertificateRequest,
        ),
        Enabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type CreateDistributionTenantRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Domains: ReadonlyArray<DomainItem>;
  readonly Tags?: Tags;
  readonly Customizations?: Customizations;
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: typeof Schema.String.Type;
  readonly ManagedCertificateRequest?: ManagedCertificateRequest;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const UpdateDistributionTenantRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String,
        DistributionId: Schema.optionalKey(Schema.String),
        Domains: Schema.optionalKey(
          awsXmlList(Schema.Array(DomainItem), "member"),
        ),
        Customizations: Schema.optionalKey(Customizations),
        Parameters: Schema.optionalKey(
          awsXmlList(Schema.Array(Parameter), "member"),
        ),
        ConnectionGroupId: Schema.optionalKey(Schema.String),
        IfMatch: Schema.String,
        ManagedCertificateRequest: Schema.optionalKey(
          ManagedCertificateRequest,
        ),
        Enabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type UpdateDistributionTenantRequest = {
  readonly Id: typeof Schema.String.Type;
  readonly DistributionId?: typeof Schema.String.Type;
  readonly Domains?: ReadonlyArray<DomainItem>;
  readonly Customizations?: Customizations;
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
  readonly ManagedCertificateRequest?: ManagedCertificateRequest;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const DistributionTenant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      DistributionId: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      Arn: Schema.optionalKey(Schema.String),
      Domains: Schema.optionalKey(
        awsXmlList(Schema.Array(DomainResult), "member"),
      ),
      Tags: Schema.optionalKey(Tags),
      Customizations: Schema.optionalKey(Customizations),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "member"),
      ),
      ConnectionGroupId: Schema.optionalKey(Schema.String),
      CreatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Enabled: Schema.optionalKey(Schema.Boolean),
      Status: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DistributionTenant" }),
  ),
);

export type DistributionTenant = {
  readonly Id?: typeof Schema.String.Type;
  readonly DistributionId?: typeof Schema.String.Type;
  readonly Name?: typeof Schema.String.Type;
  readonly Arn?: typeof Schema.String.Type;
  readonly Domains?: ReadonlyArray<DomainResult>;
  readonly Tags?: Tags;
  readonly Customizations?: Customizations;
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: typeof Schema.String.Type;
  readonly CreatedTime?: typeof Schema.String.Type;
  readonly LastModifiedTime?: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly Status?: typeof Schema.String.Type;
};

export const DistributionTenantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    DistributionId: Schema.String,
    Name: Schema.String,
    Arn: Schema.String,
    Domains: awsXmlList(Schema.Array(DomainResult), "member"),
    ConnectionGroupId: Schema.optionalKey(Schema.String),
    Customizations: Schema.optionalKey(Customizations),
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    ETag: Schema.String,
    Enabled: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DistributionTenantSummary" }),
);

export type DistributionTenantSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly DistributionId: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly Domains: ReadonlyArray<DomainResult>;
  readonly ConnectionGroupId?: typeof Schema.String.Type;
  readonly Customizations?: Customizations;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly ETag: typeof Schema.String.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly Status?: typeof Schema.String.Type;
};

export const CreateMonitoringSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DistributionId: Schema.String,
      MonitoringSubscription: MonitoringSubscription,
    }),
  );

export type CreateMonitoringSubscriptionRequest = {
  readonly DistributionId: typeof Schema.String.Type;
  readonly MonitoringSubscription: MonitoringSubscription;
};

export const CreateMonitoringSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MonitoringSubscription: Schema.optionalKey(MonitoringSubscription),
      }),
    ),
  );

export type CreateMonitoringSubscriptionResult = {
  readonly MonitoringSubscription?: MonitoringSubscription;
};

export const GetMonitoringSubscriptionResult =
  CreateMonitoringSubscriptionResult;

export type GetMonitoringSubscriptionResult = {
  readonly MonitoringSubscription?: MonitoringSubscription;
};

export const CreateOriginRequestPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OriginRequestPolicyConfig: OriginRequestPolicyConfig,
    }),
  );

export type CreateOriginRequestPolicyRequest = {
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
};

export const GetOriginRequestPolicyConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OriginRequestPolicyConfig: Schema.optionalKey(
          OriginRequestPolicyConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetOriginRequestPolicyConfigResult = {
  readonly OriginRequestPolicyConfig?: OriginRequestPolicyConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateOriginRequestPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OriginRequestPolicyConfig: OriginRequestPolicyConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateOriginRequestPolicyRequest = {
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const OriginRequestPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    OriginRequestPolicyConfig: OriginRequestPolicyConfig,
  }).annotate({ identifier: "OriginRequestPolicy" }),
);

export type OriginRequestPolicy = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
};

export const CreateVpcOriginRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VpcOriginEndpointConfig: VpcOriginEndpointConfig,
      Tags: Schema.optionalKey(Tags),
    }),
  ),
);

export type CreateVpcOriginRequest = {
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
  readonly Tags?: Tags;
};

export const UpdateVpcOriginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcOriginEndpointConfig: VpcOriginEndpointConfig,
    Id: Schema.String,
    IfMatch: Schema.String,
  }),
);

export type UpdateVpcOriginRequest = {
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch: typeof Schema.String.Type;
};

export const VpcOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Arn: Schema.String,
    AccountId: Schema.optionalKey(Schema.String),
    Status: Schema.String,
    CreatedTime: Schema.String.annotate({ format: "date-time" }),
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    VpcOriginEndpointConfig: VpcOriginEndpointConfig,
  }).annotate({ identifier: "VpcOrigin" }),
);

export type VpcOrigin = {
  readonly Id: typeof Schema.String.Type;
  readonly Arn: typeof Schema.String.Type;
  readonly AccountId?: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly CreatedTime: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
};

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    DomainName: Schema.String,
    OriginPath: Schema.optionalKey(Schema.String),
    CustomHeaders: Schema.optionalKey(CustomHeaders),
    S3OriginConfig: Schema.optionalKey(S3OriginConfig),
    CustomOriginConfig: Schema.optionalKey(CustomOriginConfig),
    VpcOriginConfig: Schema.optionalKey(VpcOriginConfig),
    ConnectionAttempts: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ConnectionTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResponseCompletionTimeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OriginShield: Schema.optionalKey(OriginShield),
    OriginAccessControlId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Origin" }),
);

export type Origin = {
  readonly Id: typeof Schema.String.Type;
  readonly DomainName: typeof Schema.String.Type;
  readonly OriginPath?: typeof Schema.String.Type;
  readonly CustomHeaders?: CustomHeaders;
  readonly S3OriginConfig?: S3OriginConfig;
  readonly CustomOriginConfig?: CustomOriginConfig;
  readonly VpcOriginConfig?: VpcOriginConfig;
  readonly ConnectionAttempts?: typeof Schema.Number.Type;
  readonly ConnectionTimeout?: typeof Schema.Number.Type;
  readonly ResponseCompletionTimeout?: typeof Schema.Number.Type;
  readonly OriginShield?: OriginShield;
  readonly OriginAccessControlId?: typeof Schema.String.Type;
};

export const StreamingDistribution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    ARN: Schema.String,
    Status: Schema.String,
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DomainName: Schema.String,
    ActiveTrustedSigners: ActiveTrustedSigners,
    StreamingDistributionConfig: StreamingDistributionConfig,
  }).annotate({ identifier: "StreamingDistribution" }),
);

export type StreamingDistribution = {
  readonly Id: typeof Schema.String.Type;
  readonly ARN: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly LastModifiedTime?: typeof Schema.String.Type;
  readonly DomainName: typeof Schema.String.Type;
  readonly ActiveTrustedSigners: ActiveTrustedSigners;
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
};

export const CachePolicyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.optionalKey(Schema.String),
    Name: Schema.String,
    DefaultTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MinTTL: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ParametersInCacheKeyAndForwardedToOrigin: Schema.optionalKey(
      ParametersInCacheKeyAndForwardedToOrigin,
    ),
  }).annotate({ identifier: "CachePolicyConfig" }),
);

export type CachePolicyConfig = {
  readonly Comment?: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly DefaultTTL?: typeof Schema.Number.Type;
  readonly MaxTTL?: typeof Schema.Number.Type;
  readonly MinTTL: typeof Schema.Number.Type;
  readonly ParametersInCacheKeyAndForwardedToOrigin?: ParametersInCacheKeyAndForwardedToOrigin;
};

export const ContinuousDeploymentPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StagingDistributionDnsNames: StagingDistributionDnsNames,
      Enabled: Schema.Boolean,
      TrafficConfig: Schema.optionalKey(TrafficConfig),
    }).annotate({ identifier: "ContinuousDeploymentPolicyConfig" }),
  );

export type ContinuousDeploymentPolicyConfig = {
  readonly StagingDistributionDnsNames: StagingDistributionDnsNames;
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly TrafficConfig?: TrafficConfig;
};

export const FieldLevelEncryptionProfileConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.String,
      CallerReference: Schema.String,
      Comment: Schema.optionalKey(Schema.String),
      EncryptionEntities: EncryptionEntities,
    }).annotate({ identifier: "FieldLevelEncryptionProfileConfig" }),
  );

export type FieldLevelEncryptionProfileConfig = {
  readonly Name: typeof Schema.String.Type;
  readonly CallerReference: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
  readonly EncryptionEntities: EncryptionEntities;
};

export const FieldLevelEncryptionProfileSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
      Name: Schema.String,
      EncryptionEntities: EncryptionEntities,
      Comment: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FieldLevelEncryptionProfileSummary" }),
  );

export type FieldLevelEncryptionProfileSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly EncryptionEntities: EncryptionEntities;
  readonly Comment?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicyConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Comment: Schema.optionalKey(Schema.String),
      Name: Schema.String,
      CorsConfig: Schema.optionalKey(ResponseHeadersPolicyCorsConfig),
      SecurityHeadersConfig: Schema.optionalKey(
        ResponseHeadersPolicySecurityHeadersConfig,
      ),
      ServerTimingHeadersConfig: Schema.optionalKey(
        ResponseHeadersPolicyServerTimingHeadersConfig,
      ),
      CustomHeadersConfig: Schema.optionalKey(
        ResponseHeadersPolicyCustomHeadersConfig,
      ),
      RemoveHeadersConfig: Schema.optionalKey(
        ResponseHeadersPolicyRemoveHeadersConfig,
      ),
    }).annotate({ identifier: "ResponseHeadersPolicyConfig" }),
);

export type ResponseHeadersPolicyConfig = {
  readonly Comment?: typeof Schema.String.Type;
  readonly Name: typeof Schema.String.Type;
  readonly CorsConfig?: ResponseHeadersPolicyCorsConfig;
  readonly SecurityHeadersConfig?: ResponseHeadersPolicySecurityHeadersConfig;
  readonly ServerTimingHeadersConfig?: ResponseHeadersPolicyServerTimingHeadersConfig;
  readonly CustomHeadersConfig?: ResponseHeadersPolicyCustomHeadersConfig;
  readonly RemoveHeadersConfig?: ResponseHeadersPolicyRemoveHeadersConfig;
};

export const OriginGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(OriginGroup), "OriginGroup"),
    ),
  }).annotate({ identifier: "OriginGroups" }),
);

export type OriginGroups = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<OriginGroup>;
};

export const DefaultCacheBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetOriginId: Schema.String,
    TrustedSigners: Schema.optionalKey(TrustedSigners),
    TrustedKeyGroups: Schema.optionalKey(TrustedKeyGroups),
    ViewerProtocolPolicy: ViewerProtocolPolicy,
    AllowedMethods: Schema.optionalKey(AllowedMethods),
    SmoothStreaming: Schema.optionalKey(Schema.Boolean),
    Compress: Schema.optionalKey(Schema.Boolean),
    LambdaFunctionAssociations: Schema.optionalKey(LambdaFunctionAssociations),
    FunctionAssociations: Schema.optionalKey(FunctionAssociations),
    FieldLevelEncryptionId: Schema.optionalKey(Schema.String),
    RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
    CachePolicyId: Schema.optionalKey(Schema.String),
    OriginRequestPolicyId: Schema.optionalKey(Schema.String),
    ResponseHeadersPolicyId: Schema.optionalKey(Schema.String),
    GrpcConfig: Schema.optionalKey(GrpcConfig),
    ForwardedValues: Schema.optionalKey(ForwardedValues),
    MinTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "DefaultCacheBehavior" }),
);

export type DefaultCacheBehavior = {
  readonly TargetOriginId: typeof Schema.String.Type;
  readonly TrustedSigners?: TrustedSigners;
  readonly TrustedKeyGroups?: TrustedKeyGroups;
  readonly ViewerProtocolPolicy: ViewerProtocolPolicy;
  readonly AllowedMethods?: AllowedMethods;
  readonly SmoothStreaming?: typeof Schema.Boolean.Type;
  readonly Compress?: typeof Schema.Boolean.Type;
  readonly LambdaFunctionAssociations?: LambdaFunctionAssociations;
  readonly FunctionAssociations?: FunctionAssociations;
  readonly FieldLevelEncryptionId?: typeof Schema.String.Type;
  readonly RealtimeLogConfigArn?: typeof Schema.String.Type;
  readonly CachePolicyId?: typeof Schema.String.Type;
  readonly OriginRequestPolicyId?: typeof Schema.String.Type;
  readonly ResponseHeadersPolicyId?: typeof Schema.String.Type;
  readonly GrpcConfig?: GrpcConfig;
  readonly ForwardedValues?: ForwardedValues;
  readonly MinTTL?: typeof Schema.Number.Type;
  readonly DefaultTTL?: typeof Schema.Number.Type;
  readonly MaxTTL?: typeof Schema.Number.Type;
};

export const CacheBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PathPattern: Schema.String,
    TargetOriginId: Schema.String,
    TrustedSigners: Schema.optionalKey(TrustedSigners),
    TrustedKeyGroups: Schema.optionalKey(TrustedKeyGroups),
    ViewerProtocolPolicy: ViewerProtocolPolicy,
    AllowedMethods: Schema.optionalKey(AllowedMethods),
    SmoothStreaming: Schema.optionalKey(Schema.Boolean),
    Compress: Schema.optionalKey(Schema.Boolean),
    LambdaFunctionAssociations: Schema.optionalKey(LambdaFunctionAssociations),
    FunctionAssociations: Schema.optionalKey(FunctionAssociations),
    FieldLevelEncryptionId: Schema.optionalKey(Schema.String),
    RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
    CachePolicyId: Schema.optionalKey(Schema.String),
    OriginRequestPolicyId: Schema.optionalKey(Schema.String),
    ResponseHeadersPolicyId: Schema.optionalKey(Schema.String),
    GrpcConfig: Schema.optionalKey(GrpcConfig),
    ForwardedValues: Schema.optionalKey(ForwardedValues),
    MinTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DefaultTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxTTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CacheBehavior" }),
);

export type CacheBehavior = {
  readonly PathPattern: typeof Schema.String.Type;
  readonly TargetOriginId: typeof Schema.String.Type;
  readonly TrustedSigners?: TrustedSigners;
  readonly TrustedKeyGroups?: TrustedKeyGroups;
  readonly ViewerProtocolPolicy: ViewerProtocolPolicy;
  readonly AllowedMethods?: AllowedMethods;
  readonly SmoothStreaming?: typeof Schema.Boolean.Type;
  readonly Compress?: typeof Schema.Boolean.Type;
  readonly LambdaFunctionAssociations?: LambdaFunctionAssociations;
  readonly FunctionAssociations?: FunctionAssociations;
  readonly FieldLevelEncryptionId?: typeof Schema.String.Type;
  readonly RealtimeLogConfigArn?: typeof Schema.String.Type;
  readonly CachePolicyId?: typeof Schema.String.Type;
  readonly OriginRequestPolicyId?: typeof Schema.String.Type;
  readonly ResponseHeadersPolicyId?: typeof Schema.String.Type;
  readonly GrpcConfig?: GrpcConfig;
  readonly ForwardedValues?: ForwardedValues;
  readonly MinTTL?: typeof Schema.Number.Type;
  readonly DefaultTTL?: typeof Schema.Number.Type;
  readonly MaxTTL?: typeof Schema.Number.Type;
};

export const TenantConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ParameterDefinitions: Schema.optionalKey(
        awsXmlList(Schema.Array(ParameterDefinition), "member"),
      ),
    }).annotate({ identifier: "TenantConfig" }),
  ),
);

export type TenantConfig = {
  readonly ParameterDefinitions?: ReadonlyArray<ParameterDefinition>;
};

export const ContentTypeProfileConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ForwardWhenContentTypeIsUnknown: Schema.Boolean,
    ContentTypeProfiles: Schema.optionalKey(ContentTypeProfiles),
  }).annotate({ identifier: "ContentTypeProfileConfig" }),
);

export type ContentTypeProfileConfig = {
  readonly ForwardWhenContentTypeIsUnknown: typeof Schema.Boolean.Type;
  readonly ContentTypeProfiles?: ContentTypeProfiles;
};

export const ListKeyGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyGroupList: Schema.optionalKey(KeyGroupList),
    }),
  ),
);

export type ListKeyGroupsResult = {
  readonly KeyGroupList?: KeyGroupList;
};

export const CreateAnycastIpListResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AnycastIpList: Schema.optionalKey(AnycastIpList),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetAnycastIpListResult = CreateAnycastIpListResult;

export type GetAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateAnycastIpListResult = CreateAnycastIpListResult;

export type UpdateAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: typeof Schema.String.Type;
};

export const AnycastIpListCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(AnycastIpListSummary), "AnycastIpListSummary"),
    ),
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "AnycastIpListCollection" }),
);

export type AnycastIpListCollection = {
  readonly Items?: ReadonlyArray<AnycastIpListSummary>;
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
};

export const ListRealtimeLogConfigsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        RealtimeLogConfigs: Schema.optionalKey(RealtimeLogConfigs),
      }),
    ),
);

export type ListRealtimeLogConfigsResult = {
  readonly RealtimeLogConfigs?: RealtimeLogConfigs;
};

export const CreateConnectionFunctionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionSummary: Schema.optionalKey(
          ConnectionFunctionSummary,
        ),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type CreateConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const DescribeConnectionFunctionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionSummary: Schema.optionalKey(
          ConnectionFunctionSummary,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListConnectionFunctionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextMarker: Schema.optionalKey(Schema.String),
        ConnectionFunctions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ConnectionFunctionSummary),
            "ConnectionFunctionSummary",
          ),
        ),
      }),
    ),
);

export type ListConnectionFunctionsResult = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly ConnectionFunctions?: ReadonlyArray<ConnectionFunctionSummary>;
};

export const PublishConnectionFunctionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionSummary: Schema.optionalKey(
          ConnectionFunctionSummary,
        ),
      }),
    ),
);

export type PublishConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
};

export const UpdateConnectionFunctionResult = DescribeConnectionFunctionResult;

export type UpdateConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ETag?: typeof Schema.String.Type;
};

export const ConnectionFunctionTestResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionSummary: Schema.optionalKey(
          ConnectionFunctionSummary,
        ),
        ComputeUtilization: Schema.optionalKey(Schema.String),
        ConnectionFunctionExecutionLogs: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.String).annotate({ format: "password" }),
            "member",
          ),
        ),
        ConnectionFunctionErrorMessage: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        ConnectionFunctionOutput: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
      }).annotate({ identifier: "ConnectionFunctionTestResult" }),
    ),
);

export type ConnectionFunctionTestResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ComputeUtilization?: typeof Schema.String.Type;
  readonly ConnectionFunctionExecutionLogs?: ReadonlyArray<
    typeof Schema.String.Type
  >;
  readonly ConnectionFunctionErrorMessage?: typeof Schema.String.Type;
  readonly ConnectionFunctionOutput?: typeof Schema.String.Type;
};

export const CreateFunctionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionSummary: Schema.optionalKey(FunctionSummary),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const DescribeFunctionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionSummary: Schema.optionalKey(FunctionSummary),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ETag?: typeof Schema.String.Type;
};

export const PublishFunctionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionSummary: Schema.optionalKey(FunctionSummary),
    }),
  ),
);

export type PublishFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
};

export const UpdateFunctionResult = DescribeFunctionResult;

export type UpdateFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ETag?: typeof Schema.String.Type;
};

export const FunctionList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(FunctionSummary), "FunctionSummary"),
    ),
  }).annotate({ identifier: "FunctionList" }),
);

export type FunctionList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<FunctionSummary>;
};

export const TestResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionSummary: Schema.optionalKey(FunctionSummary),
      ComputeUtilization: Schema.optionalKey(Schema.String),
      FunctionExecutionLogs: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String).annotate({ format: "password" }),
          "member",
        ),
      ),
      FunctionErrorMessage: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      FunctionOutput: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "TestResult" }),
  ),
);

export type TestResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ComputeUtilization?: typeof Schema.String.Type;
  readonly FunctionExecutionLogs?: ReadonlyArray<typeof Schema.String.Type>;
  readonly FunctionErrorMessage?: typeof Schema.String.Type;
  readonly FunctionOutput?: typeof Schema.String.Type;
};

export const CreateDistributionTenantResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DistributionTenant: Schema.optionalKey(DistributionTenant),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type CreateDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetDistributionTenantResult = CreateDistributionTenantResult;

export type GetDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetDistributionTenantByDomainResult =
  CreateDistributionTenantResult;

export type GetDistributionTenantByDomainResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateDistributionTenantResult = CreateDistributionTenantResult;

export type UpdateDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListDistributionTenantsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextMarker: Schema.optionalKey(Schema.String),
        DistributionTenantList: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DistributionTenantSummary),
            "DistributionTenantSummary",
          ),
        ),
      }),
    ),
);

export type ListDistributionTenantsResult = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly DistributionTenantList?: ReadonlyArray<DistributionTenantSummary>;
};

export const ListDistributionTenantsByCustomizationResult =
  ListDistributionTenantsResult;

export type ListDistributionTenantsByCustomizationResult = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly DistributionTenantList?: ReadonlyArray<DistributionTenantSummary>;
};

export const CreateOriginRequestPolicyResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginRequestPolicy: Schema.optionalKey(OriginRequestPolicy),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type CreateOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetOriginRequestPolicyResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginRequestPolicy: Schema.optionalKey(OriginRequestPolicy),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateOriginRequestPolicyResult = GetOriginRequestPolicyResult;

export type UpdateOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const OriginRequestPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: OriginRequestPolicyType,
    OriginRequestPolicy: OriginRequestPolicy,
  }).annotate({ identifier: "OriginRequestPolicySummary" }),
);

export type OriginRequestPolicySummary = {
  readonly Type: OriginRequestPolicyType;
  readonly OriginRequestPolicy: OriginRequestPolicy;
};

export const CreateVpcOriginResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VpcOrigin: Schema.optionalKey(VpcOrigin),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const DeleteVpcOriginResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VpcOrigin: Schema.optionalKey(VpcOrigin),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DeleteVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetVpcOriginResult = DeleteVpcOriginResult;

export type GetVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateVpcOriginResult = DeleteVpcOriginResult;

export type UpdateVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: typeof Schema.String.Type;
};

export const Origins = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: awsXmlList(
      Schema.Array(Origin).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "Origin",
    ),
  }).annotate({ identifier: "Origins" }),
);

export type Origins = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items: ReadonlyArray<Origin>;
};

export const CreateStreamingDistributionResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        StreamingDistribution: Schema.optionalKey(StreamingDistribution),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateStreamingDistributionWithTagsResult =
  CreateStreamingDistributionResult;

export type CreateStreamingDistributionWithTagsResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetStreamingDistributionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        StreamingDistribution: Schema.optionalKey(StreamingDistribution),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateStreamingDistributionResult = GetStreamingDistributionResult;

export type UpdateStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateCachePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CachePolicyConfig: CachePolicyConfig,
  }),
);

export type CreateCachePolicyRequest = {
  readonly CachePolicyConfig: CachePolicyConfig;
};

export const GetCachePolicyConfigResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CachePolicyConfig: Schema.optionalKey(CachePolicyConfig),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetCachePolicyConfigResult = {
  readonly CachePolicyConfig?: CachePolicyConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateCachePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CachePolicyConfig: CachePolicyConfig,
    Id: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateCachePolicyRequest = {
  readonly CachePolicyConfig: CachePolicyConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const CachePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    CachePolicyConfig: CachePolicyConfig,
  }).annotate({ identifier: "CachePolicy" }),
);

export type CachePolicy = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly CachePolicyConfig: CachePolicyConfig;
};

export const CreateContinuousDeploymentPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
    }),
  );

export type CreateContinuousDeploymentPolicyRequest = {
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
};

export const GetContinuousDeploymentPolicyConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ContinuousDeploymentPolicyConfig: Schema.optionalKey(
          ContinuousDeploymentPolicyConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetContinuousDeploymentPolicyConfigResult = {
  readonly ContinuousDeploymentPolicyConfig?: ContinuousDeploymentPolicyConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateContinuousDeploymentPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateContinuousDeploymentPolicyRequest = {
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const ContinuousDeploymentPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
  }).annotate({ identifier: "ContinuousDeploymentPolicy" }),
);

export type ContinuousDeploymentPolicy = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
};

export const CreateFieldLevelEncryptionProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
    }),
  );

export type CreateFieldLevelEncryptionProfileRequest = {
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
};

export const GetFieldLevelEncryptionProfileConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionProfileConfig: Schema.optionalKey(
          FieldLevelEncryptionProfileConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetFieldLevelEncryptionProfileConfigResult = {
  readonly FieldLevelEncryptionProfileConfig?: FieldLevelEncryptionProfileConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateFieldLevelEncryptionProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateFieldLevelEncryptionProfileRequest = {
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const FieldLevelEncryptionProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
      FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
    }).annotate({ identifier: "FieldLevelEncryptionProfile" }),
);

export type FieldLevelEncryptionProfile = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
};

export const FieldLevelEncryptionProfileList = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(FieldLevelEncryptionProfileSummary),
          "FieldLevelEncryptionProfileSummary",
        ),
      ),
    }).annotate({ identifier: "FieldLevelEncryptionProfileList" }),
);

export type FieldLevelEncryptionProfileList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<FieldLevelEncryptionProfileSummary>;
};

export const CreateResponseHeadersPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
    }),
  );

export type CreateResponseHeadersPolicyRequest = {
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
};

export const GetResponseHeadersPolicyConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResponseHeadersPolicyConfig: Schema.optionalKey(
          ResponseHeadersPolicyConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetResponseHeadersPolicyConfigResult = {
  readonly ResponseHeadersPolicyConfig?: ResponseHeadersPolicyConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateResponseHeadersPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateResponseHeadersPolicyRequest = {
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
  }).annotate({ identifier: "ResponseHeadersPolicy" }),
);

export type ResponseHeadersPolicy = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
};

export const CacheBehaviors = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(CacheBehavior), "CacheBehavior"),
    ),
  }).annotate({ identifier: "CacheBehaviors" }),
);

export type CacheBehaviors = {
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<CacheBehavior>;
};

export const FieldLevelEncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallerReference: Schema.String,
    Comment: Schema.optionalKey(Schema.String),
    QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig),
    ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig),
  }).annotate({ identifier: "FieldLevelEncryptionConfig" }),
);

export type FieldLevelEncryptionConfig = {
  readonly CallerReference: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
  readonly QueryArgProfileConfig?: QueryArgProfileConfig;
  readonly ContentTypeProfileConfig?: ContentTypeProfileConfig;
};

export const FieldLevelEncryptionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
      Comment: Schema.optionalKey(Schema.String),
      QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig),
      ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig),
    }).annotate({ identifier: "FieldLevelEncryptionSummary" }),
);

export type FieldLevelEncryptionSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly Comment?: typeof Schema.String.Type;
  readonly QueryArgProfileConfig?: QueryArgProfileConfig;
  readonly ContentTypeProfileConfig?: ContentTypeProfileConfig;
};

export const ListAnycastIpListsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AnycastIpLists: Schema.optionalKey(AnycastIpListCollection),
    }),
    {
      AnycastIpLists: "AnycastIpListCollection",
    },
  ),
);

export type ListAnycastIpListsResult = {
  readonly AnycastIpLists?: AnycastIpListCollection;
};

export const TestConnectionFunctionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConnectionFunctionTestResult: Schema.optionalKey(
          ConnectionFunctionTestResult,
        ),
      }),
    ),
);

export type TestConnectionFunctionResult = {
  readonly ConnectionFunctionTestResult?: ConnectionFunctionTestResult;
};

export const ListFunctionsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionList: Schema.optionalKey(FunctionList),
    }),
  ),
);

export type ListFunctionsResult = {
  readonly FunctionList?: FunctionList;
};

export const TestFunctionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TestResult: Schema.optionalKey(TestResult),
    }),
  ),
);

export type TestFunctionResult = {
  readonly TestResult?: TestResult;
};

export const OriginRequestPolicyList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(OriginRequestPolicySummary),
        "OriginRequestPolicySummary",
      ),
    ),
  }).annotate({ identifier: "OriginRequestPolicyList" }),
);

export type OriginRequestPolicyList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<OriginRequestPolicySummary>;
};

export const CreateCachePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CachePolicy: Schema.optionalKey(CachePolicy),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetCachePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CachePolicy: Schema.optionalKey(CachePolicy),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateCachePolicyResult = GetCachePolicyResult;

export type UpdateCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const CachePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: CachePolicyType,
    CachePolicy: CachePolicy,
  }).annotate({ identifier: "CachePolicySummary" }),
);

export type CachePolicySummary = {
  readonly Type: CachePolicyType;
  readonly CachePolicy: CachePolicy;
};

export const CreateContinuousDeploymentPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ContinuousDeploymentPolicy: Schema.optionalKey(
          ContinuousDeploymentPolicy,
        ),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetContinuousDeploymentPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ContinuousDeploymentPolicy: Schema.optionalKey(
          ContinuousDeploymentPolicy,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateContinuousDeploymentPolicyResult =
  GetContinuousDeploymentPolicyResult;

export type UpdateContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const ContinuousDeploymentPolicySummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ContinuousDeploymentPolicy: ContinuousDeploymentPolicy,
    }).annotate({ identifier: "ContinuousDeploymentPolicySummary" }),
  );

export type ContinuousDeploymentPolicySummary = {
  readonly ContinuousDeploymentPolicy: ContinuousDeploymentPolicy;
};

export const CreateFieldLevelEncryptionProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionProfile: Schema.optionalKey(
          FieldLevelEncryptionProfile,
        ),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionProfile: Schema.optionalKey(
          FieldLevelEncryptionProfile,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateFieldLevelEncryptionProfileResult =
  GetFieldLevelEncryptionProfileResult;

export type UpdateFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListFieldLevelEncryptionProfilesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionProfileList: Schema.optionalKey(
          FieldLevelEncryptionProfileList,
        ),
      }),
    ),
  );

export type ListFieldLevelEncryptionProfilesResult = {
  readonly FieldLevelEncryptionProfileList?: FieldLevelEncryptionProfileList;
};

export const CreateResponseHeadersPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResponseHeadersPolicy: Schema.optionalKey(ResponseHeadersPolicy),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetResponseHeadersPolicyResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ResponseHeadersPolicy: Schema.optionalKey(ResponseHeadersPolicy),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateResponseHeadersPolicyResult = GetResponseHeadersPolicyResult;

export type UpdateResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly ETag?: typeof Schema.String.Type;
};

export const ResponseHeadersPolicySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: ResponseHeadersPolicyType,
      ResponseHeadersPolicy: ResponseHeadersPolicy,
    }).annotate({ identifier: "ResponseHeadersPolicySummary" }),
);

export type ResponseHeadersPolicySummary = {
  readonly Type: ResponseHeadersPolicyType;
  readonly ResponseHeadersPolicy: ResponseHeadersPolicy;
};

export const DistributionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallerReference: Schema.String,
    Aliases: Schema.optionalKey(Aliases),
    DefaultRootObject: Schema.optionalKey(Schema.String),
    Origins: Origins,
    OriginGroups: Schema.optionalKey(OriginGroups),
    DefaultCacheBehavior: DefaultCacheBehavior,
    CacheBehaviors: Schema.optionalKey(CacheBehaviors),
    CustomErrorResponses: Schema.optionalKey(CustomErrorResponses),
    Comment: Schema.String.annotate({ format: "password" }),
    Logging: Schema.optionalKey(LoggingConfig),
    PriceClass: Schema.optionalKey(PriceClass),
    Enabled: Schema.Boolean,
    ViewerCertificate: Schema.optionalKey(ViewerCertificate),
    Restrictions: Schema.optionalKey(Restrictions),
    WebACLId: Schema.optionalKey(Schema.String),
    HttpVersion: Schema.optionalKey(HttpVersion),
    IsIPV6Enabled: Schema.optionalKey(Schema.Boolean),
    ContinuousDeploymentPolicyId: Schema.optionalKey(Schema.String),
    Staging: Schema.optionalKey(Schema.Boolean),
    AnycastIpListId: Schema.optionalKey(Schema.String),
    TenantConfig: Schema.optionalKey(TenantConfig),
    ConnectionMode: Schema.optionalKey(ConnectionMode),
    ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
    ConnectionFunctionAssociation: Schema.optionalKey(
      ConnectionFunctionAssociation,
    ),
    CacheTagConfig: Schema.optionalKey(CacheTagConfig),
  }).annotate({ identifier: "DistributionConfig" }),
);

export type DistributionConfig = {
  readonly CallerReference: typeof Schema.String.Type;
  readonly Aliases?: Aliases;
  readonly DefaultRootObject?: typeof Schema.String.Type;
  readonly Origins: Origins;
  readonly OriginGroups?: OriginGroups;
  readonly DefaultCacheBehavior: DefaultCacheBehavior;
  readonly CacheBehaviors?: CacheBehaviors;
  readonly CustomErrorResponses?: CustomErrorResponses;
  readonly Comment: typeof Schema.String.Type;
  readonly Logging?: LoggingConfig;
  readonly PriceClass?: PriceClass;
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly ViewerCertificate?: ViewerCertificate;
  readonly Restrictions?: Restrictions;
  readonly WebACLId?: typeof Schema.String.Type;
  readonly HttpVersion?: HttpVersion;
  readonly IsIPV6Enabled?: typeof Schema.Boolean.Type;
  readonly ContinuousDeploymentPolicyId?: typeof Schema.String.Type;
  readonly Staging?: typeof Schema.Boolean.Type;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly TenantConfig?: TenantConfig;
  readonly ConnectionMode?: ConnectionMode;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
  readonly CacheTagConfig?: CacheTagConfig;
};

export const DistributionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    ARN: Schema.String,
    ETag: Schema.optionalKey(Schema.String),
    Status: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    DomainName: Schema.String,
    Aliases: Aliases,
    Origins: Origins,
    OriginGroups: Schema.optionalKey(OriginGroups),
    DefaultCacheBehavior: DefaultCacheBehavior,
    CacheBehaviors: CacheBehaviors,
    CustomErrorResponses: CustomErrorResponses,
    Comment: Schema.String.annotate({ format: "password" }),
    PriceClass: PriceClass,
    Enabled: Schema.Boolean,
    ViewerCertificate: ViewerCertificate,
    Restrictions: Restrictions,
    WebACLId: Schema.String,
    HttpVersion: Schema.String,
    IsIPV6Enabled: Schema.Boolean,
    AliasICPRecordals: Schema.optionalKey(
      awsXmlList(Schema.Array(AliasICPRecordal), "AliasICPRecordal"),
    ),
    Staging: Schema.Boolean,
    ConnectionMode: Schema.optionalKey(ConnectionMode),
    AnycastIpListId: Schema.optionalKey(Schema.String),
    ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
    ConnectionFunctionAssociation: Schema.optionalKey(
      ConnectionFunctionAssociation,
    ),
  }).annotate({ identifier: "DistributionSummary" }),
);

export type DistributionSummary = {
  readonly Id: typeof Schema.String.Type;
  readonly ARN: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly DomainName: typeof Schema.String.Type;
  readonly Aliases: Aliases;
  readonly Origins: Origins;
  readonly OriginGroups?: OriginGroups;
  readonly DefaultCacheBehavior: DefaultCacheBehavior;
  readonly CacheBehaviors: CacheBehaviors;
  readonly CustomErrorResponses: CustomErrorResponses;
  readonly Comment: typeof Schema.String.Type;
  readonly PriceClass: PriceClass;
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly ViewerCertificate: ViewerCertificate;
  readonly Restrictions: Restrictions;
  readonly WebACLId: typeof Schema.String.Type;
  readonly HttpVersion: typeof Schema.String.Type;
  readonly IsIPV6Enabled: typeof Schema.Boolean.Type;
  readonly AliasICPRecordals?: ReadonlyArray<AliasICPRecordal>;
  readonly Staging: typeof Schema.Boolean.Type;
  readonly ConnectionMode?: ConnectionMode;
  readonly AnycastIpListId?: typeof Schema.String.Type;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
};

export const CreateFieldLevelEncryptionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
    }),
  );

export type CreateFieldLevelEncryptionConfigRequest = {
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
};

export const GetFieldLevelEncryptionConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionConfig: Schema.optionalKey(
          FieldLevelEncryptionConfig,
        ),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryptionConfig?: FieldLevelEncryptionConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateFieldLevelEncryptionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
      Id: Schema.String,
      IfMatch: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateFieldLevelEncryptionConfigRequest = {
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const FieldLevelEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
  }).annotate({ identifier: "FieldLevelEncryption" }),
);

export type FieldLevelEncryption = {
  readonly Id: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
};

export const FieldLevelEncryptionList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(FieldLevelEncryptionSummary),
        "FieldLevelEncryptionSummary",
      ),
    ),
  }).annotate({ identifier: "FieldLevelEncryptionList" }),
);

export type FieldLevelEncryptionList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<FieldLevelEncryptionSummary>;
};

export const ListOriginRequestPoliciesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OriginRequestPolicyList: Schema.optionalKey(OriginRequestPolicyList),
      }),
    ),
);

export type ListOriginRequestPoliciesResult = {
  readonly OriginRequestPolicyList?: OriginRequestPolicyList;
};

export const CachePolicyList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(CachePolicySummary), "CachePolicySummary"),
    ),
  }).annotate({ identifier: "CachePolicyList" }),
);

export type CachePolicyList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<CachePolicySummary>;
};

export const ContinuousDeploymentPolicyList = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(Schema.String),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Quantity: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Items: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ContinuousDeploymentPolicySummary),
          "ContinuousDeploymentPolicySummary",
        ),
      ),
    }).annotate({ identifier: "ContinuousDeploymentPolicyList" }),
);

export type ContinuousDeploymentPolicyList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ContinuousDeploymentPolicySummary>;
};

export const ResponseHeadersPolicyList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ResponseHeadersPolicySummary),
        "ResponseHeadersPolicySummary",
      ),
    ),
  }).annotate({ identifier: "ResponseHeadersPolicyList" }),
);

export type ResponseHeadersPolicyList = {
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<ResponseHeadersPolicySummary>;
};

export const CreateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionConfig: DistributionConfig,
  }),
);

export type CreateDistributionRequest = {
  readonly DistributionConfig: DistributionConfig;
};

export const GetDistributionConfigResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DistributionConfig: Schema.optionalKey(DistributionConfig),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetDistributionConfigResult = {
  readonly DistributionConfig?: DistributionConfig;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateDistributionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionConfig: DistributionConfig,
    Id: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDistributionRequest = {
  readonly DistributionConfig: DistributionConfig;
  readonly Id: typeof Schema.String.Type;
  readonly IfMatch?: typeof Schema.String.Type;
};

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    ARN: Schema.String,
    Status: Schema.String,
    LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
    InProgressInvalidationBatches: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    DomainName: Schema.String,
    ActiveTrustedSigners: Schema.optionalKey(ActiveTrustedSigners),
    ActiveTrustedKeyGroups: Schema.optionalKey(ActiveTrustedKeyGroups),
    DistributionConfig: DistributionConfig,
    AliasICPRecordals: Schema.optionalKey(
      awsXmlList(Schema.Array(AliasICPRecordal), "AliasICPRecordal"),
    ),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = {
  readonly Id: typeof Schema.String.Type;
  readonly ARN: typeof Schema.String.Type;
  readonly Status: typeof Schema.String.Type;
  readonly LastModifiedTime: typeof Schema.String.Type;
  readonly InProgressInvalidationBatches: typeof Schema.Number.Type;
  readonly DomainName: typeof Schema.String.Type;
  readonly ActiveTrustedSigners?: ActiveTrustedSigners;
  readonly ActiveTrustedKeyGroups?: ActiveTrustedKeyGroups;
  readonly DistributionConfig: DistributionConfig;
  readonly AliasICPRecordals?: ReadonlyArray<AliasICPRecordal>;
};

export const DistributionConfigWithTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DistributionConfig: DistributionConfig,
    Tags: Tags,
  }).annotate({ identifier: "DistributionConfigWithTags" }),
);

export type DistributionConfigWithTags = {
  readonly DistributionConfig: DistributionConfig;
  readonly Tags: Tags;
};

export const DistributionList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Marker: Schema.String,
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IsTruncated: Schema.Boolean,
    Quantity: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(DistributionSummary), "DistributionSummary"),
    ),
  }).annotate({ identifier: "DistributionList" }),
);

export type DistributionList = {
  readonly Marker: typeof Schema.String.Type;
  readonly NextMarker?: typeof Schema.String.Type;
  readonly MaxItems: typeof Schema.Number.Type;
  readonly IsTruncated: typeof Schema.Boolean.Type;
  readonly Quantity: typeof Schema.Number.Type;
  readonly Items?: ReadonlyArray<DistributionSummary>;
};

export const CreateFieldLevelEncryptionConfigResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryption: Schema.optionalKey(FieldLevelEncryption),
        Location: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreateFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetFieldLevelEncryptionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryption: Schema.optionalKey(FieldLevelEncryption),
        ETag: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetFieldLevelEncryptionResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateFieldLevelEncryptionConfigResult =
  GetFieldLevelEncryptionResult;

export type UpdateFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly ETag?: typeof Schema.String.Type;
};

export const ListFieldLevelEncryptionConfigsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        FieldLevelEncryptionList: Schema.optionalKey(FieldLevelEncryptionList),
      }),
    ),
  );

export type ListFieldLevelEncryptionConfigsResult = {
  readonly FieldLevelEncryptionList?: FieldLevelEncryptionList;
};

export const ListCachePoliciesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CachePolicyList: Schema.optionalKey(CachePolicyList),
    }),
  ),
);

export type ListCachePoliciesResult = {
  readonly CachePolicyList?: CachePolicyList;
};

export const ListContinuousDeploymentPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ContinuousDeploymentPolicyList: Schema.optionalKey(
          ContinuousDeploymentPolicyList,
        ),
      }),
    ),
  );

export type ListContinuousDeploymentPoliciesResult = {
  readonly ContinuousDeploymentPolicyList?: ContinuousDeploymentPolicyList;
};

export const ListResponseHeadersPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ResponseHeadersPolicyList: Schema.optionalKey(
          ResponseHeadersPolicyList,
        ),
      }),
    ),
  );

export type ListResponseHeadersPoliciesResult = {
  readonly ResponseHeadersPolicyList?: ResponseHeadersPolicyList;
};

export const CopyDistributionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Distribution: Schema.optionalKey(Distribution),
      Location: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CopyDistributionResult = {
  readonly Distribution?: Distribution;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateDistributionResult = CopyDistributionResult;

export type CreateDistributionResult = {
  readonly Distribution?: Distribution;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateDistributionWithTagsResult = CopyDistributionResult;

export type CreateDistributionWithTagsResult = {
  readonly Distribution?: Distribution;
  readonly Location?: typeof Schema.String.Type;
  readonly ETag?: typeof Schema.String.Type;
};

export const GetDistributionResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Distribution: Schema.optionalKey(Distribution),
      ETag: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetDistributionResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateDistributionResult = GetDistributionResult;

export type UpdateDistributionResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: typeof Schema.String.Type;
};

export const UpdateDistributionWithStagingConfigResult = GetDistributionResult;

export type UpdateDistributionWithStagingConfigResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: typeof Schema.String.Type;
};

export const CreateDistributionWithTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DistributionConfigWithTags: DistributionConfigWithTags,
    }),
  );

export type CreateDistributionWithTagsRequest = {
  readonly DistributionConfigWithTags: DistributionConfigWithTags;
};

export const ListDistributionsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DistributionList: Schema.optionalKey(DistributionList),
    }),
  ),
);

export type ListDistributionsResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByAnycastIpListIdResult = ListDistributionsResult;

export type ListDistributionsByAnycastIpListIdResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByConnectionFunctionResult =
  ListDistributionsResult;

export type ListDistributionsByConnectionFunctionResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByConnectionModeResult = ListDistributionsResult;

export type ListDistributionsByConnectionModeResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByRealtimeLogConfigResult =
  ListDistributionsResult;

export type ListDistributionsByRealtimeLogConfigResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByTrustStoreResult = ListDistributionsResult;

export type ListDistributionsByTrustStoreResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByWebACLIdResult = ListDistributionsResult;

export type ListDistributionsByWebACLIdResult = {
  readonly DistributionList?: DistributionList;
};
