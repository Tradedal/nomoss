import { AwsClient } from "@nomoss/aws";
import * as AwsXml from "@nomoss/aws/rest-xml-codecs";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";
import { cloudFrontService } from "./service.js";

const cloudFrontErrors = {
  AccessDenied: {
    name: "AccessDenied",
    retryable: null,
    schema: Schemas.AccessDenied,
  },
  IllegalUpdate: {
    name: "IllegalUpdate",
    retryable: null,
    schema: Schemas.IllegalUpdate,
  },
  InvalidArgument: {
    name: "InvalidArgument",
    retryable: null,
    schema: Schemas.InvalidArgument,
  },
  NoSuchDistribution: {
    name: "NoSuchDistribution",
    retryable: null,
    schema: Schemas.NoSuchDistribution,
  },
  TooManyDistributionCNAMEs: {
    name: "TooManyDistributionCNAMEs",
    retryable: null,
    schema: Schemas.TooManyDistributionCNAMEs,
  },
  EntityLimitExceeded: {
    name: "EntityLimitExceeded",
    retryable: null,
    schema: Schemas.EntityLimitExceeded,
  },
  EntityNotFound: {
    name: "EntityNotFound",
    retryable: null,
    schema: Schemas.EntityNotFound,
  },
  InvalidIfMatchVersion: {
    name: "InvalidIfMatchVersion",
    retryable: null,
    schema: Schemas.InvalidIfMatchVersion,
  },
  PreconditionFailed: {
    name: "PreconditionFailed",
    retryable: null,
    schema: Schemas.PreconditionFailed,
  },
  CNAMEAlreadyExists: {
    name: "CNAMEAlreadyExists",
    retryable: null,
    schema: Schemas.CNAMEAlreadyExists,
  },
  DistributionAlreadyExists: {
    name: "DistributionAlreadyExists",
    retryable: null,
    schema: Schemas.DistributionAlreadyExists,
  },
  IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior: {
    name: "IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior",
    retryable: null,
    schema:
      Schemas.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
  },
  InconsistentQuantities: {
    name: "InconsistentQuantities",
    retryable: null,
    schema: Schemas.InconsistentQuantities,
  },
  InvalidDefaultRootObject: {
    name: "InvalidDefaultRootObject",
    retryable: null,
    schema: Schemas.InvalidDefaultRootObject,
  },
  InvalidErrorCode: {
    name: "InvalidErrorCode",
    retryable: null,
    schema: Schemas.InvalidErrorCode,
  },
  InvalidForwardCookies: {
    name: "InvalidForwardCookies",
    retryable: null,
    schema: Schemas.InvalidForwardCookies,
  },
  InvalidFunctionAssociation: {
    name: "InvalidFunctionAssociation",
    retryable: null,
    schema: Schemas.InvalidFunctionAssociation,
  },
  InvalidGeoRestrictionParameter: {
    name: "InvalidGeoRestrictionParameter",
    retryable: null,
    schema: Schemas.InvalidGeoRestrictionParameter,
  },
  InvalidHeadersForS3Origin: {
    name: "InvalidHeadersForS3Origin",
    retryable: null,
    schema: Schemas.InvalidHeadersForS3Origin,
  },
  InvalidLambdaFunctionAssociation: {
    name: "InvalidLambdaFunctionAssociation",
    retryable: null,
    schema: Schemas.InvalidLambdaFunctionAssociation,
  },
  InvalidLocationCode: {
    name: "InvalidLocationCode",
    retryable: null,
    schema: Schemas.InvalidLocationCode,
  },
  InvalidMinimumProtocolVersion: {
    name: "InvalidMinimumProtocolVersion",
    retryable: null,
    schema: Schemas.InvalidMinimumProtocolVersion,
  },
  InvalidOrigin: {
    name: "InvalidOrigin",
    retryable: null,
    schema: Schemas.InvalidOrigin,
  },
  InvalidOriginAccessControl: {
    name: "InvalidOriginAccessControl",
    retryable: null,
    schema: Schemas.InvalidOriginAccessControl,
  },
  InvalidOriginAccessIdentity: {
    name: "InvalidOriginAccessIdentity",
    retryable: null,
    schema: Schemas.InvalidOriginAccessIdentity,
  },
  InvalidOriginKeepaliveTimeout: {
    name: "InvalidOriginKeepaliveTimeout",
    retryable: null,
    schema: Schemas.InvalidOriginKeepaliveTimeout,
  },
  InvalidOriginReadTimeout: {
    name: "InvalidOriginReadTimeout",
    retryable: null,
    schema: Schemas.InvalidOriginReadTimeout,
  },
  InvalidProtocolSettings: {
    name: "InvalidProtocolSettings",
    retryable: null,
    schema: Schemas.InvalidProtocolSettings,
  },
  InvalidQueryStringParameters: {
    name: "InvalidQueryStringParameters",
    retryable: null,
    schema: Schemas.InvalidQueryStringParameters,
  },
  InvalidRelativePath: {
    name: "InvalidRelativePath",
    retryable: null,
    schema: Schemas.InvalidRelativePath,
  },
  InvalidRequiredProtocol: {
    name: "InvalidRequiredProtocol",
    retryable: null,
    schema: Schemas.InvalidRequiredProtocol,
  },
  InvalidResponseCode: {
    name: "InvalidResponseCode",
    retryable: null,
    schema: Schemas.InvalidResponseCode,
  },
  InvalidTTLOrder: {
    name: "InvalidTTLOrder",
    retryable: null,
    schema: Schemas.InvalidTTLOrder,
  },
  InvalidViewerCertificate: {
    name: "InvalidViewerCertificate",
    retryable: null,
    schema: Schemas.InvalidViewerCertificate,
  },
  InvalidWebACLId: {
    name: "InvalidWebACLId",
    retryable: null,
    schema: Schemas.InvalidWebACLId,
  },
  MissingBody: {
    name: "MissingBody",
    retryable: null,
    schema: Schemas.MissingBody,
  },
  NoSuchCachePolicy: {
    name: "NoSuchCachePolicy",
    retryable: null,
    schema: Schemas.NoSuchCachePolicy,
  },
  NoSuchFieldLevelEncryptionConfig: {
    name: "NoSuchFieldLevelEncryptionConfig",
    retryable: null,
    schema: Schemas.NoSuchFieldLevelEncryptionConfig,
  },
  NoSuchOrigin: {
    name: "NoSuchOrigin",
    retryable: null,
    schema: Schemas.NoSuchOrigin,
  },
  NoSuchOriginRequestPolicy: {
    name: "NoSuchOriginRequestPolicy",
    retryable: null,
    schema: Schemas.NoSuchOriginRequestPolicy,
  },
  NoSuchRealtimeLogConfig: {
    name: "NoSuchRealtimeLogConfig",
    retryable: null,
    schema: Schemas.NoSuchRealtimeLogConfig,
  },
  NoSuchResponseHeadersPolicy: {
    name: "NoSuchResponseHeadersPolicy",
    retryable: null,
    schema: Schemas.NoSuchResponseHeadersPolicy,
  },
  RealtimeLogConfigOwnerMismatch: {
    name: "RealtimeLogConfigOwnerMismatch",
    retryable: null,
    schema: Schemas.RealtimeLogConfigOwnerMismatch,
  },
  TooManyCacheBehaviors: {
    name: "TooManyCacheBehaviors",
    retryable: null,
    schema: Schemas.TooManyCacheBehaviors,
  },
  TooManyCertificates: {
    name: "TooManyCertificates",
    retryable: null,
    schema: Schemas.TooManyCertificates,
  },
  TooManyCookieNamesInWhiteList: {
    name: "TooManyCookieNamesInWhiteList",
    retryable: null,
    schema: Schemas.TooManyCookieNamesInWhiteList,
  },
  TooManyDistributions: {
    name: "TooManyDistributions",
    retryable: null,
    schema: Schemas.TooManyDistributions,
  },
  TooManyDistributionsAssociatedToCachePolicy: {
    name: "TooManyDistributionsAssociatedToCachePolicy",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToCachePolicy,
  },
  TooManyDistributionsAssociatedToFieldLevelEncryptionConfig: {
    name: "TooManyDistributionsAssociatedToFieldLevelEncryptionConfig",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
  },
  TooManyDistributionsAssociatedToKeyGroup: {
    name: "TooManyDistributionsAssociatedToKeyGroup",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToKeyGroup,
  },
  TooManyDistributionsAssociatedToOriginAccessControl: {
    name: "TooManyDistributionsAssociatedToOriginAccessControl",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToOriginAccessControl,
  },
  TooManyDistributionsAssociatedToOriginRequestPolicy: {
    name: "TooManyDistributionsAssociatedToOriginRequestPolicy",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToOriginRequestPolicy,
  },
  TooManyDistributionsAssociatedToResponseHeadersPolicy: {
    name: "TooManyDistributionsAssociatedToResponseHeadersPolicy",
    retryable: null,
    schema: Schemas.TooManyDistributionsAssociatedToResponseHeadersPolicy,
  },
  TooManyDistributionsWithFunctionAssociations: {
    name: "TooManyDistributionsWithFunctionAssociations",
    retryable: null,
    schema: Schemas.TooManyDistributionsWithFunctionAssociations,
  },
  TooManyDistributionsWithLambdaAssociations: {
    name: "TooManyDistributionsWithLambdaAssociations",
    retryable: null,
    schema: Schemas.TooManyDistributionsWithLambdaAssociations,
  },
  TooManyDistributionsWithSingleFunctionARN: {
    name: "TooManyDistributionsWithSingleFunctionARN",
    retryable: null,
    schema: Schemas.TooManyDistributionsWithSingleFunctionARN,
  },
  TooManyFunctionAssociations: {
    name: "TooManyFunctionAssociations",
    retryable: null,
    schema: Schemas.TooManyFunctionAssociations,
  },
  TooManyHeadersInForwardedValues: {
    name: "TooManyHeadersInForwardedValues",
    retryable: null,
    schema: Schemas.TooManyHeadersInForwardedValues,
  },
  TooManyKeyGroupsAssociatedToDistribution: {
    name: "TooManyKeyGroupsAssociatedToDistribution",
    retryable: null,
    schema: Schemas.TooManyKeyGroupsAssociatedToDistribution,
  },
  TooManyLambdaFunctionAssociations: {
    name: "TooManyLambdaFunctionAssociations",
    retryable: null,
    schema: Schemas.TooManyLambdaFunctionAssociations,
  },
  TooManyOriginCustomHeaders: {
    name: "TooManyOriginCustomHeaders",
    retryable: null,
    schema: Schemas.TooManyOriginCustomHeaders,
  },
  TooManyOriginGroupsPerDistribution: {
    name: "TooManyOriginGroupsPerDistribution",
    retryable: null,
    schema: Schemas.TooManyOriginGroupsPerDistribution,
  },
  TooManyOrigins: {
    name: "TooManyOrigins",
    retryable: null,
    schema: Schemas.TooManyOrigins,
  },
  TooManyQueryStringParameters: {
    name: "TooManyQueryStringParameters",
    retryable: null,
    schema: Schemas.TooManyQueryStringParameters,
  },
  TooManyTrustedSigners: {
    name: "TooManyTrustedSigners",
    retryable: null,
    schema: Schemas.TooManyTrustedSigners,
  },
  TrustedKeyGroupDoesNotExist: {
    name: "TrustedKeyGroupDoesNotExist",
    retryable: null,
    schema: Schemas.TrustedKeyGroupDoesNotExist,
  },
  TrustedSignerDoesNotExist: {
    name: "TrustedSignerDoesNotExist",
    retryable: null,
    schema: Schemas.TrustedSignerDoesNotExist,
  },
  EntityAlreadyExists: {
    name: "EntityAlreadyExists",
    retryable: null,
    schema: Schemas.EntityAlreadyExists,
  },
  InvalidTagging: {
    name: "InvalidTagging",
    retryable: null,
    schema: Schemas.InvalidTagging,
  },
  UnsupportedOperation: {
    name: "UnsupportedOperation",
    retryable: null,
    schema: Schemas.UnsupportedOperation,
  },
  CachePolicyAlreadyExists: {
    name: "CachePolicyAlreadyExists",
    retryable: null,
    schema: Schemas.CachePolicyAlreadyExists,
  },
  TooManyCachePolicies: {
    name: "TooManyCachePolicies",
    retryable: null,
    schema: Schemas.TooManyCachePolicies,
  },
  TooManyCookiesInCachePolicy: {
    name: "TooManyCookiesInCachePolicy",
    retryable: null,
    schema: Schemas.TooManyCookiesInCachePolicy,
  },
  TooManyHeadersInCachePolicy: {
    name: "TooManyHeadersInCachePolicy",
    retryable: null,
    schema: Schemas.TooManyHeadersInCachePolicy,
  },
  TooManyQueryStringsInCachePolicy: {
    name: "TooManyQueryStringsInCachePolicy",
    retryable: null,
    schema: Schemas.TooManyQueryStringsInCachePolicy,
  },
  CloudFrontOriginAccessIdentityAlreadyExists: {
    name: "CloudFrontOriginAccessIdentityAlreadyExists",
    retryable: null,
    schema: Schemas.CloudFrontOriginAccessIdentityAlreadyExists,
  },
  TooManyCloudFrontOriginAccessIdentities: {
    name: "TooManyCloudFrontOriginAccessIdentities",
    retryable: null,
    schema: Schemas.TooManyCloudFrontOriginAccessIdentities,
  },
  EntitySizeLimitExceeded: {
    name: "EntitySizeLimitExceeded",
    retryable: null,
    schema: Schemas.EntitySizeLimitExceeded,
  },
  ContinuousDeploymentPolicyAlreadyExists: {
    name: "ContinuousDeploymentPolicyAlreadyExists",
    retryable: null,
    schema: Schemas.ContinuousDeploymentPolicyAlreadyExists,
  },
  StagingDistributionInUse: {
    name: "StagingDistributionInUse",
    retryable: null,
    schema: Schemas.StagingDistributionInUse,
  },
  TooManyContinuousDeploymentPolicies: {
    name: "TooManyContinuousDeploymentPolicies",
    retryable: null,
    schema: Schemas.TooManyContinuousDeploymentPolicies,
  },
  ContinuousDeploymentPolicyInUse: {
    name: "ContinuousDeploymentPolicyInUse",
    retryable: null,
    schema: Schemas.ContinuousDeploymentPolicyInUse,
  },
  IllegalOriginAccessConfiguration: {
    name: "IllegalOriginAccessConfiguration",
    retryable: null,
    schema: Schemas.IllegalOriginAccessConfiguration,
  },
  InvalidDomainNameForOriginAccessControl: {
    name: "InvalidDomainNameForOriginAccessControl",
    retryable: null,
    schema: Schemas.InvalidDomainNameForOriginAccessControl,
  },
  NoSuchContinuousDeploymentPolicy: {
    name: "NoSuchContinuousDeploymentPolicy",
    retryable: null,
    schema: Schemas.NoSuchContinuousDeploymentPolicy,
  },
  InvalidAssociation: {
    name: "InvalidAssociation",
    retryable: null,
    schema: Schemas.InvalidAssociation,
  },
  FieldLevelEncryptionConfigAlreadyExists: {
    name: "FieldLevelEncryptionConfigAlreadyExists",
    retryable: null,
    schema: Schemas.FieldLevelEncryptionConfigAlreadyExists,
  },
  NoSuchFieldLevelEncryptionProfile: {
    name: "NoSuchFieldLevelEncryptionProfile",
    retryable: null,
    schema: Schemas.NoSuchFieldLevelEncryptionProfile,
  },
  QueryArgProfileEmpty: {
    name: "QueryArgProfileEmpty",
    retryable: null,
    schema: Schemas.QueryArgProfileEmpty,
  },
  TooManyFieldLevelEncryptionConfigs: {
    name: "TooManyFieldLevelEncryptionConfigs",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionConfigs,
  },
  TooManyFieldLevelEncryptionContentTypeProfiles: {
    name: "TooManyFieldLevelEncryptionContentTypeProfiles",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionContentTypeProfiles,
  },
  TooManyFieldLevelEncryptionQueryArgProfiles: {
    name: "TooManyFieldLevelEncryptionQueryArgProfiles",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionQueryArgProfiles,
  },
  FieldLevelEncryptionProfileAlreadyExists: {
    name: "FieldLevelEncryptionProfileAlreadyExists",
    retryable: null,
    schema: Schemas.FieldLevelEncryptionProfileAlreadyExists,
  },
  FieldLevelEncryptionProfileSizeExceeded: {
    name: "FieldLevelEncryptionProfileSizeExceeded",
    retryable: null,
    schema: Schemas.FieldLevelEncryptionProfileSizeExceeded,
  },
  NoSuchPublicKey: {
    name: "NoSuchPublicKey",
    retryable: null,
    schema: Schemas.NoSuchPublicKey,
  },
  TooManyFieldLevelEncryptionEncryptionEntities: {
    name: "TooManyFieldLevelEncryptionEncryptionEntities",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionEncryptionEntities,
  },
  TooManyFieldLevelEncryptionFieldPatterns: {
    name: "TooManyFieldLevelEncryptionFieldPatterns",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionFieldPatterns,
  },
  TooManyFieldLevelEncryptionProfiles: {
    name: "TooManyFieldLevelEncryptionProfiles",
    retryable: null,
    schema: Schemas.TooManyFieldLevelEncryptionProfiles,
  },
  FunctionAlreadyExists: {
    name: "FunctionAlreadyExists",
    retryable: null,
    schema: Schemas.FunctionAlreadyExists,
  },
  FunctionSizeLimitExceeded: {
    name: "FunctionSizeLimitExceeded",
    retryable: null,
    schema: Schemas.FunctionSizeLimitExceeded,
  },
  TooManyFunctions: {
    name: "TooManyFunctions",
    retryable: null,
    schema: Schemas.TooManyFunctions,
  },
  BatchTooLarge: {
    name: "BatchTooLarge",
    retryable: null,
    schema: Schemas.BatchTooLarge,
  },
  TooManyInvalidationsInProgress: {
    name: "TooManyInvalidationsInProgress",
    retryable: null,
    schema: Schemas.TooManyInvalidationsInProgress,
  },
  KeyGroupAlreadyExists: {
    name: "KeyGroupAlreadyExists",
    retryable: null,
    schema: Schemas.KeyGroupAlreadyExists,
  },
  TooManyKeyGroups: {
    name: "TooManyKeyGroups",
    retryable: null,
    schema: Schemas.TooManyKeyGroups,
  },
  TooManyPublicKeysInKeyGroup: {
    name: "TooManyPublicKeysInKeyGroup",
    retryable: null,
    schema: Schemas.TooManyPublicKeysInKeyGroup,
  },
  MonitoringSubscriptionAlreadyExists: {
    name: "MonitoringSubscriptionAlreadyExists",
    retryable: null,
    schema: Schemas.MonitoringSubscriptionAlreadyExists,
  },
  OriginAccessControlAlreadyExists: {
    name: "OriginAccessControlAlreadyExists",
    retryable: null,
    schema: Schemas.OriginAccessControlAlreadyExists,
  },
  TooManyOriginAccessControls: {
    name: "TooManyOriginAccessControls",
    retryable: null,
    schema: Schemas.TooManyOriginAccessControls,
  },
  OriginRequestPolicyAlreadyExists: {
    name: "OriginRequestPolicyAlreadyExists",
    retryable: null,
    schema: Schemas.OriginRequestPolicyAlreadyExists,
  },
  TooManyCookiesInOriginRequestPolicy: {
    name: "TooManyCookiesInOriginRequestPolicy",
    retryable: null,
    schema: Schemas.TooManyCookiesInOriginRequestPolicy,
  },
  TooManyHeadersInOriginRequestPolicy: {
    name: "TooManyHeadersInOriginRequestPolicy",
    retryable: null,
    schema: Schemas.TooManyHeadersInOriginRequestPolicy,
  },
  TooManyOriginRequestPolicies: {
    name: "TooManyOriginRequestPolicies",
    retryable: null,
    schema: Schemas.TooManyOriginRequestPolicies,
  },
  TooManyQueryStringsInOriginRequestPolicy: {
    name: "TooManyQueryStringsInOriginRequestPolicy",
    retryable: null,
    schema: Schemas.TooManyQueryStringsInOriginRequestPolicy,
  },
  PublicKeyAlreadyExists: {
    name: "PublicKeyAlreadyExists",
    retryable: null,
    schema: Schemas.PublicKeyAlreadyExists,
  },
  TooManyPublicKeys: {
    name: "TooManyPublicKeys",
    retryable: null,
    schema: Schemas.TooManyPublicKeys,
  },
  RealtimeLogConfigAlreadyExists: {
    name: "RealtimeLogConfigAlreadyExists",
    retryable: null,
    schema: Schemas.RealtimeLogConfigAlreadyExists,
  },
  TooManyRealtimeLogConfigs: {
    name: "TooManyRealtimeLogConfigs",
    retryable: null,
    schema: Schemas.TooManyRealtimeLogConfigs,
  },
  ResponseHeadersPolicyAlreadyExists: {
    name: "ResponseHeadersPolicyAlreadyExists",
    retryable: null,
    schema: Schemas.ResponseHeadersPolicyAlreadyExists,
  },
  TooLongCSPInResponseHeadersPolicy: {
    name: "TooLongCSPInResponseHeadersPolicy",
    retryable: null,
    schema: Schemas.TooLongCSPInResponseHeadersPolicy,
  },
  TooManyCustomHeadersInResponseHeadersPolicy: {
    name: "TooManyCustomHeadersInResponseHeadersPolicy",
    retryable: null,
    schema: Schemas.TooManyCustomHeadersInResponseHeadersPolicy,
  },
  TooManyRemoveHeadersInResponseHeadersPolicy: {
    name: "TooManyRemoveHeadersInResponseHeadersPolicy",
    retryable: null,
    schema: Schemas.TooManyRemoveHeadersInResponseHeadersPolicy,
  },
  TooManyResponseHeadersPolicies: {
    name: "TooManyResponseHeadersPolicies",
    retryable: null,
    schema: Schemas.TooManyResponseHeadersPolicies,
  },
  StreamingDistributionAlreadyExists: {
    name: "StreamingDistributionAlreadyExists",
    retryable: null,
    schema: Schemas.StreamingDistributionAlreadyExists,
  },
  TooManyStreamingDistributionCNAMEs: {
    name: "TooManyStreamingDistributionCNAMEs",
    retryable: null,
    schema: Schemas.TooManyStreamingDistributionCNAMEs,
  },
  TooManyStreamingDistributions: {
    name: "TooManyStreamingDistributions",
    retryable: null,
    schema: Schemas.TooManyStreamingDistributions,
  },
  CannotDeleteEntityWhileInUse: {
    name: "CannotDeleteEntityWhileInUse",
    retryable: null,
    schema: Schemas.CannotDeleteEntityWhileInUse,
  },
  IllegalDelete: {
    name: "IllegalDelete",
    retryable: null,
    schema: Schemas.IllegalDelete,
  },
  CachePolicyInUse: {
    name: "CachePolicyInUse",
    retryable: null,
    schema: Schemas.CachePolicyInUse,
  },
  CloudFrontOriginAccessIdentityInUse: {
    name: "CloudFrontOriginAccessIdentityInUse",
    retryable: null,
    schema: Schemas.CloudFrontOriginAccessIdentityInUse,
  },
  NoSuchCloudFrontOriginAccessIdentity: {
    name: "NoSuchCloudFrontOriginAccessIdentity",
    retryable: null,
    schema: Schemas.NoSuchCloudFrontOriginAccessIdentity,
  },
  ResourceNotDisabled: {
    name: "ResourceNotDisabled",
    retryable: null,
    schema: Schemas.ResourceNotDisabled,
  },
  DistributionNotDisabled: {
    name: "DistributionNotDisabled",
    retryable: null,
    schema: Schemas.DistributionNotDisabled,
  },
  ResourceInUse: {
    name: "ResourceInUse",
    retryable: null,
    schema: Schemas.ResourceInUse,
  },
  FieldLevelEncryptionConfigInUse: {
    name: "FieldLevelEncryptionConfigInUse",
    retryable: null,
    schema: Schemas.FieldLevelEncryptionConfigInUse,
  },
  FieldLevelEncryptionProfileInUse: {
    name: "FieldLevelEncryptionProfileInUse",
    retryable: null,
    schema: Schemas.FieldLevelEncryptionProfileInUse,
  },
  FunctionInUse: {
    name: "FunctionInUse",
    retryable: null,
    schema: Schemas.FunctionInUse,
  },
  NoSuchFunctionExists: {
    name: "NoSuchFunctionExists",
    retryable: null,
    schema: Schemas.NoSuchFunctionExists,
  },
  NoSuchResource: {
    name: "NoSuchResource",
    retryable: null,
    schema: Schemas.NoSuchResource,
  },
  NoSuchMonitoringSubscription: {
    name: "NoSuchMonitoringSubscription",
    retryable: null,
    schema: Schemas.NoSuchMonitoringSubscription,
  },
  NoSuchOriginAccessControl: {
    name: "NoSuchOriginAccessControl",
    retryable: null,
    schema: Schemas.NoSuchOriginAccessControl,
  },
  OriginAccessControlInUse: {
    name: "OriginAccessControlInUse",
    retryable: null,
    schema: Schemas.OriginAccessControlInUse,
  },
  OriginRequestPolicyInUse: {
    name: "OriginRequestPolicyInUse",
    retryable: null,
    schema: Schemas.OriginRequestPolicyInUse,
  },
  PublicKeyInUse: {
    name: "PublicKeyInUse",
    retryable: null,
    schema: Schemas.PublicKeyInUse,
  },
  RealtimeLogConfigInUse: {
    name: "RealtimeLogConfigInUse",
    retryable: null,
    schema: Schemas.RealtimeLogConfigInUse,
  },
  ResponseHeadersPolicyInUse: {
    name: "ResponseHeadersPolicyInUse",
    retryable: null,
    schema: Schemas.ResponseHeadersPolicyInUse,
  },
  NoSuchStreamingDistribution: {
    name: "NoSuchStreamingDistribution",
    retryable: null,
    schema: Schemas.NoSuchStreamingDistribution,
  },
  StreamingDistributionNotDisabled: {
    name: "StreamingDistributionNotDisabled",
    retryable: null,
    schema: Schemas.StreamingDistributionNotDisabled,
  },
  NoSuchInvalidation: {
    name: "NoSuchInvalidation",
    retryable: null,
    schema: Schemas.NoSuchInvalidation,
  },
  TestFunctionFailed: {
    name: "TestFunctionFailed",
    retryable: null,
    schema: Schemas.TestFunctionFailed,
  },
  CannotChangeImmutablePublicKeyFields: {
    name: "CannotChangeImmutablePublicKeyFields",
    retryable: null,
    schema: Schemas.CannotChangeImmutablePublicKeyFields,
  },
  CannotUpdateEntityWhileInUse: {
    name: "CannotUpdateEntityWhileInUse",
    retryable: null,
    schema: Schemas.CannotUpdateEntityWhileInUse,
  },
};

const associateAliasOperation = {
  name: "AssociateAlias",
  method: "PUT",
  path: "/2020-05-31/distribution/:TargetDistributionId/associate-alias",
  requestFields: {
    params: Schemas.AssociateAliasRequest.mapFields(
      Fx.Struct.pick(["TargetDistributionId"]),
    ),
    query: Schemas.AssociateAliasRequest.mapFields(Fx.Struct.pick(["Alias"])),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.AssociateAliasRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.TooManyDistributionCNAMEs,
  ],
} as const;

const associateDistributionTenantWebACLOperation = {
  name: "AssociateDistributionTenantWebACL",
  method: "PUT",
  path: "/2020-05-31/distribution-tenant/:Id/associate-web-acl",
  requestFields: {
    params: Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.AssociateDistributionTenantWebACLRequest.mapFields(
        Fx.Struct.pick(["WebACLArn"]),
      ),
      Schemas.AssociateDistributionTenantWebACLRequest.xmlFields(["WebACLArn"]),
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
          etag: Fx.Schema.toCodecStringTree(
            Schemas.AssociateDistributionTenantWebACLResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Id", "WebACLArn"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const associateDistributionWebACLOperation = {
  name: "AssociateDistributionWebACL",
  method: "PUT",
  path: "/2020-05-31/distribution/:Id/associate-web-acl",
  requestFields: {
    params: Schemas.AssociateDistributionWebACLRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.AssociateDistributionWebACLRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.AssociateDistributionWebACLRequest.mapFields(
        Fx.Struct.pick(["WebACLArn"]),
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
          etag: Fx.Schema.toCodecStringTree(
            Schemas.AssociateDistributionWebACLResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Id", "WebACLArn"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const copyDistributionOperation = {
  name: "CopyDistribution",
  method: "POST",
  path: "/2020-05-31/distribution/:PrimaryDistributionId/copy",
  requestFields: {
    params: Schemas.CopyDistributionRequest.mapFields(
      Fx.Struct.pick(["PrimaryDistributionId"]),
    ),
    headers: Schemas.CopyDistributionRequest.mapFields(
      Fx.Struct.pick(["Staging", "IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CopyDistributionRequest.mapFields(
        Fx.Struct.pick(["Enabled", "CallerReference"]),
      ),
      Schemas.CopyDistributionRequest.xmlFields(["Enabled", "CallerReference"]),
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CopyDistributionResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CopyDistributionResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.DistributionAlreadyExists,
    cloudFrontErrors.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidDefaultRootObject,
    cloudFrontErrors.InvalidErrorCode,
    cloudFrontErrors.InvalidForwardCookies,
    cloudFrontErrors.InvalidFunctionAssociation,
    cloudFrontErrors.InvalidGeoRestrictionParameter,
    cloudFrontErrors.InvalidHeadersForS3Origin,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.InvalidLambdaFunctionAssociation,
    cloudFrontErrors.InvalidLocationCode,
    cloudFrontErrors.InvalidMinimumProtocolVersion,
    cloudFrontErrors.InvalidOrigin,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidOriginKeepaliveTimeout,
    cloudFrontErrors.InvalidOriginReadTimeout,
    cloudFrontErrors.InvalidProtocolSettings,
    cloudFrontErrors.InvalidQueryStringParameters,
    cloudFrontErrors.InvalidRelativePath,
    cloudFrontErrors.InvalidRequiredProtocol,
    cloudFrontErrors.InvalidResponseCode,
    cloudFrontErrors.InvalidTTLOrder,
    cloudFrontErrors.InvalidViewerCertificate,
    cloudFrontErrors.InvalidWebACLId,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchOrigin,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.RealtimeLogConfigOwnerMismatch,
    cloudFrontErrors.TooManyCacheBehaviors,
    cloudFrontErrors.TooManyCertificates,
    cloudFrontErrors.TooManyCookieNamesInWhiteList,
    cloudFrontErrors.TooManyDistributionCNAMEs,
    cloudFrontErrors.TooManyDistributions,
    cloudFrontErrors.TooManyDistributionsAssociatedToCachePolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
    cloudFrontErrors.TooManyDistributionsAssociatedToKeyGroup,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginAccessControl,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginRequestPolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToResponseHeadersPolicy,
    cloudFrontErrors.TooManyDistributionsWithFunctionAssociations,
    cloudFrontErrors.TooManyDistributionsWithLambdaAssociations,
    cloudFrontErrors.TooManyDistributionsWithSingleFunctionARN,
    cloudFrontErrors.TooManyFunctionAssociations,
    cloudFrontErrors.TooManyHeadersInForwardedValues,
    cloudFrontErrors.TooManyKeyGroupsAssociatedToDistribution,
    cloudFrontErrors.TooManyLambdaFunctionAssociations,
    cloudFrontErrors.TooManyOriginCustomHeaders,
    cloudFrontErrors.TooManyOriginGroupsPerDistribution,
    cloudFrontErrors.TooManyOrigins,
    cloudFrontErrors.TooManyQueryStringParameters,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedKeyGroupDoesNotExist,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const createAnycastIpListOperation = {
  name: "CreateAnycastIpList",
  method: "POST",
  path: "/2020-05-31/anycast-ip-list",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAnycastIpListRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["AnycastIpList"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateAnycastIpListResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["AnycastIpList"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const createCachePolicyOperation = {
  name: "CreateCachePolicy",
  method: "POST",
  path: "/2020-05-31/cache-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateCachePolicyRequest.mapFields(
        Fx.Struct.pick(["CachePolicyConfig"]),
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
            Fx.Struct.pick(["CachePolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateCachePolicyResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateCachePolicyResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CachePolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CachePolicyAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.TooManyCachePolicies,
    cloudFrontErrors.TooManyCookiesInCachePolicy,
    cloudFrontErrors.TooManyHeadersInCachePolicy,
    cloudFrontErrors.TooManyQueryStringsInCachePolicy,
  ],
} as const;

const createCloudFrontOriginAccessIdentityOperation = {
  name: "CreateCloudFrontOriginAccessIdentity",
  method: "POST",
  path: "/2020-05-31/origin-access-identity/cloudfront",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateCloudFrontOriginAccessIdentityRequest.mapFields(
        Fx.Struct.pick(["CloudFrontOriginAccessIdentityConfig"]),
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
            Fx.Struct.pick(["CloudFrontOriginAccessIdentity"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateCloudFrontOriginAccessIdentityResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateCloudFrontOriginAccessIdentityResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CloudFrontOriginAccessIdentity"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.CloudFrontOriginAccessIdentityAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.TooManyCloudFrontOriginAccessIdentities,
  ],
} as const;

const createConnectionFunctionOperation = {
  name: "CreateConnectionFunction",
  method: "POST",
  path: "/2020-05-31/connection-function",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateConnectionFunctionRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["ConnectionFunctionSummary"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateConnectionFunctionResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateConnectionFunctionResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionFunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntitySizeLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const createConnectionGroupOperation = {
  name: "CreateConnectionGroup",
  method: "POST",
  path: "/2020-05-31/connection-group",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateConnectionGroupRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["ConnectionGroup"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateConnectionGroupResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
  ],
} as const;

const createContinuousDeploymentPolicyOperation = {
  name: "CreateContinuousDeploymentPolicy",
  method: "POST",
  path: "/2020-05-31/continuous-deployment-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateContinuousDeploymentPolicyRequest.mapFields(
        Fx.Struct.pick(["ContinuousDeploymentPolicyConfig"]),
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
            Fx.Struct.pick(["ContinuousDeploymentPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateContinuousDeploymentPolicyResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateContinuousDeploymentPolicyResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ContinuousDeploymentPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.ContinuousDeploymentPolicyAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.StagingDistributionInUse,
    cloudFrontErrors.TooManyContinuousDeploymentPolicies,
  ],
} as const;

const createDistributionOperation = {
  name: "CreateDistribution",
  method: "POST",
  path: "/2020-05-31/distribution",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateDistributionRequest.mapFields(
        Fx.Struct.pick(["DistributionConfig"]),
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateDistributionResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateDistributionResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.ContinuousDeploymentPolicyInUse,
    cloudFrontErrors.DistributionAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
    cloudFrontErrors.IllegalOriginAccessConfiguration,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidDefaultRootObject,
    cloudFrontErrors.InvalidDomainNameForOriginAccessControl,
    cloudFrontErrors.InvalidErrorCode,
    cloudFrontErrors.InvalidForwardCookies,
    cloudFrontErrors.InvalidFunctionAssociation,
    cloudFrontErrors.InvalidGeoRestrictionParameter,
    cloudFrontErrors.InvalidHeadersForS3Origin,
    cloudFrontErrors.InvalidLambdaFunctionAssociation,
    cloudFrontErrors.InvalidLocationCode,
    cloudFrontErrors.InvalidMinimumProtocolVersion,
    cloudFrontErrors.InvalidOrigin,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidOriginKeepaliveTimeout,
    cloudFrontErrors.InvalidOriginReadTimeout,
    cloudFrontErrors.InvalidProtocolSettings,
    cloudFrontErrors.InvalidQueryStringParameters,
    cloudFrontErrors.InvalidRelativePath,
    cloudFrontErrors.InvalidRequiredProtocol,
    cloudFrontErrors.InvalidResponseCode,
    cloudFrontErrors.InvalidTTLOrder,
    cloudFrontErrors.InvalidViewerCertificate,
    cloudFrontErrors.InvalidWebACLId,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchOrigin,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.RealtimeLogConfigOwnerMismatch,
    cloudFrontErrors.TooManyCacheBehaviors,
    cloudFrontErrors.TooManyCertificates,
    cloudFrontErrors.TooManyCookieNamesInWhiteList,
    cloudFrontErrors.TooManyDistributionCNAMEs,
    cloudFrontErrors.TooManyDistributions,
    cloudFrontErrors.TooManyDistributionsAssociatedToCachePolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
    cloudFrontErrors.TooManyDistributionsAssociatedToKeyGroup,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginAccessControl,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginRequestPolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToResponseHeadersPolicy,
    cloudFrontErrors.TooManyDistributionsWithFunctionAssociations,
    cloudFrontErrors.TooManyDistributionsWithLambdaAssociations,
    cloudFrontErrors.TooManyDistributionsWithSingleFunctionARN,
    cloudFrontErrors.TooManyFunctionAssociations,
    cloudFrontErrors.TooManyHeadersInForwardedValues,
    cloudFrontErrors.TooManyKeyGroupsAssociatedToDistribution,
    cloudFrontErrors.TooManyLambdaFunctionAssociations,
    cloudFrontErrors.TooManyOriginCustomHeaders,
    cloudFrontErrors.TooManyOriginGroupsPerDistribution,
    cloudFrontErrors.TooManyOrigins,
    cloudFrontErrors.TooManyQueryStringParameters,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedKeyGroupDoesNotExist,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const createDistributionTenantOperation = {
  name: "CreateDistributionTenant",
  method: "POST",
  path: "/2020-05-31/distribution-tenant",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateDistributionTenantRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["DistributionTenant"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateDistributionTenantResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["DistributionTenant"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidAssociation,
    cloudFrontErrors.InvalidTagging,
  ],
} as const;

const createDistributionWithTagsOperation = {
  name: "CreateDistributionWithTags",
  method: "POST",
  path: "/2020-05-31/distribution",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateDistributionWithTagsRequest.mapFields(
        Fx.Struct.pick(["DistributionConfigWithTags"]),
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateDistributionWithTagsResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateDistributionWithTagsResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.ContinuousDeploymentPolicyInUse,
    cloudFrontErrors.DistributionAlreadyExists,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
    cloudFrontErrors.IllegalOriginAccessConfiguration,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidDefaultRootObject,
    cloudFrontErrors.InvalidDomainNameForOriginAccessControl,
    cloudFrontErrors.InvalidErrorCode,
    cloudFrontErrors.InvalidForwardCookies,
    cloudFrontErrors.InvalidFunctionAssociation,
    cloudFrontErrors.InvalidGeoRestrictionParameter,
    cloudFrontErrors.InvalidHeadersForS3Origin,
    cloudFrontErrors.InvalidLambdaFunctionAssociation,
    cloudFrontErrors.InvalidLocationCode,
    cloudFrontErrors.InvalidMinimumProtocolVersion,
    cloudFrontErrors.InvalidOrigin,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidOriginKeepaliveTimeout,
    cloudFrontErrors.InvalidOriginReadTimeout,
    cloudFrontErrors.InvalidProtocolSettings,
    cloudFrontErrors.InvalidQueryStringParameters,
    cloudFrontErrors.InvalidRelativePath,
    cloudFrontErrors.InvalidRequiredProtocol,
    cloudFrontErrors.InvalidResponseCode,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.InvalidTTLOrder,
    cloudFrontErrors.InvalidViewerCertificate,
    cloudFrontErrors.InvalidWebACLId,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchOrigin,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.RealtimeLogConfigOwnerMismatch,
    cloudFrontErrors.TooManyCacheBehaviors,
    cloudFrontErrors.TooManyCertificates,
    cloudFrontErrors.TooManyCookieNamesInWhiteList,
    cloudFrontErrors.TooManyDistributionCNAMEs,
    cloudFrontErrors.TooManyDistributions,
    cloudFrontErrors.TooManyDistributionsAssociatedToCachePolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
    cloudFrontErrors.TooManyDistributionsAssociatedToKeyGroup,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginAccessControl,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginRequestPolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToResponseHeadersPolicy,
    cloudFrontErrors.TooManyDistributionsWithFunctionAssociations,
    cloudFrontErrors.TooManyDistributionsWithLambdaAssociations,
    cloudFrontErrors.TooManyDistributionsWithSingleFunctionARN,
    cloudFrontErrors.TooManyFunctionAssociations,
    cloudFrontErrors.TooManyHeadersInForwardedValues,
    cloudFrontErrors.TooManyKeyGroupsAssociatedToDistribution,
    cloudFrontErrors.TooManyLambdaFunctionAssociations,
    cloudFrontErrors.TooManyOriginCustomHeaders,
    cloudFrontErrors.TooManyOriginGroupsPerDistribution,
    cloudFrontErrors.TooManyOrigins,
    cloudFrontErrors.TooManyQueryStringParameters,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedKeyGroupDoesNotExist,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const createFieldLevelEncryptionConfigOperation = {
  name: "CreateFieldLevelEncryptionConfig",
  method: "POST",
  path: "/2020-05-31/field-level-encryption",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateFieldLevelEncryptionConfigRequest.mapFields(
        Fx.Struct.pick(["FieldLevelEncryptionConfig"]),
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
            Fx.Struct.pick(["FieldLevelEncryption"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateFieldLevelEncryptionConfigResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateFieldLevelEncryptionConfigResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryption"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.FieldLevelEncryptionConfigAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
    cloudFrontErrors.QueryArgProfileEmpty,
    cloudFrontErrors.TooManyFieldLevelEncryptionConfigs,
    cloudFrontErrors.TooManyFieldLevelEncryptionContentTypeProfiles,
    cloudFrontErrors.TooManyFieldLevelEncryptionQueryArgProfiles,
  ],
} as const;

const createFieldLevelEncryptionProfileOperation = {
  name: "CreateFieldLevelEncryptionProfile",
  method: "POST",
  path: "/2020-05-31/field-level-encryption-profile",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateFieldLevelEncryptionProfileRequest.mapFields(
        Fx.Struct.pick(["FieldLevelEncryptionProfileConfig"]),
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
            Fx.Struct.pick(["FieldLevelEncryptionProfile"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateFieldLevelEncryptionProfileResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateFieldLevelEncryptionProfileResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryptionProfile"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.FieldLevelEncryptionProfileAlreadyExists,
    cloudFrontErrors.FieldLevelEncryptionProfileSizeExceeded,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchPublicKey,
    cloudFrontErrors.TooManyFieldLevelEncryptionEncryptionEntities,
    cloudFrontErrors.TooManyFieldLevelEncryptionFieldPatterns,
    cloudFrontErrors.TooManyFieldLevelEncryptionProfiles,
  ],
} as const;

const createFunctionOperation = {
  name: "CreateFunction",
  method: "POST",
  path: "/2020-05-31/function",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateFunctionRequest.mapFields(
        Fx.Struct.pick(["FunctionConfig", "FunctionCode", "Tags", "Name"]),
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
            Fx.Struct.pick(["FunctionSummary"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateFunctionResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateFunctionResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.FunctionAlreadyExists,
    cloudFrontErrors.FunctionSizeLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.TooManyFunctions,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const createInvalidationOperation = {
  name: "CreateInvalidation",
  method: "POST",
  path: "/2020-05-31/distribution/:DistributionId/invalidation",
  requestFields: {
    params: Schemas.CreateInvalidationRequest.mapFields(
      Fx.Struct.pick(["DistributionId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateInvalidationRequest.mapFields(
        Fx.Struct.pick(["InvalidationBatch"]),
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
            Fx.Struct.pick(["Invalidation"]),
          ),
          false,
        ),
        headers: {
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateInvalidationResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Invalidation"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.BatchTooLarge,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.TooManyInvalidationsInProgress,
  ],
} as const;

const createInvalidationForDistributionTenantOperation = {
  name: "CreateInvalidationForDistributionTenant",
  method: "POST",
  path: "/2020-05-31/distribution-tenant/:Id/invalidation",
  requestFields: {
    params: Schemas.CreateInvalidationForDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateInvalidationForDistributionTenantRequest.mapFields(
        Fx.Struct.pick(["InvalidationBatch"]),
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
            Fx.Struct.pick(["Invalidation"]),
          ),
          false,
        ),
        headers: {
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateInvalidationForDistributionTenantResult.fields
              .Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Invalidation"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.BatchTooLarge,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.TooManyInvalidationsInProgress,
  ],
} as const;

const createKeyGroupOperation = {
  name: "CreateKeyGroup",
  method: "POST",
  path: "/2020-05-31/key-group",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateKeyGroupRequest.mapFields(
        Fx.Struct.pick(["KeyGroupConfig"]),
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
          Schemas.CreateKeyGroupResult.mapFields(Fx.Struct.pick(["KeyGroup"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateKeyGroupResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateKeyGroupResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.KeyGroupAlreadyExists,
    cloudFrontErrors.TooManyKeyGroups,
    cloudFrontErrors.TooManyPublicKeysInKeyGroup,
  ],
} as const;

const createKeyValueStoreOperation = {
  name: "CreateKeyValueStore",
  method: "POST",
  path: "/2020-05-31/key-value-store",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateKeyValueStoreRequest.mapFields(
        Fx.Struct.pick(["Comment", "ImportSource", "Tags", "Name"]),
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
            Fx.Struct.pick(["KeyValueStore"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateKeyValueStoreResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateKeyValueStoreResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyValueStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntitySizeLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const createMonitoringSubscriptionOperation = {
  name: "CreateMonitoringSubscription",
  method: "POST",
  path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
  requestFields: {
    params: Schemas.CreateMonitoringSubscriptionRequest.mapFields(
      Fx.Struct.pick(["DistributionId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateMonitoringSubscriptionRequest.mapFields(
        Fx.Struct.pick(["MonitoringSubscription"]),
      ),
      Schemas.CreateMonitoringSubscriptionRequest.fields.MonitoringSubscription,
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
      Fx.Struct.pick(["MonitoringSubscription"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.MonitoringSubscriptionAlreadyExists,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const createOriginAccessControlOperation = {
  name: "CreateOriginAccessControl",
  method: "POST",
  path: "/2020-05-31/origin-access-control",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateOriginAccessControlRequest.mapFields(
        Fx.Struct.pick(["OriginAccessControlConfig"]),
      ),
      Schemas.CreateOriginAccessControlRequest.fields.OriginAccessControlConfig,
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
            Fx.Struct.pick(["OriginAccessControl"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateOriginAccessControlResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateOriginAccessControlResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginAccessControl"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.OriginAccessControlAlreadyExists,
    cloudFrontErrors.TooManyOriginAccessControls,
  ],
} as const;

const createOriginRequestPolicyOperation = {
  name: "CreateOriginRequestPolicy",
  method: "POST",
  path: "/2020-05-31/origin-request-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateOriginRequestPolicyRequest.mapFields(
        Fx.Struct.pick(["OriginRequestPolicyConfig"]),
      ),
      Schemas.CreateOriginRequestPolicyRequest.fields.OriginRequestPolicyConfig,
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
            Fx.Struct.pick(["OriginRequestPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateOriginRequestPolicyResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateOriginRequestPolicyResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginRequestPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.OriginRequestPolicyAlreadyExists,
    cloudFrontErrors.TooManyCookiesInOriginRequestPolicy,
    cloudFrontErrors.TooManyHeadersInOriginRequestPolicy,
    cloudFrontErrors.TooManyOriginRequestPolicies,
    cloudFrontErrors.TooManyQueryStringsInOriginRequestPolicy,
  ],
} as const;

const createPublicKeyOperation = {
  name: "CreatePublicKey",
  method: "POST",
  path: "/2020-05-31/public-key",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreatePublicKeyRequest.mapFields(
        Fx.Struct.pick(["PublicKeyConfig"]),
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
            Fx.Struct.pick(["PublicKey"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreatePublicKeyResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreatePublicKeyResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["PublicKey"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.PublicKeyAlreadyExists,
    cloudFrontErrors.TooManyPublicKeys,
  ],
} as const;

const createRealtimeLogConfigOperation = {
  name: "CreateRealtimeLogConfig",
  method: "POST",
  path: "/2020-05-31/realtime-log-config",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateRealtimeLogConfigRequest.mapFields(
        Fx.Struct.pick(["Fields", "EndPoints", "SamplingRate", "Name"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.RealtimeLogConfigAlreadyExists,
    cloudFrontErrors.TooManyRealtimeLogConfigs,
  ],
} as const;

const createResponseHeadersPolicyOperation = {
  name: "CreateResponseHeadersPolicy",
  method: "POST",
  path: "/2020-05-31/response-headers-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateResponseHeadersPolicyRequest.mapFields(
        Fx.Struct.pick(["ResponseHeadersPolicyConfig"]),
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
            Fx.Struct.pick(["ResponseHeadersPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateResponseHeadersPolicyResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateResponseHeadersPolicyResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ResponseHeadersPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.ResponseHeadersPolicyAlreadyExists,
    cloudFrontErrors.TooLongCSPInResponseHeadersPolicy,
    cloudFrontErrors.TooManyCustomHeadersInResponseHeadersPolicy,
    cloudFrontErrors.TooManyRemoveHeadersInResponseHeadersPolicy,
    cloudFrontErrors.TooManyResponseHeadersPolicies,
  ],
} as const;

const createStreamingDistributionOperation = {
  name: "CreateStreamingDistribution",
  method: "POST",
  path: "/2020-05-31/streaming-distribution",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateStreamingDistributionRequest.mapFields(
        Fx.Struct.pick(["StreamingDistributionConfig"]),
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
            Fx.Struct.pick(["StreamingDistribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateStreamingDistributionResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateStreamingDistributionResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["StreamingDistribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidOrigin,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.StreamingDistributionAlreadyExists,
    cloudFrontErrors.TooManyStreamingDistributionCNAMEs,
    cloudFrontErrors.TooManyStreamingDistributions,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const createStreamingDistributionWithTagsOperation = {
  name: "CreateStreamingDistributionWithTags",
  method: "POST",
  path: "/2020-05-31/streaming-distribution",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateStreamingDistributionWithTagsRequest.mapFields(
        Fx.Struct.pick(["StreamingDistributionConfigWithTags"]),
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
            Fx.Struct.pick(["StreamingDistribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateStreamingDistributionWithTagsResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateStreamingDistributionWithTagsResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["StreamingDistribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidOrigin,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.StreamingDistributionAlreadyExists,
    cloudFrontErrors.TooManyStreamingDistributionCNAMEs,
    cloudFrontErrors.TooManyStreamingDistributions,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const createTrustStoreOperation = {
  name: "CreateTrustStore",
  method: "POST",
  path: "/2020-05-31/trust-store",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateTrustStoreRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["TrustStore"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateTrustStoreResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["TrustStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
  ],
} as const;

const createVpcOriginOperation = {
  name: "CreateVpcOrigin",
  method: "POST",
  path: "/2020-05-31/vpc-origin",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateVpcOriginRequest.mapFields(
        Fx.Struct.pick(["VpcOriginEndpointConfig", "Tags"]),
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
            Fx.Struct.pick(["VpcOrigin"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.CreateVpcOriginResult.fields.ETag,
          ),
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateVpcOriginResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["VpcOrigin"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteAnycastIpListOperation = {
  name: "DeleteAnycastIpList",
  method: "DELETE",
  path: "/2020-05-31/anycast-ip-list/:Id",
  requestFields: {
    params: Schemas.DeleteAnycastIpListRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteAnycastIpListRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteCachePolicyOperation = {
  name: "DeleteCachePolicy",
  method: "DELETE",
  path: "/2020-05-31/cache-policy/:Id",
  requestFields: {
    params: Schemas.DeleteCachePolicyRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeleteCachePolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CachePolicyInUse,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteCloudFrontOriginAccessIdentityOperation = {
  name: "DeleteCloudFrontOriginAccessIdentity",
  method: "DELETE",
  path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
  requestFields: {
    params: Schemas.DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CloudFrontOriginAccessIdentityInUse,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchCloudFrontOriginAccessIdentity,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteConnectionFunctionOperation = {
  name: "DeleteConnectionFunction",
  method: "DELETE",
  path: "/2020-05-31/connection-function/:Id",
  requestFields: {
    params: Schemas.DeleteConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteConnectionGroupOperation = {
  name: "DeleteConnectionGroup",
  method: "DELETE",
  path: "/2020-05-31/connection-group/:Id",
  requestFields: {
    params: Schemas.DeleteConnectionGroupRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteConnectionGroupRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResourceNotDisabled,
  ],
} as const;

const deleteContinuousDeploymentPolicyOperation = {
  name: "DeleteContinuousDeploymentPolicy",
  method: "DELETE",
  path: "/2020-05-31/continuous-deployment-policy/:Id",
  requestFields: {
    params: Schemas.DeleteContinuousDeploymentPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteContinuousDeploymentPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.ContinuousDeploymentPolicyInUse,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteDistributionOperation = {
  name: "DeleteDistribution",
  method: "DELETE",
  path: "/2020-05-31/distribution/:Id",
  requestFields: {
    params: Schemas.DeleteDistributionRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeleteDistributionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.DistributionNotDisabled,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResourceInUse,
  ],
} as const;

const deleteDistributionTenantOperation = {
  name: "DeleteDistributionTenant",
  method: "DELETE",
  path: "/2020-05-31/distribution-tenant/:Id",
  requestFields: {
    params: Schemas.DeleteDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResourceNotDisabled,
  ],
} as const;

const deleteFieldLevelEncryptionConfigOperation = {
  name: "DeleteFieldLevelEncryptionConfig",
  method: "DELETE",
  path: "/2020-05-31/field-level-encryption/:Id",
  requestFields: {
    params: Schemas.DeleteFieldLevelEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteFieldLevelEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.FieldLevelEncryptionConfigInUse,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteFieldLevelEncryptionProfileOperation = {
  name: "DeleteFieldLevelEncryptionProfile",
  method: "DELETE",
  path: "/2020-05-31/field-level-encryption-profile/:Id",
  requestFields: {
    params: Schemas.DeleteFieldLevelEncryptionProfileRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteFieldLevelEncryptionProfileRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.FieldLevelEncryptionProfileInUse,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteFunctionOperation = {
  name: "DeleteFunction",
  method: "DELETE",
  path: "/2020-05-31/function/:Name",
  requestFields: {
    params: Schemas.DeleteFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: Schemas.DeleteFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.FunctionInUse,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteKeyGroupOperation = {
  name: "DeleteKeyGroup",
  method: "DELETE",
  path: "/2020-05-31/key-group/:Id",
  requestFields: {
    params: Schemas.DeleteKeyGroupRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeleteKeyGroupRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchResource,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResourceInUse,
  ],
} as const;

const deleteKeyValueStoreOperation = {
  name: "DeleteKeyValueStore",
  method: "DELETE",
  path: "/2020-05-31/key-value-store/:Name",
  requestFields: {
    params: Schemas.DeleteKeyValueStoreRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteKeyValueStoreRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteMonitoringSubscriptionOperation = {
  name: "DeleteMonitoringSubscription",
  method: "DELETE",
  path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
  requestFields: {
    params: Schemas.DeleteMonitoringSubscriptionRequest.mapFields(
      Fx.Struct.pick(["DistributionId"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchMonitoringSubscription,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteOriginAccessControlOperation = {
  name: "DeleteOriginAccessControl",
  method: "DELETE",
  path: "/2020-05-31/origin-access-control/:Id",
  requestFields: {
    params: Schemas.DeleteOriginAccessControlRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteOriginAccessControlRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchOriginAccessControl,
    cloudFrontErrors.OriginAccessControlInUse,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteOriginRequestPolicyOperation = {
  name: "DeleteOriginRequestPolicy",
  method: "DELETE",
  path: "/2020-05-31/origin-request-policy/:Id",
  requestFields: {
    params: Schemas.DeleteOriginRequestPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteOriginRequestPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.OriginRequestPolicyInUse,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deletePublicKeyOperation = {
  name: "DeletePublicKey",
  method: "DELETE",
  path: "/2020-05-31/public-key/:Id",
  requestFields: {
    params: Schemas.DeletePublicKeyRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeletePublicKeyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchPublicKey,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.PublicKeyInUse,
  ],
} as const;

const deleteRealtimeLogConfigOperation = {
  name: "DeleteRealtimeLogConfig",
  method: "POST",
  path: "/2020-05-31/delete-realtime-log-config",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DeleteRealtimeLogConfigRequest.mapFields(
        Fx.Struct.pick(["ARN", "Name"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.RealtimeLogConfigInUse,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/2020-05-31/delete-resource-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DeleteResourcePolicyRequest.mapFields(
        Fx.Struct.pick(["ResourceArn"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const deleteResponseHeadersPolicyOperation = {
  name: "DeleteResponseHeadersPolicy",
  method: "DELETE",
  path: "/2020-05-31/response-headers-policy/:Id",
  requestFields: {
    params: Schemas.DeleteResponseHeadersPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteResponseHeadersPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResponseHeadersPolicyInUse,
  ],
} as const;

const deleteStreamingDistributionOperation = {
  name: "DeleteStreamingDistribution",
  method: "DELETE",
  path: "/2020-05-31/streaming-distribution/:Id",
  requestFields: {
    params: Schemas.DeleteStreamingDistributionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DeleteStreamingDistributionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchStreamingDistribution,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.StreamingDistributionNotDisabled,
  ],
} as const;

const deleteTrustStoreOperation = {
  name: "DeleteTrustStore",
  method: "DELETE",
  path: "/2020-05-31/trust-store/:Id",
  requestFields: {
    params: Schemas.DeleteTrustStoreRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeleteTrustStoreRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const deleteVpcOriginOperation = {
  name: "DeleteVpcOrigin",
  method: "DELETE",
  path: "/2020-05-31/vpc-origin/:Id",
  requestFields: {
    params: Schemas.DeleteVpcOriginRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.DeleteVpcOriginRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
            Fx.Struct.pick(["VpcOrigin"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DeleteVpcOriginResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["VpcOrigin"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotDeleteEntityWhileInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalDelete,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const describeConnectionFunctionOperation = {
  name: "DescribeConnectionFunction",
  method: "GET",
  path: "/2020-05-31/connection-function/:Identifier/describe",
  requestFields: {
    params: Schemas.DescribeConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
    ),
    query: Schemas.DescribeConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Stage"]),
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
            Fx.Struct.pick(["ConnectionFunctionSummary"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DescribeConnectionFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionFunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const describeFunctionOperation = {
  name: "DescribeFunction",
  method: "GET",
  path: "/2020-05-31/function/:Name/describe",
  requestFields: {
    params: Schemas.DescribeFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    query: Schemas.DescribeFunctionRequest.mapFields(Fx.Struct.pick(["Stage"])),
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
            Fx.Struct.pick(["FunctionSummary"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DescribeFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const describeKeyValueStoreOperation = {
  name: "DescribeKeyValueStore",
  method: "GET",
  path: "/2020-05-31/key-value-store/:Name",
  requestFields: {
    params: Schemas.DescribeKeyValueStoreRequest.mapFields(
      Fx.Struct.pick(["Name"]),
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
            Fx.Struct.pick(["KeyValueStore"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DescribeKeyValueStoreResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyValueStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const disassociateDistributionTenantWebACLOperation = {
  name: "DisassociateDistributionTenantWebACL",
  method: "PUT",
  path: "/2020-05-31/distribution-tenant/:Id/disassociate-web-acl",
  requestFields: {
    params: Schemas.DisassociateDistributionTenantWebACLRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DisassociateDistributionTenantWebACLRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
          Schemas.DisassociateDistributionTenantWebACLResult.xmlFields(["Id"]),
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DisassociateDistributionTenantWebACLResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Id"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const disassociateDistributionWebACLOperation = {
  name: "DisassociateDistributionWebACL",
  method: "PUT",
  path: "/2020-05-31/distribution/:Id/disassociate-web-acl",
  requestFields: {
    params: Schemas.DisassociateDistributionWebACLRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.DisassociateDistributionWebACLRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
          etag: Fx.Schema.toCodecStringTree(
            Schemas.DisassociateDistributionWebACLResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Id"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const getAnycastIpListOperation = {
  name: "GetAnycastIpList",
  method: "GET",
  path: "/2020-05-31/anycast-ip-list/:Id",
  requestFields: {
    params: Schemas.GetAnycastIpListRequest.mapFields(Fx.Struct.pick(["Id"])),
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
            Fx.Struct.pick(["AnycastIpList"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetAnycastIpListResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["AnycastIpList"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const getCachePolicyOperation = {
  name: "GetCachePolicy",
  method: "GET",
  path: "/2020-05-31/cache-policy/:Id",
  requestFields: {
    params: Schemas.GetCachePolicyRequest.mapFields(Fx.Struct.pick(["Id"])),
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
            Fx.Struct.pick(["CachePolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetCachePolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CachePolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchCachePolicy],
} as const;

const getCachePolicyConfigOperation = {
  name: "GetCachePolicyConfig",
  method: "GET",
  path: "/2020-05-31/cache-policy/:Id/config",
  requestFields: {
    params: Schemas.GetCachePolicyConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["CachePolicyConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetCachePolicyConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CachePolicyConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchCachePolicy],
} as const;

const getCloudFrontOriginAccessIdentityOperation = {
  name: "GetCloudFrontOriginAccessIdentity",
  method: "GET",
  path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
  requestFields: {
    params: Schemas.GetCloudFrontOriginAccessIdentityRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["CloudFrontOriginAccessIdentity"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetCloudFrontOriginAccessIdentityResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CloudFrontOriginAccessIdentity"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchCloudFrontOriginAccessIdentity,
  ],
} as const;

const getCloudFrontOriginAccessIdentityConfigOperation = {
  name: "GetCloudFrontOriginAccessIdentityConfig",
  method: "GET",
  path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
  requestFields: {
    params: Schemas.GetCloudFrontOriginAccessIdentityConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["CloudFrontOriginAccessIdentityConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetCloudFrontOriginAccessIdentityConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CloudFrontOriginAccessIdentityConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchCloudFrontOriginAccessIdentity,
  ],
} as const;

const getConnectionFunctionOperation = {
  name: "GetConnectionFunction",
  method: "GET",
  path: "/2020-05-31/connection-function/:Identifier",
  requestFields: {
    params: Schemas.GetConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
    ),
    query: Schemas.GetConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Stage"]),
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
        body: Fx.Schema.Uint8Array.pipe(
          Fx.Schema.decodeTo(
            Schemas.GetConnectionFunctionResult.mapFields(
              Fx.Struct.pick(["ConnectionFunctionCode"]),
            ),
            {
              decode: Fx.SchemaGetter.transform((body) => ({
                ConnectionFunctionCode: body,
              })),
              encode: Fx.SchemaGetter.forbiddenEncoding,
            },
          ),
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
        headers: {
          "content-type": Fx.Schema.toCodecStringTree(
            Schemas.GetConnectionFunctionResult.fields.ContentType,
          ),
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetConnectionFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "content-type": "ContentType",
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionFunctionCode"]),
          headers: Fx.Struct.renameKeys(value, {
            ContentType: "content-type",
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const getConnectionGroupOperation = {
  name: "GetConnectionGroup",
  method: "GET",
  path: "/2020-05-31/connection-group/:Identifier",
  requestFields: {
    params: Schemas.GetConnectionGroupRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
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
            Fx.Struct.pick(["ConnectionGroup"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetConnectionGroupResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.EntityNotFound],
} as const;

const getConnectionGroupByRoutingEndpointOperation = {
  name: "GetConnectionGroupByRoutingEndpoint",
  method: "GET",
  path: "/2020-05-31/connection-group",
  requestFields: {
    query: Schemas.GetConnectionGroupByRoutingEndpointRequest.mapFields(
      Fx.Struct.pick(["RoutingEndpoint"]),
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
            Fx.Struct.pick(["ConnectionGroup"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetConnectionGroupByRoutingEndpointResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.EntityNotFound],
} as const;

const getContinuousDeploymentPolicyOperation = {
  name: "GetContinuousDeploymentPolicy",
  method: "GET",
  path: "/2020-05-31/continuous-deployment-policy/:Id",
  requestFields: {
    params: Schemas.GetContinuousDeploymentPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["ContinuousDeploymentPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetContinuousDeploymentPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ContinuousDeploymentPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
  ],
} as const;

const getContinuousDeploymentPolicyConfigOperation = {
  name: "GetContinuousDeploymentPolicyConfig",
  method: "GET",
  path: "/2020-05-31/continuous-deployment-policy/:Id/config",
  requestFields: {
    params: Schemas.GetContinuousDeploymentPolicyConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["ContinuousDeploymentPolicyConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetContinuousDeploymentPolicyConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ContinuousDeploymentPolicyConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
  ],
} as const;

const getDistributionOperation = {
  name: "GetDistribution",
  method: "GET",
  path: "/2020-05-31/distribution/:Id",
  requestFields: {
    params: Schemas.GetDistributionRequest.mapFields(Fx.Struct.pick(["Id"])),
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetDistributionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchDistribution],
} as const;

const getDistributionConfigOperation = {
  name: "GetDistributionConfig",
  method: "GET",
  path: "/2020-05-31/distribution/:Id/config",
  requestFields: {
    params: Schemas.GetDistributionConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["DistributionConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetDistributionConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["DistributionConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchDistribution],
} as const;

const getDistributionTenantOperation = {
  name: "GetDistributionTenant",
  method: "GET",
  path: "/2020-05-31/distribution-tenant/:Identifier",
  requestFields: {
    params: Schemas.GetDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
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
            Fx.Struct.pick(["DistributionTenant"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetDistributionTenantResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["DistributionTenant"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.EntityNotFound],
} as const;

const getDistributionTenantByDomainOperation = {
  name: "GetDistributionTenantByDomain",
  method: "GET",
  path: "/2020-05-31/distribution-tenant",
  requestFields: {
    query: Schemas.GetDistributionTenantByDomainRequest.mapFields(
      Fx.Struct.pick(["Domain"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
            Fx.Struct.pick(["DistributionTenant"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetDistributionTenantByDomainResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["DistributionTenant"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.EntityNotFound],
} as const;

const getFieldLevelEncryptionOperation = {
  name: "GetFieldLevelEncryption",
  method: "GET",
  path: "/2020-05-31/field-level-encryption/:Id",
  requestFields: {
    params: Schemas.GetFieldLevelEncryptionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["FieldLevelEncryption"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetFieldLevelEncryptionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryption"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
  ],
} as const;

const getFieldLevelEncryptionConfigOperation = {
  name: "GetFieldLevelEncryptionConfig",
  method: "GET",
  path: "/2020-05-31/field-level-encryption/:Id/config",
  requestFields: {
    params: Schemas.GetFieldLevelEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["FieldLevelEncryptionConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetFieldLevelEncryptionConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryptionConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
  ],
} as const;

const getFieldLevelEncryptionProfileOperation = {
  name: "GetFieldLevelEncryptionProfile",
  method: "GET",
  path: "/2020-05-31/field-level-encryption-profile/:Id",
  requestFields: {
    params: Schemas.GetFieldLevelEncryptionProfileRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["FieldLevelEncryptionProfile"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetFieldLevelEncryptionProfileResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryptionProfile"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
  ],
} as const;

const getFieldLevelEncryptionProfileConfigOperation = {
  name: "GetFieldLevelEncryptionProfileConfig",
  method: "GET",
  path: "/2020-05-31/field-level-encryption-profile/:Id/config",
  requestFields: {
    params: Schemas.GetFieldLevelEncryptionProfileConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["FieldLevelEncryptionProfileConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetFieldLevelEncryptionProfileConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryptionProfileConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
  ],
} as const;

const getFunctionOperation = {
  name: "GetFunction",
  method: "GET",
  path: "/2020-05-31/function/:Name",
  requestFields: {
    params: Schemas.GetFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    query: Schemas.GetFunctionRequest.mapFields(Fx.Struct.pick(["Stage"])),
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
        body: Fx.Schema.Uint8Array.pipe(
          Fx.Schema.decodeTo(
            Schemas.GetFunctionResult.mapFields(
              Fx.Struct.pick(["FunctionCode"]),
            ),
            {
              decode: Fx.SchemaGetter.transform((body) => ({
                FunctionCode: body,
              })),
              encode: Fx.SchemaGetter.forbiddenEncoding,
            },
          ),
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
        headers: {
          "content-type": Fx.Schema.toCodecStringTree(
            Schemas.GetFunctionResult.fields.ContentType,
          ),
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "content-type": "ContentType",
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FunctionCode"]),
          headers: Fx.Struct.renameKeys(value, {
            ContentType: "content-type",
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const getInvalidationOperation = {
  name: "GetInvalidation",
  method: "GET",
  path: "/2020-05-31/distribution/:DistributionId/invalidation/:Id",
  requestFields: {
    params: Schemas.GetInvalidationRequest.mapFields(
      Fx.Struct.pick(["DistributionId", "Id"]),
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
    Schemas.GetInvalidationResult.mapFields(Fx.Struct.pick(["Invalidation"])),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchInvalidation,
  ],
} as const;

const getInvalidationForDistributionTenantOperation = {
  name: "GetInvalidationForDistributionTenant",
  method: "GET",
  path: "/2020-05-31/distribution-tenant/:DistributionTenantId/invalidation/:Id",
  requestFields: {
    params: Schemas.GetInvalidationForDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["DistributionTenantId", "Id"]),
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
      Fx.Struct.pick(["Invalidation"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.NoSuchInvalidation,
  ],
} as const;

const getKeyGroupOperation = {
  name: "GetKeyGroup",
  method: "GET",
  path: "/2020-05-31/key-group/:Id",
  requestFields: {
    params: Schemas.GetKeyGroupRequest.mapFields(Fx.Struct.pick(["Id"])),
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
          Schemas.GetKeyGroupResult.mapFields(Fx.Struct.pick(["KeyGroup"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetKeyGroupResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.NoSuchResource],
} as const;

const getKeyGroupConfigOperation = {
  name: "GetKeyGroupConfig",
  method: "GET",
  path: "/2020-05-31/key-group/:Id/config",
  requestFields: {
    params: Schemas.GetKeyGroupConfigRequest.mapFields(Fx.Struct.pick(["Id"])),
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
            Fx.Struct.pick(["KeyGroupConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetKeyGroupConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyGroupConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.NoSuchResource],
} as const;

const getManagedCertificateDetailsOperation = {
  name: "GetManagedCertificateDetails",
  method: "GET",
  path: "/2020-05-31/managed-certificate/:Identifier",
  requestFields: {
    params: Schemas.GetManagedCertificateDetailsRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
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
      Fx.Struct.pick(["ManagedCertificateDetails"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.EntityNotFound],
} as const;

const getMonitoringSubscriptionOperation = {
  name: "GetMonitoringSubscription",
  method: "GET",
  path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
  requestFields: {
    params: Schemas.GetMonitoringSubscriptionRequest.mapFields(
      Fx.Struct.pick(["DistributionId"]),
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
      Fx.Struct.pick(["MonitoringSubscription"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchMonitoringSubscription,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const getOriginAccessControlOperation = {
  name: "GetOriginAccessControl",
  method: "GET",
  path: "/2020-05-31/origin-access-control/:Id",
  requestFields: {
    params: Schemas.GetOriginAccessControlRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["OriginAccessControl"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetOriginAccessControlResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginAccessControl"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchOriginAccessControl,
  ],
} as const;

const getOriginAccessControlConfigOperation = {
  name: "GetOriginAccessControlConfig",
  method: "GET",
  path: "/2020-05-31/origin-access-control/:Id/config",
  requestFields: {
    params: Schemas.GetOriginAccessControlConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["OriginAccessControlConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetOriginAccessControlConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginAccessControlConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchOriginAccessControl,
  ],
} as const;

const getOriginRequestPolicyOperation = {
  name: "GetOriginRequestPolicy",
  method: "GET",
  path: "/2020-05-31/origin-request-policy/:Id",
  requestFields: {
    params: Schemas.GetOriginRequestPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["OriginRequestPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetOriginRequestPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginRequestPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
  ],
} as const;

const getOriginRequestPolicyConfigOperation = {
  name: "GetOriginRequestPolicyConfig",
  method: "GET",
  path: "/2020-05-31/origin-request-policy/:Id/config",
  requestFields: {
    params: Schemas.GetOriginRequestPolicyConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["OriginRequestPolicyConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetOriginRequestPolicyConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginRequestPolicyConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
  ],
} as const;

const getPublicKeyOperation = {
  name: "GetPublicKey",
  method: "GET",
  path: "/2020-05-31/public-key/:Id",
  requestFields: {
    params: Schemas.GetPublicKeyRequest.mapFields(Fx.Struct.pick(["Id"])),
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
          Schemas.GetPublicKeyResult.mapFields(Fx.Struct.pick(["PublicKey"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetPublicKeyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["PublicKey"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchPublicKey],
} as const;

const getPublicKeyConfigOperation = {
  name: "GetPublicKeyConfig",
  method: "GET",
  path: "/2020-05-31/public-key/:Id/config",
  requestFields: {
    params: Schemas.GetPublicKeyConfigRequest.mapFields(Fx.Struct.pick(["Id"])),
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
            Fx.Struct.pick(["PublicKeyConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetPublicKeyConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["PublicKeyConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.NoSuchPublicKey],
} as const;

const getRealtimeLogConfigOperation = {
  name: "GetRealtimeLogConfig",
  method: "POST",
  path: "/2020-05-31/get-realtime-log-config",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.GetRealtimeLogConfigRequest.mapFields(
        Fx.Struct.pick(["ARN", "Name"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/2020-05-31/get-resource-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.GetResourcePolicyRequest.mapFields(
        Fx.Struct.pick(["ResourceArn"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const getResponseHeadersPolicyOperation = {
  name: "GetResponseHeadersPolicy",
  method: "GET",
  path: "/2020-05-31/response-headers-policy/:Id",
  requestFields: {
    params: Schemas.GetResponseHeadersPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["ResponseHeadersPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetResponseHeadersPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ResponseHeadersPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
  ],
} as const;

const getResponseHeadersPolicyConfigOperation = {
  name: "GetResponseHeadersPolicyConfig",
  method: "GET",
  path: "/2020-05-31/response-headers-policy/:Id/config",
  requestFields: {
    params: Schemas.GetResponseHeadersPolicyConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["ResponseHeadersPolicyConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetResponseHeadersPolicyConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ResponseHeadersPolicyConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
  ],
} as const;

const getStreamingDistributionOperation = {
  name: "GetStreamingDistribution",
  method: "GET",
  path: "/2020-05-31/streaming-distribution/:Id",
  requestFields: {
    params: Schemas.GetStreamingDistributionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["StreamingDistribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetStreamingDistributionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["StreamingDistribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchStreamingDistribution,
  ],
} as const;

const getStreamingDistributionConfigOperation = {
  name: "GetStreamingDistributionConfig",
  method: "GET",
  path: "/2020-05-31/streaming-distribution/:Id/config",
  requestFields: {
    params: Schemas.GetStreamingDistributionConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
            Fx.Struct.pick(["StreamingDistributionConfig"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetStreamingDistributionConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["StreamingDistributionConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.NoSuchStreamingDistribution,
  ],
} as const;

const getTrustStoreOperation = {
  name: "GetTrustStore",
  method: "GET",
  path: "/2020-05-31/trust-store/:Identifier",
  requestFields: {
    params: Schemas.GetTrustStoreRequest.mapFields(
      Fx.Struct.pick(["Identifier"]),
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
          Schemas.GetTrustStoreResult.mapFields(Fx.Struct.pick(["TrustStore"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetTrustStoreResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["TrustStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const getVpcOriginOperation = {
  name: "GetVpcOrigin",
  method: "GET",
  path: "/2020-05-31/vpc-origin/:Id",
  requestFields: {
    params: Schemas.GetVpcOriginRequest.mapFields(Fx.Struct.pick(["Id"])),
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
          Schemas.GetVpcOriginResult.mapFields(Fx.Struct.pick(["VpcOrigin"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.GetVpcOriginResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["VpcOrigin"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listAnycastIpListsOperation = {
  name: "ListAnycastIpLists",
  method: "GET",
  path: "/2020-05-31/anycast-ip-list",
  requestFields: {
    query: Schemas.ListAnycastIpListsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["AnycastIpLists"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listCachePoliciesOperation = {
  name: "ListCachePolicies",
  method: "GET",
  path: "/2020-05-31/cache-policy",
  requestFields: {
    query: Schemas.ListCachePoliciesRequest.mapFields(
      Fx.Struct.pick(["Type", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["CachePolicyList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchCachePolicy,
  ],
} as const;

const listCloudFrontOriginAccessIdentitiesOperation = {
  name: "ListCloudFrontOriginAccessIdentities",
  method: "GET",
  path: "/2020-05-31/origin-access-identity/cloudfront",
  pagination: {
    inputToken: "Marker",
    outputToken: "CloudFrontOriginAccessIdentityList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListCloudFrontOriginAccessIdentitiesRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["CloudFrontOriginAccessIdentityList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listConflictingAliasesOperation = {
  name: "ListConflictingAliases",
  method: "GET",
  path: "/2020-05-31/conflicting-alias",
  requestFields: {
    query: Schemas.ListConflictingAliasesRequest.mapFields(
      Fx.Struct.pick(["Alias", "DistributionId", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["ConflictingAliasesList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchDistribution,
  ],
} as const;

const listConnectionFunctionsOperation = {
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
        Fx.Struct.pick(["Stage", "Marker", "MaxItems"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listConnectionGroupsOperation = {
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
        Fx.Struct.pick(["AssociationFilter", "Marker", "MaxItems"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listContinuousDeploymentPoliciesOperation = {
  name: "ListContinuousDeploymentPolicies",
  method: "GET",
  path: "/2020-05-31/continuous-deployment-policy",
  requestFields: {
    query: Schemas.ListContinuousDeploymentPoliciesRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["ContinuousDeploymentPolicyList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
  ],
} as const;

const listDistributionTenantsOperation = {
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
        Fx.Struct.pick(["AssociationFilter", "Marker", "MaxItems"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listDistributionTenantsByCustomizationOperation = {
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
        Fx.Struct.pick(["Marker", "MaxItems", "WebACLArn", "CertificateArn"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listDistributionsOperation = {
  name: "ListDistributions",
  method: "GET",
  path: "/2020-05-31/distribution",
  pagination: {
    inputToken: "Marker",
    outputToken: "DistributionList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListDistributionsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listDistributionsByAnycastIpListIdOperation = {
  name: "ListDistributionsByAnycastIpListId",
  method: "GET",
  path: "/2020-05-31/distributionsByAnycastIpListId/:AnycastIpListId",
  requestFields: {
    params: Schemas.ListDistributionsByAnycastIpListIdRequest.mapFields(
      Fx.Struct.pick(["AnycastIpListId"]),
    ),
    query: Schemas.ListDistributionsByAnycastIpListIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listDistributionsByCachePolicyIdOperation = {
  name: "ListDistributionsByCachePolicyId",
  method: "GET",
  path: "/2020-05-31/distributionsByCachePolicyId/:CachePolicyId",
  requestFields: {
    params: Schemas.ListDistributionsByCachePolicyIdRequest.mapFields(
      Fx.Struct.pick(["CachePolicyId"]),
    ),
    query: Schemas.ListDistributionsByCachePolicyIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionIdList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchCachePolicy,
  ],
} as const;

const listDistributionsByConnectionFunctionOperation = {
  name: "ListDistributionsByConnectionFunction",
  method: "GET",
  path: "/2020-05-31/distributionsByConnectionFunction",
  pagination: {
    inputToken: "Marker",
    outputToken: "DistributionList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListDistributionsByConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems", "ConnectionFunctionIdentifier"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listDistributionsByConnectionModeOperation = {
  name: "ListDistributionsByConnectionMode",
  method: "GET",
  path: "/2020-05-31/distributionsByConnectionMode/:ConnectionMode",
  pagination: {
    inputToken: "Marker",
    outputToken: "DistributionList.NextMarker",
  },
  requestFields: {
    params: Schemas.ListDistributionsByConnectionModeRequest.mapFields(
      Fx.Struct.pick(["ConnectionMode"]),
    ),
    query: Schemas.ListDistributionsByConnectionModeRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.AccessDenied, cloudFrontErrors.InvalidArgument],
} as const;

const listDistributionsByKeyGroupOperation = {
  name: "ListDistributionsByKeyGroup",
  method: "GET",
  path: "/2020-05-31/distributionsByKeyGroupId/:KeyGroupId",
  requestFields: {
    params: Schemas.ListDistributionsByKeyGroupRequest.mapFields(
      Fx.Struct.pick(["KeyGroupId"]),
    ),
    query: Schemas.ListDistributionsByKeyGroupRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionIdList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument, cloudFrontErrors.NoSuchResource],
} as const;

const listDistributionsByOriginRequestPolicyIdOperation = {
  name: "ListDistributionsByOriginRequestPolicyId",
  method: "GET",
  path: "/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId",
  requestFields: {
    params: Schemas.ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
      Fx.Struct.pick(["OriginRequestPolicyId"]),
    ),
    query: Schemas.ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionIdList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
  ],
} as const;

const listDistributionsByOwnedResourceOperation = {
  name: "ListDistributionsByOwnedResource",
  method: "GET",
  path: "/2020-05-31/distributionsByOwnedResource/:ResourceArn",
  requestFields: {
    params: Schemas.ListDistributionsByOwnedResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: Schemas.ListDistributionsByOwnedResourceRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listDistributionsByRealtimeLogConfigOperation = {
  name: "ListDistributionsByRealtimeLogConfig",
  method: "POST",
  path: "/2020-05-31/distributionsByRealtimeLogConfig",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.ListDistributionsByRealtimeLogConfigRequest.mapFields(
        Fx.Struct.pick([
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listDistributionsByResponseHeadersPolicyIdOperation = {
  name: "ListDistributionsByResponseHeadersPolicyId",
  method: "GET",
  path: "/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId",
  requestFields: {
    params: Schemas.ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
      Fx.Struct.pick(["ResponseHeadersPolicyId"]),
    ),
    query: Schemas.ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionIdList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
  ],
} as const;

const listDistributionsByTrustStoreOperation = {
  name: "ListDistributionsByTrustStore",
  method: "GET",
  path: "/2020-05-31/distributionsByTrustStore",
  pagination: {
    inputToken: "Marker",
    outputToken: "DistributionList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListDistributionsByTrustStoreRequest.mapFields(
      Fx.Struct.pick(["TrustStoreIdentifier", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listDistributionsByVpcOriginIdOperation = {
  name: "ListDistributionsByVpcOriginId",
  method: "GET",
  path: "/2020-05-31/distributionsByVpcOriginId/:VpcOriginId",
  requestFields: {
    params: Schemas.ListDistributionsByVpcOriginIdRequest.mapFields(
      Fx.Struct.pick(["VpcOriginId"]),
    ),
    query: Schemas.ListDistributionsByVpcOriginIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionIdList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listDistributionsByWebACLIdOperation = {
  name: "ListDistributionsByWebACLId",
  method: "GET",
  path: "/2020-05-31/distributionsByWebACLId/:WebACLId",
  requestFields: {
    params: Schemas.ListDistributionsByWebACLIdRequest.mapFields(
      Fx.Struct.pick(["WebACLId"]),
    ),
    query: Schemas.ListDistributionsByWebACLIdRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["DistributionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument, cloudFrontErrors.InvalidWebACLId],
} as const;

const listDomainConflictsOperation = {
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
        Fx.Struct.pick([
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listFieldLevelEncryptionConfigsOperation = {
  name: "ListFieldLevelEncryptionConfigs",
  method: "GET",
  path: "/2020-05-31/field-level-encryption",
  requestFields: {
    query: Schemas.ListFieldLevelEncryptionConfigsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["FieldLevelEncryptionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listFieldLevelEncryptionProfilesOperation = {
  name: "ListFieldLevelEncryptionProfiles",
  method: "GET",
  path: "/2020-05-31/field-level-encryption-profile",
  requestFields: {
    query: Schemas.ListFieldLevelEncryptionProfilesRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["FieldLevelEncryptionProfileList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listFunctionsOperation = {
  name: "ListFunctions",
  method: "GET",
  path: "/2020-05-31/function",
  requestFields: {
    query: Schemas.ListFunctionsRequest.mapFields(
      Fx.Struct.pick(["Stage", "Marker", "MaxItems"]),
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
    Schemas.ListFunctionsResult.mapFields(Fx.Struct.pick(["FunctionList"])),
    false,
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listInvalidationsOperation = {
  name: "ListInvalidations",
  method: "GET",
  path: "/2020-05-31/distribution/:DistributionId/invalidation",
  pagination: {
    inputToken: "Marker",
    outputToken: "InvalidationList.NextMarker",
  },
  requestFields: {
    params: Schemas.ListInvalidationsRequest.mapFields(
      Fx.Struct.pick(["DistributionId"]),
    ),
    query: Schemas.ListInvalidationsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["InvalidationList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchDistribution,
  ],
} as const;

const listInvalidationsForDistributionTenantOperation = {
  name: "ListInvalidationsForDistributionTenant",
  method: "GET",
  path: "/2020-05-31/distribution-tenant/:Id/invalidation",
  pagination: {
    inputToken: "Marker",
    outputToken: "InvalidationList.NextMarker",
  },
  requestFields: {
    params: Schemas.ListInvalidationsForDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    query: Schemas.ListInvalidationsForDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["InvalidationList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listKeyGroupsOperation = {
  name: "ListKeyGroups",
  method: "GET",
  path: "/2020-05-31/key-group",
  requestFields: {
    query: Schemas.ListKeyGroupsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
    Schemas.ListKeyGroupsResult.mapFields(Fx.Struct.pick(["KeyGroupList"])),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listKeyValueStoresOperation = {
  name: "ListKeyValueStores",
  method: "GET",
  path: "/2020-05-31/key-value-store",
  pagination: {
    inputToken: "Marker",
    outputToken: "KeyValueStoreList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListKeyValueStoresRequest.mapFields(
      Fx.Struct.pick(["Status", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["KeyValueStoreList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const listOriginAccessControlsOperation = {
  name: "ListOriginAccessControls",
  method: "GET",
  path: "/2020-05-31/origin-access-control",
  pagination: {
    inputToken: "Marker",
    outputToken: "OriginAccessControlList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListOriginAccessControlsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["OriginAccessControlList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listOriginRequestPoliciesOperation = {
  name: "ListOriginRequestPolicies",
  method: "GET",
  path: "/2020-05-31/origin-request-policy",
  requestFields: {
    query: Schemas.ListOriginRequestPoliciesRequest.mapFields(
      Fx.Struct.pick(["Type", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["OriginRequestPolicyList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
  ],
} as const;

const listPublicKeysOperation = {
  name: "ListPublicKeys",
  method: "GET",
  path: "/2020-05-31/public-key",
  pagination: {
    inputToken: "Marker",
    outputToken: "PublicKeyList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListPublicKeysRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
    Schemas.ListPublicKeysResult.mapFields(Fx.Struct.pick(["PublicKeyList"])),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listRealtimeLogConfigsOperation = {
  name: "ListRealtimeLogConfigs",
  method: "GET",
  path: "/2020-05-31/realtime-log-config",
  requestFields: {
    query: Schemas.ListRealtimeLogConfigsRequest.mapFields(
      Fx.Struct.pick(["MaxItems", "Marker"]),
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
      Fx.Struct.pick(["RealtimeLogConfigs"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
  ],
} as const;

const listResponseHeadersPoliciesOperation = {
  name: "ListResponseHeadersPolicies",
  method: "GET",
  path: "/2020-05-31/response-headers-policy",
  requestFields: {
    query: Schemas.ListResponseHeadersPoliciesRequest.mapFields(
      Fx.Struct.pick(["Type", "Marker", "MaxItems"]),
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
      Fx.Struct.pick(["ResponseHeadersPolicyList"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
  ],
} as const;

const listStreamingDistributionsOperation = {
  name: "ListStreamingDistributions",
  method: "GET",
  path: "/2020-05-31/streaming-distribution",
  pagination: {
    inputToken: "Marker",
    outputToken: "StreamingDistributionList.NextMarker",
  },
  requestFields: {
    query: Schemas.ListStreamingDistributionsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
      Fx.Struct.pick(["StreamingDistributionList"]),
    ),
    false,
  ),
  errors: [cloudFrontErrors.InvalidArgument],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/2020-05-31/tagging",
  requestFields: {
    query: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["Resource"]),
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
    Schemas.ListTagsForResourceResult.mapFields(Fx.Struct.pick(["Tags"])),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.NoSuchResource,
  ],
} as const;

const listTrustStoresOperation = {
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
        Fx.Struct.pick(["Marker", "MaxItems"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

const listVpcOriginsOperation = {
  name: "ListVpcOrigins",
  method: "GET",
  path: "/2020-05-31/vpc-origin",
  requestFields: {
    query: Schemas.ListVpcOriginsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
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
    Schemas.ListVpcOriginsResult.mapFields(Fx.Struct.pick(["VpcOriginList"])),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const publishConnectionFunctionOperation = {
  name: "PublishConnectionFunction",
  method: "POST",
  path: "/2020-05-31/connection-function/:Id/publish",
  requestFields: {
    params: Schemas.PublishConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.PublishConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
      Fx.Struct.pick(["ConnectionFunctionSummary"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const publishFunctionOperation = {
  name: "PublishFunction",
  method: "POST",
  path: "/2020-05-31/function/:Name/publish",
  requestFields: {
    params: Schemas.PublishFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: Schemas.PublishFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
      Fx.Struct.pick(["FunctionSummary"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/2020-05-31/put-resource-policy",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutResourcePolicyRequest.mapFields(
        Fx.Struct.pick(["ResourceArn", "PolicyDocument"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/2020-05-31/tagging",
  requestFields: {
    query: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["Resource"])),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["Tags"])),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.NoSuchResource,
  ],
} as const;

const testConnectionFunctionOperation = {
  name: "TestConnectionFunction",
  method: "POST",
  path: "/2020-05-31/connection-function/:Id/test",
  requestFields: {
    params: Schemas.TestConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.TestConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.TestConnectionFunctionRequest.mapFields(
        Fx.Struct.pick(["ConnectionObject", "Stage"]),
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
      Fx.Struct.pick(["ConnectionFunctionTestResult"]),
    ),
    false,
  ),
  errors: [
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TestFunctionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const testFunctionOperation = {
  name: "TestFunction",
  method: "POST",
  path: "/2020-05-31/function/:Name/test",
  requestFields: {
    params: Schemas.TestFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: Schemas.TestFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.TestFunctionRequest.mapFields(
        Fx.Struct.pick(["Stage", "EventObject"]),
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
    Schemas.TestFunctionResult.mapFields(Fx.Struct.pick(["TestResult"])),
    false,
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.TestFunctionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/2020-05-31/tagging",
  requestFields: {
    query: Schemas.UntagResourceRequest.mapFields(Fx.Struct.pick(["Resource"])),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UntagResourceRequest.mapFields(Fx.Struct.pick(["TagKeys"])),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidTagging,
    cloudFrontErrors.NoSuchResource,
  ],
} as const;

const updateAnycastIpListOperation = {
  name: "UpdateAnycastIpList",
  method: "PUT",
  path: "/2020-05-31/anycast-ip-list/:Id",
  requestFields: {
    params: Schemas.UpdateAnycastIpListRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateAnycastIpListRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateAnycastIpListRequest.mapFields(
        Fx.Struct.pick(["IpAddressType", "IpamCidrConfigs"]),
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
            Fx.Struct.pick(["AnycastIpList"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateAnycastIpListResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["AnycastIpList"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const updateCachePolicyOperation = {
  name: "UpdateCachePolicy",
  method: "PUT",
  path: "/2020-05-31/cache-policy/:Id",
  requestFields: {
    params: Schemas.UpdateCachePolicyRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdateCachePolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateCachePolicyRequest.mapFields(
        Fx.Struct.pick(["CachePolicyConfig"]),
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
            Fx.Struct.pick(["CachePolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateCachePolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CachePolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CachePolicyAlreadyExists,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TooManyCookiesInCachePolicy,
    cloudFrontErrors.TooManyHeadersInCachePolicy,
    cloudFrontErrors.TooManyQueryStringsInCachePolicy,
  ],
} as const;

const updateCloudFrontOriginAccessIdentityOperation = {
  name: "UpdateCloudFrontOriginAccessIdentity",
  method: "PUT",
  path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
  requestFields: {
    params: Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
        Fx.Struct.pick(["CloudFrontOriginAccessIdentityConfig"]),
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
            Fx.Struct.pick(["CloudFrontOriginAccessIdentity"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateCloudFrontOriginAccessIdentityResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CloudFrontOriginAccessIdentity"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCloudFrontOriginAccessIdentity,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateConnectionFunctionOperation = {
  name: "UpdateConnectionFunction",
  method: "PUT",
  path: "/2020-05-31/connection-function/:Id",
  requestFields: {
    params: Schemas.UpdateConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateConnectionFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateConnectionFunctionRequest.mapFields(
        Fx.Struct.pick(["ConnectionFunctionConfig", "ConnectionFunctionCode"]),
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
            Fx.Struct.pick(["ConnectionFunctionSummary"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateConnectionFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionFunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.EntitySizeLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const updateConnectionGroupOperation = {
  name: "UpdateConnectionGroup",
  method: "PUT",
  path: "/2020-05-31/connection-group/:Id",
  requestFields: {
    params: Schemas.UpdateConnectionGroupRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateConnectionGroupRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateConnectionGroupRequest.mapFields(
        Fx.Struct.pick(["Ipv6Enabled", "AnycastIpListId", "Enabled"]),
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
            Fx.Struct.pick(["ConnectionGroup"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateConnectionGroupResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ConnectionGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResourceInUse,
  ],
} as const;

const updateContinuousDeploymentPolicyOperation = {
  name: "UpdateContinuousDeploymentPolicy",
  method: "PUT",
  path: "/2020-05-31/continuous-deployment-policy/:Id",
  requestFields: {
    params: Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateContinuousDeploymentPolicyRequest.mapFields(
        Fx.Struct.pick(["ContinuousDeploymentPolicyConfig"]),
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
            Fx.Struct.pick(["ContinuousDeploymentPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateContinuousDeploymentPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ContinuousDeploymentPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.StagingDistributionInUse,
  ],
} as const;

const updateDistributionOperation = {
  name: "UpdateDistribution",
  method: "PUT",
  path: "/2020-05-31/distribution/:Id/config",
  requestFields: {
    params: Schemas.UpdateDistributionRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdateDistributionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateDistributionRequest.mapFields(
        Fx.Struct.pick(["DistributionConfig"]),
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateDistributionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.ContinuousDeploymentPolicyInUse,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
    cloudFrontErrors.IllegalOriginAccessConfiguration,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidDefaultRootObject,
    cloudFrontErrors.InvalidDomainNameForOriginAccessControl,
    cloudFrontErrors.InvalidErrorCode,
    cloudFrontErrors.InvalidForwardCookies,
    cloudFrontErrors.InvalidFunctionAssociation,
    cloudFrontErrors.InvalidGeoRestrictionParameter,
    cloudFrontErrors.InvalidHeadersForS3Origin,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.InvalidLambdaFunctionAssociation,
    cloudFrontErrors.InvalidLocationCode,
    cloudFrontErrors.InvalidMinimumProtocolVersion,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidOriginKeepaliveTimeout,
    cloudFrontErrors.InvalidOriginReadTimeout,
    cloudFrontErrors.InvalidQueryStringParameters,
    cloudFrontErrors.InvalidRelativePath,
    cloudFrontErrors.InvalidRequiredProtocol,
    cloudFrontErrors.InvalidResponseCode,
    cloudFrontErrors.InvalidTTLOrder,
    cloudFrontErrors.InvalidViewerCertificate,
    cloudFrontErrors.InvalidWebACLId,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.NoSuchContinuousDeploymentPolicy,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchOrigin,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.RealtimeLogConfigOwnerMismatch,
    cloudFrontErrors.StagingDistributionInUse,
    cloudFrontErrors.TooManyCacheBehaviors,
    cloudFrontErrors.TooManyCertificates,
    cloudFrontErrors.TooManyCookieNamesInWhiteList,
    cloudFrontErrors.TooManyDistributionCNAMEs,
    cloudFrontErrors.TooManyDistributionsAssociatedToCachePolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
    cloudFrontErrors.TooManyDistributionsAssociatedToKeyGroup,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginAccessControl,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginRequestPolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToResponseHeadersPolicy,
    cloudFrontErrors.TooManyDistributionsWithFunctionAssociations,
    cloudFrontErrors.TooManyDistributionsWithLambdaAssociations,
    cloudFrontErrors.TooManyDistributionsWithSingleFunctionARN,
    cloudFrontErrors.TooManyFunctionAssociations,
    cloudFrontErrors.TooManyHeadersInForwardedValues,
    cloudFrontErrors.TooManyKeyGroupsAssociatedToDistribution,
    cloudFrontErrors.TooManyLambdaFunctionAssociations,
    cloudFrontErrors.TooManyOriginCustomHeaders,
    cloudFrontErrors.TooManyOriginGroupsPerDistribution,
    cloudFrontErrors.TooManyOrigins,
    cloudFrontErrors.TooManyQueryStringParameters,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedKeyGroupDoesNotExist,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const updateDistributionTenantOperation = {
  name: "UpdateDistributionTenant",
  method: "PUT",
  path: "/2020-05-31/distribution-tenant/:Id",
  requestFields: {
    params: Schemas.UpdateDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateDistributionTenantRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateDistributionTenantRequest.mapFields(
        Fx.Struct.pick([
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
            Fx.Struct.pick(["DistributionTenant"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateDistributionTenantResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["DistributionTenant"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidAssociation,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateDistributionWithStagingConfigOperation = {
  name: "UpdateDistributionWithStagingConfig",
  method: "PUT",
  path: "/2020-05-31/distribution/:Id/promote-staging-config",
  requestFields: {
    params: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    query: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
      Fx.Struct.pick(["StagingDistributionId"]),
    ),
    headers: Schemas.UpdateDistributionWithStagingConfigRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
            Fx.Struct.pick(["Distribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateDistributionWithStagingConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Distribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidDefaultRootObject,
    cloudFrontErrors.InvalidErrorCode,
    cloudFrontErrors.InvalidForwardCookies,
    cloudFrontErrors.InvalidFunctionAssociation,
    cloudFrontErrors.InvalidGeoRestrictionParameter,
    cloudFrontErrors.InvalidHeadersForS3Origin,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.InvalidLambdaFunctionAssociation,
    cloudFrontErrors.InvalidLocationCode,
    cloudFrontErrors.InvalidMinimumProtocolVersion,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.InvalidOriginKeepaliveTimeout,
    cloudFrontErrors.InvalidOriginReadTimeout,
    cloudFrontErrors.InvalidQueryStringParameters,
    cloudFrontErrors.InvalidRelativePath,
    cloudFrontErrors.InvalidRequiredProtocol,
    cloudFrontErrors.InvalidResponseCode,
    cloudFrontErrors.InvalidTTLOrder,
    cloudFrontErrors.InvalidViewerCertificate,
    cloudFrontErrors.InvalidWebACLId,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchCachePolicy,
    cloudFrontErrors.NoSuchDistribution,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchOrigin,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.RealtimeLogConfigOwnerMismatch,
    cloudFrontErrors.TooManyCacheBehaviors,
    cloudFrontErrors.TooManyCertificates,
    cloudFrontErrors.TooManyCookieNamesInWhiteList,
    cloudFrontErrors.TooManyDistributionCNAMEs,
    cloudFrontErrors.TooManyDistributionsAssociatedToCachePolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
    cloudFrontErrors.TooManyDistributionsAssociatedToKeyGroup,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginAccessControl,
    cloudFrontErrors.TooManyDistributionsAssociatedToOriginRequestPolicy,
    cloudFrontErrors.TooManyDistributionsAssociatedToResponseHeadersPolicy,
    cloudFrontErrors.TooManyDistributionsWithFunctionAssociations,
    cloudFrontErrors.TooManyDistributionsWithLambdaAssociations,
    cloudFrontErrors.TooManyDistributionsWithSingleFunctionARN,
    cloudFrontErrors.TooManyFunctionAssociations,
    cloudFrontErrors.TooManyHeadersInForwardedValues,
    cloudFrontErrors.TooManyKeyGroupsAssociatedToDistribution,
    cloudFrontErrors.TooManyLambdaFunctionAssociations,
    cloudFrontErrors.TooManyOriginCustomHeaders,
    cloudFrontErrors.TooManyOriginGroupsPerDistribution,
    cloudFrontErrors.TooManyOrigins,
    cloudFrontErrors.TooManyQueryStringParameters,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedKeyGroupDoesNotExist,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const updateDomainAssociationOperation = {
  name: "UpdateDomainAssociation",
  method: "POST",
  path: "/2020-05-31/domain-association",
  requestFields: {
    headers: Schemas.UpdateDomainAssociationRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateDomainAssociationRequest.mapFields(
        Fx.Struct.pick(["TargetResource", "Domain"]),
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
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateDomainAssociationResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ResourceId", "Domain"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateFieldLevelEncryptionConfigOperation = {
  name: "UpdateFieldLevelEncryptionConfig",
  method: "PUT",
  path: "/2020-05-31/field-level-encryption/:Id/config",
  requestFields: {
    params: Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateFieldLevelEncryptionConfigRequest.mapFields(
        Fx.Struct.pick(["FieldLevelEncryptionConfig"]),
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
            Fx.Struct.pick(["FieldLevelEncryption"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateFieldLevelEncryptionConfigResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryption"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFieldLevelEncryptionConfig,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.QueryArgProfileEmpty,
    cloudFrontErrors.TooManyFieldLevelEncryptionContentTypeProfiles,
    cloudFrontErrors.TooManyFieldLevelEncryptionQueryArgProfiles,
  ],
} as const;

const updateFieldLevelEncryptionProfileOperation = {
  name: "UpdateFieldLevelEncryptionProfile",
  method: "PUT",
  path: "/2020-05-31/field-level-encryption-profile/:Id/config",
  requestFields: {
    params: Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateFieldLevelEncryptionProfileRequest.mapFields(
        Fx.Struct.pick(["FieldLevelEncryptionProfileConfig"]),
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
            Fx.Struct.pick(["FieldLevelEncryptionProfile"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateFieldLevelEncryptionProfileResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FieldLevelEncryptionProfile"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.FieldLevelEncryptionProfileAlreadyExists,
    cloudFrontErrors.FieldLevelEncryptionProfileSizeExceeded,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFieldLevelEncryptionProfile,
    cloudFrontErrors.NoSuchPublicKey,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TooManyFieldLevelEncryptionEncryptionEntities,
    cloudFrontErrors.TooManyFieldLevelEncryptionFieldPatterns,
  ],
} as const;

const updateFunctionOperation = {
  name: "UpdateFunction",
  method: "PUT",
  path: "/2020-05-31/function/:Name",
  requestFields: {
    params: Schemas.UpdateFunctionRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: Schemas.UpdateFunctionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateFunctionRequest.mapFields(
        Fx.Struct.pick(["FunctionConfig", "FunctionCode"]),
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
            Fx.Struct.pick(["FunctionSummary"]),
          ),
          false,
        ),
        headers: {
          ettag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateFunctionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              ettag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["FunctionSummary"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "ettag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.FunctionSizeLimitExceeded,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchFunctionExists,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const updateKeyGroupOperation = {
  name: "UpdateKeyGroup",
  method: "PUT",
  path: "/2020-05-31/key-group/:Id",
  requestFields: {
    params: Schemas.UpdateKeyGroupRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdateKeyGroupRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateKeyGroupRequest.mapFields(
        Fx.Struct.pick(["KeyGroupConfig"]),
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
          Schemas.UpdateKeyGroupResult.mapFields(Fx.Struct.pick(["KeyGroup"])),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateKeyGroupResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyGroup"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.KeyGroupAlreadyExists,
    cloudFrontErrors.NoSuchResource,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TooManyPublicKeysInKeyGroup,
  ],
} as const;

const updateKeyValueStoreOperation = {
  name: "UpdateKeyValueStore",
  method: "PUT",
  path: "/2020-05-31/key-value-store/:Name",
  requestFields: {
    params: Schemas.UpdateKeyValueStoreRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.UpdateKeyValueStoreRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateKeyValueStoreRequest.mapFields(Fx.Struct.pick(["Comment"])),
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
            Fx.Struct.pick(["KeyValueStore"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateKeyValueStoreResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["KeyValueStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const updateOriginAccessControlOperation = {
  name: "UpdateOriginAccessControl",
  method: "PUT",
  path: "/2020-05-31/origin-access-control/:Id/config",
  requestFields: {
    params: Schemas.UpdateOriginAccessControlRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateOriginAccessControlRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateOriginAccessControlRequest.mapFields(
        Fx.Struct.pick(["OriginAccessControlConfig"]),
      ),
      Schemas.UpdateOriginAccessControlRequest.fields.OriginAccessControlConfig,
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
            Fx.Struct.pick(["OriginAccessControl"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateOriginAccessControlResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginAccessControl"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchOriginAccessControl,
    cloudFrontErrors.OriginAccessControlAlreadyExists,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateOriginRequestPolicyOperation = {
  name: "UpdateOriginRequestPolicy",
  method: "PUT",
  path: "/2020-05-31/origin-request-policy/:Id",
  requestFields: {
    params: Schemas.UpdateOriginRequestPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateOriginRequestPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateOriginRequestPolicyRequest.mapFields(
        Fx.Struct.pick(["OriginRequestPolicyConfig"]),
      ),
      Schemas.UpdateOriginRequestPolicyRequest.fields.OriginRequestPolicyConfig,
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
            Fx.Struct.pick(["OriginRequestPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateOriginRequestPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["OriginRequestPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchOriginRequestPolicy,
    cloudFrontErrors.OriginRequestPolicyAlreadyExists,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TooManyCookiesInOriginRequestPolicy,
    cloudFrontErrors.TooManyHeadersInOriginRequestPolicy,
    cloudFrontErrors.TooManyQueryStringsInOriginRequestPolicy,
  ],
} as const;

const updatePublicKeyOperation = {
  name: "UpdatePublicKey",
  method: "PUT",
  path: "/2020-05-31/public-key/:Id/config",
  requestFields: {
    params: Schemas.UpdatePublicKeyRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdatePublicKeyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdatePublicKeyRequest.mapFields(
        Fx.Struct.pick(["PublicKeyConfig"]),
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
            Fx.Struct.pick(["PublicKey"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdatePublicKeyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["PublicKey"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotChangeImmutablePublicKeyFields,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchPublicKey,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateRealtimeLogConfigOperation = {
  name: "UpdateRealtimeLogConfig",
  method: "PUT",
  path: "/2020-05-31/realtime-log-config",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateRealtimeLogConfigRequest.mapFields(
        Fx.Struct.pick(["Fields", "EndPoints", "ARN", "SamplingRate", "Name"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.NoSuchRealtimeLogConfig,
  ],
} as const;

const updateResponseHeadersPolicyOperation = {
  name: "UpdateResponseHeadersPolicy",
  method: "PUT",
  path: "/2020-05-31/response-headers-policy/:Id",
  requestFields: {
    params: Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateResponseHeadersPolicyRequest.mapFields(
        Fx.Struct.pick(["ResponseHeadersPolicyConfig"]),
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
            Fx.Struct.pick(["ResponseHeadersPolicy"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateResponseHeadersPolicyResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["ResponseHeadersPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.NoSuchResponseHeadersPolicy,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.ResponseHeadersPolicyAlreadyExists,
    cloudFrontErrors.TooLongCSPInResponseHeadersPolicy,
    cloudFrontErrors.TooManyCustomHeadersInResponseHeadersPolicy,
    cloudFrontErrors.TooManyRemoveHeadersInResponseHeadersPolicy,
  ],
} as const;

const updateStreamingDistributionOperation = {
  name: "UpdateStreamingDistribution",
  method: "PUT",
  path: "/2020-05-31/streaming-distribution/:Id/config",
  requestFields: {
    params: Schemas.UpdateStreamingDistributionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    headers: Schemas.UpdateStreamingDistributionRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateStreamingDistributionRequest.mapFields(
        Fx.Struct.pick(["StreamingDistributionConfig"]),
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
            Fx.Struct.pick(["StreamingDistribution"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateStreamingDistributionResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["StreamingDistribution"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CNAMEAlreadyExists,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.InvalidOriginAccessControl,
    cloudFrontErrors.InvalidOriginAccessIdentity,
    cloudFrontErrors.MissingBody,
    cloudFrontErrors.NoSuchStreamingDistribution,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.TooManyStreamingDistributionCNAMEs,
    cloudFrontErrors.TooManyTrustedSigners,
    cloudFrontErrors.TrustedSignerDoesNotExist,
  ],
} as const;

const updateTrustStoreOperation = {
  name: "UpdateTrustStore",
  method: "PUT",
  path: "/2020-05-31/trust-store/:Id",
  requestFields: {
    params: Schemas.UpdateTrustStoreRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdateTrustStoreRequest.mapFields(
      Fx.Struct.pick(["UseClientCertificateOCSPEndpoint", "IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateTrustStoreRequest.mapFields(
        Fx.Struct.pick(["CaCertificatesBundleSource"]),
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
            Fx.Struct.pick(["TrustStore"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateTrustStoreResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["TrustStore"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
  ],
} as const;

const updateVpcOriginOperation = {
  name: "UpdateVpcOrigin",
  method: "PUT",
  path: "/2020-05-31/vpc-origin/:Id",
  requestFields: {
    params: Schemas.UpdateVpcOriginRequest.mapFields(Fx.Struct.pick(["Id"])),
    headers: Schemas.UpdateVpcOriginRequest.mapFields(
      Fx.Struct.pick(["IfMatch"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        IfMatch: "If-Match",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateVpcOriginRequest.mapFields(
        Fx.Struct.pick(["VpcOriginEndpointConfig"]),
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
            Fx.Struct.pick(["VpcOrigin"]),
          ),
          false,
        ),
        headers: {
          etag: Fx.Schema.toCodecStringTree(
            Schemas.UpdateVpcOriginResult.fields.ETag,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              etag: "ETag",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["VpcOrigin"]),
          headers: Fx.Struct.renameKeys(value, {
            ETag: "etag",
          }),
        }),
      },
    ),
  ),
  errors: [
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.CannotUpdateEntityWhileInUse,
    cloudFrontErrors.EntityAlreadyExists,
    cloudFrontErrors.EntityLimitExceeded,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.IllegalUpdate,
    cloudFrontErrors.InconsistentQuantities,
    cloudFrontErrors.InvalidArgument,
    cloudFrontErrors.InvalidIfMatchVersion,
    cloudFrontErrors.PreconditionFailed,
    cloudFrontErrors.UnsupportedOperation,
  ],
} as const;

const verifyDnsConfigurationOperation = {
  name: "VerifyDnsConfiguration",
  method: "POST",
  path: "/2020-05-31/verify-dns-configuration",
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.VerifyDnsConfigurationRequest.mapFields(
        Fx.Struct.pick(["Identifier", "Domain"]),
      ),
      Schemas.VerifyDnsConfigurationRequest.xmlFields(["Identifier", "Domain"]),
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
    cloudFrontErrors.AccessDenied,
    cloudFrontErrors.EntityNotFound,
    cloudFrontErrors.InvalidArgument,
  ],
} as const;

/** The makeCloudFrontClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFrontClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudFrontService);
  const bindOperationPages = aws.bindOperationPages(cloudFrontService);
  return {
    /** The AssociateAlias API operation only supports standard distributions. To move domains between distribution tenants and/or standard distributions, we recommend that you use the UpdateDomainAssociation API operation instead. Success means AWS accepted the request. */
    associateAlias: bindOperation(associateAliasOperation),
    /** Associates the WAF web ACL with a distribution tenant. */
    associateDistributionTenantWebACL: bindOperation(
      associateDistributionTenantWebACLOperation,
    ),
    /** Associates the WAF web ACL with a distribution. */
    associateDistributionWebACL: bindOperation(
      associateDistributionWebACLOperation,
    ),
    /** Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow. */
    copyDistribution: bindOperation(copyDistributionOperation),
    /** Creates an Anycast static IP list. */
    createAnycastIpList: bindOperation(createAnycastIpListOperation),
    /** Creates a cache policy. */
    createCachePolicy: bindOperation(createCachePolicyOperation),
    /** Creates a new origin access identity. If you're using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see Serving Private Content through CloudFront in the Amazon CloudFront Developer Guide. */
    createCloudFrontOriginAccessIdentity: bindOperation(
      createCloudFrontOriginAccessIdentityOperation,
    ),
    /** Creates a connection function. */
    createConnectionFunction: bindOperation(createConnectionFunctionOperation),
    /** Creates a connection group. */
    createConnectionGroup: bindOperation(createConnectionGroupOperation),
    /** Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions. */
    createContinuousDeploymentPolicy: bindOperation(
      createContinuousDeploymentPolicyOperation,
    ),
    /** Creates a CloudFront distribution. */
    createDistribution: bindOperation(createDistributionOperation),
    /** Creates a distribution tenant. */
    createDistributionTenant: bindOperation(createDistributionTenantOperation),
    /** Create a new distribution with tags. This API operation requires the following IAM permissions: */
    createDistributionWithTags: bindOperation(
      createDistributionWithTagsOperation,
    ),
    /** Create a new field-level encryption configuration. */
    createFieldLevelEncryptionConfig: bindOperation(
      createFieldLevelEncryptionConfigOperation,
    ),
    /** Create a field-level encryption profile. */
    createFieldLevelEncryptionProfile: bindOperation(
      createFieldLevelEncryptionProfileOperation,
    ),
    /** Creates a CloudFront function. */
    createFunction: bindOperation(createFunctionOperation),
    /** Create a new invalidation. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
    createInvalidation: bindOperation(createInvalidationOperation),
    /** Creates an invalidation for a distribution tenant. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
    createInvalidationForDistributionTenant: bindOperation(
      createInvalidationForDistributionTenantOperation,
    ),
    /** Creates a key group that you can use with CloudFront signed URLs and signed cookies. */
    createKeyGroup: bindOperation(createKeyGroupOperation),
    /** Specifies the key value store resource to add to your account. In your account, the key value store names must be unique. You can also import key value store data in JSON format from an S3 bucket by providing a valid ImportSource that you own. */
    createKeyValueStore: bindOperation(createKeyValueStoreOperation),
    /** Enables or disables additional Amazon CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost. */
    createMonitoringSubscription: bindOperation(
      createMonitoringSubscriptionOperation,
    ),
    /** Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin. */
    createOriginAccessControl: bindOperation(
      createOriginAccessControlOperation,
    ),
    /** Creates an origin request policy. */
    createOriginRequestPolicy: bindOperation(
      createOriginRequestPolicyOperation,
    ),
    /** Uploads a public key to CloudFront that you can use with signed URLs and signed cookies, or with field-level encryption. */
    createPublicKey: bindOperation(createPublicKeyOperation),
    /** Creates a real-time log configuration. */
    createRealtimeLogConfig: bindOperation(createRealtimeLogConfigOperation),
    /** Creates a response headers policy. */
    createResponseHeadersPolicy: bindOperation(
      createResponseHeadersPolicyOperation,
    ),
    /** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
    createStreamingDistribution: bindOperation(
      createStreamingDistributionOperation,
    ),
    /** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
    createStreamingDistributionWithTags: bindOperation(
      createStreamingDistributionWithTagsOperation,
    ),
    /** Creates a trust store. */
    createTrustStore: bindOperation(createTrustStoreOperation),
    /** Create an Amazon CloudFront VPC origin. */
    createVpcOrigin: bindOperation(createVpcOriginOperation),
    /** Deletes an Anycast static IP list. Success means AWS accepted the request. */
    deleteAnycastIpList: bindOperation(deleteAnycastIpListOperation),
    /** Deletes a cache policy. Success means AWS accepted the request. */
    deleteCachePolicy: bindOperation(deleteCachePolicyOperation),
    /** Delete an origin access identity. Success means AWS accepted the request. */
    deleteCloudFrontOriginAccessIdentity: bindOperation(
      deleteCloudFrontOriginAccessIdentityOperation,
    ),
    /** Deletes a connection function. Success means AWS accepted the request. */
    deleteConnectionFunction: bindOperation(deleteConnectionFunctionOperation),
    /** Deletes a connection group. Success means AWS accepted the request. */
    deleteConnectionGroup: bindOperation(deleteConnectionGroupOperation),
    /** Deletes a continuous deployment policy. Success means AWS accepted the request. */
    deleteContinuousDeploymentPolicy: bindOperation(
      deleteContinuousDeploymentPolicyOperation,
    ),
    /** Delete a distribution. Success means AWS accepted the request. */
    deleteDistribution: bindOperation(deleteDistributionOperation),
    /** Deletes a distribution tenant. If you use this API operation to delete a distribution tenant that is currently enabled, the request will fail. Success means AWS accepted the request. */
    deleteDistributionTenant: bindOperation(deleteDistributionTenantOperation),
    /** Remove a field-level encryption configuration. Success means AWS accepted the request. */
    deleteFieldLevelEncryptionConfig: bindOperation(
      deleteFieldLevelEncryptionConfigOperation,
    ),
    /** Remove a field-level encryption profile. Success means AWS accepted the request. */
    deleteFieldLevelEncryptionProfile: bindOperation(
      deleteFieldLevelEncryptionProfileOperation,
    ),
    /** Deletes a CloudFront function. Success means AWS accepted the request. */
    deleteFunction: bindOperation(deleteFunctionOperation),
    /** Deletes a key group. Success means AWS accepted the request. */
    deleteKeyGroup: bindOperation(deleteKeyGroupOperation),
    /** Specifies the key value store to delete. Success means AWS accepted the request. */
    deleteKeyValueStore: bindOperation(deleteKeyValueStoreOperation),
    /** Disables additional CloudWatch metrics for the specified CloudFront distribution. */
    deleteMonitoringSubscription: bindOperation(
      deleteMonitoringSubscriptionOperation,
    ),
    /** Deletes a CloudFront origin access control. Success means AWS accepted the request. */
    deleteOriginAccessControl: bindOperation(
      deleteOriginAccessControlOperation,
    ),
    /** Deletes an origin request policy. Success means AWS accepted the request. */
    deleteOriginRequestPolicy: bindOperation(
      deleteOriginRequestPolicyOperation,
    ),
    /** Remove a public key you previously added to CloudFront. Success means AWS accepted the request. */
    deletePublicKey: bindOperation(deletePublicKeyOperation),
    /** Deletes a real-time log configuration. Success means AWS accepted the request. */
    deleteRealtimeLogConfig: bindOperation(deleteRealtimeLogConfigOperation),
    /** Deletes the resource policy attached to the CloudFront resource. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Deletes a response headers policy. Success means AWS accepted the request. */
    deleteResponseHeadersPolicy: bindOperation(
      deleteResponseHeadersPolicyOperation,
    ),
    /** Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps. Success means AWS accepted the request. */
    deleteStreamingDistribution: bindOperation(
      deleteStreamingDistributionOperation,
    ),
    /** Deletes a trust store. Success means AWS accepted the request. */
    deleteTrustStore: bindOperation(deleteTrustStoreOperation),
    /** Delete an Amazon CloudFront VPC origin. */
    deleteVpcOrigin: bindOperation(deleteVpcOriginOperation),
    /** Describes a connection function. */
    describeConnectionFunction: bindOperation(
      describeConnectionFunctionOperation,
    ),
    /** Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use GetFunction. */
    describeFunction: bindOperation(describeFunctionOperation),
    /** Specifies the key value store and its configuration. */
    describeKeyValueStore: bindOperation(describeKeyValueStoreOperation),
    /** Disassociates a distribution tenant from the WAF web ACL. */
    disassociateDistributionTenantWebACL: bindOperation(
      disassociateDistributionTenantWebACLOperation,
    ),
    /** Disassociates a distribution from the WAF web ACL. */
    disassociateDistributionWebACL: bindOperation(
      disassociateDistributionWebACLOperation,
    ),
    /** Gets an Anycast static IP list. */
    getAnycastIpList: bindOperation(getAnycastIpListOperation),
    /** Gets a cache policy, including the following metadata: */
    getCachePolicy: bindOperation(getCachePolicyOperation),
    /** Gets a cache policy configuration. */
    getCachePolicyConfig: bindOperation(getCachePolicyConfigOperation),
    /** Get the information about an origin access identity. */
    getCloudFrontOriginAccessIdentity: bindOperation(
      getCloudFrontOriginAccessIdentityOperation,
    ),
    /** Get the configuration information about an origin access identity. */
    getCloudFrontOriginAccessIdentityConfig: bindOperation(
      getCloudFrontOriginAccessIdentityConfigOperation,
    ),
    /** Gets a connection function. */
    getConnectionFunction: bindOperation(getConnectionFunctionOperation),
    /** Gets information about a connection group. */
    getConnectionGroup: bindOperation(getConnectionGroupOperation),
    /** Gets information about a connection group by using the endpoint that you specify. */
    getConnectionGroupByRoutingEndpoint: bindOperation(
      getConnectionGroupByRoutingEndpointOperation,
    ),
    /** Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
    getContinuousDeploymentPolicy: bindOperation(
      getContinuousDeploymentPolicyOperation,
    ),
    /** Gets configuration information about a continuous deployment policy. */
    getContinuousDeploymentPolicyConfig: bindOperation(
      getContinuousDeploymentPolicyConfigOperation,
    ),
    /** Get the information about a distribution. */
    getDistribution: bindOperation(getDistributionOperation),
    /** Get the configuration information about a distribution. */
    getDistributionConfig: bindOperation(getDistributionConfigOperation),
    /** Gets information about a distribution tenant. */
    getDistributionTenant: bindOperation(getDistributionTenantOperation),
    /** Gets information about a distribution tenant by the associated domain. */
    getDistributionTenantByDomain: bindOperation(
      getDistributionTenantByDomainOperation,
    ),
    /** Get the field-level encryption configuration information. */
    getFieldLevelEncryption: bindOperation(getFieldLevelEncryptionOperation),
    /** Get the field-level encryption configuration information. */
    getFieldLevelEncryptionConfig: bindOperation(
      getFieldLevelEncryptionConfigOperation,
    ),
    /** Get the field-level encryption profile information. */
    getFieldLevelEncryptionProfile: bindOperation(
      getFieldLevelEncryptionProfileOperation,
    ),
    /** Get the field-level encryption profile configuration information. */
    getFieldLevelEncryptionProfileConfig: bindOperation(
      getFieldLevelEncryptionProfileConfigOperation,
    ),
    /** Gets the code of a CloudFront function. To get configuration information and metadata about a function, use DescribeFunction. */
    getFunction: bindOperation(getFunctionOperation),
    /** Get the information about an invalidation. */
    getInvalidation: bindOperation(getInvalidationOperation),
    /** Gets information about a specific invalidation for a distribution tenant. */
    getInvalidationForDistributionTenant: bindOperation(
      getInvalidationForDistributionTenantOperation,
    ),
    /** Gets a key group, including the date and time when the key group was last modified. */
    getKeyGroup: bindOperation(getKeyGroupOperation),
    /** Gets a key group configuration. */
    getKeyGroupConfig: bindOperation(getKeyGroupConfigOperation),
    /** Gets details about the CloudFront managed ACM certificate. */
    getManagedCertificateDetails: bindOperation(
      getManagedCertificateDetailsOperation,
    ),
    /** Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution. */
    getMonitoringSubscription: bindOperation(
      getMonitoringSubscriptionOperation,
    ),
    /** Gets a CloudFront origin access control, including its unique identifier. */
    getOriginAccessControl: bindOperation(getOriginAccessControlOperation),
    /** Gets a CloudFront origin access control configuration. */
    getOriginAccessControlConfig: bindOperation(
      getOriginAccessControlConfigOperation,
    ),
    /** Gets an origin request policy, including the following metadata: */
    getOriginRequestPolicy: bindOperation(getOriginRequestPolicyOperation),
    /** Gets an origin request policy configuration. */
    getOriginRequestPolicyConfig: bindOperation(
      getOriginRequestPolicyConfigOperation,
    ),
    /** Gets a public key. */
    getPublicKey: bindOperation(getPublicKeyOperation),
    /** Gets a public key configuration. */
    getPublicKeyConfig: bindOperation(getPublicKeyConfigOperation),
    /** Gets a real-time log configuration. */
    getRealtimeLogConfig: bindOperation(getRealtimeLogConfigOperation),
    /** Retrieves the resource policy for the specified CloudFront resource that you own and have shared. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
    getResponseHeadersPolicy: bindOperation(getResponseHeadersPolicyOperation),
    /** Gets a response headers policy configuration. */
    getResponseHeadersPolicyConfig: bindOperation(
      getResponseHeadersPolicyConfigOperation,
    ),
    /** Gets information about a specified RTMP distribution, including the distribution configuration. */
    getStreamingDistribution: bindOperation(getStreamingDistributionOperation),
    /** Get the configuration information about a streaming distribution. */
    getStreamingDistributionConfig: bindOperation(
      getStreamingDistributionConfigOperation,
    ),
    /** Gets a trust store. */
    getTrustStore: bindOperation(getTrustStoreOperation),
    /** Get the details of an Amazon CloudFront VPC origin. */
    getVpcOrigin: bindOperation(getVpcOriginOperation),
    /** Lists your Anycast static IP lists. */
    listAnycastIpLists: bindOperation(listAnycastIpListsOperation),
    /** Gets a list of cache policies. */
    listCachePolicies: bindOperation(listCachePoliciesOperation),
    /** Lists origin access identities. This call returns one page. Use listCloudFrontOriginAccessIdentitiesPages to read subsequent pages. */
    listCloudFrontOriginAccessIdentities: bindOperation(
      listCloudFrontOriginAccessIdentitiesOperation,
    ),
    /** The ListConflictingAliases API operation only supports standard distributions. To list domain conflicts for both standard distributions and distribution tenants, we recommend that you use the ListDomainConflicts API operation instead. */
    listConflictingAliases: bindOperation(listConflictingAliasesOperation),
    /** Lists connection functions. This call returns one page. Use listConnectionFunctionsPages to read subsequent pages. */
    listConnectionFunctions: bindOperation(listConnectionFunctionsOperation),
    /** Lists the connection groups in your Amazon Web Services account. This call returns one page. Use listConnectionGroupsPages to read subsequent pages. */
    listConnectionGroups: bindOperation(listConnectionGroupsOperation),
    /** Gets a list of the continuous deployment policies in your Amazon Web Services account. */
    listContinuousDeploymentPolicies: bindOperation(
      listContinuousDeploymentPoliciesOperation,
    ),
    /** Lists the distribution tenants in your Amazon Web Services account. This call returns one page. Use listDistributionTenantsPages to read subsequent pages. */
    listDistributionTenants: bindOperation(listDistributionTenantsOperation),
    /** Lists distribution tenants by the customization that you specify. This call returns one page. Use listDistributionTenantsByCustomizationPages to read subsequent pages. */
    listDistributionTenantsByCustomization: bindOperation(
      listDistributionTenantsByCustomizationOperation,
    ),
    /** List CloudFront distributions. This call returns one page. Use listDistributionsPages to read subsequent pages. */
    listDistributions: bindOperation(listDistributionsOperation),
    /** Lists the distributions in your account that are associated with the specified AnycastIpListId. */
    listDistributionsByAnycastIpListId: bindOperation(
      listDistributionsByAnycastIpListIdOperation,
    ),
    /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy. */
    listDistributionsByCachePolicyId: bindOperation(
      listDistributionsByCachePolicyIdOperation,
    ),
    /** Lists distributions by connection function. This call returns one page. Use listDistributionsByConnectionFunctionPages to read subsequent pages. */
    listDistributionsByConnectionFunction: bindOperation(
      listDistributionsByConnectionFunctionOperation,
    ),
    /** Lists the distributions by the connection mode that you specify. This call returns one page. Use listDistributionsByConnectionModePages to read subsequent pages. */
    listDistributionsByConnectionMode: bindOperation(
      listDistributionsByConnectionModeOperation,
    ),
    /** Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group. */
    listDistributionsByKeyGroup: bindOperation(
      listDistributionsByKeyGroupOperation,
    ),
    /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy. */
    listDistributionsByOriginRequestPolicyId: bindOperation(
      listDistributionsByOriginRequestPolicyIdOperation,
    ),
    /** Lists the CloudFront distributions that are associated with the specified resource that you own. */
    listDistributionsByOwnedResource: bindOperation(
      listDistributionsByOwnedResourceOperation,
    ),
    /** Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration. */
    listDistributionsByRealtimeLogConfig: bindOperation(
      listDistributionsByRealtimeLogConfigOperation,
    ),
    /** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy. */
    listDistributionsByResponseHeadersPolicyId: bindOperation(
      listDistributionsByResponseHeadersPolicyIdOperation,
    ),
    /** Lists distributions by trust store. This call returns one page. Use listDistributionsByTrustStorePages to read subsequent pages. */
    listDistributionsByTrustStore: bindOperation(
      listDistributionsByTrustStoreOperation,
    ),
    /** List CloudFront distributions by their VPC origin ID. */
    listDistributionsByVpcOriginId: bindOperation(
      listDistributionsByVpcOriginIdOperation,
    ),
    /** List the distributions that are associated with a specified WAF web ACL. */
    listDistributionsByWebACLId: bindOperation(
      listDistributionsByWebACLIdOperation,
    ),
    /** We recommend that you use the ListDomainConflicts API operation to check for domain conflicts, as it supports both standard distributions and distribution tenants. ListConflictingAliases performs similar checks but only supports standard distributions. This call returns one page. Use listDomainConflictsPages to read subsequent pages. */
    listDomainConflicts: bindOperation(listDomainConflictsOperation),
    /** List all field-level encryption configurations that have been created in CloudFront for this account. */
    listFieldLevelEncryptionConfigs: bindOperation(
      listFieldLevelEncryptionConfigsOperation,
    ),
    /** Request a list of field-level encryption profiles that have been created in CloudFront for this account. */
    listFieldLevelEncryptionProfiles: bindOperation(
      listFieldLevelEncryptionProfilesOperation,
    ),
    /** Gets a list of all CloudFront functions in your Amazon Web Services account. */
    listFunctions: bindOperation(listFunctionsOperation),
    /** Lists invalidation batches. This call returns one page. Use listInvalidationsPages to read subsequent pages. */
    listInvalidations: bindOperation(listInvalidationsOperation),
    /** Lists the invalidations for a distribution tenant. This call returns one page. Use listInvalidationsForDistributionTenantPages to read subsequent pages. */
    listInvalidationsForDistributionTenant: bindOperation(
      listInvalidationsForDistributionTenantOperation,
    ),
    /** Gets a list of key groups. */
    listKeyGroups: bindOperation(listKeyGroupsOperation),
    /** Specifies the key value stores to list. This call returns one page. Use listKeyValueStoresPages to read subsequent pages. */
    listKeyValueStores: bindOperation(listKeyValueStoresOperation),
    /** Gets the list of CloudFront origin access controls (OACs) in this Amazon Web Services account. This call returns one page. Use listOriginAccessControlsPages to read subsequent pages. */
    listOriginAccessControls: bindOperation(listOriginAccessControlsOperation),
    /** Gets a list of origin request policies. */
    listOriginRequestPolicies: bindOperation(
      listOriginRequestPoliciesOperation,
    ),
    /** List all public keys that have been added to CloudFront for this account. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
    listPublicKeys: bindOperation(listPublicKeysOperation),
    /** Gets a list of real-time log configurations. */
    listRealtimeLogConfigs: bindOperation(listRealtimeLogConfigsOperation),
    /** Gets a list of response headers policies. */
    listResponseHeadersPolicies: bindOperation(
      listResponseHeadersPoliciesOperation,
    ),
    /** List streaming distributions. This call returns one page. Use listStreamingDistributionsPages to read subsequent pages. */
    listStreamingDistributions: bindOperation(
      listStreamingDistributionsOperation,
    ),
    /** List tags for a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
    listTrustStores: bindOperation(listTrustStoresOperation),
    /** List the CloudFront VPC origins in your account. */
    listVpcOrigins: bindOperation(listVpcOriginsOperation),
    /** Publishes a connection function. */
    publishConnectionFunction: bindOperation(
      publishConnectionFunctionOperation,
    ),
    /** Publishes a CloudFront function by copying the function code from the DEVELOPMENT stage to LIVE. This automatically updates all cache behaviors that are using this function to use the newly published copy in the LIVE stage. */
    publishFunction: bindOperation(publishFunctionOperation),
    /** Creates a resource control policy for a given CloudFront resource. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Add tags to a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Tests a connection function. */
    testConnectionFunction: bindOperation(testConnectionFunctionOperation),
    /** Tests a CloudFront function. */
    testFunction: bindOperation(testFunctionOperation),
    /** Remove tags from a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an Anycast static IP list. */
    updateAnycastIpList: bindOperation(updateAnycastIpListOperation),
    /** Updates a cache policy configuration. */
    updateCachePolicy: bindOperation(updateCachePolicyOperation),
    /** Update an origin access identity. */
    updateCloudFrontOriginAccessIdentity: bindOperation(
      updateCloudFrontOriginAccessIdentityOperation,
    ),
    /** Updates a connection function. */
    updateConnectionFunction: bindOperation(updateConnectionFunctionOperation),
    /** Updates a connection group. */
    updateConnectionGroup: bindOperation(updateConnectionGroupOperation),
    /** Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to. */
    updateContinuousDeploymentPolicy: bindOperation(
      updateContinuousDeploymentPolicyOperation,
    ),
    /** Updates the configuration for a CloudFront distribution. */
    updateDistribution: bindOperation(updateDistributionOperation),
    /** Updates a distribution tenant. */
    updateDistributionTenant: bindOperation(updateDistributionTenantOperation),
    /** Copies the staging distribution's configuration to its corresponding primary distribution. The primary distribution retains its Aliases (also known as alternate domain names or CNAMEs) and ContinuousDeploymentPolicyId value, but otherwise its configuration is overwritten to match the staging distribution. */
    updateDistributionWithStagingConfig: bindOperation(
      updateDistributionWithStagingConfigOperation,
    ),
    /** We recommend that you use the UpdateDomainAssociation API operation to move a domain association, as it supports both standard distributions and distribution tenants. AssociateAlias performs similar checks but only supports standard distributions. */
    updateDomainAssociation: bindOperation(updateDomainAssociationOperation),
    /** Update a field-level encryption configuration. */
    updateFieldLevelEncryptionConfig: bindOperation(
      updateFieldLevelEncryptionConfigOperation,
    ),
    /** Update a field-level encryption profile. */
    updateFieldLevelEncryptionProfile: bindOperation(
      updateFieldLevelEncryptionProfileOperation,
    ),
    /** Updates a CloudFront function. */
    updateFunction: bindOperation(updateFunctionOperation),
    /** Updates a key group. */
    updateKeyGroup: bindOperation(updateKeyGroupOperation),
    /** Specifies the key value store to update. */
    updateKeyValueStore: bindOperation(updateKeyValueStoreOperation),
    /** Updates a CloudFront origin access control. */
    updateOriginAccessControl: bindOperation(
      updateOriginAccessControlOperation,
    ),
    /** Updates an origin request policy configuration. */
    updateOriginRequestPolicy: bindOperation(
      updateOriginRequestPolicyOperation,
    ),
    /** Update public key information. Note that the only value you can change is the comment. */
    updatePublicKey: bindOperation(updatePublicKeyOperation),
    /** Updates a real-time log configuration. */
    updateRealtimeLogConfig: bindOperation(updateRealtimeLogConfigOperation),
    /** Updates a response headers policy. */
    updateResponseHeadersPolicy: bindOperation(
      updateResponseHeadersPolicyOperation,
    ),
    /** Update a streaming distribution. */
    updateStreamingDistribution: bindOperation(
      updateStreamingDistributionOperation,
    ),
    /** Updates a trust store. */
    updateTrustStore: bindOperation(updateTrustStoreOperation),
    /** Update an Amazon CloudFront VPC origin in your account. */
    updateVpcOrigin: bindOperation(updateVpcOriginOperation),
    /** Verify the DNS configuration for your domain names. This API operation checks whether your domain name points to the correct routing endpoint of the connection group, such as d111111abcdef8.cloudfront.net. You can use this API operation to troubleshoot and resolve DNS configuration issues. */
    verifyDnsConfiguration: bindOperation(verifyDnsConfigurationOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudFrontOriginAccessIdentitiesPages: bindOperationPages(
      listCloudFrontOriginAccessIdentitiesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectionFunctionsPages: bindOperationPages(
      listConnectionFunctionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectionGroupsPages: bindOperationPages(
      listConnectionGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionTenantsPages: bindOperationPages(
      listDistributionTenantsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionTenantsByCustomizationPages: bindOperationPages(
      listDistributionTenantsByCustomizationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionsPages: bindOperationPages(listDistributionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionsByConnectionFunctionPages: bindOperationPages(
      listDistributionsByConnectionFunctionOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionsByConnectionModePages: bindOperationPages(
      listDistributionsByConnectionModeOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionsByTrustStorePages: bindOperationPages(
      listDistributionsByTrustStoreOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainConflictsPages: bindOperationPages(listDomainConflictsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInvalidationsPages: bindOperationPages(listInvalidationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInvalidationsForDistributionTenantPages: bindOperationPages(
      listInvalidationsForDistributionTenantOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKeyValueStoresPages: bindOperationPages(listKeyValueStoresOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOriginAccessControlsPages: bindOperationPages(
      listOriginAccessControlsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPublicKeysPages: bindOperationPages(listPublicKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamingDistributionsPages: bindOperationPages(
      listStreamingDistributionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrustStoresPages: bindOperationPages(listTrustStoresOperation),
  };
});
