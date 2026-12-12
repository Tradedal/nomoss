import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AccountSetupInProgressException as Schemas_AccountSetupInProgressException,
  AllocateStaticIpRequest as Schemas_AllocateStaticIpRequest,
  AllocateStaticIpResult as Schemas_AllocateStaticIpResult,
  AttachCertificateToDistributionRequest as Schemas_AttachCertificateToDistributionRequest,
  AttachCertificateToDistributionResult as Schemas_AttachCertificateToDistributionResult,
  AttachDiskRequest as Schemas_AttachDiskRequest,
  AttachDiskResult as Schemas_AttachDiskResult,
  AttachInstancesToLoadBalancerRequest as Schemas_AttachInstancesToLoadBalancerRequest,
  AttachInstancesToLoadBalancerResult as Schemas_AttachInstancesToLoadBalancerResult,
  AttachLoadBalancerTlsCertificateRequest as Schemas_AttachLoadBalancerTlsCertificateRequest,
  AttachLoadBalancerTlsCertificateResult as Schemas_AttachLoadBalancerTlsCertificateResult,
  AttachStaticIpRequest as Schemas_AttachStaticIpRequest,
  AttachStaticIpResult as Schemas_AttachStaticIpResult,
  CloseInstancePublicPortsRequest as Schemas_CloseInstancePublicPortsRequest,
  CloseInstancePublicPortsResult as Schemas_CloseInstancePublicPortsResult,
  ContainerServicesListResult as Schemas_ContainerServicesListResult,
  CopySnapshotRequest as Schemas_CopySnapshotRequest,
  CopySnapshotResult as Schemas_CopySnapshotResult,
  CreateBucketAccessKeyRequest as Schemas_CreateBucketAccessKeyRequest,
  CreateBucketAccessKeyResult as Schemas_CreateBucketAccessKeyResult,
  CreateBucketRequest as Schemas_CreateBucketRequest,
  CreateBucketResult as Schemas_CreateBucketResult,
  CreateCertificateRequest as Schemas_CreateCertificateRequest,
  CreateCertificateResult as Schemas_CreateCertificateResult,
  CreateCloudFormationStackRequest as Schemas_CreateCloudFormationStackRequest,
  CreateCloudFormationStackResult as Schemas_CreateCloudFormationStackResult,
  CreateContactMethodRequest as Schemas_CreateContactMethodRequest,
  CreateContactMethodResult as Schemas_CreateContactMethodResult,
  CreateContainerServiceDeploymentRequest as Schemas_CreateContainerServiceDeploymentRequest,
  CreateContainerServiceDeploymentResult as Schemas_CreateContainerServiceDeploymentResult,
  CreateContainerServiceRegistryLoginRequest as Schemas_CreateContainerServiceRegistryLoginRequest,
  CreateContainerServiceRegistryLoginResult as Schemas_CreateContainerServiceRegistryLoginResult,
  CreateContainerServiceRequest as Schemas_CreateContainerServiceRequest,
  CreateContainerServiceResult as Schemas_CreateContainerServiceResult,
  CreateDiskFromSnapshotRequest as Schemas_CreateDiskFromSnapshotRequest,
  CreateDiskFromSnapshotResult as Schemas_CreateDiskFromSnapshotResult,
  CreateDiskRequest as Schemas_CreateDiskRequest,
  CreateDiskResult as Schemas_CreateDiskResult,
  CreateDiskSnapshotRequest as Schemas_CreateDiskSnapshotRequest,
  CreateDiskSnapshotResult as Schemas_CreateDiskSnapshotResult,
  CreateDistributionRequest as Schemas_CreateDistributionRequest,
  CreateDistributionResult as Schemas_CreateDistributionResult,
  CreateDomainEntryRequest as Schemas_CreateDomainEntryRequest,
  CreateDomainEntryResult as Schemas_CreateDomainEntryResult,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResult as Schemas_CreateDomainResult,
  CreateGUISessionAccessDetailsRequest as Schemas_CreateGUISessionAccessDetailsRequest,
  CreateGUISessionAccessDetailsResult as Schemas_CreateGUISessionAccessDetailsResult,
  CreateInstanceSnapshotRequest as Schemas_CreateInstanceSnapshotRequest,
  CreateInstanceSnapshotResult as Schemas_CreateInstanceSnapshotResult,
  CreateInstancesFromSnapshotRequest as Schemas_CreateInstancesFromSnapshotRequest,
  CreateInstancesFromSnapshotResult as Schemas_CreateInstancesFromSnapshotResult,
  CreateInstancesRequest as Schemas_CreateInstancesRequest,
  CreateInstancesResult as Schemas_CreateInstancesResult,
  CreateKeyPairRequest as Schemas_CreateKeyPairRequest,
  CreateKeyPairResult as Schemas_CreateKeyPairResult,
  CreateLoadBalancerRequest as Schemas_CreateLoadBalancerRequest,
  CreateLoadBalancerResult as Schemas_CreateLoadBalancerResult,
  CreateLoadBalancerTlsCertificateRequest as Schemas_CreateLoadBalancerTlsCertificateRequest,
  CreateLoadBalancerTlsCertificateResult as Schemas_CreateLoadBalancerTlsCertificateResult,
  CreateRelationalDatabaseFromSnapshotRequest as Schemas_CreateRelationalDatabaseFromSnapshotRequest,
  CreateRelationalDatabaseFromSnapshotResult as Schemas_CreateRelationalDatabaseFromSnapshotResult,
  CreateRelationalDatabaseRequest as Schemas_CreateRelationalDatabaseRequest,
  CreateRelationalDatabaseResult as Schemas_CreateRelationalDatabaseResult,
  CreateRelationalDatabaseSnapshotRequest as Schemas_CreateRelationalDatabaseSnapshotRequest,
  CreateRelationalDatabaseSnapshotResult as Schemas_CreateRelationalDatabaseSnapshotResult,
  DeleteAlarmRequest as Schemas_DeleteAlarmRequest,
  DeleteAlarmResult as Schemas_DeleteAlarmResult,
  DeleteAutoSnapshotRequest as Schemas_DeleteAutoSnapshotRequest,
  DeleteAutoSnapshotResult as Schemas_DeleteAutoSnapshotResult,
  DeleteBucketAccessKeyRequest as Schemas_DeleteBucketAccessKeyRequest,
  DeleteBucketAccessKeyResult as Schemas_DeleteBucketAccessKeyResult,
  DeleteBucketRequest as Schemas_DeleteBucketRequest,
  DeleteBucketResult as Schemas_DeleteBucketResult,
  DeleteCertificateRequest as Schemas_DeleteCertificateRequest,
  DeleteCertificateResult as Schemas_DeleteCertificateResult,
  DeleteContactMethodRequest as Schemas_DeleteContactMethodRequest,
  DeleteContactMethodResult as Schemas_DeleteContactMethodResult,
  DeleteContainerImageRequest as Schemas_DeleteContainerImageRequest,
  DeleteContainerServiceRequest as Schemas_DeleteContainerServiceRequest,
  DeleteDiskRequest as Schemas_DeleteDiskRequest,
  DeleteDiskResult as Schemas_DeleteDiskResult,
  DeleteDiskSnapshotRequest as Schemas_DeleteDiskSnapshotRequest,
  DeleteDiskSnapshotResult as Schemas_DeleteDiskSnapshotResult,
  DeleteDistributionRequest as Schemas_DeleteDistributionRequest,
  DeleteDistributionResult as Schemas_DeleteDistributionResult,
  DeleteDomainEntryRequest as Schemas_DeleteDomainEntryRequest,
  DeleteDomainEntryResult as Schemas_DeleteDomainEntryResult,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteDomainResult as Schemas_DeleteDomainResult,
  DeleteInstanceRequest as Schemas_DeleteInstanceRequest,
  DeleteInstanceResult as Schemas_DeleteInstanceResult,
  DeleteInstanceSnapshotRequest as Schemas_DeleteInstanceSnapshotRequest,
  DeleteInstanceSnapshotResult as Schemas_DeleteInstanceSnapshotResult,
  DeleteKeyPairRequest as Schemas_DeleteKeyPairRequest,
  DeleteKeyPairResult as Schemas_DeleteKeyPairResult,
  DeleteKnownHostKeysRequest as Schemas_DeleteKnownHostKeysRequest,
  DeleteKnownHostKeysResult as Schemas_DeleteKnownHostKeysResult,
  DeleteLoadBalancerRequest as Schemas_DeleteLoadBalancerRequest,
  DeleteLoadBalancerResult as Schemas_DeleteLoadBalancerResult,
  DeleteLoadBalancerTlsCertificateRequest as Schemas_DeleteLoadBalancerTlsCertificateRequest,
  DeleteLoadBalancerTlsCertificateResult as Schemas_DeleteLoadBalancerTlsCertificateResult,
  DeleteRelationalDatabaseRequest as Schemas_DeleteRelationalDatabaseRequest,
  DeleteRelationalDatabaseResult as Schemas_DeleteRelationalDatabaseResult,
  DeleteRelationalDatabaseSnapshotRequest as Schemas_DeleteRelationalDatabaseSnapshotRequest,
  DeleteRelationalDatabaseSnapshotResult as Schemas_DeleteRelationalDatabaseSnapshotResult,
  DetachCertificateFromDistributionRequest as Schemas_DetachCertificateFromDistributionRequest,
  DetachCertificateFromDistributionResult as Schemas_DetachCertificateFromDistributionResult,
  DetachDiskRequest as Schemas_DetachDiskRequest,
  DetachDiskResult as Schemas_DetachDiskResult,
  DetachInstancesFromLoadBalancerRequest as Schemas_DetachInstancesFromLoadBalancerRequest,
  DetachInstancesFromLoadBalancerResult as Schemas_DetachInstancesFromLoadBalancerResult,
  DetachStaticIpRequest as Schemas_DetachStaticIpRequest,
  DetachStaticIpResult as Schemas_DetachStaticIpResult,
  DisableAddOnRequest as Schemas_DisableAddOnRequest,
  DisableAddOnResult as Schemas_DisableAddOnResult,
  DownloadDefaultKeyPairRequest as Schemas_DownloadDefaultKeyPairRequest,
  DownloadDefaultKeyPairResult as Schemas_DownloadDefaultKeyPairResult,
  EnableAddOnRequest as Schemas_EnableAddOnRequest,
  EnableAddOnResult as Schemas_EnableAddOnResult,
  ExportSnapshotRequest as Schemas_ExportSnapshotRequest,
  ExportSnapshotResult as Schemas_ExportSnapshotResult,
  GetActiveNamesRequest as Schemas_GetActiveNamesRequest,
  GetActiveNamesResult as Schemas_GetActiveNamesResult,
  GetAlarmsRequest as Schemas_GetAlarmsRequest,
  GetAlarmsResult as Schemas_GetAlarmsResult,
  GetAutoSnapshotsRequest as Schemas_GetAutoSnapshotsRequest,
  GetAutoSnapshotsResult as Schemas_GetAutoSnapshotsResult,
  GetBlueprintsRequest as Schemas_GetBlueprintsRequest,
  GetBlueprintsResult as Schemas_GetBlueprintsResult,
  GetBucketAccessKeysRequest as Schemas_GetBucketAccessKeysRequest,
  GetBucketAccessKeysResult as Schemas_GetBucketAccessKeysResult,
  GetBucketBundlesRequest as Schemas_GetBucketBundlesRequest,
  GetBucketBundlesResult as Schemas_GetBucketBundlesResult,
  GetBucketMetricDataRequest as Schemas_GetBucketMetricDataRequest,
  GetBucketMetricDataResult as Schemas_GetBucketMetricDataResult,
  GetBucketsRequest as Schemas_GetBucketsRequest,
  GetBucketsResult as Schemas_GetBucketsResult,
  GetBundlesRequest as Schemas_GetBundlesRequest,
  GetBundlesResult as Schemas_GetBundlesResult,
  GetCertificatesRequest as Schemas_GetCertificatesRequest,
  GetCertificatesResult as Schemas_GetCertificatesResult,
  GetCloudFormationStackRecordsRequest as Schemas_GetCloudFormationStackRecordsRequest,
  GetCloudFormationStackRecordsResult as Schemas_GetCloudFormationStackRecordsResult,
  GetContactMethodsRequest as Schemas_GetContactMethodsRequest,
  GetContactMethodsResult as Schemas_GetContactMethodsResult,
  GetContainerAPIMetadataRequest as Schemas_GetContainerAPIMetadataRequest,
  GetContainerAPIMetadataResult as Schemas_GetContainerAPIMetadataResult,
  GetContainerImagesRequest as Schemas_GetContainerImagesRequest,
  GetContainerImagesResult as Schemas_GetContainerImagesResult,
  GetContainerLogRequest as Schemas_GetContainerLogRequest,
  GetContainerLogResult as Schemas_GetContainerLogResult,
  GetContainerServiceDeploymentsRequest as Schemas_GetContainerServiceDeploymentsRequest,
  GetContainerServiceDeploymentsResult as Schemas_GetContainerServiceDeploymentsResult,
  GetContainerServiceMetricDataRequest as Schemas_GetContainerServiceMetricDataRequest,
  GetContainerServiceMetricDataResult as Schemas_GetContainerServiceMetricDataResult,
  GetContainerServicePowersRequest as Schemas_GetContainerServicePowersRequest,
  GetContainerServicePowersResult as Schemas_GetContainerServicePowersResult,
  GetContainerServicesRequest as Schemas_GetContainerServicesRequest,
  GetCostEstimateRequest as Schemas_GetCostEstimateRequest,
  GetCostEstimateResult as Schemas_GetCostEstimateResult,
  GetDiskRequest as Schemas_GetDiskRequest,
  GetDiskResult as Schemas_GetDiskResult,
  GetDiskSnapshotRequest as Schemas_GetDiskSnapshotRequest,
  GetDiskSnapshotResult as Schemas_GetDiskSnapshotResult,
  GetDiskSnapshotsRequest as Schemas_GetDiskSnapshotsRequest,
  GetDiskSnapshotsResult as Schemas_GetDiskSnapshotsResult,
  GetDisksRequest as Schemas_GetDisksRequest,
  GetDisksResult as Schemas_GetDisksResult,
  GetDistributionBundlesRequest as Schemas_GetDistributionBundlesRequest,
  GetDistributionBundlesResult as Schemas_GetDistributionBundlesResult,
  GetDistributionLatestCacheResetRequest as Schemas_GetDistributionLatestCacheResetRequest,
  GetDistributionLatestCacheResetResult as Schemas_GetDistributionLatestCacheResetResult,
  GetDistributionMetricDataRequest as Schemas_GetDistributionMetricDataRequest,
  GetDistributionMetricDataResult as Schemas_GetDistributionMetricDataResult,
  GetDistributionsRequest as Schemas_GetDistributionsRequest,
  GetDistributionsResult as Schemas_GetDistributionsResult,
  GetDomainRequest as Schemas_GetDomainRequest,
  GetDomainResult as Schemas_GetDomainResult,
  GetDomainsRequest as Schemas_GetDomainsRequest,
  GetDomainsResult as Schemas_GetDomainsResult,
  GetExportSnapshotRecordsRequest as Schemas_GetExportSnapshotRecordsRequest,
  GetExportSnapshotRecordsResult as Schemas_GetExportSnapshotRecordsResult,
  GetInstanceAccessDetailsRequest as Schemas_GetInstanceAccessDetailsRequest,
  GetInstanceAccessDetailsResult as Schemas_GetInstanceAccessDetailsResult,
  GetInstanceMetricDataRequest as Schemas_GetInstanceMetricDataRequest,
  GetInstanceMetricDataResult as Schemas_GetInstanceMetricDataResult,
  GetInstancePortStatesRequest as Schemas_GetInstancePortStatesRequest,
  GetInstancePortStatesResult as Schemas_GetInstancePortStatesResult,
  GetInstanceRequest as Schemas_GetInstanceRequest,
  GetInstanceResult as Schemas_GetInstanceResult,
  GetInstanceSnapshotRequest as Schemas_GetInstanceSnapshotRequest,
  GetInstanceSnapshotResult as Schemas_GetInstanceSnapshotResult,
  GetInstanceSnapshotsRequest as Schemas_GetInstanceSnapshotsRequest,
  GetInstanceSnapshotsResult as Schemas_GetInstanceSnapshotsResult,
  GetInstanceStateRequest as Schemas_GetInstanceStateRequest,
  GetInstanceStateResult as Schemas_GetInstanceStateResult,
  GetInstancesRequest as Schemas_GetInstancesRequest,
  GetInstancesResult as Schemas_GetInstancesResult,
  GetKeyPairRequest as Schemas_GetKeyPairRequest,
  GetKeyPairResult as Schemas_GetKeyPairResult,
  GetKeyPairsRequest as Schemas_GetKeyPairsRequest,
  GetKeyPairsResult as Schemas_GetKeyPairsResult,
  GetLoadBalancerMetricDataRequest as Schemas_GetLoadBalancerMetricDataRequest,
  GetLoadBalancerMetricDataResult as Schemas_GetLoadBalancerMetricDataResult,
  GetLoadBalancerRequest as Schemas_GetLoadBalancerRequest,
  GetLoadBalancerResult as Schemas_GetLoadBalancerResult,
  GetLoadBalancersRequest as Schemas_GetLoadBalancersRequest,
  GetLoadBalancersResult as Schemas_GetLoadBalancersResult,
  GetLoadBalancerTlsCertificatesRequest as Schemas_GetLoadBalancerTlsCertificatesRequest,
  GetLoadBalancerTlsCertificatesResult as Schemas_GetLoadBalancerTlsCertificatesResult,
  GetLoadBalancerTlsPoliciesRequest as Schemas_GetLoadBalancerTlsPoliciesRequest,
  GetLoadBalancerTlsPoliciesResult as Schemas_GetLoadBalancerTlsPoliciesResult,
  GetOperationRequest as Schemas_GetOperationRequest,
  GetOperationResult as Schemas_GetOperationResult,
  GetOperationsForResourceRequest as Schemas_GetOperationsForResourceRequest,
  GetOperationsForResourceResult as Schemas_GetOperationsForResourceResult,
  GetOperationsRequest as Schemas_GetOperationsRequest,
  GetOperationsResult as Schemas_GetOperationsResult,
  GetProfileRequest as Schemas_GetProfileRequest,
  GetProfileResult as Schemas_GetProfileResult,
  GetRegionsRequest as Schemas_GetRegionsRequest,
  GetRegionsResult as Schemas_GetRegionsResult,
  GetRelationalDatabaseBlueprintsRequest as Schemas_GetRelationalDatabaseBlueprintsRequest,
  GetRelationalDatabaseBlueprintsResult as Schemas_GetRelationalDatabaseBlueprintsResult,
  GetRelationalDatabaseBundlesRequest as Schemas_GetRelationalDatabaseBundlesRequest,
  GetRelationalDatabaseBundlesResult as Schemas_GetRelationalDatabaseBundlesResult,
  GetRelationalDatabaseEventsRequest as Schemas_GetRelationalDatabaseEventsRequest,
  GetRelationalDatabaseEventsResult as Schemas_GetRelationalDatabaseEventsResult,
  GetRelationalDatabaseLogEventsRequest as Schemas_GetRelationalDatabaseLogEventsRequest,
  GetRelationalDatabaseLogEventsResult as Schemas_GetRelationalDatabaseLogEventsResult,
  GetRelationalDatabaseLogStreamsRequest as Schemas_GetRelationalDatabaseLogStreamsRequest,
  GetRelationalDatabaseLogStreamsResult as Schemas_GetRelationalDatabaseLogStreamsResult,
  GetRelationalDatabaseMasterUserPasswordRequest as Schemas_GetRelationalDatabaseMasterUserPasswordRequest,
  GetRelationalDatabaseMasterUserPasswordResult as Schemas_GetRelationalDatabaseMasterUserPasswordResult,
  GetRelationalDatabaseMetricDataRequest as Schemas_GetRelationalDatabaseMetricDataRequest,
  GetRelationalDatabaseMetricDataResult as Schemas_GetRelationalDatabaseMetricDataResult,
  GetRelationalDatabaseParametersRequest as Schemas_GetRelationalDatabaseParametersRequest,
  GetRelationalDatabaseParametersResult as Schemas_GetRelationalDatabaseParametersResult,
  GetRelationalDatabaseRequest as Schemas_GetRelationalDatabaseRequest,
  GetRelationalDatabaseResult as Schemas_GetRelationalDatabaseResult,
  GetRelationalDatabaseSnapshotRequest as Schemas_GetRelationalDatabaseSnapshotRequest,
  GetRelationalDatabaseSnapshotResult as Schemas_GetRelationalDatabaseSnapshotResult,
  GetRelationalDatabaseSnapshotsRequest as Schemas_GetRelationalDatabaseSnapshotsRequest,
  GetRelationalDatabaseSnapshotsResult as Schemas_GetRelationalDatabaseSnapshotsResult,
  GetRelationalDatabasesRequest as Schemas_GetRelationalDatabasesRequest,
  GetRelationalDatabasesResult as Schemas_GetRelationalDatabasesResult,
  GetSetupHistoryRequest as Schemas_GetSetupHistoryRequest,
  GetSetupHistoryResult as Schemas_GetSetupHistoryResult,
  GetStaticIpRequest as Schemas_GetStaticIpRequest,
  GetStaticIpResult as Schemas_GetStaticIpResult,
  GetStaticIpsRequest as Schemas_GetStaticIpsRequest,
  GetStaticIpsResult as Schemas_GetStaticIpsResult,
  ImportKeyPairRequest as Schemas_ImportKeyPairRequest,
  ImportKeyPairResult as Schemas_ImportKeyPairResult,
  InvalidInputException as Schemas_InvalidInputException,
  IsVpcPeeredRequest as Schemas_IsVpcPeeredRequest,
  IsVpcPeeredResult as Schemas_IsVpcPeeredResult,
  NotFoundException as Schemas_NotFoundException,
  OpenInstancePublicPortsRequest as Schemas_OpenInstancePublicPortsRequest,
  OpenInstancePublicPortsResult as Schemas_OpenInstancePublicPortsResult,
  OperationFailureException as Schemas_OperationFailureException,
  PeerVpcRequest as Schemas_PeerVpcRequest,
  PeerVpcResult as Schemas_PeerVpcResult,
  PutAlarmRequest as Schemas_PutAlarmRequest,
  PutAlarmResult as Schemas_PutAlarmResult,
  PutInstancePublicPortsRequest as Schemas_PutInstancePublicPortsRequest,
  PutInstancePublicPortsResult as Schemas_PutInstancePublicPortsResult,
  RebootInstanceRequest as Schemas_RebootInstanceRequest,
  RebootInstanceResult as Schemas_RebootInstanceResult,
  RebootRelationalDatabaseRequest as Schemas_RebootRelationalDatabaseRequest,
  RebootRelationalDatabaseResult as Schemas_RebootRelationalDatabaseResult,
  RegionSetupInProgressException as Schemas_RegionSetupInProgressException,
  RegisterContainerImageRequest as Schemas_RegisterContainerImageRequest,
  RegisterContainerImageResult as Schemas_RegisterContainerImageResult,
  ReleaseStaticIpRequest as Schemas_ReleaseStaticIpRequest,
  ReleaseStaticIpResult as Schemas_ReleaseStaticIpResult,
  ResetDistributionCacheRequest as Schemas_ResetDistributionCacheRequest,
  ResetDistributionCacheResult as Schemas_ResetDistributionCacheResult,
  SendContactMethodVerificationRequest as Schemas_SendContactMethodVerificationRequest,
  SendContactMethodVerificationResult as Schemas_SendContactMethodVerificationResult,
  ServiceException as Schemas_ServiceException,
  SetIpAddressTypeRequest as Schemas_SetIpAddressTypeRequest,
  SetIpAddressTypeResult as Schemas_SetIpAddressTypeResult,
  SetResourceAccessForBucketRequest as Schemas_SetResourceAccessForBucketRequest,
  SetResourceAccessForBucketResult as Schemas_SetResourceAccessForBucketResult,
  SetupInstanceHttpsRequest as Schemas_SetupInstanceHttpsRequest,
  SetupInstanceHttpsResult as Schemas_SetupInstanceHttpsResult,
  StartGUISessionRequest as Schemas_StartGUISessionRequest,
  StartGUISessionResult as Schemas_StartGUISessionResult,
  StartInstanceRequest as Schemas_StartInstanceRequest,
  StartInstanceResult as Schemas_StartInstanceResult,
  StartRelationalDatabaseRequest as Schemas_StartRelationalDatabaseRequest,
  StartRelationalDatabaseResult as Schemas_StartRelationalDatabaseResult,
  StopGUISessionRequest as Schemas_StopGUISessionRequest,
  StopGUISessionResult as Schemas_StopGUISessionResult,
  StopInstanceRequest as Schemas_StopInstanceRequest,
  StopInstanceResult as Schemas_StopInstanceResult,
  StopRelationalDatabaseRequest as Schemas_StopRelationalDatabaseRequest,
  StopRelationalDatabaseResult as Schemas_StopRelationalDatabaseResult,
  TagResourceRequest as Schemas_TagResourceRequest,
  TagResourceResult as Schemas_TagResourceResult,
  TestAlarmRequest as Schemas_TestAlarmRequest,
  TestAlarmResult as Schemas_TestAlarmResult,
  UnauthenticatedException as Schemas_UnauthenticatedException,
  UnpeerVpcRequest as Schemas_UnpeerVpcRequest,
  UnpeerVpcResult as Schemas_UnpeerVpcResult,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UntagResourceResult as Schemas_UntagResourceResult,
  UpdateBucketBundleRequest as Schemas_UpdateBucketBundleRequest,
  UpdateBucketBundleResult as Schemas_UpdateBucketBundleResult,
  UpdateBucketRequest as Schemas_UpdateBucketRequest,
  UpdateBucketResult as Schemas_UpdateBucketResult,
  UpdateContainerServiceRequest as Schemas_UpdateContainerServiceRequest,
  UpdateContainerServiceResult as Schemas_UpdateContainerServiceResult,
  UpdateDistributionBundleRequest as Schemas_UpdateDistributionBundleRequest,
  UpdateDistributionBundleResult as Schemas_UpdateDistributionBundleResult,
  UpdateDistributionRequest as Schemas_UpdateDistributionRequest,
  UpdateDistributionResult as Schemas_UpdateDistributionResult,
  UpdateDomainEntryRequest as Schemas_UpdateDomainEntryRequest,
  UpdateDomainEntryResult as Schemas_UpdateDomainEntryResult,
  UpdateInstanceMetadataOptionsRequest as Schemas_UpdateInstanceMetadataOptionsRequest,
  UpdateInstanceMetadataOptionsResult as Schemas_UpdateInstanceMetadataOptionsResult,
  UpdateLoadBalancerAttributeRequest as Schemas_UpdateLoadBalancerAttributeRequest,
  UpdateLoadBalancerAttributeResult as Schemas_UpdateLoadBalancerAttributeResult,
  UpdateRelationalDatabaseParametersRequest as Schemas_UpdateRelationalDatabaseParametersRequest,
  UpdateRelationalDatabaseParametersResult as Schemas_UpdateRelationalDatabaseParametersResult,
  UpdateRelationalDatabaseRequest as Schemas_UpdateRelationalDatabaseRequest,
  UpdateRelationalDatabaseResult as Schemas_UpdateRelationalDatabaseResult,
} from "./schemas.js";

export const lightsailService: AwsServiceDefinition = {
  service: "com.amazonaws.lightsail#Lightsail_20161128",
  version: "2016-11-28",
  protocol: "awsJson1_1",
  signingName: "lightsail",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lightsail.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lightsail.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lightsail.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lightsail.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lightsail.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lightsail.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lightsail-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lightsail-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lightsail-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lightsail-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lightsail-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lightsail-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lightsail.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lightsail.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lightsail.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lightsail.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lightsail.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lightsail.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lightsail-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lightsail-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lightsail-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lightsail-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lightsail-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lightsail-fips.{region}.api.amazonwebservices.eu",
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

const lightsailErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const lightsailErrorOperationFailureException = {
  name: "OperationFailureException",
  retryable: null,
  schema: Schemas_OperationFailureException,
};

const lightsailErrorUnauthenticatedException = {
  name: "UnauthenticatedException",
  retryable: null,
  schema: Schemas_UnauthenticatedException,
};

const lightsailErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const lightsailErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const lightsailErrorAccountSetupInProgressException = {
  name: "AccountSetupInProgressException",
  retryable: null,
  schema: Schemas_AccountSetupInProgressException,
};

const lightsailErrorRegionSetupInProgressException = {
  name: "RegionSetupInProgressException",
  retryable: null,
  schema: Schemas_RegionSetupInProgressException,
};

const lightsailErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const allocateStaticIpOperation = () =>
  ({
    name: "AllocateStaticIp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AllocateStaticIp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AllocateStaticIpRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AllocateStaticIpRequest,
    output: Schemas_AllocateStaticIpResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const attachCertificateToDistributionOperation = () =>
  ({
    name: "AttachCertificateToDistribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AttachCertificateToDistribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AttachCertificateToDistributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AttachCertificateToDistributionRequest,
    output: Schemas_AttachCertificateToDistributionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const attachDiskOperation = () =>
  ({
    name: "AttachDisk",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AttachDisk",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AttachDiskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AttachDiskRequest,
    output: Schemas_AttachDiskResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const attachInstancesToLoadBalancerOperation = () =>
  ({
    name: "AttachInstancesToLoadBalancer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AttachInstancesToLoadBalancer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AttachInstancesToLoadBalancerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AttachInstancesToLoadBalancerRequest,
    output: Schemas_AttachInstancesToLoadBalancerResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const attachLoadBalancerTlsCertificateOperation = () =>
  ({
    name: "AttachLoadBalancerTlsCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AttachLoadBalancerTlsCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AttachLoadBalancerTlsCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AttachLoadBalancerTlsCertificateRequest,
    output: Schemas_AttachLoadBalancerTlsCertificateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const attachStaticIpOperation = () =>
  ({
    name: "AttachStaticIp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.AttachStaticIp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AttachStaticIpRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AttachStaticIpRequest,
    output: Schemas_AttachStaticIpResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const closeInstancePublicPortsOperation = () =>
  ({
    name: "CloseInstancePublicPorts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CloseInstancePublicPorts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CloseInstancePublicPortsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CloseInstancePublicPortsRequest,
    output: Schemas_CloseInstancePublicPortsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const copySnapshotOperation = () =>
  ({
    name: "CopySnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CopySnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CopySnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CopySnapshotRequest,
    output: Schemas_CopySnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createBucketOperation = () =>
  ({
    name: "CreateBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBucketRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBucketRequest,
    output: Schemas_CreateBucketResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createBucketAccessKeyOperation = () =>
  ({
    name: "CreateBucketAccessKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateBucketAccessKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBucketAccessKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBucketAccessKeyRequest,
    output: Schemas_CreateBucketAccessKeyResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createCertificateOperation = () =>
  ({
    name: "CreateCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCertificateRequest,
    output: Schemas_CreateCertificateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createCloudFormationStackOperation = () =>
  ({
    name: "CreateCloudFormationStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateCloudFormationStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCloudFormationStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCloudFormationStackRequest,
    output: Schemas_CreateCloudFormationStackResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createContactMethodOperation = () =>
  ({
    name: "CreateContactMethod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateContactMethod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContactMethodRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContactMethodRequest,
    output: Schemas_CreateContactMethodResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createContainerServiceOperation = () =>
  ({
    name: "CreateContainerService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateContainerService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerServiceRequest,
    output: Schemas_CreateContainerServiceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createContainerServiceDeploymentOperation = () =>
  ({
    name: "CreateContainerServiceDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateContainerServiceDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerServiceDeploymentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerServiceDeploymentRequest,
    output: Schemas_CreateContainerServiceDeploymentResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createContainerServiceRegistryLoginOperation = () =>
  ({
    name: "CreateContainerServiceRegistryLogin",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateContainerServiceRegistryLogin",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerServiceRegistryLoginRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerServiceRegistryLoginRequest,
    output: Schemas_CreateContainerServiceRegistryLoginResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDiskOperation = () =>
  ({
    name: "CreateDisk",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDisk",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDiskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDiskRequest,
    output: Schemas_CreateDiskResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDiskFromSnapshotOperation = () =>
  ({
    name: "CreateDiskFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDiskFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDiskFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDiskFromSnapshotRequest,
    output: Schemas_CreateDiskFromSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDiskSnapshotOperation = () =>
  ({
    name: "CreateDiskSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDiskSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDiskSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDiskSnapshotRequest,
    output: Schemas_CreateDiskSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDistributionOperation = () =>
  ({
    name: "CreateDistribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDistribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDistributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDistributionRequest,
    output: Schemas_CreateDistributionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createDomainEntryOperation = () =>
  ({
    name: "CreateDomainEntry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateDomainEntry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDomainEntryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDomainEntryRequest,
    output: Schemas_CreateDomainEntryResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createGUISessionAccessDetailsOperation = () =>
  ({
    name: "CreateGUISessionAccessDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateGUISessionAccessDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGUISessionAccessDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGUISessionAccessDetailsRequest,
    output: Schemas_CreateGUISessionAccessDetailsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createInstanceSnapshotOperation = () =>
  ({
    name: "CreateInstanceSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateInstanceSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateInstanceSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateInstanceSnapshotRequest,
    output: Schemas_CreateInstanceSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createInstancesOperation = () =>
  ({
    name: "CreateInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateInstancesRequest,
    output: Schemas_CreateInstancesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createInstancesFromSnapshotOperation = () =>
  ({
    name: "CreateInstancesFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateInstancesFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateInstancesFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateInstancesFromSnapshotRequest,
    output: Schemas_CreateInstancesFromSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createKeyPairOperation = () =>
  ({
    name: "CreateKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateKeyPairRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateKeyPairRequest,
    output: Schemas_CreateKeyPairResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createLoadBalancerOperation = () =>
  ({
    name: "CreateLoadBalancer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateLoadBalancer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLoadBalancerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLoadBalancerRequest,
    output: Schemas_CreateLoadBalancerResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createLoadBalancerTlsCertificateOperation = () =>
  ({
    name: "CreateLoadBalancerTlsCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateLoadBalancerTlsCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLoadBalancerTlsCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLoadBalancerTlsCertificateRequest,
    output: Schemas_CreateLoadBalancerTlsCertificateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createRelationalDatabaseOperation = () =>
  ({
    name: "CreateRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRelationalDatabaseRequest,
    output: Schemas_CreateRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createRelationalDatabaseFromSnapshotOperation = () =>
  ({
    name: "CreateRelationalDatabaseFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateRelationalDatabaseFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRelationalDatabaseFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRelationalDatabaseFromSnapshotRequest,
    output: Schemas_CreateRelationalDatabaseFromSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const createRelationalDatabaseSnapshotOperation = () =>
  ({
    name: "CreateRelationalDatabaseSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateRelationalDatabaseSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRelationalDatabaseSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRelationalDatabaseSnapshotRequest,
    output: Schemas_CreateRelationalDatabaseSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteAlarmOperation = () =>
  ({
    name: "DeleteAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteAlarm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAlarmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAlarmRequest,
    output: Schemas_DeleteAlarmResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteAutoSnapshotOperation = () =>
  ({
    name: "DeleteAutoSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteAutoSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAutoSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAutoSnapshotRequest,
    output: Schemas_DeleteAutoSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteBucketOperation = () =>
  ({
    name: "DeleteBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBucketRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBucketRequest,
    output: Schemas_DeleteBucketResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteBucketAccessKeyOperation = () =>
  ({
    name: "DeleteBucketAccessKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteBucketAccessKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBucketAccessKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBucketAccessKeyRequest,
    output: Schemas_DeleteBucketAccessKeyResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteCertificateOperation = () =>
  ({
    name: "DeleteCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCertificateRequest,
    output: Schemas_DeleteCertificateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteContactMethodOperation = () =>
  ({
    name: "DeleteContactMethod",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteContactMethod",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContactMethodRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContactMethodRequest,
    output: Schemas_DeleteContactMethodResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteContainerImageOperation = () =>
  ({
    name: "DeleteContainerImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteContainerImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerImageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteContainerServiceOperation = () =>
  ({
    name: "DeleteContainerService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteContainerService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerServiceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteDiskOperation = () =>
  ({
    name: "DeleteDisk",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteDisk",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDiskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDiskRequest,
    output: Schemas_DeleteDiskResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteDiskSnapshotOperation = () =>
  ({
    name: "DeleteDiskSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteDiskSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDiskSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDiskSnapshotRequest,
    output: Schemas_DeleteDiskSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteDistributionOperation = () =>
  ({
    name: "DeleteDistribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteDistribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDistributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDistributionRequest,
    output: Schemas_DeleteDistributionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: Schemas_DeleteDomainResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteDomainEntryOperation = () =>
  ({
    name: "DeleteDomainEntry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteDomainEntry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDomainEntryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDomainEntryRequest,
    output: Schemas_DeleteDomainEntryResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteInstanceOperation = () =>
  ({
    name: "DeleteInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteInstanceRequest,
    output: Schemas_DeleteInstanceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteInstanceSnapshotOperation = () =>
  ({
    name: "DeleteInstanceSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteInstanceSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteInstanceSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteInstanceSnapshotRequest,
    output: Schemas_DeleteInstanceSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteKeyPairOperation = () =>
  ({
    name: "DeleteKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteKeyPairRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteKeyPairRequest,
    output: Schemas_DeleteKeyPairResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteKnownHostKeysOperation = () =>
  ({
    name: "DeleteKnownHostKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteKnownHostKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteKnownHostKeysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteKnownHostKeysRequest,
    output: Schemas_DeleteKnownHostKeysResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteLoadBalancerOperation = () =>
  ({
    name: "DeleteLoadBalancer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteLoadBalancer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLoadBalancerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLoadBalancerRequest,
    output: Schemas_DeleteLoadBalancerResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteLoadBalancerTlsCertificateOperation = () =>
  ({
    name: "DeleteLoadBalancerTlsCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteLoadBalancerTlsCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLoadBalancerTlsCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLoadBalancerTlsCertificateRequest,
    output: Schemas_DeleteLoadBalancerTlsCertificateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteRelationalDatabaseOperation = () =>
  ({
    name: "DeleteRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRelationalDatabaseRequest,
    output: Schemas_DeleteRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const deleteRelationalDatabaseSnapshotOperation = () =>
  ({
    name: "DeleteRelationalDatabaseSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteRelationalDatabaseSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRelationalDatabaseSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRelationalDatabaseSnapshotRequest,
    output: Schemas_DeleteRelationalDatabaseSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const detachCertificateFromDistributionOperation = () =>
  ({
    name: "DetachCertificateFromDistribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DetachCertificateFromDistribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetachCertificateFromDistributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetachCertificateFromDistributionRequest,
    output: Schemas_DetachCertificateFromDistributionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const detachDiskOperation = () =>
  ({
    name: "DetachDisk",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DetachDisk",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetachDiskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetachDiskRequest,
    output: Schemas_DetachDiskResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const detachInstancesFromLoadBalancerOperation = () =>
  ({
    name: "DetachInstancesFromLoadBalancer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DetachInstancesFromLoadBalancer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetachInstancesFromLoadBalancerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetachInstancesFromLoadBalancerRequest,
    output: Schemas_DetachInstancesFromLoadBalancerResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const detachStaticIpOperation = () =>
  ({
    name: "DetachStaticIp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DetachStaticIp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetachStaticIpRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetachStaticIpRequest,
    output: Schemas_DetachStaticIpResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const disableAddOnOperation = () =>
  ({
    name: "DisableAddOn",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DisableAddOn",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableAddOnRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableAddOnRequest,
    output: Schemas_DisableAddOnResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const downloadDefaultKeyPairOperation = () =>
  ({
    name: "DownloadDefaultKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DownloadDefaultKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DownloadDefaultKeyPairRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DownloadDefaultKeyPairRequest,
    output: Schemas_DownloadDefaultKeyPairResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const enableAddOnOperation = () =>
  ({
    name: "EnableAddOn",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.EnableAddOn",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableAddOnRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableAddOnRequest,
    output: Schemas_EnableAddOnResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const exportSnapshotOperation = () =>
  ({
    name: "ExportSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.ExportSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ExportSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExportSnapshotRequest,
    output: Schemas_ExportSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getActiveNamesOperation = () =>
  ({
    name: "GetActiveNames",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetActiveNames",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetActiveNamesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetActiveNamesRequest,
    output: Schemas_GetActiveNamesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getAlarmsOperation = () =>
  ({
    name: "GetAlarms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetAlarms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAlarmsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAlarmsRequest,
    output: Schemas_GetAlarmsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getAutoSnapshotsOperation = () =>
  ({
    name: "GetAutoSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetAutoSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAutoSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAutoSnapshotsRequest,
    output: Schemas_GetAutoSnapshotsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBlueprintsOperation = () =>
  ({
    name: "GetBlueprints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBlueprints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBlueprintsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBlueprintsRequest,
    output: Schemas_GetBlueprintsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBucketAccessKeysOperation = () =>
  ({
    name: "GetBucketAccessKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBucketAccessKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBucketAccessKeysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBucketAccessKeysRequest,
    output: Schemas_GetBucketAccessKeysResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBucketBundlesOperation = () =>
  ({
    name: "GetBucketBundles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBucketBundles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBucketBundlesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBucketBundlesRequest,
    output: Schemas_GetBucketBundlesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBucketMetricDataOperation = () =>
  ({
    name: "GetBucketMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBucketMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBucketMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBucketMetricDataRequest,
    output: Schemas_GetBucketMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBucketsOperation = () =>
  ({
    name: "GetBuckets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBuckets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBucketsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBucketsRequest,
    output: Schemas_GetBucketsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getBundlesOperation = () =>
  ({
    name: "GetBundles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetBundles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBundlesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBundlesRequest,
    output: Schemas_GetBundlesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getCertificatesOperation = () =>
  ({
    name: "GetCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCertificatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCertificatesRequest,
    output: Schemas_GetCertificatesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getCloudFormationStackRecordsOperation = () =>
  ({
    name: "GetCloudFormationStackRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetCloudFormationStackRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCloudFormationStackRecordsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCloudFormationStackRecordsRequest,
    output: Schemas_GetCloudFormationStackRecordsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContactMethodsOperation = () =>
  ({
    name: "GetContactMethods",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContactMethods",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContactMethodsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContactMethodsRequest,
    output: Schemas_GetContactMethodsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerAPIMetadataOperation = () =>
  ({
    name: "GetContainerAPIMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerAPIMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerAPIMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerAPIMetadataRequest,
    output: Schemas_GetContainerAPIMetadataResult,
    errors: [
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerImagesOperation = () =>
  ({
    name: "GetContainerImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerImages",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerImagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerImagesRequest,
    output: Schemas_GetContainerImagesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerLogOperation = () =>
  ({
    name: "GetContainerLog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerLog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerLogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerLogRequest,
    output: Schemas_GetContainerLogResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerServiceDeploymentsOperation = () =>
  ({
    name: "GetContainerServiceDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerServiceDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerServiceDeploymentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerServiceDeploymentsRequest,
    output: Schemas_GetContainerServiceDeploymentsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerServiceMetricDataOperation = () =>
  ({
    name: "GetContainerServiceMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerServiceMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerServiceMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerServiceMetricDataRequest,
    output: Schemas_GetContainerServiceMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerServicePowersOperation = () =>
  ({
    name: "GetContainerServicePowers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerServicePowers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerServicePowersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerServicePowersRequest,
    output: Schemas_GetContainerServicePowersResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getContainerServicesOperation = () =>
  ({
    name: "GetContainerServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetContainerServices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerServicesRequest,
    output: Schemas_ContainerServicesListResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getCostEstimateOperation = () =>
  ({
    name: "GetCostEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetCostEstimate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCostEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCostEstimateRequest,
    output: Schemas_GetCostEstimateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDiskOperation = () =>
  ({
    name: "GetDisk",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDisk",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDiskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDiskRequest,
    output: Schemas_GetDiskResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDiskSnapshotOperation = () =>
  ({
    name: "GetDiskSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDiskSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDiskSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDiskSnapshotRequest,
    output: Schemas_GetDiskSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDiskSnapshotsOperation = () =>
  ({
    name: "GetDiskSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDiskSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDiskSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDiskSnapshotsRequest,
    output: Schemas_GetDiskSnapshotsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDisksOperation = () =>
  ({
    name: "GetDisks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDisks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDisksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDisksRequest,
    output: Schemas_GetDisksResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDistributionBundlesOperation = () =>
  ({
    name: "GetDistributionBundles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDistributionBundles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDistributionBundlesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDistributionBundlesRequest,
    output: Schemas_GetDistributionBundlesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDistributionLatestCacheResetOperation = () =>
  ({
    name: "GetDistributionLatestCacheReset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDistributionLatestCacheReset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDistributionLatestCacheResetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDistributionLatestCacheResetRequest,
    output: Schemas_GetDistributionLatestCacheResetResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDistributionMetricDataOperation = () =>
  ({
    name: "GetDistributionMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDistributionMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDistributionMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDistributionMetricDataRequest,
    output: Schemas_GetDistributionMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDistributionsOperation = () =>
  ({
    name: "GetDistributions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDistributions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDistributionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDistributionsRequest,
    output: Schemas_GetDistributionsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDomainRequest,
    output: Schemas_GetDomainResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getDomainsOperation = () =>
  ({
    name: "GetDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDomainsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDomainsRequest,
    output: Schemas_GetDomainsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getExportSnapshotRecordsOperation = () =>
  ({
    name: "GetExportSnapshotRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetExportSnapshotRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetExportSnapshotRecordsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExportSnapshotRecordsRequest,
    output: Schemas_GetExportSnapshotRecordsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceOperation = () =>
  ({
    name: "GetInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceRequest,
    output: Schemas_GetInstanceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceAccessDetailsOperation = () =>
  ({
    name: "GetInstanceAccessDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstanceAccessDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceAccessDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceAccessDetailsRequest,
    output: Schemas_GetInstanceAccessDetailsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceMetricDataOperation = () =>
  ({
    name: "GetInstanceMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstanceMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceMetricDataRequest,
    output: Schemas_GetInstanceMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstancePortStatesOperation = () =>
  ({
    name: "GetInstancePortStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstancePortStates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstancePortStatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstancePortStatesRequest,
    output: Schemas_GetInstancePortStatesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceSnapshotOperation = () =>
  ({
    name: "GetInstanceSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstanceSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceSnapshotRequest,
    output: Schemas_GetInstanceSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceSnapshotsOperation = () =>
  ({
    name: "GetInstanceSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstanceSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceSnapshotsRequest,
    output: Schemas_GetInstanceSnapshotsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstanceStateOperation = () =>
  ({
    name: "GetInstanceState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstanceState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceStateRequest,
    output: Schemas_GetInstanceStateResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getInstancesOperation = () =>
  ({
    name: "GetInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstancesRequest,
    output: Schemas_GetInstancesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getKeyPairOperation = () =>
  ({
    name: "GetKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetKeyPairRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetKeyPairRequest,
    output: Schemas_GetKeyPairResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getKeyPairsOperation = () =>
  ({
    name: "GetKeyPairs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetKeyPairs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetKeyPairsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetKeyPairsRequest,
    output: Schemas_GetKeyPairsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getLoadBalancerOperation = () =>
  ({
    name: "GetLoadBalancer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetLoadBalancer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoadBalancerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoadBalancerRequest,
    output: Schemas_GetLoadBalancerResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getLoadBalancerMetricDataOperation = () =>
  ({
    name: "GetLoadBalancerMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetLoadBalancerMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoadBalancerMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoadBalancerMetricDataRequest,
    output: Schemas_GetLoadBalancerMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getLoadBalancerTlsCertificatesOperation = () =>
  ({
    name: "GetLoadBalancerTlsCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetLoadBalancerTlsCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoadBalancerTlsCertificatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoadBalancerTlsCertificatesRequest,
    output: Schemas_GetLoadBalancerTlsCertificatesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getLoadBalancerTlsPoliciesOperation = () =>
  ({
    name: "GetLoadBalancerTlsPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetLoadBalancerTlsPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoadBalancerTlsPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoadBalancerTlsPoliciesRequest,
    output: Schemas_GetLoadBalancerTlsPoliciesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getLoadBalancersOperation = () =>
  ({
    name: "GetLoadBalancers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetLoadBalancers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoadBalancersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoadBalancersRequest,
    output: Schemas_GetLoadBalancersResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getOperationOperation = () =>
  ({
    name: "GetOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetOperation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetOperationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOperationRequest,
    output: Schemas_GetOperationResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getOperationsOperation = () =>
  ({
    name: "GetOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetOperationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOperationsRequest,
    output: Schemas_GetOperationsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getOperationsForResourceOperation = () =>
  ({
    name: "GetOperationsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetOperationsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetOperationsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOperationsForResourceRequest,
    output: Schemas_GetOperationsForResourceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProfileRequest,
    output: Schemas_GetProfileResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRegionsOperation = () =>
  ({
    name: "GetRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRegions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRegionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRegionsRequest,
    output: Schemas_GetRegionsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseOperation = () =>
  ({
    name: "GetRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseRequest,
    output: Schemas_GetRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseBlueprintsOperation = () =>
  ({
    name: "GetRelationalDatabaseBlueprints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseBlueprints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseBlueprintsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseBlueprintsRequest,
    output: Schemas_GetRelationalDatabaseBlueprintsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseBundlesOperation = () =>
  ({
    name: "GetRelationalDatabaseBundles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseBundles",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseBundlesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseBundlesRequest,
    output: Schemas_GetRelationalDatabaseBundlesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseEventsOperation = () =>
  ({
    name: "GetRelationalDatabaseEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseEventsRequest,
    output: Schemas_GetRelationalDatabaseEventsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseLogEventsOperation = () =>
  ({
    name: "GetRelationalDatabaseLogEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseLogEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseLogEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseLogEventsRequest,
    output: Schemas_GetRelationalDatabaseLogEventsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseLogStreamsOperation = () =>
  ({
    name: "GetRelationalDatabaseLogStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseLogStreams",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseLogStreamsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseLogStreamsRequest,
    output: Schemas_GetRelationalDatabaseLogStreamsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseMasterUserPasswordOperation = () =>
  ({
    name: "GetRelationalDatabaseMasterUserPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Lightsail_20161128.GetRelationalDatabaseMasterUserPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseMasterUserPasswordRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseMasterUserPasswordRequest,
    output: Schemas_GetRelationalDatabaseMasterUserPasswordResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseMetricDataOperation = () =>
  ({
    name: "GetRelationalDatabaseMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseMetricData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseMetricDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseMetricDataRequest,
    output: Schemas_GetRelationalDatabaseMetricDataResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseParametersOperation = () =>
  ({
    name: "GetRelationalDatabaseParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseParametersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseParametersRequest,
    output: Schemas_GetRelationalDatabaseParametersResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseSnapshotOperation = () =>
  ({
    name: "GetRelationalDatabaseSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseSnapshotRequest,
    output: Schemas_GetRelationalDatabaseSnapshotResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabaseSnapshotsOperation = () =>
  ({
    name: "GetRelationalDatabaseSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabaseSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabaseSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabaseSnapshotsRequest,
    output: Schemas_GetRelationalDatabaseSnapshotsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getRelationalDatabasesOperation = () =>
  ({
    name: "GetRelationalDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetRelationalDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRelationalDatabasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRelationalDatabasesRequest,
    output: Schemas_GetRelationalDatabasesResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getSetupHistoryOperation = () =>
  ({
    name: "GetSetupHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetSetupHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSetupHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSetupHistoryRequest,
    output: Schemas_GetSetupHistoryResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getStaticIpOperation = () =>
  ({
    name: "GetStaticIp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetStaticIp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetStaticIpRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetStaticIpRequest,
    output: Schemas_GetStaticIpResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const getStaticIpsOperation = () =>
  ({
    name: "GetStaticIps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetStaticIps",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetStaticIpsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetStaticIpsRequest,
    output: Schemas_GetStaticIpsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const importKeyPairOperation = () =>
  ({
    name: "ImportKeyPair",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.ImportKeyPair",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportKeyPairRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportKeyPairRequest,
    output: Schemas_ImportKeyPairResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const isVpcPeeredOperation = () =>
  ({
    name: "IsVpcPeered",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.IsVpcPeered",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_IsVpcPeeredRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_IsVpcPeeredRequest,
    output: Schemas_IsVpcPeeredResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const openInstancePublicPortsOperation = () =>
  ({
    name: "OpenInstancePublicPorts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.OpenInstancePublicPorts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_OpenInstancePublicPortsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_OpenInstancePublicPortsRequest,
    output: Schemas_OpenInstancePublicPortsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const peerVpcOperation = () =>
  ({
    name: "PeerVpc",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.PeerVpc",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PeerVpcRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PeerVpcRequest,
    output: Schemas_PeerVpcResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const putAlarmOperation = () =>
  ({
    name: "PutAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.PutAlarm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutAlarmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutAlarmRequest,
    output: Schemas_PutAlarmResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const putInstancePublicPortsOperation = () =>
  ({
    name: "PutInstancePublicPorts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.PutInstancePublicPorts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutInstancePublicPortsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutInstancePublicPortsRequest,
    output: Schemas_PutInstancePublicPortsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const rebootInstanceOperation = () =>
  ({
    name: "RebootInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.RebootInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebootInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebootInstanceRequest,
    output: Schemas_RebootInstanceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const rebootRelationalDatabaseOperation = () =>
  ({
    name: "RebootRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.RebootRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebootRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebootRelationalDatabaseRequest,
    output: Schemas_RebootRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const registerContainerImageOperation = () =>
  ({
    name: "RegisterContainerImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.RegisterContainerImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterContainerImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterContainerImageRequest,
    output: Schemas_RegisterContainerImageResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const releaseStaticIpOperation = () =>
  ({
    name: "ReleaseStaticIp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.ReleaseStaticIp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ReleaseStaticIpRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ReleaseStaticIpRequest,
    output: Schemas_ReleaseStaticIpResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const resetDistributionCacheOperation = () =>
  ({
    name: "ResetDistributionCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.ResetDistributionCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResetDistributionCacheRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResetDistributionCacheRequest,
    output: Schemas_ResetDistributionCacheResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const sendContactMethodVerificationOperation = () =>
  ({
    name: "SendContactMethodVerification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.SendContactMethodVerification",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendContactMethodVerificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendContactMethodVerificationRequest,
    output: Schemas_SendContactMethodVerificationResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const setIpAddressTypeOperation = () =>
  ({
    name: "SetIpAddressType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.SetIpAddressType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetIpAddressTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetIpAddressTypeRequest,
    output: Schemas_SetIpAddressTypeResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const setResourceAccessForBucketOperation = () =>
  ({
    name: "SetResourceAccessForBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.SetResourceAccessForBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetResourceAccessForBucketRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetResourceAccessForBucketRequest,
    output: Schemas_SetResourceAccessForBucketResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const setupInstanceHttpsOperation = () =>
  ({
    name: "SetupInstanceHttps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.SetupInstanceHttps",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetupInstanceHttpsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetupInstanceHttpsRequest,
    output: Schemas_SetupInstanceHttpsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const startGUISessionOperation = () =>
  ({
    name: "StartGUISession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StartGUISession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartGUISessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartGUISessionRequest,
    output: Schemas_StartGUISessionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const startInstanceOperation = () =>
  ({
    name: "StartInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StartInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartInstanceRequest,
    output: Schemas_StartInstanceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const startRelationalDatabaseOperation = () =>
  ({
    name: "StartRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StartRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRelationalDatabaseRequest,
    output: Schemas_StartRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const stopGUISessionOperation = () =>
  ({
    name: "StopGUISession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StopGUISession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopGUISessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopGUISessionRequest,
    output: Schemas_StopGUISessionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const stopInstanceOperation = () =>
  ({
    name: "StopInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StopInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopInstanceRequest,
    output: Schemas_StopInstanceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const stopRelationalDatabaseOperation = () =>
  ({
    name: "StopRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.StopRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopRelationalDatabaseRequest,
    output: Schemas_StopRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: Schemas_TagResourceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const testAlarmOperation = () =>
  ({
    name: "TestAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.TestAlarm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestAlarmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestAlarmRequest,
    output: Schemas_TestAlarmResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const unpeerVpcOperation = () =>
  ({
    name: "UnpeerVpc",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UnpeerVpc",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UnpeerVpcRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UnpeerVpcRequest,
    output: Schemas_UnpeerVpcResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: Schemas_UntagResourceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateBucketOperation = () =>
  ({
    name: "UpdateBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateBucketRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBucketRequest,
    output: Schemas_UpdateBucketResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateBucketBundleOperation = () =>
  ({
    name: "UpdateBucketBundle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateBucketBundle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateBucketBundleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBucketBundleRequest,
    output: Schemas_UpdateBucketBundleResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateContainerServiceOperation = () =>
  ({
    name: "UpdateContainerService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateContainerService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateContainerServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateContainerServiceRequest,
    output: Schemas_UpdateContainerServiceResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateDistributionOperation = () =>
  ({
    name: "UpdateDistribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateDistribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDistributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDistributionRequest,
    output: Schemas_UpdateDistributionResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateDistributionBundleOperation = () =>
  ({
    name: "UpdateDistributionBundle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateDistributionBundle",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDistributionBundleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDistributionBundleRequest,
    output: Schemas_UpdateDistributionBundleResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateDomainEntryOperation = () =>
  ({
    name: "UpdateDomainEntry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateDomainEntry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDomainEntryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDomainEntryRequest,
    output: Schemas_UpdateDomainEntryResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateInstanceMetadataOptionsOperation = () =>
  ({
    name: "UpdateInstanceMetadataOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateInstanceMetadataOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateInstanceMetadataOptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateInstanceMetadataOptionsRequest,
    output: Schemas_UpdateInstanceMetadataOptionsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateLoadBalancerAttributeOperation = () =>
  ({
    name: "UpdateLoadBalancerAttribute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateLoadBalancerAttribute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateLoadBalancerAttributeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLoadBalancerAttributeRequest,
    output: Schemas_UpdateLoadBalancerAttributeResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateRelationalDatabaseOperation = () =>
  ({
    name: "UpdateRelationalDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateRelationalDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRelationalDatabaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRelationalDatabaseRequest,
    output: Schemas_UpdateRelationalDatabaseResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

const updateRelationalDatabaseParametersOperation = () =>
  ({
    name: "UpdateRelationalDatabaseParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateRelationalDatabaseParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRelationalDatabaseParametersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRelationalDatabaseParametersRequest,
    output: Schemas_UpdateRelationalDatabaseParametersResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorAccountSetupInProgressException,
      lightsailErrorRegionSetupInProgressException,
      lightsailErrorServiceException,
    ],
  }) as const;

/** Allocates a static IP address. */
export const makeAllocateStaticIp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(allocateStaticIpOperation()),
  );

/** Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeAttachCertificateToDistribution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachCertificateToDistributionOperation(),
    ),
  );

/** Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name. */
export const makeAttachDisk = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(attachDiskOperation()),
  );

/** Attaches one or more Lightsail instances to a load balancer. */
export const makeAttachInstancesToLoadBalancer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachInstancesToLoadBalancerOperation(),
    ),
  );

/** Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). */
export const makeAttachLoadBalancerTlsCertificate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Attaches a static IP address to a specific Amazon Lightsail instance. */
export const makeAttachStaticIp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(attachStaticIpOperation()),
  );

/** Closes ports for a specific Amazon Lightsail instance. */
export const makeCloseInstancePublicPorts = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(closeInstancePublicPortsOperation()),
  );

/** Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail. */
export const makeCopySnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(copySnapshotOperation()),
  );

/** Creates an Amazon Lightsail bucket. */
export const makeCreateBucket = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createBucketOperation()),
  );

/** Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key. */
export const makeCreateBucketAccessKey = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createBucketAccessKeyOperation()),
  );

/** Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service. */
export const makeCreateCertificate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createCertificateOperation()),
  );

/** Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the get cloud formation stack records operation to get a list of the CloudFormation stacks created. */
export const makeCreateCloudFormationStack = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createCloudFormationStackOperation()),
  );

/** Creates an email or SMS text message contact method. */
export const makeCreateContactMethod = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createContactMethodOperation()),
  );

/** Creates an Amazon Lightsail container service. */
export const makeCreateContainerService = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createContainerServiceOperation()),
  );

/** Creates a deployment for your Amazon Lightsail container service. */
export const makeCreateContainerServiceDeployment = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createContainerServiceDeploymentOperation(),
    ),
  );

/** Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you're logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials. */
export const makeCreateContainerServiceRegistryLogin = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createContainerServiceRegistryLoginOperation(),
    ),
  );

/** Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
export const makeCreateDisk = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskOperation()),
  );

/** Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
export const makeCreateDiskFromSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskFromSnapshotOperation()),
  );

/** Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance. */
export const makeCreateDiskSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskSnapshotOperation()),
  );

/** Creates an Amazon Lightsail content delivery network (CDN) distribution. */
export const makeCreateDistribution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDistributionOperation()),
  );

/** Creates a domain resource for the specified domain (example.com). */
export const makeCreateDomain = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDomainOperation()),
  );

/** Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT). */
export const makeCreateDomainEntry = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDomainEntryOperation()),
  );

/** Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based Amazon DCV session to the virtual computer's application. The secondary URL initiates a web-based Amazon DCV session to the virtual computer's operating session. */
export const makeCreateGUISessionAccessDetails = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createGUISessionAccessDetailsOperation(),
    ),
  );

/** Creates a snapshot of a specific virtual private server, or instance. You can use a snapshot to create a new instance that is based on that snapshot. */
export const makeCreateInstanceSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstanceSnapshotOperation()),
  );

/** Creates one or more Amazon Lightsail instances. */
export const makeCreateInstances = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstancesOperation()),
  );

/** Creates one or more new instances from a manual or automatic snapshot of an instance. */
export const makeCreateInstancesFromSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstancesFromSnapshotOperation()),
  );

/** Creates a custom SSH key pair that you can use with an Amazon Lightsail instance. */
export const makeCreateKeyPair = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createKeyPairOperation()),
  );

/** Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see Configure your Lightsail instances for load balancing. You can create up to 10 load balancers per AWS Region in your account. */
export const makeCreateLoadBalancer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createLoadBalancerOperation()),
  );

/** Creates an SSL/TLS certificate for an Amazon Lightsail load balancer. */
export const makeCreateLoadBalancerTlsCertificate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Creates a new database in Amazon Lightsail. */
export const makeCreateRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createRelationalDatabaseOperation()),
  );

/** Creates a new database from an existing database snapshot in Amazon Lightsail. */
export const makeCreateRelationalDatabaseFromSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createRelationalDatabaseFromSnapshotOperation(),
    ),
  );

/** Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database. */
export const makeCreateRelationalDatabaseSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Deletes an alarm. */
export const makeDeleteAlarm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteAlarmOperation()),
  );

/** Deletes an automatic snapshot of an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
export const makeDeleteAutoSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteAutoSnapshotOperation()),
  );

/** Deletes a Amazon Lightsail bucket. */
export const makeDeleteBucket = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteBucketOperation()),
  );

/** Deletes an access key for the specified Amazon Lightsail bucket. */
export const makeDeleteBucketAccessKey = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteBucketAccessKeyOperation()),
  );

/** Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDeleteCertificate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteCertificateOperation()),
  );

/** Deletes a contact method. */
export const makeDeleteContactMethod = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContactMethodOperation()),
  );

/** Deletes a container image that is registered to your Amazon Lightsail container service. Success means AWS accepted the request. */
export const makeDeleteContainerImage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContainerImageOperation()),
  );

/** Deletes your Amazon Lightsail container service. Success means AWS accepted the request. */
export const makeDeleteContainerService = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContainerServiceOperation()),
  );

/** Deletes the specified block storage disk. The disk must be in the available state (not attached to a Lightsail instance). */
export const makeDeleteDisk = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDiskOperation()),
  );

/** Deletes the specified disk snapshot. */
export const makeDeleteDiskSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDiskSnapshotOperation()),
  );

/** Deletes your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDeleteDistribution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDistributionOperation()),
  );

/** Deletes the specified domain recordset and all of its domain records. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDomainOperation()),
  );

/** Deletes a specific domain entry. */
export const makeDeleteDomainEntry = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDomainEntryOperation()),
  );

/** Deletes an Amazon Lightsail instance. */
export const makeDeleteInstance = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteInstanceOperation()),
  );

/** Deletes a specific snapshot of a virtual private server (or instance). */
export const makeDeleteInstanceSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteInstanceSnapshotOperation()),
  );

/** Deletes the specified key pair by removing the public key from Amazon Lightsail. */
export const makeDeleteKeyPair = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteKeyPairOperation()),
  );

/** Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch. */
export const makeDeleteKnownHostKeys = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteKnownHostKeysOperation()),
  );

/** Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again. */
export const makeDeleteLoadBalancer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteLoadBalancerOperation()),
  );

/** Deletes an SSL/TLS certificate associated with a Lightsail load balancer. */
export const makeDeleteLoadBalancerTlsCertificate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      deleteLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Deletes a database in Amazon Lightsail. */
export const makeDeleteRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteRelationalDatabaseOperation()),
  );

/** Deletes a database snapshot in Amazon Lightsail. */
export const makeDeleteRelationalDatabaseSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      deleteRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDetachCertificateFromDistribution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      detachCertificateFromDistributionOperation(),
    ),
  );

/** Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk. */
export const makeDetachDisk = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(detachDiskOperation()),
  );

/** Detaches the specified instances from a Lightsail load balancer. */
export const makeDetachInstancesFromLoadBalancer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      detachInstancesFromLoadBalancerOperation(),
    ),
  );

/** Detaches a static IP from the Amazon Lightsail instance to which it is attached. */
export const makeDetachStaticIp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(detachStaticIpOperation()),
  );

/** Disables an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
export const makeDisableAddOn = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(disableAddOnOperation()),
  );

/** Downloads the regional Amazon Lightsail default key pair. */
export const makeDownloadDefaultKeyPair = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(downloadDefaultKeyPairOperation()),
  );

/** Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
export const makeEnableAddOn = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(enableAddOnOperation()),
  );

/** Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the create cloud formation stack operation to create new Amazon EC2 instances. */
export const makeExportSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(exportSnapshotOperation()),
  );

/** Returns the names of all active (not deleted) resources. */
export const makeGetActiveNames = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getActiveNamesOperation()),
  );

/** Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource. */
export const makeGetAlarms = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getAlarmsOperation()),
  );

/** Returns the available automatic snapshots for an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
export const makeGetAutoSnapshots = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getAutoSnapshotsOperation()),
  );

/** Returns the list of available instance images, or blueprints. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose. */
export const makeGetBlueprints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBlueprintsOperation()),
  );

/** Returns the existing access key IDs for the specified Amazon Lightsail bucket. */
export const makeGetBucketAccessKeys = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketAccessKeysOperation()),
  );

/** Returns the bundles that you can apply to a Amazon Lightsail bucket. */
export const makeGetBucketBundles = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketBundlesOperation()),
  );

/** Returns the data points of a specific metric for an Amazon Lightsail bucket. */
export const makeGetBucketMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketMetricDataOperation()),
  );

/** Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets. */
export const makeGetBuckets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketsOperation()),
  );

/** Returns the bundles that you can apply to an Amazon Lightsail instance when you create it. */
export const makeGetBundles = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBundlesOperation()),
  );

/** Returns information about one or more Amazon Lightsail SSL/TLS certificates. */
export const makeGetCertificates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getCertificatesOperation()),
  );

/** Returns the CloudFormation stack record created as a result of the create cloud formation stack operation. */
export const makeGetCloudFormationStackRecords = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getCloudFormationStackRecordsOperation(),
    ),
  );

/** Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method. */
export const makeGetContactMethods = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContactMethodsOperation()),
  );

/** Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin. */
export const makeGetContainerAPIMetadata = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerAPIMetadataOperation()),
  );

/** Returns the container images that are registered to your Amazon Lightsail container service. */
export const makeGetContainerImages = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerImagesOperation()),
  );

/** Returns the log events of a container of your Amazon Lightsail container service. */
export const makeGetContainerLog = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerLogOperation()),
  );

/** Returns the deployments for your Amazon Lightsail container service */
export const makeGetContainerServiceDeployments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getContainerServiceDeploymentsOperation(),
    ),
  );

/** Returns the data points of a specific metric of your Amazon Lightsail container service. */
export const makeGetContainerServiceMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getContainerServiceMetricDataOperation(),
    ),
  );

/** Returns the list of powers that can be specified for your Amazon Lightsail container services. */
export const makeGetContainerServicePowers = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerServicePowersOperation()),
  );

/** Returns information about one or more of your Amazon Lightsail container services. */
export const makeGetContainerServices = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerServicesOperation()),
  );

/** Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted. */
export const makeGetCostEstimate = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getCostEstimateOperation()),
  );

/** Returns information about a specific block storage disk. */
export const makeGetDisk = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskOperation()),
  );

/** Returns information about a specific block storage disk snapshot. */
export const makeGetDiskSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskSnapshotOperation()),
  );

/** Returns information about all block storage disk snapshots in your AWS account and region. */
export const makeGetDiskSnapshots = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskSnapshotsOperation()),
  );

/** Returns information about all block storage disks in your AWS account and region. */
export const makeGetDisks = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDisksOperation()),
  );

/** Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions. */
export const makeGetDistributionBundles = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionBundlesOperation()),
  );

/** Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution. */
export const makeGetDistributionLatestCacheReset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getDistributionLatestCacheResetOperation(),
    ),
  );

/** Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution. */
export const makeGetDistributionMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionMetricDataOperation()),
  );

/** Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions. */
export const makeGetDistributions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionsOperation()),
  );

/** Returns information about a specific domain recordset. */
export const makeGetDomain = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDomainOperation()),
  );

/** Returns a list of all domains in the user's account. */
export const makeGetDomains = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDomainsOperation()),
  );

/** Returns all export snapshot records created as a result of the export snapshot operation. */
export const makeGetExportSnapshotRecords = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getExportSnapshotRecordsOperation()),
  );

/** Returns information about a specific Amazon Lightsail instance, which is a virtual private server. */
export const makeGetInstance = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceOperation()),
  );

/** Returns temporary SSH keys you can use to connect to a specific virtual private server, or instance. */
export const makeGetInstanceAccessDetails = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceAccessDetailsOperation()),
  );

/** Returns the data points for the specified Amazon Lightsail instance metric, given an instance name. */
export const makeGetInstanceMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceMetricDataOperation()),
  );

/** Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol. */
export const makeGetInstancePortStates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstancePortStatesOperation()),
  );

/** Returns information about a specific instance snapshot. */
export const makeGetInstanceSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceSnapshotOperation()),
  );

/** Returns all instance snapshots for the user's account. */
export const makeGetInstanceSnapshots = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceSnapshotsOperation()),
  );

/** Returns the state of a specific instance. Works on one instance at a time. */
export const makeGetInstanceState = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceStateOperation()),
  );

/** Returns information about all Amazon Lightsail virtual private servers, or instances. */
export const makeGetInstances = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstancesOperation()),
  );

/** Returns information about a specific key pair. */
export const makeGetKeyPair = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getKeyPairOperation()),
  );

/** Returns information about all key pairs in the user's account. */
export const makeGetKeyPairs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getKeyPairsOperation()),
  );

/** Returns information about the specified Lightsail load balancer. */
export const makeGetLoadBalancer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerOperation()),
  );

/** Returns information about health metrics for your Lightsail load balancer. */
export const makeGetLoadBalancerMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerMetricDataOperation()),
  );

/** Returns information about the TLS certificates that are associated with the specified Lightsail load balancer. */
export const makeGetLoadBalancerTlsCertificates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getLoadBalancerTlsCertificatesOperation(),
    ),
  );

/** Returns a list of TLS security policies that you can apply to Lightsail load balancers. */
export const makeGetLoadBalancerTlsPolicies = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerTlsPoliciesOperation()),
  );

/** Returns information about all load balancers in an account. */
export const makeGetLoadBalancers = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancersOperation()),
  );

/** Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on. */
export const makeGetOperation = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationOperation()),
  );

/** Returns information about all operations. */
export const makeGetOperations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationsOperation()),
  );

/** Gets operations for a specific resource (an instance or a static IP). */
export const makeGetOperationsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationsForResourceOperation()),
  );

/** Returns information about the profile of the Amazon Lightsail account that makes the request. The response includes the profile type and, for accounts enrolled in the Lightsail partner program, the partner membership details. */
export const makeGetProfile = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getProfileOperation()),
  );

/** Returns a list of all valid regions for Amazon Lightsail. Use the include availability zones parameter to also return the Availability Zones in a region. */
export const makeGetRegions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRegionsOperation()),
  );

/** Returns information about a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabaseOperation()),
  );

/** Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database. */
export const makeGetRelationalDatabaseBlueprints = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseBlueprintsOperation(),
    ),
  );

/** Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database. */
export const makeGetRelationalDatabaseBundles = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseBundlesOperation(),
    ),
  );

/** Returns a list of events for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabaseEventsOperation()),
  );

/** Returns a list of log events for a database in Amazon Lightsail. */
export const makeGetRelationalDatabaseLogEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseLogEventsOperation(),
    ),
  );

/** Returns a list of available log streams for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseLogStreams = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseLogStreamsOperation(),
    ),
  );

/** Returns the current, previous, or pending versions of the master user password for a Lightsail database. */
export const makeGetRelationalDatabaseMasterUserPassword = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseMasterUserPasswordOperation(),
    ),
  );

/** Returns the data points of the specified metric for a database in Amazon Lightsail. */
export const makeGetRelationalDatabaseMetricData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseMetricDataOperation(),
    ),
  );

/** Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseParametersOperation(),
    ),
  );

/** Returns information about a specific database snapshot in Amazon Lightsail. */
export const makeGetRelationalDatabaseSnapshot = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Returns information about all of your database snapshots in Amazon Lightsail. */
export const makeGetRelationalDatabaseSnapshots = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseSnapshotsOperation(),
    ),
  );

/** Returns information about all of your databases in Amazon Lightsail. */
export const makeGetRelationalDatabases = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabasesOperation()),
  );

/** Returns detailed information for five of the most recent SetupInstanceHttps requests that were ran on the target instance. */
export const makeGetSetupHistory = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getSetupHistoryOperation()),
  );

/** Returns information about an Amazon Lightsail static IP. */
export const makeGetStaticIp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getStaticIpOperation()),
  );

/** Returns information about all static IPs in the user's account. */
export const makeGetStaticIps = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getStaticIpsOperation()),
  );

/** Imports a public SSH key from a specific key pair. */
export const makeImportKeyPair = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(importKeyPairOperation()),
  );

/** Returns a Boolean value indicating whether your Lightsail VPC is peered. */
export const makeIsVpcPeered = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(isVpcPeeredOperation()),
  );

/** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. */
export const makeOpenInstancePublicPorts = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(openInstancePublicPortsOperation()),
  );

/** Peers the Lightsail VPC with the user's default VPC. */
export const makePeerVpc = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(peerVpcOperation()),
  );

/** Creates or updates an alarm, and associates it with the specified metric. */
export const makePutAlarm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(putAlarmOperation()),
  );

/** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your PutInstancePublicPortsrequest. Or use the OpenInstancePublicPorts action to open ports without closing currently open ports. */
export const makePutInstancePublicPorts = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(putInstancePublicPortsOperation()),
  );

/** Restarts a specific instance. */
export const makeRebootInstance = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(rebootInstanceOperation()),
  );

/** Restarts a specific database in Amazon Lightsail. */
export const makeRebootRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(rebootRelationalDatabaseOperation()),
  );

/** Registers a container image to your Amazon Lightsail container service. */
export const makeRegisterContainerImage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(registerContainerImageOperation()),
  );

/** Deletes a specific static IP from your account. */
export const makeReleaseStaticIp = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(releaseStaticIpOperation()),
  );

/** Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeResetDistributionCache = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(resetDistributionCacheOperation()),
  );

/** Sends a verification request to an email contact method to ensure it's owned by the requester. SMS contact methods don't need to be verified. */
export const makeSendContactMethodVerification = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      sendContactMethodVerificationOperation(),
    ),
  );

/** Sets the IP address type for an Amazon Lightsail resource. */
export const makeSetIpAddressType = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setIpAddressTypeOperation()),
  );

/** Sets the Amazon Lightsail resources that can access the specified Lightsail bucket. */
export const makeSetResourceAccessForBucket = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setResourceAccessForBucketOperation()),
  );

/** Creates an SSL/TLS certificate that secures traffic for your website. After the certificate is created, it is installed on the specified Lightsail instance. */
export const makeSetupInstanceHttps = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setupInstanceHttpsOperation()),
  );

/** Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. */
export const makeStartGUISession = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startGUISessionOperation()),
  );

/** Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the reboot instance operation. */
export const makeStartInstance = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startInstanceOperation()),
  );

/** Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the reboot relational database operation. */
export const makeStartRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startRelationalDatabaseOperation()),
  );

/** Terminates a web-based Amazon DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost. */
export const makeStopGUISession = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopGUISessionOperation()),
  );

/** Stops a specific Amazon Lightsail instance that is currently running. */
export const makeStopInstance = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopInstanceOperation()),
  );

/** Stops a specific database that is currently running in Amazon Lightsail. */
export const makeStopRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopRelationalDatabaseOperation()),
  );

/** Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the Amazon Lightsail Developer Guide. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(tagResourceOperation()),
  );

/** Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (Email and/or SMS) configured for the alarm. */
export const makeTestAlarm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(testAlarmOperation()),
  );

/** Unpeers the Lightsail VPC from the user's default VPC. */
export const makeUnpeerVpc = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(unpeerVpcOperation()),
  );

/** Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(untagResourceOperation()),
  );

/** Updates an existing Amazon Lightsail bucket. */
export const makeUpdateBucket = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateBucketOperation()),
  );

/** Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket. */
export const makeUpdateBucketBundle = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateBucketBundleOperation()),
  );

/** Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names. */
export const makeUpdateContainerService = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateContainerServiceOperation()),
  );

/** Updates an existing Amazon Lightsail content delivery network (CDN) distribution. */
export const makeUpdateDistribution = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDistributionOperation()),
  );

/** Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeUpdateDistributionBundle = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDistributionBundleOperation()),
  );

/** Updates a domain recordset after it is created. */
export const makeUpdateDomainEntry = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDomainEntryOperation()),
  );

/** Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the GetInstance or GetInstances API operation initially responds with a state of pending. After the parameter modifications are successfully applied, the state changes to applied in subsequent GetInstance or GetInstances API calls. For more information, see Use IMDSv2 with an Amazon Lightsail instance in the Amazon Lightsail Developer Guide. */
export const makeUpdateInstanceMetadataOptions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      updateInstanceMetadataOptionsOperation(),
    ),
  );

/** Updates the specified attribute for a load balancer. You can only update one attribute at a time. */
export const makeUpdateLoadBalancerAttribute = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateLoadBalancerAttributeOperation()),
  );

/** Allows the update of one or more attributes of a database in Amazon Lightsail. */
export const makeUpdateRelationalDatabase = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateRelationalDatabaseOperation()),
  );

/** Allows the update of one or more parameters of a database in Amazon Lightsail. */
export const makeUpdateRelationalDatabaseParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      updateRelationalDatabaseParametersOperation(),
    ),
  );

/** The makeLightsailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLightsailClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lightsailService);
    return {
      /** Allocates a static IP address. */
      allocateStaticIp: bindOperation(allocateStaticIpOperation()),
      /** Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution. */
      attachCertificateToDistribution: bindOperation(
        attachCertificateToDistributionOperation(),
      ),
      /** Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name. */
      attachDisk: bindOperation(attachDiskOperation()),
      /** Attaches one or more Lightsail instances to a load balancer. */
      attachInstancesToLoadBalancer: bindOperation(
        attachInstancesToLoadBalancerOperation(),
      ),
      /** Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). */
      attachLoadBalancerTlsCertificate: bindOperation(
        attachLoadBalancerTlsCertificateOperation(),
      ),
      /** Attaches a static IP address to a specific Amazon Lightsail instance. */
      attachStaticIp: bindOperation(attachStaticIpOperation()),
      /** Closes ports for a specific Amazon Lightsail instance. */
      closeInstancePublicPorts: bindOperation(
        closeInstancePublicPortsOperation(),
      ),
      /** Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail. */
      copySnapshot: bindOperation(copySnapshotOperation()),
      /** Creates an Amazon Lightsail bucket. */
      createBucket: bindOperation(createBucketOperation()),
      /** Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key. */
      createBucketAccessKey: bindOperation(createBucketAccessKeyOperation()),
      /** Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service. */
      createCertificate: bindOperation(createCertificateOperation()),
      /** Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the get cloud formation stack records operation to get a list of the CloudFormation stacks created. */
      createCloudFormationStack: bindOperation(
        createCloudFormationStackOperation(),
      ),
      /** Creates an email or SMS text message contact method. */
      createContactMethod: bindOperation(createContactMethodOperation()),
      /** Creates an Amazon Lightsail container service. */
      createContainerService: bindOperation(createContainerServiceOperation()),
      /** Creates a deployment for your Amazon Lightsail container service. */
      createContainerServiceDeployment: bindOperation(
        createContainerServiceDeploymentOperation(),
      ),
      /** Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you're logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials. */
      createContainerServiceRegistryLogin: bindOperation(
        createContainerServiceRegistryLoginOperation(),
      ),
      /** Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
      createDisk: bindOperation(createDiskOperation()),
      /** Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
      createDiskFromSnapshot: bindOperation(createDiskFromSnapshotOperation()),
      /** Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance. */
      createDiskSnapshot: bindOperation(createDiskSnapshotOperation()),
      /** Creates an Amazon Lightsail content delivery network (CDN) distribution. */
      createDistribution: bindOperation(createDistributionOperation()),
      /** Creates a domain resource for the specified domain (example.com). */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT). */
      createDomainEntry: bindOperation(createDomainEntryOperation()),
      /** Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based Amazon DCV session to the virtual computer's application. The secondary URL initiates a web-based Amazon DCV session to the virtual computer's operating session. */
      createGUISessionAccessDetails: bindOperation(
        createGUISessionAccessDetailsOperation(),
      ),
      /** Creates a snapshot of a specific virtual private server, or instance. You can use a snapshot to create a new instance that is based on that snapshot. */
      createInstanceSnapshot: bindOperation(createInstanceSnapshotOperation()),
      /** Creates one or more Amazon Lightsail instances. */
      createInstances: bindOperation(createInstancesOperation()),
      /** Creates one or more new instances from a manual or automatic snapshot of an instance. */
      createInstancesFromSnapshot: bindOperation(
        createInstancesFromSnapshotOperation(),
      ),
      /** Creates a custom SSH key pair that you can use with an Amazon Lightsail instance. */
      createKeyPair: bindOperation(createKeyPairOperation()),
      /** Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see Configure your Lightsail instances for load balancing. You can create up to 10 load balancers per AWS Region in your account. */
      createLoadBalancer: bindOperation(createLoadBalancerOperation()),
      /** Creates an SSL/TLS certificate for an Amazon Lightsail load balancer. */
      createLoadBalancerTlsCertificate: bindOperation(
        createLoadBalancerTlsCertificateOperation(),
      ),
      /** Creates a new database in Amazon Lightsail. */
      createRelationalDatabase: bindOperation(
        createRelationalDatabaseOperation(),
      ),
      /** Creates a new database from an existing database snapshot in Amazon Lightsail. */
      createRelationalDatabaseFromSnapshot: bindOperation(
        createRelationalDatabaseFromSnapshotOperation(),
      ),
      /** Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database. */
      createRelationalDatabaseSnapshot: bindOperation(
        createRelationalDatabaseSnapshotOperation(),
      ),
      /** Deletes an alarm. */
      deleteAlarm: bindOperation(deleteAlarmOperation()),
      /** Deletes an automatic snapshot of an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
      deleteAutoSnapshot: bindOperation(deleteAutoSnapshotOperation()),
      /** Deletes a Amazon Lightsail bucket. */
      deleteBucket: bindOperation(deleteBucketOperation()),
      /** Deletes an access key for the specified Amazon Lightsail bucket. */
      deleteBucketAccessKey: bindOperation(deleteBucketAccessKeyOperation()),
      /** Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution. */
      deleteCertificate: bindOperation(deleteCertificateOperation()),
      /** Deletes a contact method. */
      deleteContactMethod: bindOperation(deleteContactMethodOperation()),
      /** Deletes a container image that is registered to your Amazon Lightsail container service. Success means AWS accepted the request. */
      deleteContainerImage: bindOperation(deleteContainerImageOperation()),
      /** Deletes your Amazon Lightsail container service. Success means AWS accepted the request. */
      deleteContainerService: bindOperation(deleteContainerServiceOperation()),
      /** Deletes the specified block storage disk. The disk must be in the available state (not attached to a Lightsail instance). */
      deleteDisk: bindOperation(deleteDiskOperation()),
      /** Deletes the specified disk snapshot. */
      deleteDiskSnapshot: bindOperation(deleteDiskSnapshotOperation()),
      /** Deletes your Amazon Lightsail content delivery network (CDN) distribution. */
      deleteDistribution: bindOperation(deleteDistributionOperation()),
      /** Deletes the specified domain recordset and all of its domain records. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes a specific domain entry. */
      deleteDomainEntry: bindOperation(deleteDomainEntryOperation()),
      /** Deletes an Amazon Lightsail instance. */
      deleteInstance: bindOperation(deleteInstanceOperation()),
      /** Deletes a specific snapshot of a virtual private server (or instance). */
      deleteInstanceSnapshot: bindOperation(deleteInstanceSnapshotOperation()),
      /** Deletes the specified key pair by removing the public key from Amazon Lightsail. */
      deleteKeyPair: bindOperation(deleteKeyPairOperation()),
      /** Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch. */
      deleteKnownHostKeys: bindOperation(deleteKnownHostKeysOperation()),
      /** Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again. */
      deleteLoadBalancer: bindOperation(deleteLoadBalancerOperation()),
      /** Deletes an SSL/TLS certificate associated with a Lightsail load balancer. */
      deleteLoadBalancerTlsCertificate: bindOperation(
        deleteLoadBalancerTlsCertificateOperation(),
      ),
      /** Deletes a database in Amazon Lightsail. */
      deleteRelationalDatabase: bindOperation(
        deleteRelationalDatabaseOperation(),
      ),
      /** Deletes a database snapshot in Amazon Lightsail. */
      deleteRelationalDatabaseSnapshot: bindOperation(
        deleteRelationalDatabaseSnapshotOperation(),
      ),
      /** Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution. */
      detachCertificateFromDistribution: bindOperation(
        detachCertificateFromDistributionOperation(),
      ),
      /** Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk. */
      detachDisk: bindOperation(detachDiskOperation()),
      /** Detaches the specified instances from a Lightsail load balancer. */
      detachInstancesFromLoadBalancer: bindOperation(
        detachInstancesFromLoadBalancerOperation(),
      ),
      /** Detaches a static IP from the Amazon Lightsail instance to which it is attached. */
      detachStaticIp: bindOperation(detachStaticIpOperation()),
      /** Disables an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
      disableAddOn: bindOperation(disableAddOnOperation()),
      /** Downloads the regional Amazon Lightsail default key pair. */
      downloadDefaultKeyPair: bindOperation(downloadDefaultKeyPairOperation()),
      /** Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
      enableAddOn: bindOperation(enableAddOnOperation()),
      /** Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the create cloud formation stack operation to create new Amazon EC2 instances. */
      exportSnapshot: bindOperation(exportSnapshotOperation()),
      /** Returns the names of all active (not deleted) resources. */
      getActiveNames: bindOperation(getActiveNamesOperation()),
      /** Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource. */
      getAlarms: bindOperation(getAlarmsOperation()),
      /** Returns the available automatic snapshots for an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
      getAutoSnapshots: bindOperation(getAutoSnapshotsOperation()),
      /** Returns the list of available instance images, or blueprints. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose. */
      getBlueprints: bindOperation(getBlueprintsOperation()),
      /** Returns the existing access key IDs for the specified Amazon Lightsail bucket. */
      getBucketAccessKeys: bindOperation(getBucketAccessKeysOperation()),
      /** Returns the bundles that you can apply to a Amazon Lightsail bucket. */
      getBucketBundles: bindOperation(getBucketBundlesOperation()),
      /** Returns the data points of a specific metric for an Amazon Lightsail bucket. */
      getBucketMetricData: bindOperation(getBucketMetricDataOperation()),
      /** Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets. */
      getBuckets: bindOperation(getBucketsOperation()),
      /** Returns the bundles that you can apply to an Amazon Lightsail instance when you create it. */
      getBundles: bindOperation(getBundlesOperation()),
      /** Returns information about one or more Amazon Lightsail SSL/TLS certificates. */
      getCertificates: bindOperation(getCertificatesOperation()),
      /** Returns the CloudFormation stack record created as a result of the create cloud formation stack operation. */
      getCloudFormationStackRecords: bindOperation(
        getCloudFormationStackRecordsOperation(),
      ),
      /** Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method. */
      getContactMethods: bindOperation(getContactMethodsOperation()),
      /** Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin. */
      getContainerAPIMetadata: bindOperation(
        getContainerAPIMetadataOperation(),
      ),
      /** Returns the container images that are registered to your Amazon Lightsail container service. */
      getContainerImages: bindOperation(getContainerImagesOperation()),
      /** Returns the log events of a container of your Amazon Lightsail container service. */
      getContainerLog: bindOperation(getContainerLogOperation()),
      /** Returns the deployments for your Amazon Lightsail container service */
      getContainerServiceDeployments: bindOperation(
        getContainerServiceDeploymentsOperation(),
      ),
      /** Returns the data points of a specific metric of your Amazon Lightsail container service. */
      getContainerServiceMetricData: bindOperation(
        getContainerServiceMetricDataOperation(),
      ),
      /** Returns the list of powers that can be specified for your Amazon Lightsail container services. */
      getContainerServicePowers: bindOperation(
        getContainerServicePowersOperation(),
      ),
      /** Returns information about one or more of your Amazon Lightsail container services. */
      getContainerServices: bindOperation(getContainerServicesOperation()),
      /** Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted. */
      getCostEstimate: bindOperation(getCostEstimateOperation()),
      /** Returns information about a specific block storage disk. */
      getDisk: bindOperation(getDiskOperation()),
      /** Returns information about a specific block storage disk snapshot. */
      getDiskSnapshot: bindOperation(getDiskSnapshotOperation()),
      /** Returns information about all block storage disk snapshots in your AWS account and region. */
      getDiskSnapshots: bindOperation(getDiskSnapshotsOperation()),
      /** Returns information about all block storage disks in your AWS account and region. */
      getDisks: bindOperation(getDisksOperation()),
      /** Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions. */
      getDistributionBundles: bindOperation(getDistributionBundlesOperation()),
      /** Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution. */
      getDistributionLatestCacheReset: bindOperation(
        getDistributionLatestCacheResetOperation(),
      ),
      /** Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution. */
      getDistributionMetricData: bindOperation(
        getDistributionMetricDataOperation(),
      ),
      /** Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions. */
      getDistributions: bindOperation(getDistributionsOperation()),
      /** Returns information about a specific domain recordset. */
      getDomain: bindOperation(getDomainOperation()),
      /** Returns a list of all domains in the user's account. */
      getDomains: bindOperation(getDomainsOperation()),
      /** Returns all export snapshot records created as a result of the export snapshot operation. */
      getExportSnapshotRecords: bindOperation(
        getExportSnapshotRecordsOperation(),
      ),
      /** Returns information about a specific Amazon Lightsail instance, which is a virtual private server. */
      getInstance: bindOperation(getInstanceOperation()),
      /** Returns temporary SSH keys you can use to connect to a specific virtual private server, or instance. */
      getInstanceAccessDetails: bindOperation(
        getInstanceAccessDetailsOperation(),
      ),
      /** Returns the data points for the specified Amazon Lightsail instance metric, given an instance name. */
      getInstanceMetricData: bindOperation(getInstanceMetricDataOperation()),
      /** Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol. */
      getInstancePortStates: bindOperation(getInstancePortStatesOperation()),
      /** Returns information about a specific instance snapshot. */
      getInstanceSnapshot: bindOperation(getInstanceSnapshotOperation()),
      /** Returns all instance snapshots for the user's account. */
      getInstanceSnapshots: bindOperation(getInstanceSnapshotsOperation()),
      /** Returns the state of a specific instance. Works on one instance at a time. */
      getInstanceState: bindOperation(getInstanceStateOperation()),
      /** Returns information about all Amazon Lightsail virtual private servers, or instances. */
      getInstances: bindOperation(getInstancesOperation()),
      /** Returns information about a specific key pair. */
      getKeyPair: bindOperation(getKeyPairOperation()),
      /** Returns information about all key pairs in the user's account. */
      getKeyPairs: bindOperation(getKeyPairsOperation()),
      /** Returns information about the specified Lightsail load balancer. */
      getLoadBalancer: bindOperation(getLoadBalancerOperation()),
      /** Returns information about health metrics for your Lightsail load balancer. */
      getLoadBalancerMetricData: bindOperation(
        getLoadBalancerMetricDataOperation(),
      ),
      /** Returns information about the TLS certificates that are associated with the specified Lightsail load balancer. */
      getLoadBalancerTlsCertificates: bindOperation(
        getLoadBalancerTlsCertificatesOperation(),
      ),
      /** Returns a list of TLS security policies that you can apply to Lightsail load balancers. */
      getLoadBalancerTlsPolicies: bindOperation(
        getLoadBalancerTlsPoliciesOperation(),
      ),
      /** Returns information about all load balancers in an account. */
      getLoadBalancers: bindOperation(getLoadBalancersOperation()),
      /** Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on. */
      getOperation: bindOperation(getOperationOperation()),
      /** Returns information about all operations. */
      getOperations: bindOperation(getOperationsOperation()),
      /** Gets operations for a specific resource (an instance or a static IP). */
      getOperationsForResource: bindOperation(
        getOperationsForResourceOperation(),
      ),
      /** Returns information about the profile of the Amazon Lightsail account that makes the request. The response includes the profile type and, for accounts enrolled in the Lightsail partner program, the partner membership details. */
      getProfile: bindOperation(getProfileOperation()),
      /** Returns a list of all valid regions for Amazon Lightsail. Use the include availability zones parameter to also return the Availability Zones in a region. */
      getRegions: bindOperation(getRegionsOperation()),
      /** Returns information about a specific database in Amazon Lightsail. */
      getRelationalDatabase: bindOperation(getRelationalDatabaseOperation()),
      /** Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database. */
      getRelationalDatabaseBlueprints: bindOperation(
        getRelationalDatabaseBlueprintsOperation(),
      ),
      /** Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database. */
      getRelationalDatabaseBundles: bindOperation(
        getRelationalDatabaseBundlesOperation(),
      ),
      /** Returns a list of events for a specific database in Amazon Lightsail. */
      getRelationalDatabaseEvents: bindOperation(
        getRelationalDatabaseEventsOperation(),
      ),
      /** Returns a list of log events for a database in Amazon Lightsail. */
      getRelationalDatabaseLogEvents: bindOperation(
        getRelationalDatabaseLogEventsOperation(),
      ),
      /** Returns a list of available log streams for a specific database in Amazon Lightsail. */
      getRelationalDatabaseLogStreams: bindOperation(
        getRelationalDatabaseLogStreamsOperation(),
      ),
      /** Returns the current, previous, or pending versions of the master user password for a Lightsail database. */
      getRelationalDatabaseMasterUserPassword: bindOperation(
        getRelationalDatabaseMasterUserPasswordOperation(),
      ),
      /** Returns the data points of the specified metric for a database in Amazon Lightsail. */
      getRelationalDatabaseMetricData: bindOperation(
        getRelationalDatabaseMetricDataOperation(),
      ),
      /** Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail. */
      getRelationalDatabaseParameters: bindOperation(
        getRelationalDatabaseParametersOperation(),
      ),
      /** Returns information about a specific database snapshot in Amazon Lightsail. */
      getRelationalDatabaseSnapshot: bindOperation(
        getRelationalDatabaseSnapshotOperation(),
      ),
      /** Returns information about all of your database snapshots in Amazon Lightsail. */
      getRelationalDatabaseSnapshots: bindOperation(
        getRelationalDatabaseSnapshotsOperation(),
      ),
      /** Returns information about all of your databases in Amazon Lightsail. */
      getRelationalDatabases: bindOperation(getRelationalDatabasesOperation()),
      /** Returns detailed information for five of the most recent SetupInstanceHttps requests that were ran on the target instance. */
      getSetupHistory: bindOperation(getSetupHistoryOperation()),
      /** Returns information about an Amazon Lightsail static IP. */
      getStaticIp: bindOperation(getStaticIpOperation()),
      /** Returns information about all static IPs in the user's account. */
      getStaticIps: bindOperation(getStaticIpsOperation()),
      /** Imports a public SSH key from a specific key pair. */
      importKeyPair: bindOperation(importKeyPairOperation()),
      /** Returns a Boolean value indicating whether your Lightsail VPC is peered. */
      isVpcPeered: bindOperation(isVpcPeeredOperation()),
      /** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. */
      openInstancePublicPorts: bindOperation(
        openInstancePublicPortsOperation(),
      ),
      /** Peers the Lightsail VPC with the user's default VPC. */
      peerVpc: bindOperation(peerVpcOperation()),
      /** Creates or updates an alarm, and associates it with the specified metric. */
      putAlarm: bindOperation(putAlarmOperation()),
      /** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your PutInstancePublicPortsrequest. Or use the OpenInstancePublicPorts action to open ports without closing currently open ports. */
      putInstancePublicPorts: bindOperation(putInstancePublicPortsOperation()),
      /** Restarts a specific instance. */
      rebootInstance: bindOperation(rebootInstanceOperation()),
      /** Restarts a specific database in Amazon Lightsail. */
      rebootRelationalDatabase: bindOperation(
        rebootRelationalDatabaseOperation(),
      ),
      /** Registers a container image to your Amazon Lightsail container service. */
      registerContainerImage: bindOperation(registerContainerImageOperation()),
      /** Deletes a specific static IP from your account. */
      releaseStaticIp: bindOperation(releaseStaticIpOperation()),
      /** Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution. */
      resetDistributionCache: bindOperation(resetDistributionCacheOperation()),
      /** Sends a verification request to an email contact method to ensure it's owned by the requester. SMS contact methods don't need to be verified. */
      sendContactMethodVerification: bindOperation(
        sendContactMethodVerificationOperation(),
      ),
      /** Sets the IP address type for an Amazon Lightsail resource. */
      setIpAddressType: bindOperation(setIpAddressTypeOperation()),
      /** Sets the Amazon Lightsail resources that can access the specified Lightsail bucket. */
      setResourceAccessForBucket: bindOperation(
        setResourceAccessForBucketOperation(),
      ),
      /** Creates an SSL/TLS certificate that secures traffic for your website. After the certificate is created, it is installed on the specified Lightsail instance. */
      setupInstanceHttps: bindOperation(setupInstanceHttpsOperation()),
      /** Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. */
      startGUISession: bindOperation(startGUISessionOperation()),
      /** Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the reboot instance operation. */
      startInstance: bindOperation(startInstanceOperation()),
      /** Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the reboot relational database operation. */
      startRelationalDatabase: bindOperation(
        startRelationalDatabaseOperation(),
      ),
      /** Terminates a web-based Amazon DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost. */
      stopGUISession: bindOperation(stopGUISessionOperation()),
      /** Stops a specific Amazon Lightsail instance that is currently running. */
      stopInstance: bindOperation(stopInstanceOperation()),
      /** Stops a specific database that is currently running in Amazon Lightsail. */
      stopRelationalDatabase: bindOperation(stopRelationalDatabaseOperation()),
      /** Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the Amazon Lightsail Developer Guide. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (Email and/or SMS) configured for the alarm. */
      testAlarm: bindOperation(testAlarmOperation()),
      /** Unpeers the Lightsail VPC from the user's default VPC. */
      unpeerVpc: bindOperation(unpeerVpcOperation()),
      /** Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Amazon Lightsail bucket. */
      updateBucket: bindOperation(updateBucketOperation()),
      /** Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket. */
      updateBucketBundle: bindOperation(updateBucketBundleOperation()),
      /** Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names. */
      updateContainerService: bindOperation(updateContainerServiceOperation()),
      /** Updates an existing Amazon Lightsail content delivery network (CDN) distribution. */
      updateDistribution: bindOperation(updateDistributionOperation()),
      /** Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution. */
      updateDistributionBundle: bindOperation(
        updateDistributionBundleOperation(),
      ),
      /** Updates a domain recordset after it is created. */
      updateDomainEntry: bindOperation(updateDomainEntryOperation()),
      /** Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the GetInstance or GetInstances API operation initially responds with a state of pending. After the parameter modifications are successfully applied, the state changes to applied in subsequent GetInstance or GetInstances API calls. For more information, see Use IMDSv2 with an Amazon Lightsail instance in the Amazon Lightsail Developer Guide. */
      updateInstanceMetadataOptions: bindOperation(
        updateInstanceMetadataOptionsOperation(),
      ),
      /** Updates the specified attribute for a load balancer. You can only update one attribute at a time. */
      updateLoadBalancerAttribute: bindOperation(
        updateLoadBalancerAttributeOperation(),
      ),
      /** Allows the update of one or more attributes of a database in Amazon Lightsail. */
      updateRelationalDatabase: bindOperation(
        updateRelationalDatabaseOperation(),
      ),
      /** Allows the update of one or more parameters of a database in Amazon Lightsail. */
      updateRelationalDatabaseParameters: bindOperation(
        updateRelationalDatabaseParametersOperation(),
      ),
    };
  },
);
