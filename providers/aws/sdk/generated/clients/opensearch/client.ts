import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptInboundConnectionRequest as Schemas_AcceptInboundConnectionRequest,
  AcceptInboundConnectionResponseContent as Schemas_AcceptInboundConnectionResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AddDataSourceRequest as Schemas_AddDataSourceRequest,
  AddDataSourceResponseContent as Schemas_AddDataSourceResponseContent,
  AddDirectQueryDataSourceRequest as Schemas_AddDirectQueryDataSourceRequest,
  AddDirectQueryDataSourceResponseContent as Schemas_AddDirectQueryDataSourceResponseContent,
  AddReplicationPeerRequest as Schemas_AddReplicationPeerRequest,
  AddReplicationPeerResponseContent as Schemas_AddReplicationPeerResponseContent,
  AddTagsRequest as Schemas_AddTagsRequest,
  AssociatePackageRequest as Schemas_AssociatePackageRequest,
  AssociatePackageResponseContent as Schemas_AssociatePackageResponseContent,
  AssociatePackagesRequest as Schemas_AssociatePackagesRequest,
  AssociatePackagesResponseContent as Schemas_AssociatePackagesResponseContent,
  AttachDataSourceRequest as Schemas_AttachDataSourceRequest,
  AttachDataSourceResponseContent as Schemas_AttachDataSourceResponseContent,
  AuthorizeVpcEndpointAccessRequest as Schemas_AuthorizeVpcEndpointAccessRequest,
  AuthorizeVpcEndpointAccessResponseContent as Schemas_AuthorizeVpcEndpointAccessResponseContent,
  BaseException as Schemas_BaseException,
  CancelDomainConfigChangeRequest as Schemas_CancelDomainConfigChangeRequest,
  CancelDomainConfigChangeResponseContent as Schemas_CancelDomainConfigChangeResponseContent,
  CancelServiceSoftwareUpdateRequest as Schemas_CancelServiceSoftwareUpdateRequest,
  CancelServiceSoftwareUpdateResponseContent as Schemas_CancelServiceSoftwareUpdateResponseContent,
  CompareDomainConfigurationRequest as Schemas_CompareDomainConfigurationRequest,
  CompareDomainConfigurationResponseContent as Schemas_CompareDomainConfigurationResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreateIndexRequest as Schemas_CreateIndexRequest,
  CreateIndexResponseContent as Schemas_CreateIndexResponseContent,
  CreateOutboundConnectionRequest as Schemas_CreateOutboundConnectionRequest,
  CreateOutboundConnectionResponseContent as Schemas_CreateOutboundConnectionResponseContent,
  CreatePackageRequest as Schemas_CreatePackageRequest,
  CreatePackageResponseContent as Schemas_CreatePackageResponseContent,
  CreateVpcEndpointRequest as Schemas_CreateVpcEndpointRequest,
  CreateVpcEndpointResponseContent as Schemas_CreateVpcEndpointResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteDataSourceRequest as Schemas_DeleteDataSourceRequest,
  DeleteDataSourceResponseContent as Schemas_DeleteDataSourceResponseContent,
  DeleteDirectQueryDataSourceRequest as Schemas_DeleteDirectQueryDataSourceRequest,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteDomainResponseContent as Schemas_DeleteDomainResponseContent,
  DeleteInboundConnectionRequest as Schemas_DeleteInboundConnectionRequest,
  DeleteInboundConnectionResponseContent as Schemas_DeleteInboundConnectionResponseContent,
  DeleteIndexRequest as Schemas_DeleteIndexRequest,
  DeleteIndexResponseContent as Schemas_DeleteIndexResponseContent,
  DeleteOutboundConnectionRequest as Schemas_DeleteOutboundConnectionRequest,
  DeleteOutboundConnectionResponseContent as Schemas_DeleteOutboundConnectionResponseContent,
  DeletePackageRequest as Schemas_DeletePackageRequest,
  DeletePackageResponseContent as Schemas_DeletePackageResponseContent,
  DeleteVpcEndpointRequest as Schemas_DeleteVpcEndpointRequest,
  DeleteVpcEndpointResponseContent as Schemas_DeleteVpcEndpointResponseContent,
  DependencyFailureException as Schemas_DependencyFailureException,
  DeregisterCapabilityRequest as Schemas_DeregisterCapabilityRequest,
  DeregisterCapabilityResponseContent as Schemas_DeregisterCapabilityResponseContent,
  DescribeDataSourceAttachmentRequest as Schemas_DescribeDataSourceAttachmentRequest,
  DescribeDataSourceAttachmentResponseContent as Schemas_DescribeDataSourceAttachmentResponseContent,
  DescribeDomainAutoTunesRequest as Schemas_DescribeDomainAutoTunesRequest,
  DescribeDomainAutoTunesResponseContent as Schemas_DescribeDomainAutoTunesResponseContent,
  DescribeDomainChangeProgressRequest as Schemas_DescribeDomainChangeProgressRequest,
  DescribeDomainChangeProgressResponseContent as Schemas_DescribeDomainChangeProgressResponseContent,
  DescribeDomainConfigRequest as Schemas_DescribeDomainConfigRequest,
  DescribeDomainConfigResponseContent as Schemas_DescribeDomainConfigResponseContent,
  DescribeDomainHealthRequest as Schemas_DescribeDomainHealthRequest,
  DescribeDomainHealthResponseContent as Schemas_DescribeDomainHealthResponseContent,
  DescribeDomainNodesRequest as Schemas_DescribeDomainNodesRequest,
  DescribeDomainNodesResponseContent as Schemas_DescribeDomainNodesResponseContent,
  DescribeDomainReplicationRequest as Schemas_DescribeDomainReplicationRequest,
  DescribeDomainReplicationResponseContent as Schemas_DescribeDomainReplicationResponseContent,
  DescribeDomainRequest as Schemas_DescribeDomainRequest,
  DescribeDomainResponseContent as Schemas_DescribeDomainResponseContent,
  DescribeDomainsRequest as Schemas_DescribeDomainsRequest,
  DescribeDomainsResponseContent as Schemas_DescribeDomainsResponseContent,
  DescribeDryRunProgressRequest as Schemas_DescribeDryRunProgressRequest,
  DescribeDryRunProgressResponseContent as Schemas_DescribeDryRunProgressResponseContent,
  DescribeInboundConnectionsRequest as Schemas_DescribeInboundConnectionsRequest,
  DescribeInboundConnectionsResponseContent as Schemas_DescribeInboundConnectionsResponseContent,
  DescribeInsightDetailsRequest as Schemas_DescribeInsightDetailsRequest,
  DescribeInsightDetailsResponseContent as Schemas_DescribeInsightDetailsResponseContent,
  DescribeInstanceTypeLimitsRequest as Schemas_DescribeInstanceTypeLimitsRequest,
  DescribeInstanceTypeLimitsResponseContent as Schemas_DescribeInstanceTypeLimitsResponseContent,
  DescribeOutboundConnectionsRequest as Schemas_DescribeOutboundConnectionsRequest,
  DescribeOutboundConnectionsResponseContent as Schemas_DescribeOutboundConnectionsResponseContent,
  DescribePackagesRequest as Schemas_DescribePackagesRequest,
  DescribePackagesResponseContent as Schemas_DescribePackagesResponseContent,
  DescribeReservedInstanceOfferingsRequest as Schemas_DescribeReservedInstanceOfferingsRequest,
  DescribeReservedInstanceOfferingsResponseContent as Schemas_DescribeReservedInstanceOfferingsResponseContent,
  DescribeReservedInstancesRequest as Schemas_DescribeReservedInstancesRequest,
  DescribeReservedInstancesResponseContent as Schemas_DescribeReservedInstancesResponseContent,
  DescribeVpcEndpointsRequest as Schemas_DescribeVpcEndpointsRequest,
  DescribeVpcEndpointsResponseContent as Schemas_DescribeVpcEndpointsResponseContent,
  DetachDataSourceRequest as Schemas_DetachDataSourceRequest,
  DetachDataSourceResponseContent as Schemas_DetachDataSourceResponseContent,
  DisabledOperationException as Schemas_DisabledOperationException,
  DissociatePackageRequest as Schemas_DissociatePackageRequest,
  DissociatePackageResponseContent as Schemas_DissociatePackageResponseContent,
  DissociatePackagesRequest as Schemas_DissociatePackagesRequest,
  DissociatePackagesResponseContent as Schemas_DissociatePackagesResponseContent,
  FailoverReplicationRequest as Schemas_FailoverReplicationRequest,
  FailoverReplicationResponseContent as Schemas_FailoverReplicationResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetCapabilityRequest as Schemas_GetCapabilityRequest,
  GetCapabilityResponseContent as Schemas_GetCapabilityResponseContent,
  GetCompatibleVersionsRequest as Schemas_GetCompatibleVersionsRequest,
  GetCompatibleVersionsResponseContent as Schemas_GetCompatibleVersionsResponseContent,
  GetDataSourceRequest as Schemas_GetDataSourceRequest,
  GetDataSourceResponseContent as Schemas_GetDataSourceResponseContent,
  GetDefaultApplicationSettingRequest as Schemas_GetDefaultApplicationSettingRequest,
  GetDefaultApplicationSettingResponseContent as Schemas_GetDefaultApplicationSettingResponseContent,
  GetDirectQueryDataSourceRequest as Schemas_GetDirectQueryDataSourceRequest,
  GetDirectQueryDataSourceResponseContent as Schemas_GetDirectQueryDataSourceResponseContent,
  GetDomainMaintenanceStatusRequest as Schemas_GetDomainMaintenanceStatusRequest,
  GetDomainMaintenanceStatusResponseContent as Schemas_GetDomainMaintenanceStatusResponseContent,
  GetIndexRequest as Schemas_GetIndexRequest,
  GetIndexResponseContent as Schemas_GetIndexResponseContent,
  GetMigrationRequest as Schemas_GetMigrationRequest,
  GetMigrationResponseContent as Schemas_GetMigrationResponseContent,
  GetPackageVersionHistoryRequest as Schemas_GetPackageVersionHistoryRequest,
  GetPackageVersionHistoryResponseContent as Schemas_GetPackageVersionHistoryResponseContent,
  GetUpgradeHistoryRequest as Schemas_GetUpgradeHistoryRequest,
  GetUpgradeHistoryResponseContent as Schemas_GetUpgradeHistoryResponseContent,
  GetUpgradeStatusRequest as Schemas_GetUpgradeStatusRequest,
  GetUpgradeStatusResponseContent as Schemas_GetUpgradeStatusResponseContent,
  InsightFeedbackRequest as Schemas_InsightFeedbackRequest,
  InsightFeedbackResponseContent as Schemas_InsightFeedbackResponseContent,
  InternalException as Schemas_InternalException,
  InvalidPaginationTokenException as Schemas_InvalidPaginationTokenException,
  InvalidTypeException as Schemas_InvalidTypeException,
  LimitExceededException as Schemas_LimitExceededException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListDataSourceAttachmentsRequest as Schemas_ListDataSourceAttachmentsRequest,
  ListDataSourceAttachmentsResponseContent as Schemas_ListDataSourceAttachmentsResponseContent,
  ListDataSourcesRequest as Schemas_ListDataSourcesRequest,
  ListDataSourcesResponseContent as Schemas_ListDataSourcesResponseContent,
  ListDirectQueryDataSourcesRequest as Schemas_ListDirectQueryDataSourcesRequest,
  ListDirectQueryDataSourcesResponseContent as Schemas_ListDirectQueryDataSourcesResponseContent,
  ListDomainMaintenancesRequest as Schemas_ListDomainMaintenancesRequest,
  ListDomainMaintenancesResponseContent as Schemas_ListDomainMaintenancesResponseContent,
  ListDomainNamesRequest as Schemas_ListDomainNamesRequest,
  ListDomainNamesResponseContent as Schemas_ListDomainNamesResponseContent,
  ListDomainsForPackageRequest as Schemas_ListDomainsForPackageRequest,
  ListDomainsForPackageResponseContent as Schemas_ListDomainsForPackageResponseContent,
  ListInsightsRequest as Schemas_ListInsightsRequest,
  ListInsightsResponseContent as Schemas_ListInsightsResponseContent,
  ListInstanceTypeDetailsRequest as Schemas_ListInstanceTypeDetailsRequest,
  ListInstanceTypeDetailsResponseContent as Schemas_ListInstanceTypeDetailsResponseContent,
  ListMigrationsRequest as Schemas_ListMigrationsRequest,
  ListMigrationsResponseContent as Schemas_ListMigrationsResponseContent,
  ListPackagesForDomainRequest as Schemas_ListPackagesForDomainRequest,
  ListPackagesForDomainResponseContent as Schemas_ListPackagesForDomainResponseContent,
  ListScheduledActionsRequest as Schemas_ListScheduledActionsRequest,
  ListScheduledActionsResponseContent as Schemas_ListScheduledActionsResponseContent,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponseContent as Schemas_ListTagsResponseContent,
  ListVersionsRequest as Schemas_ListVersionsRequest,
  ListVersionsResponseContent as Schemas_ListVersionsResponseContent,
  ListVpcEndpointAccessRequest as Schemas_ListVpcEndpointAccessRequest,
  ListVpcEndpointAccessResponseContent as Schemas_ListVpcEndpointAccessResponseContent,
  ListVpcEndpointsForDomainRequest as Schemas_ListVpcEndpointsForDomainRequest,
  ListVpcEndpointsForDomainResponseContent as Schemas_ListVpcEndpointsForDomainResponseContent,
  ListVpcEndpointsRequest as Schemas_ListVpcEndpointsRequest,
  ListVpcEndpointsResponseContent as Schemas_ListVpcEndpointsResponseContent,
  PurchaseReservedInstanceOfferingRequest as Schemas_PurchaseReservedInstanceOfferingRequest,
  PurchaseReservedInstanceOfferingResponseContent as Schemas_PurchaseReservedInstanceOfferingResponseContent,
  PutDefaultApplicationSettingRequest as Schemas_PutDefaultApplicationSettingRequest,
  PutDefaultApplicationSettingResponseContent as Schemas_PutDefaultApplicationSettingResponseContent,
  RegisterCapabilityRequest as Schemas_RegisterCapabilityRequest,
  RegisterCapabilityResponseContent as Schemas_RegisterCapabilityResponseContent,
  RejectInboundConnectionRequest as Schemas_RejectInboundConnectionRequest,
  RejectInboundConnectionResponseContent as Schemas_RejectInboundConnectionResponseContent,
  RemoveReplicationPeerRequest as Schemas_RemoveReplicationPeerRequest,
  RemoveReplicationPeerResponseContent as Schemas_RemoveReplicationPeerResponseContent,
  RemoveTagsRequest as Schemas_RemoveTagsRequest,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeVpcEndpointAccessRequest as Schemas_RevokeVpcEndpointAccessRequest,
  RollbackServiceSoftwareUpdateRequest as Schemas_RollbackServiceSoftwareUpdateRequest,
  RollbackServiceSoftwareUpdateResponseContent as Schemas_RollbackServiceSoftwareUpdateResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SlotNotAvailableException as Schemas_SlotNotAvailableException,
  StartDomainMaintenanceRequest as Schemas_StartDomainMaintenanceRequest,
  StartDomainMaintenanceResponseContent as Schemas_StartDomainMaintenanceResponseContent,
  StartMigrationRequest as Schemas_StartMigrationRequest,
  StartMigrationResponseContent as Schemas_StartMigrationResponseContent,
  StartServiceSoftwareUpdateRequest as Schemas_StartServiceSoftwareUpdateRequest,
  StartServiceSoftwareUpdateResponseContent as Schemas_StartServiceSoftwareUpdateResponseContent,
  SwitchoverReplicationRequest as Schemas_SwitchoverReplicationRequest,
  SwitchoverReplicationResponseContent as Schemas_SwitchoverReplicationResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateDataSourceRequest as Schemas_UpdateDataSourceRequest,
  UpdateDataSourceResponseContent as Schemas_UpdateDataSourceResponseContent,
  UpdateDirectQueryDataSourceRequest as Schemas_UpdateDirectQueryDataSourceRequest,
  UpdateDirectQueryDataSourceResponseContent as Schemas_UpdateDirectQueryDataSourceResponseContent,
  UpdateDomainConfigRequest as Schemas_UpdateDomainConfigRequest,
  UpdateDomainConfigResponseContent as Schemas_UpdateDomainConfigResponseContent,
  UpdateIndexRequest as Schemas_UpdateIndexRequest,
  UpdateIndexResponseContent as Schemas_UpdateIndexResponseContent,
  UpdatePackageRequest as Schemas_UpdatePackageRequest,
  UpdatePackageResponseContent as Schemas_UpdatePackageResponseContent,
  UpdatePackageScopeRequest as Schemas_UpdatePackageScopeRequest,
  UpdatePackageScopeResponseContent as Schemas_UpdatePackageScopeResponseContent,
  UpdateScheduledActionRequest as Schemas_UpdateScheduledActionRequest,
  UpdateScheduledActionResponseContent as Schemas_UpdateScheduledActionResponseContent,
  UpdateVpcEndpointRequest as Schemas_UpdateVpcEndpointRequest,
  UpdateVpcEndpointResponseContent as Schemas_UpdateVpcEndpointResponseContent,
  UpgradeDomainRequest as Schemas_UpgradeDomainRequest,
  UpgradeDomainResponseContent as Schemas_UpgradeDomainResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const openSearchService: AwsServiceDefinition = {
  service: "com.amazonaws.opensearch#AmazonOpenSearchService",
  version: "2021-01-01",
  protocol: "restJson1",
  signingName: "es",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://es.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://es-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aos.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aos.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://es-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es-fips.{region}.api.amazonwebservices.eu",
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

const openSearchErrorDisabledOperationException = {
  name: "DisabledOperationException",
  retryable: null,
  schema: Schemas_DisabledOperationException,
};

const openSearchErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const openSearchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const openSearchErrorBaseException = {
  name: "BaseException",
  retryable: null,
  schema: Schemas_BaseException,
};

const openSearchErrorDependencyFailureException = {
  name: "DependencyFailureException",
  retryable: null,
  schema: Schemas_DependencyFailureException,
};

const openSearchErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const openSearchErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const openSearchErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const openSearchErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const openSearchErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const openSearchErrorInvalidTypeException = {
  name: "InvalidTypeException",
  retryable: null,
  schema: Schemas_InvalidTypeException,
};

const openSearchErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const openSearchErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: Schemas_InvalidPaginationTokenException,
};

const openSearchErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const openSearchErrorSlotNotAvailableException = {
  name: "SlotNotAvailableException",
  retryable: null,
  schema: Schemas_SlotNotAvailableException,
};

const acceptInboundConnectionOperation = () =>
  ({
    name: "AcceptInboundConnection",
    method: "PUT",
    path: "/2021-01-01/opensearch/cc/inboundConnection/:ConnectionId/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptInboundConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_AcceptInboundConnectionRequest,
    output: Schemas_AcceptInboundConnectionResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const addDataSourceOperation = () =>
  ({
    name: "AddDataSource",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/dataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddDataSourceRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AddDataSourceRequest.mapFields(
        FxStruct_pick(["Description", "DataSourceType", "Name"]),
      ),
    },
    input: Schemas_AddDataSourceRequest,
    output: Schemas_AddDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const addDirectQueryDataSourceOperation = () =>
  ({
    name: "AddDirectQueryDataSource",
    method: "POST",
    path: "/2021-01-01/opensearch/directQueryDataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddDirectQueryDataSourceRequest.mapFields(
        FxStruct_pick([
          "Description",
          "DataSourceName",
          "DataSourceType",
          "OpenSearchArns",
          "TagList",
          "DataSourceAccessPolicy",
        ]),
      ),
    },
    input: Schemas_AddDirectQueryDataSourceRequest,
    output: Schemas_AddDirectQueryDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const addReplicationPeerOperation = () =>
  ({
    name: "AddReplicationPeer",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/replication/addPeer",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddReplicationPeerRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AddReplicationPeerRequest.mapFields(
        FxStruct_pick(["PeerDomainArn", "DryRun"]),
      ),
    },
    input: Schemas_AddReplicationPeerRequest,
    output: Schemas_AddReplicationPeerResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/2021-01-01/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddTagsRequest.mapFields(
        FxStruct_pick(["TagList", "ARN"]),
      ),
    },
    input: Schemas_AddTagsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorValidationException,
    ],
  }) as const;

const associatePackageOperation = () =>
  ({
    name: "AssociatePackage",
    method: "POST",
    path: "/2021-01-01/packages/associate/:PackageID/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociatePackageRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageID"]),
      ),
      payload: Schemas_AssociatePackageRequest.mapFields(
        FxStruct_pick([
          "PrerequisitePackageIDList",
          "AssociationConfiguration",
        ]),
      ),
    },
    input: Schemas_AssociatePackageRequest,
    output: Schemas_AssociatePackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const associatePackagesOperation = () =>
  ({
    name: "AssociatePackages",
    method: "POST",
    path: "/2021-01-01/packages/associateMultiple",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociatePackagesRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageList"]),
      ),
    },
    input: Schemas_AssociatePackagesRequest,
    output: Schemas_AssociatePackagesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const attachDataSourceOperation = () =>
  ({
    name: "AttachDataSource",
    method: "POST",
    path: "/2021-01-01/opensearch/application/:id/attachDataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AttachDataSourceRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_AttachDataSourceRequest.mapFields(
        FxStruct_pick([
          "dataSourceArn",
          "workspaceConfiguration",
          "clientToken",
          "workspaceId",
        ]),
      ),
    },
    input: Schemas_AttachDataSourceRequest,
    output: Schemas_AttachDataSourceResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const authorizeVpcEndpointAccessOperation = () =>
  ({
    name: "AuthorizeVpcEndpointAccess",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/authorizeVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AuthorizeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AuthorizeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["Account", "ServiceOptions", "Service"]),
      ),
    },
    input: Schemas_AuthorizeVpcEndpointAccessRequest,
    output: Schemas_AuthorizeVpcEndpointAccessResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const cancelDomainConfigChangeOperation = () =>
  ({
    name: "CancelDomainConfigChange",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/config/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelDomainConfigChangeRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CancelDomainConfigChangeRequest.mapFields(
        FxStruct_pick(["DryRun"]),
      ),
    },
    input: Schemas_CancelDomainConfigChangeRequest,
    output: Schemas_CancelDomainConfigChangeResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const cancelServiceSoftwareUpdateOperation = () =>
  ({
    name: "CancelServiceSoftwareUpdate",
    method: "POST",
    path: "/2021-01-01/opensearch/serviceSoftwareUpdate/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelServiceSoftwareUpdateRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_CancelServiceSoftwareUpdateRequest,
    output: Schemas_CancelServiceSoftwareUpdateResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const compareDomainConfigurationOperation = () =>
  ({
    name: "CompareDomainConfiguration",
    method: "POST",
    path: "/2021-01-01/opensearch/compareDomainConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CompareDomainConfigurationRequest.mapFields(
        FxStruct_pick(["SourceDomainArn", "Categories", "TargetDomainArn"]),
      ),
    },
    input: Schemas_CompareDomainConfigurationRequest,
    output: Schemas_CompareDomainConfigurationResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/2021-01-01/opensearch/application",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "tagList",
          "appConfigs",
          "clientToken",
          "kmsKeyArn",
          "name",
          "dataSources",
          "iamIdentityCenterOptions",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/2021-01-01/opensearch/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDomainRequest.mapFields(
        FxStruct_pick([
          "EngineMode",
          "SnapshotOptions",
          "NodeToNodeEncryptionOptions",
          "DomainEndpointOptions",
          "CognitoOptions",
          "AdvancedOptions",
          "IPAddressType",
          "EBSOptions",
          "TagList",
          "EngineVersion",
          "SoftwareUpdateOptions",
          "DomainName",
          "AutoTuneOptions",
          "LogPublishingOptions",
          "AIMLOptions",
          "VPCOptions",
          "AutomatedSnapshotPauseOptions",
          "UseCase",
          "DeploymentStrategyOptions",
          "AccessPolicies",
          "AdvancedSecurityOptions",
          "IdentityCenterOptions",
          "EncryptionAtRestOptions",
          "OffPeakWindowOptions",
          "ClusterConfig",
        ]),
      ),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorInvalidTypeException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/index",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick(["IndexName", "IndexSchema"]),
      ),
    },
    input: Schemas_CreateIndexRequest,
    output: Schemas_CreateIndexResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createOutboundConnectionOperation = () =>
  ({
    name: "CreateOutboundConnection",
    method: "POST",
    path: "/2021-01-01/opensearch/cc/outboundConnection",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateOutboundConnectionRequest.mapFields(
        FxStruct_pick([
          "LocalDomainInfo",
          "RemoteDomainInfo",
          "ConnectionAlias",
          "ConnectionProperties",
          "ConnectionMode",
        ]),
      ),
    },
    input: Schemas_CreateOutboundConnectionRequest,
    output: Schemas_CreateOutboundConnectionResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createPackageOperation = () =>
  ({
    name: "CreatePackage",
    method: "POST",
    path: "/2021-01-01/packages",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePackageRequest.mapFields(
        FxStruct_pick([
          "EngineVersion",
          "PackageName",
          "PackageType",
          "PackageSource",
          "PackageEncryptionOptions",
          "PackageConfiguration",
          "PackageDescription",
          "PackageVendingOptions",
        ]),
      ),
    },
    input: Schemas_CreatePackageRequest,
    output: Schemas_CreatePackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorInvalidTypeException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createVpcEndpointOperation = () =>
  ({
    name: "CreateVpcEndpoint",
    method: "POST",
    path: "/2021-01-01/opensearch/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcOptions", "ClientToken", "DomainArn"]),
      ),
    },
    input: Schemas_CreateVpcEndpointRequest,
    output: Schemas_CreateVpcEndpointResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/2021-01-01/opensearch/application/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/2021-01-01/opensearch/domain/:DomainName/dataSource/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataSourceRequest.mapFields(
        FxStruct_pick(["DomainName", "Name"]),
      ),
    },
    input: Schemas_DeleteDataSourceRequest,
    output: Schemas_DeleteDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteDirectQueryDataSourceOperation = () =>
  ({
    name: "DeleteDirectQueryDataSource",
    method: "DELETE",
    path: "/2021-01-01/opensearch/directQueryDataSource/:DataSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDirectQueryDataSourceRequest.mapFields(
        FxStruct_pick(["DataSourceName"]),
      ),
    },
    input: Schemas_DeleteDirectQueryDataSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/2021-01-01/opensearch/domain/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: Schemas_DeleteDomainResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteInboundConnectionOperation = () =>
  ({
    name: "DeleteInboundConnection",
    method: "DELETE",
    path: "/2021-01-01/opensearch/cc/inboundConnection/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInboundConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_DeleteInboundConnectionRequest,
    output: Schemas_DeleteInboundConnectionResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "DELETE",
    path: "/2021-01-01/opensearch/domain/:DomainName/index/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIndexRequest.mapFields(
        FxStruct_pick(["IndexName", "DomainName"]),
      ),
    },
    input: Schemas_DeleteIndexRequest,
    output: Schemas_DeleteIndexResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteOutboundConnectionOperation = () =>
  ({
    name: "DeleteOutboundConnection",
    method: "DELETE",
    path: "/2021-01-01/opensearch/cc/outboundConnection/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteOutboundConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_DeleteOutboundConnectionRequest,
    output: Schemas_DeleteOutboundConnectionResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const deletePackageOperation = () =>
  ({
    name: "DeletePackage",
    method: "DELETE",
    path: "/2021-01-01/packages/:PackageID",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePackageRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
    },
    input: Schemas_DeletePackageRequest,
    output: Schemas_DeletePackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const deleteVpcEndpointOperation = () =>
  ({
    name: "DeleteVpcEndpoint",
    method: "DELETE",
    path: "/2021-01-01/opensearch/vpcEndpoints/:VpcEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcEndpointId"]),
      ),
    },
    input: Schemas_DeleteVpcEndpointRequest,
    output: Schemas_DeleteVpcEndpointResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const deregisterCapabilityOperation = () =>
  ({
    name: "DeregisterCapability",
    method: "DELETE",
    path: "/2021-01-01/opensearch/application/:applicationId/capability/deregister/:capabilityName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterCapabilityRequest.mapFields(
        FxStruct_pick(["capabilityName", "applicationId"]),
      ),
    },
    input: Schemas_DeregisterCapabilityRequest,
    output: Schemas_DeregisterCapabilityResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDataSourceAttachmentOperation = () =>
  ({
    name: "DescribeDataSourceAttachment",
    method: "POST",
    path: "/2021-01-01/opensearch/application/:id/describeDataSourceAttachment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDataSourceAttachmentRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_DescribeDataSourceAttachmentRequest.mapFields(
        FxStruct_pick(["dataSourceArn"]),
      ),
    },
    input: Schemas_DescribeDataSourceAttachmentRequest,
    output: Schemas_DescribeDataSourceAttachmentResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainOperation = () =>
  ({
    name: "DescribeDomain",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeDomainRequest,
    output: Schemas_DescribeDomainResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainAutoTunesOperation = () =>
  ({
    name: "DescribeDomainAutoTunes",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/autoTunes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainAutoTunesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_DescribeDomainAutoTunesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeDomainAutoTunesRequest,
    output: Schemas_DescribeDomainAutoTunesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainChangeProgressOperation = () =>
  ({
    name: "DescribeDomainChangeProgress",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/progress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainChangeProgressRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_DescribeDomainChangeProgressRequest.mapFields(
        FxStruct_pick(["ChangeId"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChangeId: "changeid",
        }),
      ),
    },
    input: Schemas_DescribeDomainChangeProgressRequest,
    output: Schemas_DescribeDomainChangeProgressResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainConfigOperation = () =>
  ({
    name: "DescribeDomainConfig",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainConfigRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeDomainConfigRequest,
    output: Schemas_DescribeDomainConfigResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainHealthOperation = () =>
  ({
    name: "DescribeDomainHealth",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/health",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainHealthRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeDomainHealthRequest,
    output: Schemas_DescribeDomainHealthResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainNodesOperation = () =>
  ({
    name: "DescribeDomainNodes",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/nodes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainNodesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeDomainNodesRequest,
    output: Schemas_DescribeDomainNodesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainReplicationOperation = () =>
  ({
    name: "DescribeDomainReplication",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/replication",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainReplicationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeDomainReplicationRequest,
    output: Schemas_DescribeDomainReplicationResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDomainsOperation = () =>
  ({
    name: "DescribeDomains",
    method: "POST",
    path: "/2021-01-01/opensearch/domain-info",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeDomainsRequest.mapFields(
        FxStruct_pick(["DomainNames"]),
      ),
    },
    input: Schemas_DescribeDomainsRequest,
    output: Schemas_DescribeDomainsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeDryRunProgressOperation = () =>
  ({
    name: "DescribeDryRunProgress",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/dryRun",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDryRunProgressRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_DescribeDryRunProgressRequest.mapFields(
        FxStruct_pick(["DryRunId", "LoadDryRunConfig"]),
      ).pipe(
        FxSchema_encodeKeys({
          DryRunId: "dryRunId",
          LoadDryRunConfig: "loadDryRunConfig",
        }),
      ),
    },
    input: Schemas_DescribeDryRunProgressRequest,
    output: Schemas_DescribeDryRunProgressResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeInboundConnectionsOperation = () =>
  ({
    name: "DescribeInboundConnections",
    method: "POST",
    path: "/2021-01-01/opensearch/cc/inboundConnection/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeInboundConnectionsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeInboundConnectionsRequest,
    output: Schemas_DescribeInboundConnectionsResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInvalidPaginationTokenException,
    ],
  }) as const;

const describeInsightDetailsOperation = () =>
  ({
    name: "DescribeInsightDetails",
    method: "POST",
    path: "/2021-01-01/opensearch/insight-details",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeInsightDetailsRequest.mapFields(
        FxStruct_pick(["Entity", "InsightId", "ShowHtmlContent"]),
      ),
    },
    input: Schemas_DescribeInsightDetailsRequest,
    output: Schemas_DescribeInsightDetailsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeInstanceTypeLimitsOperation = () =>
  ({
    name: "DescribeInstanceTypeLimits",
    method: "GET",
    path: "/2021-01-01/opensearch/instanceTypeLimits/:EngineVersion/:InstanceType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInstanceTypeLimitsRequest.mapFields(
        FxStruct_pick(["EngineVersion", "InstanceType"]),
      ),
      query: Schemas_DescribeInstanceTypeLimitsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ).pipe(
        FxSchema_encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: Schemas_DescribeInstanceTypeLimitsRequest,
    output: Schemas_DescribeInstanceTypeLimitsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorInvalidTypeException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeOutboundConnectionsOperation = () =>
  ({
    name: "DescribeOutboundConnections",
    method: "POST",
    path: "/2021-01-01/opensearch/cc/outboundConnection/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeOutboundConnectionsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeOutboundConnectionsRequest,
    output: Schemas_DescribeOutboundConnectionsResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInvalidPaginationTokenException,
    ],
  }) as const;

const describePackagesOperation = () =>
  ({
    name: "DescribePackages",
    method: "POST",
    path: "/2021-01-01/packages/describe",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribePackagesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribePackagesRequest,
    output: Schemas_DescribePackagesResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeReservedInstanceOfferingsOperation = () =>
  ({
    name: "DescribeReservedInstanceOfferings",
    method: "GET",
    path: "/2021-01-01/opensearch/reservedInstanceOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeReservedInstanceOfferingsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "ReservedInstanceOfferingId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ReservedInstanceOfferingId: "offeringId",
        }),
      ),
    },
    input: Schemas_DescribeReservedInstanceOfferingsRequest,
    output: Schemas_DescribeReservedInstanceOfferingsResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeReservedInstancesOperation = () =>
  ({
    name: "DescribeReservedInstances",
    method: "GET",
    path: "/2021-01-01/opensearch/reservedInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeReservedInstancesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ReservedInstanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ReservedInstanceId: "reservationId",
        }),
      ),
    },
    input: Schemas_DescribeReservedInstancesRequest,
    output: Schemas_DescribeReservedInstancesResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const describeVpcEndpointsOperation = () =>
  ({
    name: "DescribeVpcEndpoints",
    method: "POST",
    path: "/2021-01-01/opensearch/vpcEndpoints/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeVpcEndpointsRequest.mapFields(
        FxStruct_pick(["VpcEndpointIds"]),
      ),
    },
    input: Schemas_DescribeVpcEndpointsRequest,
    output: Schemas_DescribeVpcEndpointsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorValidationException,
    ],
  }) as const;

const detachDataSourceOperation = () =>
  ({
    name: "DetachDataSource",
    method: "POST",
    path: "/2021-01-01/opensearch/application/:id/detachDataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetachDataSourceRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_DetachDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceArn"]),
      ),
    },
    input: Schemas_DetachDataSourceRequest,
    output: Schemas_DetachDataSourceResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const dissociatePackageOperation = () =>
  ({
    name: "DissociatePackage",
    method: "POST",
    path: "/2021-01-01/packages/dissociate/:PackageID/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DissociatePackageRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageID"]),
      ),
    },
    input: Schemas_DissociatePackageRequest,
    output: Schemas_DissociatePackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const dissociatePackagesOperation = () =>
  ({
    name: "DissociatePackages",
    method: "POST",
    path: "/2021-01-01/packages/dissociateMultiple",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DissociatePackagesRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageList"]),
      ),
    },
    input: Schemas_DissociatePackagesRequest,
    output: Schemas_DissociatePackagesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const failoverReplicationOperation = () =>
  ({
    name: "FailoverReplication",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/replication/failover",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_FailoverReplicationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_FailoverReplicationRequest.mapFields(
        FxStruct_pick(["AllowDataLoss", "PeerDomainArn"]),
      ),
    },
    input: Schemas_FailoverReplicationRequest,
    output: Schemas_FailoverReplicationResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/2021-01-01/opensearch/application/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getCapabilityOperation = () =>
  ({
    name: "GetCapability",
    method: "GET",
    path: "/2021-01-01/opensearch/application/:applicationId/capability/:capabilityName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCapabilityRequest.mapFields(
        FxStruct_pick(["capabilityName", "applicationId"]),
      ),
    },
    input: Schemas_GetCapabilityRequest,
    output: Schemas_GetCapabilityResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getCompatibleVersionsOperation = () =>
  ({
    name: "GetCompatibleVersions",
    method: "GET",
    path: "/2021-01-01/opensearch/compatibleVersions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetCompatibleVersionsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ).pipe(
        FxSchema_encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: Schemas_GetCompatibleVersionsRequest,
    output: Schemas_GetCompatibleVersionsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/dataSource/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSourceRequest.mapFields(
        FxStruct_pick(["DomainName", "Name"]),
      ),
    },
    input: Schemas_GetDataSourceRequest,
    output: Schemas_GetDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getDefaultApplicationSettingOperation = () =>
  ({
    name: "GetDefaultApplicationSetting",
    method: "GET",
    path: "/2021-01-01/opensearch/defaultApplicationSetting",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDefaultApplicationSettingRequest,
    output: Schemas_GetDefaultApplicationSettingResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getDirectQueryDataSourceOperation = () =>
  ({
    name: "GetDirectQueryDataSource",
    method: "GET",
    path: "/2021-01-01/opensearch/directQueryDataSource/:DataSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDirectQueryDataSourceRequest.mapFields(
        FxStruct_pick(["DataSourceName"]),
      ),
    },
    input: Schemas_GetDirectQueryDataSourceRequest,
    output: Schemas_GetDirectQueryDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getDomainMaintenanceStatusOperation = () =>
  ({
    name: "GetDomainMaintenanceStatus",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/domainMaintenance",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainMaintenanceStatusRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_GetDomainMaintenanceStatusRequest.mapFields(
        FxStruct_pick(["MaintenanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          MaintenanceId: "maintenanceId",
        }),
      ),
    },
    input: Schemas_GetDomainMaintenanceStatusRequest,
    output: Schemas_GetDomainMaintenanceStatusResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getIndexOperation = () =>
  ({
    name: "GetIndex",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/index/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIndexRequest.mapFields(
        FxStruct_pick(["IndexName", "DomainName"]),
      ),
    },
    input: Schemas_GetIndexRequest,
    output: Schemas_GetIndexResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getMigrationOperation = () =>
  ({
    name: "GetMigration",
    method: "GET",
    path: "/2021-01-01/opensearch/app-migrations/:migrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMigrationRequest.mapFields(
        FxStruct_pick(["migrationId"]),
      ),
    },
    input: Schemas_GetMigrationRequest,
    output: Schemas_GetMigrationResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getPackageVersionHistoryOperation = () =>
  ({
    name: "GetPackageVersionHistory",
    method: "GET",
    path: "/2021-01-01/packages/:PackageID/history",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPackageVersionHistoryRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
      query: Schemas_GetPackageVersionHistoryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetPackageVersionHistoryRequest,
    output: Schemas_GetPackageVersionHistoryResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getUpgradeHistoryOperation = () =>
  ({
    name: "GetUpgradeHistory",
    method: "GET",
    path: "/2021-01-01/opensearch/upgradeDomain/:DomainName/history",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUpgradeHistoryRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_GetUpgradeHistoryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetUpgradeHistoryRequest,
    output: Schemas_GetUpgradeHistoryResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getUpgradeStatusOperation = () =>
  ({
    name: "GetUpgradeStatus",
    method: "GET",
    path: "/2021-01-01/opensearch/upgradeDomain/:DomainName/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUpgradeStatusRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_GetUpgradeStatusRequest,
    output: Schemas_GetUpgradeStatusResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const insightFeedbackOperation = () =>
  ({
    name: "InsightFeedback",
    method: "POST",
    path: "/2021-01-01/opensearch/insight-feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_InsightFeedbackRequest.mapFields(
        FxStruct_pick(["Entity", "InsightId", "Thumbs", "FeedbackText"]),
      ),
    },
    input: Schemas_InsightFeedbackRequest,
    output: Schemas_InsightFeedbackResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/2021-01-01/opensearch/list-applications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "statuses"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listDataSourceAttachmentsOperation = () =>
  ({
    name: "ListDataSourceAttachments",
    method: "POST",
    path: "/2021-01-01/opensearch/application/:id/listDataSourceAttachments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourceAttachmentsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_ListDataSourceAttachmentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataSourceAttachmentsRequest,
    output: Schemas_ListDataSourceAttachmentsResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/dataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourcesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_ListDataSourcesRequest,
    output: Schemas_ListDataSourcesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listDirectQueryDataSourcesOperation = () =>
  ({
    name: "ListDirectQueryDataSources",
    method: "GET",
    path: "/2021-01-01/opensearch/directQueryDataSource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDirectQueryDataSourcesRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nexttoken",
        }),
      ),
    },
    input: Schemas_ListDirectQueryDataSourcesRequest,
    output: Schemas_ListDirectQueryDataSourcesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listDomainMaintenancesOperation = () =>
  ({
    name: "ListDomainMaintenances",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/domainMaintenances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainMaintenancesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListDomainMaintenancesRequest.mapFields(
        FxStruct_pick(["Status", "Action", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          Action: "action",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDomainMaintenancesRequest,
    output: Schemas_ListDomainMaintenancesResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listDomainNamesOperation = () =>
  ({
    name: "ListDomainNames",
    method: "GET",
    path: "/2021-01-01/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainNamesRequest.mapFields(
        FxStruct_pick(["EngineType"]),
      ).pipe(
        FxSchema_encodeKeys({
          EngineType: "engineType",
        }),
      ),
    },
    input: Schemas_ListDomainNamesRequest,
    output: Schemas_ListDomainNamesResponseContent,
    errors: [openSearchErrorBaseException, openSearchErrorValidationException],
  }) as const;

const listDomainsForPackageOperation = () =>
  ({
    name: "ListDomainsForPackage",
    method: "GET",
    path: "/2021-01-01/packages/:PackageID/domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainsForPackageRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
      query: Schemas_ListDomainsForPackageRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDomainsForPackageRequest,
    output: Schemas_ListDomainsForPackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listInsightsOperation = () =>
  ({
    name: "ListInsights",
    method: "POST",
    path: "/2021-01-01/opensearch/insights",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListInsightsRequest.mapFields(
        FxStruct_pick([
          "Entity",
          "TimeRange",
          "NextToken",
          "MaxResults",
          "SortOrder",
        ]),
      ),
    },
    input: Schemas_ListInsightsRequest,
    output: Schemas_ListInsightsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listInstanceTypeDetailsOperation = () =>
  ({
    name: "ListInstanceTypeDetails",
    method: "GET",
    path: "/2021-01-01/opensearch/instanceTypeDetails/:EngineVersion",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInstanceTypeDetailsRequest.mapFields(
        FxStruct_pick(["EngineVersion"]),
      ),
      query: Schemas_ListInstanceTypeDetailsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "DomainName",
          "RetrieveAZs",
          "MaxResults",
          "InstanceType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          DomainName: "domainName",
          RetrieveAZs: "retrieveAZs",
          MaxResults: "maxResults",
          InstanceType: "instanceType",
        }),
      ),
    },
    input: Schemas_ListInstanceTypeDetailsRequest,
    output: Schemas_ListInstanceTypeDetailsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listMigrationsOperation = () =>
  ({
    name: "ListMigrations",
    method: "GET",
    path: "/2021-01-01/opensearch/app-migrations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMigrationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "applicationId", "status"]),
      ),
    },
    input: Schemas_ListMigrationsRequest,
    output: Schemas_ListMigrationsResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listPackagesForDomainOperation = () =>
  ({
    name: "ListPackagesForDomain",
    method: "GET",
    path: "/2021-01-01/domain/:DomainName/packages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPackagesForDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListPackagesForDomainRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPackagesForDomainRequest,
    output: Schemas_ListPackagesForDomainResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listScheduledActionsOperation = () =>
  ({
    name: "ListScheduledActions",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/scheduledActions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListScheduledActionsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListScheduledActionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListScheduledActionsRequest,
    output: Schemas_ListScheduledActionsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorInvalidPaginationTokenException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/2021-01-01/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsRequest.mapFields(FxStruct_pick(["ARN"])).pipe(
        FxSchema_encodeKeys({
          ARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listVersionsOperation = () =>
  ({
    name: "ListVersions",
    method: "GET",
    path: "/2021-01-01/opensearch/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListVersionsRequest,
    output: Schemas_ListVersionsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listVpcEndpointAccessOperation = () =>
  ({
    name: "ListVpcEndpointAccess",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/listVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointAccessRequest,
    output: Schemas_ListVpcEndpointAccessResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const listVpcEndpointsOperation = () =>
  ({
    name: "ListVpcEndpoints",
    method: "GET",
    path: "/2021-01-01/opensearch/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVpcEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointsRequest,
    output: Schemas_ListVpcEndpointsResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
    ],
  }) as const;

const listVpcEndpointsForDomainOperation = () =>
  ({
    name: "ListVpcEndpointsForDomain",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVpcEndpointsForDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListVpcEndpointsForDomainRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointsForDomainRequest,
    output: Schemas_ListVpcEndpointsForDomainResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const purchaseReservedInstanceOfferingOperation = () =>
  ({
    name: "PurchaseReservedInstanceOffering",
    method: "POST",
    path: "/2021-01-01/opensearch/purchaseReservedInstanceOffering",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PurchaseReservedInstanceOfferingRequest.mapFields(
        FxStruct_pick([
          "InstanceCount",
          "ReservationName",
          "ReservedInstanceOfferingId",
        ]),
      ),
    },
    input: Schemas_PurchaseReservedInstanceOfferingRequest,
    output: Schemas_PurchaseReservedInstanceOfferingResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const putDefaultApplicationSettingOperation = () =>
  ({
    name: "PutDefaultApplicationSetting",
    method: "PUT",
    path: "/2021-01-01/opensearch/defaultApplicationSetting",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutDefaultApplicationSettingRequest.mapFields(
        FxStruct_pick(["applicationArn", "setAsDefault"]),
      ),
    },
    input: Schemas_PutDefaultApplicationSettingRequest,
    output: Schemas_PutDefaultApplicationSettingResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const registerCapabilityOperation = () =>
  ({
    name: "RegisterCapability",
    method: "POST",
    path: "/2021-01-01/opensearch/application/:applicationId/capability/register",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterCapabilityRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_RegisterCapabilityRequest.mapFields(
        FxStruct_pick(["capabilityName", "capabilityConfig"]),
      ),
    },
    input: Schemas_RegisterCapabilityRequest,
    output: Schemas_RegisterCapabilityResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorServiceQuotaExceededException,
      openSearchErrorValidationException,
    ],
  }) as const;

const rejectInboundConnectionOperation = () =>
  ({
    name: "RejectInboundConnection",
    method: "PUT",
    path: "/2021-01-01/opensearch/cc/inboundConnection/:ConnectionId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectInboundConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_RejectInboundConnectionRequest,
    output: Schemas_RejectInboundConnectionResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorResourceNotFoundException,
    ],
  }) as const;

const removeReplicationPeerOperation = () =>
  ({
    name: "RemoveReplicationPeer",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/replication/removePeer",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveReplicationPeerRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_RemoveReplicationPeerRequest.mapFields(
        FxStruct_pick(["PeerDomainArn"]),
      ),
    },
    input: Schemas_RemoveReplicationPeerRequest,
    output: Schemas_RemoveReplicationPeerResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const removeTagsOperation = () =>
  ({
    name: "RemoveTags",
    method: "POST",
    path: "/2021-01-01/tags-removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RemoveTagsRequest.mapFields(
        FxStruct_pick(["ARN", "TagKeys"]),
      ),
    },
    input: Schemas_RemoveTagsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorValidationException,
    ],
  }) as const;

const revokeVpcEndpointAccessOperation = () =>
  ({
    name: "RevokeVpcEndpointAccess",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/revokeVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_RevokeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["Account", "ServiceOptions", "Service"]),
      ),
    },
    input: Schemas_RevokeVpcEndpointAccessRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const rollbackServiceSoftwareUpdateOperation = () =>
  ({
    name: "RollbackServiceSoftwareUpdate",
    method: "POST",
    path: "/2021-01-01/opensearch/serviceSoftwareUpdate/rollback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RollbackServiceSoftwareUpdateRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_RollbackServiceSoftwareUpdateRequest,
    output: Schemas_RollbackServiceSoftwareUpdateResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const startDomainMaintenanceOperation = () =>
  ({
    name: "StartDomainMaintenance",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/domainMaintenance",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDomainMaintenanceRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_StartDomainMaintenanceRequest.mapFields(
        FxStruct_pick(["Action", "NodeId"]),
      ),
    },
    input: Schemas_StartDomainMaintenanceRequest,
    output: Schemas_StartDomainMaintenanceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const startMigrationOperation = () =>
  ({
    name: "StartMigration",
    method: "POST",
    path: "/2021-01-01/opensearch/app-migrations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMigrationRequest.mapFields(
        FxStruct_pick(["clientToken", "migrationOptions", "applicationId"]),
      ),
    },
    input: Schemas_StartMigrationRequest,
    output: Schemas_StartMigrationResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const startServiceSoftwareUpdateOperation = () =>
  ({
    name: "StartServiceSoftwareUpdate",
    method: "POST",
    path: "/2021-01-01/opensearch/serviceSoftwareUpdate/start",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartServiceSoftwareUpdateRequest.mapFields(
        FxStruct_pick(["ScheduleAt", "DomainName", "DesiredStartTime"]),
      ),
    },
    input: Schemas_StartServiceSoftwareUpdateRequest,
    output: Schemas_StartServiceSoftwareUpdateResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const switchoverReplicationOperation = () =>
  ({
    name: "SwitchoverReplication",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/replication/switchover",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SwitchoverReplicationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_SwitchoverReplicationRequest.mapFields(
        FxStruct_pick(["PeerDomainArn"]),
      ),
    },
    input: Schemas_SwitchoverReplicationRequest,
    output: Schemas_SwitchoverReplicationResponseContent,
    errors: [
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PUT",
    path: "/2021-01-01/opensearch/application/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "appConfigs",
          "dataSources",
          "iamIdentityCenterOptions",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "PUT",
    path: "/2021-01-01/opensearch/domain/:DomainName/dataSource/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick(["DomainName", "Name"]),
      ),
      payload: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick(["Status", "Description", "DataSourceType"]),
      ),
    },
    input: Schemas_UpdateDataSourceRequest,
    output: Schemas_UpdateDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateDirectQueryDataSourceOperation = () =>
  ({
    name: "UpdateDirectQueryDataSource",
    method: "PUT",
    path: "/2021-01-01/opensearch/directQueryDataSource/:DataSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDirectQueryDataSourceRequest.mapFields(
        FxStruct_pick(["DataSourceName"]),
      ),
      payload: Schemas_UpdateDirectQueryDataSourceRequest.mapFields(
        FxStruct_pick([
          "Description",
          "DataSourceType",
          "OpenSearchArns",
          "DataSourceAccessPolicy",
        ]),
      ),
    },
    input: Schemas_UpdateDirectQueryDataSourceRequest,
    output: Schemas_UpdateDirectQueryDataSourceResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateDomainConfigOperation = () =>
  ({
    name: "UpdateDomainConfig",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainConfigRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_UpdateDomainConfigRequest.mapFields(
        FxStruct_pick([
          "DryRunMode",
          "EngineMode",
          "DryRun",
          "SnapshotOptions",
          "NodeToNodeEncryptionOptions",
          "AcceptedWarnings",
          "DomainEndpointOptions",
          "CognitoOptions",
          "AdvancedOptions",
          "IPAddressType",
          "EBSOptions",
          "SoftwareUpdateOptions",
          "AutoTuneOptions",
          "LogPublishingOptions",
          "AIMLOptions",
          "VPCOptions",
          "AutomatedSnapshotPauseOptions",
          "UseCase",
          "DeploymentStrategyOptions",
          "AccessPolicies",
          "AdvancedSecurityOptions",
          "IdentityCenterOptions",
          "EncryptionAtRestOptions",
          "OffPeakWindowOptions",
          "ClusterConfig",
        ]),
      ),
    },
    input: Schemas_UpdateDomainConfigRequest,
    output: Schemas_UpdateDomainConfigResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorInvalidTypeException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateIndexOperation = () =>
  ({
    name: "UpdateIndex",
    method: "PUT",
    path: "/2021-01-01/opensearch/domain/:DomainName/index/:IndexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIndexRequest.mapFields(
        FxStruct_pick(["IndexName", "DomainName"]),
      ),
      payload: Schemas_UpdateIndexRequest.mapFields(
        FxStruct_pick(["IndexSchema"]),
      ),
    },
    input: Schemas_UpdateIndexRequest,
    output: Schemas_UpdateIndexResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updatePackageOperation = () =>
  ({
    name: "UpdatePackage",
    method: "POST",
    path: "/2021-01-01/packages/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePackageRequest.mapFields(
        FxStruct_pick([
          "CommitMessage",
          "PackageSource",
          "PackageEncryptionOptions",
          "PackageID",
          "PackageConfiguration",
          "PackageDescription",
        ]),
      ),
    },
    input: Schemas_UpdatePackageRequest,
    output: Schemas_UpdatePackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updatePackageScopeOperation = () =>
  ({
    name: "UpdatePackageScope",
    method: "POST",
    path: "/2021-01-01/packages/updateScope",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePackageScopeRequest.mapFields(
        FxStruct_pick(["PackageUserList", "PackageID", "Operation"]),
      ),
    },
    input: Schemas_UpdatePackageScopeRequest,
    output: Schemas_UpdatePackageScopeResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateScheduledActionOperation = () =>
  ({
    name: "UpdateScheduledAction",
    method: "PUT",
    path: "/2021-01-01/opensearch/domain/:DomainName/scheduledAction/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateScheduledActionRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_UpdateScheduledActionRequest.mapFields(
        FxStruct_pick([
          "ActionID",
          "ActionType",
          "ScheduleAt",
          "DesiredStartTime",
        ]),
      ),
    },
    input: Schemas_UpdateScheduledActionRequest,
    output: Schemas_UpdateScheduledActionResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorSlotNotAvailableException,
      openSearchErrorValidationException,
    ],
  }) as const;

const updateVpcEndpointOperation = () =>
  ({
    name: "UpdateVpcEndpoint",
    method: "POST",
    path: "/2021-01-01/opensearch/vpcEndpoints/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcOptions", "VpcEndpointId"]),
      ),
    },
    input: Schemas_UpdateVpcEndpointRequest,
    output: Schemas_UpdateVpcEndpointResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const upgradeDomainOperation = () =>
  ({
    name: "UpgradeDomain",
    method: "POST",
    path: "/2021-01-01/opensearch/upgradeDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpgradeDomainRequest.mapFields(
        FxStruct_pick([
          "TargetVersion",
          "PerformCheckOnly",
          "AdvancedOptions",
          "DomainName",
        ]),
      ),
    },
    input: Schemas_UpgradeDomainRequest,
    output: Schemas_UpgradeDomainResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceAlreadyExistsException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

/** Allows the destination Amazon OpenSearch Service domain owner to accept an inbound cross-cluster search connection request. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeAcceptInboundConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(acceptInboundConnectionOperation()),
  );

/** Creates a new direct-query data source to the specified domain. For more information, see Creating Amazon OpenSearch Service data source integrations with Amazon S3. */
export const makeAddDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addDataSourceOperation()),
  );

/** Adds a new data source in Amazon OpenSearch Service so that you can perform direct queries on external data. */
export const makeAddDirectQueryDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addDirectQueryDataSourceOperation()),
  );

/** Starts replicating a domain to a peer domain in another AWS Region. A domain can have one peer. The domain you call becomes the primary and the peer becomes the secondary, which receives a copy of the primary's indexes and serves read requests. */
export const makeAddReplicationPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addReplicationPeerOperation()),
  );

/** Attaches tags to an existing Amazon OpenSearch Service domain, data source, or application. Success means AWS accepted the request. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addTagsOperation()),
  );

/** Associates a package with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeAssociatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(associatePackageOperation()),
  );

/** Operation in the Amazon OpenSearch Service API for associating multiple packages with a domain simultaneously. */
export const makeAssociatePackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(associatePackagesOperation()),
  );

/** Attaches a data source to an OpenSearch application. The data source must be an Amazon OpenSearch Service domain. If both the application and the data source are active, the attachment completes immediately with a status of ATTACHED. Otherwise, the operation returns PENDING and completes the attachment automatically once both become active. If the attachment cannot be completed, its status becomes FAILED. This operation is idempotent: If the data source is already attached or pending, the operation returns the existing attachment. */
export const makeAttachDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(attachDataSourceOperation()),
  );

/** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeAuthorizeVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(authorizeVpcEndpointAccessOperation()),
  );

/** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
export const makeCancelDomainConfigChange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(cancelDomainConfigChangeOperation()),
  );

/** Cancels a scheduled service software update for an Amazon OpenSearch Service domain. You can only perform this operation before the AutomatedUpdateDate and when the domain's UpdateStatus is PENDING_UPDATE. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeCancelServiceSoftwareUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      cancelServiceSoftwareUpdateOperation(),
    ),
  );

/** Compares the metadata of two domains and reports where they differ. Use this operation to check that a secondary domain is configured consistently with its primary before you rely on it, because replication copies index data but does not copy domain metadata such as index templates, ingest pipelines, or security roles. */
export const makeCompareDomainConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(compareDomainConfigurationOperation()),
  );

/** Creates an OpenSearch UI application. For more information, see Using the OpenSearch user interface in Amazon OpenSearch Service. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createApplicationOperation()),
  );

/** Creates an Amazon OpenSearch Service domain. For more information, see Creating and managing Amazon OpenSearch Service domains. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createDomainOperation()),
  );

/** Creates an OpenSearch index with optional automatic semantic enrichment for specified text fields. Automatic semantic enrichment enables semantic search capabilities without requiring machine learning expertise, improving search relevance by up to 20% by understanding search intent and contextual meaning beyond keyword matching. The semantic enrichment process has zero impact on search latency as sparse encodings are stored directly within the index during indexing. For more information, see Automatic semantic enrichment. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createIndexOperation()),
  );

/** Creates a new cross-cluster search connection from a source Amazon OpenSearch Service domain to a destination domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeCreateOutboundConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createOutboundConnectionOperation()),
  );

/** Creates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeCreatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createPackageOperation()),
  );

/** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
export const makeCreateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createVpcEndpointOperation()),
  );

/** Deletes a specified OpenSearch application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteApplicationOperation()),
  );

/** Deletes a direct-query data source. For more information, see Deleting an Amazon OpenSearch Service data source with Amazon S3. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteDataSourceOperation()),
  );

/** Deletes a previously configured direct query data source from Amazon OpenSearch Service. Success means AWS accepted the request. */
export const makeDeleteDirectQueryDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      deleteDirectQueryDataSourceOperation(),
    ),
  );

/** Deletes an Amazon OpenSearch Service domain and all of its data. You can't recover a domain after you delete it. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteDomainOperation()),
  );

/** Allows the destination Amazon OpenSearch Service domain owner to delete an existing inbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeDeleteInboundConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteInboundConnectionOperation()),
  );

/** Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteIndexOperation()),
  );

/** Allows the source Amazon OpenSearch Service domain owner to delete an existing outbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeDeleteOutboundConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteOutboundConnectionOperation()),
  );

/** Deletes an Amazon OpenSearch Service package. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeDeletePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deletePackageOperation()),
  );

/** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeDeleteVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteVpcEndpointOperation()),
  );

/** Deregisters a capability from an OpenSearch UI application. This operation removes the capability and its associated configuration. */
export const makeDeregisterCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deregisterCapabilityOperation()),
  );

/** Returns the current status and details of a specific data source attachment for an OpenSearch application. Throws a ResourceNotFoundException if no attachment record exists for the specified application and data source combination. */
export const makeDescribeDataSourceAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeDataSourceAttachmentOperation(),
    ),
  );

/** Describes the domain configuration for the specified Amazon OpenSearch Service domain, including the domain ID, domain service endpoint, and domain ARN. */
export const makeDescribeDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainOperation()),
  );

/** Returns the list of optimizations that Auto-Tune has made to an Amazon OpenSearch Service domain. For more information, see Auto-Tune for Amazon OpenSearch Service. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
export const makeDescribeDomainAutoTunes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainAutoTunesOperation()),
  );

/** Returns information about the current blue/green deployment happening on an Amazon OpenSearch Service domain. For more information, see Making configuration changes in Amazon OpenSearch Service. */
export const makeDescribeDomainChangeProgress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeDomainChangeProgressOperation(),
    ),
  );

/** Returns the configuration of an Amazon OpenSearch Service domain. */
export const makeDescribeDomainConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainConfigOperation()),
  );

/** Returns information about domain and node health, the standby Availability Zone, number of nodes per Availability Zone, and shard count per node. */
export const makeDescribeDomainHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainHealthOperation()),
  );

/** Returns information about domain and nodes, including data nodes, master nodes, ultrawarm nodes, Availability Zone(s), standby nodes, node configurations, and node states. */
export const makeDescribeDomainNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainNodesOperation()),
  );

/** Describes the replication arrangement that a domain participates in, including the domain's role and the state of its relationship with each peer. */
export const makeDescribeDomainReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainReplicationOperation()),
  );

/** Returns domain configuration information about the specified Amazon OpenSearch Service domains. */
export const makeDescribeDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainsOperation()),
  );

/** Describes the progress of a pre-update dry run analysis on an Amazon OpenSearch Service domain. For more information, see Determining whether a change will cause a blue/green deployment. */
export const makeDescribeDryRunProgress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDryRunProgressOperation()),
  );

/** Lists all the inbound cross-cluster search connections for a destination (remote) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeInboundConnectionsPages to read subsequent pages. */
export const makeDescribeInboundConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInboundConnectionsOperation()),
  );

/** Describes the details of an existing insight for an Amazon OpenSearch Service domain. Returns detailed fields associated with the specified insight, such as text descriptions and metric data. */
export const makeDescribeInsightDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInsightDetailsOperation()),
  );

/** Describes the instance count, storage, and master node limits for a given OpenSearch or Elasticsearch version and instance type. */
export const makeDescribeInstanceTypeLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInstanceTypeLimitsOperation()),
  );

/** Lists all the outbound cross-cluster connections for a local (source) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeOutboundConnectionsPages to read subsequent pages. */
export const makeDescribeOutboundConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeOutboundConnectionsOperation(),
    ),
  );

/** Describes all packages available to OpenSearch Service. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use describePackagesPages to read subsequent pages. */
export const makeDescribePackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describePackagesOperation()),
  );

/** Describes the available Amazon OpenSearch Service Reserved Instance offerings for a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstanceOfferingsPages to read subsequent pages. */
export const makeDescribeReservedInstanceOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeReservedInstanceOfferingsOperation(),
    ),
  );

/** Describes the Amazon OpenSearch Service instances that you have reserved in a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstancesPages to read subsequent pages. */
export const makeDescribeReservedInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeReservedInstancesOperation()),
  );

/** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
export const makeDescribeVpcEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeVpcEndpointsOperation()),
  );

/** Removes a data source from an OpenSearch application. The application must be in the ACTIVE state. This operation removes the data source saved object from the application and deletes the attachment record. Throws a ConflictException if the specified data source has a PENDING attachment, and a ResourceNotFoundException if the data source is not currently attached to the application. */
export const makeDetachDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(detachDataSourceOperation()),
  );

/** Removes a package from the specified Amazon OpenSearch Service domain. The package can't be in use with any OpenSearch index for the dissociation to succeed. The package is still available in OpenSearch Service for association later. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeDissociatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(dissociatePackageOperation()),
  );

/** Dissociates multiple packages from a domain simultaneously. */
export const makeDissociatePackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(dissociatePackagesOperation()),
  );

/** Promotes a secondary domain to primary without coordinating with the current primary. Use this operation when the primary is unreachable and you cannot wait for it to recover. */
export const makeFailoverReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(failoverReplicationOperation()),
  );

/** Retrieves the configuration and status of an existing OpenSearch application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getApplicationOperation()),
  );

/** Retrieves information about a registered capability for an OpenSearch UI application, including its configuration and current status. */
export const makeGetCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getCapabilityOperation()),
  );

/** Returns a map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to. */
export const makeGetCompatibleVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getCompatibleVersionsOperation()),
  );

/** Retrieves information about a direct query data source. */
export const makeGetDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDataSourceOperation()),
  );

/** Gets the ARN of the current default application. */
export const makeGetDefaultApplicationSetting = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      getDefaultApplicationSettingOperation(),
    ),
  );

/** Returns detailed configuration information for a specific direct query data source in Amazon OpenSearch Service. */
export const makeGetDirectQueryDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDirectQueryDataSourceOperation()),
  );

/** The status of the maintenance action. */
export const makeGetDomainMaintenanceStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDomainMaintenanceStatusOperation()),
  );

/** Retrieves information about an OpenSearch index including its schema and semantic enrichment configuration. Use this operation to view the current index structure and semantic search settings. */
export const makeGetIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getIndexOperation()),
  );

/** Retrieves the current status and progress of a migration job, including the number of exported and imported objects and error details if the migration failed. */
export const makeGetMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getMigrationOperation()),
  );

/** Returns a list of Amazon OpenSearch Service package versions, along with their creation time, commit message, and plugin properties (if the package is a zip plugin package). For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
export const makeGetPackageVersionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getPackageVersionHistoryOperation()),
  );

/** Retrieves the complete history of the last 10 upgrades performed on an Amazon OpenSearch Service domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
export const makeGetUpgradeHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getUpgradeHistoryOperation()),
  );

/** Returns the most recent status of the last upgrade or upgrade eligibility check performed on an Amazon OpenSearch Service domain. */
export const makeGetUpgradeStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getUpgradeStatusOperation()),
  );

/** Submits feedback for an existing insight in an Amazon OpenSearch Service domain. Allows users to provide a thumbs up or thumbs down rating and optional text feedback for a specific insight. */
export const makeInsightFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(insightFeedbackOperation()),
  );

/** Lists all OpenSearch applications under your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listApplicationsOperation()),
  );

/** Returns a paginated list of all data source attachments for an OpenSearch application, including attachments in all states (PENDING, ATTACHED, and FAILED). */
export const makeListDataSourceAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDataSourceAttachmentsOperation()),
  );

/** Lists direct-query data sources for a specific domain. For more information, see For more information, see Working with Amazon OpenSearch Service direct queries with Amazon S3. */
export const makeListDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDataSourcesOperation()),
  );

/** Lists an inventory of all the direct query data sources that you have configured within Amazon OpenSearch Service. */
export const makeListDirectQueryDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDirectQueryDataSourcesOperation()),
  );

/** A list of maintenance actions for the domain. This call returns one page. Use listDomainMaintenancesPages to read subsequent pages. */
export const makeListDomainMaintenances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainMaintenancesOperation()),
  );

/** Returns the names of all Amazon OpenSearch Service domains owned by the current user in the active Region. */
export const makeListDomainNames = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainNamesOperation()),
  );

/** Lists all Amazon OpenSearch Service domains associated with a given package. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
export const makeListDomainsForPackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainsForPackageOperation()),
  );

/** Lists insights for an Amazon OpenSearch Service domain or Amazon Web Services account. Returns a paginated list of insights based on the specified entity, filters, time range, and sort order. */
export const makeListInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listInsightsOperation()),
  );

/** Lists all instance types and available features for a given OpenSearch or Elasticsearch version. This call returns one page. Use listInstanceTypeDetailsPages to read subsequent pages. */
export const makeListInstanceTypeDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listInstanceTypeDetailsOperation()),
  );

/** Lists migration jobs for an Amazon OpenSearch Service application. You can filter results by migration status. Use pagination to ensure that the operation returns quickly and successfully. */
export const makeListMigrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listMigrationsOperation()),
  );

/** Lists all packages associated with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
export const makeListPackagesForDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listPackagesForDomainOperation()),
  );

/** Retrieves a list of configuration changes that are scheduled for a domain. These changes can be service software updates or blue/green Auto-Tune enhancements. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
export const makeListScheduledActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listScheduledActionsOperation()),
  );

/** Returns all resource tags for an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listTagsOperation()),
  );

/** Lists all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports. This call returns one page. Use listVersionsPages to read subsequent pages. */
export const makeListVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVersionsOperation()),
  );

/** Retrieves information about each Amazon Web Services principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeListVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointAccessOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current Amazon Web Services account and Region. */
export const makeListVpcEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointsOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
export const makeListVpcEndpointsForDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointsForDomainOperation()),
  );

/** Allows you to purchase Amazon OpenSearch Service Reserved Instances. */
export const makePurchaseReservedInstanceOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      purchaseReservedInstanceOfferingOperation(),
    ),
  );

/** Sets the default application to the application with the specified ARN. */
export const makePutDefaultApplicationSetting = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      putDefaultApplicationSettingOperation(),
    ),
  );

/** Registers a capability for an OpenSearch UI application. Use this operation to enable specific capabilities, such as AI features, for a given application. The capability configuration defines the type and settings of the capability to register. For more information about the AI features, see Agentic AI for OpenSearch UI. */
export const makeRegisterCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(registerCapabilityOperation()),
  );

/** Allows the remote Amazon OpenSearch Service domain owner to reject an inbound cross-cluster connection request. */
export const makeRejectInboundConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(rejectInboundConnectionOperation()),
  );

/** Stops replicating a domain to its peer. Replication ends for both domains, and each domain keeps the data it holds at that point. Neither domain is deleted. */
export const makeRemoveReplicationPeer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(removeReplicationPeerOperation()),
  );

/** Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(removeTagsOperation()),
  );

/** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
export const makeRevokeVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(revokeVpcEndpointAccessOperation()),
  );

/** Rolls back a service software update for a domain to the previous version. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeRollbackServiceSoftwareUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      rollbackServiceSoftwareUpdateOperation(),
    ),
  );

/** Starts the node maintenance process on the data node. These processes can include a node reboot, an Opensearch or Elasticsearch process restart, or a Dashboard or Kibana restart. */
export const makeStartDomainMaintenance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startDomainMaintenanceOperation()),
  );

/** Initiates a migration job to migrate saved objects from a data source to an Amazon OpenSearch Service application workspace. Saved objects include dashboards, visualizations, index patterns, and searches. You can specify export filters to control the scope of the migration and a conflict resolution strategy for handling existing objects in the target workspace. */
export const makeStartMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startMigrationOperation()),
  );

/** Schedules a service software update for an Amazon OpenSearch Service domain. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeStartServiceSoftwareUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startServiceSoftwareUpdateOperation()),
  );

/** Promotes a secondary domain to primary, coordinating with the current primary so that no writes are lost. Use this operation for planned role changes, such as testing your recovery procedure or moving write traffic to another Region. */
export const makeSwitchoverReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(switchoverReplicationOperation()),
  );

/** Updates the configuration and settings of an existing OpenSearch application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateApplicationOperation()),
  );

/** Updates a direct-query data source. For more information, see Working with Amazon OpenSearch Service data source integrations with Amazon S3. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateDataSourceOperation()),
  );

/** Updates the configuration or properties of an existing direct query data source in Amazon OpenSearch Service. */
export const makeUpdateDirectQueryDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      updateDirectQueryDataSourceOperation(),
    ),
  );

/** Modifies the cluster configuration of the specified Amazon OpenSearch Service domain. */
export const makeUpdateDomainConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateDomainConfigOperation()),
  );

/** Updates an existing OpenSearch index schema and semantic enrichment configuration. This operation allows modification of field mappings and semantic search settings for text fields. Changes to semantic enrichment configuration will apply to newly ingested documents. */
export const makeUpdateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateIndexOperation()),
  );

/** Updates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeUpdatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updatePackageOperation()),
  );

/** Updates the scope of a package. Scope of the package defines users who can view and associate a package. */
export const makeUpdatePackageScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updatePackageScopeOperation()),
  );

/** Reschedules a planned domain configuration change for a later time. This change can be a scheduled service software update or a blue/green Auto-Tune enhancement. */
export const makeUpdateScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateScheduledActionOperation()),
  );

/** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeUpdateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateVpcEndpointOperation()),
  );

/** Allows you to either upgrade your Amazon OpenSearch Service domain or perform an upgrade eligibility check to a compatible version of OpenSearch or Elasticsearch. */
export const makeUpgradeDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(upgradeDomainOperation()),
  );

/** The makeOpenSearchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOpenSearchClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(openSearchService);
    const bindOperationPages = aws.bindOperationPages(openSearchService);
    const describeDomainAutoTunesOperationDefinition =
      describeDomainAutoTunesOperation();
    const describeInboundConnectionsOperationDefinition =
      describeInboundConnectionsOperation();
    const describeOutboundConnectionsOperationDefinition =
      describeOutboundConnectionsOperation();
    const describePackagesOperationDefinition = describePackagesOperation();
    const describeReservedInstanceOfferingsOperationDefinition =
      describeReservedInstanceOfferingsOperation();
    const describeReservedInstancesOperationDefinition =
      describeReservedInstancesOperation();
    const getPackageVersionHistoryOperationDefinition =
      getPackageVersionHistoryOperation();
    const getUpgradeHistoryOperationDefinition = getUpgradeHistoryOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listDomainMaintenancesOperationDefinition =
      listDomainMaintenancesOperation();
    const listDomainsForPackageOperationDefinition =
      listDomainsForPackageOperation();
    const listInstanceTypeDetailsOperationDefinition =
      listInstanceTypeDetailsOperation();
    const listPackagesForDomainOperationDefinition =
      listPackagesForDomainOperation();
    const listScheduledActionsOperationDefinition =
      listScheduledActionsOperation();
    const listVersionsOperationDefinition = listVersionsOperation();
    return {
      /** Allows the destination Amazon OpenSearch Service domain owner to accept an inbound cross-cluster search connection request. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
      acceptInboundConnection: bindOperation(
        acceptInboundConnectionOperation(),
      ),
      /** Creates a new direct-query data source to the specified domain. For more information, see Creating Amazon OpenSearch Service data source integrations with Amazon S3. */
      addDataSource: bindOperation(addDataSourceOperation()),
      /** Adds a new data source in Amazon OpenSearch Service so that you can perform direct queries on external data. */
      addDirectQueryDataSource: bindOperation(
        addDirectQueryDataSourceOperation(),
      ),
      /** Starts replicating a domain to a peer domain in another AWS Region. A domain can have one peer. The domain you call becomes the primary and the peer becomes the secondary, which receives a copy of the primary's indexes and serves read requests. */
      addReplicationPeer: bindOperation(addReplicationPeerOperation()),
      /** Attaches tags to an existing Amazon OpenSearch Service domain, data source, or application. Success means AWS accepted the request. */
      addTags: bindOperation(addTagsOperation()),
      /** Associates a package with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. */
      associatePackage: bindOperation(associatePackageOperation()),
      /** Operation in the Amazon OpenSearch Service API for associating multiple packages with a domain simultaneously. */
      associatePackages: bindOperation(associatePackagesOperation()),
      /** Attaches a data source to an OpenSearch application. The data source must be an Amazon OpenSearch Service domain. If both the application and the data source are active, the attachment completes immediately with a status of ATTACHED. Otherwise, the operation returns PENDING and completes the attachment automatically once both become active. If the attachment cannot be completed, its status becomes FAILED. This operation is idempotent: If the data source is already attached or pending, the operation returns the existing attachment. */
      attachDataSource: bindOperation(attachDataSourceOperation()),
      /** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
      authorizeVpcEndpointAccess: bindOperation(
        authorizeVpcEndpointAccessOperation(),
      ),
      /** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
      cancelDomainConfigChange: bindOperation(
        cancelDomainConfigChangeOperation(),
      ),
      /** Cancels a scheduled service software update for an Amazon OpenSearch Service domain. You can only perform this operation before the AutomatedUpdateDate and when the domain's UpdateStatus is PENDING_UPDATE. For more information, see Service software updates in Amazon OpenSearch Service. */
      cancelServiceSoftwareUpdate: bindOperation(
        cancelServiceSoftwareUpdateOperation(),
      ),
      /** Compares the metadata of two domains and reports where they differ. Use this operation to check that a secondary domain is configured consistently with its primary before you rely on it, because replication copies index data but does not copy domain metadata such as index templates, ingest pipelines, or security roles. */
      compareDomainConfiguration: bindOperation(
        compareDomainConfigurationOperation(),
      ),
      /** Creates an OpenSearch UI application. For more information, see Using the OpenSearch user interface in Amazon OpenSearch Service. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an Amazon OpenSearch Service domain. For more information, see Creating and managing Amazon OpenSearch Service domains. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates an OpenSearch index with optional automatic semantic enrichment for specified text fields. Automatic semantic enrichment enables semantic search capabilities without requiring machine learning expertise, improving search relevance by up to 20% by understanding search intent and contextual meaning beyond keyword matching. The semantic enrichment process has zero impact on search latency as sparse encodings are stored directly within the index during indexing. For more information, see Automatic semantic enrichment. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates a new cross-cluster search connection from a source Amazon OpenSearch Service domain to a destination domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
      createOutboundConnection: bindOperation(
        createOutboundConnectionOperation(),
      ),
      /** Creates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
      createPackage: bindOperation(createPackageOperation()),
      /** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
      createVpcEndpoint: bindOperation(createVpcEndpointOperation()),
      /** Deletes a specified OpenSearch application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes a direct-query data source. For more information, see Deleting an Amazon OpenSearch Service data source with Amazon S3. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes a previously configured direct query data source from Amazon OpenSearch Service. Success means AWS accepted the request. */
      deleteDirectQueryDataSource: bindOperation(
        deleteDirectQueryDataSourceOperation(),
      ),
      /** Deletes an Amazon OpenSearch Service domain and all of its data. You can't recover a domain after you delete it. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Allows the destination Amazon OpenSearch Service domain owner to delete an existing inbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
      deleteInboundConnection: bindOperation(
        deleteInboundConnectionOperation(),
      ),
      /** Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Allows the source Amazon OpenSearch Service domain owner to delete an existing outbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
      deleteOutboundConnection: bindOperation(
        deleteOutboundConnectionOperation(),
      ),
      /** Deletes an Amazon OpenSearch Service package. For more information, see Custom packages for Amazon OpenSearch Service. */
      deletePackage: bindOperation(deletePackageOperation()),
      /** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
      deleteVpcEndpoint: bindOperation(deleteVpcEndpointOperation()),
      /** Deregisters a capability from an OpenSearch UI application. This operation removes the capability and its associated configuration. */
      deregisterCapability: bindOperation(deregisterCapabilityOperation()),
      /** Returns the current status and details of a specific data source attachment for an OpenSearch application. Throws a ResourceNotFoundException if no attachment record exists for the specified application and data source combination. */
      describeDataSourceAttachment: bindOperation(
        describeDataSourceAttachmentOperation(),
      ),
      /** Describes the domain configuration for the specified Amazon OpenSearch Service domain, including the domain ID, domain service endpoint, and domain ARN. */
      describeDomain: bindOperation(describeDomainOperation()),
      /** Returns the list of optimizations that Auto-Tune has made to an Amazon OpenSearch Service domain. For more information, see Auto-Tune for Amazon OpenSearch Service. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
      describeDomainAutoTunes: bindOperation(
        describeDomainAutoTunesOperationDefinition,
      ),
      /** Returns information about the current blue/green deployment happening on an Amazon OpenSearch Service domain. For more information, see Making configuration changes in Amazon OpenSearch Service. */
      describeDomainChangeProgress: bindOperation(
        describeDomainChangeProgressOperation(),
      ),
      /** Returns the configuration of an Amazon OpenSearch Service domain. */
      describeDomainConfig: bindOperation(describeDomainConfigOperation()),
      /** Returns information about domain and node health, the standby Availability Zone, number of nodes per Availability Zone, and shard count per node. */
      describeDomainHealth: bindOperation(describeDomainHealthOperation()),
      /** Returns information about domain and nodes, including data nodes, master nodes, ultrawarm nodes, Availability Zone(s), standby nodes, node configurations, and node states. */
      describeDomainNodes: bindOperation(describeDomainNodesOperation()),
      /** Describes the replication arrangement that a domain participates in, including the domain's role and the state of its relationship with each peer. */
      describeDomainReplication: bindOperation(
        describeDomainReplicationOperation(),
      ),
      /** Returns domain configuration information about the specified Amazon OpenSearch Service domains. */
      describeDomains: bindOperation(describeDomainsOperation()),
      /** Describes the progress of a pre-update dry run analysis on an Amazon OpenSearch Service domain. For more information, see Determining whether a change will cause a blue/green deployment. */
      describeDryRunProgress: bindOperation(describeDryRunProgressOperation()),
      /** Lists all the inbound cross-cluster search connections for a destination (remote) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeInboundConnectionsPages to read subsequent pages. */
      describeInboundConnections: bindOperation(
        describeInboundConnectionsOperationDefinition,
      ),
      /** Describes the details of an existing insight for an Amazon OpenSearch Service domain. Returns detailed fields associated with the specified insight, such as text descriptions and metric data. */
      describeInsightDetails: bindOperation(describeInsightDetailsOperation()),
      /** Describes the instance count, storage, and master node limits for a given OpenSearch or Elasticsearch version and instance type. */
      describeInstanceTypeLimits: bindOperation(
        describeInstanceTypeLimitsOperation(),
      ),
      /** Lists all the outbound cross-cluster connections for a local (source) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeOutboundConnectionsPages to read subsequent pages. */
      describeOutboundConnections: bindOperation(
        describeOutboundConnectionsOperationDefinition,
      ),
      /** Describes all packages available to OpenSearch Service. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use describePackagesPages to read subsequent pages. */
      describePackages: bindOperation(describePackagesOperationDefinition),
      /** Describes the available Amazon OpenSearch Service Reserved Instance offerings for a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstanceOfferingsPages to read subsequent pages. */
      describeReservedInstanceOfferings: bindOperation(
        describeReservedInstanceOfferingsOperationDefinition,
      ),
      /** Describes the Amazon OpenSearch Service instances that you have reserved in a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstancesPages to read subsequent pages. */
      describeReservedInstances: bindOperation(
        describeReservedInstancesOperationDefinition,
      ),
      /** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
      describeVpcEndpoints: bindOperation(describeVpcEndpointsOperation()),
      /** Removes a data source from an OpenSearch application. The application must be in the ACTIVE state. This operation removes the data source saved object from the application and deletes the attachment record. Throws a ConflictException if the specified data source has a PENDING attachment, and a ResourceNotFoundException if the data source is not currently attached to the application. */
      detachDataSource: bindOperation(detachDataSourceOperation()),
      /** Removes a package from the specified Amazon OpenSearch Service domain. The package can't be in use with any OpenSearch index for the dissociation to succeed. The package is still available in OpenSearch Service for association later. For more information, see Custom packages for Amazon OpenSearch Service. */
      dissociatePackage: bindOperation(dissociatePackageOperation()),
      /** Dissociates multiple packages from a domain simultaneously. */
      dissociatePackages: bindOperation(dissociatePackagesOperation()),
      /** Promotes a secondary domain to primary without coordinating with the current primary. Use this operation when the primary is unreachable and you cannot wait for it to recover. */
      failoverReplication: bindOperation(failoverReplicationOperation()),
      /** Retrieves the configuration and status of an existing OpenSearch application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Retrieves information about a registered capability for an OpenSearch UI application, including its configuration and current status. */
      getCapability: bindOperation(getCapabilityOperation()),
      /** Returns a map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to. */
      getCompatibleVersions: bindOperation(getCompatibleVersionsOperation()),
      /** Retrieves information about a direct query data source. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Gets the ARN of the current default application. */
      getDefaultApplicationSetting: bindOperation(
        getDefaultApplicationSettingOperation(),
      ),
      /** Returns detailed configuration information for a specific direct query data source in Amazon OpenSearch Service. */
      getDirectQueryDataSource: bindOperation(
        getDirectQueryDataSourceOperation(),
      ),
      /** The status of the maintenance action. */
      getDomainMaintenanceStatus: bindOperation(
        getDomainMaintenanceStatusOperation(),
      ),
      /** Retrieves information about an OpenSearch index including its schema and semantic enrichment configuration. Use this operation to view the current index structure and semantic search settings. */
      getIndex: bindOperation(getIndexOperation()),
      /** Retrieves the current status and progress of a migration job, including the number of exported and imported objects and error details if the migration failed. */
      getMigration: bindOperation(getMigrationOperation()),
      /** Returns a list of Amazon OpenSearch Service package versions, along with their creation time, commit message, and plugin properties (if the package is a zip plugin package). For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
      getPackageVersionHistory: bindOperation(
        getPackageVersionHistoryOperationDefinition,
      ),
      /** Retrieves the complete history of the last 10 upgrades performed on an Amazon OpenSearch Service domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
      getUpgradeHistory: bindOperation(getUpgradeHistoryOperationDefinition),
      /** Returns the most recent status of the last upgrade or upgrade eligibility check performed on an Amazon OpenSearch Service domain. */
      getUpgradeStatus: bindOperation(getUpgradeStatusOperation()),
      /** Submits feedback for an existing insight in an Amazon OpenSearch Service domain. Allows users to provide a thumbs up or thumbs down rating and optional text feedback for a specific insight. */
      insightFeedback: bindOperation(insightFeedbackOperation()),
      /** Lists all OpenSearch applications under your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Returns a paginated list of all data source attachments for an OpenSearch application, including attachments in all states (PENDING, ATTACHED, and FAILED). */
      listDataSourceAttachments: bindOperation(
        listDataSourceAttachmentsOperation(),
      ),
      /** Lists direct-query data sources for a specific domain. For more information, see For more information, see Working with Amazon OpenSearch Service direct queries with Amazon S3. */
      listDataSources: bindOperation(listDataSourcesOperation()),
      /** Lists an inventory of all the direct query data sources that you have configured within Amazon OpenSearch Service. */
      listDirectQueryDataSources: bindOperation(
        listDirectQueryDataSourcesOperation(),
      ),
      /** A list of maintenance actions for the domain. This call returns one page. Use listDomainMaintenancesPages to read subsequent pages. */
      listDomainMaintenances: bindOperation(
        listDomainMaintenancesOperationDefinition,
      ),
      /** Returns the names of all Amazon OpenSearch Service domains owned by the current user in the active Region. */
      listDomainNames: bindOperation(listDomainNamesOperation()),
      /** Lists all Amazon OpenSearch Service domains associated with a given package. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
      listDomainsForPackage: bindOperation(
        listDomainsForPackageOperationDefinition,
      ),
      /** Lists insights for an Amazon OpenSearch Service domain or Amazon Web Services account. Returns a paginated list of insights based on the specified entity, filters, time range, and sort order. */
      listInsights: bindOperation(listInsightsOperation()),
      /** Lists all instance types and available features for a given OpenSearch or Elasticsearch version. This call returns one page. Use listInstanceTypeDetailsPages to read subsequent pages. */
      listInstanceTypeDetails: bindOperation(
        listInstanceTypeDetailsOperationDefinition,
      ),
      /** Lists migration jobs for an Amazon OpenSearch Service application. You can filter results by migration status. Use pagination to ensure that the operation returns quickly and successfully. */
      listMigrations: bindOperation(listMigrationsOperation()),
      /** Lists all packages associated with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
      listPackagesForDomain: bindOperation(
        listPackagesForDomainOperationDefinition,
      ),
      /** Retrieves a list of configuration changes that are scheduled for a domain. These changes can be service software updates or blue/green Auto-Tune enhancements. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
      listScheduledActions: bindOperation(
        listScheduledActionsOperationDefinition,
      ),
      /** Returns all resource tags for an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. */
      listTags: bindOperation(listTagsOperation()),
      /** Lists all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports. This call returns one page. Use listVersionsPages to read subsequent pages. */
      listVersions: bindOperation(listVersionsOperationDefinition),
      /** Retrieves information about each Amazon Web Services principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
      listVpcEndpointAccess: bindOperation(listVpcEndpointAccessOperation()),
      /** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current Amazon Web Services account and Region. */
      listVpcEndpoints: bindOperation(listVpcEndpointsOperation()),
      /** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
      listVpcEndpointsForDomain: bindOperation(
        listVpcEndpointsForDomainOperation(),
      ),
      /** Allows you to purchase Amazon OpenSearch Service Reserved Instances. */
      purchaseReservedInstanceOffering: bindOperation(
        purchaseReservedInstanceOfferingOperation(),
      ),
      /** Sets the default application to the application with the specified ARN. */
      putDefaultApplicationSetting: bindOperation(
        putDefaultApplicationSettingOperation(),
      ),
      /** Registers a capability for an OpenSearch UI application. Use this operation to enable specific capabilities, such as AI features, for a given application. The capability configuration defines the type and settings of the capability to register. For more information about the AI features, see Agentic AI for OpenSearch UI. */
      registerCapability: bindOperation(registerCapabilityOperation()),
      /** Allows the remote Amazon OpenSearch Service domain owner to reject an inbound cross-cluster connection request. */
      rejectInboundConnection: bindOperation(
        rejectInboundConnectionOperation(),
      ),
      /** Stops replicating a domain to its peer. Replication ends for both domains, and each domain keeps the data it holds at that point. Neither domain is deleted. */
      removeReplicationPeer: bindOperation(removeReplicationPeerOperation()),
      /** Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. Success means AWS accepted the request. */
      removeTags: bindOperation(removeTagsOperation()),
      /** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
      revokeVpcEndpointAccess: bindOperation(
        revokeVpcEndpointAccessOperation(),
      ),
      /** Rolls back a service software update for a domain to the previous version. For more information, see Service software updates in Amazon OpenSearch Service. */
      rollbackServiceSoftwareUpdate: bindOperation(
        rollbackServiceSoftwareUpdateOperation(),
      ),
      /** Starts the node maintenance process on the data node. These processes can include a node reboot, an Opensearch or Elasticsearch process restart, or a Dashboard or Kibana restart. */
      startDomainMaintenance: bindOperation(startDomainMaintenanceOperation()),
      /** Initiates a migration job to migrate saved objects from a data source to an Amazon OpenSearch Service application workspace. Saved objects include dashboards, visualizations, index patterns, and searches. You can specify export filters to control the scope of the migration and a conflict resolution strategy for handling existing objects in the target workspace. */
      startMigration: bindOperation(startMigrationOperation()),
      /** Schedules a service software update for an Amazon OpenSearch Service domain. For more information, see Service software updates in Amazon OpenSearch Service. */
      startServiceSoftwareUpdate: bindOperation(
        startServiceSoftwareUpdateOperation(),
      ),
      /** Promotes a secondary domain to primary, coordinating with the current primary so that no writes are lost. Use this operation for planned role changes, such as testing your recovery procedure or moving write traffic to another Region. */
      switchoverReplication: bindOperation(switchoverReplicationOperation()),
      /** Updates the configuration and settings of an existing OpenSearch application. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates a direct-query data source. For more information, see Working with Amazon OpenSearch Service data source integrations with Amazon S3. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates the configuration or properties of an existing direct query data source in Amazon OpenSearch Service. */
      updateDirectQueryDataSource: bindOperation(
        updateDirectQueryDataSourceOperation(),
      ),
      /** Modifies the cluster configuration of the specified Amazon OpenSearch Service domain. */
      updateDomainConfig: bindOperation(updateDomainConfigOperation()),
      /** Updates an existing OpenSearch index schema and semantic enrichment configuration. This operation allows modification of field mappings and semantic search settings for text fields. Changes to semantic enrichment configuration will apply to newly ingested documents. */
      updateIndex: bindOperation(updateIndexOperation()),
      /** Updates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
      updatePackage: bindOperation(updatePackageOperation()),
      /** Updates the scope of a package. Scope of the package defines users who can view and associate a package. */
      updatePackageScope: bindOperation(updatePackageScopeOperation()),
      /** Reschedules a planned domain configuration change for a later time. This change can be a scheduled service software update or a blue/green Auto-Tune enhancement. */
      updateScheduledAction: bindOperation(updateScheduledActionOperation()),
      /** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
      updateVpcEndpoint: bindOperation(updateVpcEndpointOperation()),
      /** Allows you to either upgrade your Amazon OpenSearch Service domain or perform an upgrade eligibility check to a compatible version of OpenSearch or Elasticsearch. */
      upgradeDomain: bindOperation(upgradeDomainOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDomainAutoTunesPages: bindOperationPages(
        describeDomainAutoTunesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeInboundConnectionsPages: bindOperationPages(
        describeInboundConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOutboundConnectionsPages: bindOperationPages(
        describeOutboundConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePackagesPages: bindOperationPages(
        describePackagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedInstanceOfferingsPages: bindOperationPages(
        describeReservedInstanceOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedInstancesPages: bindOperationPages(
        describeReservedInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPackageVersionHistoryPages: bindOperationPages(
        getPackageVersionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getUpgradeHistoryPages: bindOperationPages(
        getUpgradeHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainMaintenancesPages: bindOperationPages(
        listDomainMaintenancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsForPackagePages: bindOperationPages(
        listDomainsForPackageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstanceTypeDetailsPages: bindOperationPages(
        listInstanceTypeDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackagesForDomainPages: bindOperationPages(
        listPackagesForDomainOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScheduledActionsPages: bindOperationPages(
        listScheduledActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVersionsPages: bindOperationPages(listVersionsOperationDefinition),
    };
  },
);
