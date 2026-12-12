import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import * as AwsXml from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxSchemaGetter from "effect/SchemaGetter";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";
import { cloudFrontService } from "./service.js";

const cloudFrontErrorAccessDenied = {
  name: "AccessDenied",
  retryable: null,
  schema: Schemas.AccessDenied,
};

const cloudFrontErrorIllegalUpdate = {
  name: "IllegalUpdate",
  retryable: null,
  schema: Schemas.IllegalUpdate,
};

const cloudFrontErrorInvalidArgument = {
  name: "InvalidArgument",
  retryable: null,
  schema: Schemas.InvalidArgument,
};

const cloudFrontErrorNoSuchDistribution = {
  name: "NoSuchDistribution",
  retryable: null,
  schema: Schemas.NoSuchDistribution,
};

const cloudFrontErrorTooManyDistributionCNAMEs = {
  name: "TooManyDistributionCNAMEs",
  retryable: null,
  schema: Schemas.TooManyDistributionCNAMEs,
};

const cloudFrontErrorEntityLimitExceeded = {
  name: "EntityLimitExceeded",
  retryable: null,
  schema: Schemas.EntityLimitExceeded,
};

const cloudFrontErrorEntityNotFound = {
  name: "EntityNotFound",
  retryable: null,
  schema: Schemas.EntityNotFound,
};

const cloudFrontErrorInvalidIfMatchVersion = {
  name: "InvalidIfMatchVersion",
  retryable: null,
  schema: Schemas.InvalidIfMatchVersion,
};

const cloudFrontErrorPreconditionFailed = {
  name: "PreconditionFailed",
  retryable: null,
  schema: Schemas.PreconditionFailed,
};

const cloudFrontErrorCNAMEAlreadyExists = {
  name: "CNAMEAlreadyExists",
  retryable: null,
  schema: Schemas.CNAMEAlreadyExists,
};

const cloudFrontErrorDistributionAlreadyExists = {
  name: "DistributionAlreadyExists",
  retryable: null,
  schema: Schemas.DistributionAlreadyExists,
};

const cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior =
  {
    name: "IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior",
    retryable: null,
    schema:
      Schemas.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
  };

const cloudFrontErrorInconsistentQuantities = {
  name: "InconsistentQuantities",
  retryable: null,
  schema: Schemas.InconsistentQuantities,
};

const cloudFrontErrorInvalidDefaultRootObject = {
  name: "InvalidDefaultRootObject",
  retryable: null,
  schema: Schemas.InvalidDefaultRootObject,
};

const cloudFrontErrorInvalidErrorCode = {
  name: "InvalidErrorCode",
  retryable: null,
  schema: Schemas.InvalidErrorCode,
};

const cloudFrontErrorInvalidForwardCookies = {
  name: "InvalidForwardCookies",
  retryable: null,
  schema: Schemas.InvalidForwardCookies,
};

const cloudFrontErrorInvalidFunctionAssociation = {
  name: "InvalidFunctionAssociation",
  retryable: null,
  schema: Schemas.InvalidFunctionAssociation,
};

const cloudFrontErrorInvalidGeoRestrictionParameter = {
  name: "InvalidGeoRestrictionParameter",
  retryable: null,
  schema: Schemas.InvalidGeoRestrictionParameter,
};

const cloudFrontErrorInvalidHeadersForS3Origin = {
  name: "InvalidHeadersForS3Origin",
  retryable: null,
  schema: Schemas.InvalidHeadersForS3Origin,
};

const cloudFrontErrorInvalidLambdaFunctionAssociation = {
  name: "InvalidLambdaFunctionAssociation",
  retryable: null,
  schema: Schemas.InvalidLambdaFunctionAssociation,
};

const cloudFrontErrorInvalidLocationCode = {
  name: "InvalidLocationCode",
  retryable: null,
  schema: Schemas.InvalidLocationCode,
};

const cloudFrontErrorInvalidMinimumProtocolVersion = {
  name: "InvalidMinimumProtocolVersion",
  retryable: null,
  schema: Schemas.InvalidMinimumProtocolVersion,
};

const cloudFrontErrorInvalidOrigin = {
  name: "InvalidOrigin",
  retryable: null,
  schema: Schemas.InvalidOrigin,
};

const cloudFrontErrorInvalidOriginAccessControl = {
  name: "InvalidOriginAccessControl",
  retryable: null,
  schema: Schemas.InvalidOriginAccessControl,
};

const cloudFrontErrorInvalidOriginAccessIdentity = {
  name: "InvalidOriginAccessIdentity",
  retryable: null,
  schema: Schemas.InvalidOriginAccessIdentity,
};

const cloudFrontErrorInvalidOriginKeepaliveTimeout = {
  name: "InvalidOriginKeepaliveTimeout",
  retryable: null,
  schema: Schemas.InvalidOriginKeepaliveTimeout,
};

const cloudFrontErrorInvalidOriginReadTimeout = {
  name: "InvalidOriginReadTimeout",
  retryable: null,
  schema: Schemas.InvalidOriginReadTimeout,
};

const cloudFrontErrorInvalidProtocolSettings = {
  name: "InvalidProtocolSettings",
  retryable: null,
  schema: Schemas.InvalidProtocolSettings,
};

const cloudFrontErrorInvalidQueryStringParameters = {
  name: "InvalidQueryStringParameters",
  retryable: null,
  schema: Schemas.InvalidQueryStringParameters,
};

const cloudFrontErrorInvalidRelativePath = {
  name: "InvalidRelativePath",
  retryable: null,
  schema: Schemas.InvalidRelativePath,
};

const cloudFrontErrorInvalidRequiredProtocol = {
  name: "InvalidRequiredProtocol",
  retryable: null,
  schema: Schemas.InvalidRequiredProtocol,
};

const cloudFrontErrorInvalidResponseCode = {
  name: "InvalidResponseCode",
  retryable: null,
  schema: Schemas.InvalidResponseCode,
};

const cloudFrontErrorInvalidTTLOrder = {
  name: "InvalidTTLOrder",
  retryable: null,
  schema: Schemas.InvalidTTLOrder,
};

const cloudFrontErrorInvalidViewerCertificate = {
  name: "InvalidViewerCertificate",
  retryable: null,
  schema: Schemas.InvalidViewerCertificate,
};

const cloudFrontErrorInvalidWebACLId = {
  name: "InvalidWebACLId",
  retryable: null,
  schema: Schemas.InvalidWebACLId,
};

const cloudFrontErrorMissingBody = {
  name: "MissingBody",
  retryable: null,
  schema: Schemas.MissingBody,
};

const cloudFrontErrorNoSuchCachePolicy = {
  name: "NoSuchCachePolicy",
  retryable: null,
  schema: Schemas.NoSuchCachePolicy,
};

const cloudFrontErrorNoSuchFieldLevelEncryptionConfig = {
  name: "NoSuchFieldLevelEncryptionConfig",
  retryable: null,
  schema: Schemas.NoSuchFieldLevelEncryptionConfig,
};

const cloudFrontErrorNoSuchOrigin = {
  name: "NoSuchOrigin",
  retryable: null,
  schema: Schemas.NoSuchOrigin,
};

const cloudFrontErrorNoSuchOriginRequestPolicy = {
  name: "NoSuchOriginRequestPolicy",
  retryable: null,
  schema: Schemas.NoSuchOriginRequestPolicy,
};

const cloudFrontErrorNoSuchRealtimeLogConfig = {
  name: "NoSuchRealtimeLogConfig",
  retryable: null,
  schema: Schemas.NoSuchRealtimeLogConfig,
};

const cloudFrontErrorNoSuchResponseHeadersPolicy = {
  name: "NoSuchResponseHeadersPolicy",
  retryable: null,
  schema: Schemas.NoSuchResponseHeadersPolicy,
};

const cloudFrontErrorRealtimeLogConfigOwnerMismatch = {
  name: "RealtimeLogConfigOwnerMismatch",
  retryable: null,
  schema: Schemas.RealtimeLogConfigOwnerMismatch,
};

const cloudFrontErrorTooManyCacheBehaviors = {
  name: "TooManyCacheBehaviors",
  retryable: null,
  schema: Schemas.TooManyCacheBehaviors,
};

const cloudFrontErrorTooManyCertificates = {
  name: "TooManyCertificates",
  retryable: null,
  schema: Schemas.TooManyCertificates,
};

const cloudFrontErrorTooManyCookieNamesInWhiteList = {
  name: "TooManyCookieNamesInWhiteList",
  retryable: null,
  schema: Schemas.TooManyCookieNamesInWhiteList,
};

const cloudFrontErrorTooManyDistributions = {
  name: "TooManyDistributions",
  retryable: null,
  schema: Schemas.TooManyDistributions,
};

const cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy = {
  name: "TooManyDistributionsAssociatedToCachePolicy",
  retryable: null,
  schema: Schemas.TooManyDistributionsAssociatedToCachePolicy,
};

const cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig =
  {
    name: "TooManyDistributionsAssociatedToFieldLevelEncryptionConfig",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
  };

const cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup = {
  name: "TooManyDistributionsAssociatedToKeyGroup",
  retryable: null,
  schema: Schemas.TooManyDistributionsAssociatedToKeyGroup,
};

const cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl = {
  name: "TooManyDistributionsAssociatedToOriginAccessControl",
  retryable: null,
  schema: Schemas.TooManyDistributionsAssociatedToOriginAccessControl,
};

const cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy = {
  name: "TooManyDistributionsAssociatedToOriginRequestPolicy",
  retryable: null,
  schema: Schemas.TooManyDistributionsAssociatedToOriginRequestPolicy,
};

const cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy = {
  name: "TooManyDistributionsAssociatedToResponseHeadersPolicy",
  retryable: null,
  schema: Schemas.TooManyDistributionsAssociatedToResponseHeadersPolicy,
};

const cloudFrontErrorTooManyDistributionsWithFunctionAssociations = {
  name: "TooManyDistributionsWithFunctionAssociations",
  retryable: null,
  schema: Schemas.TooManyDistributionsWithFunctionAssociations,
};

const cloudFrontErrorTooManyDistributionsWithLambdaAssociations = {
  name: "TooManyDistributionsWithLambdaAssociations",
  retryable: null,
  schema: Schemas.TooManyDistributionsWithLambdaAssociations,
};

const cloudFrontErrorTooManyDistributionsWithSingleFunctionARN = {
  name: "TooManyDistributionsWithSingleFunctionARN",
  retryable: null,
  schema: Schemas.TooManyDistributionsWithSingleFunctionARN,
};

const cloudFrontErrorTooManyFunctionAssociations = {
  name: "TooManyFunctionAssociations",
  retryable: null,
  schema: Schemas.TooManyFunctionAssociations,
};

const cloudFrontErrorTooManyHeadersInForwardedValues = {
  name: "TooManyHeadersInForwardedValues",
  retryable: null,
  schema: Schemas.TooManyHeadersInForwardedValues,
};

const cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution = {
  name: "TooManyKeyGroupsAssociatedToDistribution",
  retryable: null,
  schema: Schemas.TooManyKeyGroupsAssociatedToDistribution,
};

const cloudFrontErrorTooManyLambdaFunctionAssociations = {
  name: "TooManyLambdaFunctionAssociations",
  retryable: null,
  schema: Schemas.TooManyLambdaFunctionAssociations,
};

const cloudFrontErrorTooManyOriginCustomHeaders = {
  name: "TooManyOriginCustomHeaders",
  retryable: null,
  schema: Schemas.TooManyOriginCustomHeaders,
};

const cloudFrontErrorTooManyOriginGroupsPerDistribution = {
  name: "TooManyOriginGroupsPerDistribution",
  retryable: null,
  schema: Schemas.TooManyOriginGroupsPerDistribution,
};

const cloudFrontErrorTooManyOrigins = {
  name: "TooManyOrigins",
  retryable: null,
  schema: Schemas.TooManyOrigins,
};

const cloudFrontErrorTooManyQueryStringParameters = {
  name: "TooManyQueryStringParameters",
  retryable: null,
  schema: Schemas.TooManyQueryStringParameters,
};

const cloudFrontErrorTooManyTrustedSigners = {
  name: "TooManyTrustedSigners",
  retryable: null,
  schema: Schemas.TooManyTrustedSigners,
};

const cloudFrontErrorTrustedKeyGroupDoesNotExist = {
  name: "TrustedKeyGroupDoesNotExist",
  retryable: null,
  schema: Schemas.TrustedKeyGroupDoesNotExist,
};

const cloudFrontErrorTrustedSignerDoesNotExist = {
  name: "TrustedSignerDoesNotExist",
  retryable: null,
  schema: Schemas.TrustedSignerDoesNotExist,
};

const cloudFrontErrorEntityAlreadyExists = {
  name: "EntityAlreadyExists",
  retryable: null,
  schema: Schemas.EntityAlreadyExists,
};

const cloudFrontErrorInvalidTagging = {
  name: "InvalidTagging",
  retryable: null,
  schema: Schemas.InvalidTagging,
};

const cloudFrontErrorUnsupportedOperation = {
  name: "UnsupportedOperation",
  retryable: null,
  schema: Schemas.UnsupportedOperation,
};

const cloudFrontErrorCachePolicyAlreadyExists = {
  name: "CachePolicyAlreadyExists",
  retryable: null,
  schema: Schemas.CachePolicyAlreadyExists,
};

const cloudFrontErrorTooManyCachePolicies = {
  name: "TooManyCachePolicies",
  retryable: null,
  schema: Schemas.TooManyCachePolicies,
};

const cloudFrontErrorTooManyCookiesInCachePolicy = {
  name: "TooManyCookiesInCachePolicy",
  retryable: null,
  schema: Schemas.TooManyCookiesInCachePolicy,
};

const cloudFrontErrorTooManyHeadersInCachePolicy = {
  name: "TooManyHeadersInCachePolicy",
  retryable: null,
  schema: Schemas.TooManyHeadersInCachePolicy,
};

const cloudFrontErrorTooManyQueryStringsInCachePolicy = {
  name: "TooManyQueryStringsInCachePolicy",
  retryable: null,
  schema: Schemas.TooManyQueryStringsInCachePolicy,
};

const cloudFrontErrorCloudFrontOriginAccessIdentityAlreadyExists = {
  name: "CloudFrontOriginAccessIdentityAlreadyExists",
  retryable: null,
  schema: Schemas.CloudFrontOriginAccessIdentityAlreadyExists,
};

const cloudFrontErrorTooManyCloudFrontOriginAccessIdentities = {
  name: "TooManyCloudFrontOriginAccessIdentities",
  retryable: null,
  schema: Schemas.TooManyCloudFrontOriginAccessIdentities,
};

const cloudFrontErrorEntitySizeLimitExceeded = {
  name: "EntitySizeLimitExceeded",
  retryable: null,
  schema: Schemas.EntitySizeLimitExceeded,
};

const cloudFrontErrorContinuousDeploymentPolicyAlreadyExists = {
  name: "ContinuousDeploymentPolicyAlreadyExists",
  retryable: null,
  schema: Schemas.ContinuousDeploymentPolicyAlreadyExists,
};

const cloudFrontErrorStagingDistributionInUse = {
  name: "StagingDistributionInUse",
  retryable: null,
  schema: Schemas.StagingDistributionInUse,
};

const cloudFrontErrorTooManyContinuousDeploymentPolicies = {
  name: "TooManyContinuousDeploymentPolicies",
  retryable: null,
  schema: Schemas.TooManyContinuousDeploymentPolicies,
};

const cloudFrontErrorContinuousDeploymentPolicyInUse = {
  name: "ContinuousDeploymentPolicyInUse",
  retryable: null,
  schema: Schemas.ContinuousDeploymentPolicyInUse,
};

const cloudFrontErrorIllegalOriginAccessConfiguration = {
  name: "IllegalOriginAccessConfiguration",
  retryable: null,
  schema: Schemas.IllegalOriginAccessConfiguration,
};

const cloudFrontErrorInvalidDomainNameForOriginAccessControl = {
  name: "InvalidDomainNameForOriginAccessControl",
  retryable: null,
  schema: Schemas.InvalidDomainNameForOriginAccessControl,
};

const cloudFrontErrorNoSuchContinuousDeploymentPolicy = {
  name: "NoSuchContinuousDeploymentPolicy",
  retryable: null,
  schema: Schemas.NoSuchContinuousDeploymentPolicy,
};

const cloudFrontErrorInvalidAssociation = {
  name: "InvalidAssociation",
  retryable: null,
  schema: Schemas.InvalidAssociation,
};

const cloudFrontErrorFieldLevelEncryptionConfigAlreadyExists = {
  name: "FieldLevelEncryptionConfigAlreadyExists",
  retryable: null,
  schema: Schemas.FieldLevelEncryptionConfigAlreadyExists,
};

const cloudFrontErrorNoSuchFieldLevelEncryptionProfile = {
  name: "NoSuchFieldLevelEncryptionProfile",
  retryable: null,
  schema: Schemas.NoSuchFieldLevelEncryptionProfile,
};

const cloudFrontErrorQueryArgProfileEmpty = {
  name: "QueryArgProfileEmpty",
  retryable: null,
  schema: Schemas.QueryArgProfileEmpty,
};

const cloudFrontErrorTooManyFieldLevelEncryptionConfigs = {
  name: "TooManyFieldLevelEncryptionConfigs",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionConfigs,
};

const cloudFrontErrorTooManyFieldLevelEncryptionContentTypeProfiles = {
  name: "TooManyFieldLevelEncryptionContentTypeProfiles",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionContentTypeProfiles,
};

const cloudFrontErrorTooManyFieldLevelEncryptionQueryArgProfiles = {
  name: "TooManyFieldLevelEncryptionQueryArgProfiles",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionQueryArgProfiles,
};

const cloudFrontErrorFieldLevelEncryptionProfileAlreadyExists = {
  name: "FieldLevelEncryptionProfileAlreadyExists",
  retryable: null,
  schema: Schemas.FieldLevelEncryptionProfileAlreadyExists,
};

const cloudFrontErrorFieldLevelEncryptionProfileSizeExceeded = {
  name: "FieldLevelEncryptionProfileSizeExceeded",
  retryable: null,
  schema: Schemas.FieldLevelEncryptionProfileSizeExceeded,
};

const cloudFrontErrorNoSuchPublicKey = {
  name: "NoSuchPublicKey",
  retryable: null,
  schema: Schemas.NoSuchPublicKey,
};

const cloudFrontErrorTooManyFieldLevelEncryptionEncryptionEntities = {
  name: "TooManyFieldLevelEncryptionEncryptionEntities",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionEncryptionEntities,
};

const cloudFrontErrorTooManyFieldLevelEncryptionFieldPatterns = {
  name: "TooManyFieldLevelEncryptionFieldPatterns",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionFieldPatterns,
};

const cloudFrontErrorTooManyFieldLevelEncryptionProfiles = {
  name: "TooManyFieldLevelEncryptionProfiles",
  retryable: null,
  schema: Schemas.TooManyFieldLevelEncryptionProfiles,
};

const cloudFrontErrorFunctionAlreadyExists = {
  name: "FunctionAlreadyExists",
  retryable: null,
  schema: Schemas.FunctionAlreadyExists,
};

const cloudFrontErrorFunctionSizeLimitExceeded = {
  name: "FunctionSizeLimitExceeded",
  retryable: null,
  schema: Schemas.FunctionSizeLimitExceeded,
};

const cloudFrontErrorTooManyFunctions = {
  name: "TooManyFunctions",
  retryable: null,
  schema: Schemas.TooManyFunctions,
};

const cloudFrontErrorBatchTooLarge = {
  name: "BatchTooLarge",
  retryable: null,
  schema: Schemas.BatchTooLarge,
};

const cloudFrontErrorTooManyInvalidationsInProgress = {
  name: "TooManyInvalidationsInProgress",
  retryable: null,
  schema: Schemas.TooManyInvalidationsInProgress,
};

const cloudFrontErrorKeyGroupAlreadyExists = {
  name: "KeyGroupAlreadyExists",
  retryable: null,
  schema: Schemas.KeyGroupAlreadyExists,
};

const cloudFrontErrorTooManyKeyGroups = {
  name: "TooManyKeyGroups",
  retryable: null,
  schema: Schemas.TooManyKeyGroups,
};

const cloudFrontErrorTooManyPublicKeysInKeyGroup = {
  name: "TooManyPublicKeysInKeyGroup",
  retryable: null,
  schema: Schemas.TooManyPublicKeysInKeyGroup,
};

const cloudFrontErrorMonitoringSubscriptionAlreadyExists = {
  name: "MonitoringSubscriptionAlreadyExists",
  retryable: null,
  schema: Schemas.MonitoringSubscriptionAlreadyExists,
};

const cloudFrontErrorOriginAccessControlAlreadyExists = {
  name: "OriginAccessControlAlreadyExists",
  retryable: null,
  schema: Schemas.OriginAccessControlAlreadyExists,
};

const cloudFrontErrorTooManyOriginAccessControls = {
  name: "TooManyOriginAccessControls",
  retryable: null,
  schema: Schemas.TooManyOriginAccessControls,
};

const cloudFrontErrorOriginRequestPolicyAlreadyExists = {
  name: "OriginRequestPolicyAlreadyExists",
  retryable: null,
  schema: Schemas.OriginRequestPolicyAlreadyExists,
};

const cloudFrontErrorTooManyCookiesInOriginRequestPolicy = {
  name: "TooManyCookiesInOriginRequestPolicy",
  retryable: null,
  schema: Schemas.TooManyCookiesInOriginRequestPolicy,
};

const cloudFrontErrorTooManyHeadersInOriginRequestPolicy = {
  name: "TooManyHeadersInOriginRequestPolicy",
  retryable: null,
  schema: Schemas.TooManyHeadersInOriginRequestPolicy,
};

const cloudFrontErrorTooManyOriginRequestPolicies = {
  name: "TooManyOriginRequestPolicies",
  retryable: null,
  schema: Schemas.TooManyOriginRequestPolicies,
};

const cloudFrontErrorTooManyQueryStringsInOriginRequestPolicy = {
  name: "TooManyQueryStringsInOriginRequestPolicy",
  retryable: null,
  schema: Schemas.TooManyQueryStringsInOriginRequestPolicy,
};

const cloudFrontErrorPublicKeyAlreadyExists = {
  name: "PublicKeyAlreadyExists",
  retryable: null,
  schema: Schemas.PublicKeyAlreadyExists,
};

const cloudFrontErrorTooManyPublicKeys = {
  name: "TooManyPublicKeys",
  retryable: null,
  schema: Schemas.TooManyPublicKeys,
};

const cloudFrontErrorRealtimeLogConfigAlreadyExists = {
  name: "RealtimeLogConfigAlreadyExists",
  retryable: null,
  schema: Schemas.RealtimeLogConfigAlreadyExists,
};

const cloudFrontErrorTooManyRealtimeLogConfigs = {
  name: "TooManyRealtimeLogConfigs",
  retryable: null,
  schema: Schemas.TooManyRealtimeLogConfigs,
};

const cloudFrontErrorResponseHeadersPolicyAlreadyExists = {
  name: "ResponseHeadersPolicyAlreadyExists",
  retryable: null,
  schema: Schemas.ResponseHeadersPolicyAlreadyExists,
};

const cloudFrontErrorTooLongCSPInResponseHeadersPolicy = {
  name: "TooLongCSPInResponseHeadersPolicy",
  retryable: null,
  schema: Schemas.TooLongCSPInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyCustomHeadersInResponseHeadersPolicy = {
  name: "TooManyCustomHeadersInResponseHeadersPolicy",
  retryable: null,
  schema: Schemas.TooManyCustomHeadersInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyRemoveHeadersInResponseHeadersPolicy = {
  name: "TooManyRemoveHeadersInResponseHeadersPolicy",
  retryable: null,
  schema: Schemas.TooManyRemoveHeadersInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyResponseHeadersPolicies = {
  name: "TooManyResponseHeadersPolicies",
  retryable: null,
  schema: Schemas.TooManyResponseHeadersPolicies,
};

const cloudFrontErrorStreamingDistributionAlreadyExists = {
  name: "StreamingDistributionAlreadyExists",
  retryable: null,
  schema: Schemas.StreamingDistributionAlreadyExists,
};

const cloudFrontErrorTooManyStreamingDistributionCNAMEs = {
  name: "TooManyStreamingDistributionCNAMEs",
  retryable: null,
  schema: Schemas.TooManyStreamingDistributionCNAMEs,
};

const cloudFrontErrorTooManyStreamingDistributions = {
  name: "TooManyStreamingDistributions",
  retryable: null,
  schema: Schemas.TooManyStreamingDistributions,
};

const cloudFrontErrorCannotDeleteEntityWhileInUse = {
  name: "CannotDeleteEntityWhileInUse",
  retryable: null,
  schema: Schemas.CannotDeleteEntityWhileInUse,
};

const cloudFrontErrorIllegalDelete = {
  name: "IllegalDelete",
  retryable: null,
  schema: Schemas.IllegalDelete,
};

const cloudFrontErrorCachePolicyInUse = {
  name: "CachePolicyInUse",
  retryable: null,
  schema: Schemas.CachePolicyInUse,
};

const cloudFrontErrorCloudFrontOriginAccessIdentityInUse = {
  name: "CloudFrontOriginAccessIdentityInUse",
  retryable: null,
  schema: Schemas.CloudFrontOriginAccessIdentityInUse,
};

const cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity = {
  name: "NoSuchCloudFrontOriginAccessIdentity",
  retryable: null,
  schema: Schemas.NoSuchCloudFrontOriginAccessIdentity,
};

const cloudFrontErrorResourceNotDisabled = {
  name: "ResourceNotDisabled",
  retryable: null,
  schema: Schemas.ResourceNotDisabled,
};

const cloudFrontErrorDistributionNotDisabled = {
  name: "DistributionNotDisabled",
  retryable: null,
  schema: Schemas.DistributionNotDisabled,
};

const cloudFrontErrorResourceInUse = {
  name: "ResourceInUse",
  retryable: null,
  schema: Schemas.ResourceInUse,
};

const cloudFrontErrorFieldLevelEncryptionConfigInUse = {
  name: "FieldLevelEncryptionConfigInUse",
  retryable: null,
  schema: Schemas.FieldLevelEncryptionConfigInUse,
};

const cloudFrontErrorFieldLevelEncryptionProfileInUse = {
  name: "FieldLevelEncryptionProfileInUse",
  retryable: null,
  schema: Schemas.FieldLevelEncryptionProfileInUse,
};

const cloudFrontErrorFunctionInUse = {
  name: "FunctionInUse",
  retryable: null,
  schema: Schemas.FunctionInUse,
};

const cloudFrontErrorNoSuchFunctionExists = {
  name: "NoSuchFunctionExists",
  retryable: null,
  schema: Schemas.NoSuchFunctionExists,
};

const cloudFrontErrorNoSuchResource = {
  name: "NoSuchResource",
  retryable: null,
  schema: Schemas.NoSuchResource,
};

const cloudFrontErrorNoSuchMonitoringSubscription = {
  name: "NoSuchMonitoringSubscription",
  retryable: null,
  schema: Schemas.NoSuchMonitoringSubscription,
};

const cloudFrontErrorNoSuchOriginAccessControl = {
  name: "NoSuchOriginAccessControl",
  retryable: null,
  schema: Schemas.NoSuchOriginAccessControl,
};

const cloudFrontErrorOriginAccessControlInUse = {
  name: "OriginAccessControlInUse",
  retryable: null,
  schema: Schemas.OriginAccessControlInUse,
};

const cloudFrontErrorOriginRequestPolicyInUse = {
  name: "OriginRequestPolicyInUse",
  retryable: null,
  schema: Schemas.OriginRequestPolicyInUse,
};

const cloudFrontErrorPublicKeyInUse = {
  name: "PublicKeyInUse",
  retryable: null,
  schema: Schemas.PublicKeyInUse,
};

const cloudFrontErrorRealtimeLogConfigInUse = {
  name: "RealtimeLogConfigInUse",
  retryable: null,
  schema: Schemas.RealtimeLogConfigInUse,
};

const cloudFrontErrorResponseHeadersPolicyInUse = {
  name: "ResponseHeadersPolicyInUse",
  retryable: null,
  schema: Schemas.ResponseHeadersPolicyInUse,
};

const cloudFrontErrorNoSuchStreamingDistribution = {
  name: "NoSuchStreamingDistribution",
  retryable: null,
  schema: Schemas.NoSuchStreamingDistribution,
};

const cloudFrontErrorStreamingDistributionNotDisabled = {
  name: "StreamingDistributionNotDisabled",
  retryable: null,
  schema: Schemas.StreamingDistributionNotDisabled,
};

const cloudFrontErrorNoSuchInvalidation = {
  name: "NoSuchInvalidation",
  retryable: null,
  schema: Schemas.NoSuchInvalidation,
};

const cloudFrontErrorTestFunctionFailed = {
  name: "TestFunctionFailed",
  retryable: null,
  schema: Schemas.TestFunctionFailed,
};

const cloudFrontErrorCannotChangeImmutablePublicKeyFields = {
  name: "CannotChangeImmutablePublicKeyFields",
  retryable: null,
  schema: Schemas.CannotChangeImmutablePublicKeyFields,
};

const cloudFrontErrorCannotUpdateEntityWhileInUse = {
  name: "CannotUpdateEntityWhileInUse",
  retryable: null,
  schema: Schemas.CannotUpdateEntityWhileInUse,
};

const associateAliasOperation = () =>
  ({
    name: "AssociateAlias",
    method: "PUT",
    path: "/2020-05-31/distribution/:TargetDistributionId/associate-alias",
    requestFields: {
      params: Schemas.AssociateAliasRequest.mapFields(
        FxStruct.pick(["TargetDistributionId"]),
      ),
      query: Schemas.AssociateAliasRequest.mapFields(FxStruct.pick(["Alias"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.AssociateAliasRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorTooManyDistributionCNAMEs,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const associateDistributionTenantWebACLOperation = () =>
  ({
    name: "AssociateDistributionTenantWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id/associate-web-acl",
    requestFields: {
      params: Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
          FxStruct.pick(["WebACLArn"]),
        ),
        Schemas.AssociateDistributionTenantWebACLRequest.xmlFields([
          "WebACLArn",
        ]),
        {
          name: "AssociateDistributionTenantWebACLRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.AssociateDistributionTenantWebACLRequest,
    output: Schemas.AssociateDistributionTenantWebACLResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "AssociateDistributionTenantWebACLResult",
            Schemas.AssociateDistributionTenantWebACLResult.xmlFields([
              "Id",
              "WebACLArn",
            ]),
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.AssociateDistributionTenantWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Id", "WebACLArn"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const associateDistributionWebACLOperation = () =>
  ({
    name: "AssociateDistributionWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/associate-web-acl",
    requestFields: {
      params: Schemas.AssociateDistributionWebACLRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.AssociateDistributionWebACLRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.AssociateDistributionWebACLRequest.mapFields(
          FxStruct.pick(["WebACLArn"]),
        ),
        Schemas.AssociateDistributionWebACLRequest.xmlFields(["WebACLArn"]),
        {
          name: "AssociateDistributionWebACLRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.AssociateDistributionWebACLRequest,
    output: Schemas.AssociateDistributionWebACLResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "AssociateDistributionWebACLResult",
            Schemas.AssociateDistributionWebACLResult.xmlFields([
              "Id",
              "WebACLArn",
            ]),
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.AssociateDistributionWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Id", "WebACLArn"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const copyDistributionOperation = () =>
  ({
    name: "CopyDistribution",
    method: "POST",
    path: "/2020-05-31/distribution/:PrimaryDistributionId/copy",
    requestFields: {
      params: Schemas.CopyDistributionRequest.mapFields(
        FxStruct.pick(["PrimaryDistributionId"]),
      ),
      headers: Schemas.CopyDistributionRequest.mapFields(
        FxStruct.pick(["Staging", "IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CopyDistributionRequest.mapFields(
          FxStruct.pick(["Enabled", "CallerReference"]),
        ),
        Schemas.CopyDistributionRequest.xmlFields([
          "Enabled",
          "CallerReference",
        ]),
        {
          name: "CopyDistributionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CopyDistributionRequest,
    output: Schemas.CopyDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.CopyDistributionResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CopyDistributionResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CopyDistributionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorDistributionAlreadyExists,
      cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidDefaultRootObject,
      cloudFrontErrorInvalidErrorCode,
      cloudFrontErrorInvalidForwardCookies,
      cloudFrontErrorInvalidFunctionAssociation,
      cloudFrontErrorInvalidGeoRestrictionParameter,
      cloudFrontErrorInvalidHeadersForS3Origin,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorInvalidLambdaFunctionAssociation,
      cloudFrontErrorInvalidLocationCode,
      cloudFrontErrorInvalidMinimumProtocolVersion,
      cloudFrontErrorInvalidOrigin,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidOriginKeepaliveTimeout,
      cloudFrontErrorInvalidOriginReadTimeout,
      cloudFrontErrorInvalidProtocolSettings,
      cloudFrontErrorInvalidQueryStringParameters,
      cloudFrontErrorInvalidRelativePath,
      cloudFrontErrorInvalidRequiredProtocol,
      cloudFrontErrorInvalidResponseCode,
      cloudFrontErrorInvalidTTLOrder,
      cloudFrontErrorInvalidViewerCertificate,
      cloudFrontErrorInvalidWebACLId,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchOrigin,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorRealtimeLogConfigOwnerMismatch,
      cloudFrontErrorTooManyCacheBehaviors,
      cloudFrontErrorTooManyCertificates,
      cloudFrontErrorTooManyCookieNamesInWhiteList,
      cloudFrontErrorTooManyDistributionCNAMEs,
      cloudFrontErrorTooManyDistributions,
      cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
      cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy,
      cloudFrontErrorTooManyDistributionsWithFunctionAssociations,
      cloudFrontErrorTooManyDistributionsWithLambdaAssociations,
      cloudFrontErrorTooManyDistributionsWithSingleFunctionARN,
      cloudFrontErrorTooManyFunctionAssociations,
      cloudFrontErrorTooManyHeadersInForwardedValues,
      cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution,
      cloudFrontErrorTooManyLambdaFunctionAssociations,
      cloudFrontErrorTooManyOriginCustomHeaders,
      cloudFrontErrorTooManyOriginGroupsPerDistribution,
      cloudFrontErrorTooManyOrigins,
      cloudFrontErrorTooManyQueryStringParameters,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedKeyGroupDoesNotExist,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAnycastIpListOperation = () =>
  ({
    name: "CreateAnycastIpList",
    method: "POST",
    path: "/2020-05-31/anycast-ip-list",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAnycastIpListRequest.mapFields(
          FxStruct.pick([
            "IpAddressType",
            "IpCount",
            "IpamCidrConfigs",
            "Tags",
            "Name",
          ]),
        ),
        Schemas.CreateAnycastIpListRequest.xmlFields([
          "IpAddressType",
          "IpCount",
          "IpamCidrConfigs",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateAnycastIpListRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 202,
    },
    input: Schemas.CreateAnycastIpListRequest,
    output: Schemas.CreateAnycastIpListResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            Schemas.CreateAnycastIpListResult.mapFields(
              FxStruct.pick(["AnycastIpList"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateAnycastIpListResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["AnycastIpList"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createCachePolicyOperation = () =>
  ({
    name: "CreateCachePolicy",
    method: "POST",
    path: "/2020-05-31/cache-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateCachePolicyRequest.mapFields(
          FxStruct.pick(["CachePolicyConfig"]),
        ),
        Schemas.CreateCachePolicyRequest.fields.CachePolicyConfig,
        {
          name: "CachePolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.CachePolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateCachePolicyRequest,
    output: Schemas.CreateCachePolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            Schemas.CreateCachePolicyResult.mapFields(
              FxStruct.pick(["CachePolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateCachePolicyResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateCachePolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CachePolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCachePolicyAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorTooManyCachePolicies,
      cloudFrontErrorTooManyCookiesInCachePolicy,
      cloudFrontErrorTooManyHeadersInCachePolicy,
      cloudFrontErrorTooManyQueryStringsInCachePolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "CreateCloudFrontOriginAccessIdentity",
    method: "POST",
    path: "/2020-05-31/origin-access-identity/cloudfront",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateCloudFrontOriginAccessIdentityRequest.mapFields(
          FxStruct.pick(["CloudFrontOriginAccessIdentityConfig"]),
        ),
        Schemas.CreateCloudFrontOriginAccessIdentityRequest.fields
          .CloudFrontOriginAccessIdentityConfig,
        {
          name: "CloudFrontOriginAccessIdentityConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.CloudFrontOriginAccessIdentityConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateCloudFrontOriginAccessIdentityRequest,
    output: Schemas.CreateCloudFrontOriginAccessIdentityResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            Schemas.CreateCloudFrontOriginAccessIdentityResult.mapFields(
              FxStruct.pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateCloudFrontOriginAccessIdentityResult.fields
                .Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorCloudFrontOriginAccessIdentityAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorMissingBody,
      cloudFrontErrorTooManyCloudFrontOriginAccessIdentities,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createConnectionFunctionOperation = () =>
  ({
    name: "CreateConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateConnectionFunctionRequest.mapFields(
          FxStruct.pick([
            "ConnectionFunctionConfig",
            "ConnectionFunctionCode",
            "Tags",
            "Name",
          ]),
        ),
        Schemas.CreateConnectionFunctionRequest.xmlFields([
          "ConnectionFunctionConfig",
          "ConnectionFunctionCode",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateConnectionFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateConnectionFunctionRequest,
    output: Schemas.CreateConnectionFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            Schemas.CreateConnectionFunctionResult.mapFields(
              FxStruct.pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateConnectionFunctionResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateConnectionFunctionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionFunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntitySizeLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createConnectionGroupOperation = () =>
  ({
    name: "CreateConnectionGroup",
    method: "POST",
    path: "/2020-05-31/connection-group",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateConnectionGroupRequest.mapFields(
          FxStruct.pick([
            "Ipv6Enabled",
            "AnycastIpListId",
            "Enabled",
            "Tags",
            "Name",
          ]),
        ),
        Schemas.CreateConnectionGroupRequest.xmlFields([
          "Ipv6Enabled",
          "AnycastIpListId",
          "Enabled",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateConnectionGroupRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateConnectionGroupRequest,
    output: Schemas.CreateConnectionGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            Schemas.CreateConnectionGroupResult.mapFields(
              FxStruct.pick(["ConnectionGroup"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateConnectionGroupResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createContinuousDeploymentPolicyOperation = () =>
  ({
    name: "CreateContinuousDeploymentPolicy",
    method: "POST",
    path: "/2020-05-31/continuous-deployment-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateContinuousDeploymentPolicyRequest.mapFields(
          FxStruct.pick(["ContinuousDeploymentPolicyConfig"]),
        ),
        Schemas.CreateContinuousDeploymentPolicyRequest.fields
          .ContinuousDeploymentPolicyConfig,
        {
          name: "ContinuousDeploymentPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.ContinuousDeploymentPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateContinuousDeploymentPolicyRequest,
    output: Schemas.CreateContinuousDeploymentPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            Schemas.CreateContinuousDeploymentPolicyResult.mapFields(
              FxStruct.pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateContinuousDeploymentPolicyResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateContinuousDeploymentPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ContinuousDeploymentPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorContinuousDeploymentPolicyAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorStagingDistributionInUse,
      cloudFrontErrorTooManyContinuousDeploymentPolicies,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionOperation = () =>
  ({
    name: "CreateDistribution",
    method: "POST",
    path: "/2020-05-31/distribution",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateDistributionRequest.mapFields(
          FxStruct.pick(["DistributionConfig"]),
        ),
        Schemas.CreateDistributionRequest.fields.DistributionConfig,
        {
          name: "DistributionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.DistributionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateDistributionRequest,
    output: Schemas.CreateDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.CreateDistributionResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateDistributionResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateDistributionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorContinuousDeploymentPolicyInUse,
      cloudFrontErrorDistributionAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
      cloudFrontErrorIllegalOriginAccessConfiguration,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidDefaultRootObject,
      cloudFrontErrorInvalidDomainNameForOriginAccessControl,
      cloudFrontErrorInvalidErrorCode,
      cloudFrontErrorInvalidForwardCookies,
      cloudFrontErrorInvalidFunctionAssociation,
      cloudFrontErrorInvalidGeoRestrictionParameter,
      cloudFrontErrorInvalidHeadersForS3Origin,
      cloudFrontErrorInvalidLambdaFunctionAssociation,
      cloudFrontErrorInvalidLocationCode,
      cloudFrontErrorInvalidMinimumProtocolVersion,
      cloudFrontErrorInvalidOrigin,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidOriginKeepaliveTimeout,
      cloudFrontErrorInvalidOriginReadTimeout,
      cloudFrontErrorInvalidProtocolSettings,
      cloudFrontErrorInvalidQueryStringParameters,
      cloudFrontErrorInvalidRelativePath,
      cloudFrontErrorInvalidRequiredProtocol,
      cloudFrontErrorInvalidResponseCode,
      cloudFrontErrorInvalidTTLOrder,
      cloudFrontErrorInvalidViewerCertificate,
      cloudFrontErrorInvalidWebACLId,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchOrigin,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorRealtimeLogConfigOwnerMismatch,
      cloudFrontErrorTooManyCacheBehaviors,
      cloudFrontErrorTooManyCertificates,
      cloudFrontErrorTooManyCookieNamesInWhiteList,
      cloudFrontErrorTooManyDistributionCNAMEs,
      cloudFrontErrorTooManyDistributions,
      cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
      cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy,
      cloudFrontErrorTooManyDistributionsWithFunctionAssociations,
      cloudFrontErrorTooManyDistributionsWithLambdaAssociations,
      cloudFrontErrorTooManyDistributionsWithSingleFunctionARN,
      cloudFrontErrorTooManyFunctionAssociations,
      cloudFrontErrorTooManyHeadersInForwardedValues,
      cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution,
      cloudFrontErrorTooManyLambdaFunctionAssociations,
      cloudFrontErrorTooManyOriginCustomHeaders,
      cloudFrontErrorTooManyOriginGroupsPerDistribution,
      cloudFrontErrorTooManyOrigins,
      cloudFrontErrorTooManyQueryStringParameters,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedKeyGroupDoesNotExist,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionTenantOperation = () =>
  ({
    name: "CreateDistributionTenant",
    method: "POST",
    path: "/2020-05-31/distribution-tenant",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateDistributionTenantRequest.mapFields(
          FxStruct.pick([
            "Domains",
            "Parameters",
            "Customizations",
            "ManagedCertificateRequest",
            "Enabled",
            "DistributionId",
            "ConnectionGroupId",
            "Tags",
            "Name",
          ]),
        ),
        Schemas.CreateDistributionTenantRequest.xmlFields([
          "Domains",
          "Parameters",
          "Customizations",
          "ManagedCertificateRequest",
          "Enabled",
          "DistributionId",
          "ConnectionGroupId",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateDistributionTenantRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateDistributionTenantRequest,
    output: Schemas.CreateDistributionTenantResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            Schemas.CreateDistributionTenantResult.mapFields(
              FxStruct.pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateDistributionTenantResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["DistributionTenant"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidAssociation,
      cloudFrontErrorInvalidTagging,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionWithTagsOperation = () =>
  ({
    name: "CreateDistributionWithTags",
    method: "POST",
    path: "/2020-05-31/distribution",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateDistributionWithTagsRequest.mapFields(
          FxStruct.pick(["DistributionConfigWithTags"]),
        ),
        Schemas.CreateDistributionWithTagsRequest.fields
          .DistributionConfigWithTags,
        {
          name: "DistributionConfigWithTags",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.DistributionConfigWithTags,
      ),
    },
    restXml: {
      query: {
        WithTags: "",
      },
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateDistributionWithTagsRequest,
    output: Schemas.CreateDistributionWithTagsResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.CreateDistributionWithTagsResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateDistributionWithTagsResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateDistributionWithTagsResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorContinuousDeploymentPolicyInUse,
      cloudFrontErrorDistributionAlreadyExists,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
      cloudFrontErrorIllegalOriginAccessConfiguration,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidDefaultRootObject,
      cloudFrontErrorInvalidDomainNameForOriginAccessControl,
      cloudFrontErrorInvalidErrorCode,
      cloudFrontErrorInvalidForwardCookies,
      cloudFrontErrorInvalidFunctionAssociation,
      cloudFrontErrorInvalidGeoRestrictionParameter,
      cloudFrontErrorInvalidHeadersForS3Origin,
      cloudFrontErrorInvalidLambdaFunctionAssociation,
      cloudFrontErrorInvalidLocationCode,
      cloudFrontErrorInvalidMinimumProtocolVersion,
      cloudFrontErrorInvalidOrigin,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidOriginKeepaliveTimeout,
      cloudFrontErrorInvalidOriginReadTimeout,
      cloudFrontErrorInvalidProtocolSettings,
      cloudFrontErrorInvalidQueryStringParameters,
      cloudFrontErrorInvalidRelativePath,
      cloudFrontErrorInvalidRequiredProtocol,
      cloudFrontErrorInvalidResponseCode,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorInvalidTTLOrder,
      cloudFrontErrorInvalidViewerCertificate,
      cloudFrontErrorInvalidWebACLId,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchOrigin,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorRealtimeLogConfigOwnerMismatch,
      cloudFrontErrorTooManyCacheBehaviors,
      cloudFrontErrorTooManyCertificates,
      cloudFrontErrorTooManyCookieNamesInWhiteList,
      cloudFrontErrorTooManyDistributionCNAMEs,
      cloudFrontErrorTooManyDistributions,
      cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
      cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy,
      cloudFrontErrorTooManyDistributionsWithFunctionAssociations,
      cloudFrontErrorTooManyDistributionsWithLambdaAssociations,
      cloudFrontErrorTooManyDistributionsWithSingleFunctionARN,
      cloudFrontErrorTooManyFunctionAssociations,
      cloudFrontErrorTooManyHeadersInForwardedValues,
      cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution,
      cloudFrontErrorTooManyLambdaFunctionAssociations,
      cloudFrontErrorTooManyOriginCustomHeaders,
      cloudFrontErrorTooManyOriginGroupsPerDistribution,
      cloudFrontErrorTooManyOrigins,
      cloudFrontErrorTooManyQueryStringParameters,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedKeyGroupDoesNotExist,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "CreateFieldLevelEncryptionConfig",
    method: "POST",
    path: "/2020-05-31/field-level-encryption",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateFieldLevelEncryptionConfigRequest.mapFields(
          FxStruct.pick(["FieldLevelEncryptionConfig"]),
        ),
        Schemas.CreateFieldLevelEncryptionConfigRequest.fields
          .FieldLevelEncryptionConfig,
        {
          name: "FieldLevelEncryptionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.FieldLevelEncryptionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateFieldLevelEncryptionConfigRequest,
    output: Schemas.CreateFieldLevelEncryptionConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            Schemas.CreateFieldLevelEncryptionConfigResult.mapFields(
              FxStruct.pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateFieldLevelEncryptionConfigResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateFieldLevelEncryptionConfigResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryption"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorFieldLevelEncryptionConfigAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
      cloudFrontErrorQueryArgProfileEmpty,
      cloudFrontErrorTooManyFieldLevelEncryptionConfigs,
      cloudFrontErrorTooManyFieldLevelEncryptionContentTypeProfiles,
      cloudFrontErrorTooManyFieldLevelEncryptionQueryArgProfiles,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "CreateFieldLevelEncryptionProfile",
    method: "POST",
    path: "/2020-05-31/field-level-encryption-profile",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateFieldLevelEncryptionProfileRequest.mapFields(
          FxStruct.pick(["FieldLevelEncryptionProfileConfig"]),
        ),
        Schemas.CreateFieldLevelEncryptionProfileRequest.fields
          .FieldLevelEncryptionProfileConfig,
        {
          name: "FieldLevelEncryptionProfileConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.FieldLevelEncryptionProfileConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateFieldLevelEncryptionProfileRequest,
    output: Schemas.CreateFieldLevelEncryptionProfileResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            Schemas.CreateFieldLevelEncryptionProfileResult.mapFields(
              FxStruct.pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateFieldLevelEncryptionProfileResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateFieldLevelEncryptionProfileResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryptionProfile"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorFieldLevelEncryptionProfileAlreadyExists,
      cloudFrontErrorFieldLevelEncryptionProfileSizeExceeded,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchPublicKey,
      cloudFrontErrorTooManyFieldLevelEncryptionEncryptionEntities,
      cloudFrontErrorTooManyFieldLevelEncryptionFieldPatterns,
      cloudFrontErrorTooManyFieldLevelEncryptionProfiles,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createFunctionOperation = () =>
  ({
    name: "CreateFunction",
    method: "POST",
    path: "/2020-05-31/function",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateFunctionRequest.mapFields(
          FxStruct.pick(["FunctionConfig", "FunctionCode", "Tags", "Name"]),
        ),
        Schemas.CreateFunctionRequest.xmlFields([
          "FunctionConfig",
          "FunctionCode",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateFunctionRequest,
    output: Schemas.CreateFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            Schemas.CreateFunctionResult.mapFields(
              FxStruct.pick(["FunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateFunctionResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateFunctionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorFunctionAlreadyExists,
      cloudFrontErrorFunctionSizeLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorTooManyFunctions,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createInvalidationOperation = () =>
  ({
    name: "CreateInvalidation",
    method: "POST",
    path: "/2020-05-31/distribution/:DistributionId/invalidation",
    requestFields: {
      params: Schemas.CreateInvalidationRequest.mapFields(
        FxStruct.pick(["DistributionId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateInvalidationRequest.mapFields(
          FxStruct.pick(["InvalidationBatch"]),
        ),
        Schemas.CreateInvalidationRequest.fields.InvalidationBatch,
        {
          name: "InvalidationBatch",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.InvalidationBatch,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateInvalidationRequest,
    output: Schemas.CreateInvalidationResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Invalidation",
            "Invalidation",
            Schemas.CreateInvalidationResult.mapFields(
              FxStruct.pick(["Invalidation"]),
            ),
            false,
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateInvalidationResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Invalidation"]),
            headers: FxStruct.renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorBatchTooLarge,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorTooManyInvalidationsInProgress,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createInvalidationForDistributionTenantOperation = () =>
  ({
    name: "CreateInvalidationForDistributionTenant",
    method: "POST",
    path: "/2020-05-31/distribution-tenant/:Id/invalidation",
    requestFields: {
      params: Schemas.CreateInvalidationForDistributionTenantRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateInvalidationForDistributionTenantRequest.mapFields(
          FxStruct.pick(["InvalidationBatch"]),
        ),
        Schemas.CreateInvalidationForDistributionTenantRequest.fields
          .InvalidationBatch,
        {
          name: "InvalidationBatch",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.InvalidationBatch,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateInvalidationForDistributionTenantRequest,
    output: Schemas.CreateInvalidationForDistributionTenantResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Invalidation",
            "Invalidation",
            Schemas.CreateInvalidationForDistributionTenantResult.mapFields(
              FxStruct.pick(["Invalidation"]),
            ),
            false,
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateInvalidationForDistributionTenantResult.fields
                .Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Invalidation"]),
            headers: FxStruct.renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorBatchTooLarge,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorMissingBody,
      cloudFrontErrorTooManyInvalidationsInProgress,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createKeyGroupOperation = () =>
  ({
    name: "CreateKeyGroup",
    method: "POST",
    path: "/2020-05-31/key-group",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateKeyGroupRequest.mapFields(
          FxStruct.pick(["KeyGroupConfig"]),
        ),
        Schemas.CreateKeyGroupRequest.fields.KeyGroupConfig,
        {
          name: "KeyGroupConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.KeyGroupConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateKeyGroupRequest,
    output: Schemas.CreateKeyGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            Schemas.CreateKeyGroupResult.mapFields(FxStruct.pick(["KeyGroup"])),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateKeyGroupResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateKeyGroupResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorKeyGroupAlreadyExists,
      cloudFrontErrorTooManyKeyGroups,
      cloudFrontErrorTooManyPublicKeysInKeyGroup,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createKeyValueStoreOperation = () =>
  ({
    name: "CreateKeyValueStore",
    method: "POST",
    path: "/2020-05-31/key-value-store",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateKeyValueStoreRequest.mapFields(
          FxStruct.pick(["Comment", "ImportSource", "Tags", "Name"]),
        ),
        Schemas.CreateKeyValueStoreRequest.xmlFields([
          "Comment",
          "ImportSource",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateKeyValueStoreRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateKeyValueStoreRequest,
    output: Schemas.CreateKeyValueStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            Schemas.CreateKeyValueStoreResult.mapFields(
              FxStruct.pick(["KeyValueStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateKeyValueStoreResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateKeyValueStoreResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyValueStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntitySizeLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createMonitoringSubscriptionOperation = () =>
  ({
    name: "CreateMonitoringSubscription",
    method: "POST",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: Schemas.CreateMonitoringSubscriptionRequest.mapFields(
        FxStruct.pick(["DistributionId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateMonitoringSubscriptionRequest.mapFields(
          FxStruct.pick(["MonitoringSubscription"]),
        ),
        Schemas.CreateMonitoringSubscriptionRequest.fields
          .MonitoringSubscription,
        {
          name: "MonitoringSubscription",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.MonitoringSubscription,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.CreateMonitoringSubscriptionRequest,
    output: AwsXml.awsRestXmlPayload(
      "MonitoringSubscription",
      "MonitoringSubscription",
      Schemas.CreateMonitoringSubscriptionResult.mapFields(
        FxStruct.pick(["MonitoringSubscription"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorMonitoringSubscriptionAlreadyExists,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createOriginAccessControlOperation = () =>
  ({
    name: "CreateOriginAccessControl",
    method: "POST",
    path: "/2020-05-31/origin-access-control",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateOriginAccessControlRequest.mapFields(
          FxStruct.pick(["OriginAccessControlConfig"]),
        ),
        Schemas.CreateOriginAccessControlRequest.fields
          .OriginAccessControlConfig,
        {
          name: "OriginAccessControlConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.OriginAccessControlConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateOriginAccessControlRequest,
    output: Schemas.CreateOriginAccessControlResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            Schemas.CreateOriginAccessControlResult.mapFields(
              FxStruct.pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateOriginAccessControlResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateOriginAccessControlResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginAccessControl"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorOriginAccessControlAlreadyExists,
      cloudFrontErrorTooManyOriginAccessControls,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createOriginRequestPolicyOperation = () =>
  ({
    name: "CreateOriginRequestPolicy",
    method: "POST",
    path: "/2020-05-31/origin-request-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateOriginRequestPolicyRequest.mapFields(
          FxStruct.pick(["OriginRequestPolicyConfig"]),
        ),
        Schemas.CreateOriginRequestPolicyRequest.fields
          .OriginRequestPolicyConfig,
        {
          name: "OriginRequestPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.OriginRequestPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateOriginRequestPolicyRequest,
    output: Schemas.CreateOriginRequestPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            Schemas.CreateOriginRequestPolicyResult.mapFields(
              FxStruct.pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateOriginRequestPolicyResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateOriginRequestPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginRequestPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorOriginRequestPolicyAlreadyExists,
      cloudFrontErrorTooManyCookiesInOriginRequestPolicy,
      cloudFrontErrorTooManyHeadersInOriginRequestPolicy,
      cloudFrontErrorTooManyOriginRequestPolicies,
      cloudFrontErrorTooManyQueryStringsInOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createPublicKeyOperation = () =>
  ({
    name: "CreatePublicKey",
    method: "POST",
    path: "/2020-05-31/public-key",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreatePublicKeyRequest.mapFields(
          FxStruct.pick(["PublicKeyConfig"]),
        ),
        Schemas.CreatePublicKeyRequest.fields.PublicKeyConfig,
        {
          name: "PublicKeyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.PublicKeyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreatePublicKeyRequest,
    output: Schemas.CreatePublicKeyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            Schemas.CreatePublicKeyResult.mapFields(
              FxStruct.pick(["PublicKey"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreatePublicKeyResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreatePublicKeyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["PublicKey"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorPublicKeyAlreadyExists,
      cloudFrontErrorTooManyPublicKeys,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createRealtimeLogConfigOperation = () =>
  ({
    name: "CreateRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateRealtimeLogConfigRequest.mapFields(
          FxStruct.pick(["Fields", "EndPoints", "SamplingRate", "Name"]),
        ),
        Schemas.CreateRealtimeLogConfigRequest.xmlFields([
          "Fields",
          "EndPoints",
          "SamplingRate",
          "Name",
        ]),
        {
          name: "CreateRealtimeLogConfigRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateRealtimeLogConfigRequest,
    output: AwsXml.awsRestXmlDocument(
      "CreateRealtimeLogConfigResult",
      Schemas.CreateRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorRealtimeLogConfigAlreadyExists,
      cloudFrontErrorTooManyRealtimeLogConfigs,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createResponseHeadersPolicyOperation = () =>
  ({
    name: "CreateResponseHeadersPolicy",
    method: "POST",
    path: "/2020-05-31/response-headers-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateResponseHeadersPolicyRequest.mapFields(
          FxStruct.pick(["ResponseHeadersPolicyConfig"]),
        ),
        Schemas.CreateResponseHeadersPolicyRequest.fields
          .ResponseHeadersPolicyConfig,
        {
          name: "ResponseHeadersPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.ResponseHeadersPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateResponseHeadersPolicyRequest,
    output: Schemas.CreateResponseHeadersPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            Schemas.CreateResponseHeadersPolicyResult.mapFields(
              FxStruct.pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateResponseHeadersPolicyResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateResponseHeadersPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ResponseHeadersPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorResponseHeadersPolicyAlreadyExists,
      cloudFrontErrorTooLongCSPInResponseHeadersPolicy,
      cloudFrontErrorTooManyCustomHeadersInResponseHeadersPolicy,
      cloudFrontErrorTooManyRemoveHeadersInResponseHeadersPolicy,
      cloudFrontErrorTooManyResponseHeadersPolicies,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createStreamingDistributionOperation = () =>
  ({
    name: "CreateStreamingDistribution",
    method: "POST",
    path: "/2020-05-31/streaming-distribution",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateStreamingDistributionRequest.mapFields(
          FxStruct.pick(["StreamingDistributionConfig"]),
        ),
        Schemas.CreateStreamingDistributionRequest.fields
          .StreamingDistributionConfig,
        {
          name: "StreamingDistributionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.StreamingDistributionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateStreamingDistributionRequest,
    output: Schemas.CreateStreamingDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            Schemas.CreateStreamingDistributionResult.mapFields(
              FxStruct.pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateStreamingDistributionResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateStreamingDistributionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["StreamingDistribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidOrigin,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorMissingBody,
      cloudFrontErrorStreamingDistributionAlreadyExists,
      cloudFrontErrorTooManyStreamingDistributionCNAMEs,
      cloudFrontErrorTooManyStreamingDistributions,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createStreamingDistributionWithTagsOperation = () =>
  ({
    name: "CreateStreamingDistributionWithTags",
    method: "POST",
    path: "/2020-05-31/streaming-distribution",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateStreamingDistributionWithTagsRequest.mapFields(
          FxStruct.pick(["StreamingDistributionConfigWithTags"]),
        ),
        Schemas.CreateStreamingDistributionWithTagsRequest.fields
          .StreamingDistributionConfigWithTags,
        {
          name: "StreamingDistributionConfigWithTags",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.StreamingDistributionConfigWithTags,
      ),
    },
    restXml: {
      query: {
        WithTags: "",
      },
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateStreamingDistributionWithTagsRequest,
    output: Schemas.CreateStreamingDistributionWithTagsResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            Schemas.CreateStreamingDistributionWithTagsResult.mapFields(
              FxStruct.pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateStreamingDistributionWithTagsResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateStreamingDistributionWithTagsResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["StreamingDistribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidOrigin,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorMissingBody,
      cloudFrontErrorStreamingDistributionAlreadyExists,
      cloudFrontErrorTooManyStreamingDistributionCNAMEs,
      cloudFrontErrorTooManyStreamingDistributions,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createTrustStoreOperation = () =>
  ({
    name: "CreateTrustStore",
    method: "POST",
    path: "/2020-05-31/trust-store",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateTrustStoreRequest.mapFields(
          FxStruct.pick([
            "CaCertificatesBundleSource",
            "UseClientCertificateOCSPEndpoint",
            "Tags",
            "Name",
          ]),
        ),
        Schemas.CreateTrustStoreRequest.xmlFields([
          "CaCertificatesBundleSource",
          "UseClientCertificateOCSPEndpoint",
          "Tags",
          "Name",
        ]),
        {
          name: "CreateTrustStoreRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: Schemas.CreateTrustStoreRequest,
    output: Schemas.CreateTrustStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            Schemas.CreateTrustStoreResult.mapFields(
              FxStruct.pick(["TrustStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateTrustStoreResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["TrustStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createVpcOriginOperation = () =>
  ({
    name: "CreateVpcOrigin",
    method: "POST",
    path: "/2020-05-31/vpc-origin",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateVpcOriginRequest.mapFields(
          FxStruct.pick(["VpcOriginEndpointConfig", "Tags"]),
        ),
        Schemas.CreateVpcOriginRequest.xmlFields([
          "VpcOriginEndpointConfig",
          "Tags",
        ]),
        {
          name: "CreateVpcOriginRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 202,
    },
    input: Schemas.CreateVpcOriginRequest,
    output: Schemas.CreateVpcOriginResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            Schemas.CreateVpcOriginResult.mapFields(
              FxStruct.pick(["VpcOrigin"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.CreateVpcOriginResult.fields.ETag,
            ),
            location: FxSchema.toCodecStringTree(
              Schemas.CreateVpcOriginResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["VpcOrigin"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAnycastIpListOperation = () =>
  ({
    name: "DeleteAnycastIpList",
    method: "DELETE",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: Schemas.DeleteAnycastIpListRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteAnycastIpListRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteAnycastIpListRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCachePolicyOperation = () =>
  ({
    name: "DeleteCachePolicy",
    method: "DELETE",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: Schemas.DeleteCachePolicyRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.DeleteCachePolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteCachePolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCachePolicyInUse,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "DeleteCloudFrontOriginAccessIdentity",
    method: "DELETE",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
    requestFields: {
      params: Schemas.DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteCloudFrontOriginAccessIdentityRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCloudFrontOriginAccessIdentityInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteConnectionFunctionOperation = () =>
  ({
    name: "DeleteConnectionFunction",
    method: "DELETE",
    path: "/2020-05-31/connection-function/:Id",
    requestFields: {
      params: Schemas.DeleteConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteConnectionFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteConnectionFunctionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteConnectionGroupOperation = () =>
  ({
    name: "DeleteConnectionGroup",
    method: "DELETE",
    path: "/2020-05-31/connection-group/:Id",
    requestFields: {
      params: Schemas.DeleteConnectionGroupRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteConnectionGroupRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteConnectionGroupRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceNotDisabled,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteContinuousDeploymentPolicyOperation = () =>
  ({
    name: "DeleteContinuousDeploymentPolicy",
    method: "DELETE",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: Schemas.DeleteContinuousDeploymentPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteContinuousDeploymentPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteContinuousDeploymentPolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorContinuousDeploymentPolicyInUse,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteDistributionOperation = () =>
  ({
    name: "DeleteDistribution",
    method: "DELETE",
    path: "/2020-05-31/distribution/:Id",
    requestFields: {
      params: Schemas.DeleteDistributionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteDistributionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteDistributionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorDistributionNotDisabled,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteDistributionTenantOperation = () =>
  ({
    name: "DeleteDistributionTenant",
    method: "DELETE",
    path: "/2020-05-31/distribution-tenant/:Id",
    requestFields: {
      params: Schemas.DeleteDistributionTenantRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteDistributionTenantRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteDistributionTenantRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceNotDisabled,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "DeleteFieldLevelEncryptionConfig",
    method: "DELETE",
    path: "/2020-05-31/field-level-encryption/:Id",
    requestFields: {
      params: Schemas.DeleteFieldLevelEncryptionConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteFieldLevelEncryptionConfigRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteFieldLevelEncryptionConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorFieldLevelEncryptionConfigInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "DeleteFieldLevelEncryptionProfile",
    method: "DELETE",
    path: "/2020-05-31/field-level-encryption-profile/:Id",
    requestFields: {
      params: Schemas.DeleteFieldLevelEncryptionProfileRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteFieldLevelEncryptionProfileRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteFieldLevelEncryptionProfileRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorFieldLevelEncryptionProfileInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: Schemas.DeleteFunctionRequest.mapFields(FxStruct.pick(["Name"])),
      headers: Schemas.DeleteFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteFunctionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorFunctionInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeyGroupOperation = () =>
  ({
    name: "DeleteKeyGroup",
    method: "DELETE",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: Schemas.DeleteKeyGroupRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.DeleteKeyGroupRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteKeyGroupRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchResource,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeyValueStoreOperation = () =>
  ({
    name: "DeleteKeyValueStore",
    method: "DELETE",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: Schemas.DeleteKeyValueStoreRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteKeyValueStoreRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteKeyValueStoreRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteMonitoringSubscriptionOperation = () =>
  ({
    name: "DeleteMonitoringSubscription",
    method: "DELETE",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: Schemas.DeleteMonitoringSubscriptionRequest.mapFields(
        FxStruct.pick(["DistributionId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteMonitoringSubscriptionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchMonitoringSubscription,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteOriginAccessControlOperation = () =>
  ({
    name: "DeleteOriginAccessControl",
    method: "DELETE",
    path: "/2020-05-31/origin-access-control/:Id",
    requestFields: {
      params: Schemas.DeleteOriginAccessControlRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteOriginAccessControlRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteOriginAccessControlRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginAccessControl,
      cloudFrontErrorOriginAccessControlInUse,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteOriginRequestPolicyOperation = () =>
  ({
    name: "DeleteOriginRequestPolicy",
    method: "DELETE",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: Schemas.DeleteOriginRequestPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteOriginRequestPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteOriginRequestPolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorOriginRequestPolicyInUse,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deletePublicKeyOperation = () =>
  ({
    name: "DeletePublicKey",
    method: "DELETE",
    path: "/2020-05-31/public-key/:Id",
    requestFields: {
      params: Schemas.DeletePublicKeyRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.DeletePublicKeyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeletePublicKeyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchPublicKey,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorPublicKeyInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteRealtimeLogConfigOperation = () =>
  ({
    name: "DeleteRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/delete-realtime-log-config",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.DeleteRealtimeLogConfigRequest.mapFields(
          FxStruct.pick(["ARN", "Name"]),
        ),
        Schemas.DeleteRealtimeLogConfigRequest.xmlFields(["ARN", "Name"]),
        {
          name: "DeleteRealtimeLogConfigRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteRealtimeLogConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorRealtimeLogConfigInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/2020-05-31/delete-resource-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.DeleteResourcePolicyRequest.mapFields(
          FxStruct.pick(["ResourceArn"]),
        ),
        Schemas.DeleteResourcePolicyRequest.xmlFields(["ResourceArn"]),
        {
          name: "DeleteResourcePolicyRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteResourcePolicyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteResponseHeadersPolicyOperation = () =>
  ({
    name: "DeleteResponseHeadersPolicy",
    method: "DELETE",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: Schemas.DeleteResponseHeadersPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteResponseHeadersPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteResponseHeadersPolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResponseHeadersPolicyInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStreamingDistributionOperation = () =>
  ({
    name: "DeleteStreamingDistribution",
    method: "DELETE",
    path: "/2020-05-31/streaming-distribution/:Id",
    requestFields: {
      params: Schemas.DeleteStreamingDistributionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DeleteStreamingDistributionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteStreamingDistributionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchStreamingDistribution,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorStreamingDistributionNotDisabled,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrustStoreOperation = () =>
  ({
    name: "DeleteTrustStore",
    method: "DELETE",
    path: "/2020-05-31/trust-store/:Id",
    requestFields: {
      params: Schemas.DeleteTrustStoreRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.DeleteTrustStoreRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: Schemas.DeleteTrustStoreRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteVpcOriginOperation = () =>
  ({
    name: "DeleteVpcOrigin",
    method: "DELETE",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: Schemas.DeleteVpcOriginRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.DeleteVpcOriginRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 202,
    },
    input: Schemas.DeleteVpcOriginRequest,
    output: Schemas.DeleteVpcOriginResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            Schemas.DeleteVpcOriginResult.mapFields(
              FxStruct.pick(["VpcOrigin"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DeleteVpcOriginResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["VpcOrigin"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const describeConnectionFunctionOperation = () =>
  ({
    name: "DescribeConnectionFunction",
    method: "GET",
    path: "/2020-05-31/connection-function/:Identifier/describe",
    requestFields: {
      params: Schemas.DescribeConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
      query: Schemas.DescribeConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Stage"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DescribeConnectionFunctionRequest,
    output: Schemas.DescribeConnectionFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            Schemas.DescribeConnectionFunctionResult.mapFields(
              FxStruct.pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DescribeConnectionFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionFunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const describeFunctionOperation = () =>
  ({
    name: "DescribeFunction",
    method: "GET",
    path: "/2020-05-31/function/:Name/describe",
    requestFields: {
      params: Schemas.DescribeFunctionRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      query: Schemas.DescribeFunctionRequest.mapFields(
        FxStruct.pick(["Stage"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DescribeFunctionRequest,
    output: Schemas.DescribeFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            Schemas.DescribeFunctionResult.mapFields(
              FxStruct.pick(["FunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DescribeFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const describeKeyValueStoreOperation = () =>
  ({
    name: "DescribeKeyValueStore",
    method: "GET",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: Schemas.DescribeKeyValueStoreRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DescribeKeyValueStoreRequest,
    output: Schemas.DescribeKeyValueStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            Schemas.DescribeKeyValueStoreResult.mapFields(
              FxStruct.pick(["KeyValueStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DescribeKeyValueStoreResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyValueStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateDistributionTenantWebACLOperation = () =>
  ({
    name: "DisassociateDistributionTenantWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id/disassociate-web-acl",
    requestFields: {
      params: Schemas.DisassociateDistributionTenantWebACLRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DisassociateDistributionTenantWebACLRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DisassociateDistributionTenantWebACLRequest,
    output: Schemas.DisassociateDistributionTenantWebACLResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "DisassociateDistributionTenantWebACLResult",
            Schemas.DisassociateDistributionTenantWebACLResult.xmlFields([
              "Id",
            ]),
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DisassociateDistributionTenantWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Id"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateDistributionWebACLOperation = () =>
  ({
    name: "DisassociateDistributionWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/disassociate-web-acl",
    requestFields: {
      params: Schemas.DisassociateDistributionWebACLRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.DisassociateDistributionWebACLRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DisassociateDistributionWebACLRequest,
    output: Schemas.DisassociateDistributionWebACLResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "DisassociateDistributionWebACLResult",
            Schemas.DisassociateDistributionWebACLResult.xmlFields(["Id"]),
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.DisassociateDistributionWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Id"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAnycastIpListOperation = () =>
  ({
    name: "GetAnycastIpList",
    method: "GET",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: Schemas.GetAnycastIpListRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetAnycastIpListRequest,
    output: Schemas.GetAnycastIpListResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            Schemas.GetAnycastIpListResult.mapFields(
              FxStruct.pick(["AnycastIpList"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetAnycastIpListResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["AnycastIpList"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getCachePolicyOperation = () =>
  ({
    name: "GetCachePolicy",
    method: "GET",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: Schemas.GetCachePolicyRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetCachePolicyRequest,
    output: Schemas.GetCachePolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            Schemas.GetCachePolicyResult.mapFields(
              FxStruct.pick(["CachePolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetCachePolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CachePolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchCachePolicy],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getCachePolicyConfigOperation = () =>
  ({
    name: "GetCachePolicyConfig",
    method: "GET",
    path: "/2020-05-31/cache-policy/:Id/config",
    requestFields: {
      params: Schemas.GetCachePolicyConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetCachePolicyConfigRequest,
    output: Schemas.GetCachePolicyConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CachePolicyConfig",
            "CachePolicyConfig",
            Schemas.GetCachePolicyConfigResult.mapFields(
              FxStruct.pick(["CachePolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetCachePolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CachePolicyConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchCachePolicy],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "GetCloudFrontOriginAccessIdentity",
    method: "GET",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
    requestFields: {
      params: Schemas.GetCloudFrontOriginAccessIdentityRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetCloudFrontOriginAccessIdentityRequest,
    output: Schemas.GetCloudFrontOriginAccessIdentityResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            Schemas.GetCloudFrontOriginAccessIdentityResult.mapFields(
              FxStruct.pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getCloudFrontOriginAccessIdentityConfigOperation = () =>
  ({
    name: "GetCloudFrontOriginAccessIdentityConfig",
    method: "GET",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
    requestFields: {
      params: Schemas.GetCloudFrontOriginAccessIdentityConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetCloudFrontOriginAccessIdentityConfigRequest,
    output: Schemas.GetCloudFrontOriginAccessIdentityConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CloudFrontOriginAccessIdentityConfig",
            "CloudFrontOriginAccessIdentityConfig",
            Schemas.GetCloudFrontOriginAccessIdentityConfigResult.mapFields(
              FxStruct.pick(["CloudFrontOriginAccessIdentityConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetCloudFrontOriginAccessIdentityConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, [
              "CloudFrontOriginAccessIdentityConfig",
            ]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionFunctionOperation = () =>
  ({
    name: "GetConnectionFunction",
    method: "GET",
    path: "/2020-05-31/connection-function/:Identifier",
    requestFields: {
      params: Schemas.GetConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
      query: Schemas.GetConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Stage"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "payload",
      status: 200,
    },
    input: Schemas.GetConnectionFunctionRequest,
    output: Schemas.GetConnectionFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: FxSchema.Uint8Array.pipe(
            FxSchema.decodeTo(
              Schemas.GetConnectionFunctionResult.mapFields(
                FxStruct.pick(["ConnectionFunctionCode"]),
              ),
              {
                decode: FxSchemaGetter.transform((body) => ({
                  ConnectionFunctionCode: body,
                })),
                encode: FxSchemaGetter.forbiddenEncoding,
              },
            ),
            HttpApiSchema.asUint8Array({
              contentType: "application/octet-stream",
            }),
          ),
          headers: {
            "content-type": FxSchema.toCodecStringTree(
              Schemas.GetConnectionFunctionResult.fields.ContentType,
            ),
            etag: FxSchema.toCodecStringTree(
              Schemas.GetConnectionFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                "content-type": "ContentType",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionFunctionCode"]),
            headers: FxStruct.renameKeys(value, {
              ContentType: "content-type",
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionGroupOperation = () =>
  ({
    name: "GetConnectionGroup",
    method: "GET",
    path: "/2020-05-31/connection-group/:Identifier",
    requestFields: {
      params: Schemas.GetConnectionGroupRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetConnectionGroupRequest,
    output: Schemas.GetConnectionGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            Schemas.GetConnectionGroupResult.mapFields(
              FxStruct.pick(["ConnectionGroup"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetConnectionGroupResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionGroupByRoutingEndpointOperation = () =>
  ({
    name: "GetConnectionGroupByRoutingEndpoint",
    method: "GET",
    path: "/2020-05-31/connection-group",
    requestFields: {
      query: Schemas.GetConnectionGroupByRoutingEndpointRequest.mapFields(
        FxStruct.pick(["RoutingEndpoint"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetConnectionGroupByRoutingEndpointRequest,
    output: Schemas.GetConnectionGroupByRoutingEndpointResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            Schemas.GetConnectionGroupByRoutingEndpointResult.mapFields(
              FxStruct.pick(["ConnectionGroup"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetConnectionGroupByRoutingEndpointResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getContinuousDeploymentPolicyOperation = () =>
  ({
    name: "GetContinuousDeploymentPolicy",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: Schemas.GetContinuousDeploymentPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetContinuousDeploymentPolicyRequest,
    output: Schemas.GetContinuousDeploymentPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            Schemas.GetContinuousDeploymentPolicyResult.mapFields(
              FxStruct.pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetContinuousDeploymentPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ContinuousDeploymentPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getContinuousDeploymentPolicyConfigOperation = () =>
  ({
    name: "GetContinuousDeploymentPolicyConfig",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy/:Id/config",
    requestFields: {
      params: Schemas.GetContinuousDeploymentPolicyConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetContinuousDeploymentPolicyConfigRequest,
    output: Schemas.GetContinuousDeploymentPolicyConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ContinuousDeploymentPolicyConfig",
            "ContinuousDeploymentPolicyConfig",
            Schemas.GetContinuousDeploymentPolicyConfigResult.mapFields(
              FxStruct.pick(["ContinuousDeploymentPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetContinuousDeploymentPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ContinuousDeploymentPolicyConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionOperation = () =>
  ({
    name: "GetDistribution",
    method: "GET",
    path: "/2020-05-31/distribution/:Id",
    requestFields: {
      params: Schemas.GetDistributionRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetDistributionRequest,
    output: Schemas.GetDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.GetDistributionResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetDistributionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionConfigOperation = () =>
  ({
    name: "GetDistributionConfig",
    method: "GET",
    path: "/2020-05-31/distribution/:Id/config",
    requestFields: {
      params: Schemas.GetDistributionConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetDistributionConfigRequest,
    output: Schemas.GetDistributionConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "DistributionConfig",
            "DistributionConfig",
            Schemas.GetDistributionConfigResult.mapFields(
              FxStruct.pick(["DistributionConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetDistributionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["DistributionConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionTenantOperation = () =>
  ({
    name: "GetDistributionTenant",
    method: "GET",
    path: "/2020-05-31/distribution-tenant/:Identifier",
    requestFields: {
      params: Schemas.GetDistributionTenantRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetDistributionTenantRequest,
    output: Schemas.GetDistributionTenantResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            Schemas.GetDistributionTenantResult.mapFields(
              FxStruct.pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetDistributionTenantResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["DistributionTenant"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionTenantByDomainOperation = () =>
  ({
    name: "GetDistributionTenantByDomain",
    method: "GET",
    path: "/2020-05-31/distribution-tenant",
    requestFields: {
      query: Schemas.GetDistributionTenantByDomainRequest.mapFields(
        FxStruct.pick(["Domain"]),
      ).pipe(
        FxSchema.encodeKeys({
          Domain: "domain",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetDistributionTenantByDomainRequest,
    output: Schemas.GetDistributionTenantByDomainResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            Schemas.GetDistributionTenantByDomainResult.mapFields(
              FxStruct.pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetDistributionTenantByDomainResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["DistributionTenant"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionOperation = () =>
  ({
    name: "GetFieldLevelEncryption",
    method: "GET",
    path: "/2020-05-31/field-level-encryption/:Id",
    requestFields: {
      params: Schemas.GetFieldLevelEncryptionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetFieldLevelEncryptionRequest,
    output: Schemas.GetFieldLevelEncryptionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            Schemas.GetFieldLevelEncryptionResult.mapFields(
              FxStruct.pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetFieldLevelEncryptionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryption"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "GetFieldLevelEncryptionConfig",
    method: "GET",
    path: "/2020-05-31/field-level-encryption/:Id/config",
    requestFields: {
      params: Schemas.GetFieldLevelEncryptionConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetFieldLevelEncryptionConfigRequest,
    output: Schemas.GetFieldLevelEncryptionConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryptionConfig",
            "FieldLevelEncryptionConfig",
            Schemas.GetFieldLevelEncryptionConfigResult.mapFields(
              FxStruct.pick(["FieldLevelEncryptionConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetFieldLevelEncryptionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryptionConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "GetFieldLevelEncryptionProfile",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile/:Id",
    requestFields: {
      params: Schemas.GetFieldLevelEncryptionProfileRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetFieldLevelEncryptionProfileRequest,
    output: Schemas.GetFieldLevelEncryptionProfileResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            Schemas.GetFieldLevelEncryptionProfileResult.mapFields(
              FxStruct.pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetFieldLevelEncryptionProfileResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryptionProfile"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionProfileConfigOperation = () =>
  ({
    name: "GetFieldLevelEncryptionProfileConfig",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile/:Id/config",
    requestFields: {
      params: Schemas.GetFieldLevelEncryptionProfileConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetFieldLevelEncryptionProfileConfigRequest,
    output: Schemas.GetFieldLevelEncryptionProfileConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryptionProfileConfig",
            "FieldLevelEncryptionProfileConfig",
            Schemas.GetFieldLevelEncryptionProfileConfigResult.mapFields(
              FxStruct.pick(["FieldLevelEncryptionProfileConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetFieldLevelEncryptionProfileConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryptionProfileConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: Schemas.GetFunctionRequest.mapFields(FxStruct.pick(["Name"])),
      query: Schemas.GetFunctionRequest.mapFields(FxStruct.pick(["Stage"])),
    },
    restXml: {
      query: {},
      successBody: "payload",
      status: 200,
    },
    input: Schemas.GetFunctionRequest,
    output: Schemas.GetFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: FxSchema.Uint8Array.pipe(
            FxSchema.decodeTo(
              Schemas.GetFunctionResult.mapFields(
                FxStruct.pick(["FunctionCode"]),
              ),
              {
                decode: FxSchemaGetter.transform((body) => ({
                  FunctionCode: body,
                })),
                encode: FxSchemaGetter.forbiddenEncoding,
              },
            ),
            HttpApiSchema.asUint8Array({
              contentType: "application/octet-stream",
            }),
          ),
          headers: {
            "content-type": FxSchema.toCodecStringTree(
              Schemas.GetFunctionResult.fields.ContentType,
            ),
            etag: FxSchema.toCodecStringTree(
              Schemas.GetFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                "content-type": "ContentType",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FunctionCode"]),
            headers: FxStruct.renameKeys(value, {
              ContentType: "content-type",
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getInvalidationOperation = () =>
  ({
    name: "GetInvalidation",
    method: "GET",
    path: "/2020-05-31/distribution/:DistributionId/invalidation/:Id",
    requestFields: {
      params: Schemas.GetInvalidationRequest.mapFields(
        FxStruct.pick(["DistributionId", "Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetInvalidationRequest,
    output: AwsXml.awsRestXmlPayload(
      "Invalidation",
      "Invalidation",
      Schemas.GetInvalidationResult.mapFields(FxStruct.pick(["Invalidation"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchInvalidation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getInvalidationForDistributionTenantOperation = () =>
  ({
    name: "GetInvalidationForDistributionTenant",
    method: "GET",
    path: "/2020-05-31/distribution-tenant/:DistributionTenantId/invalidation/:Id",
    requestFields: {
      params: Schemas.GetInvalidationForDistributionTenantRequest.mapFields(
        FxStruct.pick(["DistributionTenantId", "Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetInvalidationForDistributionTenantRequest,
    output: AwsXml.awsRestXmlPayload(
      "Invalidation",
      "Invalidation",
      Schemas.GetInvalidationForDistributionTenantResult.mapFields(
        FxStruct.pick(["Invalidation"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorNoSuchInvalidation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getKeyGroupOperation = () =>
  ({
    name: "GetKeyGroup",
    method: "GET",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: Schemas.GetKeyGroupRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetKeyGroupRequest,
    output: Schemas.GetKeyGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            Schemas.GetKeyGroupResult.mapFields(FxStruct.pick(["KeyGroup"])),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetKeyGroupResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorNoSuchResource],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getKeyGroupConfigOperation = () =>
  ({
    name: "GetKeyGroupConfig",
    method: "GET",
    path: "/2020-05-31/key-group/:Id/config",
    requestFields: {
      params: Schemas.GetKeyGroupConfigRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetKeyGroupConfigRequest,
    output: Schemas.GetKeyGroupConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyGroupConfig",
            "KeyGroupConfig",
            Schemas.GetKeyGroupConfigResult.mapFields(
              FxStruct.pick(["KeyGroupConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetKeyGroupConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyGroupConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorNoSuchResource],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getManagedCertificateDetailsOperation = () =>
  ({
    name: "GetManagedCertificateDetails",
    method: "GET",
    path: "/2020-05-31/managed-certificate/:Identifier",
    requestFields: {
      params: Schemas.GetManagedCertificateDetailsRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetManagedCertificateDetailsRequest,
    output: AwsXml.awsRestXmlPayload(
      "ManagedCertificateDetails",
      "ManagedCertificateDetails",
      Schemas.GetManagedCertificateDetailsResult.mapFields(
        FxStruct.pick(["ManagedCertificateDetails"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getMonitoringSubscriptionOperation = () =>
  ({
    name: "GetMonitoringSubscription",
    method: "GET",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: Schemas.GetMonitoringSubscriptionRequest.mapFields(
        FxStruct.pick(["DistributionId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetMonitoringSubscriptionRequest,
    output: AwsXml.awsRestXmlPayload(
      "MonitoringSubscription",
      "MonitoringSubscription",
      Schemas.GetMonitoringSubscriptionResult.mapFields(
        FxStruct.pick(["MonitoringSubscription"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchMonitoringSubscription,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginAccessControlOperation = () =>
  ({
    name: "GetOriginAccessControl",
    method: "GET",
    path: "/2020-05-31/origin-access-control/:Id",
    requestFields: {
      params: Schemas.GetOriginAccessControlRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetOriginAccessControlRequest,
    output: Schemas.GetOriginAccessControlResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            Schemas.GetOriginAccessControlResult.mapFields(
              FxStruct.pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetOriginAccessControlResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginAccessControl"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchOriginAccessControl,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginAccessControlConfigOperation = () =>
  ({
    name: "GetOriginAccessControlConfig",
    method: "GET",
    path: "/2020-05-31/origin-access-control/:Id/config",
    requestFields: {
      params: Schemas.GetOriginAccessControlConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetOriginAccessControlConfigRequest,
    output: Schemas.GetOriginAccessControlConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginAccessControlConfig",
            "OriginAccessControlConfig",
            Schemas.GetOriginAccessControlConfigResult.mapFields(
              FxStruct.pick(["OriginAccessControlConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetOriginAccessControlConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginAccessControlConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchOriginAccessControl,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginRequestPolicyOperation = () =>
  ({
    name: "GetOriginRequestPolicy",
    method: "GET",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: Schemas.GetOriginRequestPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetOriginRequestPolicyRequest,
    output: Schemas.GetOriginRequestPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            Schemas.GetOriginRequestPolicyResult.mapFields(
              FxStruct.pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetOriginRequestPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginRequestPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginRequestPolicyConfigOperation = () =>
  ({
    name: "GetOriginRequestPolicyConfig",
    method: "GET",
    path: "/2020-05-31/origin-request-policy/:Id/config",
    requestFields: {
      params: Schemas.GetOriginRequestPolicyConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetOriginRequestPolicyConfigRequest,
    output: Schemas.GetOriginRequestPolicyConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginRequestPolicyConfig",
            "OriginRequestPolicyConfig",
            Schemas.GetOriginRequestPolicyConfigResult.mapFields(
              FxStruct.pick(["OriginRequestPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetOriginRequestPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginRequestPolicyConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicKeyOperation = () =>
  ({
    name: "GetPublicKey",
    method: "GET",
    path: "/2020-05-31/public-key/:Id",
    requestFields: {
      params: Schemas.GetPublicKeyRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetPublicKeyRequest,
    output: Schemas.GetPublicKeyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            Schemas.GetPublicKeyResult.mapFields(FxStruct.pick(["PublicKey"])),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetPublicKeyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["PublicKey"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchPublicKey],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicKeyConfigOperation = () =>
  ({
    name: "GetPublicKeyConfig",
    method: "GET",
    path: "/2020-05-31/public-key/:Id/config",
    requestFields: {
      params: Schemas.GetPublicKeyConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetPublicKeyConfigRequest,
    output: Schemas.GetPublicKeyConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "PublicKeyConfig",
            "PublicKeyConfig",
            Schemas.GetPublicKeyConfigResult.mapFields(
              FxStruct.pick(["PublicKeyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetPublicKeyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["PublicKeyConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchPublicKey],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getRealtimeLogConfigOperation = () =>
  ({
    name: "GetRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/get-realtime-log-config",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.GetRealtimeLogConfigRequest.mapFields(
          FxStruct.pick(["ARN", "Name"]),
        ),
        Schemas.GetRealtimeLogConfigRequest.xmlFields(["ARN", "Name"]),
        {
          name: "GetRealtimeLogConfigRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetRealtimeLogConfigRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetRealtimeLogConfigResult",
      Schemas.GetRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/2020-05-31/get-resource-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.GetResourcePolicyRequest.mapFields(
          FxStruct.pick(["ResourceArn"]),
        ),
        Schemas.GetResourcePolicyRequest.xmlFields(["ResourceArn"]),
        {
          name: "GetResourcePolicyRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetResourcePolicyRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetResourcePolicyResult",
      Schemas.GetResourcePolicyResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getResponseHeadersPolicyOperation = () =>
  ({
    name: "GetResponseHeadersPolicy",
    method: "GET",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: Schemas.GetResponseHeadersPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetResponseHeadersPolicyRequest,
    output: Schemas.GetResponseHeadersPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            Schemas.GetResponseHeadersPolicyResult.mapFields(
              FxStruct.pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetResponseHeadersPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ResponseHeadersPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getResponseHeadersPolicyConfigOperation = () =>
  ({
    name: "GetResponseHeadersPolicyConfig",
    method: "GET",
    path: "/2020-05-31/response-headers-policy/:Id/config",
    requestFields: {
      params: Schemas.GetResponseHeadersPolicyConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetResponseHeadersPolicyConfigRequest,
    output: Schemas.GetResponseHeadersPolicyConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ResponseHeadersPolicyConfig",
            "ResponseHeadersPolicyConfig",
            Schemas.GetResponseHeadersPolicyConfigResult.mapFields(
              FxStruct.pick(["ResponseHeadersPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetResponseHeadersPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ResponseHeadersPolicyConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getStreamingDistributionOperation = () =>
  ({
    name: "GetStreamingDistribution",
    method: "GET",
    path: "/2020-05-31/streaming-distribution/:Id",
    requestFields: {
      params: Schemas.GetStreamingDistributionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetStreamingDistributionRequest,
    output: Schemas.GetStreamingDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            Schemas.GetStreamingDistributionResult.mapFields(
              FxStruct.pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetStreamingDistributionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["StreamingDistribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchStreamingDistribution,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getStreamingDistributionConfigOperation = () =>
  ({
    name: "GetStreamingDistributionConfig",
    method: "GET",
    path: "/2020-05-31/streaming-distribution/:Id/config",
    requestFields: {
      params: Schemas.GetStreamingDistributionConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetStreamingDistributionConfigRequest,
    output: Schemas.GetStreamingDistributionConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "StreamingDistributionConfig",
            "StreamingDistributionConfig",
            Schemas.GetStreamingDistributionConfigResult.mapFields(
              FxStruct.pick(["StreamingDistributionConfig"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetStreamingDistributionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["StreamingDistributionConfig"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchStreamingDistribution,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getTrustStoreOperation = () =>
  ({
    name: "GetTrustStore",
    method: "GET",
    path: "/2020-05-31/trust-store/:Identifier",
    requestFields: {
      params: Schemas.GetTrustStoreRequest.mapFields(
        FxStruct.pick(["Identifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetTrustStoreRequest,
    output: Schemas.GetTrustStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            Schemas.GetTrustStoreResult.mapFields(
              FxStruct.pick(["TrustStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetTrustStoreResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["TrustStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getVpcOriginOperation = () =>
  ({
    name: "GetVpcOrigin",
    method: "GET",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: Schemas.GetVpcOriginRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetVpcOriginRequest,
    output: Schemas.GetVpcOriginResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            Schemas.GetVpcOriginResult.mapFields(FxStruct.pick(["VpcOrigin"])),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.GetVpcOriginResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["VpcOrigin"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAnycastIpListsOperation = () =>
  ({
    name: "ListAnycastIpLists",
    method: "GET",
    path: "/2020-05-31/anycast-ip-list",
    requestFields: {
      query: Schemas.ListAnycastIpListsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListAnycastIpListsRequest,
    output: AwsXml.awsRestXmlPayload(
      "AnycastIpListCollection",
      "AnycastIpLists",
      Schemas.ListAnycastIpListsResult.mapFields(
        FxStruct.pick(["AnycastIpLists"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listCachePoliciesOperation = () =>
  ({
    name: "ListCachePolicies",
    method: "GET",
    path: "/2020-05-31/cache-policy",
    requestFields: {
      query: Schemas.ListCachePoliciesRequest.mapFields(
        FxStruct.pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListCachePoliciesRequest,
    output: AwsXml.awsRestXmlPayload(
      "CachePolicyList",
      "CachePolicyList",
      Schemas.ListCachePoliciesResult.mapFields(
        FxStruct.pick(["CachePolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchCachePolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listCloudFrontOriginAccessIdentitiesOperation = () =>
  ({
    name: "ListCloudFrontOriginAccessIdentities",
    method: "GET",
    path: "/2020-05-31/origin-access-identity/cloudfront",
    pagination: {
      inputToken: "Marker",
      outputToken: "CloudFrontOriginAccessIdentityList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListCloudFrontOriginAccessIdentitiesRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListCloudFrontOriginAccessIdentitiesRequest,
    output: AwsXml.awsRestXmlPayload(
      "CloudFrontOriginAccessIdentityList",
      "CloudFrontOriginAccessIdentityList",
      Schemas.ListCloudFrontOriginAccessIdentitiesResult.mapFields(
        FxStruct.pick(["CloudFrontOriginAccessIdentityList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listConflictingAliasesOperation = () =>
  ({
    name: "ListConflictingAliases",
    method: "GET",
    path: "/2020-05-31/conflicting-alias",
    requestFields: {
      query: Schemas.ListConflictingAliasesRequest.mapFields(
        FxStruct.pick(["Alias", "DistributionId", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListConflictingAliasesRequest,
    output: AwsXml.awsRestXmlPayload(
      "ConflictingAliasesList",
      "ConflictingAliasesList",
      Schemas.ListConflictingAliasesResult.mapFields(
        FxStruct.pick(["ConflictingAliasesList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listConnectionFunctionsOperation = () =>
  ({
    name: "ListConnectionFunctions",
    method: "POST",
    path: "/2020-05-31/connection-functions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListConnectionFunctionsRequest.mapFields(
          FxStruct.pick(["Stage", "Marker", "MaxItems"]),
        ),
        Schemas.ListConnectionFunctionsRequest.xmlFields([
          "Stage",
          "Marker",
          "MaxItems",
        ]),
        {
          name: "ListConnectionFunctionsRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListConnectionFunctionsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListConnectionFunctionsResult",
      Schemas.ListConnectionFunctionsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listConnectionGroupsOperation = () =>
  ({
    name: "ListConnectionGroups",
    method: "POST",
    path: "/2020-05-31/connection-groups",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListConnectionGroupsRequest.mapFields(
          FxStruct.pick(["AssociationFilter", "Marker", "MaxItems"]),
        ),
        Schemas.ListConnectionGroupsRequest.xmlFields([
          "AssociationFilter",
          "Marker",
          "MaxItems",
        ]),
        {
          name: "ListConnectionGroupsRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListConnectionGroupsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListConnectionGroupsResult",
      Schemas.ListConnectionGroupsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listContinuousDeploymentPoliciesOperation = () =>
  ({
    name: "ListContinuousDeploymentPolicies",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy",
    requestFields: {
      query: Schemas.ListContinuousDeploymentPoliciesRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListContinuousDeploymentPoliciesRequest,
    output: AwsXml.awsRestXmlPayload(
      "ContinuousDeploymentPolicyList",
      "ContinuousDeploymentPolicyList",
      Schemas.ListContinuousDeploymentPoliciesResult.mapFields(
        FxStruct.pick(["ContinuousDeploymentPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionTenantsOperation = () =>
  ({
    name: "ListDistributionTenants",
    method: "POST",
    path: "/2020-05-31/distribution-tenants",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListDistributionTenantsRequest.mapFields(
          FxStruct.pick(["AssociationFilter", "Marker", "MaxItems"]),
        ),
        Schemas.ListDistributionTenantsRequest.xmlFields([
          "AssociationFilter",
          "Marker",
          "MaxItems",
        ]),
        {
          name: "ListDistributionTenantsRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionTenantsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListDistributionTenantsResult",
      Schemas.ListDistributionTenantsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionTenantsByCustomizationOperation = () =>
  ({
    name: "ListDistributionTenantsByCustomization",
    method: "POST",
    path: "/2020-05-31/distribution-tenants-by-customization",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListDistributionTenantsByCustomizationRequest.mapFields(
          FxStruct.pick(["Marker", "MaxItems", "WebACLArn", "CertificateArn"]),
        ),
        Schemas.ListDistributionTenantsByCustomizationRequest.xmlFields([
          "Marker",
          "MaxItems",
          "WebACLArn",
          "CertificateArn",
        ]),
        {
          name: "ListDistributionTenantsByCustomizationRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionTenantsByCustomizationRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListDistributionTenantsByCustomizationResult",
      Schemas.ListDistributionTenantsByCustomizationResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsOperation = () =>
  ({
    name: "ListDistributions",
    method: "GET",
    path: "/2020-05-31/distribution",
    pagination: {
      inputToken: "Marker",
      outputToken: "DistributionList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListDistributionsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByAnycastIpListIdOperation = () =>
  ({
    name: "ListDistributionsByAnycastIpListId",
    method: "GET",
    path: "/2020-05-31/distributionsByAnycastIpListId/:AnycastIpListId",
    requestFields: {
      params: Schemas.ListDistributionsByAnycastIpListIdRequest.mapFields(
        FxStruct.pick(["AnycastIpListId"]),
      ),
      query: Schemas.ListDistributionsByAnycastIpListIdRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByAnycastIpListIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByAnycastIpListIdResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByCachePolicyIdOperation = () =>
  ({
    name: "ListDistributionsByCachePolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByCachePolicyId/:CachePolicyId",
    requestFields: {
      params: Schemas.ListDistributionsByCachePolicyIdRequest.mapFields(
        FxStruct.pick(["CachePolicyId"]),
      ),
      query: Schemas.ListDistributionsByCachePolicyIdRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByCachePolicyIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      Schemas.ListDistributionsByCachePolicyIdResult.mapFields(
        FxStruct.pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchCachePolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByConnectionFunctionOperation = () =>
  ({
    name: "ListDistributionsByConnectionFunction",
    method: "GET",
    path: "/2020-05-31/distributionsByConnectionFunction",
    pagination: {
      inputToken: "Marker",
      outputToken: "DistributionList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListDistributionsByConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems", "ConnectionFunctionIdentifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByConnectionFunctionRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByConnectionFunctionResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByConnectionModeOperation = () =>
  ({
    name: "ListDistributionsByConnectionMode",
    method: "GET",
    path: "/2020-05-31/distributionsByConnectionMode/:ConnectionMode",
    pagination: {
      inputToken: "Marker",
      outputToken: "DistributionList.NextMarker",
    },
    requestFields: {
      params: Schemas.ListDistributionsByConnectionModeRequest.mapFields(
        FxStruct.pick(["ConnectionMode"]),
      ),
      query: Schemas.ListDistributionsByConnectionModeRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByConnectionModeRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByConnectionModeResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByKeyGroupOperation = () =>
  ({
    name: "ListDistributionsByKeyGroup",
    method: "GET",
    path: "/2020-05-31/distributionsByKeyGroupId/:KeyGroupId",
    requestFields: {
      params: Schemas.ListDistributionsByKeyGroupRequest.mapFields(
        FxStruct.pick(["KeyGroupId"]),
      ),
      query: Schemas.ListDistributionsByKeyGroupRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByKeyGroupRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      Schemas.ListDistributionsByKeyGroupResult.mapFields(
        FxStruct.pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorNoSuchResource],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByOriginRequestPolicyIdOperation = () =>
  ({
    name: "ListDistributionsByOriginRequestPolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId",
    requestFields: {
      params: Schemas.ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
        FxStruct.pick(["OriginRequestPolicyId"]),
      ),
      query: Schemas.ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByOriginRequestPolicyIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      Schemas.ListDistributionsByOriginRequestPolicyIdResult.mapFields(
        FxStruct.pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByOwnedResourceOperation = () =>
  ({
    name: "ListDistributionsByOwnedResource",
    method: "GET",
    path: "/2020-05-31/distributionsByOwnedResource/:ResourceArn",
    requestFields: {
      params: Schemas.ListDistributionsByOwnedResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.ListDistributionsByOwnedResourceRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByOwnedResourceRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdOwnerList",
      "DistributionList",
      Schemas.ListDistributionsByOwnedResourceResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByRealtimeLogConfigOperation = () =>
  ({
    name: "ListDistributionsByRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/distributionsByRealtimeLogConfig",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListDistributionsByRealtimeLogConfigRequest.mapFields(
          FxStruct.pick([
            "RealtimeLogConfigArn",
            "Marker",
            "MaxItems",
            "RealtimeLogConfigName",
          ]),
        ),
        Schemas.ListDistributionsByRealtimeLogConfigRequest.xmlFields([
          "RealtimeLogConfigArn",
          "Marker",
          "MaxItems",
          "RealtimeLogConfigName",
        ]),
        {
          name: "ListDistributionsByRealtimeLogConfigRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByRealtimeLogConfigRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByRealtimeLogConfigResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByResponseHeadersPolicyIdOperation = () =>
  ({
    name: "ListDistributionsByResponseHeadersPolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId",
    requestFields: {
      params:
        Schemas.ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
          FxStruct.pick(["ResponseHeadersPolicyId"]),
        ),
      query:
        Schemas.ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
          FxStruct.pick(["Marker", "MaxItems"]),
        ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByResponseHeadersPolicyIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      Schemas.ListDistributionsByResponseHeadersPolicyIdResult.mapFields(
        FxStruct.pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByTrustStoreOperation = () =>
  ({
    name: "ListDistributionsByTrustStore",
    method: "GET",
    path: "/2020-05-31/distributionsByTrustStore",
    pagination: {
      inputToken: "Marker",
      outputToken: "DistributionList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListDistributionsByTrustStoreRequest.mapFields(
        FxStruct.pick(["TrustStoreIdentifier", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByTrustStoreRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByTrustStoreResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByVpcOriginIdOperation = () =>
  ({
    name: "ListDistributionsByVpcOriginId",
    method: "GET",
    path: "/2020-05-31/distributionsByVpcOriginId/:VpcOriginId",
    requestFields: {
      params: Schemas.ListDistributionsByVpcOriginIdRequest.mapFields(
        FxStruct.pick(["VpcOriginId"]),
      ),
      query: Schemas.ListDistributionsByVpcOriginIdRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByVpcOriginIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      Schemas.ListDistributionsByVpcOriginIdResult.mapFields(
        FxStruct.pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByWebACLIdOperation = () =>
  ({
    name: "ListDistributionsByWebACLId",
    method: "GET",
    path: "/2020-05-31/distributionsByWebACLId/:WebACLId",
    requestFields: {
      params: Schemas.ListDistributionsByWebACLIdRequest.mapFields(
        FxStruct.pick(["WebACLId"]),
      ),
      query: Schemas.ListDistributionsByWebACLIdRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDistributionsByWebACLIdRequest,
    output: AwsXml.awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      Schemas.ListDistributionsByWebACLIdResult.mapFields(
        FxStruct.pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorInvalidWebACLId],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listDomainConflictsOperation = () =>
  ({
    name: "ListDomainConflicts",
    method: "POST",
    path: "/2020-05-31/domain-conflicts",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListDomainConflictsRequest.mapFields(
          FxStruct.pick([
            "DomainControlValidationResource",
            "MaxItems",
            "Marker",
            "Domain",
          ]),
        ),
        Schemas.ListDomainConflictsRequest.xmlFields([
          "DomainControlValidationResource",
          "MaxItems",
          "Marker",
          "Domain",
        ]),
        {
          name: "ListDomainConflictsRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListDomainConflictsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListDomainConflictsResult",
      Schemas.ListDomainConflictsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listFieldLevelEncryptionConfigsOperation = () =>
  ({
    name: "ListFieldLevelEncryptionConfigs",
    method: "GET",
    path: "/2020-05-31/field-level-encryption",
    requestFields: {
      query: Schemas.ListFieldLevelEncryptionConfigsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListFieldLevelEncryptionConfigsRequest,
    output: AwsXml.awsRestXmlPayload(
      "FieldLevelEncryptionList",
      "FieldLevelEncryptionList",
      Schemas.ListFieldLevelEncryptionConfigsResult.mapFields(
        FxStruct.pick(["FieldLevelEncryptionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listFieldLevelEncryptionProfilesOperation = () =>
  ({
    name: "ListFieldLevelEncryptionProfiles",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile",
    requestFields: {
      query: Schemas.ListFieldLevelEncryptionProfilesRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListFieldLevelEncryptionProfilesRequest,
    output: AwsXml.awsRestXmlPayload(
      "FieldLevelEncryptionProfileList",
      "FieldLevelEncryptionProfileList",
      Schemas.ListFieldLevelEncryptionProfilesResult.mapFields(
        FxStruct.pick(["FieldLevelEncryptionProfileList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listFunctionsOperation = () =>
  ({
    name: "ListFunctions",
    method: "GET",
    path: "/2020-05-31/function",
    requestFields: {
      query: Schemas.ListFunctionsRequest.mapFields(
        FxStruct.pick(["Stage", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListFunctionsRequest,
    output: AwsXml.awsRestXmlPayload(
      "FunctionList",
      "FunctionList",
      Schemas.ListFunctionsResult.mapFields(FxStruct.pick(["FunctionList"])),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listInvalidationsOperation = () =>
  ({
    name: "ListInvalidations",
    method: "GET",
    path: "/2020-05-31/distribution/:DistributionId/invalidation",
    pagination: {
      inputToken: "Marker",
      outputToken: "InvalidationList.NextMarker",
    },
    requestFields: {
      params: Schemas.ListInvalidationsRequest.mapFields(
        FxStruct.pick(["DistributionId"]),
      ),
      query: Schemas.ListInvalidationsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListInvalidationsRequest,
    output: AwsXml.awsRestXmlPayload(
      "InvalidationList",
      "InvalidationList",
      Schemas.ListInvalidationsResult.mapFields(
        FxStruct.pick(["InvalidationList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchDistribution,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listInvalidationsForDistributionTenantOperation = () =>
  ({
    name: "ListInvalidationsForDistributionTenant",
    method: "GET",
    path: "/2020-05-31/distribution-tenant/:Id/invalidation",
    pagination: {
      inputToken: "Marker",
      outputToken: "InvalidationList.NextMarker",
    },
    requestFields: {
      params: Schemas.ListInvalidationsForDistributionTenantRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      query: Schemas.ListInvalidationsForDistributionTenantRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListInvalidationsForDistributionTenantRequest,
    output: AwsXml.awsRestXmlPayload(
      "InvalidationList",
      "InvalidationList",
      Schemas.ListInvalidationsForDistributionTenantResult.mapFields(
        FxStruct.pick(["InvalidationList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listKeyGroupsOperation = () =>
  ({
    name: "ListKeyGroups",
    method: "GET",
    path: "/2020-05-31/key-group",
    requestFields: {
      query: Schemas.ListKeyGroupsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListKeyGroupsRequest,
    output: AwsXml.awsRestXmlPayload(
      "KeyGroupList",
      "KeyGroupList",
      Schemas.ListKeyGroupsResult.mapFields(FxStruct.pick(["KeyGroupList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listKeyValueStoresOperation = () =>
  ({
    name: "ListKeyValueStores",
    method: "GET",
    path: "/2020-05-31/key-value-store",
    pagination: {
      inputToken: "Marker",
      outputToken: "KeyValueStoreList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListKeyValueStoresRequest.mapFields(
        FxStruct.pick(["Status", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListKeyValueStoresRequest,
    output: AwsXml.awsRestXmlPayload(
      "KeyValueStoreList",
      "KeyValueStoreList",
      Schemas.ListKeyValueStoresResult.mapFields(
        FxStruct.pick(["KeyValueStoreList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listOriginAccessControlsOperation = () =>
  ({
    name: "ListOriginAccessControls",
    method: "GET",
    path: "/2020-05-31/origin-access-control",
    pagination: {
      inputToken: "Marker",
      outputToken: "OriginAccessControlList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListOriginAccessControlsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListOriginAccessControlsRequest,
    output: AwsXml.awsRestXmlPayload(
      "OriginAccessControlList",
      "OriginAccessControlList",
      Schemas.ListOriginAccessControlsResult.mapFields(
        FxStruct.pick(["OriginAccessControlList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listOriginRequestPoliciesOperation = () =>
  ({
    name: "ListOriginRequestPolicies",
    method: "GET",
    path: "/2020-05-31/origin-request-policy",
    requestFields: {
      query: Schemas.ListOriginRequestPoliciesRequest.mapFields(
        FxStruct.pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListOriginRequestPoliciesRequest,
    output: AwsXml.awsRestXmlPayload(
      "OriginRequestPolicyList",
      "OriginRequestPolicyList",
      Schemas.ListOriginRequestPoliciesResult.mapFields(
        FxStruct.pick(["OriginRequestPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listPublicKeysOperation = () =>
  ({
    name: "ListPublicKeys",
    method: "GET",
    path: "/2020-05-31/public-key",
    pagination: {
      inputToken: "Marker",
      outputToken: "PublicKeyList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListPublicKeysRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListPublicKeysRequest,
    output: AwsXml.awsRestXmlPayload(
      "PublicKeyList",
      "PublicKeyList",
      Schemas.ListPublicKeysResult.mapFields(FxStruct.pick(["PublicKeyList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listRealtimeLogConfigsOperation = () =>
  ({
    name: "ListRealtimeLogConfigs",
    method: "GET",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      query: Schemas.ListRealtimeLogConfigsRequest.mapFields(
        FxStruct.pick(["MaxItems", "Marker"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListRealtimeLogConfigsRequest,
    output: AwsXml.awsRestXmlPayload(
      "RealtimeLogConfigs",
      "RealtimeLogConfigs",
      Schemas.ListRealtimeLogConfigsResult.mapFields(
        FxStruct.pick(["RealtimeLogConfigs"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listResponseHeadersPoliciesOperation = () =>
  ({
    name: "ListResponseHeadersPolicies",
    method: "GET",
    path: "/2020-05-31/response-headers-policy",
    requestFields: {
      query: Schemas.ListResponseHeadersPoliciesRequest.mapFields(
        FxStruct.pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListResponseHeadersPoliciesRequest,
    output: AwsXml.awsRestXmlPayload(
      "ResponseHeadersPolicyList",
      "ResponseHeadersPolicyList",
      Schemas.ListResponseHeadersPoliciesResult.mapFields(
        FxStruct.pick(["ResponseHeadersPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listStreamingDistributionsOperation = () =>
  ({
    name: "ListStreamingDistributions",
    method: "GET",
    path: "/2020-05-31/streaming-distribution",
    pagination: {
      inputToken: "Marker",
      outputToken: "StreamingDistributionList.NextMarker",
    },
    requestFields: {
      query: Schemas.ListStreamingDistributionsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListStreamingDistributionsRequest,
    output: AwsXml.awsRestXmlPayload(
      "StreamingDistributionList",
      "StreamingDistributionList",
      Schemas.ListStreamingDistributionsResult.mapFields(
        FxStruct.pick(["StreamingDistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["Resource"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListTagsForResourceRequest,
    output: AwsXml.awsRestXmlPayload(
      "Tags",
      "Tags",
      Schemas.ListTagsForResourceResult.mapFields(FxStruct.pick(["Tags"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrustStoresOperation = () =>
  ({
    name: "ListTrustStores",
    method: "POST",
    path: "/2020-05-31/trust-stores",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListTrustStoresRequest.mapFields(
          FxStruct.pick(["Marker", "MaxItems"]),
        ),
        Schemas.ListTrustStoresRequest.xmlFields(["Marker", "MaxItems"]),
        {
          name: "ListTrustStoresRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListTrustStoresRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrustStoresResult",
      Schemas.ListTrustStoresResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listVpcOriginsOperation = () =>
  ({
    name: "ListVpcOrigins",
    method: "GET",
    path: "/2020-05-31/vpc-origin",
    requestFields: {
      query: Schemas.ListVpcOriginsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListVpcOriginsRequest,
    output: AwsXml.awsRestXmlPayload(
      "VpcOriginList",
      "VpcOriginList",
      Schemas.ListVpcOriginsResult.mapFields(FxStruct.pick(["VpcOriginList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const publishConnectionFunctionOperation = () =>
  ({
    name: "PublishConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function/:Id/publish",
    requestFields: {
      params: Schemas.PublishConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.PublishConnectionFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.PublishConnectionFunctionRequest,
    output: AwsXml.awsRestXmlPayload(
      "ConnectionFunctionSummary",
      "ConnectionFunctionSummary",
      Schemas.PublishConnectionFunctionResult.mapFields(
        FxStruct.pick(["ConnectionFunctionSummary"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const publishFunctionOperation = () =>
  ({
    name: "PublishFunction",
    method: "POST",
    path: "/2020-05-31/function/:Name/publish",
    requestFields: {
      params: Schemas.PublishFunctionRequest.mapFields(FxStruct.pick(["Name"])),
      headers: Schemas.PublishFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.PublishFunctionRequest,
    output: AwsXml.awsRestXmlPayload(
      "FunctionSummary",
      "FunctionSummary",
      Schemas.PublishFunctionResult.mapFields(
        FxStruct.pick(["FunctionSummary"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/2020-05-31/put-resource-policy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutResourcePolicyRequest.mapFields(
          FxStruct.pick(["ResourceArn", "PolicyDocument"]),
        ),
        Schemas.PutResourcePolicyRequest.xmlFields([
          "ResourceArn",
          "PolicyDocument",
        ]),
        {
          name: "PutResourcePolicyRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.PutResourcePolicyRequest,
    output: AwsXml.awsRestXmlDocument(
      "PutResourcePolicyResult",
      Schemas.PutResourcePolicyResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["Resource"])),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.TagResourceRequest.mapFields(FxStruct.pick(["Tags"])),
        Schemas.TagResourceRequest.fields.Tags,
        {
          name: "Tags",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.Tags,
      ),
    },
    restXml: {
      query: {
        Operation: "Tag",
      },
      successBody: "empty",
      status: 204,
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const testConnectionFunctionOperation = () =>
  ({
    name: "TestConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function/:Id/test",
    requestFields: {
      params: Schemas.TestConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.TestConnectionFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.TestConnectionFunctionRequest.mapFields(
          FxStruct.pick(["ConnectionObject", "Stage"]),
        ),
        Schemas.TestConnectionFunctionRequest.xmlFields([
          "ConnectionObject",
          "Stage",
        ]),
        {
          name: "TestConnectionFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.TestConnectionFunctionRequest,
    output: AwsXml.awsRestXmlPayload(
      "ConnectionFunctionTestResult",
      "ConnectionFunctionTestResult",
      Schemas.TestConnectionFunctionResult.mapFields(
        FxStruct.pick(["ConnectionFunctionTestResult"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTestFunctionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const testFunctionOperation = () =>
  ({
    name: "TestFunction",
    method: "POST",
    path: "/2020-05-31/function/:Name/test",
    requestFields: {
      params: Schemas.TestFunctionRequest.mapFields(FxStruct.pick(["Name"])),
      headers: Schemas.TestFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.TestFunctionRequest.mapFields(
          FxStruct.pick(["Stage", "EventObject"]),
        ),
        Schemas.TestFunctionRequest.xmlFields(["Stage", "EventObject"]),
        {
          name: "TestFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.TestFunctionRequest,
    output: AwsXml.awsRestXmlPayload(
      "TestResult",
      "TestResult",
      Schemas.TestFunctionResult.mapFields(FxStruct.pick(["TestResult"])),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorTestFunctionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["Resource"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["TagKeys"])),
        Schemas.UntagResourceRequest.fields.TagKeys,
        {
          name: "TagKeys",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.TagKeys,
      ),
    },
    restXml: {
      query: {
        Operation: "Untag",
      },
      successBody: "empty",
      status: 204,
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateAnycastIpListOperation = () =>
  ({
    name: "UpdateAnycastIpList",
    method: "PUT",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: Schemas.UpdateAnycastIpListRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateAnycastIpListRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateAnycastIpListRequest.mapFields(
          FxStruct.pick(["IpAddressType", "IpamCidrConfigs"]),
        ),
        Schemas.UpdateAnycastIpListRequest.xmlFields([
          "IpAddressType",
          "IpamCidrConfigs",
        ]),
        {
          name: "UpdateAnycastIpListRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateAnycastIpListRequest,
    output: Schemas.UpdateAnycastIpListResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            Schemas.UpdateAnycastIpListResult.mapFields(
              FxStruct.pick(["AnycastIpList"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateAnycastIpListResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["AnycastIpList"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateCachePolicyOperation = () =>
  ({
    name: "UpdateCachePolicy",
    method: "PUT",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: Schemas.UpdateCachePolicyRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.UpdateCachePolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateCachePolicyRequest.mapFields(
          FxStruct.pick(["CachePolicyConfig"]),
        ),
        Schemas.UpdateCachePolicyRequest.fields.CachePolicyConfig,
        {
          name: "CachePolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.CachePolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateCachePolicyRequest,
    output: Schemas.UpdateCachePolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            Schemas.UpdateCachePolicyResult.mapFields(
              FxStruct.pick(["CachePolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateCachePolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CachePolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCachePolicyAlreadyExists,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTooManyCookiesInCachePolicy,
      cloudFrontErrorTooManyHeadersInCachePolicy,
      cloudFrontErrorTooManyQueryStringsInCachePolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "UpdateCloudFrontOriginAccessIdentity",
    method: "PUT",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
    requestFields: {
      params: Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
          FxStruct.pick(["CloudFrontOriginAccessIdentityConfig"]),
        ),
        Schemas.UpdateCloudFrontOriginAccessIdentityRequest.fields
          .CloudFrontOriginAccessIdentityConfig,
        {
          name: "CloudFrontOriginAccessIdentityConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.CloudFrontOriginAccessIdentityConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateCloudFrontOriginAccessIdentityRequest,
    output: Schemas.UpdateCloudFrontOriginAccessIdentityResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            Schemas.UpdateCloudFrontOriginAccessIdentityResult.mapFields(
              FxStruct.pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateConnectionFunctionOperation = () =>
  ({
    name: "UpdateConnectionFunction",
    method: "PUT",
    path: "/2020-05-31/connection-function/:Id",
    requestFields: {
      params: Schemas.UpdateConnectionFunctionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateConnectionFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateConnectionFunctionRequest.mapFields(
          FxStruct.pick(["ConnectionFunctionConfig", "ConnectionFunctionCode"]),
        ),
        Schemas.UpdateConnectionFunctionRequest.xmlFields([
          "ConnectionFunctionConfig",
          "ConnectionFunctionCode",
        ]),
        {
          name: "UpdateConnectionFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateConnectionFunctionRequest,
    output: Schemas.UpdateConnectionFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            Schemas.UpdateConnectionFunctionResult.mapFields(
              FxStruct.pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateConnectionFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionFunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorEntitySizeLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateConnectionGroupOperation = () =>
  ({
    name: "UpdateConnectionGroup",
    method: "PUT",
    path: "/2020-05-31/connection-group/:Id",
    requestFields: {
      params: Schemas.UpdateConnectionGroupRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateConnectionGroupRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateConnectionGroupRequest.mapFields(
          FxStruct.pick(["Ipv6Enabled", "AnycastIpListId", "Enabled"]),
        ),
        Schemas.UpdateConnectionGroupRequest.xmlFields([
          "Ipv6Enabled",
          "AnycastIpListId",
          "Enabled",
        ]),
        {
          name: "UpdateConnectionGroupRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateConnectionGroupRequest,
    output: Schemas.UpdateConnectionGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            Schemas.UpdateConnectionGroupResult.mapFields(
              FxStruct.pick(["ConnectionGroup"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateConnectionGroupResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ConnectionGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateContinuousDeploymentPolicyOperation = () =>
  ({
    name: "UpdateContinuousDeploymentPolicy",
    method: "PUT",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
          FxStruct.pick(["ContinuousDeploymentPolicyConfig"]),
        ),
        Schemas.UpdateContinuousDeploymentPolicyRequest.fields
          .ContinuousDeploymentPolicyConfig,
        {
          name: "ContinuousDeploymentPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.ContinuousDeploymentPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateContinuousDeploymentPolicyRequest,
    output: Schemas.UpdateContinuousDeploymentPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            Schemas.UpdateContinuousDeploymentPolicyResult.mapFields(
              FxStruct.pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateContinuousDeploymentPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ContinuousDeploymentPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorStagingDistributionInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionOperation = () =>
  ({
    name: "UpdateDistribution",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/config",
    requestFields: {
      params: Schemas.UpdateDistributionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateDistributionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateDistributionRequest.mapFields(
          FxStruct.pick(["DistributionConfig"]),
        ),
        Schemas.UpdateDistributionRequest.fields.DistributionConfig,
        {
          name: "DistributionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.DistributionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateDistributionRequest,
    output: Schemas.UpdateDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.UpdateDistributionResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateDistributionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorContinuousDeploymentPolicyInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
      cloudFrontErrorIllegalOriginAccessConfiguration,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidDefaultRootObject,
      cloudFrontErrorInvalidDomainNameForOriginAccessControl,
      cloudFrontErrorInvalidErrorCode,
      cloudFrontErrorInvalidForwardCookies,
      cloudFrontErrorInvalidFunctionAssociation,
      cloudFrontErrorInvalidGeoRestrictionParameter,
      cloudFrontErrorInvalidHeadersForS3Origin,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorInvalidLambdaFunctionAssociation,
      cloudFrontErrorInvalidLocationCode,
      cloudFrontErrorInvalidMinimumProtocolVersion,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidOriginKeepaliveTimeout,
      cloudFrontErrorInvalidOriginReadTimeout,
      cloudFrontErrorInvalidQueryStringParameters,
      cloudFrontErrorInvalidRelativePath,
      cloudFrontErrorInvalidRequiredProtocol,
      cloudFrontErrorInvalidResponseCode,
      cloudFrontErrorInvalidTTLOrder,
      cloudFrontErrorInvalidViewerCertificate,
      cloudFrontErrorInvalidWebACLId,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchOrigin,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorRealtimeLogConfigOwnerMismatch,
      cloudFrontErrorStagingDistributionInUse,
      cloudFrontErrorTooManyCacheBehaviors,
      cloudFrontErrorTooManyCertificates,
      cloudFrontErrorTooManyCookieNamesInWhiteList,
      cloudFrontErrorTooManyDistributionCNAMEs,
      cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
      cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy,
      cloudFrontErrorTooManyDistributionsWithFunctionAssociations,
      cloudFrontErrorTooManyDistributionsWithLambdaAssociations,
      cloudFrontErrorTooManyDistributionsWithSingleFunctionARN,
      cloudFrontErrorTooManyFunctionAssociations,
      cloudFrontErrorTooManyHeadersInForwardedValues,
      cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution,
      cloudFrontErrorTooManyLambdaFunctionAssociations,
      cloudFrontErrorTooManyOriginCustomHeaders,
      cloudFrontErrorTooManyOriginGroupsPerDistribution,
      cloudFrontErrorTooManyOrigins,
      cloudFrontErrorTooManyQueryStringParameters,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedKeyGroupDoesNotExist,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionTenantOperation = () =>
  ({
    name: "UpdateDistributionTenant",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id",
    requestFields: {
      params: Schemas.UpdateDistributionTenantRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateDistributionTenantRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateDistributionTenantRequest.mapFields(
          FxStruct.pick([
            "Domains",
            "Parameters",
            "Customizations",
            "ManagedCertificateRequest",
            "Enabled",
            "DistributionId",
            "ConnectionGroupId",
          ]),
        ),
        Schemas.UpdateDistributionTenantRequest.xmlFields([
          "Domains",
          "Parameters",
          "Customizations",
          "ManagedCertificateRequest",
          "Enabled",
          "DistributionId",
          "ConnectionGroupId",
        ]),
        {
          name: "UpdateDistributionTenantRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateDistributionTenantRequest,
    output: Schemas.UpdateDistributionTenantResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            Schemas.UpdateDistributionTenantResult.mapFields(
              FxStruct.pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateDistributionTenantResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["DistributionTenant"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidAssociation,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionWithStagingConfigOperation = () =>
  ({
    name: "UpdateDistributionWithStagingConfig",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/promote-staging-config",
    requestFields: {
      params: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      query: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
        FxStruct.pick(["StagingDistributionId"]),
      ),
      headers: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateDistributionWithStagingConfigRequest,
    output: Schemas.UpdateDistributionWithStagingConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "Distribution",
            "Distribution",
            Schemas.UpdateDistributionWithStagingConfigResult.mapFields(
              FxStruct.pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateDistributionWithStagingConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Distribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidDefaultRootObject,
      cloudFrontErrorInvalidErrorCode,
      cloudFrontErrorInvalidForwardCookies,
      cloudFrontErrorInvalidFunctionAssociation,
      cloudFrontErrorInvalidGeoRestrictionParameter,
      cloudFrontErrorInvalidHeadersForS3Origin,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorInvalidLambdaFunctionAssociation,
      cloudFrontErrorInvalidLocationCode,
      cloudFrontErrorInvalidMinimumProtocolVersion,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorInvalidOriginKeepaliveTimeout,
      cloudFrontErrorInvalidOriginReadTimeout,
      cloudFrontErrorInvalidQueryStringParameters,
      cloudFrontErrorInvalidRelativePath,
      cloudFrontErrorInvalidRequiredProtocol,
      cloudFrontErrorInvalidResponseCode,
      cloudFrontErrorInvalidTTLOrder,
      cloudFrontErrorInvalidViewerCertificate,
      cloudFrontErrorInvalidWebACLId,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchOrigin,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorRealtimeLogConfigOwnerMismatch,
      cloudFrontErrorTooManyCacheBehaviors,
      cloudFrontErrorTooManyCertificates,
      cloudFrontErrorTooManyCookieNamesInWhiteList,
      cloudFrontErrorTooManyDistributionCNAMEs,
      cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
      cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl,
      cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy,
      cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy,
      cloudFrontErrorTooManyDistributionsWithFunctionAssociations,
      cloudFrontErrorTooManyDistributionsWithLambdaAssociations,
      cloudFrontErrorTooManyDistributionsWithSingleFunctionARN,
      cloudFrontErrorTooManyFunctionAssociations,
      cloudFrontErrorTooManyHeadersInForwardedValues,
      cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution,
      cloudFrontErrorTooManyLambdaFunctionAssociations,
      cloudFrontErrorTooManyOriginCustomHeaders,
      cloudFrontErrorTooManyOriginGroupsPerDistribution,
      cloudFrontErrorTooManyOrigins,
      cloudFrontErrorTooManyQueryStringParameters,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedKeyGroupDoesNotExist,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateDomainAssociationOperation = () =>
  ({
    name: "UpdateDomainAssociation",
    method: "POST",
    path: "/2020-05-31/domain-association",
    requestFields: {
      headers: Schemas.UpdateDomainAssociationRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateDomainAssociationRequest.mapFields(
          FxStruct.pick(["TargetResource", "Domain"]),
        ),
        Schemas.UpdateDomainAssociationRequest.xmlFields([
          "TargetResource",
          "Domain",
        ]),
        {
          name: "UpdateDomainAssociationRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateDomainAssociationRequest,
    output: Schemas.UpdateDomainAssociationResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "UpdateDomainAssociationResult",
            Schemas.UpdateDomainAssociationResult.xmlFields([
              "ResourceId",
              "Domain",
            ]),
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateDomainAssociationResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ResourceId", "Domain"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "UpdateFieldLevelEncryptionConfig",
    method: "PUT",
    path: "/2020-05-31/field-level-encryption/:Id/config",
    requestFields: {
      params: Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
          FxStruct.pick(["FieldLevelEncryptionConfig"]),
        ),
        Schemas.UpdateFieldLevelEncryptionConfigRequest.fields
          .FieldLevelEncryptionConfig,
        {
          name: "FieldLevelEncryptionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.FieldLevelEncryptionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateFieldLevelEncryptionConfigRequest,
    output: Schemas.UpdateFieldLevelEncryptionConfigResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            Schemas.UpdateFieldLevelEncryptionConfigResult.mapFields(
              FxStruct.pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateFieldLevelEncryptionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryption"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorQueryArgProfileEmpty,
      cloudFrontErrorTooManyFieldLevelEncryptionContentTypeProfiles,
      cloudFrontErrorTooManyFieldLevelEncryptionQueryArgProfiles,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "UpdateFieldLevelEncryptionProfile",
    method: "PUT",
    path: "/2020-05-31/field-level-encryption-profile/:Id/config",
    requestFields: {
      params: Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
          FxStruct.pick(["FieldLevelEncryptionProfileConfig"]),
        ),
        Schemas.UpdateFieldLevelEncryptionProfileRequest.fields
          .FieldLevelEncryptionProfileConfig,
        {
          name: "FieldLevelEncryptionProfileConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.FieldLevelEncryptionProfileConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateFieldLevelEncryptionProfileRequest,
    output: Schemas.UpdateFieldLevelEncryptionProfileResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            Schemas.UpdateFieldLevelEncryptionProfileResult.mapFields(
              FxStruct.pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateFieldLevelEncryptionProfileResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FieldLevelEncryptionProfile"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorFieldLevelEncryptionProfileAlreadyExists,
      cloudFrontErrorFieldLevelEncryptionProfileSizeExceeded,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
      cloudFrontErrorNoSuchPublicKey,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTooManyFieldLevelEncryptionEncryptionEntities,
      cloudFrontErrorTooManyFieldLevelEncryptionFieldPatterns,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateFunctionOperation = () =>
  ({
    name: "UpdateFunction",
    method: "PUT",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: Schemas.UpdateFunctionRequest.mapFields(FxStruct.pick(["Name"])),
      headers: Schemas.UpdateFunctionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateFunctionRequest.mapFields(
          FxStruct.pick(["FunctionConfig", "FunctionCode"]),
        ),
        Schemas.UpdateFunctionRequest.xmlFields([
          "FunctionConfig",
          "FunctionCode",
        ]),
        {
          name: "UpdateFunctionRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateFunctionRequest,
    output: Schemas.UpdateFunctionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            Schemas.UpdateFunctionResult.mapFields(
              FxStruct.pick(["FunctionSummary"]),
            ),
            false,
          ),
          headers: {
            ettag: FxSchema.toCodecStringTree(
              Schemas.UpdateFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                ettag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["FunctionSummary"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "ettag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorFunctionSizeLimitExceeded,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateKeyGroupOperation = () =>
  ({
    name: "UpdateKeyGroup",
    method: "PUT",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: Schemas.UpdateKeyGroupRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.UpdateKeyGroupRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateKeyGroupRequest.mapFields(
          FxStruct.pick(["KeyGroupConfig"]),
        ),
        Schemas.UpdateKeyGroupRequest.fields.KeyGroupConfig,
        {
          name: "KeyGroupConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.KeyGroupConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateKeyGroupRequest,
    output: Schemas.UpdateKeyGroupResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            Schemas.UpdateKeyGroupResult.mapFields(FxStruct.pick(["KeyGroup"])),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateKeyGroupResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyGroup"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorKeyGroupAlreadyExists,
      cloudFrontErrorNoSuchResource,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTooManyPublicKeysInKeyGroup,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateKeyValueStoreOperation = () =>
  ({
    name: "UpdateKeyValueStore",
    method: "PUT",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: Schemas.UpdateKeyValueStoreRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.UpdateKeyValueStoreRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateKeyValueStoreRequest.mapFields(
          FxStruct.pick(["Comment"]),
        ),
        Schemas.UpdateKeyValueStoreRequest.xmlFields(["Comment"]),
        {
          name: "UpdateKeyValueStoreRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateKeyValueStoreRequest,
    output: Schemas.UpdateKeyValueStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            Schemas.UpdateKeyValueStoreResult.mapFields(
              FxStruct.pick(["KeyValueStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateKeyValueStoreResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["KeyValueStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateOriginAccessControlOperation = () =>
  ({
    name: "UpdateOriginAccessControl",
    method: "PUT",
    path: "/2020-05-31/origin-access-control/:Id/config",
    requestFields: {
      params: Schemas.UpdateOriginAccessControlRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateOriginAccessControlRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateOriginAccessControlRequest.mapFields(
          FxStruct.pick(["OriginAccessControlConfig"]),
        ),
        Schemas.UpdateOriginAccessControlRequest.fields
          .OriginAccessControlConfig,
        {
          name: "OriginAccessControlConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.OriginAccessControlConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateOriginAccessControlRequest,
    output: Schemas.UpdateOriginAccessControlResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            Schemas.UpdateOriginAccessControlResult.mapFields(
              FxStruct.pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateOriginAccessControlResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginAccessControl"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginAccessControl,
      cloudFrontErrorOriginAccessControlAlreadyExists,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateOriginRequestPolicyOperation = () =>
  ({
    name: "UpdateOriginRequestPolicy",
    method: "PUT",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: Schemas.UpdateOriginRequestPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateOriginRequestPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateOriginRequestPolicyRequest.mapFields(
          FxStruct.pick(["OriginRequestPolicyConfig"]),
        ),
        Schemas.UpdateOriginRequestPolicyRequest.fields
          .OriginRequestPolicyConfig,
        {
          name: "OriginRequestPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.OriginRequestPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateOriginRequestPolicyRequest,
    output: Schemas.UpdateOriginRequestPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            Schemas.UpdateOriginRequestPolicyResult.mapFields(
              FxStruct.pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateOriginRequestPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["OriginRequestPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorOriginRequestPolicyAlreadyExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTooManyCookiesInOriginRequestPolicy,
      cloudFrontErrorTooManyHeadersInOriginRequestPolicy,
      cloudFrontErrorTooManyQueryStringsInOriginRequestPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updatePublicKeyOperation = () =>
  ({
    name: "UpdatePublicKey",
    method: "PUT",
    path: "/2020-05-31/public-key/:Id/config",
    requestFields: {
      params: Schemas.UpdatePublicKeyRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.UpdatePublicKeyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdatePublicKeyRequest.mapFields(
          FxStruct.pick(["PublicKeyConfig"]),
        ),
        Schemas.UpdatePublicKeyRequest.fields.PublicKeyConfig,
        {
          name: "PublicKeyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.PublicKeyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdatePublicKeyRequest,
    output: Schemas.UpdatePublicKeyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            Schemas.UpdatePublicKeyResult.mapFields(
              FxStruct.pick(["PublicKey"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdatePublicKeyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["PublicKey"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotChangeImmutablePublicKeyFields,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchPublicKey,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateRealtimeLogConfigOperation = () =>
  ({
    name: "UpdateRealtimeLogConfig",
    method: "PUT",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateRealtimeLogConfigRequest.mapFields(
          FxStruct.pick(["Fields", "EndPoints", "ARN", "SamplingRate", "Name"]),
        ),
        Schemas.UpdateRealtimeLogConfigRequest.xmlFields([
          "Fields",
          "EndPoints",
          "ARN",
          "SamplingRate",
          "Name",
        ]),
        {
          name: "UpdateRealtimeLogConfigRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateRealtimeLogConfigRequest,
    output: AwsXml.awsRestXmlDocument(
      "UpdateRealtimeLogConfigResult",
      Schemas.UpdateRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateResponseHeadersPolicyOperation = () =>
  ({
    name: "UpdateResponseHeadersPolicy",
    method: "PUT",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
          FxStruct.pick(["ResponseHeadersPolicyConfig"]),
        ),
        Schemas.UpdateResponseHeadersPolicyRequest.fields
          .ResponseHeadersPolicyConfig,
        {
          name: "ResponseHeadersPolicyConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.ResponseHeadersPolicyConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateResponseHeadersPolicyRequest,
    output: Schemas.UpdateResponseHeadersPolicyResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            Schemas.UpdateResponseHeadersPolicyResult.mapFields(
              FxStruct.pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateResponseHeadersPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["ResponseHeadersPolicy"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResponseHeadersPolicyAlreadyExists,
      cloudFrontErrorTooLongCSPInResponseHeadersPolicy,
      cloudFrontErrorTooManyCustomHeadersInResponseHeadersPolicy,
      cloudFrontErrorTooManyRemoveHeadersInResponseHeadersPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateStreamingDistributionOperation = () =>
  ({
    name: "UpdateStreamingDistribution",
    method: "PUT",
    path: "/2020-05-31/streaming-distribution/:Id/config",
    requestFields: {
      params: Schemas.UpdateStreamingDistributionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      headers: Schemas.UpdateStreamingDistributionRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateStreamingDistributionRequest.mapFields(
          FxStruct.pick(["StreamingDistributionConfig"]),
        ),
        Schemas.UpdateStreamingDistributionRequest.fields
          .StreamingDistributionConfig,
        {
          name: "StreamingDistributionConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.StreamingDistributionConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateStreamingDistributionRequest,
    output: Schemas.UpdateStreamingDistributionResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            Schemas.UpdateStreamingDistributionResult.mapFields(
              FxStruct.pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateStreamingDistributionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["StreamingDistribution"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCNAMEAlreadyExists,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorInvalidOriginAccessControl,
      cloudFrontErrorInvalidOriginAccessIdentity,
      cloudFrontErrorMissingBody,
      cloudFrontErrorNoSuchStreamingDistribution,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorTooManyStreamingDistributionCNAMEs,
      cloudFrontErrorTooManyTrustedSigners,
      cloudFrontErrorTrustedSignerDoesNotExist,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrustStoreOperation = () =>
  ({
    name: "UpdateTrustStore",
    method: "PUT",
    path: "/2020-05-31/trust-store/:Id",
    requestFields: {
      params: Schemas.UpdateTrustStoreRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.UpdateTrustStoreRequest.mapFields(
        FxStruct.pick(["UseClientCertificateOCSPEndpoint", "IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateTrustStoreRequest.mapFields(
          FxStruct.pick(["CaCertificatesBundleSource"]),
        ),
        Schemas.UpdateTrustStoreRequest.fields.CaCertificatesBundleSource,
        {
          name: "CaCertificatesBundleSource",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.CaCertificatesBundleSource,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.UpdateTrustStoreRequest,
    output: Schemas.UpdateTrustStoreResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            Schemas.UpdateTrustStoreResult.mapFields(
              FxStruct.pick(["TrustStore"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateTrustStoreResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["TrustStore"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateVpcOriginOperation = () =>
  ({
    name: "UpdateVpcOrigin",
    method: "PUT",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: Schemas.UpdateVpcOriginRequest.mapFields(FxStruct.pick(["Id"])),
      headers: Schemas.UpdateVpcOriginRequest.mapFields(
        FxStruct.pick(["IfMatch"]),
      ).pipe(
        FxSchema.encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateVpcOriginRequest.mapFields(
          FxStruct.pick(["VpcOriginEndpointConfig"]),
        ),
        Schemas.UpdateVpcOriginRequest.fields.VpcOriginEndpointConfig,
        {
          name: "VpcOriginEndpointConfig",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
        (value) => value.VpcOriginEndpointConfig,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 202,
    },
    input: Schemas.UpdateVpcOriginRequest,
    output: Schemas.UpdateVpcOriginResult.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            Schemas.UpdateVpcOriginResult.mapFields(
              FxStruct.pick(["VpcOrigin"]),
            ),
            false,
          ),
          headers: {
            etag: FxSchema.toCodecStringTree(
              Schemas.UpdateVpcOriginResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["VpcOrigin"]),
            headers: FxStruct.renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotUpdateEntityWhileInUse,
      cloudFrontErrorEntityAlreadyExists,
      cloudFrontErrorEntityLimitExceeded,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInconsistentQuantities,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const verifyDnsConfigurationOperation = () =>
  ({
    name: "VerifyDnsConfiguration",
    method: "POST",
    path: "/2020-05-31/verify-dns-configuration",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.VerifyDnsConfigurationRequest.mapFields(
          FxStruct.pick(["Identifier", "Domain"]),
        ),
        Schemas.VerifyDnsConfigurationRequest.xmlFields([
          "Identifier",
          "Domain",
        ]),
        {
          name: "VerifyDnsConfigurationRequest",
          namespace: {
            uri: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.VerifyDnsConfigurationRequest,
    output: AwsXml.awsRestXmlDocument(
      "VerifyDnsConfigurationResult",
      Schemas.VerifyDnsConfigurationResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

/** The AssociateAlias API operation only supports standard distributions. To move domains between distribution tenants and/or standard distributions, we recommend that you use the UpdateDomainAssociation API operation instead. Success means AWS accepted the request. */
export const makeAssociateAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(associateAliasOperation()),
  );

/** Associates the WAF web ACL with a distribution tenant. */
export const makeAssociateDistributionTenantWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      associateDistributionTenantWebACLOperation(),
    ),
  );

/** Associates the WAF web ACL with a distribution. */
export const makeAssociateDistributionWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      associateDistributionWebACLOperation(),
    ),
  );

/** Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow. */
export const makeCopyDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(copyDistributionOperation()),
  );

/** Creates an Anycast static IP list. */
export const makeCreateAnycastIpList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createAnycastIpListOperation()),
  );

/** Creates a cache policy. */
export const makeCreateCachePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createCachePolicyOperation()),
  );

/** Creates a new origin access identity. If you're using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see Serving Private Content through CloudFront in the Amazon CloudFront Developer Guide. */
export const makeCreateCloudFrontOriginAccessIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Creates a connection function. */
export const makeCreateConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createConnectionFunctionOperation()),
  );

/** Creates a connection group. */
export const makeCreateConnectionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createConnectionGroupOperation()),
  );

/** Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions. */
export const makeCreateContinuousDeploymentPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createContinuousDeploymentPolicyOperation(),
    ),
  );

/** Creates a CloudFront distribution. */
export const makeCreateDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionOperation()),
  );

/** Creates a distribution tenant. */
export const makeCreateDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionTenantOperation()),
  );

/** Create a new distribution with tags. This API operation requires the following IAM permissions: */
export const makeCreateDistributionWithTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionWithTagsOperation()),
  );

/** Create a new field-level encryption configuration. */
export const makeCreateFieldLevelEncryptionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Create a field-level encryption profile. */
export const makeCreateFieldLevelEncryptionProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Creates a CloudFront function. */
export const makeCreateFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createFunctionOperation()),
  );

/** Create a new invalidation. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
export const makeCreateInvalidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createInvalidationOperation()),
  );

/** Creates an invalidation for a distribution tenant. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
export const makeCreateInvalidationForDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createInvalidationForDistributionTenantOperation(),
    ),
  );

/** Creates a key group that you can use with CloudFront signed URLs and signed cookies. */
export const makeCreateKeyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createKeyGroupOperation()),
  );

/** Specifies the key value store resource to add to your account. In your account, the key value store names must be unique. You can also import key value store data in JSON format from an S3 bucket by providing a valid ImportSource that you own. */
export const makeCreateKeyValueStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createKeyValueStoreOperation()),
  );

/** Enables or disables additional Amazon CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost. */
export const makeCreateMonitoringSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createMonitoringSubscriptionOperation(),
    ),
  );

/** Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin. */
export const makeCreateOriginAccessControl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createOriginAccessControlOperation()),
  );

/** Creates an origin request policy. */
export const makeCreateOriginRequestPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createOriginRequestPolicyOperation()),
  );

/** Uploads a public key to CloudFront that you can use with signed URLs and signed cookies, or with field-level encryption. */
export const makeCreatePublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createPublicKeyOperation()),
  );

/** Creates a real-time log configuration. */
export const makeCreateRealtimeLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createRealtimeLogConfigOperation()),
  );

/** Creates a response headers policy. */
export const makeCreateResponseHeadersPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createResponseHeadersPolicyOperation(),
    ),
  );

/** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
export const makeCreateStreamingDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createStreamingDistributionOperation(),
    ),
  );

/** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
export const makeCreateStreamingDistributionWithTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createStreamingDistributionWithTagsOperation(),
    ),
  );

/** Creates a trust store. */
export const makeCreateTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createTrustStoreOperation()),
  );

/** Create an Amazon CloudFront VPC origin. */
export const makeCreateVpcOrigin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createVpcOriginOperation()),
  );

/** Deletes an Anycast static IP list. Success means AWS accepted the request. */
export const makeDeleteAnycastIpList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteAnycastIpListOperation()),
  );

/** Deletes a cache policy. Success means AWS accepted the request. */
export const makeDeleteCachePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteCachePolicyOperation()),
  );

/** Delete an origin access identity. Success means AWS accepted the request. */
export const makeDeleteCloudFrontOriginAccessIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Deletes a connection function. Success means AWS accepted the request. */
export const makeDeleteConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteConnectionFunctionOperation()),
  );

/** Deletes a connection group. Success means AWS accepted the request. */
export const makeDeleteConnectionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteConnectionGroupOperation()),
  );

/** Deletes a continuous deployment policy. Success means AWS accepted the request. */
export const makeDeleteContinuousDeploymentPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteContinuousDeploymentPolicyOperation(),
    ),
  );

/** Delete a distribution. Success means AWS accepted the request. */
export const makeDeleteDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteDistributionOperation()),
  );

/** Deletes a distribution tenant. If you use this API operation to delete a distribution tenant that is currently enabled, the request will fail. Success means AWS accepted the request. */
export const makeDeleteDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteDistributionTenantOperation()),
  );

/** Remove a field-level encryption configuration. Success means AWS accepted the request. */
export const makeDeleteFieldLevelEncryptionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Remove a field-level encryption profile. Success means AWS accepted the request. */
export const makeDeleteFieldLevelEncryptionProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Deletes a CloudFront function. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteFunctionOperation()),
  );

/** Deletes a key group. Success means AWS accepted the request. */
export const makeDeleteKeyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteKeyGroupOperation()),
  );

/** Specifies the key value store to delete. Success means AWS accepted the request. */
export const makeDeleteKeyValueStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteKeyValueStoreOperation()),
  );

/** Disables additional CloudWatch metrics for the specified CloudFront distribution. */
export const makeDeleteMonitoringSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteMonitoringSubscriptionOperation(),
    ),
  );

/** Deletes a CloudFront origin access control. Success means AWS accepted the request. */
export const makeDeleteOriginAccessControl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteOriginAccessControlOperation()),
  );

/** Deletes an origin request policy. Success means AWS accepted the request. */
export const makeDeleteOriginRequestPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteOriginRequestPolicyOperation()),
  );

/** Remove a public key you previously added to CloudFront. Success means AWS accepted the request. */
export const makeDeletePublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deletePublicKeyOperation()),
  );

/** Deletes a real-time log configuration. Success means AWS accepted the request. */
export const makeDeleteRealtimeLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteRealtimeLogConfigOperation()),
  );

/** Deletes the resource policy attached to the CloudFront resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteResourcePolicyOperation()),
  );

/** Deletes a response headers policy. Success means AWS accepted the request. */
export const makeDeleteResponseHeadersPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteResponseHeadersPolicyOperation(),
    ),
  );

/** Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps. Success means AWS accepted the request. */
export const makeDeleteStreamingDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteStreamingDistributionOperation(),
    ),
  );

/** Deletes a trust store. Success means AWS accepted the request. */
export const makeDeleteTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteTrustStoreOperation()),
  );

/** Delete an Amazon CloudFront VPC origin. */
export const makeDeleteVpcOrigin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteVpcOriginOperation()),
  );

/** Describes a connection function. */
export const makeDescribeConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeConnectionFunctionOperation()),
  );

/** Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use GetFunction. */
export const makeDescribeFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeFunctionOperation()),
  );

/** Specifies the key value store and its configuration. */
export const makeDescribeKeyValueStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeKeyValueStoreOperation()),
  );

/** Disassociates a distribution tenant from the WAF web ACL. */
export const makeDisassociateDistributionTenantWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      disassociateDistributionTenantWebACLOperation(),
    ),
  );

/** Disassociates a distribution from the WAF web ACL. */
export const makeDisassociateDistributionWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      disassociateDistributionWebACLOperation(),
    ),
  );

/** Gets an Anycast static IP list. */
export const makeGetAnycastIpList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getAnycastIpListOperation()),
  );

/** Gets a cache policy, including the following metadata: */
export const makeGetCachePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getCachePolicyOperation()),
  );

/** Gets a cache policy configuration. */
export const makeGetCachePolicyConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getCachePolicyConfigOperation()),
  );

/** Get the information about an origin access identity. */
export const makeGetCloudFrontOriginAccessIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Get the configuration information about an origin access identity. */
export const makeGetCloudFrontOriginAccessIdentityConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getCloudFrontOriginAccessIdentityConfigOperation(),
    ),
  );

/** Gets a connection function. */
export const makeGetConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getConnectionFunctionOperation()),
  );

/** Gets information about a connection group. */
export const makeGetConnectionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getConnectionGroupOperation()),
  );

/** Gets information about a connection group by using the endpoint that you specify. */
export const makeGetConnectionGroupByRoutingEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getConnectionGroupByRoutingEndpointOperation(),
    ),
  );

/** Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
export const makeGetContinuousDeploymentPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getContinuousDeploymentPolicyOperation(),
    ),
  );

/** Gets configuration information about a continuous deployment policy. */
export const makeGetContinuousDeploymentPolicyConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getContinuousDeploymentPolicyConfigOperation(),
    ),
  );

/** Get the information about a distribution. */
export const makeGetDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionOperation()),
  );

/** Get the configuration information about a distribution. */
export const makeGetDistributionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionConfigOperation()),
  );

/** Gets information about a distribution tenant. */
export const makeGetDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionTenantOperation()),
  );

/** Gets information about a distribution tenant by the associated domain. */
export const makeGetDistributionTenantByDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getDistributionTenantByDomainOperation(),
    ),
  );

/** Get the field-level encryption configuration information. */
export const makeGetFieldLevelEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getFieldLevelEncryptionOperation()),
  );

/** Get the field-level encryption configuration information. */
export const makeGetFieldLevelEncryptionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Get the field-level encryption profile information. */
export const makeGetFieldLevelEncryptionProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Get the field-level encryption profile configuration information. */
export const makeGetFieldLevelEncryptionProfileConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionProfileConfigOperation(),
    ),
  );

/** Gets the code of a CloudFront function. To get configuration information and metadata about a function, use DescribeFunction. */
export const makeGetFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getFunctionOperation()),
  );

/** Get the information about an invalidation. */
export const makeGetInvalidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getInvalidationOperation()),
  );

/** Gets information about a specific invalidation for a distribution tenant. */
export const makeGetInvalidationForDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getInvalidationForDistributionTenantOperation(),
    ),
  );

/** Gets a key group, including the date and time when the key group was last modified. */
export const makeGetKeyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getKeyGroupOperation()),
  );

/** Gets a key group configuration. */
export const makeGetKeyGroupConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getKeyGroupConfigOperation()),
  );

/** Gets details about the CloudFront managed ACM certificate. */
export const makeGetManagedCertificateDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getManagedCertificateDetailsOperation(),
    ),
  );

/** Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution. */
export const makeGetMonitoringSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getMonitoringSubscriptionOperation()),
  );

/** Gets a CloudFront origin access control, including its unique identifier. */
export const makeGetOriginAccessControl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getOriginAccessControlOperation()),
  );

/** Gets a CloudFront origin access control configuration. */
export const makeGetOriginAccessControlConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getOriginAccessControlConfigOperation(),
    ),
  );

/** Gets an origin request policy, including the following metadata: */
export const makeGetOriginRequestPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getOriginRequestPolicyOperation()),
  );

/** Gets an origin request policy configuration. */
export const makeGetOriginRequestPolicyConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getOriginRequestPolicyConfigOperation(),
    ),
  );

/** Gets a public key. */
export const makeGetPublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getPublicKeyOperation()),
  );

/** Gets a public key configuration. */
export const makeGetPublicKeyConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getPublicKeyConfigOperation()),
  );

/** Gets a real-time log configuration. */
export const makeGetRealtimeLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getRealtimeLogConfigOperation()),
  );

/** Retrieves the resource policy for the specified CloudFront resource that you own and have shared. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getResourcePolicyOperation()),
  );

/** Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
export const makeGetResponseHeadersPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getResponseHeadersPolicyOperation()),
  );

/** Gets a response headers policy configuration. */
export const makeGetResponseHeadersPolicyConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getResponseHeadersPolicyConfigOperation(),
    ),
  );

/** Gets information about a specified RTMP distribution, including the distribution configuration. */
export const makeGetStreamingDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getStreamingDistributionOperation()),
  );

/** Get the configuration information about a streaming distribution. */
export const makeGetStreamingDistributionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getStreamingDistributionConfigOperation(),
    ),
  );

/** Gets a trust store. */
export const makeGetTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getTrustStoreOperation()),
  );

/** Get the details of an Amazon CloudFront VPC origin. */
export const makeGetVpcOrigin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getVpcOriginOperation()),
  );

/** Lists your Anycast static IP lists. */
export const makeListAnycastIpLists = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listAnycastIpListsOperation()),
  );

/** Gets a list of cache policies. */
export const makeListCachePolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listCachePoliciesOperation()),
  );

/** Lists origin access identities. This call returns one page. Use listCloudFrontOriginAccessIdentitiesPages to read subsequent pages. */
export const makeListCloudFrontOriginAccessIdentities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listCloudFrontOriginAccessIdentitiesOperation(),
    ),
  );

/** The ListConflictingAliases API operation only supports standard distributions. To list domain conflicts for both standard distributions and distribution tenants, we recommend that you use the ListDomainConflicts API operation instead. */
export const makeListConflictingAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConflictingAliasesOperation()),
  );

/** Lists connection functions. This call returns one page. Use listConnectionFunctionsPages to read subsequent pages. */
export const makeListConnectionFunctions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConnectionFunctionsOperation()),
  );

/** Lists the connection groups in your Amazon Web Services account. This call returns one page. Use listConnectionGroupsPages to read subsequent pages. */
export const makeListConnectionGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConnectionGroupsOperation()),
  );

/** Gets a list of the continuous deployment policies in your Amazon Web Services account. */
export const makeListContinuousDeploymentPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listContinuousDeploymentPoliciesOperation(),
    ),
  );

/** Lists the distribution tenants in your Amazon Web Services account. This call returns one page. Use listDistributionTenantsPages to read subsequent pages. */
export const makeListDistributionTenants = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDistributionTenantsOperation()),
  );

/** Lists distribution tenants by the customization that you specify. This call returns one page. Use listDistributionTenantsByCustomizationPages to read subsequent pages. */
export const makeListDistributionTenantsByCustomization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionTenantsByCustomizationOperation(),
    ),
  );

/** List CloudFront distributions. This call returns one page. Use listDistributionsPages to read subsequent pages. */
export const makeListDistributions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDistributionsOperation()),
  );

/** Lists the distributions in your account that are associated with the specified AnycastIpListId. */
export const makeListDistributionsByAnycastIpListId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByAnycastIpListIdOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy. */
export const makeListDistributionsByCachePolicyId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByCachePolicyIdOperation(),
    ),
  );

/** Lists distributions by connection function. This call returns one page. Use listDistributionsByConnectionFunctionPages to read subsequent pages. */
export const makeListDistributionsByConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByConnectionFunctionOperation(),
    ),
  );

/** Lists the distributions by the connection mode that you specify. This call returns one page. Use listDistributionsByConnectionModePages to read subsequent pages. */
export const makeListDistributionsByConnectionMode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByConnectionModeOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group. */
export const makeListDistributionsByKeyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByKeyGroupOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy. */
export const makeListDistributionsByOriginRequestPolicyId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByOriginRequestPolicyIdOperation(),
    ),
  );

/** Lists the CloudFront distributions that are associated with the specified resource that you own. */
export const makeListDistributionsByOwnedResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByOwnedResourceOperation(),
    ),
  );

/** Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration. */
export const makeListDistributionsByRealtimeLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByRealtimeLogConfigOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy. */
export const makeListDistributionsByResponseHeadersPolicyId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByResponseHeadersPolicyIdOperation(),
    ),
  );

/** Lists distributions by trust store. This call returns one page. Use listDistributionsByTrustStorePages to read subsequent pages. */
export const makeListDistributionsByTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByTrustStoreOperation(),
    ),
  );

/** List CloudFront distributions by their VPC origin ID. */
export const makeListDistributionsByVpcOriginId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByVpcOriginIdOperation(),
    ),
  );

/** List the distributions that are associated with a specified WAF web ACL. */
export const makeListDistributionsByWebACLId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByWebACLIdOperation(),
    ),
  );

/** We recommend that you use the ListDomainConflicts API operation to check for domain conflicts, as it supports both standard distributions and distribution tenants. ListConflictingAliases performs similar checks but only supports standard distributions. This call returns one page. Use listDomainConflictsPages to read subsequent pages. */
export const makeListDomainConflicts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDomainConflictsOperation()),
  );

/** List all field-level encryption configurations that have been created in CloudFront for this account. */
export const makeListFieldLevelEncryptionConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listFieldLevelEncryptionConfigsOperation(),
    ),
  );

/** Request a list of field-level encryption profiles that have been created in CloudFront for this account. */
export const makeListFieldLevelEncryptionProfiles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listFieldLevelEncryptionProfilesOperation(),
    ),
  );

/** Gets a list of all CloudFront functions in your Amazon Web Services account. */
export const makeListFunctions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listFunctionsOperation()),
  );

/** Lists invalidation batches. This call returns one page. Use listInvalidationsPages to read subsequent pages. */
export const makeListInvalidations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listInvalidationsOperation()),
  );

/** Lists the invalidations for a distribution tenant. This call returns one page. Use listInvalidationsForDistributionTenantPages to read subsequent pages. */
export const makeListInvalidationsForDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listInvalidationsForDistributionTenantOperation(),
    ),
  );

/** Gets a list of key groups. */
export const makeListKeyGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listKeyGroupsOperation()),
  );

/** Specifies the key value stores to list. This call returns one page. Use listKeyValueStoresPages to read subsequent pages. */
export const makeListKeyValueStores = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listKeyValueStoresOperation()),
  );

/** Gets the list of CloudFront origin access controls (OACs) in this Amazon Web Services account. This call returns one page. Use listOriginAccessControlsPages to read subsequent pages. */
export const makeListOriginAccessControls = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listOriginAccessControlsOperation()),
  );

/** Gets a list of origin request policies. */
export const makeListOriginRequestPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listOriginRequestPoliciesOperation()),
  );

/** List all public keys that have been added to CloudFront for this account. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
export const makeListPublicKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listPublicKeysOperation()),
  );

/** Gets a list of real-time log configurations. */
export const makeListRealtimeLogConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listRealtimeLogConfigsOperation()),
  );

/** Gets a list of response headers policies. */
export const makeListResponseHeadersPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listResponseHeadersPoliciesOperation(),
    ),
  );

/** List streaming distributions. This call returns one page. Use listStreamingDistributionsPages to read subsequent pages. */
export const makeListStreamingDistributions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listStreamingDistributionsOperation()),
  );

/** List tags for a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listTagsForResourceOperation()),
  );

/** Lists trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
export const makeListTrustStores = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listTrustStoresOperation()),
  );

/** List the CloudFront VPC origins in your account. */
export const makeListVpcOrigins = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listVpcOriginsOperation()),
  );

/** Publishes a connection function. */
export const makePublishConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(publishConnectionFunctionOperation()),
  );

/** Publishes a CloudFront function by copying the function code from the DEVELOPMENT stage to LIVE. This automatically updates all cache behaviors that are using this function to use the newly published copy in the LIVE stage. */
export const makePublishFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(publishFunctionOperation()),
  );

/** Creates a resource control policy for a given CloudFront resource. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(putResourcePolicyOperation()),
  );

/** Add tags to a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(tagResourceOperation()),
  );

/** Tests a connection function. */
export const makeTestConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(testConnectionFunctionOperation()),
  );

/** Tests a CloudFront function. */
export const makeTestFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(testFunctionOperation()),
  );

/** Remove tags from a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(untagResourceOperation()),
  );

/** Updates an Anycast static IP list. */
export const makeUpdateAnycastIpList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateAnycastIpListOperation()),
  );

/** Updates a cache policy configuration. */
export const makeUpdateCachePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateCachePolicyOperation()),
  );

/** Update an origin access identity. */
export const makeUpdateCloudFrontOriginAccessIdentity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Updates a connection function. */
export const makeUpdateConnectionFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateConnectionFunctionOperation()),
  );

/** Updates a connection group. */
export const makeUpdateConnectionGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateConnectionGroupOperation()),
  );

/** Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to. */
export const makeUpdateContinuousDeploymentPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateContinuousDeploymentPolicyOperation(),
    ),
  );

/** Updates the configuration for a CloudFront distribution. */
export const makeUpdateDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDistributionOperation()),
  );

/** Updates a distribution tenant. */
export const makeUpdateDistributionTenant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDistributionTenantOperation()),
  );

/** Copies the staging distribution's configuration to its corresponding primary distribution. The primary distribution retains its Aliases (also known as alternate domain names or CNAMEs) and ContinuousDeploymentPolicyId value, but otherwise its configuration is overwritten to match the staging distribution. */
export const makeUpdateDistributionWithStagingConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateDistributionWithStagingConfigOperation(),
    ),
  );

/** We recommend that you use the UpdateDomainAssociation API operation to move a domain association, as it supports both standard distributions and distribution tenants. AssociateAlias performs similar checks but only supports standard distributions. */
export const makeUpdateDomainAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDomainAssociationOperation()),
  );

/** Update a field-level encryption configuration. */
export const makeUpdateFieldLevelEncryptionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Update a field-level encryption profile. */
export const makeUpdateFieldLevelEncryptionProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Updates a CloudFront function. */
export const makeUpdateFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateFunctionOperation()),
  );

/** Updates a key group. */
export const makeUpdateKeyGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateKeyGroupOperation()),
  );

/** Specifies the key value store to update. */
export const makeUpdateKeyValueStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateKeyValueStoreOperation()),
  );

/** Updates a CloudFront origin access control. */
export const makeUpdateOriginAccessControl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateOriginAccessControlOperation()),
  );

/** Updates an origin request policy configuration. */
export const makeUpdateOriginRequestPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateOriginRequestPolicyOperation()),
  );

/** Update public key information. Note that the only value you can change is the comment. */
export const makeUpdatePublicKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updatePublicKeyOperation()),
  );

/** Updates a real-time log configuration. */
export const makeUpdateRealtimeLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateRealtimeLogConfigOperation()),
  );

/** Updates a response headers policy. */
export const makeUpdateResponseHeadersPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateResponseHeadersPolicyOperation(),
    ),
  );

/** Update a streaming distribution. */
export const makeUpdateStreamingDistribution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateStreamingDistributionOperation(),
    ),
  );

/** Updates a trust store. */
export const makeUpdateTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateTrustStoreOperation()),
  );

/** Update an Amazon CloudFront VPC origin in your account. */
export const makeUpdateVpcOrigin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateVpcOriginOperation()),
  );

/** Verify the DNS configuration for your domain names. This API operation checks whether your domain name points to the correct routing endpoint of the connection group, such as d111111abcdef8.cloudfront.net. You can use this API operation to troubleshoot and resolve DNS configuration issues. */
export const makeVerifyDnsConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudFrontService)(verifyDnsConfigurationOperation()),
  );

/** The makeCloudFrontClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFrontClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudFrontService);
    const bindOperationPages = aws.bindOperationPages(cloudFrontService);
    const listCloudFrontOriginAccessIdentitiesOperationDefinition =
      listCloudFrontOriginAccessIdentitiesOperation();
    const listConnectionFunctionsOperationDefinition =
      listConnectionFunctionsOperation();
    const listConnectionGroupsOperationDefinition =
      listConnectionGroupsOperation();
    const listDistributionTenantsOperationDefinition =
      listDistributionTenantsOperation();
    const listDistributionTenantsByCustomizationOperationDefinition =
      listDistributionTenantsByCustomizationOperation();
    const listDistributionsOperationDefinition = listDistributionsOperation();
    const listDistributionsByConnectionFunctionOperationDefinition =
      listDistributionsByConnectionFunctionOperation();
    const listDistributionsByConnectionModeOperationDefinition =
      listDistributionsByConnectionModeOperation();
    const listDistributionsByTrustStoreOperationDefinition =
      listDistributionsByTrustStoreOperation();
    const listDomainConflictsOperationDefinition =
      listDomainConflictsOperation();
    const listInvalidationsOperationDefinition = listInvalidationsOperation();
    const listInvalidationsForDistributionTenantOperationDefinition =
      listInvalidationsForDistributionTenantOperation();
    const listKeyValueStoresOperationDefinition = listKeyValueStoresOperation();
    const listOriginAccessControlsOperationDefinition =
      listOriginAccessControlsOperation();
    const listPublicKeysOperationDefinition = listPublicKeysOperation();
    const listStreamingDistributionsOperationDefinition =
      listStreamingDistributionsOperation();
    const listTrustStoresOperationDefinition = listTrustStoresOperation();
    return {
      /** The AssociateAlias API operation only supports standard distributions. To move domains between distribution tenants and/or standard distributions, we recommend that you use the UpdateDomainAssociation API operation instead. Success means AWS accepted the request. */
      associateAlias: bindOperation(associateAliasOperation()),
      /** Associates the WAF web ACL with a distribution tenant. */
      associateDistributionTenantWebACL: bindOperation(
        associateDistributionTenantWebACLOperation(),
      ),
      /** Associates the WAF web ACL with a distribution. */
      associateDistributionWebACL: bindOperation(
        associateDistributionWebACLOperation(),
      ),
      /** Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow. */
      copyDistribution: bindOperation(copyDistributionOperation()),
      /** Creates an Anycast static IP list. */
      createAnycastIpList: bindOperation(createAnycastIpListOperation()),
      /** Creates a cache policy. */
      createCachePolicy: bindOperation(createCachePolicyOperation()),
      /** Creates a new origin access identity. If you're using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see Serving Private Content through CloudFront in the Amazon CloudFront Developer Guide. */
      createCloudFrontOriginAccessIdentity: bindOperation(
        createCloudFrontOriginAccessIdentityOperation(),
      ),
      /** Creates a connection function. */
      createConnectionFunction: bindOperation(
        createConnectionFunctionOperation(),
      ),
      /** Creates a connection group. */
      createConnectionGroup: bindOperation(createConnectionGroupOperation()),
      /** Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions. */
      createContinuousDeploymentPolicy: bindOperation(
        createContinuousDeploymentPolicyOperation(),
      ),
      /** Creates a CloudFront distribution. */
      createDistribution: bindOperation(createDistributionOperation()),
      /** Creates a distribution tenant. */
      createDistributionTenant: bindOperation(
        createDistributionTenantOperation(),
      ),
      /** Create a new distribution with tags. This API operation requires the following IAM permissions: */
      createDistributionWithTags: bindOperation(
        createDistributionWithTagsOperation(),
      ),
      /** Create a new field-level encryption configuration. */
      createFieldLevelEncryptionConfig: bindOperation(
        createFieldLevelEncryptionConfigOperation(),
      ),
      /** Create a field-level encryption profile. */
      createFieldLevelEncryptionProfile: bindOperation(
        createFieldLevelEncryptionProfileOperation(),
      ),
      /** Creates a CloudFront function. */
      createFunction: bindOperation(createFunctionOperation()),
      /** Create a new invalidation. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
      createInvalidation: bindOperation(createInvalidationOperation()),
      /** Creates an invalidation for a distribution tenant. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
      createInvalidationForDistributionTenant: bindOperation(
        createInvalidationForDistributionTenantOperation(),
      ),
      /** Creates a key group that you can use with CloudFront signed URLs and signed cookies. */
      createKeyGroup: bindOperation(createKeyGroupOperation()),
      /** Specifies the key value store resource to add to your account. In your account, the key value store names must be unique. You can also import key value store data in JSON format from an S3 bucket by providing a valid ImportSource that you own. */
      createKeyValueStore: bindOperation(createKeyValueStoreOperation()),
      /** Enables or disables additional Amazon CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost. */
      createMonitoringSubscription: bindOperation(
        createMonitoringSubscriptionOperation(),
      ),
      /** Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin. */
      createOriginAccessControl: bindOperation(
        createOriginAccessControlOperation(),
      ),
      /** Creates an origin request policy. */
      createOriginRequestPolicy: bindOperation(
        createOriginRequestPolicyOperation(),
      ),
      /** Uploads a public key to CloudFront that you can use with signed URLs and signed cookies, or with field-level encryption. */
      createPublicKey: bindOperation(createPublicKeyOperation()),
      /** Creates a real-time log configuration. */
      createRealtimeLogConfig: bindOperation(
        createRealtimeLogConfigOperation(),
      ),
      /** Creates a response headers policy. */
      createResponseHeadersPolicy: bindOperation(
        createResponseHeadersPolicyOperation(),
      ),
      /** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
      createStreamingDistribution: bindOperation(
        createStreamingDistributionOperation(),
      ),
      /** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
      createStreamingDistributionWithTags: bindOperation(
        createStreamingDistributionWithTagsOperation(),
      ),
      /** Creates a trust store. */
      createTrustStore: bindOperation(createTrustStoreOperation()),
      /** Create an Amazon CloudFront VPC origin. */
      createVpcOrigin: bindOperation(createVpcOriginOperation()),
      /** Deletes an Anycast static IP list. Success means AWS accepted the request. */
      deleteAnycastIpList: bindOperation(deleteAnycastIpListOperation()),
      /** Deletes a cache policy. Success means AWS accepted the request. */
      deleteCachePolicy: bindOperation(deleteCachePolicyOperation()),
      /** Delete an origin access identity. Success means AWS accepted the request. */
      deleteCloudFrontOriginAccessIdentity: bindOperation(
        deleteCloudFrontOriginAccessIdentityOperation(),
      ),
      /** Deletes a connection function. Success means AWS accepted the request. */
      deleteConnectionFunction: bindOperation(
        deleteConnectionFunctionOperation(),
      ),
      /** Deletes a connection group. Success means AWS accepted the request. */
      deleteConnectionGroup: bindOperation(deleteConnectionGroupOperation()),
      /** Deletes a continuous deployment policy. Success means AWS accepted the request. */
      deleteContinuousDeploymentPolicy: bindOperation(
        deleteContinuousDeploymentPolicyOperation(),
      ),
      /** Delete a distribution. Success means AWS accepted the request. */
      deleteDistribution: bindOperation(deleteDistributionOperation()),
      /** Deletes a distribution tenant. If you use this API operation to delete a distribution tenant that is currently enabled, the request will fail. Success means AWS accepted the request. */
      deleteDistributionTenant: bindOperation(
        deleteDistributionTenantOperation(),
      ),
      /** Remove a field-level encryption configuration. Success means AWS accepted the request. */
      deleteFieldLevelEncryptionConfig: bindOperation(
        deleteFieldLevelEncryptionConfigOperation(),
      ),
      /** Remove a field-level encryption profile. Success means AWS accepted the request. */
      deleteFieldLevelEncryptionProfile: bindOperation(
        deleteFieldLevelEncryptionProfileOperation(),
      ),
      /** Deletes a CloudFront function. Success means AWS accepted the request. */
      deleteFunction: bindOperation(deleteFunctionOperation()),
      /** Deletes a key group. Success means AWS accepted the request. */
      deleteKeyGroup: bindOperation(deleteKeyGroupOperation()),
      /** Specifies the key value store to delete. Success means AWS accepted the request. */
      deleteKeyValueStore: bindOperation(deleteKeyValueStoreOperation()),
      /** Disables additional CloudWatch metrics for the specified CloudFront distribution. */
      deleteMonitoringSubscription: bindOperation(
        deleteMonitoringSubscriptionOperation(),
      ),
      /** Deletes a CloudFront origin access control. Success means AWS accepted the request. */
      deleteOriginAccessControl: bindOperation(
        deleteOriginAccessControlOperation(),
      ),
      /** Deletes an origin request policy. Success means AWS accepted the request. */
      deleteOriginRequestPolicy: bindOperation(
        deleteOriginRequestPolicyOperation(),
      ),
      /** Remove a public key you previously added to CloudFront. Success means AWS accepted the request. */
      deletePublicKey: bindOperation(deletePublicKeyOperation()),
      /** Deletes a real-time log configuration. Success means AWS accepted the request. */
      deleteRealtimeLogConfig: bindOperation(
        deleteRealtimeLogConfigOperation(),
      ),
      /** Deletes the resource policy attached to the CloudFront resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a response headers policy. Success means AWS accepted the request. */
      deleteResponseHeadersPolicy: bindOperation(
        deleteResponseHeadersPolicyOperation(),
      ),
      /** Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps. Success means AWS accepted the request. */
      deleteStreamingDistribution: bindOperation(
        deleteStreamingDistributionOperation(),
      ),
      /** Deletes a trust store. Success means AWS accepted the request. */
      deleteTrustStore: bindOperation(deleteTrustStoreOperation()),
      /** Delete an Amazon CloudFront VPC origin. */
      deleteVpcOrigin: bindOperation(deleteVpcOriginOperation()),
      /** Describes a connection function. */
      describeConnectionFunction: bindOperation(
        describeConnectionFunctionOperation(),
      ),
      /** Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use GetFunction. */
      describeFunction: bindOperation(describeFunctionOperation()),
      /** Specifies the key value store and its configuration. */
      describeKeyValueStore: bindOperation(describeKeyValueStoreOperation()),
      /** Disassociates a distribution tenant from the WAF web ACL. */
      disassociateDistributionTenantWebACL: bindOperation(
        disassociateDistributionTenantWebACLOperation(),
      ),
      /** Disassociates a distribution from the WAF web ACL. */
      disassociateDistributionWebACL: bindOperation(
        disassociateDistributionWebACLOperation(),
      ),
      /** Gets an Anycast static IP list. */
      getAnycastIpList: bindOperation(getAnycastIpListOperation()),
      /** Gets a cache policy, including the following metadata: */
      getCachePolicy: bindOperation(getCachePolicyOperation()),
      /** Gets a cache policy configuration. */
      getCachePolicyConfig: bindOperation(getCachePolicyConfigOperation()),
      /** Get the information about an origin access identity. */
      getCloudFrontOriginAccessIdentity: bindOperation(
        getCloudFrontOriginAccessIdentityOperation(),
      ),
      /** Get the configuration information about an origin access identity. */
      getCloudFrontOriginAccessIdentityConfig: bindOperation(
        getCloudFrontOriginAccessIdentityConfigOperation(),
      ),
      /** Gets a connection function. */
      getConnectionFunction: bindOperation(getConnectionFunctionOperation()),
      /** Gets information about a connection group. */
      getConnectionGroup: bindOperation(getConnectionGroupOperation()),
      /** Gets information about a connection group by using the endpoint that you specify. */
      getConnectionGroupByRoutingEndpoint: bindOperation(
        getConnectionGroupByRoutingEndpointOperation(),
      ),
      /** Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
      getContinuousDeploymentPolicy: bindOperation(
        getContinuousDeploymentPolicyOperation(),
      ),
      /** Gets configuration information about a continuous deployment policy. */
      getContinuousDeploymentPolicyConfig: bindOperation(
        getContinuousDeploymentPolicyConfigOperation(),
      ),
      /** Get the information about a distribution. */
      getDistribution: bindOperation(getDistributionOperation()),
      /** Get the configuration information about a distribution. */
      getDistributionConfig: bindOperation(getDistributionConfigOperation()),
      /** Gets information about a distribution tenant. */
      getDistributionTenant: bindOperation(getDistributionTenantOperation()),
      /** Gets information about a distribution tenant by the associated domain. */
      getDistributionTenantByDomain: bindOperation(
        getDistributionTenantByDomainOperation(),
      ),
      /** Get the field-level encryption configuration information. */
      getFieldLevelEncryption: bindOperation(
        getFieldLevelEncryptionOperation(),
      ),
      /** Get the field-level encryption configuration information. */
      getFieldLevelEncryptionConfig: bindOperation(
        getFieldLevelEncryptionConfigOperation(),
      ),
      /** Get the field-level encryption profile information. */
      getFieldLevelEncryptionProfile: bindOperation(
        getFieldLevelEncryptionProfileOperation(),
      ),
      /** Get the field-level encryption profile configuration information. */
      getFieldLevelEncryptionProfileConfig: bindOperation(
        getFieldLevelEncryptionProfileConfigOperation(),
      ),
      /** Gets the code of a CloudFront function. To get configuration information and metadata about a function, use DescribeFunction. */
      getFunction: bindOperation(getFunctionOperation()),
      /** Get the information about an invalidation. */
      getInvalidation: bindOperation(getInvalidationOperation()),
      /** Gets information about a specific invalidation for a distribution tenant. */
      getInvalidationForDistributionTenant: bindOperation(
        getInvalidationForDistributionTenantOperation(),
      ),
      /** Gets a key group, including the date and time when the key group was last modified. */
      getKeyGroup: bindOperation(getKeyGroupOperation()),
      /** Gets a key group configuration. */
      getKeyGroupConfig: bindOperation(getKeyGroupConfigOperation()),
      /** Gets details about the CloudFront managed ACM certificate. */
      getManagedCertificateDetails: bindOperation(
        getManagedCertificateDetailsOperation(),
      ),
      /** Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution. */
      getMonitoringSubscription: bindOperation(
        getMonitoringSubscriptionOperation(),
      ),
      /** Gets a CloudFront origin access control, including its unique identifier. */
      getOriginAccessControl: bindOperation(getOriginAccessControlOperation()),
      /** Gets a CloudFront origin access control configuration. */
      getOriginAccessControlConfig: bindOperation(
        getOriginAccessControlConfigOperation(),
      ),
      /** Gets an origin request policy, including the following metadata: */
      getOriginRequestPolicy: bindOperation(getOriginRequestPolicyOperation()),
      /** Gets an origin request policy configuration. */
      getOriginRequestPolicyConfig: bindOperation(
        getOriginRequestPolicyConfigOperation(),
      ),
      /** Gets a public key. */
      getPublicKey: bindOperation(getPublicKeyOperation()),
      /** Gets a public key configuration. */
      getPublicKeyConfig: bindOperation(getPublicKeyConfigOperation()),
      /** Gets a real-time log configuration. */
      getRealtimeLogConfig: bindOperation(getRealtimeLogConfigOperation()),
      /** Retrieves the resource policy for the specified CloudFront resource that you own and have shared. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
      getResponseHeadersPolicy: bindOperation(
        getResponseHeadersPolicyOperation(),
      ),
      /** Gets a response headers policy configuration. */
      getResponseHeadersPolicyConfig: bindOperation(
        getResponseHeadersPolicyConfigOperation(),
      ),
      /** Gets information about a specified RTMP distribution, including the distribution configuration. */
      getStreamingDistribution: bindOperation(
        getStreamingDistributionOperation(),
      ),
      /** Get the configuration information about a streaming distribution. */
      getStreamingDistributionConfig: bindOperation(
        getStreamingDistributionConfigOperation(),
      ),
      /** Gets a trust store. */
      getTrustStore: bindOperation(getTrustStoreOperation()),
      /** Get the details of an Amazon CloudFront VPC origin. */
      getVpcOrigin: bindOperation(getVpcOriginOperation()),
      /** Lists your Anycast static IP lists. */
      listAnycastIpLists: bindOperation(listAnycastIpListsOperation()),
      /** Gets a list of cache policies. */
      listCachePolicies: bindOperation(listCachePoliciesOperation()),
      /** Lists origin access identities. This call returns one page. Use listCloudFrontOriginAccessIdentitiesPages to read subsequent pages. */
      listCloudFrontOriginAccessIdentities: bindOperation(
        listCloudFrontOriginAccessIdentitiesOperationDefinition,
      ),
      /** The ListConflictingAliases API operation only supports standard distributions. To list domain conflicts for both standard distributions and distribution tenants, we recommend that you use the ListDomainConflicts API operation instead. */
      listConflictingAliases: bindOperation(listConflictingAliasesOperation()),
      /** Lists connection functions. This call returns one page. Use listConnectionFunctionsPages to read subsequent pages. */
      listConnectionFunctions: bindOperation(
        listConnectionFunctionsOperationDefinition,
      ),
      /** Lists the connection groups in your Amazon Web Services account. This call returns one page. Use listConnectionGroupsPages to read subsequent pages. */
      listConnectionGroups: bindOperation(
        listConnectionGroupsOperationDefinition,
      ),
      /** Gets a list of the continuous deployment policies in your Amazon Web Services account. */
      listContinuousDeploymentPolicies: bindOperation(
        listContinuousDeploymentPoliciesOperation(),
      ),
      /** Lists the distribution tenants in your Amazon Web Services account. This call returns one page. Use listDistributionTenantsPages to read subsequent pages. */
      listDistributionTenants: bindOperation(
        listDistributionTenantsOperationDefinition,
      ),
      /** Lists distribution tenants by the customization that you specify. This call returns one page. Use listDistributionTenantsByCustomizationPages to read subsequent pages. */
      listDistributionTenantsByCustomization: bindOperation(
        listDistributionTenantsByCustomizationOperationDefinition,
      ),
      /** List CloudFront distributions. This call returns one page. Use listDistributionsPages to read subsequent pages. */
      listDistributions: bindOperation(listDistributionsOperationDefinition),
      /** Lists the distributions in your account that are associated with the specified AnycastIpListId. */
      listDistributionsByAnycastIpListId: bindOperation(
        listDistributionsByAnycastIpListIdOperation(),
      ),
      /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy. */
      listDistributionsByCachePolicyId: bindOperation(
        listDistributionsByCachePolicyIdOperation(),
      ),
      /** Lists distributions by connection function. This call returns one page. Use listDistributionsByConnectionFunctionPages to read subsequent pages. */
      listDistributionsByConnectionFunction: bindOperation(
        listDistributionsByConnectionFunctionOperationDefinition,
      ),
      /** Lists the distributions by the connection mode that you specify. This call returns one page. Use listDistributionsByConnectionModePages to read subsequent pages. */
      listDistributionsByConnectionMode: bindOperation(
        listDistributionsByConnectionModeOperationDefinition,
      ),
      /** Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group. */
      listDistributionsByKeyGroup: bindOperation(
        listDistributionsByKeyGroupOperation(),
      ),
      /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy. */
      listDistributionsByOriginRequestPolicyId: bindOperation(
        listDistributionsByOriginRequestPolicyIdOperation(),
      ),
      /** Lists the CloudFront distributions that are associated with the specified resource that you own. */
      listDistributionsByOwnedResource: bindOperation(
        listDistributionsByOwnedResourceOperation(),
      ),
      /** Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration. */
      listDistributionsByRealtimeLogConfig: bindOperation(
        listDistributionsByRealtimeLogConfigOperation(),
      ),
      /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy. */
      listDistributionsByResponseHeadersPolicyId: bindOperation(
        listDistributionsByResponseHeadersPolicyIdOperation(),
      ),
      /** Lists distributions by trust store. This call returns one page. Use listDistributionsByTrustStorePages to read subsequent pages. */
      listDistributionsByTrustStore: bindOperation(
        listDistributionsByTrustStoreOperationDefinition,
      ),
      /** List CloudFront distributions by their VPC origin ID. */
      listDistributionsByVpcOriginId: bindOperation(
        listDistributionsByVpcOriginIdOperation(),
      ),
      /** List the distributions that are associated with a specified WAF web ACL. */
      listDistributionsByWebACLId: bindOperation(
        listDistributionsByWebACLIdOperation(),
      ),
      /** We recommend that you use the ListDomainConflicts API operation to check for domain conflicts, as it supports both standard distributions and distribution tenants. ListConflictingAliases performs similar checks but only supports standard distributions. This call returns one page. Use listDomainConflictsPages to read subsequent pages. */
      listDomainConflicts: bindOperation(
        listDomainConflictsOperationDefinition,
      ),
      /** List all field-level encryption configurations that have been created in CloudFront for this account. */
      listFieldLevelEncryptionConfigs: bindOperation(
        listFieldLevelEncryptionConfigsOperation(),
      ),
      /** Request a list of field-level encryption profiles that have been created in CloudFront for this account. */
      listFieldLevelEncryptionProfiles: bindOperation(
        listFieldLevelEncryptionProfilesOperation(),
      ),
      /** Gets a list of all CloudFront functions in your Amazon Web Services account. */
      listFunctions: bindOperation(listFunctionsOperation()),
      /** Lists invalidation batches. This call returns one page. Use listInvalidationsPages to read subsequent pages. */
      listInvalidations: bindOperation(listInvalidationsOperationDefinition),
      /** Lists the invalidations for a distribution tenant. This call returns one page. Use listInvalidationsForDistributionTenantPages to read subsequent pages. */
      listInvalidationsForDistributionTenant: bindOperation(
        listInvalidationsForDistributionTenantOperationDefinition,
      ),
      /** Gets a list of key groups. */
      listKeyGroups: bindOperation(listKeyGroupsOperation()),
      /** Specifies the key value stores to list. This call returns one page. Use listKeyValueStoresPages to read subsequent pages. */
      listKeyValueStores: bindOperation(listKeyValueStoresOperationDefinition),
      /** Gets the list of CloudFront origin access controls (OACs) in this Amazon Web Services account. This call returns one page. Use listOriginAccessControlsPages to read subsequent pages. */
      listOriginAccessControls: bindOperation(
        listOriginAccessControlsOperationDefinition,
      ),
      /** Gets a list of origin request policies. */
      listOriginRequestPolicies: bindOperation(
        listOriginRequestPoliciesOperation(),
      ),
      /** List all public keys that have been added to CloudFront for this account. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
      listPublicKeys: bindOperation(listPublicKeysOperationDefinition),
      /** Gets a list of real-time log configurations. */
      listRealtimeLogConfigs: bindOperation(listRealtimeLogConfigsOperation()),
      /** Gets a list of response headers policies. */
      listResponseHeadersPolicies: bindOperation(
        listResponseHeadersPoliciesOperation(),
      ),
      /** List streaming distributions. This call returns one page. Use listStreamingDistributionsPages to read subsequent pages. */
      listStreamingDistributions: bindOperation(
        listStreamingDistributionsOperationDefinition,
      ),
      /** List tags for a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
      listTrustStores: bindOperation(listTrustStoresOperationDefinition),
      /** List the CloudFront VPC origins in your account. */
      listVpcOrigins: bindOperation(listVpcOriginsOperation()),
      /** Publishes a connection function. */
      publishConnectionFunction: bindOperation(
        publishConnectionFunctionOperation(),
      ),
      /** Publishes a CloudFront function by copying the function code from the DEVELOPMENT stage to LIVE. This automatically updates all cache behaviors that are using this function to use the newly published copy in the LIVE stage. */
      publishFunction: bindOperation(publishFunctionOperation()),
      /** Creates a resource control policy for a given CloudFront resource. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Add tags to a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests a connection function. */
      testConnectionFunction: bindOperation(testConnectionFunctionOperation()),
      /** Tests a CloudFront function. */
      testFunction: bindOperation(testFunctionOperation()),
      /** Remove tags from a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Anycast static IP list. */
      updateAnycastIpList: bindOperation(updateAnycastIpListOperation()),
      /** Updates a cache policy configuration. */
      updateCachePolicy: bindOperation(updateCachePolicyOperation()),
      /** Update an origin access identity. */
      updateCloudFrontOriginAccessIdentity: bindOperation(
        updateCloudFrontOriginAccessIdentityOperation(),
      ),
      /** Updates a connection function. */
      updateConnectionFunction: bindOperation(
        updateConnectionFunctionOperation(),
      ),
      /** Updates a connection group. */
      updateConnectionGroup: bindOperation(updateConnectionGroupOperation()),
      /** Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to. */
      updateContinuousDeploymentPolicy: bindOperation(
        updateContinuousDeploymentPolicyOperation(),
      ),
      /** Updates the configuration for a CloudFront distribution. */
      updateDistribution: bindOperation(updateDistributionOperation()),
      /** Updates a distribution tenant. */
      updateDistributionTenant: bindOperation(
        updateDistributionTenantOperation(),
      ),
      /** Copies the staging distribution's configuration to its corresponding primary distribution. The primary distribution retains its Aliases (also known as alternate domain names or CNAMEs) and ContinuousDeploymentPolicyId value, but otherwise its configuration is overwritten to match the staging distribution. */
      updateDistributionWithStagingConfig: bindOperation(
        updateDistributionWithStagingConfigOperation(),
      ),
      /** We recommend that you use the UpdateDomainAssociation API operation to move a domain association, as it supports both standard distributions and distribution tenants. AssociateAlias performs similar checks but only supports standard distributions. */
      updateDomainAssociation: bindOperation(
        updateDomainAssociationOperation(),
      ),
      /** Update a field-level encryption configuration. */
      updateFieldLevelEncryptionConfig: bindOperation(
        updateFieldLevelEncryptionConfigOperation(),
      ),
      /** Update a field-level encryption profile. */
      updateFieldLevelEncryptionProfile: bindOperation(
        updateFieldLevelEncryptionProfileOperation(),
      ),
      /** Updates a CloudFront function. */
      updateFunction: bindOperation(updateFunctionOperation()),
      /** Updates a key group. */
      updateKeyGroup: bindOperation(updateKeyGroupOperation()),
      /** Specifies the key value store to update. */
      updateKeyValueStore: bindOperation(updateKeyValueStoreOperation()),
      /** Updates a CloudFront origin access control. */
      updateOriginAccessControl: bindOperation(
        updateOriginAccessControlOperation(),
      ),
      /** Updates an origin request policy configuration. */
      updateOriginRequestPolicy: bindOperation(
        updateOriginRequestPolicyOperation(),
      ),
      /** Update public key information. Note that the only value you can change is the comment. */
      updatePublicKey: bindOperation(updatePublicKeyOperation()),
      /** Updates a real-time log configuration. */
      updateRealtimeLogConfig: bindOperation(
        updateRealtimeLogConfigOperation(),
      ),
      /** Updates a response headers policy. */
      updateResponseHeadersPolicy: bindOperation(
        updateResponseHeadersPolicyOperation(),
      ),
      /** Update a streaming distribution. */
      updateStreamingDistribution: bindOperation(
        updateStreamingDistributionOperation(),
      ),
      /** Updates a trust store. */
      updateTrustStore: bindOperation(updateTrustStoreOperation()),
      /** Update an Amazon CloudFront VPC origin in your account. */
      updateVpcOrigin: bindOperation(updateVpcOriginOperation()),
      /** Verify the DNS configuration for your domain names. This API operation checks whether your domain name points to the correct routing endpoint of the connection group, such as d111111abcdef8.cloudfront.net. You can use this API operation to troubleshoot and resolve DNS configuration issues. */
      verifyDnsConfiguration: bindOperation(verifyDnsConfigurationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCloudFrontOriginAccessIdentitiesPages: bindOperationPages(
        listCloudFrontOriginAccessIdentitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionFunctionsPages: bindOperationPages(
        listConnectionFunctionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionGroupsPages: bindOperationPages(
        listConnectionGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionTenantsPages: bindOperationPages(
        listDistributionTenantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionTenantsByCustomizationPages: bindOperationPages(
        listDistributionTenantsByCustomizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionsPages: bindOperationPages(
        listDistributionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionsByConnectionFunctionPages: bindOperationPages(
        listDistributionsByConnectionFunctionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionsByConnectionModePages: bindOperationPages(
        listDistributionsByConnectionModeOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDistributionsByTrustStorePages: bindOperationPages(
        listDistributionsByTrustStoreOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainConflictsPages: bindOperationPages(
        listDomainConflictsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvalidationsPages: bindOperationPages(
        listInvalidationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvalidationsForDistributionTenantPages: bindOperationPages(
        listInvalidationsForDistributionTenantOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeyValueStoresPages: bindOperationPages(
        listKeyValueStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOriginAccessControlsPages: bindOperationPages(
        listOriginAccessControlsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublicKeysPages: bindOperationPages(
        listPublicKeysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamingDistributionsPages: bindOperationPages(
        listStreamingDistributionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrustStoresPages: bindOperationPages(
        listTrustStoresOperationDefinition,
      ),
    };
  },
);
