import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ArchiveApplicationRequest as Schemas_ArchiveApplicationRequest,
  ArchiveApplicationResponseContent as Schemas_ArchiveApplicationResponseContent,
  ArchiveWaveRequest as Schemas_ArchiveWaveRequest,
  ArchiveWaveResponseContent as Schemas_ArchiveWaveResponseContent,
  AssociateApplicationsRequest as Schemas_AssociateApplicationsRequest,
  AssociateSourceServersRequest as Schemas_AssociateSourceServersRequest,
  ChangeServerLifeCycleStateRequest as Schemas_ChangeServerLifeCycleStateRequest,
  ChangeServerLifeCycleStateResponseContent as Schemas_ChangeServerLifeCycleStateResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  CreateLaunchConfigurationTemplateRequest as Schemas_CreateLaunchConfigurationTemplateRequest,
  CreateLaunchConfigurationTemplateResponseContent as Schemas_CreateLaunchConfigurationTemplateResponseContent,
  CreateNetworkMigrationDefinitionRequest as Schemas_CreateNetworkMigrationDefinitionRequest,
  CreateNetworkMigrationDefinitionResponseContent as Schemas_CreateNetworkMigrationDefinitionResponseContent,
  CreateReplicationConfigurationTemplateRequest as Schemas_CreateReplicationConfigurationTemplateRequest,
  CreateReplicationConfigurationTemplateResponseContent as Schemas_CreateReplicationConfigurationTemplateResponseContent,
  CreateWaveRequest as Schemas_CreateWaveRequest,
  CreateWaveResponseContent as Schemas_CreateWaveResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteJobRequest as Schemas_DeleteJobRequest,
  DeleteLaunchConfigurationTemplateRequest as Schemas_DeleteLaunchConfigurationTemplateRequest,
  DeleteNetworkMigrationDefinitionRequest as Schemas_DeleteNetworkMigrationDefinitionRequest,
  DeleteReplicationConfigurationTemplateRequest as Schemas_DeleteReplicationConfigurationTemplateRequest,
  DeleteSourceServerRequest as Schemas_DeleteSourceServerRequest,
  DeleteVcenterClientRequest as Schemas_DeleteVcenterClientRequest,
  DeleteWaveRequest as Schemas_DeleteWaveRequest,
  DescribeJobLogItemsRequest as Schemas_DescribeJobLogItemsRequest,
  DescribeJobLogItemsResponseContent as Schemas_DescribeJobLogItemsResponseContent,
  DescribeJobsRequest as Schemas_DescribeJobsRequest,
  DescribeJobsResponseContent as Schemas_DescribeJobsResponseContent,
  DescribeLaunchConfigurationTemplatesRequest as Schemas_DescribeLaunchConfigurationTemplatesRequest,
  DescribeLaunchConfigurationTemplatesResponseContent as Schemas_DescribeLaunchConfigurationTemplatesResponseContent,
  DescribeReplicationConfigurationTemplatesRequest as Schemas_DescribeReplicationConfigurationTemplatesRequest,
  DescribeReplicationConfigurationTemplatesResponseContent as Schemas_DescribeReplicationConfigurationTemplatesResponseContent,
  DescribeSourceServersRequest as Schemas_DescribeSourceServersRequest,
  DescribeSourceServersResponseContent as Schemas_DescribeSourceServersResponseContent,
  DescribeVcenterClientsRequest as Schemas_DescribeVcenterClientsRequest,
  DescribeVcenterClientsResponseContent as Schemas_DescribeVcenterClientsResponseContent,
  DisassociateApplicationsRequest as Schemas_DisassociateApplicationsRequest,
  DisassociateSourceServersRequest as Schemas_DisassociateSourceServersRequest,
  DisconnectFromServiceRequest as Schemas_DisconnectFromServiceRequest,
  DisconnectFromServiceResponseContent as Schemas_DisconnectFromServiceResponseContent,
  FinalizeCutoverRequest as Schemas_FinalizeCutoverRequest,
  FinalizeCutoverResponseContent as Schemas_FinalizeCutoverResponseContent,
  GetLaunchConfigurationRequest as Schemas_GetLaunchConfigurationRequest,
  GetLaunchConfigurationResponseContent as Schemas_GetLaunchConfigurationResponseContent,
  GetNetworkMigrationDefinitionRequest as Schemas_GetNetworkMigrationDefinitionRequest,
  GetNetworkMigrationDefinitionResponseContent as Schemas_GetNetworkMigrationDefinitionResponseContent,
  GetNetworkMigrationMapperSegmentConstructRequest as Schemas_GetNetworkMigrationMapperSegmentConstructRequest,
  GetNetworkMigrationMapperSegmentConstructResponseContent as Schemas_GetNetworkMigrationMapperSegmentConstructResponseContent,
  GetReplicationConfigurationRequest as Schemas_GetReplicationConfigurationRequest,
  GetReplicationConfigurationResponseContent as Schemas_GetReplicationConfigurationResponseContent,
  InitializeServiceRequest as Schemas_InitializeServiceRequest,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListExportErrorsRequest as Schemas_ListExportErrorsRequest,
  ListExportErrorsResponseContent as Schemas_ListExportErrorsResponseContent,
  ListExportsRequest as Schemas_ListExportsRequest,
  ListExportsResponseContent as Schemas_ListExportsResponseContent,
  ListImportErrorsRequest as Schemas_ListImportErrorsRequest,
  ListImportErrorsResponseContent as Schemas_ListImportErrorsResponseContent,
  ListImportFileEnrichmentsRequest as Schemas_ListImportFileEnrichmentsRequest,
  ListImportFileEnrichmentsResponseContent as Schemas_ListImportFileEnrichmentsResponseContent,
  ListImportsRequest as Schemas_ListImportsRequest,
  ListImportsResponseContent as Schemas_ListImportsResponseContent,
  ListManagedAccountsRequest as Schemas_ListManagedAccountsRequest,
  ListManagedAccountsResponseContent as Schemas_ListManagedAccountsResponseContent,
  ListNetworkMigrationAnalysesRequest as Schemas_ListNetworkMigrationAnalysesRequest,
  ListNetworkMigrationAnalysesResponseContent as Schemas_ListNetworkMigrationAnalysesResponseContent,
  ListNetworkMigrationAnalysisResultsRequest as Schemas_ListNetworkMigrationAnalysisResultsRequest,
  ListNetworkMigrationAnalysisResultsResponseContent as Schemas_ListNetworkMigrationAnalysisResultsResponseContent,
  ListNetworkMigrationCodeGenerationSegmentsRequest as Schemas_ListNetworkMigrationCodeGenerationSegmentsRequest,
  ListNetworkMigrationCodeGenerationSegmentsResponseContent as Schemas_ListNetworkMigrationCodeGenerationSegmentsResponseContent,
  ListNetworkMigrationCodeGenerationsRequest as Schemas_ListNetworkMigrationCodeGenerationsRequest,
  ListNetworkMigrationCodeGenerationsResponseContent as Schemas_ListNetworkMigrationCodeGenerationsResponseContent,
  ListNetworkMigrationDefinitionsRequest as Schemas_ListNetworkMigrationDefinitionsRequest,
  ListNetworkMigrationDefinitionsResponseContent as Schemas_ListNetworkMigrationDefinitionsResponseContent,
  ListNetworkMigrationDeployedStacksRequest as Schemas_ListNetworkMigrationDeployedStacksRequest,
  ListNetworkMigrationDeployedStacksResponseContent as Schemas_ListNetworkMigrationDeployedStacksResponseContent,
  ListNetworkMigrationDeploymentsRequest as Schemas_ListNetworkMigrationDeploymentsRequest,
  ListNetworkMigrationDeploymentsResponseContent as Schemas_ListNetworkMigrationDeploymentsResponseContent,
  ListNetworkMigrationExecutionsRequest as Schemas_ListNetworkMigrationExecutionsRequest,
  ListNetworkMigrationExecutionsResponseContent as Schemas_ListNetworkMigrationExecutionsResponseContent,
  ListNetworkMigrationMapperSegmentConstructsRequest as Schemas_ListNetworkMigrationMapperSegmentConstructsRequest,
  ListNetworkMigrationMapperSegmentConstructsResponseContent as Schemas_ListNetworkMigrationMapperSegmentConstructsResponseContent,
  ListNetworkMigrationMapperSegmentsRequest as Schemas_ListNetworkMigrationMapperSegmentsRequest,
  ListNetworkMigrationMapperSegmentsResponseContent as Schemas_ListNetworkMigrationMapperSegmentsResponseContent,
  ListNetworkMigrationMappingsRequest as Schemas_ListNetworkMigrationMappingsRequest,
  ListNetworkMigrationMappingsResponseContent as Schemas_ListNetworkMigrationMappingsResponseContent,
  ListNetworkMigrationMappingUpdatesRequest as Schemas_ListNetworkMigrationMappingUpdatesRequest,
  ListNetworkMigrationMappingUpdatesResponseContent as Schemas_ListNetworkMigrationMappingUpdatesResponseContent,
  ListSourceServerActionsRequest as Schemas_ListSourceServerActionsRequest,
  ListSourceServerActionsResponseContent as Schemas_ListSourceServerActionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplateActionsRequest as Schemas_ListTemplateActionsRequest,
  ListTemplateActionsResponseContent as Schemas_ListTemplateActionsResponseContent,
  ListWavesRequest as Schemas_ListWavesRequest,
  ListWavesResponseContent as Schemas_ListWavesResponseContent,
  MarkAsArchivedRequest as Schemas_MarkAsArchivedRequest,
  MarkAsArchivedResponseContent as Schemas_MarkAsArchivedResponseContent,
  PauseReplicationRequest as Schemas_PauseReplicationRequest,
  PauseReplicationResponseContent as Schemas_PauseReplicationResponseContent,
  PutSourceServerActionRequest as Schemas_PutSourceServerActionRequest,
  PutSourceServerActionResponseContent as Schemas_PutSourceServerActionResponseContent,
  PutTemplateActionRequest as Schemas_PutTemplateActionRequest,
  PutTemplateActionResponseContent as Schemas_PutTemplateActionResponseContent,
  RemoveSourceServerActionRequest as Schemas_RemoveSourceServerActionRequest,
  RemoveTemplateActionRequest as Schemas_RemoveTemplateActionRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeReplicationRequest as Schemas_ResumeReplicationRequest,
  ResumeReplicationResponseContent as Schemas_ResumeReplicationResponseContent,
  RetryDataReplicationRequest as Schemas_RetryDataReplicationRequest,
  RetryDataReplicationResponseContent as Schemas_RetryDataReplicationResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCutoverRequest as Schemas_StartCutoverRequest,
  StartCutoverResponseContent as Schemas_StartCutoverResponseContent,
  StartExportRequest as Schemas_StartExportRequest,
  StartExportResponseContent as Schemas_StartExportResponseContent,
  StartImportFileEnrichmentRequest as Schemas_StartImportFileEnrichmentRequest,
  StartImportFileEnrichmentResponseContent as Schemas_StartImportFileEnrichmentResponseContent,
  StartImportRequest as Schemas_StartImportRequest,
  StartImportResponseContent as Schemas_StartImportResponseContent,
  StartNetworkMigrationAnalysisRequest as Schemas_StartNetworkMigrationAnalysisRequest,
  StartNetworkMigrationAnalysisResponseContent as Schemas_StartNetworkMigrationAnalysisResponseContent,
  StartNetworkMigrationCodeGenerationRequest as Schemas_StartNetworkMigrationCodeGenerationRequest,
  StartNetworkMigrationCodeGenerationResponseContent as Schemas_StartNetworkMigrationCodeGenerationResponseContent,
  StartNetworkMigrationDeploymentRequest as Schemas_StartNetworkMigrationDeploymentRequest,
  StartNetworkMigrationDeploymentResponseContent as Schemas_StartNetworkMigrationDeploymentResponseContent,
  StartNetworkMigrationMappingRequest as Schemas_StartNetworkMigrationMappingRequest,
  StartNetworkMigrationMappingResponseContent as Schemas_StartNetworkMigrationMappingResponseContent,
  StartNetworkMigrationMappingUpdateRequest as Schemas_StartNetworkMigrationMappingUpdateRequest,
  StartNetworkMigrationMappingUpdateResponseContent as Schemas_StartNetworkMigrationMappingUpdateResponseContent,
  StartReplicationRequest as Schemas_StartReplicationRequest,
  StartReplicationResponseContent as Schemas_StartReplicationResponseContent,
  StartTestRequest as Schemas_StartTestRequest,
  StartTestResponseContent as Schemas_StartTestResponseContent,
  StopReplicationRequest as Schemas_StopReplicationRequest,
  StopReplicationResponseContent as Schemas_StopReplicationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminateTargetInstancesRequest as Schemas_TerminateTargetInstancesRequest,
  TerminateTargetInstancesResponseContent as Schemas_TerminateTargetInstancesResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UnarchiveApplicationRequest as Schemas_UnarchiveApplicationRequest,
  UnarchiveApplicationResponseContent as Schemas_UnarchiveApplicationResponseContent,
  UnarchiveWaveRequest as Schemas_UnarchiveWaveRequest,
  UnarchiveWaveResponseContent as Schemas_UnarchiveWaveResponseContent,
  UninitializedAccountException as Schemas_UninitializedAccountException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateConnectorRequest as Schemas_UpdateConnectorRequest,
  UpdateConnectorResponseContent as Schemas_UpdateConnectorResponseContent,
  UpdateLaunchConfigurationRequest as Schemas_UpdateLaunchConfigurationRequest,
  UpdateLaunchConfigurationResponseContent as Schemas_UpdateLaunchConfigurationResponseContent,
  UpdateLaunchConfigurationTemplateRequest as Schemas_UpdateLaunchConfigurationTemplateRequest,
  UpdateLaunchConfigurationTemplateResponseContent as Schemas_UpdateLaunchConfigurationTemplateResponseContent,
  UpdateNetworkMigrationDefinitionRequest as Schemas_UpdateNetworkMigrationDefinitionRequest,
  UpdateNetworkMigrationDefinitionResponseContent as Schemas_UpdateNetworkMigrationDefinitionResponseContent,
  UpdateNetworkMigrationMapperSegmentRequest as Schemas_UpdateNetworkMigrationMapperSegmentRequest,
  UpdateNetworkMigrationMapperSegmentResponseContent as Schemas_UpdateNetworkMigrationMapperSegmentResponseContent,
  UpdateReplicationConfigurationRequest as Schemas_UpdateReplicationConfigurationRequest,
  UpdateReplicationConfigurationResponseContent as Schemas_UpdateReplicationConfigurationResponseContent,
  UpdateReplicationConfigurationTemplateRequest as Schemas_UpdateReplicationConfigurationTemplateRequest,
  UpdateReplicationConfigurationTemplateResponseContent as Schemas_UpdateReplicationConfigurationTemplateResponseContent,
  UpdateSourceServerReplicationTypeRequest as Schemas_UpdateSourceServerReplicationTypeRequest,
  UpdateSourceServerReplicationTypeResponseContent as Schemas_UpdateSourceServerReplicationTypeResponseContent,
  UpdateSourceServerRequest as Schemas_UpdateSourceServerRequest,
  UpdateSourceServerResponseContent as Schemas_UpdateSourceServerResponseContent,
  UpdateWaveRequest as Schemas_UpdateWaveRequest,
  UpdateWaveResponseContent as Schemas_UpdateWaveResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ConflictException,
};

const mgnErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const mgnErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const mgnErrorUninitializedAccountException = {
  name: "UninitializedAccountException",
  retryable: null,
  schema: Schemas_UninitializedAccountException,
};

const mgnErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mgnErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const mgnErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const mgnErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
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
      payload: Schemas_ArchiveApplicationRequest.mapFields(
        FxStruct_pick(["accountID", "applicationID"]),
      ),
    },
    input: Schemas_ArchiveApplicationRequest,
    output: Schemas_ArchiveApplicationResponseContent,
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
      payload: Schemas_ArchiveWaveRequest.mapFields(
        FxStruct_pick(["accountID", "waveID"]),
      ),
    },
    input: Schemas_ArchiveWaveRequest,
    output: Schemas_ArchiveWaveResponseContent,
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
      payload: Schemas_AssociateApplicationsRequest.mapFields(
        FxStruct_pick(["accountID", "waveID", "applicationIDs"]),
      ),
    },
    input: Schemas_AssociateApplicationsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_AssociateSourceServersRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerIDs", "applicationID"]),
      ),
    },
    input: Schemas_AssociateSourceServersRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_ChangeServerLifeCycleStateRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID", "lifeCycle"]),
      ),
    },
    input: Schemas_ChangeServerLifeCycleStateRequest,
    output: Schemas_ChangeServerLifeCycleStateResponseContent,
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
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["accountID", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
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
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick(["ssmInstanceID", "name", "tags", "ssmCommandConfig"]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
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
      payload: Schemas_CreateLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "copyPrivateIp",
          "parametersEncryptionKey",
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
    input: Schemas_CreateLaunchConfigurationTemplateRequest,
    output: Schemas_CreateLaunchConfigurationTemplateResponseContent,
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
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateNetworkMigrationDefinitionRequest.mapFields(
        FxStruct_pick([
          "targetS3Configuration",
          "cidrMappings",
          "scopeTags",
          "name",
          "sourceConfigurations",
          "description",
          "targetNetwork",
          "vpcProvisioningStrategy",
          "targetDeployment",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateNetworkMigrationDefinitionRequest,
    output: Schemas_CreateNetworkMigrationDefinitionResponseContent,
    errors: [
      mgnErrorServiceQuotaExceededException,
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
      payload: Schemas_CreateReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateReplicationConfigurationTemplateRequest,
    output: Schemas_CreateReplicationConfigurationTemplateResponseContent,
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
      payload: Schemas_CreateWaveRequest.mapFields(
        FxStruct_pick(["accountID", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateWaveRequest,
    output: Schemas_CreateWaveResponseContent,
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
      payload: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["accountID", "applicationID"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["connectorID"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteJobRequest.mapFields(
        FxStruct_pick(["jobID", "accountID"]),
      ),
    },
    input: Schemas_DeleteJobRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick(["launchConfigurationTemplateID"]),
      ),
    },
    input: Schemas_DeleteLaunchConfigurationTemplateRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteNetworkMigrationDefinitionRequest.mapFields(
        FxStruct_pick(["networkMigrationDefinitionID"]),
      ),
    },
    input: Schemas_DeleteNetworkMigrationDefinitionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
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
      payload: Schemas_DeleteReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick(["replicationConfigurationTemplateID"]),
      ),
    },
    input: Schemas_DeleteReplicationConfigurationTemplateRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteSourceServerRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_DeleteSourceServerRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteVcenterClientRequest.mapFields(
        FxStruct_pick(["vcenterClientID"]),
      ),
    },
    input: Schemas_DeleteVcenterClientRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteWaveRequest.mapFields(
        FxStruct_pick(["accountID", "waveID"]),
      ),
    },
    input: Schemas_DeleteWaveRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DescribeJobLogItemsRequest.mapFields(
        FxStruct_pick(["jobID", "accountID", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_DescribeJobLogItemsRequest,
    output: Schemas_DescribeJobLogItemsResponseContent,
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
      payload: Schemas_DescribeJobsRequest.mapFields(
        FxStruct_pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeJobsRequest,
    output: Schemas_DescribeJobsResponseContent,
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
      payload: Schemas_DescribeLaunchConfigurationTemplatesRequest.mapFields(
        FxStruct_pick([
          "launchConfigurationTemplateIDs",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_DescribeLaunchConfigurationTemplatesRequest,
    output: Schemas_DescribeLaunchConfigurationTemplatesResponseContent,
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
      payload:
        Schemas_DescribeReplicationConfigurationTemplatesRequest.mapFields(
          FxStruct_pick([
            "replicationConfigurationTemplateIDs",
            "maxResults",
            "nextToken",
          ]),
        ),
    },
    input: Schemas_DescribeReplicationConfigurationTemplatesRequest,
    output: Schemas_DescribeReplicationConfigurationTemplatesResponseContent,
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
      payload: Schemas_DescribeSourceServersRequest.mapFields(
        FxStruct_pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeSourceServersRequest,
    output: Schemas_DescribeSourceServersResponseContent,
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
      query: Schemas_DescribeVcenterClientsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_DescribeVcenterClientsRequest,
    output: Schemas_DescribeVcenterClientsResponseContent,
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
      payload: Schemas_DisassociateApplicationsRequest.mapFields(
        FxStruct_pick(["accountID", "waveID", "applicationIDs"]),
      ),
    },
    input: Schemas_DisassociateApplicationsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DisassociateSourceServersRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerIDs", "applicationID"]),
      ),
    },
    input: Schemas_DisassociateSourceServersRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DisconnectFromServiceRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_DisconnectFromServiceRequest,
    output: Schemas_DisconnectFromServiceResponseContent,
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
      payload: Schemas_FinalizeCutoverRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_FinalizeCutoverRequest,
    output: Schemas_FinalizeCutoverResponseContent,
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
      payload: Schemas_GetLaunchConfigurationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_GetLaunchConfigurationRequest,
    output: Schemas_GetLaunchConfigurationResponseContent,
    errors: [
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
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
      payload: Schemas_GetNetworkMigrationDefinitionRequest.mapFields(
        FxStruct_pick(["networkMigrationDefinitionID"]),
      ),
    },
    input: Schemas_GetNetworkMigrationDefinitionRequest,
    output: Schemas_GetNetworkMigrationDefinitionResponseContent,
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
      payload:
        Schemas_GetNetworkMigrationMapperSegmentConstructRequest.mapFields(
          FxStruct_pick([
            "constructID",
            "segmentID",
            "networkMigrationExecutionID",
            "networkMigrationDefinitionID",
          ]),
        ),
    },
    input: Schemas_GetNetworkMigrationMapperSegmentConstructRequest,
    output: Schemas_GetNetworkMigrationMapperSegmentConstructResponseContent,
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
      payload: Schemas_GetReplicationConfigurationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_GetReplicationConfigurationRequest,
    output: Schemas_GetReplicationConfigurationResponseContent,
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
    input: Schemas_InitializeServiceRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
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
      payload: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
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
      payload: Schemas_ListExportErrorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "exportID"]),
      ),
    },
    input: Schemas_ListExportErrorsRequest,
    output: Schemas_ListExportErrorsResponseContent,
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
      payload: Schemas_ListExportsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListExportsRequest,
    output: Schemas_ListExportsResponseContent,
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
      payload: Schemas_ListImportErrorsRequest.mapFields(
        FxStruct_pick(["importID", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListImportErrorsRequest,
    output: Schemas_ListImportErrorsResponseContent,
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
      payload: Schemas_ListImportFileEnrichmentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListImportFileEnrichmentsRequest,
    output: Schemas_ListImportFileEnrichmentsResponseContent,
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
      payload: Schemas_ListImportsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListImportsRequest,
    output: Schemas_ListImportsResponseContent,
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
      payload: Schemas_ListManagedAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListManagedAccountsRequest,
    output: Schemas_ListManagedAccountsResponseContent,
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
      payload: Schemas_ListNetworkMigrationAnalysesRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationAnalysesRequest,
    output: Schemas_ListNetworkMigrationAnalysesResponseContent,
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
      payload: Schemas_ListNetworkMigrationAnalysisResultsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationAnalysisResultsRequest,
    output: Schemas_ListNetworkMigrationAnalysisResultsResponseContent,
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
      payload:
        Schemas_ListNetworkMigrationCodeGenerationSegmentsRequest.mapFields(
          FxStruct_pick([
            "maxResults",
            "nextToken",
            "filters",
            "networkMigrationExecutionID",
            "networkMigrationDefinitionID",
          ]),
        ),
    },
    input: Schemas_ListNetworkMigrationCodeGenerationSegmentsRequest,
    output: Schemas_ListNetworkMigrationCodeGenerationSegmentsResponseContent,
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
      payload: Schemas_ListNetworkMigrationCodeGenerationsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationCodeGenerationsRequest,
    output: Schemas_ListNetworkMigrationCodeGenerationsResponseContent,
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
      payload: Schemas_ListNetworkMigrationDefinitionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: Schemas_ListNetworkMigrationDefinitionsRequest,
    output: Schemas_ListNetworkMigrationDefinitionsResponseContent,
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
      payload: Schemas_ListNetworkMigrationDeployedStacksRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationDeployedStacksRequest,
    output: Schemas_ListNetworkMigrationDeployedStacksResponseContent,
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
      payload: Schemas_ListNetworkMigrationDeploymentsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationDeploymentsRequest,
    output: Schemas_ListNetworkMigrationDeploymentsResponseContent,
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
      payload: Schemas_ListNetworkMigrationExecutionsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "filters",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationExecutionsRequest,
    output: Schemas_ListNetworkMigrationExecutionsResponseContent,
    errors: [mgnErrorAccessDeniedException, mgnErrorResourceNotFoundException],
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
      payload:
        Schemas_ListNetworkMigrationMapperSegmentConstructsRequest.mapFields(
          FxStruct_pick([
            "maxResults",
            "nextToken",
            "segmentID",
            "filters",
            "networkMigrationExecutionID",
            "networkMigrationDefinitionID",
          ]),
        ),
    },
    input: Schemas_ListNetworkMigrationMapperSegmentConstructsRequest,
    output: Schemas_ListNetworkMigrationMapperSegmentConstructsResponseContent,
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
      payload: Schemas_ListNetworkMigrationMapperSegmentsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationMapperSegmentsRequest,
    output: Schemas_ListNetworkMigrationMapperSegmentsResponseContent,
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
      payload: Schemas_ListNetworkMigrationMappingUpdatesRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationMappingUpdatesRequest,
    output: Schemas_ListNetworkMigrationMappingUpdatesResponseContent,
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
      payload: Schemas_ListNetworkMigrationMappingsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_ListNetworkMigrationMappingsRequest,
    output: Schemas_ListNetworkMigrationMappingsResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
      mgnErrorThrottlingException,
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
      payload: Schemas_ListSourceServerActionsRequest.mapFields(
        FxStruct_pick([
          "accountID",
          "sourceServerID",
          "maxResults",
          "nextToken",
          "filters",
        ]),
      ),
    },
    input: Schemas_ListSourceServerActionsRequest,
    output: Schemas_ListSourceServerActionsResponseContent,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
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
      payload: Schemas_ListTemplateActionsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "filters",
          "launchConfigurationTemplateID",
        ]),
      ),
    },
    input: Schemas_ListTemplateActionsRequest,
    output: Schemas_ListTemplateActionsResponseContent,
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
      payload: Schemas_ListWavesRequest.mapFields(
        FxStruct_pick(["accountID", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListWavesRequest,
    output: Schemas_ListWavesResponseContent,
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
      payload: Schemas_MarkAsArchivedRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_MarkAsArchivedRequest,
    output: Schemas_MarkAsArchivedResponseContent,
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
      payload: Schemas_PauseReplicationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_PauseReplicationRequest,
    output: Schemas_PauseReplicationResponseContent,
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
      payload: Schemas_PutSourceServerActionRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_PutSourceServerActionRequest,
    output: Schemas_PutSourceServerActionResponseContent,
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
      payload: Schemas_PutTemplateActionRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_PutTemplateActionRequest,
    output: Schemas_PutTemplateActionResponseContent,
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
      payload: Schemas_RemoveSourceServerActionRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID", "actionID"]),
      ),
    },
    input: Schemas_RemoveSourceServerActionRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_RemoveTemplateActionRequest.mapFields(
        FxStruct_pick(["actionID", "launchConfigurationTemplateID"]),
      ),
    },
    input: Schemas_RemoveTemplateActionRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_ResumeReplicationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_ResumeReplicationRequest,
    output: Schemas_ResumeReplicationResponseContent,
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
      payload: Schemas_RetryDataReplicationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_RetryDataReplicationRequest,
    output: Schemas_RetryDataReplicationResponseContent,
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
      payload: Schemas_StartCutoverRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: Schemas_StartCutoverRequest,
    output: Schemas_StartCutoverResponseContent,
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
      payload: Schemas_StartExportRequest.mapFields(
        FxStruct_pick(["s3Key", "s3BucketOwner", "s3Bucket", "tags"]),
      ),
    },
    input: Schemas_StartExportRequest,
    output: Schemas_StartExportResponseContent,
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
      payload: Schemas_StartImportRequest.mapFields(
        FxStruct_pick(["clientToken", "s3BucketSource", "tags"]),
      ),
    },
    input: Schemas_StartImportRequest,
    output: Schemas_StartImportResponseContent,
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
      payload: Schemas_StartImportFileEnrichmentRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "s3BucketTarget",
          "s3BucketSource",
          "ipAssignmentStrategy",
        ]),
      ),
    },
    input: Schemas_StartImportFileEnrichmentRequest,
    output: Schemas_StartImportFileEnrichmentResponseContent,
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
      payload: Schemas_StartNetworkMigrationAnalysisRequest.mapFields(
        FxStruct_pick([
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_StartNetworkMigrationAnalysisRequest,
    output: Schemas_StartNetworkMigrationAnalysisResponseContent,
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
      payload: Schemas_StartNetworkMigrationCodeGenerationRequest.mapFields(
        FxStruct_pick([
          "codeGenerationOutputFormatTypes",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_StartNetworkMigrationCodeGenerationRequest,
    output: Schemas_StartNetworkMigrationCodeGenerationResponseContent,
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
      payload: Schemas_StartNetworkMigrationDeploymentRequest.mapFields(
        FxStruct_pick([
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_StartNetworkMigrationDeploymentRequest,
    output: Schemas_StartNetworkMigrationDeploymentResponseContent,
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
      payload: Schemas_StartNetworkMigrationMappingRequest.mapFields(
        FxStruct_pick([
          "securityGroupMappingStrategy",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_StartNetworkMigrationMappingRequest,
    output: Schemas_StartNetworkMigrationMappingResponseContent,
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
      payload: Schemas_StartNetworkMigrationMappingUpdateRequest.mapFields(
        FxStruct_pick([
          "constructs",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
          "segments",
        ]),
      ),
    },
    input: Schemas_StartNetworkMigrationMappingUpdateRequest,
    output: Schemas_StartNetworkMigrationMappingUpdateResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorServiceQuotaExceededException,
      mgnErrorThrottlingException,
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
      payload: Schemas_StartReplicationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_StartReplicationRequest,
    output: Schemas_StartReplicationResponseContent,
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
      payload: Schemas_StartTestRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: Schemas_StartTestRequest,
    output: Schemas_StartTestResponseContent,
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
      payload: Schemas_StopReplicationRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID"]),
      ),
    },
    input: Schemas_StopReplicationRequest,
    output: Schemas_StopReplicationResponseContent,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_TerminateTargetInstancesRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerIDs", "tags"]),
      ),
    },
    input: Schemas_TerminateTargetInstancesRequest,
    output: Schemas_TerminateTargetInstancesResponseContent,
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
      payload: Schemas_UnarchiveApplicationRequest.mapFields(
        FxStruct_pick(["accountID", "applicationID"]),
      ),
    },
    input: Schemas_UnarchiveApplicationRequest,
    output: Schemas_UnarchiveApplicationResponseContent,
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
      payload: Schemas_UnarchiveWaveRequest.mapFields(
        FxStruct_pick(["accountID", "waveID"]),
      ),
    },
    input: Schemas_UnarchiveWaveRequest,
    output: Schemas_UnarchiveWaveResponseContent,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["accountID", "name", "description", "applicationID"]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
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
      payload: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["connectorID", "name", "ssmCommandConfig"]),
      ),
    },
    input: Schemas_UpdateConnectorRequest,
    output: Schemas_UpdateConnectorResponseContent,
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
      payload: Schemas_UpdateLaunchConfigurationRequest.mapFields(
        FxStruct_pick([
          "accountID",
          "enableMapAutoTagging",
          "copyPrivateIp",
          "sourceServerID",
          "name",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "mapAutoTaggingMpeID",
          "launchDisposition",
          "bootMode",
          "licensing",
          "postLaunchActions",
        ]),
      ),
    },
    input: Schemas_UpdateLaunchConfigurationRequest,
    output: Schemas_UpdateLaunchConfigurationResponseContent,
    errors: [
      mgnErrorConflictException,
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
      payload: Schemas_UpdateLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "copyPrivateIp",
          "parametersEncryptionKey",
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
    input: Schemas_UpdateLaunchConfigurationTemplateRequest,
    output: Schemas_UpdateLaunchConfigurationTemplateResponseContent,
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
      payload: Schemas_UpdateNetworkMigrationDefinitionRequest.mapFields(
        FxStruct_pick([
          "targetS3Configuration",
          "cidrMappings",
          "scopeTags",
          "name",
          "sourceConfigurations",
          "description",
          "targetNetwork",
          "vpcProvisioningStrategy",
          "targetDeployment",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_UpdateNetworkMigrationDefinitionRequest,
    output: Schemas_UpdateNetworkMigrationDefinitionResponseContent,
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
      payload: Schemas_UpdateNetworkMigrationMapperSegmentRequest.mapFields(
        FxStruct_pick([
          "scopeTags",
          "segmentID",
          "networkMigrationExecutionID",
          "networkMigrationDefinitionID",
        ]),
      ),
    },
    input: Schemas_UpdateNetworkMigrationMapperSegmentRequest,
    output: Schemas_UpdateNetworkMigrationMapperSegmentResponseContent,
    errors: [
      mgnErrorAccessDeniedException,
      mgnErrorResourceNotFoundException,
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
      payload: Schemas_UpdateReplicationConfigurationRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateReplicationConfigurationRequest,
    output: Schemas_UpdateReplicationConfigurationResponseContent,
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
      payload: Schemas_UpdateReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateReplicationConfigurationTemplateRequest,
    output: Schemas_UpdateReplicationConfigurationTemplateResponseContent,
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
      payload: Schemas_UpdateSourceServerRequest.mapFields(
        FxStruct_pick([
          "accountID",
          "sourceServerID",
          "connectorAction",
          "userProvidedID",
          "fqdnForActionFramework",
          "platform",
        ]),
      ),
    },
    input: Schemas_UpdateSourceServerRequest,
    output: Schemas_UpdateSourceServerResponseContent,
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
      payload: Schemas_UpdateSourceServerReplicationTypeRequest.mapFields(
        FxStruct_pick(["accountID", "sourceServerID", "replicationType"]),
      ),
    },
    input: Schemas_UpdateSourceServerReplicationTypeRequest,
    output: Schemas_UpdateSourceServerReplicationTypeResponseContent,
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
      payload: Schemas_UpdateWaveRequest.mapFields(
        FxStruct_pick(["accountID", "name", "description", "waveID"]),
      ),
    },
    input: Schemas_UpdateWaveRequest,
    output: Schemas_UpdateWaveResponseContent,
    errors: [
      mgnErrorConflictException,
      mgnErrorResourceNotFoundException,
      mgnErrorUninitializedAccountException,
    ],
  }) as const;

/** Archive application. */
export const makeArchiveApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(archiveApplicationOperation()),
  );

/** Archive wave. */
export const makeArchiveWave = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(archiveWaveOperation()),
  );

/** Associate applications to wave. Success means AWS accepted the request. */
export const makeAssociateApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(associateApplicationsOperation()),
  );

/** Associate source servers to application. Success means AWS accepted the request. */
export const makeAssociateSourceServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(associateSourceServersOperation()),
  );

/** Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.) */
export const makeChangeServerLifeCycleState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(changeServerLifeCycleStateOperation()),
  );

/** Create application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createApplicationOperation()),
  );

/** Create Connector. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createConnectorOperation()),
  );

/** Creates a new Launch Configuration Template. */
export const makeCreateLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createLaunchConfigurationTemplateOperation()),
  );

/** Creates a new network migration definition that specifies the source and target network configuration for a migration. */
export const makeCreateNetworkMigrationDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createNetworkMigrationDefinitionOperation()),
  );

/** Creates a new ReplicationConfigurationTemplate. */
export const makeCreateReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      createReplicationConfigurationTemplateOperation(),
    ),
  );

/** Create wave. */
export const makeCreateWave = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(createWaveOperation()),
  );

/** Delete application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteApplicationOperation()),
  );

/** Delete Connector. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteConnectorOperation()),
  );

/** Deletes a single Job by ID. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteJobOperation()),
  );

/** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
export const makeDeleteLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteLaunchConfigurationTemplateOperation()),
  );

/** Deletes a network migration definition. This operation removes the migration definition and all associated metadata. Success means AWS accepted the request. */
export const makeDeleteNetworkMigrationDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteNetworkMigrationDefinitionOperation()),
  );

/** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
export const makeDeleteReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      deleteReplicationConfigurationTemplateOperation(),
    ),
  );

/** Deletes a single source server by ID. Success means AWS accepted the request. */
export const makeDeleteSourceServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteSourceServerOperation()),
  );

/** Deletes a given vCenter client by ID. Success means AWS accepted the request. */
export const makeDeleteVcenterClient = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteVcenterClientOperation()),
  );

/** Delete wave. Success means AWS accepted the request. */
export const makeDeleteWave = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(deleteWaveOperation()),
  );

/** Retrieves detailed job log items with paging. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
export const makeDescribeJobLogItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeJobLogItemsOperation()),
  );

/** Returns a list of Jobs. Use the jobIDs and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDateTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
export const makeDescribeJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeJobsOperation()),
  );

/** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchConfigurationTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      describeLaunchConfigurationTemplatesOperation(),
    ),
  );

/** Lists all ReplicationConfigurationTemplates, filtered by replication configuration template IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeReplicationConfigurationTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      describeReplicationConfigurationTemplatesOperation(),
    ),
  );

/** Retrieves all SourceServers or multiple SourceServers by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
export const makeDescribeSourceServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeSourceServersOperation()),
  );

/** Returns a list of the installed vCenter clients. This call returns one page. Use describeVcenterClientsPages to read subsequent pages. */
export const makeDescribeVcenterClients = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(describeVcenterClientsOperation()),
  );

/** Disassociate applications from wave. Success means AWS accepted the request. */
export const makeDisassociateApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disassociateApplicationsOperation()),
  );

/** Disassociate source servers from application. Success means AWS accepted the request. */
export const makeDisassociateSourceServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disassociateSourceServersOperation()),
  );

/** Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with Application Migration Service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
export const makeDisconnectFromService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(disconnectFromServiceOperation()),
  );

/** Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
export const makeFinalizeCutover = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(finalizeCutoverOperation()),
  );

/** Lists all LaunchConfigurations available, filtered by Source Server IDs. */
export const makeGetLaunchConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getLaunchConfigurationOperation()),
  );

/** Retrieves the details of a network migration definition including source and target configurations. */
export const makeGetNetworkMigrationDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getNetworkMigrationDefinitionOperation()),
  );

/** Retrieves detailed information about a specific construct within a mapper segment, including its properties and configuration data. */
export const makeGetNetworkMigrationMapperSegmentConstruct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      getNetworkMigrationMapperSegmentConstructOperation(),
    ),
  );

/** Lists all ReplicationConfigurations, filtered by Source Server ID. */
export const makeGetReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(getReplicationConfigurationOperation()),
  );

/** Initialize Application Migration Service. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(initializeServiceOperation()),
  );

/** Retrieves all applications or multiple applications by ID. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listApplicationsOperation()),
  );

/** List Connectors. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listConnectorsOperation()),
  );

/** List export errors. This call returns one page. Use listExportErrorsPages to read subsequent pages. */
export const makeListExportErrors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listExportErrorsOperation()),
  );

/** List exports. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listExportsOperation()),
  );

/** List import errors. This call returns one page. Use listImportErrorsPages to read subsequent pages. */
export const makeListImportErrors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportErrorsOperation()),
  );

/** Lists import file enrichment jobs with optional filtering by job IDs. This call returns one page. Use listImportFileEnrichmentsPages to read subsequent pages. */
export const makeListImportFileEnrichments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportFileEnrichmentsOperation()),
  );

/** List imports. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listImportsOperation()),
  );

/** List Managed Accounts. This call returns one page. Use listManagedAccountsPages to read subsequent pages. */
export const makeListManagedAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listManagedAccountsOperation()),
  );

/** Lists network migration analysis jobs for a specified execution. Returns information about analysis job status and results. This call returns one page. Use listNetworkMigrationAnalysesPages to read subsequent pages. */
export const makeListNetworkMigrationAnalyses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationAnalysesOperation()),
  );

/** Lists the results of network migration analyses, showing connectivity and compatibility findings for migrated resources. This call returns one page. Use listNetworkMigrationAnalysisResultsPages to read subsequent pages. */
export const makeListNetworkMigrationAnalysisResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationAnalysisResultsOperation(),
    ),
  );

/** Lists code generation segments, which represent individual infrastructure components generated as code templates. This call returns one page. Use listNetworkMigrationCodeGenerationSegmentsPages to read subsequent pages. */
export const makeListNetworkMigrationCodeGenerationSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationCodeGenerationSegmentsOperation(),
    ),
  );

/** Lists network migration code generation jobs, which convert network mappings into infrastructure-as-code templates. This call returns one page. Use listNetworkMigrationCodeGenerationsPages to read subsequent pages. */
export const makeListNetworkMigrationCodeGenerations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationCodeGenerationsOperation(),
    ),
  );

/** Lists all network migration definitions in the account, with optional filtering. This call returns one page. Use listNetworkMigrationDefinitionsPages to read subsequent pages. */
export const makeListNetworkMigrationDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationDefinitionsOperation()),
  );

/** Lists CloudFormation stacks that have been deployed as part of the network migration. This call returns one page. Use listNetworkMigrationDeployedStacksPages to read subsequent pages. */
export const makeListNetworkMigrationDeployedStacks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationDeployedStacksOperation(),
    ),
  );

/** Lists network migration deployment jobs and their current status. This call returns one page. Use listNetworkMigrationDeploymentsPages to read subsequent pages. */
export const makeListNetworkMigrationDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationDeploymentsOperation()),
  );

/** Lists network migration execution instances for a given definition, showing the status and progress of each execution. This call returns one page. Use listNetworkMigrationExecutionsPages to read subsequent pages. */
export const makeListNetworkMigrationExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationExecutionsOperation()),
  );

/** Lists constructs within a mapper segment, representing individual infrastructure components like VPCs, subnets, or security groups. This call returns one page. Use listNetworkMigrationMapperSegmentConstructsPages to read subsequent pages. */
export const makeListNetworkMigrationMapperSegmentConstructs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMapperSegmentConstructsOperation(),
    ),
  );

/** Lists mapper segments, which represent logical groupings of network resources to be migrated together. This call returns one page. Use listNetworkMigrationMapperSegmentsPages to read subsequent pages. */
export const makeListNetworkMigrationMapperSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMapperSegmentsOperation(),
    ),
  );

/** Lists mapping update jobs, which apply customer modifications to the generated network mappings. This call returns one page. Use listNetworkMigrationMappingUpdatesPages to read subsequent pages. */
export const makeListNetworkMigrationMappingUpdates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      listNetworkMigrationMappingUpdatesOperation(),
    ),
  );

/** Lists network migration mapping jobs, which analyze and create relationships between source and target network resources. This call returns one page. Use listNetworkMigrationMappingsPages to read subsequent pages. */
export const makeListNetworkMigrationMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listNetworkMigrationMappingsOperation()),
  );

/** List source server post migration custom actions. This call returns one page. Use listSourceServerActionsPages to read subsequent pages. */
export const makeListSourceServerActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listSourceServerActionsOperation()),
  );

/** List all tags for your Application Migration Service resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listTagsForResourceOperation()),
  );

/** List template post migration custom actions. This call returns one page. Use listTemplateActionsPages to read subsequent pages. */
export const makeListTemplateActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listTemplateActionsOperation()),
  );

/** Retrieves all waves or multiple waves by ID. This call returns one page. Use listWavesPages to read subsequent pages. */
export const makeListWaves = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(listWavesOperation()),
  );

/** Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle state that equals DISCONNECTED or CUTOVER. */
export const makeMarkAsArchived = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(markAsArchivedOperation()),
  );

/** Pause Replication. */
export const makePauseReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(pauseReplicationOperation()),
  );

/** Put source server post migration custom action. */
export const makePutSourceServerAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(putSourceServerActionOperation()),
  );

/** Put template post migration custom action. */
export const makePutTemplateAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(putTemplateActionOperation()),
  );

/** Remove source server post migration custom action. Success means AWS accepted the request. */
export const makeRemoveSourceServerAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(removeSourceServerActionOperation()),
  );

/** Remove template post migration custom action. Success means AWS accepted the request. */
export const makeRemoveTemplateAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(removeTemplateActionOperation()),
  );

/** Resume Replication. */
export const makeResumeReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(resumeReplicationOperation()),
  );

/** Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state. */
export const makeRetryDataReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(retryDataReplicationOperation()),
  );

/** Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER. */
export const makeStartCutover = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startCutoverOperation()),
  );

/** Start export. */
export const makeStartExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startExportOperation()),
  );

/** Start import. */
export const makeStartImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startImportOperation()),
  );

/** Starts an import file enrichment job to process and enrich network migration import files with additional metadata and IP assignment strategies. */
export const makeStartImportFileEnrichment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startImportFileEnrichmentOperation()),
  );

/** Starts a network migration analysis job to evaluate connectivity and compatibility of the migration mappings. */
export const makeStartNetworkMigrationAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationAnalysisOperation()),
  );

/** Starts a code generation job to convert network migration mappings into infrastructure-as-code templates. */
export const makeStartNetworkMigrationCodeGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      startNetworkMigrationCodeGenerationOperation(),
    ),
  );

/** Starts a deployment job to create the target network infrastructure based on the generated code templates. */
export const makeStartNetworkMigrationDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationDeploymentOperation()),
  );

/** Starts the network migration mapping process for a given network migration execution. */
export const makeStartNetworkMigrationMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startNetworkMigrationMappingOperation()),
  );

/** Starts a job to apply customer modifications to network migration mappings, such as changing properties. */
export const makeStartNetworkMigrationMappingUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      startNetworkMigrationMappingUpdateOperation(),
    ),
  );

/** Start replication for source server irrespective of its replication type. */
export const makeStartReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startReplicationOperation()),
  );

/** Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING. */
export const makeStartTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(startTestOperation()),
  );

/** Stop Replication. */
export const makeStopReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(stopReplicationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(tagResourceOperation()),
  );

/** Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER. */
export const makeTerminateTargetInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(terminateTargetInstancesOperation()),
  );

/** Unarchive application. */
export const makeUnarchiveApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(unarchiveApplicationOperation()),
  );

/** Unarchive wave. */
export const makeUnarchiveWave = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(unarchiveWaveOperation()),
  );

/** Deletes the specified set of tags from the specified set of Application Migration Service resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(untagResourceOperation()),
  );

/** Update application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateApplicationOperation()),
  );

/** Update Connector. */
export const makeUpdateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateConnectorOperation()),
  );

/** Updates multiple LaunchConfigurations by Source Server ID. */
export const makeUpdateLaunchConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateLaunchConfigurationOperation()),
  );

/** Updates an existing Launch Configuration Template by ID. */
export const makeUpdateLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateLaunchConfigurationTemplateOperation()),
  );

/** Updates an existing network migration definition with new source or target configurations. */
export const makeUpdateNetworkMigrationDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateNetworkMigrationDefinitionOperation()),
  );

/** Updates a mapper segment's configuration, such as changing its scope tags. */
export const makeUpdateNetworkMigrationMapperSegment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      updateNetworkMigrationMapperSegmentOperation(),
    ),
  );

/** Allows you to update multiple ReplicationConfigurations by Source Server ID. */
export const makeUpdateReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateReplicationConfigurationOperation()),
  );

/** Updates a ReplicationConfigurationTemplate by ID. */
export const makeUpdateReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(
      updateReplicationConfigurationTemplateOperation(),
    ),
  );

/** Update Source Server. */
export const makeUpdateSourceServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateSourceServerOperation()),
  );

/** Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type. */
export const makeUpdateSourceServerReplicationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateSourceServerReplicationTypeOperation()),
  );

/** Update wave. */
export const makeUpdateWave = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mgnService)(updateWaveOperation()),
  );

/** The makeMgnClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMgnClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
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
  const listNetworkMigrationMapperSegmentConstructsOperationDefinition =
    listNetworkMigrationMapperSegmentConstructsOperation();
  const listNetworkMigrationMapperSegmentsOperationDefinition =
    listNetworkMigrationMapperSegmentsOperation();
  const listNetworkMigrationMappingUpdatesOperationDefinition =
    listNetworkMigrationMappingUpdatesOperation();
  const listNetworkMigrationMappingsOperationDefinition =
    listNetworkMigrationMappingsOperation();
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
    /** Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with Application Migration Service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
    disconnectFromService: bindOperation(disconnectFromServiceOperation()),
    /** Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
    finalizeCutover: bindOperation(finalizeCutoverOperation()),
    /** Lists all LaunchConfigurations available, filtered by Source Server IDs. */
    getLaunchConfiguration: bindOperation(getLaunchConfigurationOperation()),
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
