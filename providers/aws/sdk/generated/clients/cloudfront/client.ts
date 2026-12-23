import {
  awsRestXmlDocument,
  awsRestXmlPayload,
  awsRestXmlRequest,
  readWrappedRestXmlErrorDocument,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { map } from "effect/Effect";
import {
  asUint8Array,
  Empty,
  encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  decodeTo,
  encodeKeys,
  Uint8Array as FxSchema_Uint8Array,
  toCodecStringTree,
} from "effect/Schema";
import { forbiddenEncoding, transform } from "effect/SchemaGetter";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDenied,
  AssociateAliasRequest,
  AssociateDistributionTenantWebACLRequest,
  AssociateDistributionTenantWebACLResult,
  AssociateDistributionWebACLRequest,
  AssociateDistributionWebACLResult,
  BatchTooLarge,
  CachePolicyAlreadyExists,
  CachePolicyInUse,
  CannotChangeImmutablePublicKeyFields,
  CannotDeleteEntityWhileInUse,
  CannotUpdateEntityWhileInUse,
  CloudFrontOriginAccessIdentityAlreadyExists,
  CloudFrontOriginAccessIdentityInUse,
  CNAMEAlreadyExists,
  ContinuousDeploymentPolicyAlreadyExists,
  ContinuousDeploymentPolicyInUse,
  CopyDistributionRequest,
  CopyDistributionResult,
  CreateAnycastIpListRequest,
  CreateAnycastIpListResult,
  CreateCachePolicyRequest,
  CreateCachePolicyResult,
  CreateCloudFrontOriginAccessIdentityRequest,
  CreateCloudFrontOriginAccessIdentityResult,
  CreateConnectionFunctionRequest,
  CreateConnectionFunctionResult,
  CreateConnectionGroupRequest,
  CreateConnectionGroupResult,
  CreateContinuousDeploymentPolicyRequest,
  CreateContinuousDeploymentPolicyResult,
  CreateDistributionRequest,
  CreateDistributionResult,
  CreateDistributionTenantRequest,
  CreateDistributionTenantResult,
  CreateDistributionWithTagsRequest,
  CreateDistributionWithTagsResult,
  CreateFieldLevelEncryptionConfigRequest,
  CreateFieldLevelEncryptionConfigResult,
  CreateFieldLevelEncryptionProfileRequest,
  CreateFieldLevelEncryptionProfileResult,
  CreateFunctionRequest,
  CreateFunctionResult,
  CreateInvalidationForDistributionTenantRequest,
  CreateInvalidationForDistributionTenantResult,
  CreateInvalidationRequest,
  CreateInvalidationResult,
  CreateKeyGroupRequest,
  CreateKeyGroupResult,
  CreateKeyValueStoreRequest,
  CreateKeyValueStoreResult,
  CreateMonitoringSubscriptionRequest,
  CreateMonitoringSubscriptionResult,
  CreateOriginAccessControlRequest,
  CreateOriginAccessControlResult,
  CreateOriginRequestPolicyRequest,
  CreateOriginRequestPolicyResult,
  CreatePublicKeyRequest,
  CreatePublicKeyResult,
  CreateRealtimeLogConfigRequest,
  CreateRealtimeLogConfigResult,
  CreateResponseHeadersPolicyRequest,
  CreateResponseHeadersPolicyResult,
  CreateStreamingDistributionRequest,
  CreateStreamingDistributionResult,
  CreateStreamingDistributionWithTagsRequest,
  CreateStreamingDistributionWithTagsResult,
  CreateTrustStoreRequest,
  CreateTrustStoreResult,
  CreateVpcOriginRequest,
  CreateVpcOriginResult,
  DeleteAnycastIpListRequest,
  DeleteCachePolicyRequest,
  DeleteCloudFrontOriginAccessIdentityRequest,
  DeleteConnectionFunctionRequest,
  DeleteConnectionGroupRequest,
  DeleteContinuousDeploymentPolicyRequest,
  DeleteDistributionRequest,
  DeleteDistributionTenantRequest,
  DeleteFieldLevelEncryptionConfigRequest,
  DeleteFieldLevelEncryptionProfileRequest,
  DeleteFunctionRequest,
  DeleteKeyGroupRequest,
  DeleteKeyValueStoreRequest,
  DeleteMonitoringSubscriptionRequest,
  DeleteOriginAccessControlRequest,
  DeleteOriginRequestPolicyRequest,
  DeletePublicKeyRequest,
  DeleteRealtimeLogConfigRequest,
  DeleteResourcePolicyRequest,
  DeleteResponseHeadersPolicyRequest,
  DeleteStreamingDistributionRequest,
  DeleteTrustStoreRequest,
  DeleteVpcOriginRequest,
  DeleteVpcOriginResult,
  DescribeConnectionFunctionRequest,
  DescribeConnectionFunctionResult,
  DescribeFunctionRequest,
  DescribeFunctionResult,
  DescribeKeyValueStoreRequest,
  DescribeKeyValueStoreResult,
  DisassociateDistributionTenantWebACLRequest,
  DisassociateDistributionTenantWebACLResult,
  DisassociateDistributionWebACLRequest,
  DisassociateDistributionWebACLResult,
  DistributionAlreadyExists,
  DistributionNotDisabled,
  EntityAlreadyExists,
  EntityLimitExceeded,
  EntityNotFound,
  EntitySizeLimitExceeded,
  FieldLevelEncryptionConfigAlreadyExists,
  FieldLevelEncryptionConfigInUse,
  FieldLevelEncryptionProfileAlreadyExists,
  FieldLevelEncryptionProfileInUse,
  FieldLevelEncryptionProfileSizeExceeded,
  FunctionAlreadyExists,
  FunctionInUse,
  FunctionSizeLimitExceeded,
  GetAnycastIpListRequest,
  GetAnycastIpListResult,
  GetCachePolicyConfigRequest,
  GetCachePolicyConfigResult,
  GetCachePolicyRequest,
  GetCachePolicyResult,
  GetCloudFrontOriginAccessIdentityConfigRequest,
  GetCloudFrontOriginAccessIdentityConfigResult,
  GetCloudFrontOriginAccessIdentityRequest,
  GetCloudFrontOriginAccessIdentityResult,
  GetConnectionFunctionRequest,
  GetConnectionFunctionResult,
  GetConnectionGroupByRoutingEndpointRequest,
  GetConnectionGroupByRoutingEndpointResult,
  GetConnectionGroupRequest,
  GetConnectionGroupResult,
  GetContinuousDeploymentPolicyConfigRequest,
  GetContinuousDeploymentPolicyConfigResult,
  GetContinuousDeploymentPolicyRequest,
  GetContinuousDeploymentPolicyResult,
  GetDistributionConfigRequest,
  GetDistributionConfigResult,
  GetDistributionRequest,
  GetDistributionResult,
  GetDistributionTenantByDomainRequest,
  GetDistributionTenantByDomainResult,
  GetDistributionTenantRequest,
  GetDistributionTenantResult,
  GetFieldLevelEncryptionConfigRequest,
  GetFieldLevelEncryptionConfigResult,
  GetFieldLevelEncryptionProfileConfigRequest,
  GetFieldLevelEncryptionProfileConfigResult,
  GetFieldLevelEncryptionProfileRequest,
  GetFieldLevelEncryptionProfileResult,
  GetFieldLevelEncryptionRequest,
  GetFieldLevelEncryptionResult,
  GetFunctionRequest,
  GetFunctionResult,
  GetInvalidationForDistributionTenantRequest,
  GetInvalidationForDistributionTenantResult,
  GetInvalidationRequest,
  GetInvalidationResult,
  GetKeyGroupConfigRequest,
  GetKeyGroupConfigResult,
  GetKeyGroupRequest,
  GetKeyGroupResult,
  GetManagedCertificateDetailsRequest,
  GetManagedCertificateDetailsResult,
  GetMonitoringSubscriptionRequest,
  GetMonitoringSubscriptionResult,
  GetOriginAccessControlConfigRequest,
  GetOriginAccessControlConfigResult,
  GetOriginAccessControlRequest,
  GetOriginAccessControlResult,
  GetOriginRequestPolicyConfigRequest,
  GetOriginRequestPolicyConfigResult,
  GetOriginRequestPolicyRequest,
  GetOriginRequestPolicyResult,
  GetPublicKeyConfigRequest,
  GetPublicKeyConfigResult,
  GetPublicKeyRequest,
  GetPublicKeyResult,
  GetRealtimeLogConfigRequest,
  GetRealtimeLogConfigResult,
  GetResourcePolicyRequest,
  GetResourcePolicyResult,
  GetResponseHeadersPolicyConfigRequest,
  GetResponseHeadersPolicyConfigResult,
  GetResponseHeadersPolicyRequest,
  GetResponseHeadersPolicyResult,
  GetStreamingDistributionConfigRequest,
  GetStreamingDistributionConfigResult,
  GetStreamingDistributionRequest,
  GetStreamingDistributionResult,
  GetTrustStoreRequest,
  GetTrustStoreResult,
  GetVpcOriginRequest,
  GetVpcOriginResult,
  IllegalDelete,
  IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
  IllegalOriginAccessConfiguration,
  IllegalUpdate,
  InconsistentQuantities,
  InvalidArgument,
  InvalidAssociation,
  InvalidDefaultRootObject,
  InvalidDomainNameForOriginAccessControl,
  InvalidErrorCode,
  InvalidForwardCookies,
  InvalidFunctionAssociation,
  InvalidGeoRestrictionParameter,
  InvalidHeadersForS3Origin,
  InvalidIfMatchVersion,
  InvalidLambdaFunctionAssociation,
  InvalidLocationCode,
  InvalidMinimumProtocolVersion,
  InvalidOrigin,
  InvalidOriginAccessControl,
  InvalidOriginAccessIdentity,
  InvalidOriginKeepaliveTimeout,
  InvalidOriginReadTimeout,
  InvalidProtocolSettings,
  InvalidQueryStringParameters,
  InvalidRelativePath,
  InvalidRequiredProtocol,
  InvalidResponseCode,
  InvalidTagging,
  InvalidTTLOrder,
  InvalidViewerCertificate,
  InvalidWebACLId,
  KeyGroupAlreadyExists,
  ListAnycastIpListsRequest,
  ListAnycastIpListsResult,
  ListCachePoliciesRequest,
  ListCachePoliciesResult,
  ListCloudFrontOriginAccessIdentitiesRequest,
  ListCloudFrontOriginAccessIdentitiesResult,
  ListConflictingAliasesRequest,
  ListConflictingAliasesResult,
  ListConnectionFunctionsRequest,
  ListConnectionFunctionsResult,
  ListConnectionGroupsRequest,
  ListConnectionGroupsResult,
  ListContinuousDeploymentPoliciesRequest,
  ListContinuousDeploymentPoliciesResult,
  ListDistributionsByAnycastIpListIdRequest,
  ListDistributionsByAnycastIpListIdResult,
  ListDistributionsByCachePolicyIdRequest,
  ListDistributionsByCachePolicyIdResult,
  ListDistributionsByConnectionFunctionRequest,
  ListDistributionsByConnectionFunctionResult,
  ListDistributionsByConnectionModeRequest,
  ListDistributionsByConnectionModeResult,
  ListDistributionsByKeyGroupRequest,
  ListDistributionsByKeyGroupResult,
  ListDistributionsByOriginRequestPolicyIdRequest,
  ListDistributionsByOriginRequestPolicyIdResult,
  ListDistributionsByOwnedResourceRequest,
  ListDistributionsByOwnedResourceResult,
  ListDistributionsByRealtimeLogConfigRequest,
  ListDistributionsByRealtimeLogConfigResult,
  ListDistributionsByResponseHeadersPolicyIdRequest,
  ListDistributionsByResponseHeadersPolicyIdResult,
  ListDistributionsByTrustStoreRequest,
  ListDistributionsByTrustStoreResult,
  ListDistributionsByVpcOriginIdRequest,
  ListDistributionsByVpcOriginIdResult,
  ListDistributionsByWebACLIdRequest,
  ListDistributionsByWebACLIdResult,
  ListDistributionsRequest,
  ListDistributionsResult,
  ListDistributionTenantsByCustomizationRequest,
  ListDistributionTenantsByCustomizationResult,
  ListDistributionTenantsRequest,
  ListDistributionTenantsResult,
  ListDomainConflictsRequest,
  ListDomainConflictsResult,
  ListFieldLevelEncryptionConfigsRequest,
  ListFieldLevelEncryptionConfigsResult,
  ListFieldLevelEncryptionProfilesRequest,
  ListFieldLevelEncryptionProfilesResult,
  ListFunctionsRequest,
  ListFunctionsResult,
  ListInvalidationsForDistributionTenantRequest,
  ListInvalidationsForDistributionTenantResult,
  ListInvalidationsRequest,
  ListInvalidationsResult,
  ListKeyGroupsRequest,
  ListKeyGroupsResult,
  ListKeyValueStoresRequest,
  ListKeyValueStoresResult,
  ListOriginAccessControlsRequest,
  ListOriginAccessControlsResult,
  ListOriginRequestPoliciesRequest,
  ListOriginRequestPoliciesResult,
  ListPublicKeysRequest,
  ListPublicKeysResult,
  ListRealtimeLogConfigsRequest,
  ListRealtimeLogConfigsResult,
  ListResponseHeadersPoliciesRequest,
  ListResponseHeadersPoliciesResult,
  ListStreamingDistributionsRequest,
  ListStreamingDistributionsResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResult,
  ListTrustStoresRequest,
  ListTrustStoresResult,
  ListVpcOriginsRequest,
  ListVpcOriginsResult,
  MissingBody,
  MonitoringSubscriptionAlreadyExists,
  NoSuchCachePolicy,
  NoSuchCloudFrontOriginAccessIdentity,
  NoSuchContinuousDeploymentPolicy,
  NoSuchDistribution,
  NoSuchFieldLevelEncryptionConfig,
  NoSuchFieldLevelEncryptionProfile,
  NoSuchFunctionExists,
  NoSuchInvalidation,
  NoSuchMonitoringSubscription,
  NoSuchOrigin,
  NoSuchOriginAccessControl,
  NoSuchOriginRequestPolicy,
  NoSuchPublicKey,
  NoSuchRealtimeLogConfig,
  NoSuchResource,
  NoSuchResponseHeadersPolicy,
  NoSuchStreamingDistribution,
  OriginAccessControlAlreadyExists,
  OriginAccessControlInUse,
  OriginRequestPolicyAlreadyExists,
  OriginRequestPolicyInUse,
  PreconditionFailed,
  PublicKeyAlreadyExists,
  PublicKeyInUse,
  PublishConnectionFunctionRequest,
  PublishConnectionFunctionResult,
  PublishFunctionRequest,
  PublishFunctionResult,
  PutResourcePolicyRequest,
  PutResourcePolicyResult,
  QueryArgProfileEmpty,
  RealtimeLogConfigAlreadyExists,
  RealtimeLogConfigInUse,
  RealtimeLogConfigOwnerMismatch,
  ResourceInUse,
  ResourceNotDisabled,
  ResponseHeadersPolicyAlreadyExists,
  ResponseHeadersPolicyInUse,
  StagingDistributionInUse,
  StreamingDistributionAlreadyExists,
  StreamingDistributionNotDisabled,
  TagResourceRequest,
  TestConnectionFunctionRequest,
  TestConnectionFunctionResult,
  TestFunctionFailed,
  TestFunctionRequest,
  TestFunctionResult,
  TooLongCSPInResponseHeadersPolicy,
  TooManyCacheBehaviors,
  TooManyCachePolicies,
  TooManyCertificates,
  TooManyCloudFrontOriginAccessIdentities,
  TooManyContinuousDeploymentPolicies,
  TooManyCookieNamesInWhiteList,
  TooManyCookiesInCachePolicy,
  TooManyCookiesInOriginRequestPolicy,
  TooManyCustomHeadersInResponseHeadersPolicy,
  TooManyDistributionCNAMEs,
  TooManyDistributions,
  TooManyDistributionsAssociatedToCachePolicy,
  TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
  TooManyDistributionsAssociatedToKeyGroup,
  TooManyDistributionsAssociatedToOriginAccessControl,
  TooManyDistributionsAssociatedToOriginRequestPolicy,
  TooManyDistributionsAssociatedToResponseHeadersPolicy,
  TooManyDistributionsWithFunctionAssociations,
  TooManyDistributionsWithLambdaAssociations,
  TooManyDistributionsWithSingleFunctionARN,
  TooManyFieldLevelEncryptionConfigs,
  TooManyFieldLevelEncryptionContentTypeProfiles,
  TooManyFieldLevelEncryptionEncryptionEntities,
  TooManyFieldLevelEncryptionFieldPatterns,
  TooManyFieldLevelEncryptionProfiles,
  TooManyFieldLevelEncryptionQueryArgProfiles,
  TooManyFunctionAssociations,
  TooManyFunctions,
  TooManyHeadersInCachePolicy,
  TooManyHeadersInForwardedValues,
  TooManyHeadersInOriginRequestPolicy,
  TooManyInvalidationsInProgress,
  TooManyKeyGroups,
  TooManyKeyGroupsAssociatedToDistribution,
  TooManyLambdaFunctionAssociations,
  TooManyOriginAccessControls,
  TooManyOriginCustomHeaders,
  TooManyOriginGroupsPerDistribution,
  TooManyOriginRequestPolicies,
  TooManyOrigins,
  TooManyPublicKeys,
  TooManyPublicKeysInKeyGroup,
  TooManyQueryStringParameters,
  TooManyQueryStringsInCachePolicy,
  TooManyQueryStringsInOriginRequestPolicy,
  TooManyRealtimeLogConfigs,
  TooManyRemoveHeadersInResponseHeadersPolicy,
  TooManyResponseHeadersPolicies,
  TooManyStreamingDistributionCNAMEs,
  TooManyStreamingDistributions,
  TooManyTrustedSigners,
  TrustedKeyGroupDoesNotExist,
  TrustedSignerDoesNotExist,
  UnsupportedOperation,
  UntagResourceRequest,
  UpdateAnycastIpListRequest,
  UpdateAnycastIpListResult,
  UpdateCachePolicyRequest,
  UpdateCachePolicyResult,
  UpdateCloudFrontOriginAccessIdentityRequest,
  UpdateCloudFrontOriginAccessIdentityResult,
  UpdateConnectionFunctionRequest,
  UpdateConnectionFunctionResult,
  UpdateConnectionGroupRequest,
  UpdateConnectionGroupResult,
  UpdateContinuousDeploymentPolicyRequest,
  UpdateContinuousDeploymentPolicyResult,
  UpdateDistributionRequest,
  UpdateDistributionResult,
  UpdateDistributionTenantRequest,
  UpdateDistributionTenantResult,
  UpdateDistributionWithStagingConfigRequest,
  UpdateDistributionWithStagingConfigResult,
  UpdateDomainAssociationRequest,
  UpdateDomainAssociationResult,
  UpdateFieldLevelEncryptionConfigRequest,
  UpdateFieldLevelEncryptionConfigResult,
  UpdateFieldLevelEncryptionProfileRequest,
  UpdateFieldLevelEncryptionProfileResult,
  UpdateFunctionRequest,
  UpdateFunctionResult,
  UpdateKeyGroupRequest,
  UpdateKeyGroupResult,
  UpdateKeyValueStoreRequest,
  UpdateKeyValueStoreResult,
  UpdateOriginAccessControlRequest,
  UpdateOriginAccessControlResult,
  UpdateOriginRequestPolicyRequest,
  UpdateOriginRequestPolicyResult,
  UpdatePublicKeyRequest,
  UpdatePublicKeyResult,
  UpdateRealtimeLogConfigRequest,
  UpdateRealtimeLogConfigResult,
  UpdateResponseHeadersPolicyRequest,
  UpdateResponseHeadersPolicyResult,
  UpdateStreamingDistributionRequest,
  UpdateStreamingDistributionResult,
  UpdateTrustStoreRequest,
  UpdateTrustStoreResult,
  UpdateVpcOriginRequest,
  UpdateVpcOriginResult,
  VerifyDnsConfigurationRequest,
  VerifyDnsConfigurationResult,
} from "./schemas.js";
import { cloudFrontService } from "./service.js";

const cloudFrontErrorAccessDenied = {
  name: "AccessDenied",
  retryable: null,
  schema: AccessDenied,
};

const cloudFrontErrorIllegalUpdate = {
  name: "IllegalUpdate",
  retryable: null,
  schema: IllegalUpdate,
};

const cloudFrontErrorInvalidArgument = {
  name: "InvalidArgument",
  retryable: null,
  schema: InvalidArgument,
};

const cloudFrontErrorNoSuchDistribution = {
  name: "NoSuchDistribution",
  retryable: null,
  schema: NoSuchDistribution,
};

const cloudFrontErrorTooManyDistributionCNAMEs = {
  name: "TooManyDistributionCNAMEs",
  retryable: null,
  schema: TooManyDistributionCNAMEs,
};

const cloudFrontErrorEntityLimitExceeded = {
  name: "EntityLimitExceeded",
  retryable: null,
  schema: EntityLimitExceeded,
};

const cloudFrontErrorEntityNotFound = {
  name: "EntityNotFound",
  retryable: null,
  schema: EntityNotFound,
};

const cloudFrontErrorInvalidIfMatchVersion = {
  name: "InvalidIfMatchVersion",
  retryable: null,
  schema: InvalidIfMatchVersion,
};

const cloudFrontErrorPreconditionFailed = {
  name: "PreconditionFailed",
  retryable: null,
  schema: PreconditionFailed,
};

const cloudFrontErrorCNAMEAlreadyExists = {
  name: "CNAMEAlreadyExists",
  retryable: null,
  schema: CNAMEAlreadyExists,
};

const cloudFrontErrorDistributionAlreadyExists = {
  name: "DistributionAlreadyExists",
  retryable: null,
  schema: DistributionAlreadyExists,
};

const cloudFrontErrorIllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior =
  {
    name: "IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior",
    retryable: null,
    schema: IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior,
  };

const cloudFrontErrorInconsistentQuantities = {
  name: "InconsistentQuantities",
  retryable: null,
  schema: InconsistentQuantities,
};

const cloudFrontErrorInvalidDefaultRootObject = {
  name: "InvalidDefaultRootObject",
  retryable: null,
  schema: InvalidDefaultRootObject,
};

const cloudFrontErrorInvalidErrorCode = {
  name: "InvalidErrorCode",
  retryable: null,
  schema: InvalidErrorCode,
};

const cloudFrontErrorInvalidForwardCookies = {
  name: "InvalidForwardCookies",
  retryable: null,
  schema: InvalidForwardCookies,
};

const cloudFrontErrorInvalidFunctionAssociation = {
  name: "InvalidFunctionAssociation",
  retryable: null,
  schema: InvalidFunctionAssociation,
};

const cloudFrontErrorInvalidGeoRestrictionParameter = {
  name: "InvalidGeoRestrictionParameter",
  retryable: null,
  schema: InvalidGeoRestrictionParameter,
};

const cloudFrontErrorInvalidHeadersForS3Origin = {
  name: "InvalidHeadersForS3Origin",
  retryable: null,
  schema: InvalidHeadersForS3Origin,
};

const cloudFrontErrorInvalidLambdaFunctionAssociation = {
  name: "InvalidLambdaFunctionAssociation",
  retryable: null,
  schema: InvalidLambdaFunctionAssociation,
};

const cloudFrontErrorInvalidLocationCode = {
  name: "InvalidLocationCode",
  retryable: null,
  schema: InvalidLocationCode,
};

const cloudFrontErrorInvalidMinimumProtocolVersion = {
  name: "InvalidMinimumProtocolVersion",
  retryable: null,
  schema: InvalidMinimumProtocolVersion,
};

const cloudFrontErrorInvalidOrigin = {
  name: "InvalidOrigin",
  retryable: null,
  schema: InvalidOrigin,
};

const cloudFrontErrorInvalidOriginAccessControl = {
  name: "InvalidOriginAccessControl",
  retryable: null,
  schema: InvalidOriginAccessControl,
};

const cloudFrontErrorInvalidOriginAccessIdentity = {
  name: "InvalidOriginAccessIdentity",
  retryable: null,
  schema: InvalidOriginAccessIdentity,
};

const cloudFrontErrorInvalidOriginKeepaliveTimeout = {
  name: "InvalidOriginKeepaliveTimeout",
  retryable: null,
  schema: InvalidOriginKeepaliveTimeout,
};

const cloudFrontErrorInvalidOriginReadTimeout = {
  name: "InvalidOriginReadTimeout",
  retryable: null,
  schema: InvalidOriginReadTimeout,
};

const cloudFrontErrorInvalidProtocolSettings = {
  name: "InvalidProtocolSettings",
  retryable: null,
  schema: InvalidProtocolSettings,
};

const cloudFrontErrorInvalidQueryStringParameters = {
  name: "InvalidQueryStringParameters",
  retryable: null,
  schema: InvalidQueryStringParameters,
};

const cloudFrontErrorInvalidRelativePath = {
  name: "InvalidRelativePath",
  retryable: null,
  schema: InvalidRelativePath,
};

const cloudFrontErrorInvalidRequiredProtocol = {
  name: "InvalidRequiredProtocol",
  retryable: null,
  schema: InvalidRequiredProtocol,
};

const cloudFrontErrorInvalidResponseCode = {
  name: "InvalidResponseCode",
  retryable: null,
  schema: InvalidResponseCode,
};

const cloudFrontErrorInvalidTTLOrder = {
  name: "InvalidTTLOrder",
  retryable: null,
  schema: InvalidTTLOrder,
};

const cloudFrontErrorInvalidViewerCertificate = {
  name: "InvalidViewerCertificate",
  retryable: null,
  schema: InvalidViewerCertificate,
};

const cloudFrontErrorInvalidWebACLId = {
  name: "InvalidWebACLId",
  retryable: null,
  schema: InvalidWebACLId,
};

const cloudFrontErrorMissingBody = {
  name: "MissingBody",
  retryable: null,
  schema: MissingBody,
};

const cloudFrontErrorNoSuchCachePolicy = {
  name: "NoSuchCachePolicy",
  retryable: null,
  schema: NoSuchCachePolicy,
};

const cloudFrontErrorNoSuchFieldLevelEncryptionConfig = {
  name: "NoSuchFieldLevelEncryptionConfig",
  retryable: null,
  schema: NoSuchFieldLevelEncryptionConfig,
};

const cloudFrontErrorNoSuchOrigin = {
  name: "NoSuchOrigin",
  retryable: null,
  schema: NoSuchOrigin,
};

const cloudFrontErrorNoSuchOriginRequestPolicy = {
  name: "NoSuchOriginRequestPolicy",
  retryable: null,
  schema: NoSuchOriginRequestPolicy,
};

const cloudFrontErrorNoSuchRealtimeLogConfig = {
  name: "NoSuchRealtimeLogConfig",
  retryable: null,
  schema: NoSuchRealtimeLogConfig,
};

const cloudFrontErrorNoSuchResponseHeadersPolicy = {
  name: "NoSuchResponseHeadersPolicy",
  retryable: null,
  schema: NoSuchResponseHeadersPolicy,
};

const cloudFrontErrorRealtimeLogConfigOwnerMismatch = {
  name: "RealtimeLogConfigOwnerMismatch",
  retryable: null,
  schema: RealtimeLogConfigOwnerMismatch,
};

const cloudFrontErrorTooManyCacheBehaviors = {
  name: "TooManyCacheBehaviors",
  retryable: null,
  schema: TooManyCacheBehaviors,
};

const cloudFrontErrorTooManyCertificates = {
  name: "TooManyCertificates",
  retryable: null,
  schema: TooManyCertificates,
};

const cloudFrontErrorTooManyCookieNamesInWhiteList = {
  name: "TooManyCookieNamesInWhiteList",
  retryable: null,
  schema: TooManyCookieNamesInWhiteList,
};

const cloudFrontErrorTooManyDistributions = {
  name: "TooManyDistributions",
  retryable: null,
  schema: TooManyDistributions,
};

const cloudFrontErrorTooManyDistributionsAssociatedToCachePolicy = {
  name: "TooManyDistributionsAssociatedToCachePolicy",
  retryable: null,
  schema: TooManyDistributionsAssociatedToCachePolicy,
};

const cloudFrontErrorTooManyDistributionsAssociatedToFieldLevelEncryptionConfig =
  {
    name: "TooManyDistributionsAssociatedToFieldLevelEncryptionConfig",
    retryable: null,
    schema: TooManyDistributionsAssociatedToFieldLevelEncryptionConfig,
  };

const cloudFrontErrorTooManyDistributionsAssociatedToKeyGroup = {
  name: "TooManyDistributionsAssociatedToKeyGroup",
  retryable: null,
  schema: TooManyDistributionsAssociatedToKeyGroup,
};

const cloudFrontErrorTooManyDistributionsAssociatedToOriginAccessControl = {
  name: "TooManyDistributionsAssociatedToOriginAccessControl",
  retryable: null,
  schema: TooManyDistributionsAssociatedToOriginAccessControl,
};

const cloudFrontErrorTooManyDistributionsAssociatedToOriginRequestPolicy = {
  name: "TooManyDistributionsAssociatedToOriginRequestPolicy",
  retryable: null,
  schema: TooManyDistributionsAssociatedToOriginRequestPolicy,
};

const cloudFrontErrorTooManyDistributionsAssociatedToResponseHeadersPolicy = {
  name: "TooManyDistributionsAssociatedToResponseHeadersPolicy",
  retryable: null,
  schema: TooManyDistributionsAssociatedToResponseHeadersPolicy,
};

const cloudFrontErrorTooManyDistributionsWithFunctionAssociations = {
  name: "TooManyDistributionsWithFunctionAssociations",
  retryable: null,
  schema: TooManyDistributionsWithFunctionAssociations,
};

const cloudFrontErrorTooManyDistributionsWithLambdaAssociations = {
  name: "TooManyDistributionsWithLambdaAssociations",
  retryable: null,
  schema: TooManyDistributionsWithLambdaAssociations,
};

const cloudFrontErrorTooManyDistributionsWithSingleFunctionARN = {
  name: "TooManyDistributionsWithSingleFunctionARN",
  retryable: null,
  schema: TooManyDistributionsWithSingleFunctionARN,
};

const cloudFrontErrorTooManyFunctionAssociations = {
  name: "TooManyFunctionAssociations",
  retryable: null,
  schema: TooManyFunctionAssociations,
};

const cloudFrontErrorTooManyHeadersInForwardedValues = {
  name: "TooManyHeadersInForwardedValues",
  retryable: null,
  schema: TooManyHeadersInForwardedValues,
};

const cloudFrontErrorTooManyKeyGroupsAssociatedToDistribution = {
  name: "TooManyKeyGroupsAssociatedToDistribution",
  retryable: null,
  schema: TooManyKeyGroupsAssociatedToDistribution,
};

const cloudFrontErrorTooManyLambdaFunctionAssociations = {
  name: "TooManyLambdaFunctionAssociations",
  retryable: null,
  schema: TooManyLambdaFunctionAssociations,
};

const cloudFrontErrorTooManyOriginCustomHeaders = {
  name: "TooManyOriginCustomHeaders",
  retryable: null,
  schema: TooManyOriginCustomHeaders,
};

const cloudFrontErrorTooManyOriginGroupsPerDistribution = {
  name: "TooManyOriginGroupsPerDistribution",
  retryable: null,
  schema: TooManyOriginGroupsPerDistribution,
};

const cloudFrontErrorTooManyOrigins = {
  name: "TooManyOrigins",
  retryable: null,
  schema: TooManyOrigins,
};

const cloudFrontErrorTooManyQueryStringParameters = {
  name: "TooManyQueryStringParameters",
  retryable: null,
  schema: TooManyQueryStringParameters,
};

const cloudFrontErrorTooManyTrustedSigners = {
  name: "TooManyTrustedSigners",
  retryable: null,
  schema: TooManyTrustedSigners,
};

const cloudFrontErrorTrustedKeyGroupDoesNotExist = {
  name: "TrustedKeyGroupDoesNotExist",
  retryable: null,
  schema: TrustedKeyGroupDoesNotExist,
};

const cloudFrontErrorTrustedSignerDoesNotExist = {
  name: "TrustedSignerDoesNotExist",
  retryable: null,
  schema: TrustedSignerDoesNotExist,
};

const cloudFrontErrorEntityAlreadyExists = {
  name: "EntityAlreadyExists",
  retryable: null,
  schema: EntityAlreadyExists,
};

const cloudFrontErrorInvalidTagging = {
  name: "InvalidTagging",
  retryable: null,
  schema: InvalidTagging,
};

const cloudFrontErrorUnsupportedOperation = {
  name: "UnsupportedOperation",
  retryable: null,
  schema: UnsupportedOperation,
};

const cloudFrontErrorCachePolicyAlreadyExists = {
  name: "CachePolicyAlreadyExists",
  retryable: null,
  schema: CachePolicyAlreadyExists,
};

const cloudFrontErrorTooManyCachePolicies = {
  name: "TooManyCachePolicies",
  retryable: null,
  schema: TooManyCachePolicies,
};

const cloudFrontErrorTooManyCookiesInCachePolicy = {
  name: "TooManyCookiesInCachePolicy",
  retryable: null,
  schema: TooManyCookiesInCachePolicy,
};

const cloudFrontErrorTooManyHeadersInCachePolicy = {
  name: "TooManyHeadersInCachePolicy",
  retryable: null,
  schema: TooManyHeadersInCachePolicy,
};

const cloudFrontErrorTooManyQueryStringsInCachePolicy = {
  name: "TooManyQueryStringsInCachePolicy",
  retryable: null,
  schema: TooManyQueryStringsInCachePolicy,
};

const cloudFrontErrorCloudFrontOriginAccessIdentityAlreadyExists = {
  name: "CloudFrontOriginAccessIdentityAlreadyExists",
  retryable: null,
  schema: CloudFrontOriginAccessIdentityAlreadyExists,
};

const cloudFrontErrorTooManyCloudFrontOriginAccessIdentities = {
  name: "TooManyCloudFrontOriginAccessIdentities",
  retryable: null,
  schema: TooManyCloudFrontOriginAccessIdentities,
};

const cloudFrontErrorEntitySizeLimitExceeded = {
  name: "EntitySizeLimitExceeded",
  retryable: null,
  schema: EntitySizeLimitExceeded,
};

const cloudFrontErrorContinuousDeploymentPolicyAlreadyExists = {
  name: "ContinuousDeploymentPolicyAlreadyExists",
  retryable: null,
  schema: ContinuousDeploymentPolicyAlreadyExists,
};

const cloudFrontErrorStagingDistributionInUse = {
  name: "StagingDistributionInUse",
  retryable: null,
  schema: StagingDistributionInUse,
};

const cloudFrontErrorTooManyContinuousDeploymentPolicies = {
  name: "TooManyContinuousDeploymentPolicies",
  retryable: null,
  schema: TooManyContinuousDeploymentPolicies,
};

const cloudFrontErrorContinuousDeploymentPolicyInUse = {
  name: "ContinuousDeploymentPolicyInUse",
  retryable: null,
  schema: ContinuousDeploymentPolicyInUse,
};

const cloudFrontErrorIllegalOriginAccessConfiguration = {
  name: "IllegalOriginAccessConfiguration",
  retryable: null,
  schema: IllegalOriginAccessConfiguration,
};

const cloudFrontErrorInvalidDomainNameForOriginAccessControl = {
  name: "InvalidDomainNameForOriginAccessControl",
  retryable: null,
  schema: InvalidDomainNameForOriginAccessControl,
};

const cloudFrontErrorNoSuchContinuousDeploymentPolicy = {
  name: "NoSuchContinuousDeploymentPolicy",
  retryable: null,
  schema: NoSuchContinuousDeploymentPolicy,
};

const cloudFrontErrorInvalidAssociation = {
  name: "InvalidAssociation",
  retryable: null,
  schema: InvalidAssociation,
};

const cloudFrontErrorFieldLevelEncryptionConfigAlreadyExists = {
  name: "FieldLevelEncryptionConfigAlreadyExists",
  retryable: null,
  schema: FieldLevelEncryptionConfigAlreadyExists,
};

const cloudFrontErrorNoSuchFieldLevelEncryptionProfile = {
  name: "NoSuchFieldLevelEncryptionProfile",
  retryable: null,
  schema: NoSuchFieldLevelEncryptionProfile,
};

const cloudFrontErrorQueryArgProfileEmpty = {
  name: "QueryArgProfileEmpty",
  retryable: null,
  schema: QueryArgProfileEmpty,
};

const cloudFrontErrorTooManyFieldLevelEncryptionConfigs = {
  name: "TooManyFieldLevelEncryptionConfigs",
  retryable: null,
  schema: TooManyFieldLevelEncryptionConfigs,
};

const cloudFrontErrorTooManyFieldLevelEncryptionContentTypeProfiles = {
  name: "TooManyFieldLevelEncryptionContentTypeProfiles",
  retryable: null,
  schema: TooManyFieldLevelEncryptionContentTypeProfiles,
};

const cloudFrontErrorTooManyFieldLevelEncryptionQueryArgProfiles = {
  name: "TooManyFieldLevelEncryptionQueryArgProfiles",
  retryable: null,
  schema: TooManyFieldLevelEncryptionQueryArgProfiles,
};

const cloudFrontErrorFieldLevelEncryptionProfileAlreadyExists = {
  name: "FieldLevelEncryptionProfileAlreadyExists",
  retryable: null,
  schema: FieldLevelEncryptionProfileAlreadyExists,
};

const cloudFrontErrorFieldLevelEncryptionProfileSizeExceeded = {
  name: "FieldLevelEncryptionProfileSizeExceeded",
  retryable: null,
  schema: FieldLevelEncryptionProfileSizeExceeded,
};

const cloudFrontErrorNoSuchPublicKey = {
  name: "NoSuchPublicKey",
  retryable: null,
  schema: NoSuchPublicKey,
};

const cloudFrontErrorTooManyFieldLevelEncryptionEncryptionEntities = {
  name: "TooManyFieldLevelEncryptionEncryptionEntities",
  retryable: null,
  schema: TooManyFieldLevelEncryptionEncryptionEntities,
};

const cloudFrontErrorTooManyFieldLevelEncryptionFieldPatterns = {
  name: "TooManyFieldLevelEncryptionFieldPatterns",
  retryable: null,
  schema: TooManyFieldLevelEncryptionFieldPatterns,
};

const cloudFrontErrorTooManyFieldLevelEncryptionProfiles = {
  name: "TooManyFieldLevelEncryptionProfiles",
  retryable: null,
  schema: TooManyFieldLevelEncryptionProfiles,
};

const cloudFrontErrorFunctionAlreadyExists = {
  name: "FunctionAlreadyExists",
  retryable: null,
  schema: FunctionAlreadyExists,
};

const cloudFrontErrorFunctionSizeLimitExceeded = {
  name: "FunctionSizeLimitExceeded",
  retryable: null,
  schema: FunctionSizeLimitExceeded,
};

const cloudFrontErrorTooManyFunctions = {
  name: "TooManyFunctions",
  retryable: null,
  schema: TooManyFunctions,
};

const cloudFrontErrorBatchTooLarge = {
  name: "BatchTooLarge",
  retryable: null,
  schema: BatchTooLarge,
};

const cloudFrontErrorTooManyInvalidationsInProgress = {
  name: "TooManyInvalidationsInProgress",
  retryable: null,
  schema: TooManyInvalidationsInProgress,
};

const cloudFrontErrorKeyGroupAlreadyExists = {
  name: "KeyGroupAlreadyExists",
  retryable: null,
  schema: KeyGroupAlreadyExists,
};

const cloudFrontErrorTooManyKeyGroups = {
  name: "TooManyKeyGroups",
  retryable: null,
  schema: TooManyKeyGroups,
};

const cloudFrontErrorTooManyPublicKeysInKeyGroup = {
  name: "TooManyPublicKeysInKeyGroup",
  retryable: null,
  schema: TooManyPublicKeysInKeyGroup,
};

const cloudFrontErrorMonitoringSubscriptionAlreadyExists = {
  name: "MonitoringSubscriptionAlreadyExists",
  retryable: null,
  schema: MonitoringSubscriptionAlreadyExists,
};

const cloudFrontErrorOriginAccessControlAlreadyExists = {
  name: "OriginAccessControlAlreadyExists",
  retryable: null,
  schema: OriginAccessControlAlreadyExists,
};

const cloudFrontErrorTooManyOriginAccessControls = {
  name: "TooManyOriginAccessControls",
  retryable: null,
  schema: TooManyOriginAccessControls,
};

const cloudFrontErrorOriginRequestPolicyAlreadyExists = {
  name: "OriginRequestPolicyAlreadyExists",
  retryable: null,
  schema: OriginRequestPolicyAlreadyExists,
};

const cloudFrontErrorTooManyCookiesInOriginRequestPolicy = {
  name: "TooManyCookiesInOriginRequestPolicy",
  retryable: null,
  schema: TooManyCookiesInOriginRequestPolicy,
};

const cloudFrontErrorTooManyHeadersInOriginRequestPolicy = {
  name: "TooManyHeadersInOriginRequestPolicy",
  retryable: null,
  schema: TooManyHeadersInOriginRequestPolicy,
};

const cloudFrontErrorTooManyOriginRequestPolicies = {
  name: "TooManyOriginRequestPolicies",
  retryable: null,
  schema: TooManyOriginRequestPolicies,
};

const cloudFrontErrorTooManyQueryStringsInOriginRequestPolicy = {
  name: "TooManyQueryStringsInOriginRequestPolicy",
  retryable: null,
  schema: TooManyQueryStringsInOriginRequestPolicy,
};

const cloudFrontErrorPublicKeyAlreadyExists = {
  name: "PublicKeyAlreadyExists",
  retryable: null,
  schema: PublicKeyAlreadyExists,
};

const cloudFrontErrorTooManyPublicKeys = {
  name: "TooManyPublicKeys",
  retryable: null,
  schema: TooManyPublicKeys,
};

const cloudFrontErrorRealtimeLogConfigAlreadyExists = {
  name: "RealtimeLogConfigAlreadyExists",
  retryable: null,
  schema: RealtimeLogConfigAlreadyExists,
};

const cloudFrontErrorTooManyRealtimeLogConfigs = {
  name: "TooManyRealtimeLogConfigs",
  retryable: null,
  schema: TooManyRealtimeLogConfigs,
};

const cloudFrontErrorResponseHeadersPolicyAlreadyExists = {
  name: "ResponseHeadersPolicyAlreadyExists",
  retryable: null,
  schema: ResponseHeadersPolicyAlreadyExists,
};

const cloudFrontErrorTooLongCSPInResponseHeadersPolicy = {
  name: "TooLongCSPInResponseHeadersPolicy",
  retryable: null,
  schema: TooLongCSPInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyCustomHeadersInResponseHeadersPolicy = {
  name: "TooManyCustomHeadersInResponseHeadersPolicy",
  retryable: null,
  schema: TooManyCustomHeadersInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyRemoveHeadersInResponseHeadersPolicy = {
  name: "TooManyRemoveHeadersInResponseHeadersPolicy",
  retryable: null,
  schema: TooManyRemoveHeadersInResponseHeadersPolicy,
};

const cloudFrontErrorTooManyResponseHeadersPolicies = {
  name: "TooManyResponseHeadersPolicies",
  retryable: null,
  schema: TooManyResponseHeadersPolicies,
};

const cloudFrontErrorStreamingDistributionAlreadyExists = {
  name: "StreamingDistributionAlreadyExists",
  retryable: null,
  schema: StreamingDistributionAlreadyExists,
};

const cloudFrontErrorTooManyStreamingDistributionCNAMEs = {
  name: "TooManyStreamingDistributionCNAMEs",
  retryable: null,
  schema: TooManyStreamingDistributionCNAMEs,
};

const cloudFrontErrorTooManyStreamingDistributions = {
  name: "TooManyStreamingDistributions",
  retryable: null,
  schema: TooManyStreamingDistributions,
};

const cloudFrontErrorCannotDeleteEntityWhileInUse = {
  name: "CannotDeleteEntityWhileInUse",
  retryable: null,
  schema: CannotDeleteEntityWhileInUse,
};

const cloudFrontErrorIllegalDelete = {
  name: "IllegalDelete",
  retryable: null,
  schema: IllegalDelete,
};

const cloudFrontErrorCachePolicyInUse = {
  name: "CachePolicyInUse",
  retryable: null,
  schema: CachePolicyInUse,
};

const cloudFrontErrorCloudFrontOriginAccessIdentityInUse = {
  name: "CloudFrontOriginAccessIdentityInUse",
  retryable: null,
  schema: CloudFrontOriginAccessIdentityInUse,
};

const cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity = {
  name: "NoSuchCloudFrontOriginAccessIdentity",
  retryable: null,
  schema: NoSuchCloudFrontOriginAccessIdentity,
};

const cloudFrontErrorResourceNotDisabled = {
  name: "ResourceNotDisabled",
  retryable: null,
  schema: ResourceNotDisabled,
};

const cloudFrontErrorDistributionNotDisabled = {
  name: "DistributionNotDisabled",
  retryable: null,
  schema: DistributionNotDisabled,
};

const cloudFrontErrorResourceInUse = {
  name: "ResourceInUse",
  retryable: null,
  schema: ResourceInUse,
};

const cloudFrontErrorFieldLevelEncryptionConfigInUse = {
  name: "FieldLevelEncryptionConfigInUse",
  retryable: null,
  schema: FieldLevelEncryptionConfigInUse,
};

const cloudFrontErrorFieldLevelEncryptionProfileInUse = {
  name: "FieldLevelEncryptionProfileInUse",
  retryable: null,
  schema: FieldLevelEncryptionProfileInUse,
};

const cloudFrontErrorFunctionInUse = {
  name: "FunctionInUse",
  retryable: null,
  schema: FunctionInUse,
};

const cloudFrontErrorNoSuchFunctionExists = {
  name: "NoSuchFunctionExists",
  retryable: null,
  schema: NoSuchFunctionExists,
};

const cloudFrontErrorNoSuchResource = {
  name: "NoSuchResource",
  retryable: null,
  schema: NoSuchResource,
};

const cloudFrontErrorNoSuchMonitoringSubscription = {
  name: "NoSuchMonitoringSubscription",
  retryable: null,
  schema: NoSuchMonitoringSubscription,
};

const cloudFrontErrorNoSuchOriginAccessControl = {
  name: "NoSuchOriginAccessControl",
  retryable: null,
  schema: NoSuchOriginAccessControl,
};

const cloudFrontErrorOriginAccessControlInUse = {
  name: "OriginAccessControlInUse",
  retryable: null,
  schema: OriginAccessControlInUse,
};

const cloudFrontErrorOriginRequestPolicyInUse = {
  name: "OriginRequestPolicyInUse",
  retryable: null,
  schema: OriginRequestPolicyInUse,
};

const cloudFrontErrorPublicKeyInUse = {
  name: "PublicKeyInUse",
  retryable: null,
  schema: PublicKeyInUse,
};

const cloudFrontErrorRealtimeLogConfigInUse = {
  name: "RealtimeLogConfigInUse",
  retryable: null,
  schema: RealtimeLogConfigInUse,
};

const cloudFrontErrorResponseHeadersPolicyInUse = {
  name: "ResponseHeadersPolicyInUse",
  retryable: null,
  schema: ResponseHeadersPolicyInUse,
};

const cloudFrontErrorNoSuchStreamingDistribution = {
  name: "NoSuchStreamingDistribution",
  retryable: null,
  schema: NoSuchStreamingDistribution,
};

const cloudFrontErrorStreamingDistributionNotDisabled = {
  name: "StreamingDistributionNotDisabled",
  retryable: null,
  schema: StreamingDistributionNotDisabled,
};

const cloudFrontErrorNoSuchInvalidation = {
  name: "NoSuchInvalidation",
  retryable: null,
  schema: NoSuchInvalidation,
};

const cloudFrontErrorTestFunctionFailed = {
  name: "TestFunctionFailed",
  retryable: null,
  schema: TestFunctionFailed,
};

const cloudFrontErrorCannotChangeImmutablePublicKeyFields = {
  name: "CannotChangeImmutablePublicKeyFields",
  retryable: null,
  schema: CannotChangeImmutablePublicKeyFields,
};

const cloudFrontErrorCannotUpdateEntityWhileInUse = {
  name: "CannotUpdateEntityWhileInUse",
  retryable: null,
  schema: CannotUpdateEntityWhileInUse,
};

const associateAliasOperation = () =>
  ({
    name: "AssociateAlias",
    method: "PUT",
    path: "/2020-05-31/distribution/:TargetDistributionId/associate-alias",
    requestFields: {
      params: AssociateAliasRequest.mapFields(pick(["TargetDistributionId"])),
      query: AssociateAliasRequest.mapFields(pick(["Alias"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: AssociateAliasRequest,
    output: Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorTooManyDistributionCNAMEs,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const associateDistributionTenantWebACLOperation = () =>
  ({
    name: "AssociateDistributionTenantWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id/associate-web-acl",
    requestFields: {
      params: AssociateDistributionTenantWebACLRequest.mapFields(pick(["Id"])),
      headers: AssociateDistributionTenantWebACLRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        AssociateDistributionTenantWebACLRequest.mapFields(pick(["WebACLArn"])),
        AssociateDistributionTenantWebACLRequest.xmlFields(["WebACLArn"]),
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
    input: AssociateDistributionTenantWebACLRequest,
    output: AssociateDistributionTenantWebACLResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "AssociateDistributionTenantWebACLResult",
            AssociateDistributionTenantWebACLResult.xmlFields([
              "Id",
              "WebACLArn",
            ]),
          ),
          headers: {
            etag: toCodecStringTree(
              AssociateDistributionTenantWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Id", "WebACLArn"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const associateDistributionWebACLOperation = () =>
  ({
    name: "AssociateDistributionWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/associate-web-acl",
    requestFields: {
      params: AssociateDistributionWebACLRequest.mapFields(pick(["Id"])),
      headers: AssociateDistributionWebACLRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        AssociateDistributionWebACLRequest.mapFields(pick(["WebACLArn"])),
        AssociateDistributionWebACLRequest.xmlFields(["WebACLArn"]),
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
    input: AssociateDistributionWebACLRequest,
    output: AssociateDistributionWebACLResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "AssociateDistributionWebACLResult",
            AssociateDistributionWebACLResult.xmlFields(["Id", "WebACLArn"]),
          ),
          headers: {
            etag: toCodecStringTree(
              AssociateDistributionWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Id", "WebACLArn"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const copyDistributionOperation = () =>
  ({
    name: "CopyDistribution",
    method: "POST",
    path: "/2020-05-31/distribution/:PrimaryDistributionId/copy",
    requestFields: {
      params: CopyDistributionRequest.mapFields(
        pick(["PrimaryDistributionId"]),
      ),
      headers: CopyDistributionRequest.mapFields(
        pick(["Staging", "IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        CopyDistributionRequest.mapFields(pick(["Enabled", "CallerReference"])),
        CopyDistributionRequest.xmlFields(["Enabled", "CallerReference"]),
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
    input: CopyDistributionRequest,
    output: CopyDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            CopyDistributionResult.mapFields(pick(["Distribution"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CopyDistributionResult.fields.ETag),
            location: toCodecStringTree(CopyDistributionResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAnycastIpListOperation = () =>
  ({
    name: "CreateAnycastIpList",
    method: "POST",
    path: "/2020-05-31/anycast-ip-list",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateAnycastIpListRequest.mapFields(
          pick(["IpAddressType", "IpCount", "IpamCidrConfigs", "Tags", "Name"]),
        ),
        CreateAnycastIpListRequest.xmlFields([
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
    input: CreateAnycastIpListRequest,
    output: CreateAnycastIpListResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            CreateAnycastIpListResult.mapFields(pick(["AnycastIpList"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateAnycastIpListResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["AnycastIpList"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createCachePolicyOperation = () =>
  ({
    name: "CreateCachePolicy",
    method: "POST",
    path: "/2020-05-31/cache-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateCachePolicyRequest.mapFields(pick(["CachePolicyConfig"])),
        CreateCachePolicyRequest.fields.CachePolicyConfig,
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
    input: CreateCachePolicyRequest,
    output: CreateCachePolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            CreateCachePolicyResult.mapFields(pick(["CachePolicy"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateCachePolicyResult.fields.ETag),
            location: toCodecStringTree(
              CreateCachePolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CachePolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "CreateCloudFrontOriginAccessIdentity",
    method: "POST",
    path: "/2020-05-31/origin-access-identity/cloudfront",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateCloudFrontOriginAccessIdentityRequest.mapFields(
          pick(["CloudFrontOriginAccessIdentityConfig"]),
        ),
        CreateCloudFrontOriginAccessIdentityRequest.fields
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
    input: CreateCloudFrontOriginAccessIdentityRequest,
    output: CreateCloudFrontOriginAccessIdentityResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            CreateCloudFrontOriginAccessIdentityResult.mapFields(
              pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateCloudFrontOriginAccessIdentityResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createConnectionFunctionOperation = () =>
  ({
    name: "CreateConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateConnectionFunctionRequest.mapFields(
          pick([
            "ConnectionFunctionConfig",
            "ConnectionFunctionCode",
            "Tags",
            "Name",
          ]),
        ),
        CreateConnectionFunctionRequest.xmlFields([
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
    input: CreateConnectionFunctionRequest,
    output: CreateConnectionFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            CreateConnectionFunctionResult.mapFields(
              pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateConnectionFunctionResult.fields.ETag),
            location: toCodecStringTree(
              CreateConnectionFunctionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionFunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createConnectionGroupOperation = () =>
  ({
    name: "CreateConnectionGroup",
    method: "POST",
    path: "/2020-05-31/connection-group",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateConnectionGroupRequest.mapFields(
          pick([
            "Ipv6Enabled",
            "AnycastIpListId",
            "ViewerFallback",
            "Enabled",
            "Tags",
            "Name",
          ]),
        ),
        CreateConnectionGroupRequest.xmlFields([
          "Ipv6Enabled",
          "AnycastIpListId",
          "ViewerFallback",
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
    input: CreateConnectionGroupRequest,
    output: CreateConnectionGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            CreateConnectionGroupResult.mapFields(pick(["ConnectionGroup"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateConnectionGroupResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionGroup"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createContinuousDeploymentPolicyOperation = () =>
  ({
    name: "CreateContinuousDeploymentPolicy",
    method: "POST",
    path: "/2020-05-31/continuous-deployment-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateContinuousDeploymentPolicyRequest.mapFields(
          pick(["ContinuousDeploymentPolicyConfig"]),
        ),
        CreateContinuousDeploymentPolicyRequest.fields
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
    input: CreateContinuousDeploymentPolicyRequest,
    output: CreateContinuousDeploymentPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            CreateContinuousDeploymentPolicyResult.mapFields(
              pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateContinuousDeploymentPolicyResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateContinuousDeploymentPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ContinuousDeploymentPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionOperation = () =>
  ({
    name: "CreateDistribution",
    method: "POST",
    path: "/2020-05-31/distribution",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateDistributionRequest.mapFields(pick(["DistributionConfig"])),
        CreateDistributionRequest.fields.DistributionConfig,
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
    input: CreateDistributionRequest,
    output: CreateDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            CreateDistributionResult.mapFields(pick(["Distribution"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateDistributionResult.fields.ETag),
            location: toCodecStringTree(
              CreateDistributionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionTenantOperation = () =>
  ({
    name: "CreateDistributionTenant",
    method: "POST",
    path: "/2020-05-31/distribution-tenant",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateDistributionTenantRequest.mapFields(
          pick([
            "Domains",
            "OnDomainTakeover",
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
        CreateDistributionTenantRequest.xmlFields([
          "Domains",
          "OnDomainTakeover",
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
    input: CreateDistributionTenantRequest,
    output: CreateDistributionTenantResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            CreateDistributionTenantResult.mapFields(
              pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateDistributionTenantResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DistributionTenant"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createDistributionWithTagsOperation = () =>
  ({
    name: "CreateDistributionWithTags",
    method: "POST",
    path: "/2020-05-31/distribution",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateDistributionWithTagsRequest.mapFields(
          pick(["DistributionConfigWithTags"]),
        ),
        CreateDistributionWithTagsRequest.fields.DistributionConfigWithTags,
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
    input: CreateDistributionWithTagsRequest,
    output: CreateDistributionWithTagsResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            CreateDistributionWithTagsResult.mapFields(pick(["Distribution"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateDistributionWithTagsResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateDistributionWithTagsResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "CreateFieldLevelEncryptionConfig",
    method: "POST",
    path: "/2020-05-31/field-level-encryption",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateFieldLevelEncryptionConfigRequest.mapFields(
          pick(["FieldLevelEncryptionConfig"]),
        ),
        CreateFieldLevelEncryptionConfigRequest.fields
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
    input: CreateFieldLevelEncryptionConfigRequest,
    output: CreateFieldLevelEncryptionConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            CreateFieldLevelEncryptionConfigResult.mapFields(
              pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateFieldLevelEncryptionConfigResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateFieldLevelEncryptionConfigResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryption"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "CreateFieldLevelEncryptionProfile",
    method: "POST",
    path: "/2020-05-31/field-level-encryption-profile",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateFieldLevelEncryptionProfileRequest.mapFields(
          pick(["FieldLevelEncryptionProfileConfig"]),
        ),
        CreateFieldLevelEncryptionProfileRequest.fields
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
    input: CreateFieldLevelEncryptionProfileRequest,
    output: CreateFieldLevelEncryptionProfileResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            CreateFieldLevelEncryptionProfileResult.mapFields(
              pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateFieldLevelEncryptionProfileResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateFieldLevelEncryptionProfileResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryptionProfile"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createFunctionOperation = () =>
  ({
    name: "CreateFunction",
    method: "POST",
    path: "/2020-05-31/function",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateFunctionRequest.mapFields(
          pick(["FunctionConfig", "FunctionCode", "Tags", "Name"]),
        ),
        CreateFunctionRequest.xmlFields([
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
    input: CreateFunctionRequest,
    output: CreateFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            CreateFunctionResult.mapFields(pick(["FunctionSummary"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateFunctionResult.fields.ETag),
            location: toCodecStringTree(CreateFunctionResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createInvalidationOperation = () =>
  ({
    name: "CreateInvalidation",
    method: "POST",
    path: "/2020-05-31/distribution/:DistributionId/invalidation",
    requestFields: {
      params: CreateInvalidationRequest.mapFields(pick(["DistributionId"])),
      payload: awsRestXmlRequest(
        CreateInvalidationRequest.mapFields(pick(["InvalidationBatch"])),
        CreateInvalidationRequest.fields.InvalidationBatch,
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
    input: CreateInvalidationRequest,
    output: CreateInvalidationResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Invalidation",
            "Invalidation",
            CreateInvalidationResult.mapFields(pick(["Invalidation"])),
            false,
          ),
          headers: {
            location: toCodecStringTree(
              CreateInvalidationResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Invalidation"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createInvalidationForDistributionTenantOperation = () =>
  ({
    name: "CreateInvalidationForDistributionTenant",
    method: "POST",
    path: "/2020-05-31/distribution-tenant/:Id/invalidation",
    requestFields: {
      params: CreateInvalidationForDistributionTenantRequest.mapFields(
        pick(["Id"]),
      ),
      payload: awsRestXmlRequest(
        CreateInvalidationForDistributionTenantRequest.mapFields(
          pick(["InvalidationBatch"]),
        ),
        CreateInvalidationForDistributionTenantRequest.fields.InvalidationBatch,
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
    input: CreateInvalidationForDistributionTenantRequest,
    output: CreateInvalidationForDistributionTenantResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Invalidation",
            "Invalidation",
            CreateInvalidationForDistributionTenantResult.mapFields(
              pick(["Invalidation"]),
            ),
            false,
          ),
          headers: {
            location: toCodecStringTree(
              CreateInvalidationForDistributionTenantResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Invalidation"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createKeyGroupOperation = () =>
  ({
    name: "CreateKeyGroup",
    method: "POST",
    path: "/2020-05-31/key-group",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateKeyGroupRequest.mapFields(pick(["KeyGroupConfig"])),
        CreateKeyGroupRequest.fields.KeyGroupConfig,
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
    input: CreateKeyGroupRequest,
    output: CreateKeyGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            CreateKeyGroupResult.mapFields(pick(["KeyGroup"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateKeyGroupResult.fields.ETag),
            location: toCodecStringTree(CreateKeyGroupResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyGroup"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createKeyValueStoreOperation = () =>
  ({
    name: "CreateKeyValueStore",
    method: "POST",
    path: "/2020-05-31/key-value-store",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateKeyValueStoreRequest.mapFields(
          pick(["Comment", "ImportSource", "Tags", "Name"]),
        ),
        CreateKeyValueStoreRequest.xmlFields([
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
    input: CreateKeyValueStoreRequest,
    output: CreateKeyValueStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            CreateKeyValueStoreResult.mapFields(pick(["KeyValueStore"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateKeyValueStoreResult.fields.ETag),
            location: toCodecStringTree(
              CreateKeyValueStoreResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyValueStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createMonitoringSubscriptionOperation = () =>
  ({
    name: "CreateMonitoringSubscription",
    method: "POST",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: CreateMonitoringSubscriptionRequest.mapFields(
        pick(["DistributionId"]),
      ),
      payload: awsRestXmlRequest(
        CreateMonitoringSubscriptionRequest.mapFields(
          pick(["MonitoringSubscription"]),
        ),
        CreateMonitoringSubscriptionRequest.fields.MonitoringSubscription,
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
    input: CreateMonitoringSubscriptionRequest,
    output: awsRestXmlPayload(
      "MonitoringSubscription",
      "MonitoringSubscription",
      CreateMonitoringSubscriptionResult.mapFields(
        pick(["MonitoringSubscription"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorMonitoringSubscriptionAlreadyExists,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createOriginAccessControlOperation = () =>
  ({
    name: "CreateOriginAccessControl",
    method: "POST",
    path: "/2020-05-31/origin-access-control",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateOriginAccessControlRequest.mapFields(
          pick(["OriginAccessControlConfig"]),
        ),
        CreateOriginAccessControlRequest.fields.OriginAccessControlConfig,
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
    input: CreateOriginAccessControlRequest,
    output: CreateOriginAccessControlResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            CreateOriginAccessControlResult.mapFields(
              pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateOriginAccessControlResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateOriginAccessControlResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginAccessControl"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createOriginRequestPolicyOperation = () =>
  ({
    name: "CreateOriginRequestPolicy",
    method: "POST",
    path: "/2020-05-31/origin-request-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateOriginRequestPolicyRequest.mapFields(
          pick(["OriginRequestPolicyConfig"]),
        ),
        CreateOriginRequestPolicyRequest.fields.OriginRequestPolicyConfig,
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
    input: CreateOriginRequestPolicyRequest,
    output: CreateOriginRequestPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            CreateOriginRequestPolicyResult.mapFields(
              pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateOriginRequestPolicyResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateOriginRequestPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginRequestPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createPublicKeyOperation = () =>
  ({
    name: "CreatePublicKey",
    method: "POST",
    path: "/2020-05-31/public-key",
    requestFields: {
      payload: awsRestXmlRequest(
        CreatePublicKeyRequest.mapFields(pick(["PublicKeyConfig"])),
        CreatePublicKeyRequest.fields.PublicKeyConfig,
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
    input: CreatePublicKeyRequest,
    output: CreatePublicKeyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            CreatePublicKeyResult.mapFields(pick(["PublicKey"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreatePublicKeyResult.fields.ETag),
            location: toCodecStringTree(CreatePublicKeyResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["PublicKey"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createRealtimeLogConfigOperation = () =>
  ({
    name: "CreateRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateRealtimeLogConfigRequest.mapFields(
          pick(["Fields", "EndPoints", "SamplingRate", "Name"]),
        ),
        CreateRealtimeLogConfigRequest.xmlFields([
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
    input: CreateRealtimeLogConfigRequest,
    output: awsRestXmlDocument(
      "CreateRealtimeLogConfigResult",
      CreateRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorRealtimeLogConfigAlreadyExists,
      cloudFrontErrorTooManyRealtimeLogConfigs,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createResponseHeadersPolicyOperation = () =>
  ({
    name: "CreateResponseHeadersPolicy",
    method: "POST",
    path: "/2020-05-31/response-headers-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateResponseHeadersPolicyRequest.mapFields(
          pick(["ResponseHeadersPolicyConfig"]),
        ),
        CreateResponseHeadersPolicyRequest.fields.ResponseHeadersPolicyConfig,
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
    input: CreateResponseHeadersPolicyRequest,
    output: CreateResponseHeadersPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            CreateResponseHeadersPolicyResult.mapFields(
              pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateResponseHeadersPolicyResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateResponseHeadersPolicyResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ResponseHeadersPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createStreamingDistributionOperation = () =>
  ({
    name: "CreateStreamingDistribution",
    method: "POST",
    path: "/2020-05-31/streaming-distribution",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateStreamingDistributionRequest.mapFields(
          pick(["StreamingDistributionConfig"]),
        ),
        CreateStreamingDistributionRequest.fields.StreamingDistributionConfig,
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
    input: CreateStreamingDistributionRequest,
    output: CreateStreamingDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            CreateStreamingDistributionResult.mapFields(
              pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateStreamingDistributionResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateStreamingDistributionResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["StreamingDistribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createStreamingDistributionWithTagsOperation = () =>
  ({
    name: "CreateStreamingDistributionWithTags",
    method: "POST",
    path: "/2020-05-31/streaming-distribution",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateStreamingDistributionWithTagsRequest.mapFields(
          pick(["StreamingDistributionConfigWithTags"]),
        ),
        CreateStreamingDistributionWithTagsRequest.fields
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
    input: CreateStreamingDistributionWithTagsRequest,
    output: CreateStreamingDistributionWithTagsResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            CreateStreamingDistributionWithTagsResult.mapFields(
              pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              CreateStreamingDistributionWithTagsResult.fields.ETag,
            ),
            location: toCodecStringTree(
              CreateStreamingDistributionWithTagsResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["StreamingDistribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createTrustStoreOperation = () =>
  ({
    name: "CreateTrustStore",
    method: "POST",
    path: "/2020-05-31/trust-store",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateTrustStoreRequest.mapFields(
          pick([
            "CaCertificatesBundleSource",
            "UseClientCertificateOCSPEndpoint",
            "Tags",
            "Name",
          ]),
        ),
        CreateTrustStoreRequest.xmlFields([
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
    input: CreateTrustStoreRequest,
    output: CreateTrustStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            CreateTrustStoreResult.mapFields(pick(["TrustStore"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateTrustStoreResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrustStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createVpcOriginOperation = () =>
  ({
    name: "CreateVpcOrigin",
    method: "POST",
    path: "/2020-05-31/vpc-origin",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateVpcOriginRequest.mapFields(
          pick(["VpcOriginEndpointConfig", "Tags"]),
        ),
        CreateVpcOriginRequest.xmlFields(["VpcOriginEndpointConfig", "Tags"]),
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
    input: CreateVpcOriginRequest,
    output: CreateVpcOriginResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            CreateVpcOriginResult.mapFields(pick(["VpcOrigin"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(CreateVpcOriginResult.fields.ETag),
            location: toCodecStringTree(CreateVpcOriginResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["VpcOrigin"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAnycastIpListOperation = () =>
  ({
    name: "DeleteAnycastIpList",
    method: "DELETE",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: DeleteAnycastIpListRequest.mapFields(pick(["Id"])),
      headers: DeleteAnycastIpListRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteAnycastIpListRequest,
    output: Empty(204),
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCachePolicyOperation = () =>
  ({
    name: "DeleteCachePolicy",
    method: "DELETE",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: DeleteCachePolicyRequest.mapFields(pick(["Id"])),
      headers: DeleteCachePolicyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteCachePolicyRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCachePolicyInUse,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchCachePolicy,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "DeleteCloudFrontOriginAccessIdentity",
    method: "DELETE",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
    requestFields: {
      params: DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
        pick(["Id"]),
      ),
      headers: DeleteCloudFrontOriginAccessIdentityRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteCloudFrontOriginAccessIdentityRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCloudFrontOriginAccessIdentityInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchCloudFrontOriginAccessIdentity,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteConnectionFunctionOperation = () =>
  ({
    name: "DeleteConnectionFunction",
    method: "DELETE",
    path: "/2020-05-31/connection-function/:Id",
    requestFields: {
      params: DeleteConnectionFunctionRequest.mapFields(pick(["Id"])),
      headers: DeleteConnectionFunctionRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteConnectionFunctionRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteConnectionGroupOperation = () =>
  ({
    name: "DeleteConnectionGroup",
    method: "DELETE",
    path: "/2020-05-31/connection-group/:Id",
    requestFields: {
      params: DeleteConnectionGroupRequest.mapFields(pick(["Id"])),
      headers: DeleteConnectionGroupRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteConnectionGroupRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceNotDisabled,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteContinuousDeploymentPolicyOperation = () =>
  ({
    name: "DeleteContinuousDeploymentPolicy",
    method: "DELETE",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: DeleteContinuousDeploymentPolicyRequest.mapFields(pick(["Id"])),
      headers: DeleteContinuousDeploymentPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteContinuousDeploymentPolicyRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorContinuousDeploymentPolicyInUse,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteDistributionOperation = () =>
  ({
    name: "DeleteDistribution",
    method: "DELETE",
    path: "/2020-05-31/distribution/:Id",
    requestFields: {
      params: DeleteDistributionRequest.mapFields(pick(["Id"])),
      headers: DeleteDistributionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteDistributionRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorDistributionNotDisabled,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteDistributionTenantOperation = () =>
  ({
    name: "DeleteDistributionTenant",
    method: "DELETE",
    path: "/2020-05-31/distribution-tenant/:Id",
    requestFields: {
      params: DeleteDistributionTenantRequest.mapFields(pick(["Id"])),
      headers: DeleteDistributionTenantRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteDistributionTenantRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceNotDisabled,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "DeleteFieldLevelEncryptionConfig",
    method: "DELETE",
    path: "/2020-05-31/field-level-encryption/:Id",
    requestFields: {
      params: DeleteFieldLevelEncryptionConfigRequest.mapFields(pick(["Id"])),
      headers: DeleteFieldLevelEncryptionConfigRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteFieldLevelEncryptionConfigRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorFieldLevelEncryptionConfigInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionConfig,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "DeleteFieldLevelEncryptionProfile",
    method: "DELETE",
    path: "/2020-05-31/field-level-encryption-profile/:Id",
    requestFields: {
      params: DeleteFieldLevelEncryptionProfileRequest.mapFields(pick(["Id"])),
      headers: DeleteFieldLevelEncryptionProfileRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteFieldLevelEncryptionProfileRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorFieldLevelEncryptionProfileInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFieldLevelEncryptionProfile,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: DeleteFunctionRequest.mapFields(pick(["Name"])),
      headers: DeleteFunctionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteFunctionRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorFunctionInUse,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeyGroupOperation = () =>
  ({
    name: "DeleteKeyGroup",
    method: "DELETE",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: DeleteKeyGroupRequest.mapFields(pick(["Id"])),
      headers: DeleteKeyGroupRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteKeyGroupRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchResource,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResourceInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeyValueStoreOperation = () =>
  ({
    name: "DeleteKeyValueStore",
    method: "DELETE",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: DeleteKeyValueStoreRequest.mapFields(pick(["Name"])),
      headers: DeleteKeyValueStoreRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteKeyValueStoreRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteMonitoringSubscriptionOperation = () =>
  ({
    name: "DeleteMonitoringSubscription",
    method: "DELETE",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: DeleteMonitoringSubscriptionRequest.mapFields(
        pick(["DistributionId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteMonitoringSubscriptionRequest,
    output: Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchMonitoringSubscription,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteOriginAccessControlOperation = () =>
  ({
    name: "DeleteOriginAccessControl",
    method: "DELETE",
    path: "/2020-05-31/origin-access-control/:Id",
    requestFields: {
      params: DeleteOriginAccessControlRequest.mapFields(pick(["Id"])),
      headers: DeleteOriginAccessControlRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteOriginAccessControlRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginAccessControl,
      cloudFrontErrorOriginAccessControlInUse,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteOriginRequestPolicyOperation = () =>
  ({
    name: "DeleteOriginRequestPolicy",
    method: "DELETE",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: DeleteOriginRequestPolicyRequest.mapFields(pick(["Id"])),
      headers: DeleteOriginRequestPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteOriginRequestPolicyRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchOriginRequestPolicy,
      cloudFrontErrorOriginRequestPolicyInUse,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deletePublicKeyOperation = () =>
  ({
    name: "DeletePublicKey",
    method: "DELETE",
    path: "/2020-05-31/public-key/:Id",
    requestFields: {
      params: DeletePublicKeyRequest.mapFields(pick(["Id"])),
      headers: DeletePublicKeyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeletePublicKeyRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchPublicKey,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorPublicKeyInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteRealtimeLogConfigOperation = () =>
  ({
    name: "DeleteRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/delete-realtime-log-config",
    requestFields: {
      payload: awsRestXmlRequest(
        DeleteRealtimeLogConfigRequest.mapFields(pick(["ARN", "Name"])),
        DeleteRealtimeLogConfigRequest.xmlFields(["ARN", "Name"]),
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
    input: DeleteRealtimeLogConfigRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
      cloudFrontErrorRealtimeLogConfigInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/2020-05-31/delete-resource-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        DeleteResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
        DeleteResourcePolicyRequest.xmlFields(["ResourceArn"]),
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
    input: DeleteResourcePolicyRequest,
    output: Empty(200),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteResponseHeadersPolicyOperation = () =>
  ({
    name: "DeleteResponseHeadersPolicy",
    method: "DELETE",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: DeleteResponseHeadersPolicyRequest.mapFields(pick(["Id"])),
      headers: DeleteResponseHeadersPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteResponseHeadersPolicyRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorIllegalDelete,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorResponseHeadersPolicyInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStreamingDistributionOperation = () =>
  ({
    name: "DeleteStreamingDistribution",
    method: "DELETE",
    path: "/2020-05-31/streaming-distribution/:Id",
    requestFields: {
      params: DeleteStreamingDistributionRequest.mapFields(pick(["Id"])),
      headers: DeleteStreamingDistributionRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteStreamingDistributionRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchStreamingDistribution,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorStreamingDistributionNotDisabled,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrustStoreOperation = () =>
  ({
    name: "DeleteTrustStore",
    method: "DELETE",
    path: "/2020-05-31/trust-store/:Id",
    requestFields: {
      params: DeleteTrustStoreRequest.mapFields(pick(["Id"])),
      headers: DeleteTrustStoreRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteTrustStoreRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorCannotDeleteEntityWhileInUse,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteVpcOriginOperation = () =>
  ({
    name: "DeleteVpcOrigin",
    method: "DELETE",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: DeleteVpcOriginRequest.mapFields(pick(["Id"])),
      headers: DeleteVpcOriginRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 202,
    },
    input: DeleteVpcOriginRequest,
    output: DeleteVpcOriginResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            DeleteVpcOriginResult.mapFields(pick(["VpcOrigin"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(DeleteVpcOriginResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["VpcOrigin"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const describeConnectionFunctionOperation = () =>
  ({
    name: "DescribeConnectionFunction",
    method: "GET",
    path: "/2020-05-31/connection-function/:Identifier/describe",
    requestFields: {
      params: DescribeConnectionFunctionRequest.mapFields(pick(["Identifier"])),
      query: DescribeConnectionFunctionRequest.mapFields(pick(["Stage"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DescribeConnectionFunctionRequest,
    output: DescribeConnectionFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            DescribeConnectionFunctionResult.mapFields(
              pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              DescribeConnectionFunctionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionFunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const describeFunctionOperation = () =>
  ({
    name: "DescribeFunction",
    method: "GET",
    path: "/2020-05-31/function/:Name/describe",
    requestFields: {
      params: DescribeFunctionRequest.mapFields(pick(["Name"])),
      query: DescribeFunctionRequest.mapFields(pick(["Stage"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DescribeFunctionRequest,
    output: DescribeFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            DescribeFunctionResult.mapFields(pick(["FunctionSummary"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(DescribeFunctionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const describeKeyValueStoreOperation = () =>
  ({
    name: "DescribeKeyValueStore",
    method: "GET",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: DescribeKeyValueStoreRequest.mapFields(pick(["Name"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DescribeKeyValueStoreRequest,
    output: DescribeKeyValueStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            DescribeKeyValueStoreResult.mapFields(pick(["KeyValueStore"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(DescribeKeyValueStoreResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyValueStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateDistributionTenantWebACLOperation = () =>
  ({
    name: "DisassociateDistributionTenantWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id/disassociate-web-acl",
    requestFields: {
      params: DisassociateDistributionTenantWebACLRequest.mapFields(
        pick(["Id"]),
      ),
      headers: DisassociateDistributionTenantWebACLRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DisassociateDistributionTenantWebACLRequest,
    output: DisassociateDistributionTenantWebACLResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "DisassociateDistributionTenantWebACLResult",
            DisassociateDistributionTenantWebACLResult.xmlFields(["Id"]),
          ),
          headers: {
            etag: toCodecStringTree(
              DisassociateDistributionTenantWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Id"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateDistributionWebACLOperation = () =>
  ({
    name: "DisassociateDistributionWebACL",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/disassociate-web-acl",
    requestFields: {
      params: DisassociateDistributionWebACLRequest.mapFields(pick(["Id"])),
      headers: DisassociateDistributionWebACLRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DisassociateDistributionWebACLRequest,
    output: DisassociateDistributionWebACLResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "DisassociateDistributionWebACLResult",
            DisassociateDistributionWebACLResult.xmlFields(["Id"]),
          ),
          headers: {
            etag: toCodecStringTree(
              DisassociateDistributionWebACLResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Id"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAnycastIpListOperation = () =>
  ({
    name: "GetAnycastIpList",
    method: "GET",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: GetAnycastIpListRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAnycastIpListRequest,
    output: GetAnycastIpListResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            GetAnycastIpListResult.mapFields(pick(["AnycastIpList"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetAnycastIpListResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["AnycastIpList"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getCachePolicyOperation = () =>
  ({
    name: "GetCachePolicy",
    method: "GET",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: GetCachePolicyRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetCachePolicyRequest,
    output: GetCachePolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            GetCachePolicyResult.mapFields(pick(["CachePolicy"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetCachePolicyResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CachePolicy"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchCachePolicy],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getCachePolicyConfigOperation = () =>
  ({
    name: "GetCachePolicyConfig",
    method: "GET",
    path: "/2020-05-31/cache-policy/:Id/config",
    requestFields: {
      params: GetCachePolicyConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetCachePolicyConfigRequest,
    output: GetCachePolicyConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CachePolicyConfig",
            "CachePolicyConfig",
            GetCachePolicyConfigResult.mapFields(pick(["CachePolicyConfig"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetCachePolicyConfigResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CachePolicyConfig"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchCachePolicy],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "GetCloudFrontOriginAccessIdentity",
    method: "GET",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id",
    requestFields: {
      params: GetCloudFrontOriginAccessIdentityRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetCloudFrontOriginAccessIdentityRequest,
    output: GetCloudFrontOriginAccessIdentityResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            GetCloudFrontOriginAccessIdentityResult.mapFields(
              pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getCloudFrontOriginAccessIdentityConfigOperation = () =>
  ({
    name: "GetCloudFrontOriginAccessIdentityConfig",
    method: "GET",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
    requestFields: {
      params: GetCloudFrontOriginAccessIdentityConfigRequest.mapFields(
        pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetCloudFrontOriginAccessIdentityConfigRequest,
    output: GetCloudFrontOriginAccessIdentityConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CloudFrontOriginAccessIdentityConfig",
            "CloudFrontOriginAccessIdentityConfig",
            GetCloudFrontOriginAccessIdentityConfigResult.mapFields(
              pick(["CloudFrontOriginAccessIdentityConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetCloudFrontOriginAccessIdentityConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CloudFrontOriginAccessIdentityConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionFunctionOperation = () =>
  ({
    name: "GetConnectionFunction",
    method: "GET",
    path: "/2020-05-31/connection-function/:Identifier",
    requestFields: {
      params: GetConnectionFunctionRequest.mapFields(pick(["Identifier"])),
      query: GetConnectionFunctionRequest.mapFields(pick(["Stage"])),
    },
    restXml: {
      query: {},
      successBody: "payload",
      status: 200,
    },
    input: GetConnectionFunctionRequest,
    output: GetConnectionFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: FxSchema_Uint8Array.pipe(
            decodeTo(
              GetConnectionFunctionResult.mapFields(
                pick(["ConnectionFunctionCode"]),
              ),
              {
                decode: transform((body) => ({ ConnectionFunctionCode: body })),
                encode: forbiddenEncoding,
              },
            ),
            asUint8Array({
              contentType: "application/octet-stream",
            }),
          ),
          headers: {
            "content-type": toCodecStringTree(
              GetConnectionFunctionResult.fields.ContentType,
            ),
            etag: toCodecStringTree(GetConnectionFunctionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "ContentType",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionFunctionCode"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionGroupOperation = () =>
  ({
    name: "GetConnectionGroup",
    method: "GET",
    path: "/2020-05-31/connection-group/:Identifier",
    requestFields: {
      params: GetConnectionGroupRequest.mapFields(pick(["Identifier"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetConnectionGroupRequest,
    output: GetConnectionGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            GetConnectionGroupResult.mapFields(pick(["ConnectionGroup"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetConnectionGroupResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionGroup"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getConnectionGroupByRoutingEndpointOperation = () =>
  ({
    name: "GetConnectionGroupByRoutingEndpoint",
    method: "GET",
    path: "/2020-05-31/connection-group",
    requestFields: {
      query: GetConnectionGroupByRoutingEndpointRequest.mapFields(
        pick(["RoutingEndpoint"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetConnectionGroupByRoutingEndpointRequest,
    output: GetConnectionGroupByRoutingEndpointResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            GetConnectionGroupByRoutingEndpointResult.mapFields(
              pick(["ConnectionGroup"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetConnectionGroupByRoutingEndpointResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionGroup"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getContinuousDeploymentPolicyOperation = () =>
  ({
    name: "GetContinuousDeploymentPolicy",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: GetContinuousDeploymentPolicyRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetContinuousDeploymentPolicyRequest,
    output: GetContinuousDeploymentPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            GetContinuousDeploymentPolicyResult.mapFields(
              pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetContinuousDeploymentPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ContinuousDeploymentPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getContinuousDeploymentPolicyConfigOperation = () =>
  ({
    name: "GetContinuousDeploymentPolicyConfig",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy/:Id/config",
    requestFields: {
      params: GetContinuousDeploymentPolicyConfigRequest.mapFields(
        pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetContinuousDeploymentPolicyConfigRequest,
    output: GetContinuousDeploymentPolicyConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ContinuousDeploymentPolicyConfig",
            "ContinuousDeploymentPolicyConfig",
            GetContinuousDeploymentPolicyConfigResult.mapFields(
              pick(["ContinuousDeploymentPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetContinuousDeploymentPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ContinuousDeploymentPolicyConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionOperation = () =>
  ({
    name: "GetDistribution",
    method: "GET",
    path: "/2020-05-31/distribution/:Id",
    requestFields: {
      params: GetDistributionRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDistributionRequest,
    output: GetDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            GetDistributionResult.mapFields(pick(["Distribution"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetDistributionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionConfigOperation = () =>
  ({
    name: "GetDistributionConfig",
    method: "GET",
    path: "/2020-05-31/distribution/:Id/config",
    requestFields: {
      params: GetDistributionConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDistributionConfigRequest,
    output: GetDistributionConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "DistributionConfig",
            "DistributionConfig",
            GetDistributionConfigResult.mapFields(pick(["DistributionConfig"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetDistributionConfigResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DistributionConfig"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionTenantOperation = () =>
  ({
    name: "GetDistributionTenant",
    method: "GET",
    path: "/2020-05-31/distribution-tenant/:Identifier",
    requestFields: {
      params: GetDistributionTenantRequest.mapFields(pick(["Identifier"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDistributionTenantRequest,
    output: GetDistributionTenantResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            GetDistributionTenantResult.mapFields(pick(["DistributionTenant"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetDistributionTenantResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DistributionTenant"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDistributionTenantByDomainOperation = () =>
  ({
    name: "GetDistributionTenantByDomain",
    method: "GET",
    path: "/2020-05-31/distribution-tenant",
    requestFields: {
      query: GetDistributionTenantByDomainRequest.mapFields(
        pick(["Domain"]),
      ).pipe(
        encodeKeys({
          Domain: "domain",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDistributionTenantByDomainRequest,
    output: GetDistributionTenantByDomainResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            GetDistributionTenantByDomainResult.mapFields(
              pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetDistributionTenantByDomainResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DistributionTenant"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionOperation = () =>
  ({
    name: "GetFieldLevelEncryption",
    method: "GET",
    path: "/2020-05-31/field-level-encryption/:Id",
    requestFields: {
      params: GetFieldLevelEncryptionRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetFieldLevelEncryptionRequest,
    output: GetFieldLevelEncryptionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            GetFieldLevelEncryptionResult.mapFields(
              pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetFieldLevelEncryptionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryption"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "GetFieldLevelEncryptionConfig",
    method: "GET",
    path: "/2020-05-31/field-level-encryption/:Id/config",
    requestFields: {
      params: GetFieldLevelEncryptionConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetFieldLevelEncryptionConfigRequest,
    output: GetFieldLevelEncryptionConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryptionConfig",
            "FieldLevelEncryptionConfig",
            GetFieldLevelEncryptionConfigResult.mapFields(
              pick(["FieldLevelEncryptionConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetFieldLevelEncryptionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryptionConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "GetFieldLevelEncryptionProfile",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile/:Id",
    requestFields: {
      params: GetFieldLevelEncryptionProfileRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetFieldLevelEncryptionProfileRequest,
    output: GetFieldLevelEncryptionProfileResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            GetFieldLevelEncryptionProfileResult.mapFields(
              pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetFieldLevelEncryptionProfileResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryptionProfile"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getFieldLevelEncryptionProfileConfigOperation = () =>
  ({
    name: "GetFieldLevelEncryptionProfileConfig",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile/:Id/config",
    requestFields: {
      params: GetFieldLevelEncryptionProfileConfigRequest.mapFields(
        pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetFieldLevelEncryptionProfileConfigRequest,
    output: GetFieldLevelEncryptionProfileConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryptionProfileConfig",
            "FieldLevelEncryptionProfileConfig",
            GetFieldLevelEncryptionProfileConfigResult.mapFields(
              pick(["FieldLevelEncryptionProfileConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetFieldLevelEncryptionProfileConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryptionProfileConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: GetFunctionRequest.mapFields(pick(["Name"])),
      query: GetFunctionRequest.mapFields(pick(["Stage"])),
    },
    restXml: {
      query: {},
      successBody: "payload",
      status: 200,
    },
    input: GetFunctionRequest,
    output: GetFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: FxSchema_Uint8Array.pipe(
            decodeTo(GetFunctionResult.mapFields(pick(["FunctionCode"])), {
              decode: transform((body) => ({ FunctionCode: body })),
              encode: forbiddenEncoding,
            }),
            asUint8Array({
              contentType: "application/octet-stream",
            }),
          ),
          headers: {
            "content-type": toCodecStringTree(
              GetFunctionResult.fields.ContentType,
            ),
            etag: toCodecStringTree(GetFunctionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "ContentType",
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FunctionCode"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getInvalidationOperation = () =>
  ({
    name: "GetInvalidation",
    method: "GET",
    path: "/2020-05-31/distribution/:DistributionId/invalidation/:Id",
    requestFields: {
      params: GetInvalidationRequest.mapFields(pick(["DistributionId", "Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetInvalidationRequest,
    output: awsRestXmlPayload(
      "Invalidation",
      "Invalidation",
      GetInvalidationResult.mapFields(pick(["Invalidation"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchInvalidation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getInvalidationForDistributionTenantOperation = () =>
  ({
    name: "GetInvalidationForDistributionTenant",
    method: "GET",
    path: "/2020-05-31/distribution-tenant/:DistributionTenantId/invalidation/:Id",
    requestFields: {
      params: GetInvalidationForDistributionTenantRequest.mapFields(
        pick(["DistributionTenantId", "Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetInvalidationForDistributionTenantRequest,
    output: awsRestXmlPayload(
      "Invalidation",
      "Invalidation",
      GetInvalidationForDistributionTenantResult.mapFields(
        pick(["Invalidation"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorNoSuchInvalidation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getKeyGroupOperation = () =>
  ({
    name: "GetKeyGroup",
    method: "GET",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: GetKeyGroupRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetKeyGroupRequest,
    output: GetKeyGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            GetKeyGroupResult.mapFields(pick(["KeyGroup"])),
            false,
          ),
          headers: { etag: toCodecStringTree(GetKeyGroupResult.fields.ETag) },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyGroup"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorNoSuchResource],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getKeyGroupConfigOperation = () =>
  ({
    name: "GetKeyGroupConfig",
    method: "GET",
    path: "/2020-05-31/key-group/:Id/config",
    requestFields: {
      params: GetKeyGroupConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetKeyGroupConfigRequest,
    output: GetKeyGroupConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyGroupConfig",
            "KeyGroupConfig",
            GetKeyGroupConfigResult.mapFields(pick(["KeyGroupConfig"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetKeyGroupConfigResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyGroupConfig"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorNoSuchResource],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getManagedCertificateDetailsOperation = () =>
  ({
    name: "GetManagedCertificateDetails",
    method: "GET",
    path: "/2020-05-31/managed-certificate/:Identifier",
    requestFields: {
      params: GetManagedCertificateDetailsRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetManagedCertificateDetailsRequest,
    output: awsRestXmlPayload(
      "ManagedCertificateDetails",
      "ManagedCertificateDetails",
      GetManagedCertificateDetailsResult.mapFields(
        pick(["ManagedCertificateDetails"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorEntityNotFound],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getMonitoringSubscriptionOperation = () =>
  ({
    name: "GetMonitoringSubscription",
    method: "GET",
    path: "/2020-05-31/distributions/:DistributionId/monitoring-subscription",
    requestFields: {
      params: GetMonitoringSubscriptionRequest.mapFields(
        pick(["DistributionId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetMonitoringSubscriptionRequest,
    output: awsRestXmlPayload(
      "MonitoringSubscription",
      "MonitoringSubscription",
      GetMonitoringSubscriptionResult.mapFields(
        pick(["MonitoringSubscription"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorNoSuchDistribution,
      cloudFrontErrorNoSuchMonitoringSubscription,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginAccessControlOperation = () =>
  ({
    name: "GetOriginAccessControl",
    method: "GET",
    path: "/2020-05-31/origin-access-control/:Id",
    requestFields: {
      params: GetOriginAccessControlRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetOriginAccessControlRequest,
    output: GetOriginAccessControlResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            GetOriginAccessControlResult.mapFields(
              pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetOriginAccessControlResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginAccessControl"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginAccessControlConfigOperation = () =>
  ({
    name: "GetOriginAccessControlConfig",
    method: "GET",
    path: "/2020-05-31/origin-access-control/:Id/config",
    requestFields: {
      params: GetOriginAccessControlConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetOriginAccessControlConfigRequest,
    output: GetOriginAccessControlConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginAccessControlConfig",
            "OriginAccessControlConfig",
            GetOriginAccessControlConfigResult.mapFields(
              pick(["OriginAccessControlConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetOriginAccessControlConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginAccessControlConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginRequestPolicyOperation = () =>
  ({
    name: "GetOriginRequestPolicy",
    method: "GET",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: GetOriginRequestPolicyRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetOriginRequestPolicyRequest,
    output: GetOriginRequestPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            GetOriginRequestPolicyResult.mapFields(
              pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetOriginRequestPolicyResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginRequestPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getOriginRequestPolicyConfigOperation = () =>
  ({
    name: "GetOriginRequestPolicyConfig",
    method: "GET",
    path: "/2020-05-31/origin-request-policy/:Id/config",
    requestFields: {
      params: GetOriginRequestPolicyConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetOriginRequestPolicyConfigRequest,
    output: GetOriginRequestPolicyConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginRequestPolicyConfig",
            "OriginRequestPolicyConfig",
            GetOriginRequestPolicyConfigResult.mapFields(
              pick(["OriginRequestPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetOriginRequestPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginRequestPolicyConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicKeyOperation = () =>
  ({
    name: "GetPublicKey",
    method: "GET",
    path: "/2020-05-31/public-key/:Id",
    requestFields: {
      params: GetPublicKeyRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetPublicKeyRequest,
    output: GetPublicKeyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            GetPublicKeyResult.mapFields(pick(["PublicKey"])),
            false,
          ),
          headers: { etag: toCodecStringTree(GetPublicKeyResult.fields.ETag) },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["PublicKey"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchPublicKey],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicKeyConfigOperation = () =>
  ({
    name: "GetPublicKeyConfig",
    method: "GET",
    path: "/2020-05-31/public-key/:Id/config",
    requestFields: {
      params: GetPublicKeyConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetPublicKeyConfigRequest,
    output: GetPublicKeyConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "PublicKeyConfig",
            "PublicKeyConfig",
            GetPublicKeyConfigResult.mapFields(pick(["PublicKeyConfig"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetPublicKeyConfigResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["PublicKeyConfig"]),
            headers: renameKeys(value, {
              ETag: "etag",
            }),
          }),
        },
      ),
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorNoSuchPublicKey],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getRealtimeLogConfigOperation = () =>
  ({
    name: "GetRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/get-realtime-log-config",
    requestFields: {
      payload: awsRestXmlRequest(
        GetRealtimeLogConfigRequest.mapFields(pick(["ARN", "Name"])),
        GetRealtimeLogConfigRequest.xmlFields(["ARN", "Name"]),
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
    input: GetRealtimeLogConfigRequest,
    output: awsRestXmlDocument(
      "GetRealtimeLogConfigResult",
      GetRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/2020-05-31/get-resource-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        GetResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
        GetResourcePolicyRequest.xmlFields(["ResourceArn"]),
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
    input: GetResourcePolicyRequest,
    output: awsRestXmlDocument(
      "GetResourcePolicyResult",
      GetResourcePolicyResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getResponseHeadersPolicyOperation = () =>
  ({
    name: "GetResponseHeadersPolicy",
    method: "GET",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: GetResponseHeadersPolicyRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetResponseHeadersPolicyRequest,
    output: GetResponseHeadersPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            GetResponseHeadersPolicyResult.mapFields(
              pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetResponseHeadersPolicyResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ResponseHeadersPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getResponseHeadersPolicyConfigOperation = () =>
  ({
    name: "GetResponseHeadersPolicyConfig",
    method: "GET",
    path: "/2020-05-31/response-headers-policy/:Id/config",
    requestFields: {
      params: GetResponseHeadersPolicyConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetResponseHeadersPolicyConfigRequest,
    output: GetResponseHeadersPolicyConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ResponseHeadersPolicyConfig",
            "ResponseHeadersPolicyConfig",
            GetResponseHeadersPolicyConfigResult.mapFields(
              pick(["ResponseHeadersPolicyConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetResponseHeadersPolicyConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ResponseHeadersPolicyConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getStreamingDistributionOperation = () =>
  ({
    name: "GetStreamingDistribution",
    method: "GET",
    path: "/2020-05-31/streaming-distribution/:Id",
    requestFields: {
      params: GetStreamingDistributionRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetStreamingDistributionRequest,
    output: GetStreamingDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            GetStreamingDistributionResult.mapFields(
              pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(GetStreamingDistributionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["StreamingDistribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getStreamingDistributionConfigOperation = () =>
  ({
    name: "GetStreamingDistributionConfig",
    method: "GET",
    path: "/2020-05-31/streaming-distribution/:Id/config",
    requestFields: {
      params: GetStreamingDistributionConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetStreamingDistributionConfigRequest,
    output: GetStreamingDistributionConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "StreamingDistributionConfig",
            "StreamingDistributionConfig",
            GetStreamingDistributionConfigResult.mapFields(
              pick(["StreamingDistributionConfig"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              GetStreamingDistributionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["StreamingDistributionConfig"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getTrustStoreOperation = () =>
  ({
    name: "GetTrustStore",
    method: "GET",
    path: "/2020-05-31/trust-store/:Identifier",
    requestFields: {
      params: GetTrustStoreRequest.mapFields(pick(["Identifier"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetTrustStoreRequest,
    output: GetTrustStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            GetTrustStoreResult.mapFields(pick(["TrustStore"])),
            false,
          ),
          headers: { etag: toCodecStringTree(GetTrustStoreResult.fields.ETag) },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrustStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getVpcOriginOperation = () =>
  ({
    name: "GetVpcOrigin",
    method: "GET",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: GetVpcOriginRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetVpcOriginRequest,
    output: GetVpcOriginResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            GetVpcOriginResult.mapFields(pick(["VpcOrigin"])),
            false,
          ),
          headers: { etag: toCodecStringTree(GetVpcOriginResult.fields.ETag) },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["VpcOrigin"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAnycastIpListsOperation = () =>
  ({
    name: "ListAnycastIpLists",
    method: "GET",
    path: "/2020-05-31/anycast-ip-list",
    requestFields: {
      query: ListAnycastIpListsRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAnycastIpListsRequest,
    output: awsRestXmlPayload(
      "AnycastIpListCollection",
      "AnycastIpLists",
      ListAnycastIpListsResult.mapFields(pick(["AnycastIpLists"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listCachePoliciesOperation = () =>
  ({
    name: "ListCachePolicies",
    method: "GET",
    path: "/2020-05-31/cache-policy",
    requestFields: {
      query: ListCachePoliciesRequest.mapFields(
        pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListCachePoliciesRequest,
    output: awsRestXmlPayload(
      "CachePolicyList",
      "CachePolicyList",
      ListCachePoliciesResult.mapFields(pick(["CachePolicyList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchCachePolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListCloudFrontOriginAccessIdentitiesRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListCloudFrontOriginAccessIdentitiesRequest,
    output: awsRestXmlPayload(
      "CloudFrontOriginAccessIdentityList",
      "CloudFrontOriginAccessIdentityList",
      ListCloudFrontOriginAccessIdentitiesResult.mapFields(
        pick(["CloudFrontOriginAccessIdentityList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listConflictingAliasesOperation = () =>
  ({
    name: "ListConflictingAliases",
    method: "GET",
    path: "/2020-05-31/conflicting-alias",
    requestFields: {
      query: ListConflictingAliasesRequest.mapFields(
        pick(["Alias", "DistributionId", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListConflictingAliasesRequest,
    output: awsRestXmlPayload(
      "ConflictingAliasesList",
      "ConflictingAliasesList",
      ListConflictingAliasesResult.mapFields(pick(["ConflictingAliasesList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorNoSuchDistribution],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListConnectionFunctionsRequest.mapFields(
          pick(["Stage", "Marker", "MaxItems"]),
        ),
        ListConnectionFunctionsRequest.xmlFields([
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
    input: ListConnectionFunctionsRequest,
    output: awsRestXmlDocument(
      "ListConnectionFunctionsResult",
      ListConnectionFunctionsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListConnectionGroupsRequest.mapFields(
          pick(["AssociationFilter", "Marker", "MaxItems"]),
        ),
        ListConnectionGroupsRequest.xmlFields([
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
    input: ListConnectionGroupsRequest,
    output: awsRestXmlDocument(
      "ListConnectionGroupsResult",
      ListConnectionGroupsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listContinuousDeploymentPoliciesOperation = () =>
  ({
    name: "ListContinuousDeploymentPolicies",
    method: "GET",
    path: "/2020-05-31/continuous-deployment-policy",
    requestFields: {
      query: ListContinuousDeploymentPoliciesRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListContinuousDeploymentPoliciesRequest,
    output: awsRestXmlPayload(
      "ContinuousDeploymentPolicyList",
      "ContinuousDeploymentPolicyList",
      ListContinuousDeploymentPoliciesResult.mapFields(
        pick(["ContinuousDeploymentPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchContinuousDeploymentPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListDistributionTenantsRequest.mapFields(
          pick(["AssociationFilter", "Marker", "MaxItems"]),
        ),
        ListDistributionTenantsRequest.xmlFields([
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
    input: ListDistributionTenantsRequest,
    output: awsRestXmlDocument(
      "ListDistributionTenantsResult",
      ListDistributionTenantsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListDistributionTenantsByCustomizationRequest.mapFields(
          pick(["Marker", "MaxItems", "WebACLArn", "CertificateArn"]),
        ),
        ListDistributionTenantsByCustomizationRequest.xmlFields([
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
    input: ListDistributionTenantsByCustomizationRequest,
    output: awsRestXmlDocument(
      "ListDistributionTenantsByCustomizationResult",
      ListDistributionTenantsByCustomizationResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListDistributionsRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsResult.mapFields(pick(["DistributionList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByAnycastIpListIdOperation = () =>
  ({
    name: "ListDistributionsByAnycastIpListId",
    method: "GET",
    path: "/2020-05-31/distributionsByAnycastIpListId/:AnycastIpListId",
    requestFields: {
      params: ListDistributionsByAnycastIpListIdRequest.mapFields(
        pick(["AnycastIpListId"]),
      ),
      query: ListDistributionsByAnycastIpListIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByAnycastIpListIdRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByAnycastIpListIdResult.mapFields(
        pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByCachePolicyIdOperation = () =>
  ({
    name: "ListDistributionsByCachePolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByCachePolicyId/:CachePolicyId",
    requestFields: {
      params: ListDistributionsByCachePolicyIdRequest.mapFields(
        pick(["CachePolicyId"]),
      ),
      query: ListDistributionsByCachePolicyIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByCachePolicyIdRequest,
    output: awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      ListDistributionsByCachePolicyIdResult.mapFields(
        pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchCachePolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListDistributionsByConnectionFunctionRequest.mapFields(
        pick(["Marker", "MaxItems", "ConnectionFunctionIdentifier"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByConnectionFunctionRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByConnectionFunctionResult.mapFields(
        pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      params: ListDistributionsByConnectionModeRequest.mapFields(
        pick(["ConnectionMode"]),
      ),
      query: ListDistributionsByConnectionModeRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByConnectionModeRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByConnectionModeResult.mapFields(
        pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorAccessDenied, cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByKeyGroupOperation = () =>
  ({
    name: "ListDistributionsByKeyGroup",
    method: "GET",
    path: "/2020-05-31/distributionsByKeyGroupId/:KeyGroupId",
    requestFields: {
      params: ListDistributionsByKeyGroupRequest.mapFields(
        pick(["KeyGroupId"]),
      ),
      query: ListDistributionsByKeyGroupRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByKeyGroupRequest,
    output: awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      ListDistributionsByKeyGroupResult.mapFields(pick(["DistributionIdList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorNoSuchResource],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByOriginRequestPolicyIdOperation = () =>
  ({
    name: "ListDistributionsByOriginRequestPolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId",
    requestFields: {
      params: ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
        pick(["OriginRequestPolicyId"]),
      ),
      query: ListDistributionsByOriginRequestPolicyIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByOriginRequestPolicyIdRequest,
    output: awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      ListDistributionsByOriginRequestPolicyIdResult.mapFields(
        pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByOwnedResourceOperation = () =>
  ({
    name: "ListDistributionsByOwnedResource",
    method: "GET",
    path: "/2020-05-31/distributionsByOwnedResource/:ResourceArn",
    requestFields: {
      params: ListDistributionsByOwnedResourceRequest.mapFields(
        pick(["ResourceArn"]),
      ),
      query: ListDistributionsByOwnedResourceRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByOwnedResourceRequest,
    output: awsRestXmlPayload(
      "DistributionIdOwnerList",
      "DistributionList",
      ListDistributionsByOwnedResourceResult.mapFields(
        pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByRealtimeLogConfigOperation = () =>
  ({
    name: "ListDistributionsByRealtimeLogConfig",
    method: "POST",
    path: "/2020-05-31/distributionsByRealtimeLogConfig",
    requestFields: {
      payload: awsRestXmlRequest(
        ListDistributionsByRealtimeLogConfigRequest.mapFields(
          pick([
            "RealtimeLogConfigArn",
            "Marker",
            "MaxItems",
            "RealtimeLogConfigName",
          ]),
        ),
        ListDistributionsByRealtimeLogConfigRequest.xmlFields([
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
    input: ListDistributionsByRealtimeLogConfigRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByRealtimeLogConfigResult.mapFields(
        pick(["DistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByResponseHeadersPolicyIdOperation = () =>
  ({
    name: "ListDistributionsByResponseHeadersPolicyId",
    method: "GET",
    path: "/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId",
    requestFields: {
      params: ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
        pick(["ResponseHeadersPolicyId"]),
      ),
      query: ListDistributionsByResponseHeadersPolicyIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByResponseHeadersPolicyIdRequest,
    output: awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      ListDistributionsByResponseHeadersPolicyIdResult.mapFields(
        pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListDistributionsByTrustStoreRequest.mapFields(
        pick(["TrustStoreIdentifier", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByTrustStoreRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByTrustStoreResult.mapFields(pick(["DistributionList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByVpcOriginIdOperation = () =>
  ({
    name: "ListDistributionsByVpcOriginId",
    method: "GET",
    path: "/2020-05-31/distributionsByVpcOriginId/:VpcOriginId",
    requestFields: {
      params: ListDistributionsByVpcOriginIdRequest.mapFields(
        pick(["VpcOriginId"]),
      ),
      query: ListDistributionsByVpcOriginIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByVpcOriginIdRequest,
    output: awsRestXmlPayload(
      "DistributionIdList",
      "DistributionIdList",
      ListDistributionsByVpcOriginIdResult.mapFields(
        pick(["DistributionIdList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listDistributionsByWebACLIdOperation = () =>
  ({
    name: "ListDistributionsByWebACLId",
    method: "GET",
    path: "/2020-05-31/distributionsByWebACLId/:WebACLId",
    requestFields: {
      params: ListDistributionsByWebACLIdRequest.mapFields(pick(["WebACLId"])),
      query: ListDistributionsByWebACLIdRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListDistributionsByWebACLIdRequest,
    output: awsRestXmlPayload(
      "DistributionList",
      "DistributionList",
      ListDistributionsByWebACLIdResult.mapFields(pick(["DistributionList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument, cloudFrontErrorInvalidWebACLId],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListDomainConflictsRequest.mapFields(
          pick([
            "DomainControlValidationResource",
            "MaxItems",
            "Marker",
            "Domain",
          ]),
        ),
        ListDomainConflictsRequest.xmlFields([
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
    input: ListDomainConflictsRequest,
    output: awsRestXmlDocument(
      "ListDomainConflictsResult",
      ListDomainConflictsResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listFieldLevelEncryptionConfigsOperation = () =>
  ({
    name: "ListFieldLevelEncryptionConfigs",
    method: "GET",
    path: "/2020-05-31/field-level-encryption",
    requestFields: {
      query: ListFieldLevelEncryptionConfigsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListFieldLevelEncryptionConfigsRequest,
    output: awsRestXmlPayload(
      "FieldLevelEncryptionList",
      "FieldLevelEncryptionList",
      ListFieldLevelEncryptionConfigsResult.mapFields(
        pick(["FieldLevelEncryptionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listFieldLevelEncryptionProfilesOperation = () =>
  ({
    name: "ListFieldLevelEncryptionProfiles",
    method: "GET",
    path: "/2020-05-31/field-level-encryption-profile",
    requestFields: {
      query: ListFieldLevelEncryptionProfilesRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListFieldLevelEncryptionProfilesRequest,
    output: awsRestXmlPayload(
      "FieldLevelEncryptionProfileList",
      "FieldLevelEncryptionProfileList",
      ListFieldLevelEncryptionProfilesResult.mapFields(
        pick(["FieldLevelEncryptionProfileList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listFunctionsOperation = () =>
  ({
    name: "ListFunctions",
    method: "GET",
    path: "/2020-05-31/function",
    requestFields: {
      query: ListFunctionsRequest.mapFields(
        pick(["Stage", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListFunctionsRequest,
    output: awsRestXmlPayload(
      "FunctionList",
      "FunctionList",
      ListFunctionsResult.mapFields(pick(["FunctionList"])),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      params: ListInvalidationsRequest.mapFields(pick(["DistributionId"])),
      query: ListInvalidationsRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListInvalidationsRequest,
    output: awsRestXmlPayload(
      "InvalidationList",
      "InvalidationList",
      ListInvalidationsResult.mapFields(pick(["InvalidationList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchDistribution,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      params: ListInvalidationsForDistributionTenantRequest.mapFields(
        pick(["Id"]),
      ),
      query: ListInvalidationsForDistributionTenantRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListInvalidationsForDistributionTenantRequest,
    output: awsRestXmlPayload(
      "InvalidationList",
      "InvalidationList",
      ListInvalidationsForDistributionTenantResult.mapFields(
        pick(["InvalidationList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listKeyGroupsOperation = () =>
  ({
    name: "ListKeyGroups",
    method: "GET",
    path: "/2020-05-31/key-group",
    requestFields: {
      query: ListKeyGroupsRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListKeyGroupsRequest,
    output: awsRestXmlPayload(
      "KeyGroupList",
      "KeyGroupList",
      ListKeyGroupsResult.mapFields(pick(["KeyGroupList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListKeyValueStoresRequest.mapFields(
        pick(["Status", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListKeyValueStoresRequest,
    output: awsRestXmlPayload(
      "KeyValueStoreList",
      "KeyValueStoreList",
      ListKeyValueStoresResult.mapFields(pick(["KeyValueStoreList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListOriginAccessControlsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListOriginAccessControlsRequest,
    output: awsRestXmlPayload(
      "OriginAccessControlList",
      "OriginAccessControlList",
      ListOriginAccessControlsResult.mapFields(
        pick(["OriginAccessControlList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listOriginRequestPoliciesOperation = () =>
  ({
    name: "ListOriginRequestPolicies",
    method: "GET",
    path: "/2020-05-31/origin-request-policy",
    requestFields: {
      query: ListOriginRequestPoliciesRequest.mapFields(
        pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListOriginRequestPoliciesRequest,
    output: awsRestXmlPayload(
      "OriginRequestPolicyList",
      "OriginRequestPolicyList",
      ListOriginRequestPoliciesResult.mapFields(
        pick(["OriginRequestPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchOriginRequestPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListPublicKeysRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListPublicKeysRequest,
    output: awsRestXmlPayload(
      "PublicKeyList",
      "PublicKeyList",
      ListPublicKeysResult.mapFields(pick(["PublicKeyList"])),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listRealtimeLogConfigsOperation = () =>
  ({
    name: "ListRealtimeLogConfigs",
    method: "GET",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      query: ListRealtimeLogConfigsRequest.mapFields(
        pick(["MaxItems", "Marker"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListRealtimeLogConfigsRequest,
    output: awsRestXmlPayload(
      "RealtimeLogConfigs",
      "RealtimeLogConfigs",
      ListRealtimeLogConfigsResult.mapFields(pick(["RealtimeLogConfigs"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listResponseHeadersPoliciesOperation = () =>
  ({
    name: "ListResponseHeadersPolicies",
    method: "GET",
    path: "/2020-05-31/response-headers-policy",
    requestFields: {
      query: ListResponseHeadersPoliciesRequest.mapFields(
        pick(["Type", "Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListResponseHeadersPoliciesRequest,
    output: awsRestXmlPayload(
      "ResponseHeadersPolicyList",
      "ResponseHeadersPolicyList",
      ListResponseHeadersPoliciesResult.mapFields(
        pick(["ResponseHeadersPolicyList"]),
      ),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchResponseHeadersPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      query: ListStreamingDistributionsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListStreamingDistributionsRequest,
    output: awsRestXmlPayload(
      "StreamingDistributionList",
      "StreamingDistributionList",
      ListStreamingDistributionsResult.mapFields(
        pick(["StreamingDistributionList"]),
      ),
      false,
    ),
    errors: [cloudFrontErrorInvalidArgument],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: ListTagsForResourceRequest.mapFields(pick(["Resource"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListTagsForResourceRequest,
    output: awsRestXmlPayload(
      "Tags",
      "Tags",
      ListTagsForResourceResult.mapFields(pick(["Tags"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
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
      payload: awsRestXmlRequest(
        ListTrustStoresRequest.mapFields(pick(["Marker", "MaxItems"])),
        ListTrustStoresRequest.xmlFields(["Marker", "MaxItems"]),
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
    input: ListTrustStoresRequest,
    output: awsRestXmlDocument("ListTrustStoresResult", ListTrustStoresResult),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listVpcOriginsOperation = () =>
  ({
    name: "ListVpcOrigins",
    method: "GET",
    path: "/2020-05-31/vpc-origin",
    requestFields: {
      query: ListVpcOriginsRequest.mapFields(pick(["Marker", "MaxItems"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListVpcOriginsRequest,
    output: awsRestXmlPayload(
      "VpcOriginList",
      "VpcOriginList",
      ListVpcOriginsResult.mapFields(pick(["VpcOriginList"])),
      false,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const publishConnectionFunctionOperation = () =>
  ({
    name: "PublishConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function/:Id/publish",
    requestFields: {
      params: PublishConnectionFunctionRequest.mapFields(pick(["Id"])),
      headers: PublishConnectionFunctionRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: PublishConnectionFunctionRequest,
    output: awsRestXmlPayload(
      "ConnectionFunctionSummary",
      "ConnectionFunctionSummary",
      PublishConnectionFunctionResult.mapFields(
        pick(["ConnectionFunctionSummary"]),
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const publishFunctionOperation = () =>
  ({
    name: "PublishFunction",
    method: "POST",
    path: "/2020-05-31/function/:Name/publish",
    requestFields: {
      params: PublishFunctionRequest.mapFields(pick(["Name"])),
      headers: PublishFunctionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: PublishFunctionRequest,
    output: awsRestXmlPayload(
      "FunctionSummary",
      "FunctionSummary",
      PublishFunctionResult.mapFields(pick(["FunctionSummary"])),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/2020-05-31/put-resource-policy",
    requestFields: {
      payload: awsRestXmlRequest(
        PutResourcePolicyRequest.mapFields(
          pick(["ResourceArn", "PolicyDocument"]),
        ),
        PutResourcePolicyRequest.xmlFields(["ResourceArn", "PolicyDocument"]),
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
    input: PutResourcePolicyRequest,
    output: awsRestXmlDocument(
      "PutResourcePolicyResult",
      PutResourcePolicyResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorPreconditionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: TagResourceRequest.mapFields(pick(["Resource"])),
      payload: awsRestXmlRequest(
        TagResourceRequest.mapFields(pick(["Tags"])),
        TagResourceRequest.fields.Tags,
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
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const testConnectionFunctionOperation = () =>
  ({
    name: "TestConnectionFunction",
    method: "POST",
    path: "/2020-05-31/connection-function/:Id/test",
    requestFields: {
      params: TestConnectionFunctionRequest.mapFields(pick(["Id"])),
      headers: TestConnectionFunctionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        TestConnectionFunctionRequest.mapFields(
          pick(["ConnectionObject", "Stage"]),
        ),
        TestConnectionFunctionRequest.xmlFields(["ConnectionObject", "Stage"]),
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
    input: TestConnectionFunctionRequest,
    output: awsRestXmlPayload(
      "ConnectionFunctionTestResult",
      "ConnectionFunctionTestResult",
      TestConnectionFunctionResult.mapFields(
        pick(["ConnectionFunctionTestResult"]),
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const testFunctionOperation = () =>
  ({
    name: "TestFunction",
    method: "POST",
    path: "/2020-05-31/function/:Name/test",
    requestFields: {
      params: TestFunctionRequest.mapFields(pick(["Name"])),
      headers: TestFunctionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        TestFunctionRequest.mapFields(pick(["Stage", "EventObject"])),
        TestFunctionRequest.xmlFields(["Stage", "EventObject"]),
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
    input: TestFunctionRequest,
    output: awsRestXmlPayload(
      "TestResult",
      "TestResult",
      TestFunctionResult.mapFields(pick(["TestResult"])),
      false,
    ),
    errors: [
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorNoSuchFunctionExists,
      cloudFrontErrorTestFunctionFailed,
      cloudFrontErrorUnsupportedOperation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/2020-05-31/tagging",
    requestFields: {
      query: UntagResourceRequest.mapFields(pick(["Resource"])),
      payload: awsRestXmlRequest(
        UntagResourceRequest.mapFields(pick(["TagKeys"])),
        UntagResourceRequest.fields.TagKeys,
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
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidTagging,
      cloudFrontErrorNoSuchResource,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateAnycastIpListOperation = () =>
  ({
    name: "UpdateAnycastIpList",
    method: "PUT",
    path: "/2020-05-31/anycast-ip-list/:Id",
    requestFields: {
      params: UpdateAnycastIpListRequest.mapFields(pick(["Id"])),
      headers: UpdateAnycastIpListRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateAnycastIpListRequest.mapFields(
          pick(["IpAddressType", "IpamCidrConfigs"]),
        ),
        UpdateAnycastIpListRequest.xmlFields([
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
    input: UpdateAnycastIpListRequest,
    output: UpdateAnycastIpListResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "AnycastIpList",
            "AnycastIpList",
            UpdateAnycastIpListResult.mapFields(pick(["AnycastIpList"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateAnycastIpListResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["AnycastIpList"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateCachePolicyOperation = () =>
  ({
    name: "UpdateCachePolicy",
    method: "PUT",
    path: "/2020-05-31/cache-policy/:Id",
    requestFields: {
      params: UpdateCachePolicyRequest.mapFields(pick(["Id"])),
      headers: UpdateCachePolicyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateCachePolicyRequest.mapFields(pick(["CachePolicyConfig"])),
        UpdateCachePolicyRequest.fields.CachePolicyConfig,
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
    input: UpdateCachePolicyRequest,
    output: UpdateCachePolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CachePolicy",
            "CachePolicy",
            UpdateCachePolicyResult.mapFields(pick(["CachePolicy"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateCachePolicyResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CachePolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateCloudFrontOriginAccessIdentityOperation = () =>
  ({
    name: "UpdateCloudFrontOriginAccessIdentity",
    method: "PUT",
    path: "/2020-05-31/origin-access-identity/cloudfront/:Id/config",
    requestFields: {
      params: UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
        pick(["Id"]),
      ),
      headers: UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateCloudFrontOriginAccessIdentityRequest.mapFields(
          pick(["CloudFrontOriginAccessIdentityConfig"]),
        ),
        UpdateCloudFrontOriginAccessIdentityRequest.fields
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
    input: UpdateCloudFrontOriginAccessIdentityRequest,
    output: UpdateCloudFrontOriginAccessIdentityResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CloudFrontOriginAccessIdentity",
            "CloudFrontOriginAccessIdentity",
            UpdateCloudFrontOriginAccessIdentityResult.mapFields(
              pick(["CloudFrontOriginAccessIdentity"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateCloudFrontOriginAccessIdentityResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CloudFrontOriginAccessIdentity"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateConnectionFunctionOperation = () =>
  ({
    name: "UpdateConnectionFunction",
    method: "PUT",
    path: "/2020-05-31/connection-function/:Id",
    requestFields: {
      params: UpdateConnectionFunctionRequest.mapFields(pick(["Id"])),
      headers: UpdateConnectionFunctionRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateConnectionFunctionRequest.mapFields(
          pick(["ConnectionFunctionConfig", "ConnectionFunctionCode"]),
        ),
        UpdateConnectionFunctionRequest.xmlFields([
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
    input: UpdateConnectionFunctionRequest,
    output: UpdateConnectionFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionFunctionSummary",
            "ConnectionFunctionSummary",
            UpdateConnectionFunctionResult.mapFields(
              pick(["ConnectionFunctionSummary"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateConnectionFunctionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionFunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateConnectionGroupOperation = () =>
  ({
    name: "UpdateConnectionGroup",
    method: "PUT",
    path: "/2020-05-31/connection-group/:Id",
    requestFields: {
      params: UpdateConnectionGroupRequest.mapFields(pick(["Id"])),
      headers: UpdateConnectionGroupRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateConnectionGroupRequest.mapFields(
          pick(["Ipv6Enabled", "AnycastIpListId", "ViewerFallback", "Enabled"]),
        ),
        UpdateConnectionGroupRequest.xmlFields([
          "Ipv6Enabled",
          "AnycastIpListId",
          "ViewerFallback",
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
    input: UpdateConnectionGroupRequest,
    output: UpdateConnectionGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ConnectionGroup",
            "ConnectionGroup",
            UpdateConnectionGroupResult.mapFields(pick(["ConnectionGroup"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateConnectionGroupResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ConnectionGroup"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateContinuousDeploymentPolicyOperation = () =>
  ({
    name: "UpdateContinuousDeploymentPolicy",
    method: "PUT",
    path: "/2020-05-31/continuous-deployment-policy/:Id",
    requestFields: {
      params: UpdateContinuousDeploymentPolicyRequest.mapFields(pick(["Id"])),
      headers: UpdateContinuousDeploymentPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateContinuousDeploymentPolicyRequest.mapFields(
          pick(["ContinuousDeploymentPolicyConfig"]),
        ),
        UpdateContinuousDeploymentPolicyRequest.fields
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
    input: UpdateContinuousDeploymentPolicyRequest,
    output: UpdateContinuousDeploymentPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ContinuousDeploymentPolicy",
            "ContinuousDeploymentPolicy",
            UpdateContinuousDeploymentPolicyResult.mapFields(
              pick(["ContinuousDeploymentPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateContinuousDeploymentPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ContinuousDeploymentPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionOperation = () =>
  ({
    name: "UpdateDistribution",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/config",
    requestFields: {
      params: UpdateDistributionRequest.mapFields(pick(["Id"])),
      headers: UpdateDistributionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateDistributionRequest.mapFields(pick(["DistributionConfig"])),
        UpdateDistributionRequest.fields.DistributionConfig,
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
    input: UpdateDistributionRequest,
    output: UpdateDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            UpdateDistributionResult.mapFields(pick(["Distribution"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateDistributionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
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
      cloudFrontErrorEntityLimitExceeded,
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionTenantOperation = () =>
  ({
    name: "UpdateDistributionTenant",
    method: "PUT",
    path: "/2020-05-31/distribution-tenant/:Id",
    requestFields: {
      params: UpdateDistributionTenantRequest.mapFields(pick(["Id"])),
      headers: UpdateDistributionTenantRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateDistributionTenantRequest.mapFields(
          pick([
            "Domains",
            "OnDomainTakeover",
            "Parameters",
            "Customizations",
            "ManagedCertificateRequest",
            "Enabled",
            "DistributionId",
            "ConnectionGroupId",
          ]),
        ),
        UpdateDistributionTenantRequest.xmlFields([
          "Domains",
          "OnDomainTakeover",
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
    input: UpdateDistributionTenantRequest,
    output: UpdateDistributionTenantResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "DistributionTenant",
            "DistributionTenant",
            UpdateDistributionTenantResult.mapFields(
              pick(["DistributionTenant"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateDistributionTenantResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DistributionTenant"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateDistributionWithStagingConfigOperation = () =>
  ({
    name: "UpdateDistributionWithStagingConfig",
    method: "PUT",
    path: "/2020-05-31/distribution/:Id/promote-staging-config",
    requestFields: {
      params: UpdateDistributionWithStagingConfigRequest.mapFields(
        pick(["Id"]),
      ),
      query: UpdateDistributionWithStagingConfigRequest.mapFields(
        pick(["StagingDistributionId"]),
      ),
      headers: UpdateDistributionWithStagingConfigRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: UpdateDistributionWithStagingConfigRequest,
    output: UpdateDistributionWithStagingConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "Distribution",
            "Distribution",
            UpdateDistributionWithStagingConfigResult.mapFields(
              pick(["Distribution"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateDistributionWithStagingConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Distribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateDomainAssociationOperation = () =>
  ({
    name: "UpdateDomainAssociation",
    method: "POST",
    path: "/2020-05-31/domain-association",
    requestFields: {
      headers: UpdateDomainAssociationRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateDomainAssociationRequest.mapFields(
          pick(["TargetResource", "Domain"]),
        ),
        UpdateDomainAssociationRequest.xmlFields(["TargetResource", "Domain"]),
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
    input: UpdateDomainAssociationRequest,
    output: UpdateDomainAssociationResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "UpdateDomainAssociationResult",
            UpdateDomainAssociationResult.xmlFields(["ResourceId", "Domain"]),
          ),
          headers: {
            etag: toCodecStringTree(UpdateDomainAssociationResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ResourceId", "Domain"]),
            headers: renameKeys(value, {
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
      cloudFrontErrorIllegalUpdate,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorInvalidAssociation,
      cloudFrontErrorInvalidIfMatchVersion,
      cloudFrontErrorPreconditionFailed,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateFieldLevelEncryptionConfigOperation = () =>
  ({
    name: "UpdateFieldLevelEncryptionConfig",
    method: "PUT",
    path: "/2020-05-31/field-level-encryption/:Id/config",
    requestFields: {
      params: UpdateFieldLevelEncryptionConfigRequest.mapFields(pick(["Id"])),
      headers: UpdateFieldLevelEncryptionConfigRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateFieldLevelEncryptionConfigRequest.mapFields(
          pick(["FieldLevelEncryptionConfig"]),
        ),
        UpdateFieldLevelEncryptionConfigRequest.fields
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
    input: UpdateFieldLevelEncryptionConfigRequest,
    output: UpdateFieldLevelEncryptionConfigResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryption",
            "FieldLevelEncryption",
            UpdateFieldLevelEncryptionConfigResult.mapFields(
              pick(["FieldLevelEncryption"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateFieldLevelEncryptionConfigResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryption"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateFieldLevelEncryptionProfileOperation = () =>
  ({
    name: "UpdateFieldLevelEncryptionProfile",
    method: "PUT",
    path: "/2020-05-31/field-level-encryption-profile/:Id/config",
    requestFields: {
      params: UpdateFieldLevelEncryptionProfileRequest.mapFields(pick(["Id"])),
      headers: UpdateFieldLevelEncryptionProfileRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateFieldLevelEncryptionProfileRequest.mapFields(
          pick(["FieldLevelEncryptionProfileConfig"]),
        ),
        UpdateFieldLevelEncryptionProfileRequest.fields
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
    input: UpdateFieldLevelEncryptionProfileRequest,
    output: UpdateFieldLevelEncryptionProfileResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FieldLevelEncryptionProfile",
            "FieldLevelEncryptionProfile",
            UpdateFieldLevelEncryptionProfileResult.mapFields(
              pick(["FieldLevelEncryptionProfile"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateFieldLevelEncryptionProfileResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FieldLevelEncryptionProfile"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateFunctionOperation = () =>
  ({
    name: "UpdateFunction",
    method: "PUT",
    path: "/2020-05-31/function/:Name",
    requestFields: {
      params: UpdateFunctionRequest.mapFields(pick(["Name"])),
      headers: UpdateFunctionRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateFunctionRequest.mapFields(
          pick(["FunctionConfig", "FunctionCode"]),
        ),
        UpdateFunctionRequest.xmlFields(["FunctionConfig", "FunctionCode"]),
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
    input: UpdateFunctionRequest,
    output: UpdateFunctionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "FunctionSummary",
            "FunctionSummary",
            UpdateFunctionResult.mapFields(pick(["FunctionSummary"])),
            false,
          ),
          headers: {
            ettag: toCodecStringTree(UpdateFunctionResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                ettag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["FunctionSummary"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateKeyGroupOperation = () =>
  ({
    name: "UpdateKeyGroup",
    method: "PUT",
    path: "/2020-05-31/key-group/:Id",
    requestFields: {
      params: UpdateKeyGroupRequest.mapFields(pick(["Id"])),
      headers: UpdateKeyGroupRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateKeyGroupRequest.mapFields(pick(["KeyGroupConfig"])),
        UpdateKeyGroupRequest.fields.KeyGroupConfig,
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
    input: UpdateKeyGroupRequest,
    output: UpdateKeyGroupResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyGroup",
            "KeyGroup",
            UpdateKeyGroupResult.mapFields(pick(["KeyGroup"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateKeyGroupResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyGroup"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateKeyValueStoreOperation = () =>
  ({
    name: "UpdateKeyValueStore",
    method: "PUT",
    path: "/2020-05-31/key-value-store/:Name",
    requestFields: {
      params: UpdateKeyValueStoreRequest.mapFields(pick(["Name"])),
      headers: UpdateKeyValueStoreRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateKeyValueStoreRequest.mapFields(pick(["Comment"])),
        UpdateKeyValueStoreRequest.xmlFields(["Comment"]),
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
    input: UpdateKeyValueStoreRequest,
    output: UpdateKeyValueStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "KeyValueStore",
            "KeyValueStore",
            UpdateKeyValueStoreResult.mapFields(pick(["KeyValueStore"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateKeyValueStoreResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["KeyValueStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateOriginAccessControlOperation = () =>
  ({
    name: "UpdateOriginAccessControl",
    method: "PUT",
    path: "/2020-05-31/origin-access-control/:Id/config",
    requestFields: {
      params: UpdateOriginAccessControlRequest.mapFields(pick(["Id"])),
      headers: UpdateOriginAccessControlRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateOriginAccessControlRequest.mapFields(
          pick(["OriginAccessControlConfig"]),
        ),
        UpdateOriginAccessControlRequest.fields.OriginAccessControlConfig,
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
    input: UpdateOriginAccessControlRequest,
    output: UpdateOriginAccessControlResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginAccessControl",
            "OriginAccessControl",
            UpdateOriginAccessControlResult.mapFields(
              pick(["OriginAccessControl"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateOriginAccessControlResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginAccessControl"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateOriginRequestPolicyOperation = () =>
  ({
    name: "UpdateOriginRequestPolicy",
    method: "PUT",
    path: "/2020-05-31/origin-request-policy/:Id",
    requestFields: {
      params: UpdateOriginRequestPolicyRequest.mapFields(pick(["Id"])),
      headers: UpdateOriginRequestPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateOriginRequestPolicyRequest.mapFields(
          pick(["OriginRequestPolicyConfig"]),
        ),
        UpdateOriginRequestPolicyRequest.fields.OriginRequestPolicyConfig,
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
    input: UpdateOriginRequestPolicyRequest,
    output: UpdateOriginRequestPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "OriginRequestPolicy",
            "OriginRequestPolicy",
            UpdateOriginRequestPolicyResult.mapFields(
              pick(["OriginRequestPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateOriginRequestPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["OriginRequestPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updatePublicKeyOperation = () =>
  ({
    name: "UpdatePublicKey",
    method: "PUT",
    path: "/2020-05-31/public-key/:Id/config",
    requestFields: {
      params: UpdatePublicKeyRequest.mapFields(pick(["Id"])),
      headers: UpdatePublicKeyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdatePublicKeyRequest.mapFields(pick(["PublicKeyConfig"])),
        UpdatePublicKeyRequest.fields.PublicKeyConfig,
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
    input: UpdatePublicKeyRequest,
    output: UpdatePublicKeyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "PublicKey",
            "PublicKey",
            UpdatePublicKeyResult.mapFields(pick(["PublicKey"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdatePublicKeyResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["PublicKey"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateRealtimeLogConfigOperation = () =>
  ({
    name: "UpdateRealtimeLogConfig",
    method: "PUT",
    path: "/2020-05-31/realtime-log-config",
    requestFields: {
      payload: awsRestXmlRequest(
        UpdateRealtimeLogConfigRequest.mapFields(
          pick(["Fields", "EndPoints", "ARN", "SamplingRate", "Name"]),
        ),
        UpdateRealtimeLogConfigRequest.xmlFields([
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
    input: UpdateRealtimeLogConfigRequest,
    output: awsRestXmlDocument(
      "UpdateRealtimeLogConfigResult",
      UpdateRealtimeLogConfigResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorInvalidArgument,
      cloudFrontErrorNoSuchRealtimeLogConfig,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateResponseHeadersPolicyOperation = () =>
  ({
    name: "UpdateResponseHeadersPolicy",
    method: "PUT",
    path: "/2020-05-31/response-headers-policy/:Id",
    requestFields: {
      params: UpdateResponseHeadersPolicyRequest.mapFields(pick(["Id"])),
      headers: UpdateResponseHeadersPolicyRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateResponseHeadersPolicyRequest.mapFields(
          pick(["ResponseHeadersPolicyConfig"]),
        ),
        UpdateResponseHeadersPolicyRequest.fields.ResponseHeadersPolicyConfig,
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
    input: UpdateResponseHeadersPolicyRequest,
    output: UpdateResponseHeadersPolicyResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "ResponseHeadersPolicy",
            "ResponseHeadersPolicy",
            UpdateResponseHeadersPolicyResult.mapFields(
              pick(["ResponseHeadersPolicy"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateResponseHeadersPolicyResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ResponseHeadersPolicy"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateStreamingDistributionOperation = () =>
  ({
    name: "UpdateStreamingDistribution",
    method: "PUT",
    path: "/2020-05-31/streaming-distribution/:Id/config",
    requestFields: {
      params: UpdateStreamingDistributionRequest.mapFields(pick(["Id"])),
      headers: UpdateStreamingDistributionRequest.mapFields(
        pick(["IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateStreamingDistributionRequest.mapFields(
          pick(["StreamingDistributionConfig"]),
        ),
        UpdateStreamingDistributionRequest.fields.StreamingDistributionConfig,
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
    input: UpdateStreamingDistributionRequest,
    output: UpdateStreamingDistributionResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "StreamingDistribution",
            "StreamingDistribution",
            UpdateStreamingDistributionResult.mapFields(
              pick(["StreamingDistribution"]),
            ),
            false,
          ),
          headers: {
            etag: toCodecStringTree(
              UpdateStreamingDistributionResult.fields.ETag,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["StreamingDistribution"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrustStoreOperation = () =>
  ({
    name: "UpdateTrustStore",
    method: "PUT",
    path: "/2020-05-31/trust-store/:Id",
    requestFields: {
      params: UpdateTrustStoreRequest.mapFields(pick(["Id"])),
      headers: UpdateTrustStoreRequest.mapFields(
        pick(["UseClientCertificateOCSPEndpoint", "IfMatch"]),
      ).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateTrustStoreRequest.mapFields(pick(["CaCertificatesBundleSource"])),
        UpdateTrustStoreRequest.fields.CaCertificatesBundleSource,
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
    input: UpdateTrustStoreRequest,
    output: UpdateTrustStoreResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "TrustStore",
            "TrustStore",
            UpdateTrustStoreResult.mapFields(pick(["TrustStore"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateTrustStoreResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrustStore"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateVpcOriginOperation = () =>
  ({
    name: "UpdateVpcOrigin",
    method: "PUT",
    path: "/2020-05-31/vpc-origin/:Id",
    requestFields: {
      params: UpdateVpcOriginRequest.mapFields(pick(["Id"])),
      headers: UpdateVpcOriginRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateVpcOriginRequest.mapFields(pick(["VpcOriginEndpointConfig"])),
        UpdateVpcOriginRequest.fields.VpcOriginEndpointConfig,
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
    input: UpdateVpcOriginRequest,
    output: UpdateVpcOriginResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "VpcOrigin",
            "VpcOrigin",
            UpdateVpcOriginResult.mapFields(pick(["VpcOrigin"])),
            false,
          ),
          headers: {
            etag: toCodecStringTree(UpdateVpcOriginResult.fields.ETag),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                etag: "ETag",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["VpcOrigin"]),
            headers: renameKeys(value, {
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
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const verifyDnsConfigurationOperation = () =>
  ({
    name: "VerifyDnsConfiguration",
    method: "POST",
    path: "/2020-05-31/verify-dns-configuration",
    requestFields: {
      payload: awsRestXmlRequest(
        VerifyDnsConfigurationRequest.mapFields(pick(["Identifier", "Domain"])),
        VerifyDnsConfigurationRequest.xmlFields(["Identifier", "Domain"]),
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
    input: VerifyDnsConfigurationRequest,
    output: awsRestXmlDocument(
      "VerifyDnsConfigurationResult",
      VerifyDnsConfigurationResult,
    ),
    errors: [
      cloudFrontErrorAccessDenied,
      cloudFrontErrorEntityNotFound,
      cloudFrontErrorInvalidArgument,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

/** The AssociateAlias API operation only supports standard distributions. To move domains between distribution tenants and/or standard distributions, we recommend that you use the UpdateDomainAssociation API operation instead. Success means AWS accepted the request. */
export const makeAssociateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(associateAliasOperation()),
  );

/** Associates the WAF web ACL with a distribution tenant. */
export const makeAssociateDistributionTenantWebACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      associateDistributionTenantWebACLOperation(),
    ),
  );

/** Associates the WAF web ACL with a distribution. */
export const makeAssociateDistributionWebACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      associateDistributionWebACLOperation(),
    ),
  );

/** Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow. */
export const makeCopyDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(copyDistributionOperation()),
  );

/** Creates an Anycast static IP list. */
export const makeCreateAnycastIpList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createAnycastIpListOperation()),
  );

/** Creates a cache policy. */
export const makeCreateCachePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createCachePolicyOperation()),
  );

/** Creates a new origin access identity. If you're using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see Serving Private Content through CloudFront in the Amazon CloudFront Developer Guide. */
export const makeCreateCloudFrontOriginAccessIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Creates a connection function. */
export const makeCreateConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createConnectionFunctionOperation()),
  );

/** Creates a connection group. */
export const makeCreateConnectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createConnectionGroupOperation()),
  );

/** Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions. */
export const makeCreateContinuousDeploymentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createContinuousDeploymentPolicyOperation(),
    ),
  );

/** Creates a CloudFront distribution. */
export const makeCreateDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionOperation()),
  );

/** Creates a distribution tenant. */
export const makeCreateDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionTenantOperation()),
  );

/** Create a new distribution with tags. This API operation requires the following IAM permissions: */
export const makeCreateDistributionWithTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createDistributionWithTagsOperation()),
  );

/** Create a new field-level encryption configuration. */
export const makeCreateFieldLevelEncryptionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Create a field-level encryption profile. */
export const makeCreateFieldLevelEncryptionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Creates a CloudFront function. */
export const makeCreateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createFunctionOperation()),
  );

/** Create a new invalidation. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
export const makeCreateInvalidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createInvalidationOperation()),
  );

/** Creates an invalidation for a distribution tenant. For more information, see Invalidating files in the Amazon CloudFront Developer Guide. */
export const makeCreateInvalidationForDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createInvalidationForDistributionTenantOperation(),
    ),
  );

/** Creates a key group that you can use with CloudFront signed URLs and signed cookies. */
export const makeCreateKeyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createKeyGroupOperation()),
  );

/** Specifies the key value store resource to add to your account. In your account, the key value store names must be unique. You can also import key value store data in JSON format from an S3 bucket by providing a valid ImportSource that you own. */
export const makeCreateKeyValueStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createKeyValueStoreOperation()),
  );

/** Enables or disables additional Amazon CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost. */
export const makeCreateMonitoringSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createMonitoringSubscriptionOperation(),
    ),
  );

/** Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin. */
export const makeCreateOriginAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createOriginAccessControlOperation()),
  );

/** Creates an origin request policy. */
export const makeCreateOriginRequestPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createOriginRequestPolicyOperation()),
  );

/** Uploads a public key to CloudFront that you can use with signed URLs and signed cookies, or with field-level encryption. */
export const makeCreatePublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createPublicKeyOperation()),
  );

/** Creates a real-time log configuration. */
export const makeCreateRealtimeLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createRealtimeLogConfigOperation()),
  );

/** Creates a response headers policy. */
export const makeCreateResponseHeadersPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createResponseHeadersPolicyOperation(),
    ),
  );

/** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
export const makeCreateStreamingDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createStreamingDistributionOperation(),
    ),
  );

/** This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, read the announcement on the Amazon CloudFront discussion forum. */
export const makeCreateStreamingDistributionWithTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      createStreamingDistributionWithTagsOperation(),
    ),
  );

/** Creates a trust store. */
export const makeCreateTrustStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createTrustStoreOperation()),
  );

/** Create an Amazon CloudFront VPC origin. */
export const makeCreateVpcOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(createVpcOriginOperation()),
  );

/** Deletes an Anycast static IP list. Success means AWS accepted the request. */
export const makeDeleteAnycastIpList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteAnycastIpListOperation()),
  );

/** Deletes a cache policy. Success means AWS accepted the request. */
export const makeDeleteCachePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteCachePolicyOperation()),
  );

/** Delete an origin access identity. Success means AWS accepted the request. */
export const makeDeleteCloudFrontOriginAccessIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Deletes a connection function. Success means AWS accepted the request. */
export const makeDeleteConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteConnectionFunctionOperation()),
  );

/** Deletes a connection group. Success means AWS accepted the request. */
export const makeDeleteConnectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteConnectionGroupOperation()),
  );

/** Deletes a continuous deployment policy. Success means AWS accepted the request. */
export const makeDeleteContinuousDeploymentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteContinuousDeploymentPolicyOperation(),
    ),
  );

/** Delete a distribution. Success means AWS accepted the request. */
export const makeDeleteDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteDistributionOperation()),
  );

/** Deletes a distribution tenant. If you use this API operation to delete a distribution tenant that is currently enabled, the request will fail. Success means AWS accepted the request. */
export const makeDeleteDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteDistributionTenantOperation()),
  );

/** Remove a field-level encryption configuration. Success means AWS accepted the request. */
export const makeDeleteFieldLevelEncryptionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Remove a field-level encryption profile. Success means AWS accepted the request. */
export const makeDeleteFieldLevelEncryptionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Deletes a CloudFront function. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteFunctionOperation()),
  );

/** Deletes a key group. Success means AWS accepted the request. */
export const makeDeleteKeyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteKeyGroupOperation()),
  );

/** Specifies the key value store to delete. Success means AWS accepted the request. */
export const makeDeleteKeyValueStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteKeyValueStoreOperation()),
  );

/** Disables additional CloudWatch metrics for the specified CloudFront distribution. */
export const makeDeleteMonitoringSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteMonitoringSubscriptionOperation(),
    ),
  );

/** Deletes a CloudFront origin access control. Success means AWS accepted the request. */
export const makeDeleteOriginAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteOriginAccessControlOperation()),
  );

/** Deletes an origin request policy. Success means AWS accepted the request. */
export const makeDeleteOriginRequestPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteOriginRequestPolicyOperation()),
  );

/** Remove a public key you previously added to CloudFront. Success means AWS accepted the request. */
export const makeDeletePublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deletePublicKeyOperation()),
  );

/** Deletes a real-time log configuration. Success means AWS accepted the request. */
export const makeDeleteRealtimeLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteRealtimeLogConfigOperation()),
  );

/** Deletes the resource policy attached to the CloudFront resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteResourcePolicyOperation()),
  );

/** Deletes a response headers policy. Success means AWS accepted the request. */
export const makeDeleteResponseHeadersPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteResponseHeadersPolicyOperation(),
    ),
  );

/** Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps. Success means AWS accepted the request. */
export const makeDeleteStreamingDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      deleteStreamingDistributionOperation(),
    ),
  );

/** Deletes a trust store. Success means AWS accepted the request. */
export const makeDeleteTrustStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteTrustStoreOperation()),
  );

/** Delete an Amazon CloudFront VPC origin. */
export const makeDeleteVpcOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(deleteVpcOriginOperation()),
  );

/** Describes a connection function. */
export const makeDescribeConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeConnectionFunctionOperation()),
  );

/** Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use GetFunction. */
export const makeDescribeFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeFunctionOperation()),
  );

/** Specifies the key value store and its configuration. */
export const makeDescribeKeyValueStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(describeKeyValueStoreOperation()),
  );

/** Disassociates a distribution tenant from the WAF web ACL. */
export const makeDisassociateDistributionTenantWebACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      disassociateDistributionTenantWebACLOperation(),
    ),
  );

/** Disassociates a distribution from the WAF web ACL. */
export const makeDisassociateDistributionWebACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      disassociateDistributionWebACLOperation(),
    ),
  );

/** Gets an Anycast static IP list. */
export const makeGetAnycastIpList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getAnycastIpListOperation()),
  );

/** Gets a cache policy, including the following metadata: */
export const makeGetCachePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getCachePolicyOperation()),
  );

/** Gets a cache policy configuration. */
export const makeGetCachePolicyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getCachePolicyConfigOperation()),
  );

/** Get the information about an origin access identity. */
export const makeGetCloudFrontOriginAccessIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Get the configuration information about an origin access identity. */
export const makeGetCloudFrontOriginAccessIdentityConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getCloudFrontOriginAccessIdentityConfigOperation(),
    ),
  );

/** Gets a connection function. */
export const makeGetConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getConnectionFunctionOperation()),
  );

/** Gets information about a connection group. */
export const makeGetConnectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getConnectionGroupOperation()),
  );

/** Gets information about a connection group by using the endpoint that you specify. */
export const makeGetConnectionGroupByRoutingEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getConnectionGroupByRoutingEndpointOperation(),
    ),
  );

/** Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
export const makeGetContinuousDeploymentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getContinuousDeploymentPolicyOperation(),
    ),
  );

/** Gets configuration information about a continuous deployment policy. */
export const makeGetContinuousDeploymentPolicyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getContinuousDeploymentPolicyConfigOperation(),
    ),
  );

/** Get the information about a distribution. */
export const makeGetDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionOperation()),
  );

/** Get the configuration information about a distribution. */
export const makeGetDistributionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionConfigOperation()),
  );

/** Gets information about a distribution tenant. */
export const makeGetDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getDistributionTenantOperation()),
  );

/** Gets information about a distribution tenant by the associated domain. */
export const makeGetDistributionTenantByDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getDistributionTenantByDomainOperation(),
    ),
  );

/** Get the field-level encryption configuration information. */
export const makeGetFieldLevelEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getFieldLevelEncryptionOperation()),
  );

/** Get the field-level encryption configuration information. */
export const makeGetFieldLevelEncryptionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Get the field-level encryption profile information. */
export const makeGetFieldLevelEncryptionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Get the field-level encryption profile configuration information. */
export const makeGetFieldLevelEncryptionProfileConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getFieldLevelEncryptionProfileConfigOperation(),
    ),
  );

/** Gets the code of a CloudFront function. To get configuration information and metadata about a function, use DescribeFunction. */
export const makeGetFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getFunctionOperation()),
  );

/** Get the information about an invalidation. */
export const makeGetInvalidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getInvalidationOperation()),
  );

/** Gets information about a specific invalidation for a distribution tenant. */
export const makeGetInvalidationForDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getInvalidationForDistributionTenantOperation(),
    ),
  );

/** Gets a key group, including the date and time when the key group was last modified. */
export const makeGetKeyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getKeyGroupOperation()),
  );

/** Gets a key group configuration. */
export const makeGetKeyGroupConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getKeyGroupConfigOperation()),
  );

/** Gets details about the CloudFront managed ACM certificate. */
export const makeGetManagedCertificateDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getManagedCertificateDetailsOperation(),
    ),
  );

/** Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution. */
export const makeGetMonitoringSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getMonitoringSubscriptionOperation()),
  );

/** Gets a CloudFront origin access control, including its unique identifier. */
export const makeGetOriginAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getOriginAccessControlOperation()),
  );

/** Gets a CloudFront origin access control configuration. */
export const makeGetOriginAccessControlConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getOriginAccessControlConfigOperation(),
    ),
  );

/** Gets an origin request policy, including the following metadata: */
export const makeGetOriginRequestPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getOriginRequestPolicyOperation()),
  );

/** Gets an origin request policy configuration. */
export const makeGetOriginRequestPolicyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getOriginRequestPolicyConfigOperation(),
    ),
  );

/** Gets a public key. */
export const makeGetPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getPublicKeyOperation()),
  );

/** Gets a public key configuration. */
export const makeGetPublicKeyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getPublicKeyConfigOperation()),
  );

/** Gets a real-time log configuration. */
export const makeGetRealtimeLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getRealtimeLogConfigOperation()),
  );

/** Retrieves the resource policy for the specified CloudFront resource that you own and have shared. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getResourcePolicyOperation()),
  );

/** Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified). */
export const makeGetResponseHeadersPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getResponseHeadersPolicyOperation()),
  );

/** Gets a response headers policy configuration. */
export const makeGetResponseHeadersPolicyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getResponseHeadersPolicyConfigOperation(),
    ),
  );

/** Gets information about a specified RTMP distribution, including the distribution configuration. */
export const makeGetStreamingDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getStreamingDistributionOperation()),
  );

/** Get the configuration information about a streaming distribution. */
export const makeGetStreamingDistributionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      getStreamingDistributionConfigOperation(),
    ),
  );

/** Gets a trust store. */
export const makeGetTrustStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getTrustStoreOperation()),
  );

/** Get the details of an Amazon CloudFront VPC origin. */
export const makeGetVpcOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(getVpcOriginOperation()),
  );

/** Lists your Anycast static IP lists. */
export const makeListAnycastIpLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listAnycastIpListsOperation()),
  );

/** Gets a list of cache policies. */
export const makeListCachePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listCachePoliciesOperation()),
  );

/** Lists origin access identities. This call returns one page. Use listCloudFrontOriginAccessIdentitiesPages to read subsequent pages. */
export const makeListCloudFrontOriginAccessIdentities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listCloudFrontOriginAccessIdentitiesOperation(),
    ),
  );

/** The ListConflictingAliases API operation only supports standard distributions. To list domain conflicts for both standard distributions and distribution tenants, we recommend that you use the ListDomainConflicts API operation instead. */
export const makeListConflictingAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConflictingAliasesOperation()),
  );

/** Lists connection functions. This call returns one page. Use listConnectionFunctionsPages to read subsequent pages. */
export const makeListConnectionFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConnectionFunctionsOperation()),
  );

/** Lists the connection groups in your Amazon Web Services account. This call returns one page. Use listConnectionGroupsPages to read subsequent pages. */
export const makeListConnectionGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listConnectionGroupsOperation()),
  );

/** Gets a list of the continuous deployment policies in your Amazon Web Services account. */
export const makeListContinuousDeploymentPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listContinuousDeploymentPoliciesOperation(),
    ),
  );

/** Lists the distribution tenants in your Amazon Web Services account. This call returns one page. Use listDistributionTenantsPages to read subsequent pages. */
export const makeListDistributionTenants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDistributionTenantsOperation()),
  );

/** Lists distribution tenants by the customization that you specify. This call returns one page. Use listDistributionTenantsByCustomizationPages to read subsequent pages. */
export const makeListDistributionTenantsByCustomization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionTenantsByCustomizationOperation(),
    ),
  );

/** List CloudFront distributions. This call returns one page. Use listDistributionsPages to read subsequent pages. */
export const makeListDistributions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDistributionsOperation()),
  );

/** Lists the distributions in your account that are associated with the specified AnycastIpListId. */
export const makeListDistributionsByAnycastIpListId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByAnycastIpListIdOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy. */
export const makeListDistributionsByCachePolicyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByCachePolicyIdOperation(),
    ),
  );

/** Lists distributions by connection function. This call returns one page. Use listDistributionsByConnectionFunctionPages to read subsequent pages. */
export const makeListDistributionsByConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByConnectionFunctionOperation(),
    ),
  );

/** Lists the distributions by the connection mode that you specify. This call returns one page. Use listDistributionsByConnectionModePages to read subsequent pages. */
export const makeListDistributionsByConnectionMode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByConnectionModeOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group. */
export const makeListDistributionsByKeyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByKeyGroupOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy. */
export const makeListDistributionsByOriginRequestPolicyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByOriginRequestPolicyIdOperation(),
    ),
  );

/** Lists the CloudFront distributions that are associated with the specified resource that you own. */
export const makeListDistributionsByOwnedResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByOwnedResourceOperation(),
    ),
  );

/** Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration. */
export const makeListDistributionsByRealtimeLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByRealtimeLogConfigOperation(),
    ),
  );

/** Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy. */
export const makeListDistributionsByResponseHeadersPolicyId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByResponseHeadersPolicyIdOperation(),
    ),
  );

/** Lists distributions by trust store. This call returns one page. Use listDistributionsByTrustStorePages to read subsequent pages. */
export const makeListDistributionsByTrustStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByTrustStoreOperation(),
    ),
  );

/** List CloudFront distributions by their VPC origin ID. */
export const makeListDistributionsByVpcOriginId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByVpcOriginIdOperation(),
    ),
  );

/** List the distributions that are associated with a specified WAF web ACL. */
export const makeListDistributionsByWebACLId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listDistributionsByWebACLIdOperation(),
    ),
  );

/** We recommend that you use the ListDomainConflicts API operation to check for domain conflicts, as it supports both standard distributions and distribution tenants. ListConflictingAliases performs similar checks but only supports standard distributions. This call returns one page. Use listDomainConflictsPages to read subsequent pages. */
export const makeListDomainConflicts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listDomainConflictsOperation()),
  );

/** List all field-level encryption configurations that have been created in CloudFront for this account. */
export const makeListFieldLevelEncryptionConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listFieldLevelEncryptionConfigsOperation(),
    ),
  );

/** Request a list of field-level encryption profiles that have been created in CloudFront for this account. */
export const makeListFieldLevelEncryptionProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listFieldLevelEncryptionProfilesOperation(),
    ),
  );

/** Gets a list of all CloudFront functions in your Amazon Web Services account. */
export const makeListFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listFunctionsOperation()),
  );

/** Lists invalidation batches. This call returns one page. Use listInvalidationsPages to read subsequent pages. */
export const makeListInvalidations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listInvalidationsOperation()),
  );

/** Lists the invalidations for a distribution tenant. This call returns one page. Use listInvalidationsForDistributionTenantPages to read subsequent pages. */
export const makeListInvalidationsForDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listInvalidationsForDistributionTenantOperation(),
    ),
  );

/** Gets a list of key groups. */
export const makeListKeyGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listKeyGroupsOperation()),
  );

/** Specifies the key value stores to list. This call returns one page. Use listKeyValueStoresPages to read subsequent pages. */
export const makeListKeyValueStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listKeyValueStoresOperation()),
  );

/** Gets the list of CloudFront origin access controls (OACs) in this Amazon Web Services account. This call returns one page. Use listOriginAccessControlsPages to read subsequent pages. */
export const makeListOriginAccessControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listOriginAccessControlsOperation()),
  );

/** Gets a list of origin request policies. */
export const makeListOriginRequestPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listOriginRequestPoliciesOperation()),
  );

/** List all public keys that have been added to CloudFront for this account. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
export const makeListPublicKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listPublicKeysOperation()),
  );

/** Gets a list of real-time log configurations. */
export const makeListRealtimeLogConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listRealtimeLogConfigsOperation()),
  );

/** Gets a list of response headers policies. */
export const makeListResponseHeadersPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      listResponseHeadersPoliciesOperation(),
    ),
  );

/** List streaming distributions. This call returns one page. Use listStreamingDistributionsPages to read subsequent pages. */
export const makeListStreamingDistributions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listStreamingDistributionsOperation()),
  );

/** List tags for a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listTagsForResourceOperation()),
  );

/** Lists trust stores. This call returns one page. Use listTrustStoresPages to read subsequent pages. */
export const makeListTrustStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listTrustStoresOperation()),
  );

/** List the CloudFront VPC origins in your account. */
export const makeListVpcOrigins = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(listVpcOriginsOperation()),
  );

/** Publishes a connection function. */
export const makePublishConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(publishConnectionFunctionOperation()),
  );

/** Publishes a CloudFront function by copying the function code from the DEVELOPMENT stage to LIVE. This automatically updates all cache behaviors that are using this function to use the newly published copy in the LIVE stage. */
export const makePublishFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(publishFunctionOperation()),
  );

/** Creates a resource control policy for a given CloudFront resource. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(putResourcePolicyOperation()),
  );

/** Add tags to a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(tagResourceOperation()),
  );

/** Tests a connection function. */
export const makeTestConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(testConnectionFunctionOperation()),
  );

/** Tests a CloudFront function. */
export const makeTestFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(testFunctionOperation()),
  );

/** Remove tags from a CloudFront resource. For more information, see Tagging a distribution in the Amazon CloudFront Developer Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(untagResourceOperation()),
  );

/** Updates an Anycast static IP list. */
export const makeUpdateAnycastIpList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateAnycastIpListOperation()),
  );

/** Updates a cache policy configuration. */
export const makeUpdateCachePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateCachePolicyOperation()),
  );

/** Update an origin access identity. */
export const makeUpdateCloudFrontOriginAccessIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateCloudFrontOriginAccessIdentityOperation(),
    ),
  );

/** Updates a connection function. */
export const makeUpdateConnectionFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateConnectionFunctionOperation()),
  );

/** Updates a connection group. */
export const makeUpdateConnectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateConnectionGroupOperation()),
  );

/** Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to. */
export const makeUpdateContinuousDeploymentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateContinuousDeploymentPolicyOperation(),
    ),
  );

/** Updates the configuration for a CloudFront distribution. */
export const makeUpdateDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDistributionOperation()),
  );

/** Updates a distribution tenant. */
export const makeUpdateDistributionTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDistributionTenantOperation()),
  );

/** Copies the staging distribution's configuration to its corresponding primary distribution. The primary distribution retains its Aliases (also known as alternate domain names or CNAMEs) and ContinuousDeploymentPolicyId value, but otherwise its configuration is overwritten to match the staging distribution. */
export const makeUpdateDistributionWithStagingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateDistributionWithStagingConfigOperation(),
    ),
  );

/** We recommend that you use the UpdateDomainAssociation API operation to move a domain association, as it supports both standard distributions and distribution tenants. AssociateAlias performs similar checks but only supports standard distributions. */
export const makeUpdateDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateDomainAssociationOperation()),
  );

/** Update a field-level encryption configuration. */
export const makeUpdateFieldLevelEncryptionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateFieldLevelEncryptionConfigOperation(),
    ),
  );

/** Update a field-level encryption profile. */
export const makeUpdateFieldLevelEncryptionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateFieldLevelEncryptionProfileOperation(),
    ),
  );

/** Updates a CloudFront function. */
export const makeUpdateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateFunctionOperation()),
  );

/** Updates a key group. */
export const makeUpdateKeyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateKeyGroupOperation()),
  );

/** Specifies the key value store to update. */
export const makeUpdateKeyValueStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateKeyValueStoreOperation()),
  );

/** Updates a CloudFront origin access control. */
export const makeUpdateOriginAccessControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateOriginAccessControlOperation()),
  );

/** Updates an origin request policy configuration. */
export const makeUpdateOriginRequestPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateOriginRequestPolicyOperation()),
  );

/** Update public key information. Note that the only value you can change is the comment. */
export const makeUpdatePublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updatePublicKeyOperation()),
  );

/** Updates a real-time log configuration. */
export const makeUpdateRealtimeLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateRealtimeLogConfigOperation()),
  );

/** Updates a response headers policy. */
export const makeUpdateResponseHeadersPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateResponseHeadersPolicyOperation(),
    ),
  );

/** Update a streaming distribution. */
export const makeUpdateStreamingDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(
      updateStreamingDistributionOperation(),
    ),
  );

/** Updates a trust store. */
export const makeUpdateTrustStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateTrustStoreOperation()),
  );

/** Update an Amazon CloudFront VPC origin in your account. */
export const makeUpdateVpcOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(updateVpcOriginOperation()),
  );

/** Verify the DNS configuration for your domain names. This API operation checks whether your domain name points to the correct routing endpoint of the connection group, such as d111111abcdef8.cloudfront.net. You can use this API operation to troubleshoot and resolve DNS configuration issues. */
export const makeVerifyDnsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontService)(verifyDnsConfigurationOperation()),
  );

/** The makeCloudFrontClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFrontClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listDomainConflictsOperationDefinition = listDomainConflictsOperation();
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
    createRealtimeLogConfig: bindOperation(createRealtimeLogConfigOperation()),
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
    deleteRealtimeLogConfig: bindOperation(deleteRealtimeLogConfigOperation()),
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
    getFieldLevelEncryption: bindOperation(getFieldLevelEncryptionOperation()),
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
    listDomainConflicts: bindOperation(listDomainConflictsOperationDefinition),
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
    updateDomainAssociation: bindOperation(updateDomainAssociationOperation()),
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
    updateRealtimeLogConfig: bindOperation(updateRealtimeLogConfigOperation()),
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
    listPublicKeysPages: bindOperationPages(listPublicKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamingDistributionsPages: bindOperationPages(
      listStreamingDistributionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrustStoresPages: bindOperationPages(
      listTrustStoresOperationDefinition,
    ),
  };
});
