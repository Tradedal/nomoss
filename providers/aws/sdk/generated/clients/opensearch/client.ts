import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AcceptInboundConnectionRequest,
  AcceptInboundConnectionResponseContent,
  AccessDeniedException,
  AddDataSourceRequest,
  AddDataSourceResponseContent,
  AddDirectQueryDataSourceRequest,
  AddDirectQueryDataSourceResponseContent,
  AddReplicationPeerRequest,
  AddReplicationPeerResponseContent,
  AddTagsRequest,
  AssociatePackageRequest,
  AssociatePackageResponseContent,
  AssociatePackagesRequest,
  AssociatePackagesResponseContent,
  AttachDataSourceRequest,
  AttachDataSourceResponseContent,
  AuthorizeVpcEndpointAccessRequest,
  AuthorizeVpcEndpointAccessResponseContent,
  BaseException,
  CancelDomainConfigChangeRequest,
  CancelDomainConfigChangeResponseContent,
  CancelIngestionJobRequest,
  CancelIngestionJobResponseContent,
  CancelServiceSoftwareUpdateRequest,
  CancelServiceSoftwareUpdateResponseContent,
  CompareDomainConfigurationRequest,
  CompareDomainConfigurationResponseContent,
  ConflictException,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  CreateDomainRequest,
  CreateDomainResponseContent,
  CreateIndexRequest,
  CreateIndexResponseContent,
  CreateIngestionJobRequest,
  CreateIngestionJobResponseContent,
  CreateIngestionStreamRequest,
  CreateIngestionStreamResponseContent,
  CreateOutboundConnectionRequest,
  CreateOutboundConnectionResponseContent,
  CreatePackageRequest,
  CreatePackageResponseContent,
  CreateVpcEndpointRequest,
  CreateVpcEndpointResponseContent,
  DeleteApplicationRequest,
  DeleteDataSourceRequest,
  DeleteDataSourceResponseContent,
  DeleteDirectQueryDataSourceRequest,
  DeleteDomainRequest,
  DeleteDomainResponseContent,
  DeleteInboundConnectionRequest,
  DeleteInboundConnectionResponseContent,
  DeleteIndexRequest,
  DeleteIndexResponseContent,
  DeleteIngestionStreamRequest,
  DeleteIngestionStreamResponseContent,
  DeleteOutboundConnectionRequest,
  DeleteOutboundConnectionResponseContent,
  DeletePackageRequest,
  DeletePackageResponseContent,
  DeleteVpcEndpointRequest,
  DeleteVpcEndpointResponseContent,
  DependencyFailureException,
  DeregisterCapabilityRequest,
  DeregisterCapabilityResponseContent,
  DescribeDataSourceAttachmentRequest,
  DescribeDataSourceAttachmentResponseContent,
  DescribeDomainAutoTunesRequest,
  DescribeDomainAutoTunesResponseContent,
  DescribeDomainChangeProgressRequest,
  DescribeDomainChangeProgressResponseContent,
  DescribeDomainConfigRequest,
  DescribeDomainConfigResponseContent,
  DescribeDomainHealthRequest,
  DescribeDomainHealthResponseContent,
  DescribeDomainNodesRequest,
  DescribeDomainNodesResponseContent,
  DescribeDomainReplicationRequest,
  DescribeDomainReplicationResponseContent,
  DescribeDomainRequest,
  DescribeDomainResponseContent,
  DescribeDomainsRequest,
  DescribeDomainsResponseContent,
  DescribeDryRunProgressRequest,
  DescribeDryRunProgressResponseContent,
  DescribeInboundConnectionsRequest,
  DescribeInboundConnectionsResponseContent,
  DescribeInsightDetailsRequest,
  DescribeInsightDetailsResponseContent,
  DescribeInstanceTypeLimitsRequest,
  DescribeInstanceTypeLimitsResponseContent,
  DescribeOutboundConnectionsRequest,
  DescribeOutboundConnectionsResponseContent,
  DescribePackagesRequest,
  DescribePackagesResponseContent,
  DescribeReservedInstanceOfferingsRequest,
  DescribeReservedInstanceOfferingsResponseContent,
  DescribeReservedInstancesRequest,
  DescribeReservedInstancesResponseContent,
  DescribeVpcEndpointsRequest,
  DescribeVpcEndpointsResponseContent,
  DetachDataSourceRequest,
  DetachDataSourceResponseContent,
  DisabledOperationException,
  DissociatePackageRequest,
  DissociatePackageResponseContent,
  DissociatePackagesRequest,
  DissociatePackagesResponseContent,
  FailoverReplicationRequest,
  FailoverReplicationResponseContent,
  GetApplicationRequest,
  GetApplicationResponseContent,
  GetCapabilityRequest,
  GetCapabilityResponseContent,
  GetCompatibleVersionsRequest,
  GetCompatibleVersionsResponseContent,
  GetDataSourceRequest,
  GetDataSourceResponseContent,
  GetDefaultApplicationSettingRequest,
  GetDefaultApplicationSettingResponseContent,
  GetDirectQueryDataSourceRequest,
  GetDirectQueryDataSourceResponseContent,
  GetDomainMaintenanceStatusRequest,
  GetDomainMaintenanceStatusResponseContent,
  GetIndexRequest,
  GetIndexResponseContent,
  GetIngestionJobRequest,
  GetIngestionJobResponseContent,
  GetIngestionStreamRequest,
  GetIngestionStreamResponseContent,
  GetMigrationRequest,
  GetMigrationResponseContent,
  GetPackageVersionHistoryRequest,
  GetPackageVersionHistoryResponseContent,
  GetUpgradeHistoryRequest,
  GetUpgradeHistoryResponseContent,
  GetUpgradeStatusRequest,
  GetUpgradeStatusResponseContent,
  InsightFeedbackRequest,
  InsightFeedbackResponseContent,
  InternalException,
  InvalidPaginationTokenException,
  InvalidTypeException,
  LimitExceededException,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListDataSourceAttachmentsRequest,
  ListDataSourceAttachmentsResponseContent,
  ListDataSourcesRequest,
  ListDataSourcesResponseContent,
  ListDirectQueryDataSourcesRequest,
  ListDirectQueryDataSourcesResponseContent,
  ListDomainMaintenancesRequest,
  ListDomainMaintenancesResponseContent,
  ListDomainNamesRequest,
  ListDomainNamesResponseContent,
  ListDomainsForPackageRequest,
  ListDomainsForPackageResponseContent,
  ListIngestionJobsRequest,
  ListIngestionJobsResponseContent,
  ListIngestionStreamsRequest,
  ListIngestionStreamsResponseContent,
  ListInsightsRequest,
  ListInsightsResponseContent,
  ListInstanceTypeDetailsRequest,
  ListInstanceTypeDetailsResponseContent,
  ListMigrationsRequest,
  ListMigrationsResponseContent,
  ListPackagesForDomainRequest,
  ListPackagesForDomainResponseContent,
  ListScheduledActionsRequest,
  ListScheduledActionsResponseContent,
  ListTagsRequest,
  ListTagsResponseContent,
  ListVersionsRequest,
  ListVersionsResponseContent,
  ListVpcEndpointAccessRequest,
  ListVpcEndpointAccessResponseContent,
  ListVpcEndpointsForDomainRequest,
  ListVpcEndpointsForDomainResponseContent,
  ListVpcEndpointsRequest,
  ListVpcEndpointsResponseContent,
  PurchaseReservedInstanceOfferingRequest,
  PurchaseReservedInstanceOfferingResponseContent,
  PutDefaultApplicationSettingRequest,
  PutDefaultApplicationSettingResponseContent,
  RegisterCapabilityRequest,
  RegisterCapabilityResponseContent,
  RejectInboundConnectionRequest,
  RejectInboundConnectionResponseContent,
  RemoveReplicationPeerRequest,
  RemoveReplicationPeerResponseContent,
  RemoveTagsRequest,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  RevokeVpcEndpointAccessRequest,
  RollbackServiceSoftwareUpdateRequest,
  RollbackServiceSoftwareUpdateResponseContent,
  ServiceQuotaExceededException,
  SlotNotAvailableException,
  StartDomainMaintenanceRequest,
  StartDomainMaintenanceResponseContent,
  StartMigrationRequest,
  StartMigrationResponseContent,
  StartServiceSoftwareUpdateRequest,
  StartServiceSoftwareUpdateResponseContent,
  SwitchoverReplicationRequest,
  SwitchoverReplicationResponseContent,
  ThrottlingException,
  UpdateApplicationRequest,
  UpdateApplicationResponseContent,
  UpdateCloneRequest,
  UpdateCloneResponseContent,
  UpdateDataSourceRequest,
  UpdateDataSourceResponseContent,
  UpdateDirectQueryDataSourceRequest,
  UpdateDirectQueryDataSourceResponseContent,
  UpdateDomainConfigRequest,
  UpdateDomainConfigResponseContent,
  UpdateIndexRequest,
  UpdateIndexResponseContent,
  UpdatePackageRequest,
  UpdatePackageResponseContent,
  UpdatePackageScopeRequest,
  UpdatePackageScopeResponseContent,
  UpdateScheduledActionRequest,
  UpdateScheduledActionResponseContent,
  UpdateVpcEndpointRequest,
  UpdateVpcEndpointResponseContent,
  UpgradeDomainRequest,
  UpgradeDomainResponseContent,
  ValidationException,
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
  schema: DisabledOperationException,
};

const openSearchErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const openSearchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const openSearchErrorBaseException = {
  name: "BaseException",
  retryable: null,
  schema: BaseException,
};

const openSearchErrorDependencyFailureException = {
  name: "DependencyFailureException",
  retryable: null,
  schema: DependencyFailureException,
};

const openSearchErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: InternalException,
};

const openSearchErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const openSearchErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const openSearchErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const openSearchErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const openSearchErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const openSearchErrorInvalidTypeException = {
  name: "InvalidTypeException",
  retryable: null,
  schema: InvalidTypeException,
};

const openSearchErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const openSearchErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: InvalidPaginationTokenException,
};

const openSearchErrorSlotNotAvailableException = {
  name: "SlotNotAvailableException",
  retryable: null,
  schema: SlotNotAvailableException,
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
      params: AcceptInboundConnectionRequest.mapFields(pick(["ConnectionId"])),
    },
    input: AcceptInboundConnectionRequest,
    output: AcceptInboundConnectionResponseContent,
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
      params: AddDataSourceRequest.mapFields(pick(["DomainName"])),
      payload: AddDataSourceRequest.mapFields(
        pick(["Description", "DataSourceType", "Name"]),
      ),
    },
    input: AddDataSourceRequest,
    output: AddDataSourceResponseContent,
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
      payload: AddDirectQueryDataSourceRequest.mapFields(
        pick([
          "Description",
          "DataSourceName",
          "DataSourceType",
          "OpenSearchArns",
          "TagList",
          "DataSourceAccessPolicy",
        ]),
      ),
    },
    input: AddDirectQueryDataSourceRequest,
    output: AddDirectQueryDataSourceResponseContent,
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
      params: AddReplicationPeerRequest.mapFields(pick(["DomainName"])),
      payload: AddReplicationPeerRequest.mapFields(
        pick(["PeerDomainArn", "DryRun"]),
      ),
    },
    input: AddReplicationPeerRequest,
    output: AddReplicationPeerResponseContent,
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
      payload: AddTagsRequest.mapFields(pick(["TagList", "ARN"])),
    },
    input: AddTagsRequest,
    output: Empty(200),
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
      params: AssociatePackageRequest.mapFields(
        pick(["DomainName", "PackageID"]),
      ),
      payload: AssociatePackageRequest.mapFields(
        pick(["PrerequisitePackageIDList", "AssociationConfiguration"]),
      ),
    },
    input: AssociatePackageRequest,
    output: AssociatePackageResponseContent,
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
      payload: AssociatePackagesRequest.mapFields(
        pick(["DomainName", "PackageList"]),
      ),
    },
    input: AssociatePackagesRequest,
    output: AssociatePackagesResponseContent,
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
      params: AttachDataSourceRequest.mapFields(pick(["id"])),
      payload: AttachDataSourceRequest.mapFields(
        pick([
          "dataSourceArn",
          "workspaceConfiguration",
          "clientToken",
          "workspaceId",
        ]),
      ),
    },
    input: AttachDataSourceRequest,
    output: AttachDataSourceResponseContent,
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
      params: AuthorizeVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      payload: AuthorizeVpcEndpointAccessRequest.mapFields(
        pick(["Account", "ServiceOptions", "Service"]),
      ),
    },
    input: AuthorizeVpcEndpointAccessRequest,
    output: AuthorizeVpcEndpointAccessResponseContent,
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
      params: CancelDomainConfigChangeRequest.mapFields(pick(["DomainName"])),
      payload: CancelDomainConfigChangeRequest.mapFields(pick(["DryRun"])),
    },
    input: CancelDomainConfigChangeRequest,
    output: CancelDomainConfigChangeResponseContent,
    errors: [
      openSearchErrorBaseException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const cancelIngestionJobOperation = () =>
  ({
    name: "CancelIngestionJob",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionJob/:IngestionJobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelIngestionJobRequest.mapFields(
        pick(["DomainName", "IngestionJobId"]),
      ),
    },
    input: CancelIngestionJobRequest,
    output: CancelIngestionJobResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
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
      payload: CancelServiceSoftwareUpdateRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: CancelServiceSoftwareUpdateRequest,
    output: CancelServiceSoftwareUpdateResponseContent,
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
      payload: CompareDomainConfigurationRequest.mapFields(
        pick(["SourceDomainArn", "Categories", "TargetDomainArn"]),
      ),
    },
    input: CompareDomainConfigurationRequest,
    output: CompareDomainConfigurationResponseContent,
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
      payload: CreateApplicationRequest.mapFields(
        pick([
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
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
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
      payload: CreateDomainRequest.mapFields(
        pick([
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
          "CatalogOptions",
          "AdvancedSecurityOptions",
          "IdentityCenterOptions",
          "EncryptionAtRestOptions",
          "OffPeakWindowOptions",
          "ClusterConfig",
        ]),
      ),
    },
    input: CreateDomainRequest,
    output: CreateDomainResponseContent,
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
      params: CreateIndexRequest.mapFields(pick(["DomainName"])),
      payload: CreateIndexRequest.mapFields(pick(["IndexName", "IndexSchema"])),
    },
    input: CreateIndexRequest,
    output: CreateIndexResponseContent,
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

const createIngestionJobOperation = () =>
  ({
    name: "CreateIngestionJob",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionJob",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIngestionJobRequest.mapFields(pick(["DomainName"])),
      payload: CreateIngestionJobRequest.mapFields(
        pick([
          "IndexName",
          "FailureIndexName",
          "TagList",
          "IngestionJobName",
          "Source",
        ]),
      ),
    },
    input: CreateIngestionJobRequest,
    output: CreateIngestionJobResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorServiceQuotaExceededException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const createIngestionStreamOperation = () =>
  ({
    name: "CreateIngestionStream",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionStream",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIngestionStreamRequest.mapFields(pick(["DomainName"])),
      payload: CreateIngestionStreamRequest.mapFields(
        pick([
          "IndexName",
          "FailureIndexName",
          "IngestionStreamName",
          "TagList",
          "Source",
          "RoleArn",
        ]),
      ),
    },
    input: CreateIngestionStreamRequest,
    output: CreateIngestionStreamResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
      openSearchErrorDependencyFailureException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorLimitExceededException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorServiceQuotaExceededException,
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
      payload: CreateOutboundConnectionRequest.mapFields(
        pick([
          "LocalDomainInfo",
          "RemoteDomainInfo",
          "ConnectionAlias",
          "ConnectionProperties",
          "ConnectionMode",
        ]),
      ),
    },
    input: CreateOutboundConnectionRequest,
    output: CreateOutboundConnectionResponseContent,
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
      payload: CreatePackageRequest.mapFields(
        pick([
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
    input: CreatePackageRequest,
    output: CreatePackageResponseContent,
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
      payload: CreateVpcEndpointRequest.mapFields(
        pick(["VpcOptions", "ClientToken", "DomainArn"]),
      ),
    },
    input: CreateVpcEndpointRequest,
    output: CreateVpcEndpointResponseContent,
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
      params: DeleteApplicationRequest.mapFields(pick(["id"])),
    },
    input: DeleteApplicationRequest,
    output: Empty(200),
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
      params: DeleteDataSourceRequest.mapFields(pick(["DomainName", "Name"])),
    },
    input: DeleteDataSourceRequest,
    output: DeleteDataSourceResponseContent,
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
      params: DeleteDirectQueryDataSourceRequest.mapFields(
        pick(["DataSourceName"]),
      ),
    },
    input: DeleteDirectQueryDataSourceRequest,
    output: Empty(200),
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
      params: DeleteDomainRequest.mapFields(pick(["DomainName"])),
    },
    input: DeleteDomainRequest,
    output: DeleteDomainResponseContent,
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
      params: DeleteInboundConnectionRequest.mapFields(pick(["ConnectionId"])),
    },
    input: DeleteInboundConnectionRequest,
    output: DeleteInboundConnectionResponseContent,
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
      params: DeleteIndexRequest.mapFields(pick(["IndexName", "DomainName"])),
    },
    input: DeleteIndexRequest,
    output: DeleteIndexResponseContent,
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

const deleteIngestionStreamOperation = () =>
  ({
    name: "DeleteIngestionStream",
    method: "DELETE",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionStream/:IngestionStreamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIngestionStreamRequest.mapFields(
        pick(["DomainName", "IngestionStreamId"]),
      ),
    },
    input: DeleteIngestionStreamRequest,
    output: DeleteIngestionStreamResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorConflictException,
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
      params: DeleteOutboundConnectionRequest.mapFields(pick(["ConnectionId"])),
    },
    input: DeleteOutboundConnectionRequest,
    output: DeleteOutboundConnectionResponseContent,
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
      params: DeletePackageRequest.mapFields(pick(["PackageID"])),
    },
    input: DeletePackageRequest,
    output: DeletePackageResponseContent,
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
      params: DeleteVpcEndpointRequest.mapFields(pick(["VpcEndpointId"])),
    },
    input: DeleteVpcEndpointRequest,
    output: DeleteVpcEndpointResponseContent,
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
      params: DeregisterCapabilityRequest.mapFields(
        pick(["capabilityName", "applicationId"]),
      ),
    },
    input: DeregisterCapabilityRequest,
    output: DeregisterCapabilityResponseContent,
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
      params: DescribeDataSourceAttachmentRequest.mapFields(pick(["id"])),
      payload: DescribeDataSourceAttachmentRequest.mapFields(
        pick(["dataSourceArn"]),
      ),
    },
    input: DescribeDataSourceAttachmentRequest,
    output: DescribeDataSourceAttachmentResponseContent,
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
      params: DescribeDomainRequest.mapFields(pick(["DomainName"])),
    },
    input: DescribeDomainRequest,
    output: DescribeDomainResponseContent,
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
      params: DescribeDomainAutoTunesRequest.mapFields(pick(["DomainName"])),
      query: DescribeDomainAutoTunesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeDomainAutoTunesRequest,
    output: DescribeDomainAutoTunesResponseContent,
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
      params: DescribeDomainChangeProgressRequest.mapFields(
        pick(["DomainName"]),
      ),
      query: DescribeDomainChangeProgressRequest.mapFields(
        pick(["ChangeId"]),
      ).pipe(
        encodeKeys({
          ChangeId: "changeid",
        }),
      ),
    },
    input: DescribeDomainChangeProgressRequest,
    output: DescribeDomainChangeProgressResponseContent,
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
      params: DescribeDomainConfigRequest.mapFields(pick(["DomainName"])),
    },
    input: DescribeDomainConfigRequest,
    output: DescribeDomainConfigResponseContent,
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
      params: DescribeDomainHealthRequest.mapFields(pick(["DomainName"])),
    },
    input: DescribeDomainHealthRequest,
    output: DescribeDomainHealthResponseContent,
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
      params: DescribeDomainNodesRequest.mapFields(pick(["DomainName"])),
    },
    input: DescribeDomainNodesRequest,
    output: DescribeDomainNodesResponseContent,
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
      params: DescribeDomainReplicationRequest.mapFields(pick(["DomainName"])),
    },
    input: DescribeDomainReplicationRequest,
    output: DescribeDomainReplicationResponseContent,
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
      payload: DescribeDomainsRequest.mapFields(pick(["DomainNames"])),
    },
    input: DescribeDomainsRequest,
    output: DescribeDomainsResponseContent,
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
      params: DescribeDryRunProgressRequest.mapFields(pick(["DomainName"])),
      query: DescribeDryRunProgressRequest.mapFields(
        pick(["DryRunId", "LoadDryRunConfig"]),
      ).pipe(
        encodeKeys({
          DryRunId: "dryRunId",
          LoadDryRunConfig: "loadDryRunConfig",
        }),
      ),
    },
    input: DescribeDryRunProgressRequest,
    output: DescribeDryRunProgressResponseContent,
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
      payload: DescribeInboundConnectionsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribeInboundConnectionsRequest,
    output: DescribeInboundConnectionsResponseContent,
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
      payload: DescribeInsightDetailsRequest.mapFields(
        pick(["Entity", "InsightId", "ShowHtmlContent"]),
      ),
    },
    input: DescribeInsightDetailsRequest,
    output: DescribeInsightDetailsResponseContent,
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
      params: DescribeInstanceTypeLimitsRequest.mapFields(
        pick(["EngineVersion", "InstanceType"]),
      ),
      query: DescribeInstanceTypeLimitsRequest.mapFields(
        pick(["DomainName"]),
      ).pipe(
        encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: DescribeInstanceTypeLimitsRequest,
    output: DescribeInstanceTypeLimitsResponseContent,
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
      payload: DescribeOutboundConnectionsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribeOutboundConnectionsRequest,
    output: DescribeOutboundConnectionsResponseContent,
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
      payload: DescribePackagesRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribePackagesRequest,
    output: DescribePackagesResponseContent,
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
      query: DescribeReservedInstanceOfferingsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ReservedInstanceOfferingId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ReservedInstanceOfferingId: "offeringId",
        }),
      ),
    },
    input: DescribeReservedInstanceOfferingsRequest,
    output: DescribeReservedInstanceOfferingsResponseContent,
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
      query: DescribeReservedInstancesRequest.mapFields(
        pick(["NextToken", "MaxResults", "ReservedInstanceId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ReservedInstanceId: "reservationId",
        }),
      ),
    },
    input: DescribeReservedInstancesRequest,
    output: DescribeReservedInstancesResponseContent,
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
      payload: DescribeVpcEndpointsRequest.mapFields(pick(["VpcEndpointIds"])),
    },
    input: DescribeVpcEndpointsRequest,
    output: DescribeVpcEndpointsResponseContent,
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
      params: DetachDataSourceRequest.mapFields(pick(["id"])),
      payload: DetachDataSourceRequest.mapFields(pick(["dataSourceArn"])),
    },
    input: DetachDataSourceRequest,
    output: DetachDataSourceResponseContent,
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
      params: DissociatePackageRequest.mapFields(
        pick(["DomainName", "PackageID"]),
      ),
    },
    input: DissociatePackageRequest,
    output: DissociatePackageResponseContent,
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
      payload: DissociatePackagesRequest.mapFields(
        pick(["DomainName", "PackageList"]),
      ),
    },
    input: DissociatePackagesRequest,
    output: DissociatePackagesResponseContent,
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
      params: FailoverReplicationRequest.mapFields(pick(["DomainName"])),
      payload: FailoverReplicationRequest.mapFields(
        pick(["AllowDataLoss", "PeerDomainArn"]),
      ),
    },
    input: FailoverReplicationRequest,
    output: FailoverReplicationResponseContent,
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
      params: GetApplicationRequest.mapFields(pick(["id"])),
    },
    input: GetApplicationRequest,
    output: GetApplicationResponseContent,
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
      params: GetCapabilityRequest.mapFields(
        pick(["capabilityName", "applicationId"]),
      ),
    },
    input: GetCapabilityRequest,
    output: GetCapabilityResponseContent,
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
      query: GetCompatibleVersionsRequest.mapFields(pick(["DomainName"])).pipe(
        encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: GetCompatibleVersionsRequest,
    output: GetCompatibleVersionsResponseContent,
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
      params: GetDataSourceRequest.mapFields(pick(["DomainName", "Name"])),
    },
    input: GetDataSourceRequest,
    output: GetDataSourceResponseContent,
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
    input: GetDefaultApplicationSettingRequest,
    output: GetDefaultApplicationSettingResponseContent,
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
      params: GetDirectQueryDataSourceRequest.mapFields(
        pick(["DataSourceName"]),
      ),
    },
    input: GetDirectQueryDataSourceRequest,
    output: GetDirectQueryDataSourceResponseContent,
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
      params: GetDomainMaintenanceStatusRequest.mapFields(pick(["DomainName"])),
      query: GetDomainMaintenanceStatusRequest.mapFields(
        pick(["MaintenanceId"]),
      ).pipe(
        encodeKeys({
          MaintenanceId: "maintenanceId",
        }),
      ),
    },
    input: GetDomainMaintenanceStatusRequest,
    output: GetDomainMaintenanceStatusResponseContent,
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
      params: GetIndexRequest.mapFields(pick(["IndexName", "DomainName"])),
    },
    input: GetIndexRequest,
    output: GetIndexResponseContent,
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

const getIngestionJobOperation = () =>
  ({
    name: "GetIngestionJob",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionJob/:IngestionJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIngestionJobRequest.mapFields(
        pick(["DomainName", "IngestionJobId"]),
      ),
    },
    input: GetIngestionJobRequest,
    output: GetIngestionJobResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const getIngestionStreamOperation = () =>
  ({
    name: "GetIngestionStream",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionStream/:IngestionStreamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIngestionStreamRequest.mapFields(
        pick(["DomainName", "IngestionStreamId"]),
      ),
    },
    input: GetIngestionStreamRequest,
    output: GetIngestionStreamResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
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
      params: GetMigrationRequest.mapFields(pick(["migrationId"])),
    },
    input: GetMigrationRequest,
    output: GetMigrationResponseContent,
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
      params: GetPackageVersionHistoryRequest.mapFields(pick(["PackageID"])),
      query: GetPackageVersionHistoryRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetPackageVersionHistoryRequest,
    output: GetPackageVersionHistoryResponseContent,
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
      params: GetUpgradeHistoryRequest.mapFields(pick(["DomainName"])),
      query: GetUpgradeHistoryRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetUpgradeHistoryRequest,
    output: GetUpgradeHistoryResponseContent,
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
      params: GetUpgradeStatusRequest.mapFields(pick(["DomainName"])),
    },
    input: GetUpgradeStatusRequest,
    output: GetUpgradeStatusResponseContent,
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
      payload: InsightFeedbackRequest.mapFields(
        pick(["Entity", "InsightId", "Thumbs", "FeedbackText"]),
      ),
    },
    input: InsightFeedbackRequest,
    output: InsightFeedbackResponseContent,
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
      query: ListApplicationsRequest.mapFields(
        pick(["nextToken", "maxResults", "statuses"]),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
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
      params: ListDataSourceAttachmentsRequest.mapFields(pick(["id"])),
      payload: ListDataSourceAttachmentsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListDataSourceAttachmentsRequest,
    output: ListDataSourceAttachmentsResponseContent,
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
      params: ListDataSourcesRequest.mapFields(pick(["DomainName"])),
    },
    input: ListDataSourcesRequest,
    output: ListDataSourcesResponseContent,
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
      query: ListDirectQueryDataSourcesRequest.mapFields(
        pick(["NextToken"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
        }),
      ),
    },
    input: ListDirectQueryDataSourcesRequest,
    output: ListDirectQueryDataSourcesResponseContent,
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
      params: ListDomainMaintenancesRequest.mapFields(pick(["DomainName"])),
      query: ListDomainMaintenancesRequest.mapFields(
        pick(["Status", "Action", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          Action: "action",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDomainMaintenancesRequest,
    output: ListDomainMaintenancesResponseContent,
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
      query: ListDomainNamesRequest.mapFields(pick(["EngineType"])).pipe(
        encodeKeys({
          EngineType: "engineType",
        }),
      ),
    },
    input: ListDomainNamesRequest,
    output: ListDomainNamesResponseContent,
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
      params: ListDomainsForPackageRequest.mapFields(pick(["PackageID"])),
      query: ListDomainsForPackageRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDomainsForPackageRequest,
    output: ListDomainsForPackageResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorBaseException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listIngestionJobsOperation = () =>
  ({
    name: "ListIngestionJobs",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionJobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIngestionJobsRequest.mapFields(pick(["DomainName"])),
      query: ListIngestionJobsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIngestionJobsRequest,
    output: ListIngestionJobsResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
      openSearchErrorValidationException,
    ],
  }) as const;

const listIngestionStreamsOperation = () =>
  ({
    name: "ListIngestionStreams",
    method: "GET",
    path: "/2021-01-01/opensearch/domain/:DomainName/ingestionStreams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIngestionStreamsRequest.mapFields(pick(["DomainName"])),
      query: ListIngestionStreamsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIngestionStreamsRequest,
    output: ListIngestionStreamsResponseContent,
    errors: [
      openSearchErrorAccessDeniedException,
      openSearchErrorDisabledOperationException,
      openSearchErrorInternalException,
      openSearchErrorResourceNotFoundException,
      openSearchErrorThrottlingException,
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
      payload: ListInsightsRequest.mapFields(
        pick(["Entity", "TimeRange", "NextToken", "MaxResults", "SortOrder"]),
      ),
    },
    input: ListInsightsRequest,
    output: ListInsightsResponseContent,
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
      params: ListInstanceTypeDetailsRequest.mapFields(pick(["EngineVersion"])),
      query: ListInstanceTypeDetailsRequest.mapFields(
        pick([
          "NextToken",
          "DomainName",
          "RetrieveAZs",
          "MaxResults",
          "InstanceType",
        ]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          DomainName: "domainName",
          RetrieveAZs: "retrieveAZs",
          MaxResults: "maxResults",
          InstanceType: "instanceType",
        }),
      ),
    },
    input: ListInstanceTypeDetailsRequest,
    output: ListInstanceTypeDetailsResponseContent,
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
      query: ListMigrationsRequest.mapFields(
        pick(["maxResults", "nextToken", "applicationId", "status"]),
      ),
    },
    input: ListMigrationsRequest,
    output: ListMigrationsResponseContent,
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
      params: ListPackagesForDomainRequest.mapFields(pick(["DomainName"])),
      query: ListPackagesForDomainRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPackagesForDomainRequest,
    output: ListPackagesForDomainResponseContent,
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
      params: ListScheduledActionsRequest.mapFields(pick(["DomainName"])),
      query: ListScheduledActionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListScheduledActionsRequest,
    output: ListScheduledActionsResponseContent,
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
      query: ListTagsRequest.mapFields(pick(["ARN"])).pipe(
        encodeKeys({
          ARN: "arn",
        }),
      ),
    },
    input: ListTagsRequest,
    output: ListTagsResponseContent,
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
      query: ListVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListVersionsRequest,
    output: ListVersionsResponseContent,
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
      params: ListVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      query: ListVpcEndpointAccessRequest.mapFields(pick(["NextToken"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointAccessRequest,
    output: ListVpcEndpointAccessResponseContent,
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
      query: ListVpcEndpointsRequest.mapFields(pick(["NextToken"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointsRequest,
    output: ListVpcEndpointsResponseContent,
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
      params: ListVpcEndpointsForDomainRequest.mapFields(pick(["DomainName"])),
      query: ListVpcEndpointsForDomainRequest.mapFields(
        pick(["NextToken"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointsForDomainRequest,
    output: ListVpcEndpointsForDomainResponseContent,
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
      payload: PurchaseReservedInstanceOfferingRequest.mapFields(
        pick([
          "InstanceCount",
          "ReservationName",
          "ReservedInstanceOfferingId",
        ]),
      ),
    },
    input: PurchaseReservedInstanceOfferingRequest,
    output: PurchaseReservedInstanceOfferingResponseContent,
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
      payload: PutDefaultApplicationSettingRequest.mapFields(
        pick(["applicationArn", "setAsDefault"]),
      ),
    },
    input: PutDefaultApplicationSettingRequest,
    output: PutDefaultApplicationSettingResponseContent,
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
      params: RegisterCapabilityRequest.mapFields(pick(["applicationId"])),
      payload: RegisterCapabilityRequest.mapFields(
        pick(["capabilityName", "capabilityConfig"]),
      ),
    },
    input: RegisterCapabilityRequest,
    output: RegisterCapabilityResponseContent,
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
      params: RejectInboundConnectionRequest.mapFields(pick(["ConnectionId"])),
    },
    input: RejectInboundConnectionRequest,
    output: RejectInboundConnectionResponseContent,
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
      params: RemoveReplicationPeerRequest.mapFields(pick(["DomainName"])),
      payload: RemoveReplicationPeerRequest.mapFields(pick(["PeerDomainArn"])),
    },
    input: RemoveReplicationPeerRequest,
    output: RemoveReplicationPeerResponseContent,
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
      payload: RemoveTagsRequest.mapFields(pick(["ARN", "TagKeys"])),
    },
    input: RemoveTagsRequest,
    output: Empty(200),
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
      params: RevokeVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      payload: RevokeVpcEndpointAccessRequest.mapFields(
        pick(["Account", "ServiceOptions", "Service"]),
      ),
    },
    input: RevokeVpcEndpointAccessRequest,
    output: Empty(200),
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
      payload: RollbackServiceSoftwareUpdateRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: RollbackServiceSoftwareUpdateRequest,
    output: RollbackServiceSoftwareUpdateResponseContent,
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
      params: StartDomainMaintenanceRequest.mapFields(pick(["DomainName"])),
      payload: StartDomainMaintenanceRequest.mapFields(
        pick(["Action", "NodeId"]),
      ),
    },
    input: StartDomainMaintenanceRequest,
    output: StartDomainMaintenanceResponseContent,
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
      payload: StartMigrationRequest.mapFields(
        pick(["clientToken", "migrationOptions", "applicationId"]),
      ),
    },
    input: StartMigrationRequest,
    output: StartMigrationResponseContent,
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
      payload: StartServiceSoftwareUpdateRequest.mapFields(
        pick(["ScheduleAt", "DomainName", "DesiredStartTime"]),
      ),
    },
    input: StartServiceSoftwareUpdateRequest,
    output: StartServiceSoftwareUpdateResponseContent,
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
      params: SwitchoverReplicationRequest.mapFields(pick(["DomainName"])),
      payload: SwitchoverReplicationRequest.mapFields(pick(["PeerDomainArn"])),
    },
    input: SwitchoverReplicationRequest,
    output: SwitchoverReplicationResponseContent,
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
      params: UpdateApplicationRequest.mapFields(pick(["id"])),
      payload: UpdateApplicationRequest.mapFields(
        pick(["appConfigs", "dataSources", "iamIdentityCenterOptions"]),
      ),
    },
    input: UpdateApplicationRequest,
    output: UpdateApplicationResponseContent,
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

const updateCloneOperation = () =>
  ({
    name: "UpdateClone",
    method: "POST",
    path: "/2021-01-01/opensearch/domain/:DomainName/clone",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCloneRequest.mapFields(pick(["DomainName"])),
      payload: UpdateCloneRequest.mapFields(
        pick(["TrafficSplitOptions", "RetentionOptions", "CutoverOptions"]),
      ),
    },
    input: UpdateCloneRequest,
    output: UpdateCloneResponseContent,
    errors: [
      openSearchErrorBaseException,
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
      params: UpdateDataSourceRequest.mapFields(pick(["DomainName", "Name"])),
      payload: UpdateDataSourceRequest.mapFields(
        pick(["Status", "Description", "DataSourceType"]),
      ),
    },
    input: UpdateDataSourceRequest,
    output: UpdateDataSourceResponseContent,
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
      params: UpdateDirectQueryDataSourceRequest.mapFields(
        pick(["DataSourceName"]),
      ),
      payload: UpdateDirectQueryDataSourceRequest.mapFields(
        pick([
          "Description",
          "DataSourceType",
          "OpenSearchArns",
          "DataSourceAccessPolicy",
        ]),
      ),
    },
    input: UpdateDirectQueryDataSourceRequest,
    output: UpdateDirectQueryDataSourceResponseContent,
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
      params: UpdateDomainConfigRequest.mapFields(pick(["DomainName"])),
      payload: UpdateDomainConfigRequest.mapFields(
        pick([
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
          "CatalogOptions",
          "AdvancedSecurityOptions",
          "IdentityCenterOptions",
          "EncryptionAtRestOptions",
          "OffPeakWindowOptions",
          "ClusterConfig",
        ]),
      ),
    },
    input: UpdateDomainConfigRequest,
    output: UpdateDomainConfigResponseContent,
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
      params: UpdateIndexRequest.mapFields(pick(["IndexName", "DomainName"])),
      payload: UpdateIndexRequest.mapFields(pick(["IndexSchema"])),
    },
    input: UpdateIndexRequest,
    output: UpdateIndexResponseContent,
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
      payload: UpdatePackageRequest.mapFields(
        pick([
          "CommitMessage",
          "PackageSource",
          "PackageEncryptionOptions",
          "PackageID",
          "PackageConfiguration",
          "PackageDescription",
        ]),
      ),
    },
    input: UpdatePackageRequest,
    output: UpdatePackageResponseContent,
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
      payload: UpdatePackageScopeRequest.mapFields(
        pick(["PackageUserList", "PackageID", "Operation"]),
      ),
    },
    input: UpdatePackageScopeRequest,
    output: UpdatePackageScopeResponseContent,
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
      params: UpdateScheduledActionRequest.mapFields(pick(["DomainName"])),
      payload: UpdateScheduledActionRequest.mapFields(
        pick(["ActionID", "ActionType", "ScheduleAt", "DesiredStartTime"]),
      ),
    },
    input: UpdateScheduledActionRequest,
    output: UpdateScheduledActionResponseContent,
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
      payload: UpdateVpcEndpointRequest.mapFields(
        pick(["VpcOptions", "VpcEndpointId"]),
      ),
    },
    input: UpdateVpcEndpointRequest,
    output: UpdateVpcEndpointResponseContent,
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
      payload: UpgradeDomainRequest.mapFields(
        pick([
          "TargetVersion",
          "PerformCheckOnly",
          "AdvancedOptions",
          "DomainName",
          "DeploymentStrategyOptions",
        ]),
      ),
    },
    input: UpgradeDomainRequest,
    output: UpgradeDomainResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(acceptInboundConnectionOperation()),
  );

/** Creates a new direct-query data source to the specified domain. For more information, see Creating Amazon OpenSearch Service data source integrations with Amazon S3. */
export const makeAddDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addDataSourceOperation()),
  );

/** Adds a new data source in Amazon OpenSearch Service so that you can perform direct queries on external data. */
export const makeAddDirectQueryDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addDirectQueryDataSourceOperation()),
  );

/** Starts replicating a domain to a peer domain in another AWS Region. A domain can have one peer. The domain you call becomes the primary and the peer becomes the secondary, which receives a copy of the primary's indexes and serves read requests. */
export const makeAddReplicationPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addReplicationPeerOperation()),
  );

/** Attaches tags to an existing Amazon OpenSearch Service domain, data source, or application. Success means AWS accepted the request. */
export const makeAddTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(addTagsOperation()),
  );

/** Associates a package with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeAssociatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(associatePackageOperation()),
  );

/** Operation in the Amazon OpenSearch Service API for associating multiple packages with a domain simultaneously. */
export const makeAssociatePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(associatePackagesOperation()),
  );

/** Attaches a data source to an OpenSearch application. The data source must be an Amazon OpenSearch Service domain. If both the application and the data source are active, the attachment completes immediately with a status of ATTACHED. Otherwise, the operation returns PENDING and completes the attachment automatically once both become active. If the attachment cannot be completed, its status becomes FAILED. This operation is idempotent: If the data source is already attached or pending, the operation returns the existing attachment. */
export const makeAttachDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(attachDataSourceOperation()),
  );

/** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeAuthorizeVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(authorizeVpcEndpointAccessOperation()),
  );

/** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
export const makeCancelDomainConfigChange = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(cancelDomainConfigChangeOperation()),
  );

/** Cancels an in-progress ingestion job. Documents that were already indexed before the cancellation remain in the index. */
export const makeCancelIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(cancelIngestionJobOperation()),
  );

/** Cancels a scheduled service software update for an Amazon OpenSearch Service domain. You can only perform this operation before the AutomatedUpdateDate and when the domain's UpdateStatus is PENDING_UPDATE. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeCancelServiceSoftwareUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      cancelServiceSoftwareUpdateOperation(),
    ),
  );

/** Compares the metadata of two domains and reports where they differ. Use this operation to check that a secondary domain is configured consistently with its primary before you rely on it, because replication copies index data but does not copy domain metadata such as index templates, ingest pipelines, or security roles. */
export const makeCompareDomainConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(compareDomainConfigurationOperation()),
  );

/** Creates an OpenSearch UI application. For more information, see Using the OpenSearch user interface in Amazon OpenSearch Service. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createApplicationOperation()),
  );

/** Creates an Amazon OpenSearch Service domain. For more information, see Creating and managing Amazon OpenSearch Service domains. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createDomainOperation()),
  );

/** Creates an OpenSearch index with optional automatic semantic enrichment for specified text fields. Automatic semantic enrichment enables semantic search capabilities without requiring machine learning expertise, improving search relevance by up to 20% by understanding search intent and contextual meaning beyond keyword matching. The semantic enrichment process has zero impact on search latency as sparse encodings are stored directly within the index during indexing. For more information, see Automatic semantic enrichment. */
export const makeCreateIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createIndexOperation()),
  );

/** Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3 bucket into an index in an OpenSearch Service domain. An ingestion job scans the source bucket, indexes the documents it finds, and then completes. To continuously ingest new data as it arrives, use CreateIngestionStream instead. */
export const makeCreateIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createIngestionJobOperation()),
  );

/** Creates an ingestion stream that continuously ingests data from Amazon S3 buckets into an index in an OpenSearch Service domain. An ingestion stream processes Amazon S3 event notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The stream continues to ingest data until you delete it. To perform a one-time bulk ingestion instead, use CreateIngestionJob. */
export const makeCreateIngestionStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createIngestionStreamOperation()),
  );

/** Creates a new cross-cluster search connection from a source Amazon OpenSearch Service domain to a destination domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeCreateOutboundConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createOutboundConnectionOperation()),
  );

/** Creates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeCreatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createPackageOperation()),
  );

/** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
export const makeCreateVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(createVpcEndpointOperation()),
  );

/** Deletes a specified OpenSearch application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteApplicationOperation()),
  );

/** Deletes a direct-query data source. For more information, see Deleting an Amazon OpenSearch Service data source with Amazon S3. */
export const makeDeleteDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteDataSourceOperation()),
  );

/** Deletes a previously configured direct query data source from Amazon OpenSearch Service. Success means AWS accepted the request. */
export const makeDeleteDirectQueryDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      deleteDirectQueryDataSourceOperation(),
    ),
  );

/** Deletes an Amazon OpenSearch Service domain and all of its data. You can't recover a domain after you delete it. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteDomainOperation()),
  );

/** Allows the destination Amazon OpenSearch Service domain owner to delete an existing inbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeDeleteInboundConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteInboundConnectionOperation()),
  );

/** Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone. */
export const makeDeleteIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteIndexOperation()),
  );

/** Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index. */
export const makeDeleteIngestionStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteIngestionStreamOperation()),
  );

/** Allows the source Amazon OpenSearch Service domain owner to delete an existing outbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
export const makeDeleteOutboundConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteOutboundConnectionOperation()),
  );

/** Deletes an Amazon OpenSearch Service package. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeDeletePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deletePackageOperation()),
  );

/** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeDeleteVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deleteVpcEndpointOperation()),
  );

/** Deregisters a capability from an OpenSearch UI application. This operation removes the capability and its associated configuration. */
export const makeDeregisterCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(deregisterCapabilityOperation()),
  );

/** Returns the current status and details of a specific data source attachment for an OpenSearch application. Throws a ResourceNotFoundException if no attachment record exists for the specified application and data source combination. */
export const makeDescribeDataSourceAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeDataSourceAttachmentOperation(),
    ),
  );

/** Describes the domain configuration for the specified Amazon OpenSearch Service domain, including the domain ID, domain service endpoint, and domain ARN. */
export const makeDescribeDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainOperation()),
  );

/** Returns the list of optimizations that Auto-Tune has made to an Amazon OpenSearch Service domain. For more information, see Auto-Tune for Amazon OpenSearch Service. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
export const makeDescribeDomainAutoTunes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainAutoTunesOperation()),
  );

/** Returns information about the current blue/green deployment happening on an Amazon OpenSearch Service domain. For more information, see Making configuration changes in Amazon OpenSearch Service. */
export const makeDescribeDomainChangeProgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeDomainChangeProgressOperation(),
    ),
  );

/** Returns the configuration of an Amazon OpenSearch Service domain. */
export const makeDescribeDomainConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainConfigOperation()),
  );

/** Returns information about domain and node health, the standby Availability Zone, number of nodes per Availability Zone, and shard count per node. */
export const makeDescribeDomainHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainHealthOperation()),
  );

/** Returns information about domain and nodes, including data nodes, master nodes, ultrawarm nodes, Availability Zone(s), standby nodes, node configurations, and node states. */
export const makeDescribeDomainNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainNodesOperation()),
  );

/** Describes the replication arrangement that a domain participates in, including the domain's role and the state of its relationship with each peer. */
export const makeDescribeDomainReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainReplicationOperation()),
  );

/** Returns domain configuration information about the specified Amazon OpenSearch Service domains. */
export const makeDescribeDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDomainsOperation()),
  );

/** Describes the progress of a pre-update dry run analysis on an Amazon OpenSearch Service domain. For more information, see Determining whether a change will cause a blue/green deployment. */
export const makeDescribeDryRunProgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeDryRunProgressOperation()),
  );

/** Lists all the inbound cross-cluster search connections for a destination (remote) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeInboundConnectionsPages to read subsequent pages. */
export const makeDescribeInboundConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInboundConnectionsOperation()),
  );

/** Describes the details of an existing insight for an Amazon OpenSearch Service domain. Returns detailed fields associated with the specified insight, such as text descriptions and metric data. */
export const makeDescribeInsightDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInsightDetailsOperation()),
  );

/** Describes the instance count, storage, and master node limits for a given OpenSearch or Elasticsearch version and instance type. */
export const makeDescribeInstanceTypeLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeInstanceTypeLimitsOperation()),
  );

/** Lists all the outbound cross-cluster connections for a local (source) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service. This call returns one page. Use describeOutboundConnectionsPages to read subsequent pages. */
export const makeDescribeOutboundConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeOutboundConnectionsOperation(),
    ),
  );

/** Describes all packages available to OpenSearch Service. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use describePackagesPages to read subsequent pages. */
export const makeDescribePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describePackagesOperation()),
  );

/** Describes the available Amazon OpenSearch Service Reserved Instance offerings for a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstanceOfferingsPages to read subsequent pages. */
export const makeDescribeReservedInstanceOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      describeReservedInstanceOfferingsOperation(),
    ),
  );

/** Describes the Amazon OpenSearch Service instances that you have reserved in a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service. This call returns one page. Use describeReservedInstancesPages to read subsequent pages. */
export const makeDescribeReservedInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeReservedInstancesOperation()),
  );

/** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
export const makeDescribeVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(describeVpcEndpointsOperation()),
  );

/** Removes a data source from an OpenSearch application. The application must be in the ACTIVE state. This operation removes the data source saved object from the application and deletes the attachment record. Throws a ConflictException if the specified data source has a PENDING attachment, and a ResourceNotFoundException if the data source is not currently attached to the application. */
export const makeDetachDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(detachDataSourceOperation()),
  );

/** Removes a package from the specified Amazon OpenSearch Service domain. The package can't be in use with any OpenSearch index for the dissociation to succeed. The package is still available in OpenSearch Service for association later. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeDissociatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(dissociatePackageOperation()),
  );

/** Dissociates multiple packages from a domain simultaneously. */
export const makeDissociatePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(dissociatePackagesOperation()),
  );

/** Promotes a secondary domain to primary without coordinating with the current primary. Use this operation when the primary is unreachable and you cannot wait for it to recover. */
export const makeFailoverReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(failoverReplicationOperation()),
  );

/** Retrieves the configuration and status of an existing OpenSearch application. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getApplicationOperation()),
  );

/** Retrieves information about a registered capability for an OpenSearch UI application, including its configuration and current status. */
export const makeGetCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getCapabilityOperation()),
  );

/** Returns a map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to. */
export const makeGetCompatibleVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getCompatibleVersionsOperation()),
  );

/** Retrieves information about a direct query data source. */
export const makeGetDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDataSourceOperation()),
  );

/** Gets the ARN of the current default application. */
export const makeGetDefaultApplicationSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      getDefaultApplicationSettingOperation(),
    ),
  );

/** Returns detailed configuration information for a specific direct query data source in Amazon OpenSearch Service. */
export const makeGetDirectQueryDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDirectQueryDataSourceOperation()),
  );

/** The status of the maintenance action. */
export const makeGetDomainMaintenanceStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getDomainMaintenanceStatusOperation()),
  );

/** Retrieves information about an OpenSearch index including its schema and semantic enrichment configuration. Use this operation to view the current index structure and semantic search settings. */
export const makeGetIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getIndexOperation()),
  );

/** Returns information about an ingestion job, including its configuration, status, and processing state. */
export const makeGetIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getIngestionJobOperation()),
  );

/** Returns information about an ingestion stream, including its configuration, status, and processing state. */
export const makeGetIngestionStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getIngestionStreamOperation()),
  );

/** Retrieves the current status and progress of a migration job, including the number of exported and imported objects and error details if the migration failed. */
export const makeGetMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getMigrationOperation()),
  );

/** Returns a list of Amazon OpenSearch Service package versions, along with their creation time, commit message, and plugin properties (if the package is a zip plugin package). For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
export const makeGetPackageVersionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getPackageVersionHistoryOperation()),
  );

/** Retrieves the complete history of the last 10 upgrades performed on an Amazon OpenSearch Service domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
export const makeGetUpgradeHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getUpgradeHistoryOperation()),
  );

/** Returns the most recent status of the last upgrade or upgrade eligibility check performed on an Amazon OpenSearch Service domain. */
export const makeGetUpgradeStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(getUpgradeStatusOperation()),
  );

/** Submits feedback for an existing insight in an Amazon OpenSearch Service domain. Allows users to provide a thumbs up or thumbs down rating and optional text feedback for a specific insight. */
export const makeInsightFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(insightFeedbackOperation()),
  );

/** Lists all OpenSearch applications under your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listApplicationsOperation()),
  );

/** Returns a paginated list of all data source attachments for an OpenSearch application, including attachments in all states (PENDING, ATTACHED, and FAILED). */
export const makeListDataSourceAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDataSourceAttachmentsOperation()),
  );

/** Lists direct-query data sources for a specific domain. For more information, see For more information, see Working with Amazon OpenSearch Service direct queries with Amazon S3. */
export const makeListDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDataSourcesOperation()),
  );

/** Lists an inventory of all the direct query data sources that you have configured within Amazon OpenSearch Service. */
export const makeListDirectQueryDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDirectQueryDataSourcesOperation()),
  );

/** A list of maintenance actions for the domain. This call returns one page. Use listDomainMaintenancesPages to read subsequent pages. */
export const makeListDomainMaintenances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainMaintenancesOperation()),
  );

/** Returns the names of all Amazon OpenSearch Service domains owned by the current user in the active Region. */
export const makeListDomainNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainNamesOperation()),
  );

/** Lists all Amazon OpenSearch Service domains associated with a given package. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
export const makeListDomainsForPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listDomainsForPackageOperation()),
  );

/** Returns a list of ingestion jobs in a domain. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
export const makeListIngestionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listIngestionJobsOperation()),
  );

/** Returns a list of ingestion streams in a domain. This call returns one page. Use listIngestionStreamsPages to read subsequent pages. */
export const makeListIngestionStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listIngestionStreamsOperation()),
  );

/** Lists insights for an Amazon OpenSearch Service domain or Amazon Web Services account. Returns a paginated list of insights based on the specified entity, filters, time range, and sort order. */
export const makeListInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listInsightsOperation()),
  );

/** Lists all instance types and available features for a given OpenSearch or Elasticsearch version. This call returns one page. Use listInstanceTypeDetailsPages to read subsequent pages. */
export const makeListInstanceTypeDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listInstanceTypeDetailsOperation()),
  );

/** Lists migration jobs for an Amazon OpenSearch Service application. You can filter results by migration status. Use pagination to ensure that the operation returns quickly and successfully. */
export const makeListMigrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listMigrationsOperation()),
  );

/** Lists all packages associated with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
export const makeListPackagesForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listPackagesForDomainOperation()),
  );

/** Retrieves a list of configuration changes that are scheduled for a domain. These changes can be service software updates or blue/green Auto-Tune enhancements. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
export const makeListScheduledActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listScheduledActionsOperation()),
  );

/** Returns all resource tags for an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listTagsOperation()),
  );

/** Lists all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports. This call returns one page. Use listVersionsPages to read subsequent pages. */
export const makeListVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVersionsOperation()),
  );

/** Retrieves information about each Amazon Web Services principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeListVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointAccessOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current Amazon Web Services account and Region. */
export const makeListVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointsOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
export const makeListVpcEndpointsForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(listVpcEndpointsForDomainOperation()),
  );

/** Allows you to purchase Amazon OpenSearch Service Reserved Instances. */
export const makePurchaseReservedInstanceOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      purchaseReservedInstanceOfferingOperation(),
    ),
  );

/** Sets the default application to the application with the specified ARN. */
export const makePutDefaultApplicationSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      putDefaultApplicationSettingOperation(),
    ),
  );

/** Registers a capability for an OpenSearch UI application. Use this operation to enable specific capabilities, such as AI features, for a given application. The capability configuration defines the type and settings of the capability to register. For more information about the AI features, see Agentic AI for OpenSearch UI. */
export const makeRegisterCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(registerCapabilityOperation()),
  );

/** Allows the remote Amazon OpenSearch Service domain owner to reject an inbound cross-cluster connection request. */
export const makeRejectInboundConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(rejectInboundConnectionOperation()),
  );

/** Stops replicating a domain to its peer. Replication ends for both domains, and each domain keeps the data it holds at that point. Neither domain is deleted. */
export const makeRemoveReplicationPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(removeReplicationPeerOperation()),
  );

/** Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(removeTagsOperation()),
  );

/** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
export const makeRevokeVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(revokeVpcEndpointAccessOperation()),
  );

/** Rolls back a service software update for a domain to the previous version. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeRollbackServiceSoftwareUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      rollbackServiceSoftwareUpdateOperation(),
    ),
  );

/** Starts the node maintenance process on the data node. These processes can include a node reboot, an Opensearch or Elasticsearch process restart, or a Dashboard or Kibana restart. */
export const makeStartDomainMaintenance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startDomainMaintenanceOperation()),
  );

/** Initiates a migration job to migrate saved objects from a data source to an Amazon OpenSearch Service application workspace. Saved objects include dashboards, visualizations, index patterns, and searches. You can specify export filters to control the scope of the migration and a conflict resolution strategy for handling existing objects in the target workspace. */
export const makeStartMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startMigrationOperation()),
  );

/** Schedules a service software update for an Amazon OpenSearch Service domain. For more information, see Service software updates in Amazon OpenSearch Service. */
export const makeStartServiceSoftwareUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(startServiceSoftwareUpdateOperation()),
  );

/** Promotes a secondary domain to primary, coordinating with the current primary so that no writes are lost. Use this operation for planned role changes, such as testing your recovery procedure or moving write traffic to another Region. */
export const makeSwitchoverReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(switchoverReplicationOperation()),
  );

/** Updates the configuration and settings of an existing OpenSearch application. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateApplicationOperation()),
  );

/** Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request. */
export const makeUpdateClone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateCloneOperation()),
  );

/** Updates a direct-query data source. For more information, see Working with Amazon OpenSearch Service data source integrations with Amazon S3. */
export const makeUpdateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateDataSourceOperation()),
  );

/** Updates the configuration or properties of an existing direct query data source in Amazon OpenSearch Service. */
export const makeUpdateDirectQueryDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(
      updateDirectQueryDataSourceOperation(),
    ),
  );

/** Modifies the cluster configuration of the specified Amazon OpenSearch Service domain. */
export const makeUpdateDomainConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateDomainConfigOperation()),
  );

/** Updates an existing OpenSearch index schema and semantic enrichment configuration. This operation allows modification of field mappings and semantic search settings for text fields. Changes to semantic enrichment configuration will apply to newly ingested documents. */
export const makeUpdateIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateIndexOperation()),
  );

/** Updates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service. */
export const makeUpdatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updatePackageOperation()),
  );

/** Updates the scope of a package. Scope of the package defines users who can view and associate a package. */
export const makeUpdatePackageScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updatePackageScopeOperation()),
  );

/** Reschedules a planned domain configuration change for a later time. This change can be a scheduled service software update or a blue/green Auto-Tune enhancement. */
export const makeUpdateScheduledAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateScheduledActionOperation()),
  );

/** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeUpdateVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(updateVpcEndpointOperation()),
  );

/** Allows you to either upgrade your Amazon OpenSearch Service domain or perform an upgrade eligibility check to a compatible version of OpenSearch or Elasticsearch. */
export const makeUpgradeDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchService)(upgradeDomainOperation()),
  );

/** The makeOpenSearchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOpenSearchClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listIngestionJobsOperationDefinition = listIngestionJobsOperation();
  const listIngestionStreamsOperationDefinition =
    listIngestionStreamsOperation();
  const listInstanceTypeDetailsOperationDefinition =
    listInstanceTypeDetailsOperation();
  const listPackagesForDomainOperationDefinition =
    listPackagesForDomainOperation();
  const listScheduledActionsOperationDefinition =
    listScheduledActionsOperation();
  const listVersionsOperationDefinition = listVersionsOperation();
  return {
    /** Allows the destination Amazon OpenSearch Service domain owner to accept an inbound cross-cluster search connection request. For more information, see Cross-cluster search for Amazon OpenSearch Service. */
    acceptInboundConnection: bindOperation(acceptInboundConnectionOperation()),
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
    /** Cancels an in-progress ingestion job. Documents that were already indexed before the cancellation remain in the index. */
    cancelIngestionJob: bindOperation(cancelIngestionJobOperation()),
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
    /** Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3 bucket into an index in an OpenSearch Service domain. An ingestion job scans the source bucket, indexes the documents it finds, and then completes. To continuously ingest new data as it arrives, use CreateIngestionStream instead. */
    createIngestionJob: bindOperation(createIngestionJobOperation()),
    /** Creates an ingestion stream that continuously ingests data from Amazon S3 buckets into an index in an OpenSearch Service domain. An ingestion stream processes Amazon S3 event notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The stream continues to ingest data until you delete it. To perform a one-time bulk ingestion instead, use CreateIngestionJob. */
    createIngestionStream: bindOperation(createIngestionStreamOperation()),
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
    deleteInboundConnection: bindOperation(deleteInboundConnectionOperation()),
    /** Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone. */
    deleteIndex: bindOperation(deleteIndexOperation()),
    /** Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index. */
    deleteIngestionStream: bindOperation(deleteIngestionStreamOperation()),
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
    /** Returns information about an ingestion job, including its configuration, status, and processing state. */
    getIngestionJob: bindOperation(getIngestionJobOperation()),
    /** Returns information about an ingestion stream, including its configuration, status, and processing state. */
    getIngestionStream: bindOperation(getIngestionStreamOperation()),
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
    /** Returns a list of ingestion jobs in a domain. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
    listIngestionJobs: bindOperation(listIngestionJobsOperationDefinition),
    /** Returns a list of ingestion streams in a domain. This call returns one page. Use listIngestionStreamsPages to read subsequent pages. */
    listIngestionStreams: bindOperation(
      listIngestionStreamsOperationDefinition,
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
    rejectInboundConnection: bindOperation(rejectInboundConnectionOperation()),
    /** Stops replicating a domain to its peer. Replication ends for both domains, and each domain keeps the data it holds at that point. Neither domain is deleted. */
    removeReplicationPeer: bindOperation(removeReplicationPeerOperation()),
    /** Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources. Success means AWS accepted the request. */
    removeTags: bindOperation(removeTagsOperation()),
    /** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
    revokeVpcEndpointAccess: bindOperation(revokeVpcEndpointAccessOperation()),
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
    /** Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request. */
    updateClone: bindOperation(updateCloneOperation()),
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
    listIngestionJobsPages: bindOperationPages(
      listIngestionJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIngestionStreamsPages: bindOperationPages(
      listIngestionStreamsOperationDefinition,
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
});
