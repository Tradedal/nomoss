import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptSharedDirectoryRequest as Schemas_AcceptSharedDirectoryRequest,
  AcceptSharedDirectoryResult as Schemas_AcceptSharedDirectoryResult,
  AccessDeniedException as Schemas_AccessDeniedException,
  ADAssessmentLimitExceededException as Schemas_ADAssessmentLimitExceededException,
  AddIpRoutesRequest as Schemas_AddIpRoutesRequest,
  AddRegionRequest as Schemas_AddRegionRequest,
  AddTagsToResourceRequest as Schemas_AddTagsToResourceRequest,
  AuthenticationFailedException as Schemas_AuthenticationFailedException,
  CancelSchemaExtensionRequest as Schemas_CancelSchemaExtensionRequest,
  CertificateAlreadyExistsException as Schemas_CertificateAlreadyExistsException,
  CertificateDoesNotExistException as Schemas_CertificateDoesNotExistException,
  CertificateInUseException as Schemas_CertificateInUseException,
  CertificateLimitExceededException as Schemas_CertificateLimitExceededException,
  ClientException as Schemas_ClientException,
  ConnectDirectoryRequest as Schemas_ConnectDirectoryRequest,
  ConnectDirectoryResult as Schemas_ConnectDirectoryResult,
  CreateAliasRequest as Schemas_CreateAliasRequest,
  CreateAliasResult as Schemas_CreateAliasResult,
  CreateComputerRequest as Schemas_CreateComputerRequest,
  CreateComputerResult as Schemas_CreateComputerResult,
  CreateConditionalForwarderRequest as Schemas_CreateConditionalForwarderRequest,
  CreateDirectoryRequest as Schemas_CreateDirectoryRequest,
  CreateDirectoryResult as Schemas_CreateDirectoryResult,
  CreateHybridADRequest as Schemas_CreateHybridADRequest,
  CreateHybridADResult as Schemas_CreateHybridADResult,
  CreateLogSubscriptionRequest as Schemas_CreateLogSubscriptionRequest,
  CreateMicrosoftADRequest as Schemas_CreateMicrosoftADRequest,
  CreateMicrosoftADResult as Schemas_CreateMicrosoftADResult,
  CreateSnapshotRequest as Schemas_CreateSnapshotRequest,
  CreateSnapshotResult as Schemas_CreateSnapshotResult,
  CreateTrustRequest as Schemas_CreateTrustRequest,
  CreateTrustResult as Schemas_CreateTrustResult,
  DeleteADAssessmentRequest as Schemas_DeleteADAssessmentRequest,
  DeleteADAssessmentResult as Schemas_DeleteADAssessmentResult,
  DeleteConditionalForwarderRequest as Schemas_DeleteConditionalForwarderRequest,
  DeleteDirectoryRequest as Schemas_DeleteDirectoryRequest,
  DeleteDirectoryResult as Schemas_DeleteDirectoryResult,
  DeleteLogSubscriptionRequest as Schemas_DeleteLogSubscriptionRequest,
  DeleteSnapshotRequest as Schemas_DeleteSnapshotRequest,
  DeleteSnapshotResult as Schemas_DeleteSnapshotResult,
  DeleteTrustRequest as Schemas_DeleteTrustRequest,
  DeleteTrustResult as Schemas_DeleteTrustResult,
  DeregisterCertificateRequest as Schemas_DeregisterCertificateRequest,
  DeregisterEventTopicRequest as Schemas_DeregisterEventTopicRequest,
  DescribeADAssessmentRequest as Schemas_DescribeADAssessmentRequest,
  DescribeADAssessmentResult as Schemas_DescribeADAssessmentResult,
  DescribeCAEnrollmentPolicyRequest as Schemas_DescribeCAEnrollmentPolicyRequest,
  DescribeCAEnrollmentPolicyResult as Schemas_DescribeCAEnrollmentPolicyResult,
  DescribeCertificateRequest as Schemas_DescribeCertificateRequest,
  DescribeCertificateResult as Schemas_DescribeCertificateResult,
  DescribeClientAuthenticationSettingsRequest as Schemas_DescribeClientAuthenticationSettingsRequest,
  DescribeClientAuthenticationSettingsResult as Schemas_DescribeClientAuthenticationSettingsResult,
  DescribeConditionalForwardersRequest as Schemas_DescribeConditionalForwardersRequest,
  DescribeConditionalForwardersResult as Schemas_DescribeConditionalForwardersResult,
  DescribeDirectoriesRequest as Schemas_DescribeDirectoriesRequest,
  DescribeDirectoriesResult as Schemas_DescribeDirectoriesResult,
  DescribeDirectoryDataAccessRequest as Schemas_DescribeDirectoryDataAccessRequest,
  DescribeDirectoryDataAccessResult as Schemas_DescribeDirectoryDataAccessResult,
  DescribeDomainControllersRequest as Schemas_DescribeDomainControllersRequest,
  DescribeDomainControllersResult as Schemas_DescribeDomainControllersResult,
  DescribeEventTopicsRequest as Schemas_DescribeEventTopicsRequest,
  DescribeEventTopicsResult as Schemas_DescribeEventTopicsResult,
  DescribeHybridADUpdateRequest as Schemas_DescribeHybridADUpdateRequest,
  DescribeHybridADUpdateResult as Schemas_DescribeHybridADUpdateResult,
  DescribeLDAPSSettingsRequest as Schemas_DescribeLDAPSSettingsRequest,
  DescribeLDAPSSettingsResult as Schemas_DescribeLDAPSSettingsResult,
  DescribeRegionsRequest as Schemas_DescribeRegionsRequest,
  DescribeRegionsResult as Schemas_DescribeRegionsResult,
  DescribeSettingsRequest as Schemas_DescribeSettingsRequest,
  DescribeSettingsResult as Schemas_DescribeSettingsResult,
  DescribeSharedDirectoriesRequest as Schemas_DescribeSharedDirectoriesRequest,
  DescribeSharedDirectoriesResult as Schemas_DescribeSharedDirectoriesResult,
  DescribeSnapshotsRequest as Schemas_DescribeSnapshotsRequest,
  DescribeSnapshotsResult as Schemas_DescribeSnapshotsResult,
  DescribeTrustsRequest as Schemas_DescribeTrustsRequest,
  DescribeTrustsResult as Schemas_DescribeTrustsResult,
  DescribeUpdateDirectoryRequest as Schemas_DescribeUpdateDirectoryRequest,
  DescribeUpdateDirectoryResult as Schemas_DescribeUpdateDirectoryResult,
  DirectoryAlreadyInRegionException as Schemas_DirectoryAlreadyInRegionException,
  DirectoryAlreadySharedException as Schemas_DirectoryAlreadySharedException,
  DirectoryDoesNotExistException as Schemas_DirectoryDoesNotExistException,
  DirectoryInDesiredStateException as Schemas_DirectoryInDesiredStateException,
  DirectoryLimitExceededException as Schemas_DirectoryLimitExceededException,
  DirectoryNotSharedException as Schemas_DirectoryNotSharedException,
  DirectoryUnavailableException as Schemas_DirectoryUnavailableException,
  DisableAlreadyInProgressException as Schemas_DisableAlreadyInProgressException,
  DisableCAEnrollmentPolicyRequest as Schemas_DisableCAEnrollmentPolicyRequest,
  DisableClientAuthenticationRequest as Schemas_DisableClientAuthenticationRequest,
  DisableDirectoryDataAccessRequest as Schemas_DisableDirectoryDataAccessRequest,
  DisableLDAPSRequest as Schemas_DisableLDAPSRequest,
  DisableRadiusRequest as Schemas_DisableRadiusRequest,
  DisableSsoRequest as Schemas_DisableSsoRequest,
  DomainControllerLimitExceededException as Schemas_DomainControllerLimitExceededException,
  EnableAlreadyInProgressException as Schemas_EnableAlreadyInProgressException,
  EnableCAEnrollmentPolicyRequest as Schemas_EnableCAEnrollmentPolicyRequest,
  EnableClientAuthenticationRequest as Schemas_EnableClientAuthenticationRequest,
  EnableDirectoryDataAccessRequest as Schemas_EnableDirectoryDataAccessRequest,
  EnableLDAPSRequest as Schemas_EnableLDAPSRequest,
  EnableRadiusRequest as Schemas_EnableRadiusRequest,
  EnableSsoRequest as Schemas_EnableSsoRequest,
  EntityAlreadyExistsException as Schemas_EntityAlreadyExistsException,
  EntityDoesNotExistException as Schemas_EntityDoesNotExistException,
  GetDirectoryLimitsRequest as Schemas_GetDirectoryLimitsRequest,
  GetDirectoryLimitsResult as Schemas_GetDirectoryLimitsResult,
  GetSnapshotLimitsRequest as Schemas_GetSnapshotLimitsRequest,
  GetSnapshotLimitsResult as Schemas_GetSnapshotLimitsResult,
  IncompatibleSettingsException as Schemas_IncompatibleSettingsException,
  InsufficientPermissionsException as Schemas_InsufficientPermissionsException,
  InvalidCertificateException as Schemas_InvalidCertificateException,
  InvalidClientAuthStatusException as Schemas_InvalidClientAuthStatusException,
  InvalidLDAPSStatusException as Schemas_InvalidLDAPSStatusException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidPasswordException as Schemas_InvalidPasswordException,
  InvalidTargetException as Schemas_InvalidTargetException,
  IpRouteLimitExceededException as Schemas_IpRouteLimitExceededException,
  ListADAssessmentsRequest as Schemas_ListADAssessmentsRequest,
  ListADAssessmentsResult as Schemas_ListADAssessmentsResult,
  ListCertificatesRequest as Schemas_ListCertificatesRequest,
  ListCertificatesResult as Schemas_ListCertificatesResult,
  ListIpRoutesRequest as Schemas_ListIpRoutesRequest,
  ListIpRoutesResult as Schemas_ListIpRoutesResult,
  ListLogSubscriptionsRequest as Schemas_ListLogSubscriptionsRequest,
  ListLogSubscriptionsResult as Schemas_ListLogSubscriptionsResult,
  ListSchemaExtensionsRequest as Schemas_ListSchemaExtensionsRequest,
  ListSchemaExtensionsResult as Schemas_ListSchemaExtensionsResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResult as Schemas_ListTagsForResourceResult,
  NoAvailableCertificateException as Schemas_NoAvailableCertificateException,
  OrganizationsException as Schemas_OrganizationsException,
  RegionLimitExceededException as Schemas_RegionLimitExceededException,
  RegisterCertificateRequest as Schemas_RegisterCertificateRequest,
  RegisterCertificateResult as Schemas_RegisterCertificateResult,
  RegisterEventTopicRequest as Schemas_RegisterEventTopicRequest,
  RejectSharedDirectoryRequest as Schemas_RejectSharedDirectoryRequest,
  RejectSharedDirectoryResult as Schemas_RejectSharedDirectoryResult,
  RemoveIpRoutesRequest as Schemas_RemoveIpRoutesRequest,
  RemoveRegionRequest as Schemas_RemoveRegionRequest,
  RemoveTagsFromResourceRequest as Schemas_RemoveTagsFromResourceRequest,
  ResetUserPasswordRequest as Schemas_ResetUserPasswordRequest,
  RestoreFromSnapshotRequest as Schemas_RestoreFromSnapshotRequest,
  ServiceException as Schemas_ServiceException,
  ShareDirectoryRequest as Schemas_ShareDirectoryRequest,
  ShareDirectoryResult as Schemas_ShareDirectoryResult,
  ShareLimitExceededException as Schemas_ShareLimitExceededException,
  SnapshotLimitExceededException as Schemas_SnapshotLimitExceededException,
  StartADAssessmentRequest as Schemas_StartADAssessmentRequest,
  StartADAssessmentResult as Schemas_StartADAssessmentResult,
  StartSchemaExtensionRequest as Schemas_StartSchemaExtensionRequest,
  StartSchemaExtensionResult as Schemas_StartSchemaExtensionResult,
  TagLimitExceededException as Schemas_TagLimitExceededException,
  UnshareDirectoryRequest as Schemas_UnshareDirectoryRequest,
  UnshareDirectoryResult as Schemas_UnshareDirectoryResult,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UnsupportedSettingsException as Schemas_UnsupportedSettingsException,
  UpdateConditionalForwarderRequest as Schemas_UpdateConditionalForwarderRequest,
  UpdateDirectorySetupRequest as Schemas_UpdateDirectorySetupRequest,
  UpdateHybridADRequest as Schemas_UpdateHybridADRequest,
  UpdateHybridADResult as Schemas_UpdateHybridADResult,
  UpdateNumberOfDomainControllersRequest as Schemas_UpdateNumberOfDomainControllersRequest,
  UpdateRadiusRequest as Schemas_UpdateRadiusRequest,
  UpdateSettingsRequest as Schemas_UpdateSettingsRequest,
  UpdateSettingsResult as Schemas_UpdateSettingsResult,
  UpdateTrustRequest as Schemas_UpdateTrustRequest,
  UpdateTrustResult as Schemas_UpdateTrustResult,
  UserDoesNotExistException as Schemas_UserDoesNotExistException,
  VerifyTrustRequest as Schemas_VerifyTrustRequest,
  VerifyTrustResult as Schemas_VerifyTrustResult,
} from "./schemas.js";

export const directoryServiceService: AwsServiceDefinition = {
  service: "com.amazonaws.directoryservice#DirectoryService_20150416",
  version: "2015-04-16",
  protocol: "awsJson1_1",
  signingName: "ds",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ds-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ds-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ds-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ds-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ds-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ds-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const directoryServiceErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: Schemas_ClientException,
};

const directoryServiceErrorDirectoryAlreadySharedException = {
  name: "DirectoryAlreadySharedException",
  retryable: null,
  schema: Schemas_DirectoryAlreadySharedException,
};

const directoryServiceErrorEntityDoesNotExistException = {
  name: "EntityDoesNotExistException",
  retryable: null,
  schema: Schemas_EntityDoesNotExistException,
};

const directoryServiceErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const directoryServiceErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const directoryServiceErrorDirectoryUnavailableException = {
  name: "DirectoryUnavailableException",
  retryable: null,
  schema: Schemas_DirectoryUnavailableException,
};

const directoryServiceErrorEntityAlreadyExistsException = {
  name: "EntityAlreadyExistsException",
  retryable: null,
  schema: Schemas_EntityAlreadyExistsException,
};

const directoryServiceErrorIpRouteLimitExceededException = {
  name: "IpRouteLimitExceededException",
  retryable: null,
  schema: Schemas_IpRouteLimitExceededException,
};

const directoryServiceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const directoryServiceErrorDirectoryAlreadyInRegionException = {
  name: "DirectoryAlreadyInRegionException",
  retryable: null,
  schema: Schemas_DirectoryAlreadyInRegionException,
};

const directoryServiceErrorDirectoryDoesNotExistException = {
  name: "DirectoryDoesNotExistException",
  retryable: null,
  schema: Schemas_DirectoryDoesNotExistException,
};

const directoryServiceErrorRegionLimitExceededException = {
  name: "RegionLimitExceededException",
  retryable: null,
  schema: Schemas_RegionLimitExceededException,
};

const directoryServiceErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const directoryServiceErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  retryable: null,
  schema: Schemas_TagLimitExceededException,
};

const directoryServiceErrorDirectoryLimitExceededException = {
  name: "DirectoryLimitExceededException",
  retryable: null,
  schema: Schemas_DirectoryLimitExceededException,
};

const directoryServiceErrorAuthenticationFailedException = {
  name: "AuthenticationFailedException",
  retryable: null,
  schema: Schemas_AuthenticationFailedException,
};

const directoryServiceErrorADAssessmentLimitExceededException = {
  name: "ADAssessmentLimitExceededException",
  retryable: null,
  schema: Schemas_ADAssessmentLimitExceededException,
};

const directoryServiceErrorInsufficientPermissionsException = {
  name: "InsufficientPermissionsException",
  retryable: null,
  schema: Schemas_InsufficientPermissionsException,
};

const directoryServiceErrorSnapshotLimitExceededException = {
  name: "SnapshotLimitExceededException",
  retryable: null,
  schema: Schemas_SnapshotLimitExceededException,
};

const directoryServiceErrorCertificateDoesNotExistException = {
  name: "CertificateDoesNotExistException",
  retryable: null,
  schema: Schemas_CertificateDoesNotExistException,
};

const directoryServiceErrorCertificateInUseException = {
  name: "CertificateInUseException",
  retryable: null,
  schema: Schemas_CertificateInUseException,
};

const directoryServiceErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const directoryServiceErrorDisableAlreadyInProgressException = {
  name: "DisableAlreadyInProgressException",
  retryable: null,
  schema: Schemas_DisableAlreadyInProgressException,
};

const directoryServiceErrorInvalidClientAuthStatusException = {
  name: "InvalidClientAuthStatusException",
  retryable: null,
  schema: Schemas_InvalidClientAuthStatusException,
};

const directoryServiceErrorDirectoryInDesiredStateException = {
  name: "DirectoryInDesiredStateException",
  retryable: null,
  schema: Schemas_DirectoryInDesiredStateException,
};

const directoryServiceErrorInvalidLDAPSStatusException = {
  name: "InvalidLDAPSStatusException",
  retryable: null,
  schema: Schemas_InvalidLDAPSStatusException,
};

const directoryServiceErrorEnableAlreadyInProgressException = {
  name: "EnableAlreadyInProgressException",
  retryable: null,
  schema: Schemas_EnableAlreadyInProgressException,
};

const directoryServiceErrorNoAvailableCertificateException = {
  name: "NoAvailableCertificateException",
  retryable: null,
  schema: Schemas_NoAvailableCertificateException,
};

const directoryServiceErrorCertificateAlreadyExistsException = {
  name: "CertificateAlreadyExistsException",
  retryable: null,
  schema: Schemas_CertificateAlreadyExistsException,
};

const directoryServiceErrorCertificateLimitExceededException = {
  name: "CertificateLimitExceededException",
  retryable: null,
  schema: Schemas_CertificateLimitExceededException,
};

const directoryServiceErrorInvalidCertificateException = {
  name: "InvalidCertificateException",
  retryable: null,
  schema: Schemas_InvalidCertificateException,
};

const directoryServiceErrorInvalidPasswordException = {
  name: "InvalidPasswordException",
  retryable: null,
  schema: Schemas_InvalidPasswordException,
};

const directoryServiceErrorUserDoesNotExistException = {
  name: "UserDoesNotExistException",
  retryable: null,
  schema: Schemas_UserDoesNotExistException,
};

const directoryServiceErrorInvalidTargetException = {
  name: "InvalidTargetException",
  retryable: null,
  schema: Schemas_InvalidTargetException,
};

const directoryServiceErrorOrganizationsException = {
  name: "OrganizationsException",
  retryable: null,
  schema: Schemas_OrganizationsException,
};

const directoryServiceErrorShareLimitExceededException = {
  name: "ShareLimitExceededException",
  retryable: null,
  schema: Schemas_ShareLimitExceededException,
};

const directoryServiceErrorDirectoryNotSharedException = {
  name: "DirectoryNotSharedException",
  retryable: null,
  schema: Schemas_DirectoryNotSharedException,
};

const directoryServiceErrorDomainControllerLimitExceededException = {
  name: "DomainControllerLimitExceededException",
  retryable: null,
  schema: Schemas_DomainControllerLimitExceededException,
};

const directoryServiceErrorIncompatibleSettingsException = {
  name: "IncompatibleSettingsException",
  retryable: null,
  schema: Schemas_IncompatibleSettingsException,
};

const directoryServiceErrorUnsupportedSettingsException = {
  name: "UnsupportedSettingsException",
  retryable: null,
  schema: Schemas_UnsupportedSettingsException,
};

const acceptSharedDirectoryOperation = () =>
  ({
    name: "AcceptSharedDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.AcceptSharedDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptSharedDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptSharedDirectoryRequest,
    output: Schemas_AcceptSharedDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryAlreadySharedException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const addIpRoutesOperation = () =>
  ({
    name: "AddIpRoutes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.AddIpRoutes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddIpRoutesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddIpRoutesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorIpRouteLimitExceededException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const addRegionOperation = () =>
  ({
    name: "AddRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.AddRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddRegionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddRegionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryAlreadyInRegionException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorRegionLimitExceededException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddTagsToResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddTagsToResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorTagLimitExceededException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const cancelSchemaExtensionOperation = () =>
  ({
    name: "CancelSchemaExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CancelSchemaExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelSchemaExtensionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelSchemaExtensionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const connectDirectoryOperation = () =>
  ({
    name: "ConnectDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ConnectDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ConnectDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ConnectDirectoryRequest,
    output: Schemas_ConnectDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryLimitExceededException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAliasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAliasRequest,
    output: Schemas_CreateAliasResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createComputerOperation = () =>
  ({
    name: "CreateComputer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateComputer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateComputerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateComputerRequest,
    output: Schemas_CreateComputerResult,
    errors: [
      directoryServiceErrorAuthenticationFailedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createConditionalForwarderOperation = () =>
  ({
    name: "CreateConditionalForwarder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateConditionalForwarder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateConditionalForwarderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConditionalForwarderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createDirectoryOperation = () =>
  ({
    name: "CreateDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDirectoryRequest,
    output: Schemas_CreateDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryLimitExceededException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createHybridADOperation = () =>
  ({
    name: "CreateHybridAD",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateHybridAD",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHybridADRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHybridADRequest,
    output: Schemas_CreateHybridADResult,
    errors: [
      directoryServiceErrorADAssessmentLimitExceededException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryLimitExceededException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createLogSubscriptionOperation = () =>
  ({
    name: "CreateLogSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateLogSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLogSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLogSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInsufficientPermissionsException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createMicrosoftADOperation = () =>
  ({
    name: "CreateMicrosoftAD",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateMicrosoftAD",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMicrosoftADRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMicrosoftADRequest,
    output: Schemas_CreateMicrosoftADResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryLimitExceededException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSnapshotRequest,
    output: Schemas_CreateSnapshotResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorSnapshotLimitExceededException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const createTrustOperation = () =>
  ({
    name: "CreateTrust",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.CreateTrust",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTrustRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTrustRequest,
    output: Schemas_CreateTrustResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteADAssessmentOperation = () =>
  ({
    name: "DeleteADAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteADAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteADAssessmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteADAssessmentRequest,
    output: Schemas_DeleteADAssessmentResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteConditionalForwarderOperation = () =>
  ({
    name: "DeleteConditionalForwarder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteConditionalForwarder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConditionalForwarderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConditionalForwarderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteDirectoryOperation = () =>
  ({
    name: "DeleteDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDirectoryRequest,
    output: Schemas_DeleteDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteLogSubscriptionOperation = () =>
  ({
    name: "DeleteLogSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteLogSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLogSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLogSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteSnapshotOperation = () =>
  ({
    name: "DeleteSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSnapshotRequest,
    output: Schemas_DeleteSnapshotResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deleteTrustOperation = () =>
  ({
    name: "DeleteTrust",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeleteTrust",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTrustRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTrustRequest,
    output: Schemas_DeleteTrustResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deregisterCertificateOperation = () =>
  ({
    name: "DeregisterCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeregisterCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorCertificateDoesNotExistException,
      directoryServiceErrorCertificateInUseException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const deregisterEventTopicOperation = () =>
  ({
    name: "DeregisterEventTopic",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DeregisterEventTopic",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterEventTopicRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterEventTopicRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeADAssessmentOperation = () =>
  ({
    name: "DescribeADAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeADAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeADAssessmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeADAssessmentRequest,
    output: Schemas_DescribeADAssessmentResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeCAEnrollmentPolicyOperation = () =>
  ({
    name: "DescribeCAEnrollmentPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeCAEnrollmentPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCAEnrollmentPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCAEnrollmentPolicyRequest,
    output: Schemas_DescribeCAEnrollmentPolicyResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeCertificateOperation = () =>
  ({
    name: "DescribeCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCertificateRequest,
    output: Schemas_DescribeCertificateResult,
    errors: [
      directoryServiceErrorCertificateDoesNotExistException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeClientAuthenticationSettingsOperation = () =>
  ({
    name: "DescribeClientAuthenticationSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "DirectoryService_20150416.DescribeClientAuthenticationSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeClientAuthenticationSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeClientAuthenticationSettingsRequest,
    output: Schemas_DescribeClientAuthenticationSettingsResult,
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeConditionalForwardersOperation = () =>
  ({
    name: "DescribeConditionalForwarders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeConditionalForwarders",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConditionalForwardersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConditionalForwardersRequest,
    output: Schemas_DescribeConditionalForwardersResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeDirectoriesOperation = () =>
  ({
    name: "DescribeDirectories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeDirectories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeDirectoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDirectoriesRequest,
    output: Schemas_DescribeDirectoriesResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeDirectoryDataAccessOperation = () =>
  ({
    name: "DescribeDirectoryDataAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeDirectoryDataAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDirectoryDataAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDirectoryDataAccessRequest,
    output: Schemas_DescribeDirectoryDataAccessResult,
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeDomainControllersOperation = () =>
  ({
    name: "DescribeDomainControllers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeDomainControllers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeDomainControllersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDomainControllersRequest,
    output: Schemas_DescribeDomainControllersResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeEventTopicsOperation = () =>
  ({
    name: "DescribeEventTopics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeEventTopics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventTopicsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventTopicsRequest,
    output: Schemas_DescribeEventTopicsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeHybridADUpdateOperation = () =>
  ({
    name: "DescribeHybridADUpdate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeHybridADUpdate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeHybridADUpdateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeHybridADUpdateRequest,
    output: Schemas_DescribeHybridADUpdateResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeLDAPSSettingsOperation = () =>
  ({
    name: "DescribeLDAPSSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeLDAPSSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeLDAPSSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeLDAPSSettingsRequest,
    output: Schemas_DescribeLDAPSSettingsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeRegionsOperation = () =>
  ({
    name: "DescribeRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeRegions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRegionsRequest,
    output: Schemas_DescribeRegionsResult,
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeSettingsOperation = () =>
  ({
    name: "DescribeSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSettingsRequest,
    output: Schemas_DescribeSettingsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeSharedDirectoriesOperation = () =>
  ({
    name: "DescribeSharedDirectories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeSharedDirectories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeSharedDirectoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSharedDirectoriesRequest,
    output: Schemas_DescribeSharedDirectoriesResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeSnapshotsOperation = () =>
  ({
    name: "DescribeSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSnapshotsRequest,
    output: Schemas_DescribeSnapshotsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeTrustsOperation = () =>
  ({
    name: "DescribeTrusts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeTrusts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeTrustsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTrustsRequest,
    output: Schemas_DescribeTrustsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const describeUpdateDirectoryOperation = () =>
  ({
    name: "DescribeUpdateDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DescribeUpdateDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeUpdateDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeUpdateDirectoryRequest,
    output: Schemas_DescribeUpdateDirectoryResult,
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableCAEnrollmentPolicyOperation = () =>
  ({
    name: "DisableCAEnrollmentPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableCAEnrollmentPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableCAEnrollmentPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableCAEnrollmentPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorDisableAlreadyInProgressException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableClientAuthenticationOperation = () =>
  ({
    name: "DisableClientAuthentication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableClientAuthentication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableClientAuthenticationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableClientAuthenticationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidClientAuthStatusException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableDirectoryDataAccessOperation = () =>
  ({
    name: "DisableDirectoryDataAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableDirectoryDataAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableDirectoryDataAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableDirectoryDataAccessRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryInDesiredStateException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableLDAPSOperation = () =>
  ({
    name: "DisableLDAPS",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableLDAPS",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableLDAPSRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableLDAPSRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorInvalidLDAPSStatusException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableRadiusOperation = () =>
  ({
    name: "DisableRadius",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableRadius",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableRadiusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableRadiusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const disableSsoOperation = () =>
  ({
    name: "DisableSso",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.DisableSso",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableSsoRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableSsoRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAuthenticationFailedException,
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInsufficientPermissionsException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableCAEnrollmentPolicyOperation = () =>
  ({
    name: "EnableCAEnrollmentPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableCAEnrollmentPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableCAEnrollmentPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableCAEnrollmentPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEnableAlreadyInProgressException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableClientAuthenticationOperation = () =>
  ({
    name: "EnableClientAuthentication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableClientAuthentication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableClientAuthenticationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableClientAuthenticationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidClientAuthStatusException,
      directoryServiceErrorNoAvailableCertificateException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableDirectoryDataAccessOperation = () =>
  ({
    name: "EnableDirectoryDataAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableDirectoryDataAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableDirectoryDataAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableDirectoryDataAccessRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryInDesiredStateException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableLDAPSOperation = () =>
  ({
    name: "EnableLDAPS",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableLDAPS",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableLDAPSRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableLDAPSRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorInvalidLDAPSStatusException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorNoAvailableCertificateException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableRadiusOperation = () =>
  ({
    name: "EnableRadius",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableRadius",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableRadiusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableRadiusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityAlreadyExistsException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const enableSsoOperation = () =>
  ({
    name: "EnableSso",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.EnableSso",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableSsoRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableSsoRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAuthenticationFailedException,
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInsufficientPermissionsException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const getDirectoryLimitsOperation = () =>
  ({
    name: "GetDirectoryLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.GetDirectoryLimits",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDirectoryLimitsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDirectoryLimitsRequest,
    output: Schemas_GetDirectoryLimitsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const getSnapshotLimitsOperation = () =>
  ({
    name: "GetSnapshotLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.GetSnapshotLimits",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSnapshotLimitsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSnapshotLimitsRequest,
    output: Schemas_GetSnapshotLimitsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listADAssessmentsOperation = () =>
  ({
    name: "ListADAssessments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListADAssessments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListADAssessmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListADAssessmentsRequest,
    output: Schemas_ListADAssessmentsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listCertificatesOperation = () =>
  ({
    name: "ListCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCertificatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCertificatesRequest,
    output: Schemas_ListCertificatesResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listIpRoutesOperation = () =>
  ({
    name: "ListIpRoutes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListIpRoutes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListIpRoutesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListIpRoutesRequest,
    output: Schemas_ListIpRoutesResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listLogSubscriptionsOperation = () =>
  ({
    name: "ListLogSubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListLogSubscriptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLogSubscriptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLogSubscriptionsRequest,
    output: Schemas_ListLogSubscriptionsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listSchemaExtensionsOperation = () =>
  ({
    name: "ListSchemaExtensions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListSchemaExtensions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSchemaExtensionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSchemaExtensionsRequest,
    output: Schemas_ListSchemaExtensionsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidNextTokenException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const registerCertificateOperation = () =>
  ({
    name: "RegisterCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RegisterCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterCertificateRequest,
    output: Schemas_RegisterCertificateResult,
    errors: [
      directoryServiceErrorCertificateAlreadyExistsException,
      directoryServiceErrorCertificateLimitExceededException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorInvalidCertificateException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const registerEventTopicOperation = () =>
  ({
    name: "RegisterEventTopic",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RegisterEventTopic",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterEventTopicRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterEventTopicRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const rejectSharedDirectoryOperation = () =>
  ({
    name: "RejectSharedDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RejectSharedDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RejectSharedDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectSharedDirectoryRequest,
    output: Schemas_RejectSharedDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryAlreadySharedException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const removeIpRoutesOperation = () =>
  ({
    name: "RemoveIpRoutes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RemoveIpRoutes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveIpRoutesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveIpRoutesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const removeRegionOperation = () =>
  ({
    name: "RemoveRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RemoveRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveRegionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveRegionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveTagsFromResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveTagsFromResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const resetUserPasswordOperation = () =>
  ({
    name: "ResetUserPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ResetUserPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResetUserPasswordRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResetUserPasswordRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidPasswordException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorUserDoesNotExistException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const restoreFromSnapshotOperation = () =>
  ({
    name: "RestoreFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.RestoreFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreFromSnapshotRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const shareDirectoryOperation = () =>
  ({
    name: "ShareDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.ShareDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ShareDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ShareDirectoryRequest,
    output: Schemas_ShareDirectoryResult,
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryAlreadySharedException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorInvalidTargetException,
      directoryServiceErrorOrganizationsException,
      directoryServiceErrorShareLimitExceededException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const startADAssessmentOperation = () =>
  ({
    name: "StartADAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.StartADAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartADAssessmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartADAssessmentRequest,
    output: Schemas_StartADAssessmentResult,
    errors: [
      directoryServiceErrorADAssessmentLimitExceededException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const startSchemaExtensionOperation = () =>
  ({
    name: "StartSchemaExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.StartSchemaExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartSchemaExtensionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSchemaExtensionRequest,
    output: Schemas_StartSchemaExtensionResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorSnapshotLimitExceededException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const unshareDirectoryOperation = () =>
  ({
    name: "UnshareDirectory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UnshareDirectory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UnshareDirectoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UnshareDirectoryRequest,
    output: Schemas_UnshareDirectoryResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryNotSharedException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidTargetException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateConditionalForwarderOperation = () =>
  ({
    name: "UpdateConditionalForwarder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateConditionalForwarder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConditionalForwarderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConditionalForwarderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateDirectorySetupOperation = () =>
  ({
    name: "UpdateDirectorySetup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateDirectorySetup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDirectorySetupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDirectorySetupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorAccessDeniedException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryInDesiredStateException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorSnapshotLimitExceededException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateHybridADOperation = () =>
  ({
    name: "UpdateHybridAD",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateHybridAD",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateHybridADRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateHybridADRequest,
    output: Schemas_UpdateHybridADResult,
    errors: [
      directoryServiceErrorADAssessmentLimitExceededException,
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateNumberOfDomainControllersOperation = () =>
  ({
    name: "UpdateNumberOfDomainControllers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "DirectoryService_20150416.UpdateNumberOfDomainControllers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNumberOfDomainControllersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNumberOfDomainControllersRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorDomainControllerLimitExceededException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateRadiusOperation = () =>
  ({
    name: "UpdateRadius",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateRadius",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRadiusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRadiusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateSettingsOperation = () =>
  ({
    name: "UpdateSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSettingsRequest,
    output: Schemas_UpdateSettingsResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorDirectoryDoesNotExistException,
      directoryServiceErrorDirectoryUnavailableException,
      directoryServiceErrorIncompatibleSettingsException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorUnsupportedSettingsException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const updateTrustOperation = () =>
  ({
    name: "UpdateTrust",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.UpdateTrust",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateTrustRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateTrustRequest,
    output: Schemas_UpdateTrustResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

const verifyTrustOperation = () =>
  ({
    name: "VerifyTrust",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DirectoryService_20150416.VerifyTrust",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_VerifyTrustRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_VerifyTrustRequest,
    output: Schemas_VerifyTrustResult,
    errors: [
      directoryServiceErrorClientException,
      directoryServiceErrorEntityDoesNotExistException,
      directoryServiceErrorInvalidParameterException,
      directoryServiceErrorUnsupportedOperationException,
      directoryServiceErrorServiceException,
    ],
  }) as const;

/** Accepts a directory sharing request that was sent from the directory owner account. */
export const makeAcceptSharedDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      acceptSharedDirectoryOperation(),
    ),
  );

/** If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. AddIpRoutes adds this address block. You can also use AddIpRoutes to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. Success means AWS accepted the request. */
export const makeAddIpRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(addIpRoutesOperation()),
  );

/** Adds two domain controllers in the specified Region for the specified directory. Success means AWS accepted the request. */
export const makeAddRegion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(addRegionOperation()),
  );

/** Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(addTagsToResourceOperation()),
  );

/** Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; Initializing, CreatingSnapshot, and UpdatingSchema. Success means AWS accepted the request. */
export const makeCancelSchemaExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      cancelSchemaExtensionOperation(),
    ),
  );

/** Creates an AD Connector to connect to a self-managed directory. */
export const makeConnectDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(connectDirectoryOperation()),
  );

/** Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as http://.awsapps.com. */
export const makeCreateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createAliasOperation()),
  );

/** Creates an Active Directory computer object in the specified directory. */
export const makeCreateComputer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createComputerOperation()),
  );

/** Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain. Success means AWS accepted the request. */
export const makeCreateConditionalForwarder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      createConditionalForwarderOperation(),
    ),
  );

/** Creates a Simple AD directory. For more information, see Simple Active Directory in the Directory Service Admin Guide. */
export const makeCreateDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createDirectoryOperation()),
  );

/** Creates a hybrid directory that connects your self-managed Active Directory (AD) infrastructure and Amazon Web Services. */
export const makeCreateHybridAD = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createHybridADOperation()),
  );

/** Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account. Success means AWS accepted the request. */
export const makeCreateLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      createLogSubscriptionOperation(),
    ),
  );

/** Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see Managed Microsoft AD in the Directory Service Admin Guide. */
export const makeCreateMicrosoftAD = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createMicrosoftADOperation()),
  );

/** Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud. */
export const makeCreateSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createSnapshotOperation()),
  );

/** Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials. */
export const makeCreateTrust = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(createTrustOperation()),
  );

/** Deletes a directory assessment and all associated data. This operation permanently removes the assessment results, validation reports, and configuration information. */
export const makeDeleteADAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(deleteADAssessmentOperation()),
  );

/** Deletes a conditional forwarder that has been set up for your Amazon Web Services directory. Success means AWS accepted the request. */
export const makeDeleteConditionalForwarder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      deleteConditionalForwarderOperation(),
    ),
  );

/** Deletes an Directory Service directory. */
export const makeDeleteDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(deleteDirectoryOperation()),
  );

/** Deletes the specified log subscription. Success means AWS accepted the request. */
export const makeDeleteLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      deleteLogSubscriptionOperation(),
    ),
  );

/** Deletes a directory snapshot. */
export const makeDeleteSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(deleteSnapshotOperation()),
  );

/** Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain. */
export const makeDeleteTrust = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(deleteTrustOperation()),
  );

/** Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication. Success means AWS accepted the request. */
export const makeDeregisterCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      deregisterCertificateOperation(),
    ),
  );

/** Removes the specified directory as a publisher to the specified Amazon SNS topic. Success means AWS accepted the request. */
export const makeDeregisterEventTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(deregisterEventTopicOperation()),
  );

/** Retrieves detailed information about a directory assessment, including its current status, validation results, and configuration details. Use this operation to monitor assessment progress and review results. */
export const makeDescribeADAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeADAssessmentOperation()),
  );

/** Retrieves detailed information about the certificate authority (CA) enrollment policy for the specified directory. This policy determines how client certificates are automatically enrolled and managed through Amazon Web Services Private Certificate Authority. */
export const makeDescribeCAEnrollmentPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeCAEnrollmentPolicyOperation(),
    ),
  );

/** Displays information about the certificate registered for secure LDAP or client certificate authentication. */
export const makeDescribeCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeCertificateOperation()),
  );

/** Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only SmartCard is supported. This call returns one page. Use describeClientAuthenticationSettingsPages to read subsequent pages. */
export const makeDescribeClientAuthenticationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeClientAuthenticationSettingsOperation(),
    ),
  );

/** Obtains information about the conditional forwarders for this account. */
export const makeDescribeConditionalForwarders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeConditionalForwardersOperation(),
    ),
  );

/** Obtains information about the directories that belong to this account. This call returns one page. Use describeDirectoriesPages to read subsequent pages. */
export const makeDescribeDirectories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeDirectoriesOperation()),
  );

/** Obtains status of directory data access enablement through the Directory Service Data API for the specified directory. */
export const makeDescribeDirectoryDataAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeDirectoryDataAccessOperation(),
    ),
  );

/** Provides information about any domain controllers in your directory. This call returns one page. Use describeDomainControllersPages to read subsequent pages. */
export const makeDescribeDomainControllers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeDomainControllersOperation(),
    ),
  );

/** Obtains information about which Amazon SNS topics receive status messages from the specified directory. */
export const makeDescribeEventTopics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeEventTopicsOperation()),
  );

/** Retrieves information about update activities for a hybrid directory. This operation provides details about configuration changes, administrator account updates, and self-managed instance settings (IDs and DNS IPs). */
export const makeDescribeHybridADUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeHybridADUpdateOperation(),
    ),
  );

/** Describes the status of LDAP security for the specified directory. This call returns one page. Use describeLDAPSSettingsPages to read subsequent pages. */
export const makeDescribeLDAPSSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeLDAPSSettingsOperation(),
    ),
  );

/** Provides information about the Regions that are configured for multi-Region replication. This call returns one page. Use describeRegionsPages to read subsequent pages. */
export const makeDescribeRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeRegionsOperation()),
  );

/** Retrieves information about the configurable settings for the specified directory. */
export const makeDescribeSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeSettingsOperation()),
  );

/** Returns the shared directories in your account. This call returns one page. Use describeSharedDirectoriesPages to read subsequent pages. */
export const makeDescribeSharedDirectories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeSharedDirectoriesOperation(),
    ),
  );

/** Obtains information about the directory snapshots that belong to this account. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeSnapshotsOperation()),
  );

/** Obtains information about the trust relationships for this account. This call returns one page. Use describeTrustsPages to read subsequent pages. */
export const makeDescribeTrusts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(describeTrustsOperation()),
  );

/** Describes the updates of a directory for a particular update type. This call returns one page. Use describeUpdateDirectoryPages to read subsequent pages. */
export const makeDescribeUpdateDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      describeUpdateDirectoryOperation(),
    ),
  );

/** Disables the certificate authority (CA) enrollment policy for the specified directory. This stops automatic certificate enrollment and management for domain-joined clients, but does not affect existing certificates. Success means AWS accepted the request. */
export const makeDisableCAEnrollmentPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      disableCAEnrollmentPolicyOperation(),
    ),
  );

/** Disables alternative client authentication methods for the specified directory. Success means AWS accepted the request. */
export const makeDisableClientAuthentication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      disableClientAuthenticationOperation(),
    ),
  );

/** Deactivates access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference. Success means AWS accepted the request. */
export const makeDisableDirectoryDataAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      disableDirectoryDataAccessOperation(),
    ),
  );

/** Deactivates LDAP secure calls for the specified directory. Success means AWS accepted the request. */
export const makeDisableLDAPS = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(disableLDAPSOperation()),
  );

/** Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
export const makeDisableRadius = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(disableRadiusOperation()),
  );

/** Disables single-sign on for a directory. Success means AWS accepted the request. */
export const makeDisableSso = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(disableSsoOperation()),
  );

/** Enables certificate authority (CA) enrollment policy for the specified directory. This allows domain-joined clients to automatically request and receive certificates from the specified Amazon Web Services Private Certificate Authority. Success means AWS accepted the request. */
export const makeEnableCAEnrollmentPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      enableCAEnrollmentPolicyOperation(),
    ),
  );

/** Enables alternative client authentication methods for the specified directory. Success means AWS accepted the request. */
export const makeEnableClientAuthentication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      enableClientAuthenticationOperation(),
    ),
  );

/** Enables access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference. Success means AWS accepted the request. */
export const makeEnableDirectoryDataAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      enableDirectoryDataAccessOperation(),
    ),
  );

/** Activates the switch for the specific directory to always use LDAP secure calls. Success means AWS accepted the request. */
export const makeEnableLDAPS = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(enableLDAPSOperation()),
  );

/** Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
export const makeEnableRadius = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(enableRadiusOperation()),
  );

/** Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately. Success means AWS accepted the request. */
export const makeEnableSso = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(enableSsoOperation()),
  );

/** Obtains directory limit information for the current Region. */
export const makeGetDirectoryLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(getDirectoryLimitsOperation()),
  );

/** Obtains the manual snapshot limits for a directory. */
export const makeGetSnapshotLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(getSnapshotLimitsOperation()),
  );

/** Retrieves a list of directory assessments for the specified directory or all assessments in your account. Use this operation to monitor assessment status and manage multiple assessments. This call returns one page. Use listADAssessmentsPages to read subsequent pages. */
export const makeListADAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listADAssessmentsOperation()),
  );

/** For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication. This call returns one page. Use listCertificatesPages to read subsequent pages. */
export const makeListCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listCertificatesOperation()),
  );

/** Lists the address blocks that you have added to a directory. This call returns one page. Use listIpRoutesPages to read subsequent pages. */
export const makeListIpRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listIpRoutesOperation()),
  );

/** Lists the active log subscriptions for the Amazon Web Services account. This call returns one page. Use listLogSubscriptionsPages to read subsequent pages. */
export const makeListLogSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listLogSubscriptionsOperation()),
  );

/** Lists all schema extensions applied to a Microsoft AD Directory. This call returns one page. Use listSchemaExtensionsPages to read subsequent pages. */
export const makeListSchemaExtensions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listSchemaExtensionsOperation()),
  );

/** Lists all tags on a directory. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(listTagsForResourceOperation()),
  );

/** Registers a certificate for a secure LDAP or client certificate authentication. */
export const makeRegisterCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(registerCertificateOperation()),
  );

/** Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status. Success means AWS accepted the request. */
export const makeRegisterEventTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(registerEventTopicOperation()),
  );

/** Rejects a directory sharing request that was sent from the directory owner account. */
export const makeRejectSharedDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      rejectSharedDirectoryOperation(),
    ),
  );

/** Removes IP address blocks from a directory. Success means AWS accepted the request. */
export const makeRemoveIpRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(removeIpRoutesOperation()),
  );

/** Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the DeleteDirectory API. Success means AWS accepted the request. */
export const makeRemoveRegion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(removeRegionOperation()),
  );

/** Removes tags from a directory. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      removeTagsFromResourceOperation(),
    ),
  );

/** Resets the password for any user in your Managed Microsoft AD or Simple AD directory. Disabled users will become enabled and can be authenticated following the API call. Success means AWS accepted the request. */
export const makeResetUserPassword = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(resetUserPasswordOperation()),
  );

/** Restores a directory using an existing directory snapshot. Success means AWS accepted the request. */
export const makeRestoreFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(restoreFromSnapshotOperation()),
  );

/** Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region. */
export const makeShareDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(shareDirectoryOperation()),
  );

/** Initiates a directory assessment to validate your self-managed AD environment for hybrid domain join. The assessment checks compatibility and connectivity of the self-managed AD environment. */
export const makeStartADAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(startADAssessmentOperation()),
  );

/** Applies a schema extension to a Microsoft AD directory. */
export const makeStartSchemaExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(startSchemaExtensionOperation()),
  );

/** Stops the directory sharing between the directory owner and consumer accounts. */
export const makeUnshareDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(unshareDirectoryOperation()),
  );

/** Updates a conditional forwarder that has been set up for your Amazon Web Services directory. Success means AWS accepted the request. */
export const makeUpdateConditionalForwarder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      updateConditionalForwarderOperation(),
    ),
  );

/** Updates directory configuration for the specified update type. Success means AWS accepted the request. */
export const makeUpdateDirectorySetup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(updateDirectorySetupOperation()),
  );

/** Updates the configuration of an existing hybrid directory. You can recover hybrid directory administrator account or modify self-managed instance settings. */
export const makeUpdateHybridAD = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(updateHybridADOperation()),
  );

/** Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request. Success means AWS accepted the request. */
export const makeUpdateNumberOfDomainControllers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(
      updateNumberOfDomainControllersOperation(),
    ),
  );

/** Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
export const makeUpdateRadius = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(updateRadiusOperation()),
  );

/** Updates the configurable settings for the specified directory. */
export const makeUpdateSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(updateSettingsOperation()),
  );

/** Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory. */
export const makeUpdateTrust = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(updateTrustOperation()),
  );

/** Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships. */
export const makeVerifyTrust = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(directoryServiceService)(verifyTrustOperation()),
  );

/** The makeDirectoryServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDirectoryServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(directoryServiceService);
    const bindOperationPages = aws.bindOperationPages(directoryServiceService);
    const describeClientAuthenticationSettingsOperationDefinition =
      describeClientAuthenticationSettingsOperation();
    const describeDirectoriesOperationDefinition =
      describeDirectoriesOperation();
    const describeDomainControllersOperationDefinition =
      describeDomainControllersOperation();
    const describeLDAPSSettingsOperationDefinition =
      describeLDAPSSettingsOperation();
    const describeRegionsOperationDefinition = describeRegionsOperation();
    const describeSharedDirectoriesOperationDefinition =
      describeSharedDirectoriesOperation();
    const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
    const describeTrustsOperationDefinition = describeTrustsOperation();
    const describeUpdateDirectoryOperationDefinition =
      describeUpdateDirectoryOperation();
    const listADAssessmentsOperationDefinition = listADAssessmentsOperation();
    const listCertificatesOperationDefinition = listCertificatesOperation();
    const listIpRoutesOperationDefinition = listIpRoutesOperation();
    const listLogSubscriptionsOperationDefinition =
      listLogSubscriptionsOperation();
    const listSchemaExtensionsOperationDefinition =
      listSchemaExtensionsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** Accepts a directory sharing request that was sent from the directory owner account. */
      acceptSharedDirectory: bindOperation(acceptSharedDirectoryOperation()),
      /** If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. AddIpRoutes adds this address block. You can also use AddIpRoutes to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. Success means AWS accepted the request. */
      addIpRoutes: bindOperation(addIpRoutesOperation()),
      /** Adds two domain controllers in the specified Region for the specified directory. Success means AWS accepted the request. */
      addRegion: bindOperation(addRegionOperation()),
      /** Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource. Success means AWS accepted the request. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; Initializing, CreatingSnapshot, and UpdatingSchema. Success means AWS accepted the request. */
      cancelSchemaExtension: bindOperation(cancelSchemaExtensionOperation()),
      /** Creates an AD Connector to connect to a self-managed directory. */
      connectDirectory: bindOperation(connectDirectoryOperation()),
      /** Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as http://.awsapps.com. */
      createAlias: bindOperation(createAliasOperation()),
      /** Creates an Active Directory computer object in the specified directory. */
      createComputer: bindOperation(createComputerOperation()),
      /** Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain. Success means AWS accepted the request. */
      createConditionalForwarder: bindOperation(
        createConditionalForwarderOperation(),
      ),
      /** Creates a Simple AD directory. For more information, see Simple Active Directory in the Directory Service Admin Guide. */
      createDirectory: bindOperation(createDirectoryOperation()),
      /** Creates a hybrid directory that connects your self-managed Active Directory (AD) infrastructure and Amazon Web Services. */
      createHybridAD: bindOperation(createHybridADOperation()),
      /** Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account. Success means AWS accepted the request. */
      createLogSubscription: bindOperation(createLogSubscriptionOperation()),
      /** Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see Managed Microsoft AD in the Directory Service Admin Guide. */
      createMicrosoftAD: bindOperation(createMicrosoftADOperation()),
      /** Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud. */
      createSnapshot: bindOperation(createSnapshotOperation()),
      /** Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials. */
      createTrust: bindOperation(createTrustOperation()),
      /** Deletes a directory assessment and all associated data. This operation permanently removes the assessment results, validation reports, and configuration information. */
      deleteADAssessment: bindOperation(deleteADAssessmentOperation()),
      /** Deletes a conditional forwarder that has been set up for your Amazon Web Services directory. Success means AWS accepted the request. */
      deleteConditionalForwarder: bindOperation(
        deleteConditionalForwarderOperation(),
      ),
      /** Deletes an Directory Service directory. */
      deleteDirectory: bindOperation(deleteDirectoryOperation()),
      /** Deletes the specified log subscription. Success means AWS accepted the request. */
      deleteLogSubscription: bindOperation(deleteLogSubscriptionOperation()),
      /** Deletes a directory snapshot. */
      deleteSnapshot: bindOperation(deleteSnapshotOperation()),
      /** Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain. */
      deleteTrust: bindOperation(deleteTrustOperation()),
      /** Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication. Success means AWS accepted the request. */
      deregisterCertificate: bindOperation(deregisterCertificateOperation()),
      /** Removes the specified directory as a publisher to the specified Amazon SNS topic. Success means AWS accepted the request. */
      deregisterEventTopic: bindOperation(deregisterEventTopicOperation()),
      /** Retrieves detailed information about a directory assessment, including its current status, validation results, and configuration details. Use this operation to monitor assessment progress and review results. */
      describeADAssessment: bindOperation(describeADAssessmentOperation()),
      /** Retrieves detailed information about the certificate authority (CA) enrollment policy for the specified directory. This policy determines how client certificates are automatically enrolled and managed through Amazon Web Services Private Certificate Authority. */
      describeCAEnrollmentPolicy: bindOperation(
        describeCAEnrollmentPolicyOperation(),
      ),
      /** Displays information about the certificate registered for secure LDAP or client certificate authentication. */
      describeCertificate: bindOperation(describeCertificateOperation()),
      /** Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only SmartCard is supported. This call returns one page. Use describeClientAuthenticationSettingsPages to read subsequent pages. */
      describeClientAuthenticationSettings: bindOperation(
        describeClientAuthenticationSettingsOperationDefinition,
      ),
      /** Obtains information about the conditional forwarders for this account. */
      describeConditionalForwarders: bindOperation(
        describeConditionalForwardersOperation(),
      ),
      /** Obtains information about the directories that belong to this account. This call returns one page. Use describeDirectoriesPages to read subsequent pages. */
      describeDirectories: bindOperation(
        describeDirectoriesOperationDefinition,
      ),
      /** Obtains status of directory data access enablement through the Directory Service Data API for the specified directory. */
      describeDirectoryDataAccess: bindOperation(
        describeDirectoryDataAccessOperation(),
      ),
      /** Provides information about any domain controllers in your directory. This call returns one page. Use describeDomainControllersPages to read subsequent pages. */
      describeDomainControllers: bindOperation(
        describeDomainControllersOperationDefinition,
      ),
      /** Obtains information about which Amazon SNS topics receive status messages from the specified directory. */
      describeEventTopics: bindOperation(describeEventTopicsOperation()),
      /** Retrieves information about update activities for a hybrid directory. This operation provides details about configuration changes, administrator account updates, and self-managed instance settings (IDs and DNS IPs). */
      describeHybridADUpdate: bindOperation(describeHybridADUpdateOperation()),
      /** Describes the status of LDAP security for the specified directory. This call returns one page. Use describeLDAPSSettingsPages to read subsequent pages. */
      describeLDAPSSettings: bindOperation(
        describeLDAPSSettingsOperationDefinition,
      ),
      /** Provides information about the Regions that are configured for multi-Region replication. This call returns one page. Use describeRegionsPages to read subsequent pages. */
      describeRegions: bindOperation(describeRegionsOperationDefinition),
      /** Retrieves information about the configurable settings for the specified directory. */
      describeSettings: bindOperation(describeSettingsOperation()),
      /** Returns the shared directories in your account. This call returns one page. Use describeSharedDirectoriesPages to read subsequent pages. */
      describeSharedDirectories: bindOperation(
        describeSharedDirectoriesOperationDefinition,
      ),
      /** Obtains information about the directory snapshots that belong to this account. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
      describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
      /** Obtains information about the trust relationships for this account. This call returns one page. Use describeTrustsPages to read subsequent pages. */
      describeTrusts: bindOperation(describeTrustsOperationDefinition),
      /** Describes the updates of a directory for a particular update type. This call returns one page. Use describeUpdateDirectoryPages to read subsequent pages. */
      describeUpdateDirectory: bindOperation(
        describeUpdateDirectoryOperationDefinition,
      ),
      /** Disables the certificate authority (CA) enrollment policy for the specified directory. This stops automatic certificate enrollment and management for domain-joined clients, but does not affect existing certificates. Success means AWS accepted the request. */
      disableCAEnrollmentPolicy: bindOperation(
        disableCAEnrollmentPolicyOperation(),
      ),
      /** Disables alternative client authentication methods for the specified directory. Success means AWS accepted the request. */
      disableClientAuthentication: bindOperation(
        disableClientAuthenticationOperation(),
      ),
      /** Deactivates access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference. Success means AWS accepted the request. */
      disableDirectoryDataAccess: bindOperation(
        disableDirectoryDataAccessOperation(),
      ),
      /** Deactivates LDAP secure calls for the specified directory. Success means AWS accepted the request. */
      disableLDAPS: bindOperation(disableLDAPSOperation()),
      /** Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
      disableRadius: bindOperation(disableRadiusOperation()),
      /** Disables single-sign on for a directory. Success means AWS accepted the request. */
      disableSso: bindOperation(disableSsoOperation()),
      /** Enables certificate authority (CA) enrollment policy for the specified directory. This allows domain-joined clients to automatically request and receive certificates from the specified Amazon Web Services Private Certificate Authority. Success means AWS accepted the request. */
      enableCAEnrollmentPolicy: bindOperation(
        enableCAEnrollmentPolicyOperation(),
      ),
      /** Enables alternative client authentication methods for the specified directory. Success means AWS accepted the request. */
      enableClientAuthentication: bindOperation(
        enableClientAuthenticationOperation(),
      ),
      /** Enables access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference. Success means AWS accepted the request. */
      enableDirectoryDataAccess: bindOperation(
        enableDirectoryDataAccessOperation(),
      ),
      /** Activates the switch for the specific directory to always use LDAP secure calls. Success means AWS accepted the request. */
      enableLDAPS: bindOperation(enableLDAPSOperation()),
      /** Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
      enableRadius: bindOperation(enableRadiusOperation()),
      /** Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately. Success means AWS accepted the request. */
      enableSso: bindOperation(enableSsoOperation()),
      /** Obtains directory limit information for the current Region. */
      getDirectoryLimits: bindOperation(getDirectoryLimitsOperation()),
      /** Obtains the manual snapshot limits for a directory. */
      getSnapshotLimits: bindOperation(getSnapshotLimitsOperation()),
      /** Retrieves a list of directory assessments for the specified directory or all assessments in your account. Use this operation to monitor assessment status and manage multiple assessments. This call returns one page. Use listADAssessmentsPages to read subsequent pages. */
      listADAssessments: bindOperation(listADAssessmentsOperationDefinition),
      /** For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication. This call returns one page. Use listCertificatesPages to read subsequent pages. */
      listCertificates: bindOperation(listCertificatesOperationDefinition),
      /** Lists the address blocks that you have added to a directory. This call returns one page. Use listIpRoutesPages to read subsequent pages. */
      listIpRoutes: bindOperation(listIpRoutesOperationDefinition),
      /** Lists the active log subscriptions for the Amazon Web Services account. This call returns one page. Use listLogSubscriptionsPages to read subsequent pages. */
      listLogSubscriptions: bindOperation(
        listLogSubscriptionsOperationDefinition,
      ),
      /** Lists all schema extensions applied to a Microsoft AD Directory. This call returns one page. Use listSchemaExtensionsPages to read subsequent pages. */
      listSchemaExtensions: bindOperation(
        listSchemaExtensionsOperationDefinition,
      ),
      /** Lists all tags on a directory. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Registers a certificate for a secure LDAP or client certificate authentication. */
      registerCertificate: bindOperation(registerCertificateOperation()),
      /** Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status. Success means AWS accepted the request. */
      registerEventTopic: bindOperation(registerEventTopicOperation()),
      /** Rejects a directory sharing request that was sent from the directory owner account. */
      rejectSharedDirectory: bindOperation(rejectSharedDirectoryOperation()),
      /** Removes IP address blocks from a directory. Success means AWS accepted the request. */
      removeIpRoutes: bindOperation(removeIpRoutesOperation()),
      /** Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the DeleteDirectory API. Success means AWS accepted the request. */
      removeRegion: bindOperation(removeRegionOperation()),
      /** Removes tags from a directory. Success means AWS accepted the request. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** Resets the password for any user in your Managed Microsoft AD or Simple AD directory. Disabled users will become enabled and can be authenticated following the API call. Success means AWS accepted the request. */
      resetUserPassword: bindOperation(resetUserPasswordOperation()),
      /** Restores a directory using an existing directory snapshot. Success means AWS accepted the request. */
      restoreFromSnapshot: bindOperation(restoreFromSnapshotOperation()),
      /** Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region. */
      shareDirectory: bindOperation(shareDirectoryOperation()),
      /** Initiates a directory assessment to validate your self-managed AD environment for hybrid domain join. The assessment checks compatibility and connectivity of the self-managed AD environment. */
      startADAssessment: bindOperation(startADAssessmentOperation()),
      /** Applies a schema extension to a Microsoft AD directory. */
      startSchemaExtension: bindOperation(startSchemaExtensionOperation()),
      /** Stops the directory sharing between the directory owner and consumer accounts. */
      unshareDirectory: bindOperation(unshareDirectoryOperation()),
      /** Updates a conditional forwarder that has been set up for your Amazon Web Services directory. Success means AWS accepted the request. */
      updateConditionalForwarder: bindOperation(
        updateConditionalForwarderOperation(),
      ),
      /** Updates directory configuration for the specified update type. Success means AWS accepted the request. */
      updateDirectorySetup: bindOperation(updateDirectorySetupOperation()),
      /** Updates the configuration of an existing hybrid directory. You can recover hybrid directory administrator account or modify self-managed instance settings. */
      updateHybridAD: bindOperation(updateHybridADOperation()),
      /** Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request. Success means AWS accepted the request. */
      updateNumberOfDomainControllers: bindOperation(
        updateNumberOfDomainControllersOperation(),
      ),
      /** Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory. Success means AWS accepted the request. */
      updateRadius: bindOperation(updateRadiusOperation()),
      /** Updates the configurable settings for the specified directory. */
      updateSettings: bindOperation(updateSettingsOperation()),
      /** Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory. */
      updateTrust: bindOperation(updateTrustOperation()),
      /** Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships. */
      verifyTrust: bindOperation(verifyTrustOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClientAuthenticationSettingsPages: bindOperationPages(
        describeClientAuthenticationSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDirectoriesPages: bindOperationPages(
        describeDirectoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDomainControllersPages: bindOperationPages(
        describeDomainControllersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeLDAPSSettingsPages: bindOperationPages(
        describeLDAPSSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegionsPages: bindOperationPages(
        describeRegionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSharedDirectoriesPages: bindOperationPages(
        describeSharedDirectoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSnapshotsPages: bindOperationPages(
        describeSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustsPages: bindOperationPages(
        describeTrustsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUpdateDirectoryPages: bindOperationPages(
        describeUpdateDirectoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listADAssessmentsPages: bindOperationPages(
        listADAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCertificatesPages: bindOperationPages(
        listCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIpRoutesPages: bindOperationPages(listIpRoutesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLogSubscriptionsPages: bindOperationPages(
        listLogSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemaExtensionsPages: bindOperationPages(
        listSchemaExtensionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
