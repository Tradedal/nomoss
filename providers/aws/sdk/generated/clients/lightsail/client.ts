import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AccountSetupInProgressException,
  AllocateStaticIpRequest,
  AllocateStaticIpResult,
  AttachCertificateToDistributionRequest,
  AttachCertificateToDistributionResult,
  AttachDiskRequest,
  AttachDiskResult,
  AttachInstancesToLoadBalancerRequest,
  AttachInstancesToLoadBalancerResult,
  AttachLoadBalancerTlsCertificateRequest,
  AttachLoadBalancerTlsCertificateResult,
  AttachStaticIpRequest,
  AttachStaticIpResult,
  CheckSubdomainAvailabilityRequest,
  CheckSubdomainAvailabilityResult,
  CloseInstancePublicPortsRequest,
  CloseInstancePublicPortsResult,
  ContainerServicesListResult,
  CopySnapshotRequest,
  CopySnapshotResult,
  CreateBucketAccessKeyRequest,
  CreateBucketAccessKeyResult,
  CreateBucketRequest,
  CreateBucketResult,
  CreateCertificateRequest,
  CreateCertificateResult,
  CreateCloudFormationStackRequest,
  CreateCloudFormationStackResult,
  CreateContactMethodRequest,
  CreateContactMethodResult,
  CreateContainerServiceDeploymentRequest,
  CreateContainerServiceDeploymentResult,
  CreateContainerServiceRegistryLoginRequest,
  CreateContainerServiceRegistryLoginResult,
  CreateContainerServiceRequest,
  CreateContainerServiceResult,
  CreateDiskFromSnapshotRequest,
  CreateDiskFromSnapshotResult,
  CreateDiskRequest,
  CreateDiskResult,
  CreateDiskSnapshotRequest,
  CreateDiskSnapshotResult,
  CreateDistributionRequest,
  CreateDistributionResult,
  CreateDomainEntryRequest,
  CreateDomainEntryResult,
  CreateDomainRequest,
  CreateDomainResult,
  CreateGUISessionAccessDetailsRequest,
  CreateGUISessionAccessDetailsResult,
  CreateInstanceSnapshotRequest,
  CreateInstanceSnapshotResult,
  CreateInstancesFromSnapshotRequest,
  CreateInstancesFromSnapshotResult,
  CreateInstancesRequest,
  CreateInstancesResult,
  CreateKeyPairRequest,
  CreateKeyPairResult,
  CreateLoadBalancerRequest,
  CreateLoadBalancerResult,
  CreateLoadBalancerTlsCertificateRequest,
  CreateLoadBalancerTlsCertificateResult,
  CreateRelationalDatabaseFromSnapshotRequest,
  CreateRelationalDatabaseFromSnapshotResult,
  CreateRelationalDatabaseRequest,
  CreateRelationalDatabaseResult,
  CreateRelationalDatabaseSnapshotRequest,
  CreateRelationalDatabaseSnapshotResult,
  CreateSubdomainRequest,
  CreateSubdomainResult,
  DeleteAlarmRequest,
  DeleteAlarmResult,
  DeleteAutoSnapshotRequest,
  DeleteAutoSnapshotResult,
  DeleteBucketAccessKeyRequest,
  DeleteBucketAccessKeyResult,
  DeleteBucketRequest,
  DeleteBucketResult,
  DeleteCertificateRequest,
  DeleteCertificateResult,
  DeleteContactMethodRequest,
  DeleteContactMethodResult,
  DeleteContainerImageRequest,
  DeleteContainerServiceRequest,
  DeleteDiskRequest,
  DeleteDiskResult,
  DeleteDiskSnapshotRequest,
  DeleteDiskSnapshotResult,
  DeleteDistributionRequest,
  DeleteDistributionResult,
  DeleteDomainEntryRequest,
  DeleteDomainEntryResult,
  DeleteDomainRequest,
  DeleteDomainResult,
  DeleteInstanceRequest,
  DeleteInstanceResult,
  DeleteInstanceSnapshotRequest,
  DeleteInstanceSnapshotResult,
  DeleteKeyPairRequest,
  DeleteKeyPairResult,
  DeleteKnownHostKeysRequest,
  DeleteKnownHostKeysResult,
  DeleteLoadBalancerRequest,
  DeleteLoadBalancerResult,
  DeleteLoadBalancerTlsCertificateRequest,
  DeleteLoadBalancerTlsCertificateResult,
  DeleteRelationalDatabaseRequest,
  DeleteRelationalDatabaseResult,
  DeleteRelationalDatabaseSnapshotRequest,
  DeleteRelationalDatabaseSnapshotResult,
  DeleteSubdomainRequest,
  DeleteSubdomainResult,
  DetachCertificateFromDistributionRequest,
  DetachCertificateFromDistributionResult,
  DetachDiskRequest,
  DetachDiskResult,
  DetachInstancesFromLoadBalancerRequest,
  DetachInstancesFromLoadBalancerResult,
  DetachStaticIpRequest,
  DetachStaticIpResult,
  DisableAddOnRequest,
  DisableAddOnResult,
  DownloadDefaultKeyPairRequest,
  DownloadDefaultKeyPairResult,
  EnableAddOnRequest,
  EnableAddOnResult,
  ExportSnapshotRequest,
  ExportSnapshotResult,
  GetActiveNamesRequest,
  GetActiveNamesResult,
  GetAlarmsRequest,
  GetAlarmsResult,
  GetAutoSnapshotsRequest,
  GetAutoSnapshotsResult,
  GetBlueprintsRequest,
  GetBlueprintsResult,
  GetBucketAccessKeysRequest,
  GetBucketAccessKeysResult,
  GetBucketBundlesRequest,
  GetBucketBundlesResult,
  GetBucketMetricDataRequest,
  GetBucketMetricDataResult,
  GetBucketsRequest,
  GetBucketsResult,
  GetBundlesRequest,
  GetBundlesResult,
  GetCertificatesRequest,
  GetCertificatesResult,
  GetCloudFormationStackRecordsRequest,
  GetCloudFormationStackRecordsResult,
  GetContactMethodsRequest,
  GetContactMethodsResult,
  GetContainerAPIMetadataRequest,
  GetContainerAPIMetadataResult,
  GetContainerImagesRequest,
  GetContainerImagesResult,
  GetContainerLogRequest,
  GetContainerLogResult,
  GetContainerServiceDeploymentsRequest,
  GetContainerServiceDeploymentsResult,
  GetContainerServiceMetricDataRequest,
  GetContainerServiceMetricDataResult,
  GetContainerServicePowersRequest,
  GetContainerServicePowersResult,
  GetContainerServicesRequest,
  GetCostEstimateRequest,
  GetCostEstimateResult,
  GetDiskRequest,
  GetDiskResult,
  GetDiskSnapshotRequest,
  GetDiskSnapshotResult,
  GetDiskSnapshotsRequest,
  GetDiskSnapshotsResult,
  GetDisksRequest,
  GetDisksResult,
  GetDistributionBundlesRequest,
  GetDistributionBundlesResult,
  GetDistributionLatestCacheResetRequest,
  GetDistributionLatestCacheResetResult,
  GetDistributionMetricDataRequest,
  GetDistributionMetricDataResult,
  GetDistributionsRequest,
  GetDistributionsResult,
  GetDomainRequest,
  GetDomainResult,
  GetDomainsRequest,
  GetDomainsResult,
  GetExportSnapshotRecordsRequest,
  GetExportSnapshotRecordsResult,
  GetInstanceAccessDetailsRequest,
  GetInstanceAccessDetailsResult,
  GetInstanceMetricDataRequest,
  GetInstanceMetricDataResult,
  GetInstancePortStatesRequest,
  GetInstancePortStatesResult,
  GetInstanceRequest,
  GetInstanceResult,
  GetInstanceSnapshotRequest,
  GetInstanceSnapshotResult,
  GetInstanceSnapshotsRequest,
  GetInstanceSnapshotsResult,
  GetInstanceStateRequest,
  GetInstanceStateResult,
  GetInstancesRequest,
  GetInstancesResult,
  GetKeyPairRequest,
  GetKeyPairResult,
  GetKeyPairsRequest,
  GetKeyPairsResult,
  GetLoadBalancerMetricDataRequest,
  GetLoadBalancerMetricDataResult,
  GetLoadBalancerRequest,
  GetLoadBalancerResult,
  GetLoadBalancersRequest,
  GetLoadBalancersResult,
  GetLoadBalancerTlsCertificatesRequest,
  GetLoadBalancerTlsCertificatesResult,
  GetLoadBalancerTlsPoliciesRequest,
  GetLoadBalancerTlsPoliciesResult,
  GetOperationRequest,
  GetOperationResult,
  GetOperationsForResourceRequest,
  GetOperationsForResourceResult,
  GetOperationsRequest,
  GetOperationsResult,
  GetProfileRequest,
  GetProfileResult,
  GetRegionsRequest,
  GetRegionsResult,
  GetRelationalDatabaseBlueprintsRequest,
  GetRelationalDatabaseBlueprintsResult,
  GetRelationalDatabaseBundlesRequest,
  GetRelationalDatabaseBundlesResult,
  GetRelationalDatabaseEventsRequest,
  GetRelationalDatabaseEventsResult,
  GetRelationalDatabaseLogEventsRequest,
  GetRelationalDatabaseLogEventsResult,
  GetRelationalDatabaseLogStreamsRequest,
  GetRelationalDatabaseLogStreamsResult,
  GetRelationalDatabaseMasterUserPasswordRequest,
  GetRelationalDatabaseMasterUserPasswordResult,
  GetRelationalDatabaseMetricDataRequest,
  GetRelationalDatabaseMetricDataResult,
  GetRelationalDatabaseParametersRequest,
  GetRelationalDatabaseParametersResult,
  GetRelationalDatabaseRequest,
  GetRelationalDatabaseResult,
  GetRelationalDatabaseSnapshotRequest,
  GetRelationalDatabaseSnapshotResult,
  GetRelationalDatabaseSnapshotsRequest,
  GetRelationalDatabaseSnapshotsResult,
  GetRelationalDatabasesRequest,
  GetRelationalDatabasesResult,
  GetSetupHistoryRequest,
  GetSetupHistoryResult,
  GetStaticIpRequest,
  GetStaticIpResult,
  GetStaticIpsRequest,
  GetStaticIpsResult,
  GetSubdomainsRequest,
  GetSubdomainsResult,
  ImportKeyPairRequest,
  ImportKeyPairResult,
  InvalidInputException,
  IsVpcPeeredRequest,
  IsVpcPeeredResult,
  NotFoundException,
  OpenInstancePublicPortsRequest,
  OpenInstancePublicPortsResult,
  OperationFailureException,
  PeerVpcRequest,
  PeerVpcResult,
  PutAlarmRequest,
  PutAlarmResult,
  PutInstancePublicPortsRequest,
  PutInstancePublicPortsResult,
  RebootInstanceRequest,
  RebootInstanceResult,
  RebootRelationalDatabaseRequest,
  RebootRelationalDatabaseResult,
  RegionSetupInProgressException,
  RegisterContainerImageRequest,
  RegisterContainerImageResult,
  ReleaseStaticIpRequest,
  ReleaseStaticIpResult,
  ResetDistributionCacheRequest,
  ResetDistributionCacheResult,
  SendContactMethodVerificationRequest,
  SendContactMethodVerificationResult,
  ServiceException,
  SetIpAddressTypeRequest,
  SetIpAddressTypeResult,
  SetResourceAccessForBucketRequest,
  SetResourceAccessForBucketResult,
  SetupInstanceHttpsRequest,
  SetupInstanceHttpsResult,
  StartGUISessionRequest,
  StartGUISessionResult,
  StartInstanceRequest,
  StartInstanceResult,
  StartRelationalDatabaseRequest,
  StartRelationalDatabaseResult,
  StopGUISessionRequest,
  StopGUISessionResult,
  StopInstanceRequest,
  StopInstanceResult,
  StopRelationalDatabaseRequest,
  StopRelationalDatabaseResult,
  TagResourceRequest,
  TagResourceResult,
  TestAlarmRequest,
  TestAlarmResult,
  UnauthenticatedException,
  UnpeerVpcRequest,
  UnpeerVpcResult,
  UntagResourceRequest,
  UntagResourceResult,
  UpdateBucketBundleRequest,
  UpdateBucketBundleResult,
  UpdateBucketRequest,
  UpdateBucketResult,
  UpdateContainerServiceRequest,
  UpdateContainerServiceResult,
  UpdateDistributionBundleRequest,
  UpdateDistributionBundleResult,
  UpdateDistributionRequest,
  UpdateDistributionResult,
  UpdateDomainEntryRequest,
  UpdateDomainEntryResult,
  UpdateInstanceMetadataOptionsRequest,
  UpdateInstanceMetadataOptionsResult,
  UpdateLoadBalancerAttributeRequest,
  UpdateLoadBalancerAttributeResult,
  UpdateRelationalDatabaseParametersRequest,
  UpdateRelationalDatabaseParametersResult,
  UpdateRelationalDatabaseRequest,
  UpdateRelationalDatabaseResult,
  UpdateSubdomainAssociationRequest,
  UpdateSubdomainAssociationResult,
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
  schema: InvalidInputException,
};

const lightsailErrorOperationFailureException = {
  name: "OperationFailureException",
  retryable: null,
  schema: OperationFailureException,
};

const lightsailErrorUnauthenticatedException = {
  name: "UnauthenticatedException",
  retryable: null,
  schema: UnauthenticatedException,
};

const lightsailErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const lightsailErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const lightsailErrorAccountSetupInProgressException = {
  name: "AccountSetupInProgressException",
  retryable: null,
  schema: AccountSetupInProgressException,
};

const lightsailErrorRegionSetupInProgressException = {
  name: "RegionSetupInProgressException",
  retryable: null,
  schema: RegionSetupInProgressException,
};

const lightsailErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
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
      payload: AllocateStaticIpRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AllocateStaticIpRequest,
    output: AllocateStaticIpResult,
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
      payload: AttachCertificateToDistributionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachCertificateToDistributionRequest,
    output: AttachCertificateToDistributionResult,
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
      payload: AttachDiskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachDiskRequest,
    output: AttachDiskResult,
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
      payload: AttachInstancesToLoadBalancerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachInstancesToLoadBalancerRequest,
    output: AttachInstancesToLoadBalancerResult,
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
      payload: AttachLoadBalancerTlsCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachLoadBalancerTlsCertificateRequest,
    output: AttachLoadBalancerTlsCertificateResult,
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
      payload: AttachStaticIpRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachStaticIpRequest,
    output: AttachStaticIpResult,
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

const checkSubdomainAvailabilityOperation = () =>
  ({
    name: "CheckSubdomainAvailability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CheckSubdomainAvailability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckSubdomainAvailabilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckSubdomainAvailabilityRequest,
    output: CheckSubdomainAvailabilityResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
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
      payload: CloseInstancePublicPortsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CloseInstancePublicPortsRequest,
    output: CloseInstancePublicPortsResult,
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
      payload: CopySnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopySnapshotRequest,
    output: CopySnapshotResult,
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
      payload: CreateBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBucketRequest,
    output: CreateBucketResult,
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
      payload: CreateBucketAccessKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBucketAccessKeyRequest,
    output: CreateBucketAccessKeyResult,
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
      payload: CreateCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCertificateRequest,
    output: CreateCertificateResult,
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
      payload: CreateCloudFormationStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCloudFormationStackRequest,
    output: CreateCloudFormationStackResult,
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
      payload: CreateContactMethodRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContactMethodRequest,
    output: CreateContactMethodResult,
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
      payload: CreateContainerServiceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContainerServiceRequest,
    output: CreateContainerServiceResult,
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
      payload: CreateContainerServiceDeploymentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContainerServiceDeploymentRequest,
    output: CreateContainerServiceDeploymentResult,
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
      payload: CreateContainerServiceRegistryLoginRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContainerServiceRegistryLoginRequest,
    output: CreateContainerServiceRegistryLoginResult,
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
      payload: CreateDiskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDiskRequest,
    output: CreateDiskResult,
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
      payload: CreateDiskFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDiskFromSnapshotRequest,
    output: CreateDiskFromSnapshotResult,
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
      payload: CreateDiskSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDiskSnapshotRequest,
    output: CreateDiskSnapshotResult,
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
      payload: CreateDistributionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDistributionRequest,
    output: CreateDistributionResult,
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
      payload: CreateDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDomainRequest,
    output: CreateDomainResult,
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
      payload: CreateDomainEntryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDomainEntryRequest,
    output: CreateDomainEntryResult,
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
      payload: CreateGUISessionAccessDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGUISessionAccessDetailsRequest,
    output: CreateGUISessionAccessDetailsResult,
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
      payload: CreateInstanceSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstanceSnapshotRequest,
    output: CreateInstanceSnapshotResult,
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
      payload: CreateInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstancesRequest,
    output: CreateInstancesResult,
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
      payload: CreateInstancesFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInstancesFromSnapshotRequest,
    output: CreateInstancesFromSnapshotResult,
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
      payload: CreateKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateKeyPairRequest,
    output: CreateKeyPairResult,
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
      payload: CreateLoadBalancerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLoadBalancerRequest,
    output: CreateLoadBalancerResult,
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
      payload: CreateLoadBalancerTlsCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLoadBalancerTlsCertificateRequest,
    output: CreateLoadBalancerTlsCertificateResult,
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
      payload: CreateRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRelationalDatabaseRequest,
    output: CreateRelationalDatabaseResult,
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
      payload: CreateRelationalDatabaseFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRelationalDatabaseFromSnapshotRequest,
    output: CreateRelationalDatabaseFromSnapshotResult,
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
      payload: CreateRelationalDatabaseSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRelationalDatabaseSnapshotRequest,
    output: CreateRelationalDatabaseSnapshotResult,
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

const createSubdomainOperation = () =>
  ({
    name: "CreateSubdomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.CreateSubdomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSubdomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSubdomainRequest,
    output: CreateSubdomainResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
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
      payload: DeleteAlarmRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAlarmRequest,
    output: DeleteAlarmResult,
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
      payload: DeleteAutoSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAutoSnapshotRequest,
    output: DeleteAutoSnapshotResult,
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
      payload: DeleteBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBucketRequest,
    output: DeleteBucketResult,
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
      payload: DeleteBucketAccessKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBucketAccessKeyRequest,
    output: DeleteBucketAccessKeyResult,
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
      payload: DeleteCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCertificateRequest,
    output: DeleteCertificateResult,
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
      payload: DeleteContactMethodRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContactMethodRequest,
    output: DeleteContactMethodResult,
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
      payload: DeleteContainerImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContainerImageRequest,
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
      payload: DeleteContainerServiceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContainerServiceRequest,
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
      payload: DeleteDiskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDiskRequest,
    output: DeleteDiskResult,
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
      payload: DeleteDiskSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDiskSnapshotRequest,
    output: DeleteDiskSnapshotResult,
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
      payload: DeleteDistributionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDistributionRequest,
    output: DeleteDistributionResult,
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
      payload: DeleteDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDomainRequest,
    output: DeleteDomainResult,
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
      payload: DeleteDomainEntryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDomainEntryRequest,
    output: DeleteDomainEntryResult,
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
      payload: DeleteInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInstanceRequest,
    output: DeleteInstanceResult,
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
      payload: DeleteInstanceSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInstanceSnapshotRequest,
    output: DeleteInstanceSnapshotResult,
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
      payload: DeleteKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteKeyPairRequest,
    output: DeleteKeyPairResult,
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
      payload: DeleteKnownHostKeysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteKnownHostKeysRequest,
    output: DeleteKnownHostKeysResult,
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
      payload: DeleteLoadBalancerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLoadBalancerRequest,
    output: DeleteLoadBalancerResult,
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
      payload: DeleteLoadBalancerTlsCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLoadBalancerTlsCertificateRequest,
    output: DeleteLoadBalancerTlsCertificateResult,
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
      payload: DeleteRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRelationalDatabaseRequest,
    output: DeleteRelationalDatabaseResult,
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
      payload: DeleteRelationalDatabaseSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRelationalDatabaseSnapshotRequest,
    output: DeleteRelationalDatabaseSnapshotResult,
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

const deleteSubdomainOperation = () =>
  ({
    name: "DeleteSubdomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.DeleteSubdomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSubdomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSubdomainRequest,
    output: DeleteSubdomainResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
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
      payload: DetachCertificateFromDistributionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachCertificateFromDistributionRequest,
    output: DetachCertificateFromDistributionResult,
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
      payload: DetachDiskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachDiskRequest,
    output: DetachDiskResult,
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
      payload: DetachInstancesFromLoadBalancerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachInstancesFromLoadBalancerRequest,
    output: DetachInstancesFromLoadBalancerResult,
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
      payload: DetachStaticIpRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachStaticIpRequest,
    output: DetachStaticIpResult,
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
      payload: DisableAddOnRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableAddOnRequest,
    output: DisableAddOnResult,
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
      payload: DownloadDefaultKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DownloadDefaultKeyPairRequest,
    output: DownloadDefaultKeyPairResult,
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
      payload: EnableAddOnRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableAddOnRequest,
    output: EnableAddOnResult,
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
      payload: ExportSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExportSnapshotRequest,
    output: ExportSnapshotResult,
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
      payload: GetActiveNamesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetActiveNamesRequest,
    output: GetActiveNamesResult,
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
      payload: GetAlarmsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAlarmsRequest,
    output: GetAlarmsResult,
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
      payload: GetAutoSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAutoSnapshotsRequest,
    output: GetAutoSnapshotsResult,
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
      payload: GetBlueprintsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlueprintsRequest,
    output: GetBlueprintsResult,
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
      payload: GetBucketAccessKeysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBucketAccessKeysRequest,
    output: GetBucketAccessKeysResult,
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
      payload: GetBucketBundlesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBucketBundlesRequest,
    output: GetBucketBundlesResult,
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
      payload: GetBucketMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBucketMetricDataRequest,
    output: GetBucketMetricDataResult,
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
      payload: GetBucketsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBucketsRequest,
    output: GetBucketsResult,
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
      payload: GetBundlesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBundlesRequest,
    output: GetBundlesResult,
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
      payload: GetCertificatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCertificatesRequest,
    output: GetCertificatesResult,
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
      payload: GetCloudFormationStackRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCloudFormationStackRecordsRequest,
    output: GetCloudFormationStackRecordsResult,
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
      payload: GetContactMethodsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContactMethodsRequest,
    output: GetContactMethodsResult,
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
      payload: GetContainerAPIMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerAPIMetadataRequest,
    output: GetContainerAPIMetadataResult,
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
      payload: GetContainerImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerImagesRequest,
    output: GetContainerImagesResult,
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
      payload: GetContainerLogRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerLogRequest,
    output: GetContainerLogResult,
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
      payload: GetContainerServiceDeploymentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerServiceDeploymentsRequest,
    output: GetContainerServiceDeploymentsResult,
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
      payload: GetContainerServiceMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerServiceMetricDataRequest,
    output: GetContainerServiceMetricDataResult,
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
      payload: GetContainerServicePowersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerServicePowersRequest,
    output: GetContainerServicePowersResult,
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
      payload: GetContainerServicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContainerServicesRequest,
    output: ContainerServicesListResult,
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
      payload: GetCostEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostEstimateRequest,
    output: GetCostEstimateResult,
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
      payload: GetDiskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDiskRequest,
    output: GetDiskResult,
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
      payload: GetDiskSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDiskSnapshotRequest,
    output: GetDiskSnapshotResult,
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
      payload: GetDiskSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDiskSnapshotsRequest,
    output: GetDiskSnapshotsResult,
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
      payload: GetDisksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDisksRequest,
    output: GetDisksResult,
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
      payload: GetDistributionBundlesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDistributionBundlesRequest,
    output: GetDistributionBundlesResult,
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
      payload: GetDistributionLatestCacheResetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDistributionLatestCacheResetRequest,
    output: GetDistributionLatestCacheResetResult,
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
      payload: GetDistributionMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDistributionMetricDataRequest,
    output: GetDistributionMetricDataResult,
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
      payload: GetDistributionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDistributionsRequest,
    output: GetDistributionsResult,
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
      payload: GetDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDomainRequest,
    output: GetDomainResult,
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
      payload: GetDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDomainsRequest,
    output: GetDomainsResult,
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
      payload: GetExportSnapshotRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetExportSnapshotRecordsRequest,
    output: GetExportSnapshotRecordsResult,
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
      payload: GetInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceRequest,
    output: GetInstanceResult,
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
      payload: GetInstanceAccessDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceAccessDetailsRequest,
    output: GetInstanceAccessDetailsResult,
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
      payload: GetInstanceMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceMetricDataRequest,
    output: GetInstanceMetricDataResult,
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
      payload: GetInstancePortStatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstancePortStatesRequest,
    output: GetInstancePortStatesResult,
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
      payload: GetInstanceSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceSnapshotRequest,
    output: GetInstanceSnapshotResult,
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
      payload: GetInstanceSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceSnapshotsRequest,
    output: GetInstanceSnapshotsResult,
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
      payload: GetInstanceStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceStateRequest,
    output: GetInstanceStateResult,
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
      payload: GetInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstancesRequest,
    output: GetInstancesResult,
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
      payload: GetKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetKeyPairRequest,
    output: GetKeyPairResult,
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
      payload: GetKeyPairsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetKeyPairsRequest,
    output: GetKeyPairsResult,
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
      payload: GetLoadBalancerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoadBalancerRequest,
    output: GetLoadBalancerResult,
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
      payload: GetLoadBalancerMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoadBalancerMetricDataRequest,
    output: GetLoadBalancerMetricDataResult,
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
      payload: GetLoadBalancerTlsCertificatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoadBalancerTlsCertificatesRequest,
    output: GetLoadBalancerTlsCertificatesResult,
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
      payload: GetLoadBalancerTlsPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoadBalancerTlsPoliciesRequest,
    output: GetLoadBalancerTlsPoliciesResult,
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
      payload: GetLoadBalancersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoadBalancersRequest,
    output: GetLoadBalancersResult,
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
      payload: GetOperationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOperationRequest,
    output: GetOperationResult,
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
      payload: GetOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOperationsRequest,
    output: GetOperationsResult,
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
      payload: GetOperationsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOperationsForResourceRequest,
    output: GetOperationsForResourceResult,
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
      payload: GetProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetProfileRequest,
    output: GetProfileResult,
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
      payload: GetRegionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRegionsRequest,
    output: GetRegionsResult,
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
      payload: GetRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseRequest,
    output: GetRelationalDatabaseResult,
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
      payload: GetRelationalDatabaseBlueprintsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseBlueprintsRequest,
    output: GetRelationalDatabaseBlueprintsResult,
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
      payload: GetRelationalDatabaseBundlesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseBundlesRequest,
    output: GetRelationalDatabaseBundlesResult,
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
      payload: GetRelationalDatabaseEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseEventsRequest,
    output: GetRelationalDatabaseEventsResult,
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
      payload: GetRelationalDatabaseLogEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseLogEventsRequest,
    output: GetRelationalDatabaseLogEventsResult,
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
      payload: GetRelationalDatabaseLogStreamsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseLogStreamsRequest,
    output: GetRelationalDatabaseLogStreamsResult,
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
      payload: GetRelationalDatabaseMasterUserPasswordRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseMasterUserPasswordRequest,
    output: GetRelationalDatabaseMasterUserPasswordResult,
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
      payload: GetRelationalDatabaseMetricDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseMetricDataRequest,
    output: GetRelationalDatabaseMetricDataResult,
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
      payload: GetRelationalDatabaseParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseParametersRequest,
    output: GetRelationalDatabaseParametersResult,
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
      payload: GetRelationalDatabaseSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseSnapshotRequest,
    output: GetRelationalDatabaseSnapshotResult,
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
      payload: GetRelationalDatabaseSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabaseSnapshotsRequest,
    output: GetRelationalDatabaseSnapshotsResult,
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
      payload: GetRelationalDatabasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRelationalDatabasesRequest,
    output: GetRelationalDatabasesResult,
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
      payload: GetSetupHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSetupHistoryRequest,
    output: GetSetupHistoryResult,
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
      payload: GetStaticIpRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStaticIpRequest,
    output: GetStaticIpResult,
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
      payload: GetStaticIpsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStaticIpsRequest,
    output: GetStaticIpsResult,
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

const getSubdomainsOperation = () =>
  ({
    name: "GetSubdomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.GetSubdomains",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSubdomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSubdomainsRequest,
    output: GetSubdomainsResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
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
      payload: ImportKeyPairRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportKeyPairRequest,
    output: ImportKeyPairResult,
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
      payload: IsVpcPeeredRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: IsVpcPeeredRequest,
    output: IsVpcPeeredResult,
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
      payload: OpenInstancePublicPortsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: OpenInstancePublicPortsRequest,
    output: OpenInstancePublicPortsResult,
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
      payload: PeerVpcRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PeerVpcRequest,
    output: PeerVpcResult,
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
      payload: PutAlarmRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAlarmRequest,
    output: PutAlarmResult,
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
      payload: PutInstancePublicPortsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutInstancePublicPortsRequest,
    output: PutInstancePublicPortsResult,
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
      payload: RebootInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RebootInstanceRequest,
    output: RebootInstanceResult,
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
      payload: RebootRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RebootRelationalDatabaseRequest,
    output: RebootRelationalDatabaseResult,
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
      payload: RegisterContainerImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterContainerImageRequest,
    output: RegisterContainerImageResult,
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
      payload: ReleaseStaticIpRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReleaseStaticIpRequest,
    output: ReleaseStaticIpResult,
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
      payload: ResetDistributionCacheRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResetDistributionCacheRequest,
    output: ResetDistributionCacheResult,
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
      payload: SendContactMethodVerificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SendContactMethodVerificationRequest,
    output: SendContactMethodVerificationResult,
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
      payload: SetIpAddressTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetIpAddressTypeRequest,
    output: SetIpAddressTypeResult,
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
      payload: SetResourceAccessForBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetResourceAccessForBucketRequest,
    output: SetResourceAccessForBucketResult,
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
      payload: SetupInstanceHttpsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetupInstanceHttpsRequest,
    output: SetupInstanceHttpsResult,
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
      payload: StartGUISessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartGUISessionRequest,
    output: StartGUISessionResult,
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
      payload: StartInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartInstanceRequest,
    output: StartInstanceResult,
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
      payload: StartRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartRelationalDatabaseRequest,
    output: StartRelationalDatabaseResult,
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
      payload: StopGUISessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopGUISessionRequest,
    output: StopGUISessionResult,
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
      payload: StopInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopInstanceRequest,
    output: StopInstanceResult,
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
      payload: StopRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopRelationalDatabaseRequest,
    output: StopRelationalDatabaseResult,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: TagResourceResult,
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
      payload: TestAlarmRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TestAlarmRequest,
    output: TestAlarmResult,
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
      payload: UnpeerVpcRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UnpeerVpcRequest,
    output: UnpeerVpcResult,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: UntagResourceResult,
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
      payload: UpdateBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBucketRequest,
    output: UpdateBucketResult,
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
      payload: UpdateBucketBundleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBucketBundleRequest,
    output: UpdateBucketBundleResult,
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
      payload: UpdateContainerServiceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateContainerServiceRequest,
    output: UpdateContainerServiceResult,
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
      payload: UpdateDistributionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDistributionRequest,
    output: UpdateDistributionResult,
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
      payload: UpdateDistributionBundleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDistributionBundleRequest,
    output: UpdateDistributionBundleResult,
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
      payload: UpdateDomainEntryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDomainEntryRequest,
    output: UpdateDomainEntryResult,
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
      payload: UpdateInstanceMetadataOptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInstanceMetadataOptionsRequest,
    output: UpdateInstanceMetadataOptionsResult,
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
      payload: UpdateLoadBalancerAttributeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLoadBalancerAttributeRequest,
    output: UpdateLoadBalancerAttributeResult,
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
      payload: UpdateRelationalDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRelationalDatabaseRequest,
    output: UpdateRelationalDatabaseResult,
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
      payload: UpdateRelationalDatabaseParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRelationalDatabaseParametersRequest,
    output: UpdateRelationalDatabaseParametersResult,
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

const updateSubdomainAssociationOperation = () =>
  ({
    name: "UpdateSubdomainAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Lightsail_20161128.UpdateSubdomainAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSubdomainAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSubdomainAssociationRequest,
    output: UpdateSubdomainAssociationResult,
    errors: [
      lightsailErrorInvalidInputException,
      lightsailErrorOperationFailureException,
      lightsailErrorUnauthenticatedException,
      lightsailErrorAccessDeniedException,
      lightsailErrorNotFoundException,
      lightsailErrorServiceException,
    ],
  }) as const;

/** Allocates a static IP address. */
export const makeAllocateStaticIp = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(allocateStaticIpOperation()),
  );

/** Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeAttachCertificateToDistribution = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachCertificateToDistributionOperation(),
    ),
  );

/** Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name. */
export const makeAttachDisk = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(attachDiskOperation()),
  );

/** Attaches one or more Lightsail instances to a load balancer. */
export const makeAttachInstancesToLoadBalancer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachInstancesToLoadBalancerOperation(),
    ),
  );

/** Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL). */
export const makeAttachLoadBalancerTlsCertificate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      attachLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Attaches a static IP address to a specific Amazon Lightsail instance. */
export const makeAttachStaticIp = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(attachStaticIpOperation()),
  );

/** Checks whether a Lightsail subdomain is available to create. Optionally, reserves the subdomain for your account for 15 minutes. */
export const makeCheckSubdomainAvailability = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(checkSubdomainAvailabilityOperation()),
  );

/** Closes ports for a specific Amazon Lightsail instance. */
export const makeCloseInstancePublicPorts = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(closeInstancePublicPortsOperation()),
  );

/** Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail. */
export const makeCopySnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(copySnapshotOperation()),
  );

/** Creates an Amazon Lightsail bucket. */
export const makeCreateBucket = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createBucketOperation()),
  );

/** Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key. */
export const makeCreateBucketAccessKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createBucketAccessKeyOperation()),
  );

/** Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service. */
export const makeCreateCertificate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createCertificateOperation()),
  );

/** Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the get cloud formation stack records operation to get a list of the CloudFormation stacks created. */
export const makeCreateCloudFormationStack = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createCloudFormationStackOperation()),
  );

/** Creates an email or SMS text message contact method. */
export const makeCreateContactMethod = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createContactMethodOperation()),
  );

/** Creates an Amazon Lightsail container service. */
export const makeCreateContainerService = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createContainerServiceOperation()),
  );

/** Creates a deployment for your Amazon Lightsail container service. */
export const makeCreateContainerServiceDeployment = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createContainerServiceDeploymentOperation(),
    ),
  );

/** Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you're logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials. */
export const makeCreateContainerServiceRegistryLogin = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createContainerServiceRegistryLoginOperation(),
    ),
  );

/** Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
export const makeCreateDisk = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskOperation()),
  );

/** Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). */
export const makeCreateDiskFromSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskFromSnapshotOperation()),
  );

/** Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance. */
export const makeCreateDiskSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDiskSnapshotOperation()),
  );

/** Creates an Amazon Lightsail content delivery network (CDN) distribution. */
export const makeCreateDistribution = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDistributionOperation()),
  );

/** Creates a domain resource for the specified domain (example.com). */
export const makeCreateDomain = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDomainOperation()),
  );

/** Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT). */
export const makeCreateDomainEntry = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createDomainEntryOperation()),
  );

/** Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based Amazon DCV session to the virtual computer's application. The secondary URL initiates a web-based Amazon DCV session to the virtual computer's operating session. */
export const makeCreateGUISessionAccessDetails = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createGUISessionAccessDetailsOperation(),
    ),
  );

/** Creates a snapshot of a specific virtual private server, or instance. You can use a snapshot to create a new instance that is based on that snapshot. */
export const makeCreateInstanceSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstanceSnapshotOperation()),
  );

/** Creates one or more Amazon Lightsail instances. */
export const makeCreateInstances = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstancesOperation()),
  );

/** Creates one or more new instances from a manual or automatic snapshot of an instance. */
export const makeCreateInstancesFromSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createInstancesFromSnapshotOperation()),
  );

/** Creates a custom SSH key pair that you can use with an Amazon Lightsail instance. */
export const makeCreateKeyPair = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createKeyPairOperation()),
  );

/** Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see Configure your Lightsail instances for load balancing. You can create up to 10 load balancers per AWS Region in your account. */
export const makeCreateLoadBalancer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createLoadBalancerOperation()),
  );

/** Creates an SSL/TLS certificate for an Amazon Lightsail load balancer. */
export const makeCreateLoadBalancerTlsCertificate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Creates a new database in Amazon Lightsail. */
export const makeCreateRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createRelationalDatabaseOperation()),
  );

/** Creates a new database from an existing database snapshot in Amazon Lightsail. */
export const makeCreateRelationalDatabaseFromSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createRelationalDatabaseFromSnapshotOperation(),
    ),
  );

/** Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database. */
export const makeCreateRelationalDatabaseSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      createRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Creates a Lightsail subdomain, such as mysite, with the web address mysite.amazonlightsail.com. After the subdomain is created, use the UpdateSubdomainAssociation action to associate it with a Lightsail resource. */
export const makeCreateSubdomain = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(createSubdomainOperation()),
  );

/** Deletes an alarm. */
export const makeDeleteAlarm = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteAlarmOperation()),
  );

/** Deletes an automatic snapshot of an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
export const makeDeleteAutoSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteAutoSnapshotOperation()),
  );

/** Deletes a Amazon Lightsail bucket. */
export const makeDeleteBucket = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteBucketOperation()),
  );

/** Deletes an access key for the specified Amazon Lightsail bucket. */
export const makeDeleteBucketAccessKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteBucketAccessKeyOperation()),
  );

/** Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDeleteCertificate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteCertificateOperation()),
  );

/** Deletes a contact method. */
export const makeDeleteContactMethod = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContactMethodOperation()),
  );

/** Deletes a container image that is registered to your Amazon Lightsail container service. Success means AWS accepted the request. */
export const makeDeleteContainerImage = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContainerImageOperation()),
  );

/** Deletes your Amazon Lightsail container service. Success means AWS accepted the request. */
export const makeDeleteContainerService = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteContainerServiceOperation()),
  );

/** Deletes the specified block storage disk. The disk must be in the available state (not attached to a Lightsail instance). */
export const makeDeleteDisk = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDiskOperation()),
  );

/** Deletes the specified disk snapshot. */
export const makeDeleteDiskSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDiskSnapshotOperation()),
  );

/** Deletes your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDeleteDistribution = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDistributionOperation()),
  );

/** Deletes the specified domain recordset and all of its domain records. */
export const makeDeleteDomain = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDomainOperation()),
  );

/** Deletes a specific domain entry. */
export const makeDeleteDomainEntry = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteDomainEntryOperation()),
  );

/** Deletes an Amazon Lightsail instance. */
export const makeDeleteInstance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteInstanceOperation()),
  );

/** Deletes a specific snapshot of a virtual private server (or instance). */
export const makeDeleteInstanceSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteInstanceSnapshotOperation()),
  );

/** Deletes the specified key pair by removing the public key from Amazon Lightsail. */
export const makeDeleteKeyPair = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteKeyPairOperation()),
  );

/** Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch. */
export const makeDeleteKnownHostKeys = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteKnownHostKeysOperation()),
  );

/** Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again. */
export const makeDeleteLoadBalancer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteLoadBalancerOperation()),
  );

/** Deletes an SSL/TLS certificate associated with a Lightsail load balancer. */
export const makeDeleteLoadBalancerTlsCertificate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      deleteLoadBalancerTlsCertificateOperation(),
    ),
  );

/** Deletes a database in Amazon Lightsail. */
export const makeDeleteRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteRelationalDatabaseOperation()),
  );

/** Deletes a database snapshot in Amazon Lightsail. */
export const makeDeleteRelationalDatabaseSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      deleteRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Deletes a Lightsail subdomain. */
export const makeDeleteSubdomain = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(deleteSubdomainOperation()),
  );

/** Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeDetachCertificateFromDistribution = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      detachCertificateFromDistributionOperation(),
    ),
  );

/** Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk. */
export const makeDetachDisk = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(detachDiskOperation()),
  );

/** Detaches the specified instances from a Lightsail load balancer. */
export const makeDetachInstancesFromLoadBalancer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      detachInstancesFromLoadBalancerOperation(),
    ),
  );

/** Detaches a static IP from the Amazon Lightsail instance to which it is attached. */
export const makeDetachStaticIp = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(detachStaticIpOperation()),
  );

/** Disables an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
export const makeDisableAddOn = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(disableAddOnOperation()),
  );

/** Downloads the regional Amazon Lightsail default key pair. */
export const makeDownloadDefaultKeyPair = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(downloadDefaultKeyPairOperation()),
  );

/** Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the Amazon Lightsail Developer Guide. */
export const makeEnableAddOn = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(enableAddOnOperation()),
  );

/** Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the create cloud formation stack operation to create new Amazon EC2 instances. */
export const makeExportSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(exportSnapshotOperation()),
  );

/** Returns the names of all active (not deleted) resources. */
export const makeGetActiveNames = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getActiveNamesOperation()),
  );

/** Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource. */
export const makeGetAlarms = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getAlarmsOperation()),
  );

/** Returns the available automatic snapshots for an instance or disk. For more information, see the Amazon Lightsail Developer Guide. */
export const makeGetAutoSnapshots = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getAutoSnapshotsOperation()),
  );

/** Returns the list of available instance images, or blueprints. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose. */
export const makeGetBlueprints = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBlueprintsOperation()),
  );

/** Returns the existing access key IDs for the specified Amazon Lightsail bucket. */
export const makeGetBucketAccessKeys = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketAccessKeysOperation()),
  );

/** Returns the bundles that you can apply to a Amazon Lightsail bucket. */
export const makeGetBucketBundles = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketBundlesOperation()),
  );

/** Returns the data points of a specific metric for an Amazon Lightsail bucket. */
export const makeGetBucketMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketMetricDataOperation()),
  );

/** Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets. */
export const makeGetBuckets = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBucketsOperation()),
  );

/** Returns the bundles that you can apply to an Amazon Lightsail instance when you create it. */
export const makeGetBundles = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getBundlesOperation()),
  );

/** Returns information about one or more Amazon Lightsail SSL/TLS certificates. */
export const makeGetCertificates = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getCertificatesOperation()),
  );

/** Returns the CloudFormation stack record created as a result of the create cloud formation stack operation. */
export const makeGetCloudFormationStackRecords = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getCloudFormationStackRecordsOperation(),
    ),
  );

/** Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method. */
export const makeGetContactMethods = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContactMethodsOperation()),
  );

/** Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin. */
export const makeGetContainerAPIMetadata = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerAPIMetadataOperation()),
  );

/** Returns the container images that are registered to your Amazon Lightsail container service. */
export const makeGetContainerImages = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerImagesOperation()),
  );

/** Returns the log events of a container of your Amazon Lightsail container service. */
export const makeGetContainerLog = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerLogOperation()),
  );

/** Returns the deployments for your Amazon Lightsail container service */
export const makeGetContainerServiceDeployments = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getContainerServiceDeploymentsOperation(),
    ),
  );

/** Returns the data points of a specific metric of your Amazon Lightsail container service. */
export const makeGetContainerServiceMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getContainerServiceMetricDataOperation(),
    ),
  );

/** Returns the list of powers that can be specified for your Amazon Lightsail container services. */
export const makeGetContainerServicePowers = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerServicePowersOperation()),
  );

/** Returns information about one or more of your Amazon Lightsail container services. */
export const makeGetContainerServices = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getContainerServicesOperation()),
  );

/** Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted. */
export const makeGetCostEstimate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getCostEstimateOperation()),
  );

/** Returns information about a specific block storage disk. */
export const makeGetDisk = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskOperation()),
  );

/** Returns information about a specific block storage disk snapshot. */
export const makeGetDiskSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskSnapshotOperation()),
  );

/** Returns information about all block storage disk snapshots in your AWS account and region. */
export const makeGetDiskSnapshots = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDiskSnapshotsOperation()),
  );

/** Returns information about all block storage disks in your AWS account and region. */
export const makeGetDisks = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDisksOperation()),
  );

/** Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions. */
export const makeGetDistributionBundles = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionBundlesOperation()),
  );

/** Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution. */
export const makeGetDistributionLatestCacheReset = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getDistributionLatestCacheResetOperation(),
    ),
  );

/** Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution. */
export const makeGetDistributionMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionMetricDataOperation()),
  );

/** Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions. */
export const makeGetDistributions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDistributionsOperation()),
  );

/** Returns information about a specific domain recordset. */
export const makeGetDomain = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDomainOperation()),
  );

/** Returns a list of all domains in the user's account. */
export const makeGetDomains = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getDomainsOperation()),
  );

/** Returns all export snapshot records created as a result of the export snapshot operation. */
export const makeGetExportSnapshotRecords = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getExportSnapshotRecordsOperation()),
  );

/** Returns information about a specific Amazon Lightsail instance, which is a virtual private server. */
export const makeGetInstance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceOperation()),
  );

/** Returns temporary SSH keys you can use to connect to a specific virtual private server, or instance. */
export const makeGetInstanceAccessDetails = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceAccessDetailsOperation()),
  );

/** Returns the data points for the specified Amazon Lightsail instance metric, given an instance name. */
export const makeGetInstanceMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceMetricDataOperation()),
  );

/** Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol. */
export const makeGetInstancePortStates = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstancePortStatesOperation()),
  );

/** Returns information about a specific instance snapshot. */
export const makeGetInstanceSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceSnapshotOperation()),
  );

/** Returns all instance snapshots for the user's account. */
export const makeGetInstanceSnapshots = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceSnapshotsOperation()),
  );

/** Returns the state of a specific instance. Works on one instance at a time. */
export const makeGetInstanceState = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstanceStateOperation()),
  );

/** Returns information about all Amazon Lightsail virtual private servers, or instances. */
export const makeGetInstances = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getInstancesOperation()),
  );

/** Returns information about a specific key pair. */
export const makeGetKeyPair = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getKeyPairOperation()),
  );

/** Returns information about all key pairs in the user's account. */
export const makeGetKeyPairs = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getKeyPairsOperation()),
  );

/** Returns information about the specified Lightsail load balancer. */
export const makeGetLoadBalancer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerOperation()),
  );

/** Returns information about health metrics for your Lightsail load balancer. */
export const makeGetLoadBalancerMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerMetricDataOperation()),
  );

/** Returns information about the TLS certificates that are associated with the specified Lightsail load balancer. */
export const makeGetLoadBalancerTlsCertificates = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getLoadBalancerTlsCertificatesOperation(),
    ),
  );

/** Returns a list of TLS security policies that you can apply to Lightsail load balancers. */
export const makeGetLoadBalancerTlsPolicies = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancerTlsPoliciesOperation()),
  );

/** Returns information about all load balancers in an account. */
export const makeGetLoadBalancers = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getLoadBalancersOperation()),
  );

/** Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on. */
export const makeGetOperation = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationOperation()),
  );

/** Returns information about all operations. */
export const makeGetOperations = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationsOperation()),
  );

/** Gets operations for a specific resource (an instance or a static IP). */
export const makeGetOperationsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getOperationsForResourceOperation()),
  );

/** Returns information about the profile of the Amazon Lightsail account that makes the request. The response includes the profile type and, for accounts enrolled in the Lightsail partner program, the partner membership details. */
export const makeGetProfile = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getProfileOperation()),
  );

/** Returns a list of all valid regions for Amazon Lightsail. Use the include availability zones parameter to also return the Availability Zones in a region. */
export const makeGetRegions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRegionsOperation()),
  );

/** Returns information about a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabaseOperation()),
  );

/** Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database. */
export const makeGetRelationalDatabaseBlueprints = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseBlueprintsOperation(),
    ),
  );

/** Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database. */
export const makeGetRelationalDatabaseBundles = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseBundlesOperation(),
    ),
  );

/** Returns a list of events for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseEvents = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabaseEventsOperation()),
  );

/** Returns a list of log events for a database in Amazon Lightsail. */
export const makeGetRelationalDatabaseLogEvents = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseLogEventsOperation(),
    ),
  );

/** Returns a list of available log streams for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseLogStreams = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseLogStreamsOperation(),
    ),
  );

/** Returns the current, previous, or pending versions of the master user password for a Lightsail database. */
export const makeGetRelationalDatabaseMasterUserPassword = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseMasterUserPasswordOperation(),
    ),
  );

/** Returns the data points of the specified metric for a database in Amazon Lightsail. */
export const makeGetRelationalDatabaseMetricData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseMetricDataOperation(),
    ),
  );

/** Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail. */
export const makeGetRelationalDatabaseParameters = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseParametersOperation(),
    ),
  );

/** Returns information about a specific database snapshot in Amazon Lightsail. */
export const makeGetRelationalDatabaseSnapshot = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseSnapshotOperation(),
    ),
  );

/** Returns information about all of your database snapshots in Amazon Lightsail. */
export const makeGetRelationalDatabaseSnapshots = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      getRelationalDatabaseSnapshotsOperation(),
    ),
  );

/** Returns information about all of your databases in Amazon Lightsail. */
export const makeGetRelationalDatabases = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getRelationalDatabasesOperation()),
  );

/** Returns detailed information for five of the most recent SetupInstanceHttps requests that were ran on the target instance. */
export const makeGetSetupHistory = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getSetupHistoryOperation()),
  );

/** Returns information about an Amazon Lightsail static IP. */
export const makeGetStaticIp = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getStaticIpOperation()),
  );

/** Returns information about all static IPs in the user's account. */
export const makeGetStaticIps = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getStaticIpsOperation()),
  );

/** Returns information about one or more of your Lightsail subdomains. */
export const makeGetSubdomains = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(getSubdomainsOperation()),
  );

/** Imports a public SSH key from a specific key pair. */
export const makeImportKeyPair = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(importKeyPairOperation()),
  );

/** Returns a Boolean value indicating whether your Lightsail VPC is peered. */
export const makeIsVpcPeered = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(isVpcPeeredOperation()),
  );

/** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. */
export const makeOpenInstancePublicPorts = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(openInstancePublicPortsOperation()),
  );

/** Peers the Lightsail VPC with the user's default VPC. */
export const makePeerVpc = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(peerVpcOperation()),
  );

/** Creates or updates an alarm, and associates it with the specified metric. */
export const makePutAlarm = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(putAlarmOperation()),
  );

/** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your PutInstancePublicPortsrequest. Or use the OpenInstancePublicPorts action to open ports without closing currently open ports. */
export const makePutInstancePublicPorts = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(putInstancePublicPortsOperation()),
  );

/** Restarts a specific instance. */
export const makeRebootInstance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(rebootInstanceOperation()),
  );

/** Restarts a specific database in Amazon Lightsail. */
export const makeRebootRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(rebootRelationalDatabaseOperation()),
  );

/** Registers a container image to your Amazon Lightsail container service. */
export const makeRegisterContainerImage = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(registerContainerImageOperation()),
  );

/** Deletes a specific static IP from your account. */
export const makeReleaseStaticIp = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(releaseStaticIpOperation()),
  );

/** Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeResetDistributionCache = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(resetDistributionCacheOperation()),
  );

/** Sends a verification request to an email contact method to ensure it's owned by the requester. SMS contact methods don't need to be verified. */
export const makeSendContactMethodVerification = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      sendContactMethodVerificationOperation(),
    ),
  );

/** Sets the IP address type for an Amazon Lightsail resource. */
export const makeSetIpAddressType = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setIpAddressTypeOperation()),
  );

/** Sets the Amazon Lightsail resources that can access the specified Lightsail bucket. */
export const makeSetResourceAccessForBucket = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setResourceAccessForBucketOperation()),
  );

/** Creates an SSL/TLS certificate that secures traffic for your website. After the certificate is created, it is installed on the specified Lightsail instance. */
export const makeSetupInstanceHttps = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(setupInstanceHttpsOperation()),
  );

/** Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. */
export const makeStartGUISession = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startGUISessionOperation()),
  );

/** Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the reboot instance operation. */
export const makeStartInstance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startInstanceOperation()),
  );

/** Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the reboot relational database operation. */
export const makeStartRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(startRelationalDatabaseOperation()),
  );

/** Terminates a web-based Amazon DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost. */
export const makeStopGUISession = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopGUISessionOperation()),
  );

/** Stops a specific Amazon Lightsail instance that is currently running. */
export const makeStopInstance = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopInstanceOperation()),
  );

/** Stops a specific database that is currently running in Amazon Lightsail. */
export const makeStopRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(stopRelationalDatabaseOperation()),
  );

/** Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the Amazon Lightsail Developer Guide. */
export const makeTagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(tagResourceOperation()),
  );

/** Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (Email and/or SMS) configured for the alarm. */
export const makeTestAlarm = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(testAlarmOperation()),
  );

/** Unpeers the Lightsail VPC from the user's default VPC. */
export const makeUnpeerVpc = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(unpeerVpcOperation()),
  );

/** Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource. */
export const makeUntagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(untagResourceOperation()),
  );

/** Updates an existing Amazon Lightsail bucket. */
export const makeUpdateBucket = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateBucketOperation()),
  );

/** Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket. */
export const makeUpdateBucketBundle = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateBucketBundleOperation()),
  );

/** Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names. */
export const makeUpdateContainerService = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateContainerServiceOperation()),
  );

/** Updates an existing Amazon Lightsail content delivery network (CDN) distribution. */
export const makeUpdateDistribution = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDistributionOperation()),
  );

/** Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution. */
export const makeUpdateDistributionBundle = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDistributionBundleOperation()),
  );

/** Updates a domain recordset after it is created. */
export const makeUpdateDomainEntry = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateDomainEntryOperation()),
  );

/** Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the GetInstance or GetInstances API operation initially responds with a state of pending. After the parameter modifications are successfully applied, the state changes to applied in subsequent GetInstance or GetInstances API calls. For more information, see Use IMDSv2 with an Amazon Lightsail instance in the Amazon Lightsail Developer Guide. */
export const makeUpdateInstanceMetadataOptions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      updateInstanceMetadataOptionsOperation(),
    ),
  );

/** Updates the specified attribute for a load balancer. You can only update one attribute at a time. */
export const makeUpdateLoadBalancerAttribute = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateLoadBalancerAttributeOperation()),
  );

/** Allows the update of one or more attributes of a database in Amazon Lightsail. */
export const makeUpdateRelationalDatabase = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateRelationalDatabaseOperation()),
  );

/** Allows the update of one or more parameters of a database in Amazon Lightsail. */
export const makeUpdateRelationalDatabaseParameters = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(
      updateRelationalDatabaseParametersOperation(),
    ),
  );

/** Associates a Lightsail subdomain with a resource, disassociates it from a resource, or moves it from one resource to another resource. */
export const makeUpdateSubdomainAssociation = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(lightsailService)(updateSubdomainAssociationOperation()),
  );

/** The makeLightsailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLightsailClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Checks whether a Lightsail subdomain is available to create. Optionally, reserves the subdomain for your account for 15 minutes. */
    checkSubdomainAvailability: bindOperation(
      checkSubdomainAvailabilityOperation(),
    ),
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
    /** Creates a Lightsail subdomain, such as mysite, with the web address mysite.amazonlightsail.com. After the subdomain is created, use the UpdateSubdomainAssociation action to associate it with a Lightsail resource. */
    createSubdomain: bindOperation(createSubdomainOperation()),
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
    /** Deletes a Lightsail subdomain. */
    deleteSubdomain: bindOperation(deleteSubdomainOperation()),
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
    getContainerAPIMetadata: bindOperation(getContainerAPIMetadataOperation()),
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
    /** Returns information about one or more of your Lightsail subdomains. */
    getSubdomains: bindOperation(getSubdomainsOperation()),
    /** Imports a public SSH key from a specific key pair. */
    importKeyPair: bindOperation(importKeyPairOperation()),
    /** Returns a Boolean value indicating whether your Lightsail VPC is peered. */
    isVpcPeered: bindOperation(isVpcPeeredOperation()),
    /** Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. */
    openInstancePublicPorts: bindOperation(openInstancePublicPortsOperation()),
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
    startRelationalDatabase: bindOperation(startRelationalDatabaseOperation()),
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
    /** Associates a Lightsail subdomain with a resource, disassociates it from a resource, or moves it from one resource to another resource. */
    updateSubdomainAssociation: bindOperation(
      updateSubdomainAssociationOperation(),
    ),
  };
});
