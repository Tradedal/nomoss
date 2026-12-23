import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ArchiveApplicationRequest,
  ArchiveApplicationResponseContent,
  ArchiveWaveRequest,
  ArchiveWaveResponseContent,
  AssociateApplicationsRequest,
  AssociateSourceServersRequest,
  ChangeServerLifeCycleStateRequest,
  ChangeServerLifeCycleStateResponseContent,
  ConflictException,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  CreateConnectorRequest,
  CreateConnectorResponseContent,
  CreateLaunchConfigurationTemplateRequest,
  CreateLaunchConfigurationTemplateResponseContent,
  CreateNetworkMigrationDefinitionRequest,
  CreateNetworkMigrationDefinitionResponseContent,
  CreateRemoteSourceActionRequest,
  CreateRemoteSourceActionResponseContent,
  CreateReplicationConfigurationTemplateRequest,
  CreateReplicationConfigurationTemplateResponseContent,
  CreateWaveRequest,
  CreateWaveResponseContent,
  DeleteApplicationRequest,
  DeleteConnectorRequest,
  DeleteJobRequest,
  DeleteLaunchConfigurationTemplateRequest,
  DeleteNetworkMigrationDefinitionRequest,
  DeleteRemoteSourceActionRequest,
  DeleteReplicationConfigurationTemplateRequest,
  DeleteSourceServerRequest,
  DeleteVcenterClientRequest,
  DeleteWaveRequest,
  DescribeJobLogItemsRequest,
  DescribeJobLogItemsResponseContent,
  DescribeJobsRequest,
  DescribeJobsResponseContent,
  DescribeLaunchConfigurationTemplatesRequest,
  DescribeLaunchConfigurationTemplatesResponseContent,
  DescribeReplicationConfigurationTemplatesRequest,
  DescribeReplicationConfigurationTemplatesResponseContent,
  DescribeSourceServersRequest,
  DescribeSourceServersResponseContent,
  DescribeVcenterClientsRequest,
  DescribeVcenterClientsResponseContent,
  DisassociateApplicationsRequest,
  DisassociateSourceServersRequest,
  DisconnectFromServiceRequest,
  DisconnectFromServiceResponseContent,
  FinalizeCutoverRequest,
  FinalizeCutoverResponseContent,
  GetLaunchConfigurationDefaultsRequest,
  GetLaunchConfigurationDefaultsResponseContent,
  GetLaunchConfigurationRequest,
  GetLaunchConfigurationResponseContent,
  GetNetworkMigrationDefinitionRequest,
  GetNetworkMigrationDefinitionResponseContent,
  GetNetworkMigrationMapperSegmentConstructRequest,
  GetNetworkMigrationMapperSegmentConstructResponseContent,
  GetReplicationConfigurationRequest,
  GetReplicationConfigurationResponseContent,
  InitializeServiceRequest,
  InternalServerException,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListConnectorsRequest,
  ListConnectorsResponseContent,
  ListExportErrorsRequest,
  ListExportErrorsResponseContent,
  ListExportsRequest,
  ListExportsResponseContent,
  ListImportErrorsRequest,
  ListImportErrorsResponseContent,
  ListImportFileEnrichmentsRequest,
  ListImportFileEnrichmentsResponseContent,
  ListImportsRequest,
  ListImportsResponseContent,
  ListManagedAccountsRequest,
  ListManagedAccountsResponseContent,
  ListNetworkMigrationAnalysesRequest,
  ListNetworkMigrationAnalysesResponseContent,
  ListNetworkMigrationAnalysisResultsRequest,
  ListNetworkMigrationAnalysisResultsResponseContent,
  ListNetworkMigrationCodeGenerationSegmentsRequest,
  ListNetworkMigrationCodeGenerationSegmentsResponseContent,
  ListNetworkMigrationCodeGenerationsRequest,
  ListNetworkMigrationCodeGenerationsResponseContent,
  ListNetworkMigrationDefinitionsRequest,
  ListNetworkMigrationDefinitionsResponseContent,
  ListNetworkMigrationDeployedStacksRequest,
  ListNetworkMigrationDeployedStacksResponseContent,
  ListNetworkMigrationDeploymentsRequest,
  ListNetworkMigrationDeploymentsResponseContent,
  ListNetworkMigrationExecutionsRequest,
  ListNetworkMigrationExecutionsResponseContent,
  ListNetworkMigrationInsightsRequest,
  ListNetworkMigrationInsightsResponseContent,
  ListNetworkMigrationMapperSegmentConstructsRequest,
  ListNetworkMigrationMapperSegmentConstructsResponseContent,
  ListNetworkMigrationMapperSegmentsRequest,
  ListNetworkMigrationMapperSegmentsResponseContent,
  ListNetworkMigrationMappingsRequest,
  ListNetworkMigrationMappingsResponseContent,
  ListNetworkMigrationMappingUpdatesRequest,
  ListNetworkMigrationMappingUpdatesResponseContent,
  ListRemoteSourceActionInvocationResultsRequest,
  ListRemoteSourceActionInvocationResultsResponseContent,
  ListRemoteSourceActionInvocationsRequest,
  ListRemoteSourceActionInvocationsResponseContent,
  ListRemoteSourceActionJobsRequest,
  ListRemoteSourceActionJobsResponseContent,
  ListRemoteSourceActionsRequest,
  ListRemoteSourceActionsResponseContent,
  ListSourceServerActionsRequest,
  ListSourceServerActionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTemplateActionsRequest,
  ListTemplateActionsResponseContent,
  ListWavesRequest,
  ListWavesResponseContent,
  MarkAsArchivedRequest,
  MarkAsArchivedResponseContent,
  PauseReplicationRequest,
  PauseReplicationResponseContent,
  PutSourceServerActionRequest,
  PutSourceServerActionResponseContent,
  PutTemplateActionRequest,
  PutTemplateActionResponseContent,
  RemoveSourceServerActionRequest,
  RemoveTemplateActionRequest,
  ResourceNotFoundException,
  ResumeReplicationRequest,
  ResumeReplicationResponseContent,
  RetryDataReplicationRequest,
  RetryDataReplicationResponseContent,
  ServiceQuotaExceededException,
  StartCutoverRequest,
  StartCutoverResponseContent,
  StartExportRequest,
  StartExportResponseContent,
  StartImportFileEnrichmentRequest,
  StartImportFileEnrichmentResponseContent,
  StartImportRequest,
  StartImportResponseContent,
  StartNetworkMigrationAnalysisRequest,
  StartNetworkMigrationAnalysisResponseContent,
  StartNetworkMigrationCodeGenerationRequest,
  StartNetworkMigrationCodeGenerationResponseContent,
  StartNetworkMigrationDeploymentRequest,
  StartNetworkMigrationDeploymentResponseContent,
  StartNetworkMigrationMappingRequest,
  StartNetworkMigrationMappingResponseContent,
  StartNetworkMigrationMappingUpdateRequest,
  StartNetworkMigrationMappingUpdateResponseContent,
  StartRemoteSourceActionJobRequest,
  StartRemoteSourceActionJobResponseContent,
  StartReplicationRequest,
  StartReplicationResponseContent,
  StartTestRequest,
  StartTestResponseContent,
  StopReplicationRequest,
  StopReplicationResponseContent,
  TagResourceRequest,
  TerminateTargetInstancesRequest,
  TerminateTargetInstancesResponseContent,
  ThrottlingException,
  UnarchiveApplicationRequest,
  UnarchiveApplicationResponseContent,
  UnarchiveWaveRequest,
  UnarchiveWaveResponseContent,
  UninitializedAccountException,
  UntagResourceRequest,
  UpdateApplicationRequest,
  UpdateApplicationResponseContent,
  UpdateConnectorRequest,
  UpdateConnectorResponseContent,
  UpdateLaunchConfigurationDefaultsRequest,
  UpdateLaunchConfigurationDefaultsResponseContent,
  UpdateLaunchConfigurationRequest,
  UpdateLaunchConfigurationResponseContent,
  UpdateLaunchConfigurationTemplateRequest,
  UpdateLaunchConfigurationTemplateResponseContent,
  UpdateNetworkMigrationDefinitionRequest,
  UpdateNetworkMigrationDefinitionResponseContent,
  UpdateNetworkMigrationMapperSegmentRequest,
  UpdateNetworkMigrationMapperSegmentResponseContent,
  UpdateRemoteSourceActionRequest,
  UpdateRemoteSourceActionResponseContent,
  UpdateReplicationConfigurationRequest,
  UpdateReplicationConfigurationResponseContent,
  UpdateReplicationConfigurationTemplateRequest,
  UpdateReplicationConfigurationTemplateResponseContent,
  UpdateSourceServerReplicationTypeRequest,
  UpdateSourceServerReplicationTypeResponseContent,
  UpdateSourceServerRequest,
  UpdateSourceServerResponseContent,
  UpdateWaveRequest,
  UpdateWaveResponseContent,
  ValidationException,
} from "./schemas.js";

export const mgnService: AwsServiceDefinition = {
  service: "com.amazonaws.mgn#ApplicationMigrationService",
  version: "2020-02-26",
  protocol: "restJson1",
  signingName: "mgn",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgn.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgn.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgn.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgn.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgn.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgn.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgn-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgn-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgn-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgn-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgn-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgn-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgn.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgn.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgn.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgn.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgn.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgn.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgn-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgn-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgn-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgn-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgn-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgn-fips.{region}.api.amazonwebservices.eu",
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

const mgnErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mgnErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const mgnErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const mgnErrorUninitializedAccountException = {
  name: "UninitializedAccountException",
  retryable: null,
  schema: UninitializedAccountException,
};

const mgnErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const mgnErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const mgnErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const mgnErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const archiveApplicationOperation = () =>
  ({
    name: "ArchiveApplication",
    method: "POST",
    path: "/ArchiveApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ArchiveApplicationRequest.mapFields(
        pick(["accountID", "applicationID"]),
      ),
    },
    input: ArchiveApplicationRequest,
    output: ArchiveApplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const archiveWaveOperation = () =>
  ({
    name: "ArchiveWave",
    method: "POST",
    path: "/ArchiveWave",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ArchiveWaveRequest.mapFields(pick(["accountID", "waveID"])),
    },
    input: ArchiveWaveRequest,
    output: ArchiveWaveResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const associateApplicationsOperation = () =>
  ({
    name: "AssociateApplications",
    method: "POST",
    path: "/AssociateApplications",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateApplicationsRequest.mapFields(
        pick(["accountID", "waveID", "applicationIDs"]),
      ),
    },
    input: AssociateApplicationsRequest,
    output: Empty(200),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const associateSourceServersOperation = () =>
  ({
    name: "AssociateSourceServers",
    method: "POST",
    path: "/AssociateSourceServers",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateSourceServersRequest.mapFields(
        pick(["accountID", "sourceServerIDs", "applicationID"]),
      ),
    },
    input: AssociateSourceServersRequest,
    output: Empty(200),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const changeServerLifeCycleStateOperation = () =>
  ({
    name: "ChangeServerLifeCycleState",
    method: "POST",
    path: "/ChangeServerLifeCycleState",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ChangeServerLifeCycleStateRequest.mapFields(
        pick(["accountID", "sourceServerID", "lifeCycle"]),
      ),
    },
    input: ChangeServerLifeCycleStateRequest,
    output: ChangeServerLifeCycleStateResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/CreateApplication",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateApplicationRequest.mapFields(
        pick(["accountID", "name", "description", "tags"]),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/CreateConnector",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateConnectorRequest.mapFields(
        pick(["ssmInstanceID", "name", "tags", "ssmCommandConfig"]),
      ),
    },
    input: CreateConnectorRequest,
    output: CreateConnectorResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const createLaunchConfigurationTemplateOperation = () =>
  ({
    name: "CreateLaunchConfigurationTemplate",
    method: "POST",
    path: "/CreateLaunchConfigurationTemplate",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateLaunchConfigurationTemplateRequest.mapFields(
        pick([
          "copyPrivateIp",
          "parametersEncryptionKey",
          "mapAutoTaggingKey",
          "launchDisposition",
          "bootMode",
          "tags",
          "enableMapAutoTagging",
          "smallVolumeConf",
          "smallVolumeMaxSize",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "associatePublicIpAddress",
          "enableParametersEncryption",
          "mapAutoTaggingMpeID",
          "postLaunchActions",
          "licensing",
          "largeVolumeConf",
        ]),
      ),
    },
    input: CreateLaunchConfigurationTemplateRequest,
    output: CreateLaunchConfigurationTemplateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const createNetworkMigrationDefinitionOperation = () =>
  ({
    name: "CreateNetworkMigrationDefinition",
    method: "POST",
    path: "/network-migration/CreateNetworkMigrationDefinition",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateNetworkMigrationDefinitionRequest.mapFields(
        pick([
          "targetS3Configuration",
          "cidrMappings",
          "clientToken",
          "scopeTags",
          "name",
          "sourceConfigurations",
          "description",
          "targetNetwork",
          "vpcProvisioningStrategy",
          "definitionType",
          "targetDeployment",
          "tags",
        ]),
      ),
    },
    input: CreateNetworkMigrationDefinitionRequest,
    output: CreateNetworkMigrationDefinitionResponseContent,
    errors: [
      mgnErrorServiceQuotaExceededException,
      mgnErrorValidationException,
    ],
  }) as const;

const createRemoteSourceActionOperation = () =>
  ({
    name: "CreateRemoteSourceAction",
    method: "POST",
    path: "/CreateRemoteSourceAction",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateRemoteSourceActionRequest.mapFields(
        pick([
          "accountID",
          "ssmParameterName",
          "name",
          "description",
          "timeoutSeconds",
          "operatingSystem",
          "tags",
        ]),
      ),
    },
    input: CreateRemoteSourceActionRequest,
    output: CreateRemoteSourceActionResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const createReplicationConfigurationTemplateOperation = () =>
  ({
    name: "CreateReplicationConfigurationTemplate",
    method: "POST",
    path: "/CreateReplicationConfigurationTemplate",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateReplicationConfigurationTemplateRequest.mapFields(
        pick([
          "outpostSnapshotLocation",
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "storeSnapshotOnLocalZone",
          "replicationServerInstanceType",
          "tags",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "bandwidthThrottling",
          "createPublicIP",
          "internetProtocol",
          "storageConfiguration",
          "useFipsEndpoint",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: CreateReplicationConfigurationTemplateRequest,
    output: CreateReplicationConfigurationTemplateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const createWaveOperation = () =>
  ({
    name: "CreateWave",
    method: "POST",
    path: "/CreateWave",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateWaveRequest.mapFields(
        pick(["accountID", "name", "description", "tags"]),
      ),
    },
    input: CreateWaveRequest,
    output: CreateWaveResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/DeleteApplication",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteApplicationRequest.mapFields(
        pick(["accountID", "applicationID"]),
      ),
    },
    input: DeleteApplicationRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "POST",
    path: "/DeleteConnector",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteConnectorRequest.mapFields(pick(["connectorID"])),
    },
    input: DeleteConnectorRequest,
    output: Empty(204),
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "POST",
    path: "/DeleteJob",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteJobRequest.mapFields(pick(["jobID", "accountID"])),
    },
    input: DeleteJobRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteLaunchConfigurationTemplateOperation = () =>
  ({
    name: "DeleteLaunchConfigurationTemplate",
    method: "POST",
    path: "/DeleteLaunchConfigurationTemplate",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteLaunchConfigurationTemplateRequest.mapFields(
        pick(["launchConfigurationTemplateID"]),
      ),
    },
    input: DeleteLaunchConfigurationTemplateRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteNetworkMigrationDefinitionOperation = () =>
  ({
    name: "DeleteNetworkMigrationDefinition",
    method: "POST",
    path: "/network-migration/DeleteNetworkMigrationDefinition",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteNetworkMigrationDefinitionRequest.mapFields(
        pick(["networkMigrationDefinitionID"]),
      ),
    },
    input: DeleteNetworkMigrationDefinitionRequest,
    output: Empty(204),
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
    ],
  }) as const;

const deleteRemoteSourceActionOperation = () =>
  ({
    name: "DeleteRemoteSourceAction",
    method: "POST",
    path: "/DeleteRemoteSourceAction",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteRemoteSourceActionRequest.mapFields(
        pick(["remoteSourceActionID", "accountID"]),
      ),
    },
    input: DeleteRemoteSourceActionRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const deleteReplicationConfigurationTemplateOperation = () =>
  ({
    name: "DeleteReplicationConfigurationTemplate",
    method: "POST",
    path: "/DeleteReplicationConfigurationTemplate",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteReplicationConfigurationTemplateRequest.mapFields(
        pick(["replicationConfigurationTemplateID"]),
      ),
    },
    input: DeleteReplicationConfigurationTemplateRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteSourceServerOperation = () =>
  ({
    name: "DeleteSourceServer",
    method: "POST",
    path: "/DeleteSourceServer",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteSourceServerRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: DeleteSourceServerRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const deleteVcenterClientOperation = () =>
  ({
    name: "DeleteVcenterClient",
    method: "POST",
    path: "/DeleteVcenterClient",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteVcenterClientRequest.mapFields(pick(["vcenterClientID"])),
    },
    input: DeleteVcenterClientRequest,
    output: Empty(204),
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const deleteWaveOperation = () =>
  ({
    name: "DeleteWave",
    method: "POST",
    path: "/DeleteWave",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteWaveRequest.mapFields(pick(["accountID", "waveID"])),
    },
    input: DeleteWaveRequest,
    output: Empty(204),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const describeJobLogItemsOperation = () =>
  ({
    name: "DescribeJobLogItems",
    method: "POST",
    path: "/DescribeJobLogItems",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeJobLogItemsRequest.mapFields(
        pick(["jobID", "accountID", "maxResults", "nextToken"]),
      ),
    },
    input: DescribeJobLogItemsRequest,
    output: DescribeJobLogItemsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const describeJobsOperation = () =>
  ({
    name: "DescribeJobs",
    method: "POST",
    path: "/DescribeJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeJobsRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeJobsRequest,
    output: DescribeJobsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const describeLaunchConfigurationTemplatesOperation = () =>
  ({
    name: "DescribeLaunchConfigurationTemplates",
    method: "POST",
    path: "/DescribeLaunchConfigurationTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeLaunchConfigurationTemplatesRequest.mapFields(
        pick(["launchConfigurationTemplateIDs", "maxResults", "nextToken"]),
      ),
    },
    input: DescribeLaunchConfigurationTemplatesRequest,
    output: DescribeLaunchConfigurationTemplatesResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const describeReplicationConfigurationTemplatesOperation = () =>
  ({
    name: "DescribeReplicationConfigurationTemplates",
    method: "POST",
    path: "/DescribeReplicationConfigurationTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeReplicationConfigurationTemplatesRequest.mapFields(
        pick([
          "replicationConfigurationTemplateIDs",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: DescribeReplicationConfigurationTemplatesRequest,
    output: DescribeReplicationConfigurationTemplatesResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const describeSourceServersOperation = () =>
  ({
    name: "DescribeSourceServers",
    method: "POST",
    path: "/DescribeSourceServers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeSourceServersRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeSourceServersRequest,
    output: DescribeSourceServersResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const describeVcenterClientsOperation = () =>
  ({
    name: "DescribeVcenterClients",
    method: "GET",
    path: "/DescribeVcenterClients",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeVcenterClientsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: DescribeVcenterClientsRequest,
    output: DescribeVcenterClientsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const disassociateApplicationsOperation = () =>
  ({
    name: "DisassociateApplications",
    method: "POST",
    path: "/DisassociateApplications",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateApplicationsRequest.mapFields(
        pick(["accountID", "waveID", "applicationIDs"]),
      ),
    },
    input: DisassociateApplicationsRequest,
    output: Empty(200),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const disassociateSourceServersOperation = () =>
  ({
    name: "DisassociateSourceServers",
    method: "POST",
    path: "/DisassociateSourceServers",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateSourceServersRequest.mapFields(
        pick(["accountID", "sourceServerIDs", "applicationID"]),
      ),
    },
    input: DisassociateSourceServersRequest,
    output: Empty(200),
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const disconnectFromServiceOperation = () =>
  ({
    name: "DisconnectFromService",
    method: "POST",
    path: "/DisconnectFromService",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisconnectFromServiceRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: DisconnectFromServiceRequest,
    output: DisconnectFromServiceResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const finalizeCutoverOperation = () =>
  ({
    name: "FinalizeCutover",
    method: "POST",
    path: "/FinalizeCutover",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: FinalizeCutoverRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: FinalizeCutoverRequest,
    output: FinalizeCutoverResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const getLaunchConfigurationOperation = () =>
  ({
    name: "GetLaunchConfiguration",
    method: "POST",
    path: "/GetLaunchConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLaunchConfigurationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: GetLaunchConfigurationRequest,
    output: GetLaunchConfigurationResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const getLaunchConfigurationDefaultsOperation = () =>
  ({
    name: "GetLaunchConfigurationDefaults",
    method: "POST",
    path: "/GetLaunchConfigurationDefaults",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLaunchConfigurationDefaultsRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: GetLaunchConfigurationDefaultsRequest,
    output: GetLaunchConfigurationDefaultsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const getNetworkMigrationDefinitionOperation = () =>
  ({
    name: "GetNetworkMigrationDefinition",
    method: "POST",
    path: "/network-migration/GetNetworkMigrationDefinition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetNetworkMigrationDefinitionRequest.mapFields(
        pick(["networkMigrationDefinitionID"]),
      ),
    },
    input: GetNetworkMigrationDefinitionRequest,
    output: GetNetworkMigrationDefinitionResponseContent,
    errors: [mgnErrorAccessDeniedException, mgnErrorResourceNotFoundException],
  }) as const;

const getNetworkMigrationMapperSegmentConstructOperation = () =>
  ({
    name: "GetNetworkMigrationMapperSegmentConstruct",
    method: "POST",
    path: "/network-migration/GetNetworkMigrationMapperSegmentConstruct",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetNetworkMigrationMapperSegmentConstructRequest.mapFields(
        pick([
          "constructID",
          "segmentID",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: GetNetworkMigrationMapperSegmentConstructRequest,
    output: GetNetworkMigrationMapperSegmentConstructResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorValidationException,
    ],
  }) as const;

const getReplicationConfigurationOperation = () =>
  ({
    name: "GetReplicationConfiguration",
    method: "POST",
    path: "/GetReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetReplicationConfigurationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: GetReplicationConfigurationRequest,
    output: GetReplicationConfigurationResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const initializeServiceOperation = () =>
  ({
    name: "InitializeService",
    method: "POST",
    path: "/InitializeService",
    rest: {
      status: 204,
    },
    requestFields: {},
    input: InitializeServiceRequest,
    output: Empty(204),
    errors: [mgnErrorAccessDeniedException, mgnErrorValidationException],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/ListApplications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListApplicationsRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
    errors: [mgnErrorUninitializedAccountException],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/ListConnectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListConnectorsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListConnectorsRequest,
    output: ListConnectorsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listExportErrorsOperation = () =>
  ({
    name: "ListExportErrors",
    method: "POST",
    path: "/ListExportErrors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListExportErrorsRequest.mapFields(
        pick(["maxResults", "nextToken", "exportID"]),
      ),
    },
    input: ListExportErrorsRequest,
    output: ListExportErrorsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listExportsOperation = () =>
  ({
    name: "ListExports",
    method: "POST",
    path: "/ListExports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListExportsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListExportsRequest,
    output: ListExportsResponseContent,
    errors: [mgnErrorUninitializedAccountException],
  }) as const;

const listImportErrorsOperation = () =>
  ({
    name: "ListImportErrors",
    method: "POST",
    path: "/ListImportErrors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImportErrorsRequest.mapFields(
        pick(["importID", "maxResults", "nextToken"]),
      ),
    },
    input: ListImportErrorsRequest,
    output: ListImportErrorsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listImportFileEnrichmentsOperation = () =>
  ({
    name: "ListImportFileEnrichments",
    method: "POST",
    path: "/network-migration/ListImportFileEnrichments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImportFileEnrichmentsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImportFileEnrichmentsRequest,
    output: ListImportFileEnrichmentsResponseContent,
    errors: [mgnErrorValidationException],
  }) as const;

const listImportsOperation = () =>
  ({
    name: "ListImports",
    method: "POST",
    path: "/ListImports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImportsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImportsRequest,
    output: ListImportsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listManagedAccountsOperation = () =>
  ({
    name: "ListManagedAccounts",
    method: "POST",
    path: "/ListManagedAccounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListManagedAccountsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListManagedAccountsRequest,
    output: ListManagedAccountsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationAnalysesOperation = () =>
  ({
    name: "ListNetworkMigrationAnalyses",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationAnalyses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationAnalysesRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationAnalysesRequest,
    output: ListNetworkMigrationAnalysesResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationAnalysisResultsOperation = () =>
  ({
    name: "ListNetworkMigrationAnalysisResults",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationAnalysisResults",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationAnalysisResultsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationAnalysisResultsRequest,
    output: ListNetworkMigrationAnalysisResultsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationCodeGenerationSegmentsOperation = () =>
  ({
    name: "ListNetworkMigrationCodeGenerationSegments",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationCodeGenerationSegments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationCodeGenerationSegmentsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationCodeGenerationSegmentsRequest,
    output: ListNetworkMigrationCodeGenerationSegmentsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationCodeGenerationsOperation = () =>
  ({
    name: "ListNetworkMigrationCodeGenerations",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationCodeGenerations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationCodeGenerationsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationCodeGenerationsRequest,
    output: ListNetworkMigrationCodeGenerationsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationDefinitionsOperation = () =>
  ({
    name: "ListNetworkMigrationDefinitions",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationDefinitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationDefinitionsRequest.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: ListNetworkMigrationDefinitionsRequest,
    output: ListNetworkMigrationDefinitionsResponseContent,
    errors: [mgnErrorAccessDeniedException],
  }) as const;

const listNetworkMigrationDeployedStacksOperation = () =>
  ({
    name: "ListNetworkMigrationDeployedStacks",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationDeployedStacks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationDeployedStacksRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationDeployedStacksRequest,
    output: ListNetworkMigrationDeployedStacksResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationDeploymentsOperation = () =>
  ({
    name: "ListNetworkMigrationDeployments",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationDeployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationDeploymentsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationDeploymentsRequest,
    output: ListNetworkMigrationDeploymentsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationExecutionsOperation = () =>
  ({
    name: "ListNetworkMigrationExecutions",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationExecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationExecutionsRequest.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "filters",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationExecutionsRequest,
    output: ListNetworkMigrationExecutionsResponseContent,
    errors: [mgnErrorAccessDeniedException, mgnErrorResourceNotFoundException],
  }) as const;

const listNetworkMigrationInsightsOperation = () =>
  ({
    name: "ListNetworkMigrationInsights",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationInsights",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationInsightsRequest.mapFields(
        pick([
          "constructID",
          "maxResults",
          "nextToken",
          "segmentID",
          "producerID",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationInsightsRequest,
    output: ListNetworkMigrationInsightsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationMapperSegmentConstructsOperation = () =>
  ({
    name: "ListNetworkMigrationMapperSegmentConstructs",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationMapperSegmentConstructs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationMapperSegmentConstructsRequest.mapFields(
        pick([
          "includeConfiguration",
          "includeEnrichedProperties",
          "maxResults",
          "nextToken",
          "segmentID",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationMapperSegmentConstructsRequest,
    output: ListNetworkMigrationMapperSegmentConstructsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationMapperSegmentsOperation = () =>
  ({
    name: "ListNetworkMigrationMapperSegments",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationMapperSegments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationMapperSegmentsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationMapperSegmentsRequest,
    output: ListNetworkMigrationMapperSegmentsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationMappingUpdatesOperation = () =>
  ({
    name: "ListNetworkMigrationMappingUpdates",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationMappingUpdates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationMappingUpdatesRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationMappingUpdatesRequest,
    output: ListNetworkMigrationMappingUpdatesResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listNetworkMigrationMappingsOperation = () =>
  ({
    name: "ListNetworkMigrationMappings",
    method: "POST",
    path: "/network-migration/ListNetworkMigrationMappings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNetworkMigrationMappingsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: ListNetworkMigrationMappingsRequest,
    output: ListNetworkMigrationMappingsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listRemoteSourceActionInvocationResultsOperation = () =>
  ({
    name: "ListRemoteSourceActionInvocationResults",
    method: "POST",
    path: "/ListRemoteSourceActionInvocationResults",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRemoteSourceActionInvocationResultsRequest.mapFields(
        pick(["accountID", "sourceServerID", "maxResults", "nextToken"]),
      ),
    },
    input: ListRemoteSourceActionInvocationResultsRequest,
    output: ListRemoteSourceActionInvocationResultsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listRemoteSourceActionInvocationsOperation = () =>
  ({
    name: "ListRemoteSourceActionInvocations",
    method: "POST",
    path: "/ListRemoteSourceActionInvocations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRemoteSourceActionInvocationsRequest.mapFields(
        pick([
          "accountID",
          "maxResults",
          "nextToken",
          "filters",
          "remoteSourceActionJobID",
        ]),
      ),
    },
    input: ListRemoteSourceActionInvocationsRequest,
    output: ListRemoteSourceActionInvocationsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listRemoteSourceActionJobsOperation = () =>
  ({
    name: "ListRemoteSourceActionJobs",
    method: "POST",
    path: "/ListRemoteSourceActionJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRemoteSourceActionJobsRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListRemoteSourceActionJobsRequest,
    output: ListRemoteSourceActionJobsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listRemoteSourceActionsOperation = () =>
  ({
    name: "ListRemoteSourceActions",
    method: "POST",
    path: "/ListRemoteSourceActions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRemoteSourceActionsRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListRemoteSourceActionsRequest,
    output: ListRemoteSourceActionsResponseContent,
    errors: [
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const listSourceServerActionsOperation = () =>
  ({
    name: "ListSourceServerActions",
    method: "POST",
    path: "/ListSourceServerActions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSourceServerActionsRequest.mapFields(
        pick([
          "accountID",
          "sourceServerID",
          "maxResults",
          "nextToken",
          "filters",
        ]),
      ),
    },
    input: ListSourceServerActionsRequest,
    output: ListSourceServerActionsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorInternalServerException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const listTemplateActionsOperation = () =>
  ({
    name: "ListTemplateActions",
    method: "POST",
    path: "/ListTemplateActions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTemplateActionsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "filters",
          "launchConfigurationTemplateID",
        ]),
      ),
    },
    input: ListTemplateActionsRequest,
    output: ListTemplateActionsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const listWavesOperation = () =>
  ({
    name: "ListWaves",
    method: "POST",
    path: "/ListWaves",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWavesRequest.mapFields(
        pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListWavesRequest,
    output: ListWavesResponseContent,
    errors: [mgnErrorUninitializedAccountException],
  }) as const;

const markAsArchivedOperation = () =>
  ({
    name: "MarkAsArchived",
    method: "POST",
    path: "/MarkAsArchived",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: MarkAsArchivedRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: MarkAsArchivedRequest,
    output: MarkAsArchivedResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const pauseReplicationOperation = () =>
  ({
    name: "PauseReplication",
    method: "POST",
    path: "/PauseReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PauseReplicationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: PauseReplicationRequest,
    output: PauseReplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const putSourceServerActionOperation = () =>
  ({
    name: "PutSourceServerAction",
    method: "POST",
    path: "/PutSourceServerAction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutSourceServerActionRequest.mapFields(
        pick([
          "documentIdentifier",
          "externalParameters",
          "active",
          "description",
          "documentVersion",
          "accountID",
          "sourceServerID",
          "actionID",
          "timeoutSeconds",
          "mustSucceedForCutover",
          "category",
          "parameters",
          "actionName",
          "order",
        ]),
      ),
    },
    input: PutSourceServerActionRequest,
    output: PutSourceServerActionResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const putTemplateActionOperation = () =>
  ({
    name: "PutTemplateAction",
    method: "POST",
    path: "/PutTemplateAction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutTemplateActionRequest.mapFields(
        pick([
          "documentIdentifier",
          "externalParameters",
          "active",
          "description",
          "launchConfigurationTemplateID",
          "operatingSystem",
          "documentVersion",
          "actionID",
          "timeoutSeconds",
          "mustSucceedForCutover",
          "category",
          "parameters",
          "actionName",
          "order",
        ]),
      ),
    },
    input: PutTemplateActionRequest,
    output: PutTemplateActionResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const removeSourceServerActionOperation = () =>
  ({
    name: "RemoveSourceServerAction",
    method: "POST",
    path: "/RemoveSourceServerAction",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: RemoveSourceServerActionRequest.mapFields(
        pick(["accountID", "sourceServerID", "actionID"]),
      ),
    },
    input: RemoveSourceServerActionRequest,
    output: Empty(204),
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const removeTemplateActionOperation = () =>
  ({
    name: "RemoveTemplateAction",
    method: "POST",
    path: "/RemoveTemplateAction",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: RemoveTemplateActionRequest.mapFields(
        pick(["actionID", "launchConfigurationTemplateID"]),
      ),
    },
    input: RemoveTemplateActionRequest,
    output: Empty(204),
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const resumeReplicationOperation = () =>
  ({
    name: "ResumeReplication",
    method: "POST",
    path: "/ResumeReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResumeReplicationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: ResumeReplicationRequest,
    output: ResumeReplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const retryDataReplicationOperation = () =>
  ({
    name: "RetryDataReplication",
    method: "POST",
    path: "/RetryDataReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RetryDataReplicationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: RetryDataReplicationRequest,
    output: RetryDataReplicationResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startCutoverOperation = () =>
  ({
    name: "StartCutover",
    method: "POST",
    path: "/StartCutover",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartCutoverRequest.mapFields(
        pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: StartCutoverRequest,
    output: StartCutoverResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startExportOperation = () =>
  ({
    name: "StartExport",
    method: "POST",
    path: "/StartExport",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartExportRequest.mapFields(
        pick(["s3Key", "s3BucketOwner", "s3Bucket", "tags"]),
      ),
    },
    input: StartExportRequest,
    output: StartExportResponseContent,
    errors: [
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startImportOperation = () =>
  ({
    name: "StartImport",
    method: "POST",
    path: "/StartImport",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartImportRequest.mapFields(
        pick(["clientToken", "s3BucketSource", "tags"]),
      ),
    },
    input: StartImportRequest,
    output: StartImportResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startImportFileEnrichmentOperation = () =>
  ({
    name: "StartImportFileEnrichment",
    method: "POST",
    path: "/network-migration/StartImportFileEnrichment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartImportFileEnrichmentRequest.mapFields(
        pick([
          "clientToken",
          "s3BucketTarget",
          "s3BucketSource",
          "ipAssignmentStrategy",
        ]),
      ),
    },
    input: StartImportFileEnrichmentRequest,
    output: StartImportFileEnrichmentResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startNetworkMigrationAnalysisOperation = () =>
  ({
    name: "StartNetworkMigrationAnalysis",
    method: "POST",
    path: "/network-migration/StartNetworkMigrationAnalysis",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartNetworkMigrationAnalysisRequest.mapFields(
        pick(["networkMigrationExecutionID", "networkMigrationDefinitionID"]),
      ),
    },
    input: StartNetworkMigrationAnalysisRequest,
    output: StartNetworkMigrationAnalysisResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startNetworkMigrationCodeGenerationOperation = () =>
  ({
    name: "StartNetworkMigrationCodeGeneration",
    method: "POST",
    path: "/network-migration/StartNetworkMigrationCodeGeneration",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartNetworkMigrationCodeGenerationRequest.mapFields(
        pick([
          "codeGenerationOutputFormatTypes",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: StartNetworkMigrationCodeGenerationRequest,
    output: StartNetworkMigrationCodeGenerationResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startNetworkMigrationDeploymentOperation = () =>
  ({
    name: "StartNetworkMigrationDeployment",
    method: "POST",
    path: "/network-migration/StartNetworkMigrationDeployment",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartNetworkMigrationDeploymentRequest.mapFields(
        pick(["networkMigrationExecutionID", "networkMigrationDefinitionID"]),
      ),
    },
    input: StartNetworkMigrationDeploymentRequest,
    output: StartNetworkMigrationDeploymentResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startNetworkMigrationMappingOperation = () =>
  ({
    name: "StartNetworkMigrationMapping",
    method: "POST",
    path: "/network-migration/StartNetworkMigrationMapping",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartNetworkMigrationMappingRequest.mapFields(
        pick([
          "securityGroupMappingStrategy",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: StartNetworkMigrationMappingRequest,
    output: StartNetworkMigrationMappingResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startNetworkMigrationMappingUpdateOperation = () =>
  ({
    name: "StartNetworkMigrationMappingUpdate",
    method: "POST",
    path: "/network-migration/StartNetworkMigrationMappingUpdate",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartNetworkMigrationMappingUpdateRequest.mapFields(
        pick([
          "constructs",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
          "segments",
        ]),
      ),
    },
    input: StartNetworkMigrationMappingUpdateRequest,
    output: StartNetworkMigrationMappingUpdateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const startRemoteSourceActionJobOperation = () =>
  ({
    name: "StartRemoteSourceActionJob",
    method: "POST",
    path: "/StartRemoteSourceActionJob",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartRemoteSourceActionJobRequest.mapFields(
        pick([
          "accountID",
          "remoteSourceActionArns",
          "connectorArn",
          "sourceServerArns",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: StartRemoteSourceActionJobRequest,
    output: StartRemoteSourceActionJobResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startReplicationOperation = () =>
  ({
    name: "StartReplication",
    method: "POST",
    path: "/StartReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartReplicationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: StartReplicationRequest,
    output: StartReplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const startTestOperation = () =>
  ({
    name: "StartTest",
    method: "POST",
    path: "/StartTest",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartTestRequest.mapFields(
        pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: StartTestRequest,
    output: StartTestResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const stopReplicationOperation = () =>
  ({
    name: "StopReplication",
    method: "POST",
    path: "/StopReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopReplicationRequest.mapFields(
        pick(["accountID", "sourceServerID"]),
      ),
    },
    input: StopReplicationRequest,
    output: StopReplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorInternalServerException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const terminateTargetInstancesOperation = () =>
  ({
    name: "TerminateTargetInstances",
    method: "POST",
    path: "/TerminateTargetInstances",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: TerminateTargetInstancesRequest.mapFields(
        pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: TerminateTargetInstancesRequest,
    output: TerminateTargetInstancesResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const unarchiveApplicationOperation = () =>
  ({
    name: "UnarchiveApplication",
    method: "POST",
    path: "/UnarchiveApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UnarchiveApplicationRequest.mapFields(
        pick(["accountID", "applicationID"]),
      ),
    },
    input: UnarchiveApplicationRequest,
    output: UnarchiveApplicationResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const unarchiveWaveOperation = () =>
  ({
    name: "UnarchiveWave",
    method: "POST",
    path: "/UnarchiveWave",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UnarchiveWaveRequest.mapFields(pick(["accountID", "waveID"])),
    },
    input: UnarchiveWaveRequest,
    output: UnarchiveWaveResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorInternalServerException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/UpdateApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateApplicationRequest.mapFields(
        pick(["accountID", "name", "description", "applicationID"]),
      ),
    },
    input: UpdateApplicationRequest,
    output: UpdateApplicationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const updateConnectorOperation = () =>
  ({
    name: "UpdateConnector",
    method: "POST",
    path: "/UpdateConnector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateConnectorRequest.mapFields(
        pick(["connectorID", "name", "ssmCommandConfig"]),
      ),
    },
    input: UpdateConnectorRequest,
    output: UpdateConnectorResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateLaunchConfigurationOperation = () =>
  ({
    name: "UpdateLaunchConfiguration",
    method: "POST",
    path: "/UpdateLaunchConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLaunchConfigurationRequest.mapFields(
        pick([
          "copyPrivateIp",
          "mapAutoTaggingKey",
          "launchDisposition",
          "bootMode",
          "accountID",
          "enableMapAutoTagging",
          "sourceServerID",
          "name",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "mapAutoTaggingMpeID",
          "licensing",
          "postLaunchActions",
        ]),
      ),
    },
    input: UpdateLaunchConfigurationRequest,
    output: UpdateLaunchConfigurationResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateLaunchConfigurationDefaultsOperation = () =>
  ({
    name: "UpdateLaunchConfigurationDefaults",
    method: "POST",
    path: "/UpdateLaunchConfigurationDefaults",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLaunchConfigurationDefaultsRequest.mapFields(
        pick([
          "accountID",
          "sourceServerID",
          "largeVolumeConfiguration",
          "smallVolumeMaxSize",
          "smallVolumeConfiguration",
        ]),
      ),
    },
    input: UpdateLaunchConfigurationDefaultsRequest,
    output: UpdateLaunchConfigurationDefaultsResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateLaunchConfigurationTemplateOperation = () =>
  ({
    name: "UpdateLaunchConfigurationTemplate",
    method: "POST",
    path: "/UpdateLaunchConfigurationTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLaunchConfigurationTemplateRequest.mapFields(
        pick([
          "copyPrivateIp",
          "parametersEncryptionKey",
          "mapAutoTaggingKey",
          "launchConfigurationTemplateID",
          "launchDisposition",
          "bootMode",
          "enableMapAutoTagging",
          "smallVolumeConf",
          "smallVolumeMaxSize",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "associatePublicIpAddress",
          "enableParametersEncryption",
          "mapAutoTaggingMpeID",
          "postLaunchActions",
          "licensing",
          "largeVolumeConf",
        ]),
      ),
    },
    input: UpdateLaunchConfigurationTemplateRequest,
    output: UpdateLaunchConfigurationTemplateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateNetworkMigrationDefinitionOperation = () =>
  ({
    name: "UpdateNetworkMigrationDefinition",
    method: "POST",
    path: "/network-migration/UpdateNetworkMigrationDefinition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateNetworkMigrationDefinitionRequest.mapFields(
        pick([
          "targetS3Configuration",
          "cidrMappings",
          "scopeTags",
          "name",
          "sourceConfigurations",
          "description",
          "targetNetwork",
          "vpcProvisioningStrategy",
          "targetDeployment",
          "definitionType",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: UpdateNetworkMigrationDefinitionRequest,
    output: UpdateNetworkMigrationDefinitionResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateNetworkMigrationMapperSegmentOperation = () =>
  ({
    name: "UpdateNetworkMigrationMapperSegment",
    method: "POST",
    path: "/network-migration/UpdateNetworkMigrationMapperSegment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateNetworkMigrationMapperSegmentRequest.mapFields(
        pick([
          "scopeTags",
          "segmentID",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: UpdateNetworkMigrationMapperSegmentRequest,
    output: UpdateNetworkMigrationMapperSegmentResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateRemoteSourceActionOperation = () =>
  ({
    name: "UpdateRemoteSourceAction",
    method: "POST",
    path: "/UpdateRemoteSourceAction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateRemoteSourceActionRequest.mapFields(
        pick([
          "remoteSourceActionID",
          "accountID",
          "ssmParameterName",
          "name",
          "description",
          "timeoutSeconds",
          "operatingSystem",
        ]),
      ),
    },
    input: UpdateRemoteSourceActionRequest,
    output: UpdateRemoteSourceActionResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateReplicationConfigurationOperation = () =>
  ({
    name: "UpdateReplicationConfiguration",
    method: "POST",
    path: "/UpdateReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateReplicationConfigurationRequest.mapFields(
        pick([
          "outpostSnapshotLocation",
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "storeSnapshotOnLocalZone",
          "replicationServerInstanceType",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "accountID",
          "bandwidthThrottling",
          "sourceServerID",
          "createPublicIP",
          "internetProtocol",
          "replicatedDisks",
          "storageConfiguration",
          "name",
          "useFipsEndpoint",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: UpdateReplicationConfigurationRequest,
    output: UpdateReplicationConfigurationResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateReplicationConfigurationTemplateOperation = () =>
  ({
    name: "UpdateReplicationConfigurationTemplate",
    method: "POST",
    path: "/UpdateReplicationConfigurationTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateReplicationConfigurationTemplateRequest.mapFields(
        pick([
          "outpostSnapshotLocation",
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "storeSnapshotOnLocalZone",
          "replicationServerInstanceType",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "bandwidthThrottling",
          "createPublicIP",
          "internetProtocol",
          "storageConfiguration",
          "replicationConfigurationTemplateID",
          "arn",
          "useFipsEndpoint",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: UpdateReplicationConfigurationTemplateRequest,
    output: UpdateReplicationConfigurationTemplateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateSourceServerOperation = () =>
  ({
    name: "UpdateSourceServer",
    method: "POST",
    path: "/UpdateSourceServer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateSourceServerRequest.mapFields(
        pick([
          "accountID",
          "sourceServerID",
          "connectorAction",
          "userProvidedID",
          "fqdnForActionFramework",
          "platform",
        ]),
      ),
    },
    input: UpdateSourceServerRequest,
    output: UpdateSourceServerResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

const updateSourceServerReplicationTypeOperation = () =>
  ({
    name: "UpdateSourceServerReplicationType",
    method: "POST",
    path: "/UpdateSourceServerReplicationType",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateSourceServerReplicationTypeRequest.mapFields(
        pick(["accountID", "sourceServerID", "replicationType"]),
      ),
    },
    input: UpdateSourceServerReplicationTypeRequest,
    output: UpdateSourceServerReplicationTypeResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
      mgnErrorValidationException,
    ],
  }) as const;

const updateWaveOperation = () =>
  ({
    name: "UpdateWave",
    method: "POST",
    path: "/UpdateWave",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWaveRequest.mapFields(
        pick(["accountID", "name", "description", "waveID"]),
      ),
    },
    input: UpdateWaveRequest,
    output: UpdateWaveResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

/** Archive application. */
export const makeArchiveApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(archiveApplicationOperation()),
  );

/** Archive wave. */
export const makeArchiveWave = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(archiveWaveOperation()),
  );

/** Associate applications to wave. Success means AWS accepted the request. */
export const makeAssociateApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(associateApplicationsOperation()),
  );

/** Associate source servers to application. Success means AWS accepted the request. */
export const makeAssociateSourceServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(associateSourceServersOperation()),
  );

/** Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.) */
export const makeChangeServerLifeCycleState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(changeServerLifeCycleStateOperation()),
  );

/** Create application. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createApplicationOperation()),
  );

/** Create Connector. */
export const makeCreateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createConnectorOperation()),
  );

/** Creates a new Launch Configuration Template. */
export const makeCreateLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createLaunchConfigurationTemplateOperation()),
  );

/** Creates a new network migration definition that specifies the source and target network configuration for a migration. */
export const makeCreateNetworkMigrationDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createNetworkMigrationDefinitionOperation()),
  );

/** Creates a source action, which references a script in AWS Systems Manager Parameter Store that Application Migration Service runs on source environment. */
export const makeCreateRemoteSourceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createRemoteSourceActionOperation()),
  );

/** Creates a new ReplicationConfigurationTemplate. */
export const makeCreateReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      createReplicationConfigurationTemplateOperation(),
    ),
  );

/** Create wave. */
export const makeCreateWave = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createWaveOperation()),
  );

/** Delete application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteApplicationOperation()),
  );

/** Delete Connector. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteConnectorOperation()),
  );

/** Deletes a single Job by ID. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteJobOperation()),
  );

/** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
export const makeDeleteLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteLaunchConfigurationTemplateOperation()),
  );

/** Deletes a network migration definition. This operation removes the migration definition and all associated metadata. Success means AWS accepted the request. */
export const makeDeleteNetworkMigrationDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteNetworkMigrationDefinitionOperation()),
  );

/** Deletes a source action. This operation also deletes the invocation results of the source action. Success means AWS accepted the request. */
export const makeDeleteRemoteSourceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteRemoteSourceActionOperation()),
  );

/** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
export const makeDeleteReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      deleteReplicationConfigurationTemplateOperation(),
    ),
  );

/** Deletes a single source server by ID. Success means AWS accepted the request. */
export const makeDeleteSourceServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteSourceServerOperation()),
  );

/** Deletes a given vCenter client by ID. Success means AWS accepted the request. */
export const makeDeleteVcenterClient = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteVcenterClientOperation()),
  );

/** Delete wave. Success means AWS accepted the request. */
export const makeDeleteWave = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteWaveOperation()),
  );

/** Retrieves detailed job log items with paging. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
export const makeDescribeJobLogItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeJobLogItemsOperation()),
  );

/** Returns a list of Jobs. Use the jobIDs and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDateTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
export const makeDescribeJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeJobsOperation()),
  );

/** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchConfigurationTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      describeLaunchConfigurationTemplatesOperation(),
    ),
  );

/** Lists all ReplicationConfigurationTemplates, filtered by replication configuration template IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeReplicationConfigurationTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      describeReplicationConfigurationTemplatesOperation(),
    ),
  );

/** Retrieves all SourceServers or multiple SourceServers by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
export const makeDescribeSourceServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeSourceServersOperation()),
  );

/** Returns a list of the installed vCenter clients. This call returns one page. Use describeVcenterClientsPages to read subsequent pages. */
export const makeDescribeVcenterClients = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeVcenterClientsOperation()),
  );

/** Disassociate applications from wave. Success means AWS accepted the request. */
export const makeDisassociateApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disassociateApplicationsOperation()),
  );

/** Disassociate source servers from application. Success means AWS accepted the request. */
export const makeDisassociateSourceServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disassociateSourceServersOperation()),
  );

/** Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with Application Migration Service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified. */
export const makeDisconnectFromService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disconnectFromServiceOperation()),
  );

/** Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified. */
export const makeFinalizeCutover = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(finalizeCutoverOperation()),
  );

/** Lists all LaunchConfigurations available, filtered by Source Server IDs. */
export const makeGetLaunchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getLaunchConfigurationOperation()),
  );

/** Gets the launch configuration defaults of a source server: the Amazon Elastic Block Store (Amazon EBS) volume configuration used for the disk mappings created later in the source server's Amazon Elastic Compute Cloud (Amazon EC2) launch template. */
export const makeGetLaunchConfigurationDefaults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getLaunchConfigurationDefaultsOperation()),
  );

/** Retrieves the details of a network migration definition including source and target configurations. */
export const makeGetNetworkMigrationDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getNetworkMigrationDefinitionOperation()),
  );

/** Retrieves detailed information about a specific construct within a mapper segment, including its properties and configuration data. */
export const makeGetNetworkMigrationMapperSegmentConstruct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      getNetworkMigrationMapperSegmentConstructOperation(),
    ),
  );

/** Lists all ReplicationConfigurations, filtered by Source Server ID. */
export const makeGetReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getReplicationConfigurationOperation()),
  );

/** Initialize Application Migration Service. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(initializeServiceOperation()),
  );

/** Retrieves all applications or multiple applications by ID. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listApplicationsOperation()),
  );

/** List Connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listConnectorsOperation()),
  );

/** List export errors. This call returns one page. Use listExportErrorsPages to read subsequent pages. */
export const makeListExportErrors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listExportErrorsOperation()),
  );

/** List exports. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listExportsOperation()),
  );

/** List import errors. This call returns one page. Use listImportErrorsPages to read subsequent pages. */
export const makeListImportErrors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportErrorsOperation()),
  );

/** Lists import file enrichment jobs with optional filtering by job IDs. This call returns one page. Use listImportFileEnrichmentsPages to read subsequent pages. */
export const makeListImportFileEnrichments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportFileEnrichmentsOperation()),
  );

/** List imports. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportsOperation()),
  );

/** List Managed Accounts. This call returns one page. Use listManagedAccountsPages to read subsequent pages. */
export const makeListManagedAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listManagedAccountsOperation()),
  );

/** Lists network migration analysis jobs for a specified execution. Returns information about analysis job status and results. This call returns one page. Use listNetworkMigrationAnalysesPages to read subsequent pages. */
export const makeListNetworkMigrationAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationAnalysesOperation()),
  );

/** Lists the results of network migration analyses, showing connectivity and compatibility findings for migrated resources. This call returns one page. Use listNetworkMigrationAnalysisResultsPages to read subsequent pages. */
export const makeListNetworkMigrationAnalysisResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationAnalysisResultsOperation(),
    ),
  );

/** Lists code generation segments, which represent individual infrastructure components generated as code templates. This call returns one page. Use listNetworkMigrationCodeGenerationSegmentsPages to read subsequent pages. */
export const makeListNetworkMigrationCodeGenerationSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationCodeGenerationSegmentsOperation(),
    ),
  );

/** Lists network migration code generation jobs, which convert network mappings into infrastructure-as-code templates. This call returns one page. Use listNetworkMigrationCodeGenerationsPages to read subsequent pages. */
export const makeListNetworkMigrationCodeGenerations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationCodeGenerationsOperation(),
    ),
  );

/** Lists all network migration definitions in the account, with optional filtering. This call returns one page. Use listNetworkMigrationDefinitionsPages to read subsequent pages. */
export const makeListNetworkMigrationDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationDefinitionsOperation()),
  );

/** Lists CloudFormation stacks that have been deployed as part of the network migration. This call returns one page. Use listNetworkMigrationDeployedStacksPages to read subsequent pages. */
export const makeListNetworkMigrationDeployedStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationDeployedStacksOperation(),
    ),
  );

/** Lists network migration deployment jobs and their current status. This call returns one page. Use listNetworkMigrationDeploymentsPages to read subsequent pages. */
export const makeListNetworkMigrationDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationDeploymentsOperation()),
  );

/** Lists network migration execution instances for a given definition, showing the status and progress of each execution. This call returns one page. Use listNetworkMigrationExecutionsPages to read subsequent pages. */
export const makeListNetworkMigrationExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationExecutionsOperation()),
  );

/** Lists network migration insights for a network migration definition. This call returns one page. Use listNetworkMigrationInsightsPages to read subsequent pages. */
export const makeListNetworkMigrationInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationInsightsOperation()),
  );

/** Lists constructs within a mapper segment, representing individual infrastructure components like VPCs, subnets, or security groups. This call returns one page. Use listNetworkMigrationMapperSegmentConstructsPages to read subsequent pages. */
export const makeListNetworkMigrationMapperSegmentConstructs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMapperSegmentConstructsOperation(),
    ),
  );

/** Lists mapper segments, which represent logical groupings of network resources to be migrated together. This call returns one page. Use listNetworkMigrationMapperSegmentsPages to read subsequent pages. */
export const makeListNetworkMigrationMapperSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMapperSegmentsOperation(),
    ),
  );

/** Lists mapping update jobs, which apply customer modifications to the generated network mappings. This call returns one page. Use listNetworkMigrationMappingUpdatesPages to read subsequent pages. */
export const makeListNetworkMigrationMappingUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMappingUpdatesOperation(),
    ),
  );

/** Lists network migration mapping jobs, which analyze and create relationships between source and target network resources. This call returns one page. Use listNetworkMigrationMappingsPages to read subsequent pages. */
export const makeListNetworkMigrationMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationMappingsOperation()),
  );

/** Lists the latest invocation result of each source action that ran on a source server. This call returns one page. Use listRemoteSourceActionInvocationResultsPages to read subsequent pages. */
export const makeListRemoteSourceActionInvocationResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listRemoteSourceActionInvocationResultsOperation(),
    ),
  );

/** Lists the invocations of a source action job, one for each source server and source action, with optional filtering. This call returns one page. Use listRemoteSourceActionInvocationsPages to read subsequent pages. */
export const makeListRemoteSourceActionInvocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listRemoteSourceActionInvocationsOperation()),
  );

/** Lists the source action jobs in the account, with optional filtering. This call returns one page. Use listRemoteSourceActionJobsPages to read subsequent pages. */
export const makeListRemoteSourceActionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listRemoteSourceActionJobsOperation()),
  );

/** Lists the source actions in the account, with optional filtering. This call returns one page. Use listRemoteSourceActionsPages to read subsequent pages. */
export const makeListRemoteSourceActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listRemoteSourceActionsOperation()),
  );

/** List source server post migration custom actions. This call returns one page. Use listSourceServerActionsPages to read subsequent pages. */
export const makeListSourceServerActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listSourceServerActionsOperation()),
  );

/** List all tags for your Application Migration Service resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listTagsForResourceOperation()),
  );

/** List template post migration custom actions. This call returns one page. Use listTemplateActionsPages to read subsequent pages. */
export const makeListTemplateActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listTemplateActionsOperation()),
  );

/** Retrieves all waves or multiple waves by ID. This call returns one page. Use listWavesPages to read subsequent pages. */
export const makeListWaves = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listWavesOperation()),
  );

/** Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle state that equals DISCONNECTED or CUTOVER. */
export const makeMarkAsArchived = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(markAsArchivedOperation()),
  );

/** Pause Replication. */
export const makePauseReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(pauseReplicationOperation()),
  );

/** Put source server post migration custom action. */
export const makePutSourceServerAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(putSourceServerActionOperation()),
  );

/** Put template post migration custom action. */
export const makePutTemplateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(putTemplateActionOperation()),
  );

/** Remove source server post migration custom action. Success means AWS accepted the request. */
export const makeRemoveSourceServerAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(removeSourceServerActionOperation()),
  );

/** Remove template post migration custom action. Success means AWS accepted the request. */
export const makeRemoveTemplateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(removeTemplateActionOperation()),
  );

/** Resume Replication. */
export const makeResumeReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(resumeReplicationOperation()),
  );

/** Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state. */
export const makeRetryDataReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(retryDataReplicationOperation()),
  );

/** Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER. */
export const makeStartCutover = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startCutoverOperation()),
  );

/** Start export. */
export const makeStartExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startExportOperation()),
  );

/** Start import. */
export const makeStartImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startImportOperation()),
  );

/** Starts an import file enrichment job to process and enrich network migration import files with additional metadata and IP assignment strategies. */
export const makeStartImportFileEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startImportFileEnrichmentOperation()),
  );

/** Starts a network migration analysis job to evaluate connectivity and compatibility of the migration mappings. */
export const makeStartNetworkMigrationAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationAnalysisOperation()),
  );

/** Starts a code generation job to convert network migration mappings into infrastructure-as-code templates. */
export const makeStartNetworkMigrationCodeGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      startNetworkMigrationCodeGenerationOperation(),
    ),
  );

/** Starts a deployment job to create the target network infrastructure based on the generated code templates. */
export const makeStartNetworkMigrationDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationDeploymentOperation()),
  );

/** Starts the network migration mapping process for a given network migration execution. */
export const makeStartNetworkMigrationMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationMappingOperation()),
  );

/** Starts a job to apply customer modifications to network migration mappings, such as changing properties. */
export const makeStartNetworkMigrationMappingUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      startNetworkMigrationMappingUpdateOperation(),
    ),
  );

/** Starts a job that runs a source action on source servers through a connector. */
export const makeStartRemoteSourceActionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startRemoteSourceActionJobOperation()),
  );

/** Start replication for source server irrespective of its replication type. */
export const makeStartReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startReplicationOperation()),
  );

/** Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING. */
export const makeStartTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startTestOperation()),
  );

/** Stop Replication. */
export const makeStopReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(stopReplicationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(tagResourceOperation()),
  );

/** Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER. */
export const makeTerminateTargetInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(terminateTargetInstancesOperation()),
  );

/** Unarchive application. */
export const makeUnarchiveApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(unarchiveApplicationOperation()),
  );

/** Unarchive wave. */
export const makeUnarchiveWave = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(unarchiveWaveOperation()),
  );

/** Deletes the specified set of tags from the specified set of Application Migration Service resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(untagResourceOperation()),
  );

/** Update application. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateApplicationOperation()),
  );

/** Update Connector. */
export const makeUpdateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateConnectorOperation()),
  );

/** Updates multiple LaunchConfigurations by Source Server ID. */
export const makeUpdateLaunchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateLaunchConfigurationOperation()),
  );

/** Updates the launch configuration defaults of a source server. They apply only to disk mappings created later in the source server's Amazon Elastic Compute Cloud (Amazon EC2) launch template, and members you omit keep their current values. */
export const makeUpdateLaunchConfigurationDefaults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateLaunchConfigurationDefaultsOperation()),
  );

/** Updates an existing Launch Configuration Template by ID. */
export const makeUpdateLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateLaunchConfigurationTemplateOperation()),
  );

/** Updates an existing network migration definition with new source or target configurations. */
export const makeUpdateNetworkMigrationDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateNetworkMigrationDefinitionOperation()),
  );

/** Updates a mapper segment's configuration, such as changing its scope tags. */
export const makeUpdateNetworkMigrationMapperSegment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      updateNetworkMigrationMapperSegmentOperation(),
    ),
  );

/** Updates a source action. */
export const makeUpdateRemoteSourceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateRemoteSourceActionOperation()),
  );

/** Allows you to update multiple ReplicationConfigurations by Source Server ID. */
export const makeUpdateReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateReplicationConfigurationOperation()),
  );

/** Updates a ReplicationConfigurationTemplate by ID. */
export const makeUpdateReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      updateReplicationConfigurationTemplateOperation(),
    ),
  );

/** Update Source Server. */
export const makeUpdateSourceServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateSourceServerOperation()),
  );

/** Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type. */
export const makeUpdateSourceServerReplicationType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateSourceServerReplicationTypeOperation()),
  );

/** Update wave. */
export const makeUpdateWave = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateWaveOperation()),
  );

/** The makeMgnClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMgnClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mgnService);
  const bindOperationPages = aws.bindOperationPages(mgnService);
  const describeJobLogItemsOperationDefinition = describeJobLogItemsOperation();
  const describeJobsOperationDefinition = describeJobsOperation();
  const describeLaunchConfigurationTemplatesOperationDefinition =
    describeLaunchConfigurationTemplatesOperation();
  const describeReplicationConfigurationTemplatesOperationDefinition =
    describeReplicationConfigurationTemplatesOperation();
  const describeSourceServersOperationDefinition =
    describeSourceServersOperation();
  const describeVcenterClientsOperationDefinition =
    describeVcenterClientsOperation();
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listConnectorsOperationDefinition = listConnectorsOperation();
  const listExportErrorsOperationDefinition = listExportErrorsOperation();
  const listExportsOperationDefinition = listExportsOperation();
  const listImportErrorsOperationDefinition = listImportErrorsOperation();
  const listImportFileEnrichmentsOperationDefinition =
    listImportFileEnrichmentsOperation();
  const listImportsOperationDefinition = listImportsOperation();
  const listManagedAccountsOperationDefinition = listManagedAccountsOperation();
  const listNetworkMigrationAnalysesOperationDefinition =
    listNetworkMigrationAnalysesOperation();
  const listNetworkMigrationAnalysisResultsOperationDefinition =
    listNetworkMigrationAnalysisResultsOperation();
  const listNetworkMigrationCodeGenerationSegmentsOperationDefinition =
    listNetworkMigrationCodeGenerationSegmentsOperation();
  const listNetworkMigrationCodeGenerationsOperationDefinition =
    listNetworkMigrationCodeGenerationsOperation();
  const listNetworkMigrationDefinitionsOperationDefinition =
    listNetworkMigrationDefinitionsOperation();
  const listNetworkMigrationDeployedStacksOperationDefinition =
    listNetworkMigrationDeployedStacksOperation();
  const listNetworkMigrationDeploymentsOperationDefinition =
    listNetworkMigrationDeploymentsOperation();
  const listNetworkMigrationExecutionsOperationDefinition =
    listNetworkMigrationExecutionsOperation();
  const listNetworkMigrationInsightsOperationDefinition =
    listNetworkMigrationInsightsOperation();
  const listNetworkMigrationMapperSegmentConstructsOperationDefinition =
    listNetworkMigrationMapperSegmentConstructsOperation();
  const listNetworkMigrationMapperSegmentsOperationDefinition =
    listNetworkMigrationMapperSegmentsOperation();
  const listNetworkMigrationMappingUpdatesOperationDefinition =
    listNetworkMigrationMappingUpdatesOperation();
  const listNetworkMigrationMappingsOperationDefinition =
    listNetworkMigrationMappingsOperation();
  const listRemoteSourceActionInvocationResultsOperationDefinition =
    listRemoteSourceActionInvocationResultsOperation();
  const listRemoteSourceActionInvocationsOperationDefinition =
    listRemoteSourceActionInvocationsOperation();
  const listRemoteSourceActionJobsOperationDefinition =
    listRemoteSourceActionJobsOperation();
  const listRemoteSourceActionsOperationDefinition =
    listRemoteSourceActionsOperation();
  const listSourceServerActionsOperationDefinition =
    listSourceServerActionsOperation();
  const listTemplateActionsOperationDefinition = listTemplateActionsOperation();
  const listWavesOperationDefinition = listWavesOperation();
  return {
    /** Archive application. */
    archiveApplication: bindOperation(archiveApplicationOperation()),
    /** Archive wave. */
    archiveWave: bindOperation(archiveWaveOperation()),
    /** Associate applications to wave. Success means AWS accepted the request. */
    associateApplications: bindOperation(associateApplicationsOperation()),
    /** Associate source servers to application. Success means AWS accepted the request. */
    associateSourceServers: bindOperation(associateSourceServersOperation()),
    /** Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.) */
    changeServerLifeCycleState: bindOperation(
      changeServerLifeCycleStateOperation(),
    ),
    /** Create application. */
    createApplication: bindOperation(createApplicationOperation()),
    /** Create Connector. */
    createConnector: bindOperation(createConnectorOperation()),
    /** Creates a new Launch Configuration Template. */
    createLaunchConfigurationTemplate: bindOperation(
      createLaunchConfigurationTemplateOperation(),
    ),
    /** Creates a new network migration definition that specifies the source and target network configuration for a migration. */
    createNetworkMigrationDefinition: bindOperation(
      createNetworkMigrationDefinitionOperation(),
    ),
    /** Creates a source action, which references a script in AWS Systems Manager Parameter Store that Application Migration Service runs on source environment. */
    createRemoteSourceAction: bindOperation(
      createRemoteSourceActionOperation(),
    ),
    /** Creates a new ReplicationConfigurationTemplate. */
    createReplicationConfigurationTemplate: bindOperation(
      createReplicationConfigurationTemplateOperation(),
    ),
    /** Create wave. */
    createWave: bindOperation(createWaveOperation()),
    /** Delete application. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation()),
    /** Delete Connector. Success means AWS accepted the request. */
    deleteConnector: bindOperation(deleteConnectorOperation()),
    /** Deletes a single Job by ID. Success means AWS accepted the request. */
    deleteJob: bindOperation(deleteJobOperation()),
    /** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
    deleteLaunchConfigurationTemplate: bindOperation(
      deleteLaunchConfigurationTemplateOperation(),
    ),
    /** Deletes a network migration definition. This operation removes the migration definition and all associated metadata. Success means AWS accepted the request. */
    deleteNetworkMigrationDefinition: bindOperation(
      deleteNetworkMigrationDefinitionOperation(),
    ),
    /** Deletes a source action. This operation also deletes the invocation results of the source action. Success means AWS accepted the request. */
    deleteRemoteSourceAction: bindOperation(
      deleteRemoteSourceActionOperation(),
    ),
    /** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
    deleteReplicationConfigurationTemplate: bindOperation(
      deleteReplicationConfigurationTemplateOperation(),
    ),
    /** Deletes a single source server by ID. Success means AWS accepted the request. */
    deleteSourceServer: bindOperation(deleteSourceServerOperation()),
    /** Deletes a given vCenter client by ID. Success means AWS accepted the request. */
    deleteVcenterClient: bindOperation(deleteVcenterClientOperation()),
    /** Delete wave. Success means AWS accepted the request. */
    deleteWave: bindOperation(deleteWaveOperation()),
    /** Retrieves detailed job log items with paging. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
    describeJobLogItems: bindOperation(describeJobLogItemsOperationDefinition),
    /** Returns a list of Jobs. Use the jobIDs and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDateTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
    describeJobs: bindOperation(describeJobsOperationDefinition),
    /** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
    describeLaunchConfigurationTemplates: bindOperation(
      describeLaunchConfigurationTemplatesOperationDefinition,
    ),
    /** Lists all ReplicationConfigurationTemplates, filtered by replication configuration template IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
    describeReplicationConfigurationTemplates: bindOperation(
      describeReplicationConfigurationTemplatesOperationDefinition,
    ),
    /** Retrieves all SourceServers or multiple SourceServers by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
    describeSourceServers: bindOperation(
      describeSourceServersOperationDefinition,
    ),
    /** Returns a list of the installed vCenter clients. This call returns one page. Use describeVcenterClientsPages to read subsequent pages. */
    describeVcenterClients: bindOperation(
      describeVcenterClientsOperationDefinition,
    ),
    /** Disassociate applications from wave. Success means AWS accepted the request. */
    disassociateApplications: bindOperation(
      disassociateApplicationsOperation(),
    ),
    /** Disassociate source servers from application. Success means AWS accepted the request. */
    disassociateSourceServers: bindOperation(
      disassociateSourceServersOperation(),
    ),
    /** Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with Application Migration Service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified. */
    disconnectFromService: bindOperation(disconnectFromServiceOperation()),
    /** Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.etaDateTime will be nullified. */
    finalizeCutover: bindOperation(finalizeCutoverOperation()),
    /** Lists all LaunchConfigurations available, filtered by Source Server IDs. */
    getLaunchConfiguration: bindOperation(getLaunchConfigurationOperation()),
    /** Gets the launch configuration defaults of a source server: the Amazon Elastic Block Store (Amazon EBS) volume configuration used for the disk mappings created later in the source server's Amazon Elastic Compute Cloud (Amazon EC2) launch template. */
    getLaunchConfigurationDefaults: bindOperation(
      getLaunchConfigurationDefaultsOperation(),
    ),
    /** Retrieves the details of a network migration definition including source and target configurations. */
    getNetworkMigrationDefinition: bindOperation(
      getNetworkMigrationDefinitionOperation(),
    ),
    /** Retrieves detailed information about a specific construct within a mapper segment, including its properties and configuration data. */
    getNetworkMigrationMapperSegmentConstruct: bindOperation(
      getNetworkMigrationMapperSegmentConstructOperation(),
    ),
    /** Lists all ReplicationConfigurations, filtered by Source Server ID. */
    getReplicationConfiguration: bindOperation(
      getReplicationConfigurationOperation(),
    ),
    /** Initialize Application Migration Service. Success means AWS accepted the request. */
    initializeService: bindOperation(initializeServiceOperation()),
    /** Retrieves all applications or multiple applications by ID. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperationDefinition),
    /** List Connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
    listConnectors: bindOperation(listConnectorsOperationDefinition),
    /** List export errors. This call returns one page. Use listExportErrorsPages to read subsequent pages. */
    listExportErrors: bindOperation(listExportErrorsOperationDefinition),
    /** List exports. This call returns one page. Use listExportsPages to read subsequent pages. */
    listExports: bindOperation(listExportsOperationDefinition),
    /** List import errors. This call returns one page. Use listImportErrorsPages to read subsequent pages. */
    listImportErrors: bindOperation(listImportErrorsOperationDefinition),
    /** Lists import file enrichment jobs with optional filtering by job IDs. This call returns one page. Use listImportFileEnrichmentsPages to read subsequent pages. */
    listImportFileEnrichments: bindOperation(
      listImportFileEnrichmentsOperationDefinition,
    ),
    /** List imports. This call returns one page. Use listImportsPages to read subsequent pages. */
    listImports: bindOperation(listImportsOperationDefinition),
    /** List Managed Accounts. This call returns one page. Use listManagedAccountsPages to read subsequent pages. */
    listManagedAccounts: bindOperation(listManagedAccountsOperationDefinition),
    /** Lists network migration analysis jobs for a specified execution. Returns information about analysis job status and results. This call returns one page. Use listNetworkMigrationAnalysesPages to read subsequent pages. */
    listNetworkMigrationAnalyses: bindOperation(
      listNetworkMigrationAnalysesOperationDefinition,
    ),
    /** Lists the results of network migration analyses, showing connectivity and compatibility findings for migrated resources. This call returns one page. Use listNetworkMigrationAnalysisResultsPages to read subsequent pages. */
    listNetworkMigrationAnalysisResults: bindOperation(
      listNetworkMigrationAnalysisResultsOperationDefinition,
    ),
    /** Lists code generation segments, which represent individual infrastructure components generated as code templates. This call returns one page. Use listNetworkMigrationCodeGenerationSegmentsPages to read subsequent pages. */
    listNetworkMigrationCodeGenerationSegments: bindOperation(
      listNetworkMigrationCodeGenerationSegmentsOperationDefinition,
    ),
    /** Lists network migration code generation jobs, which convert network mappings into infrastructure-as-code templates. This call returns one page. Use listNetworkMigrationCodeGenerationsPages to read subsequent pages. */
    listNetworkMigrationCodeGenerations: bindOperation(
      listNetworkMigrationCodeGenerationsOperationDefinition,
    ),
    /** Lists all network migration definitions in the account, with optional filtering. This call returns one page. Use listNetworkMigrationDefinitionsPages to read subsequent pages. */
    listNetworkMigrationDefinitions: bindOperation(
      listNetworkMigrationDefinitionsOperationDefinition,
    ),
    /** Lists CloudFormation stacks that have been deployed as part of the network migration. This call returns one page. Use listNetworkMigrationDeployedStacksPages to read subsequent pages. */
    listNetworkMigrationDeployedStacks: bindOperation(
      listNetworkMigrationDeployedStacksOperationDefinition,
    ),
    /** Lists network migration deployment jobs and their current status. This call returns one page. Use listNetworkMigrationDeploymentsPages to read subsequent pages. */
    listNetworkMigrationDeployments: bindOperation(
      listNetworkMigrationDeploymentsOperationDefinition,
    ),
    /** Lists network migration execution instances for a given definition, showing the status and progress of each execution. This call returns one page. Use listNetworkMigrationExecutionsPages to read subsequent pages. */
    listNetworkMigrationExecutions: bindOperation(
      listNetworkMigrationExecutionsOperationDefinition,
    ),
    /** Lists network migration insights for a network migration definition. This call returns one page. Use listNetworkMigrationInsightsPages to read subsequent pages. */
    listNetworkMigrationInsights: bindOperation(
      listNetworkMigrationInsightsOperationDefinition,
    ),
    /** Lists constructs within a mapper segment, representing individual infrastructure components like VPCs, subnets, or security groups. This call returns one page. Use listNetworkMigrationMapperSegmentConstructsPages to read subsequent pages. */
    listNetworkMigrationMapperSegmentConstructs: bindOperation(
      listNetworkMigrationMapperSegmentConstructsOperationDefinition,
    ),
    /** Lists mapper segments, which represent logical groupings of network resources to be migrated together. This call returns one page. Use listNetworkMigrationMapperSegmentsPages to read subsequent pages. */
    listNetworkMigrationMapperSegments: bindOperation(
      listNetworkMigrationMapperSegmentsOperationDefinition,
    ),
    /** Lists mapping update jobs, which apply customer modifications to the generated network mappings. This call returns one page. Use listNetworkMigrationMappingUpdatesPages to read subsequent pages. */
    listNetworkMigrationMappingUpdates: bindOperation(
      listNetworkMigrationMappingUpdatesOperationDefinition,
    ),
    /** Lists network migration mapping jobs, which analyze and create relationships between source and target network resources. This call returns one page. Use listNetworkMigrationMappingsPages to read subsequent pages. */
    listNetworkMigrationMappings: bindOperation(
      listNetworkMigrationMappingsOperationDefinition,
    ),
    /** Lists the latest invocation result of each source action that ran on a source server. This call returns one page. Use listRemoteSourceActionInvocationResultsPages to read subsequent pages. */
    listRemoteSourceActionInvocationResults: bindOperation(
      listRemoteSourceActionInvocationResultsOperationDefinition,
    ),
    /** Lists the invocations of a source action job, one for each source server and source action, with optional filtering. This call returns one page. Use listRemoteSourceActionInvocationsPages to read subsequent pages. */
    listRemoteSourceActionInvocations: bindOperation(
      listRemoteSourceActionInvocationsOperationDefinition,
    ),
    /** Lists the source action jobs in the account, with optional filtering. This call returns one page. Use listRemoteSourceActionJobsPages to read subsequent pages. */
    listRemoteSourceActionJobs: bindOperation(
      listRemoteSourceActionJobsOperationDefinition,
    ),
    /** Lists the source actions in the account, with optional filtering. This call returns one page. Use listRemoteSourceActionsPages to read subsequent pages. */
    listRemoteSourceActions: bindOperation(
      listRemoteSourceActionsOperationDefinition,
    ),
    /** List source server post migration custom actions. This call returns one page. Use listSourceServerActionsPages to read subsequent pages. */
    listSourceServerActions: bindOperation(
      listSourceServerActionsOperationDefinition,
    ),
    /** List all tags for your Application Migration Service resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** List template post migration custom actions. This call returns one page. Use listTemplateActionsPages to read subsequent pages. */
    listTemplateActions: bindOperation(listTemplateActionsOperationDefinition),
    /** Retrieves all waves or multiple waves by ID. This call returns one page. Use listWavesPages to read subsequent pages. */
    listWaves: bindOperation(listWavesOperationDefinition),
    /** Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle state that equals DISCONNECTED or CUTOVER. */
    markAsArchived: bindOperation(markAsArchivedOperation()),
    /** Pause Replication. */
    pauseReplication: bindOperation(pauseReplicationOperation()),
    /** Put source server post migration custom action. */
    putSourceServerAction: bindOperation(putSourceServerActionOperation()),
    /** Put template post migration custom action. */
    putTemplateAction: bindOperation(putTemplateActionOperation()),
    /** Remove source server post migration custom action. Success means AWS accepted the request. */
    removeSourceServerAction: bindOperation(
      removeSourceServerActionOperation(),
    ),
    /** Remove template post migration custom action. Success means AWS accepted the request. */
    removeTemplateAction: bindOperation(removeTemplateActionOperation()),
    /** Resume Replication. */
    resumeReplication: bindOperation(resumeReplicationOperation()),
    /** Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state. */
    retryDataReplication: bindOperation(retryDataReplicationOperation()),
    /** Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER. */
    startCutover: bindOperation(startCutoverOperation()),
    /** Start export. */
    startExport: bindOperation(startExportOperation()),
    /** Start import. */
    startImport: bindOperation(startImportOperation()),
    /** Starts an import file enrichment job to process and enrich network migration import files with additional metadata and IP assignment strategies. */
    startImportFileEnrichment: bindOperation(
      startImportFileEnrichmentOperation(),
    ),
    /** Starts a network migration analysis job to evaluate connectivity and compatibility of the migration mappings. */
    startNetworkMigrationAnalysis: bindOperation(
      startNetworkMigrationAnalysisOperation(),
    ),
    /** Starts a code generation job to convert network migration mappings into infrastructure-as-code templates. */
    startNetworkMigrationCodeGeneration: bindOperation(
      startNetworkMigrationCodeGenerationOperation(),
    ),
    /** Starts a deployment job to create the target network infrastructure based on the generated code templates. */
    startNetworkMigrationDeployment: bindOperation(
      startNetworkMigrationDeploymentOperation(),
    ),
    /** Starts the network migration mapping process for a given network migration execution. */
    startNetworkMigrationMapping: bindOperation(
      startNetworkMigrationMappingOperation(),
    ),
    /** Starts a job to apply customer modifications to network migration mappings, such as changing properties. */
    startNetworkMigrationMappingUpdate: bindOperation(
      startNetworkMigrationMappingUpdateOperation(),
    ),
    /** Starts a job that runs a source action on source servers through a connector. */
    startRemoteSourceActionJob: bindOperation(
      startRemoteSourceActionJobOperation(),
    ),
    /** Start replication for source server irrespective of its replication type. */
    startReplication: bindOperation(startReplicationOperation()),
    /** Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING. */
    startTest: bindOperation(startTestOperation()),
    /** Stop Replication. */
    stopReplication: bindOperation(stopReplicationOperation()),
    /** Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER. */
    terminateTargetInstances: bindOperation(
      terminateTargetInstancesOperation(),
    ),
    /** Unarchive application. */
    unarchiveApplication: bindOperation(unarchiveApplicationOperation()),
    /** Unarchive wave. */
    unarchiveWave: bindOperation(unarchiveWaveOperation()),
    /** Deletes the specified set of tags from the specified set of Application Migration Service resources. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Update application. */
    updateApplication: bindOperation(updateApplicationOperation()),
    /** Update Connector. */
    updateConnector: bindOperation(updateConnectorOperation()),
    /** Updates multiple LaunchConfigurations by Source Server ID. */
    updateLaunchConfiguration: bindOperation(
      updateLaunchConfigurationOperation(),
    ),
    /** Updates the launch configuration defaults of a source server. They apply only to disk mappings created later in the source server's Amazon Elastic Compute Cloud (Amazon EC2) launch template, and members you omit keep their current values. */
    updateLaunchConfigurationDefaults: bindOperation(
      updateLaunchConfigurationDefaultsOperation(),
    ),
    /** Updates an existing Launch Configuration Template by ID. */
    updateLaunchConfigurationTemplate: bindOperation(
      updateLaunchConfigurationTemplateOperation(),
    ),
    /** Updates an existing network migration definition with new source or target configurations. */
    updateNetworkMigrationDefinition: bindOperation(
      updateNetworkMigrationDefinitionOperation(),
    ),
    /** Updates a mapper segment's configuration, such as changing its scope tags. */
    updateNetworkMigrationMapperSegment: bindOperation(
      updateNetworkMigrationMapperSegmentOperation(),
    ),
    /** Updates a source action. */
    updateRemoteSourceAction: bindOperation(
      updateRemoteSourceActionOperation(),
    ),
    /** Allows you to update multiple ReplicationConfigurations by Source Server ID. */
    updateReplicationConfiguration: bindOperation(
      updateReplicationConfigurationOperation(),
    ),
    /** Updates a ReplicationConfigurationTemplate by ID. */
    updateReplicationConfigurationTemplate: bindOperation(
      updateReplicationConfigurationTemplateOperation(),
    ),
    /** Update Source Server. */
    updateSourceServer: bindOperation(updateSourceServerOperation()),
    /** Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type. */
    updateSourceServerReplicationType: bindOperation(
      updateSourceServerReplicationTypeOperation(),
    ),
    /** Update wave. */
    updateWave: bindOperation(updateWaveOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobLogItemsPages: bindOperationPages(
      describeJobLogItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobsPages: bindOperationPages(describeJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLaunchConfigurationTemplatesPages: bindOperationPages(
      describeLaunchConfigurationTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationConfigurationTemplatesPages: bindOperationPages(
      describeReplicationConfigurationTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSourceServersPages: bindOperationPages(
      describeSourceServersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVcenterClientsPages: bindOperationPages(
      describeVcenterClientsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(
      listApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectorsPages: bindOperationPages(listConnectorsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportErrorsPages: bindOperationPages(
      listExportErrorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportsPages: bindOperationPages(listExportsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportErrorsPages: bindOperationPages(
      listImportErrorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportFileEnrichmentsPages: bindOperationPages(
      listImportFileEnrichmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportsPages: bindOperationPages(listImportsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedAccountsPages: bindOperationPages(
      listManagedAccountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationAnalysesPages: bindOperationPages(
      listNetworkMigrationAnalysesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationAnalysisResultsPages: bindOperationPages(
      listNetworkMigrationAnalysisResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationCodeGenerationSegmentsPages: bindOperationPages(
      listNetworkMigrationCodeGenerationSegmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationCodeGenerationsPages: bindOperationPages(
      listNetworkMigrationCodeGenerationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationDefinitionsPages: bindOperationPages(
      listNetworkMigrationDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationDeployedStacksPages: bindOperationPages(
      listNetworkMigrationDeployedStacksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationDeploymentsPages: bindOperationPages(
      listNetworkMigrationDeploymentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationExecutionsPages: bindOperationPages(
      listNetworkMigrationExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationInsightsPages: bindOperationPages(
      listNetworkMigrationInsightsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationMapperSegmentConstructsPages: bindOperationPages(
      listNetworkMigrationMapperSegmentConstructsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationMapperSegmentsPages: bindOperationPages(
      listNetworkMigrationMapperSegmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationMappingUpdatesPages: bindOperationPages(
      listNetworkMigrationMappingUpdatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNetworkMigrationMappingsPages: bindOperationPages(
      listNetworkMigrationMappingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRemoteSourceActionInvocationResultsPages: bindOperationPages(
      listRemoteSourceActionInvocationResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRemoteSourceActionInvocationsPages: bindOperationPages(
      listRemoteSourceActionInvocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRemoteSourceActionJobsPages: bindOperationPages(
      listRemoteSourceActionJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRemoteSourceActionsPages: bindOperationPages(
      listRemoteSourceActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourceServerActionsPages: bindOperationPages(
      listSourceServerActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTemplateActionsPages: bindOperationPages(
      listTemplateActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWavesPages: bindOperationPages(listWavesOperationDefinition),
  };
});
