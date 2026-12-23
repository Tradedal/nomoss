import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AddTagsToResourceRequest,
  AlreadyExistsException,
  AssociatedInstances,
  AssociateOpsItemRelatedItemRequest,
  AssociateOpsItemRelatedItemResponse,
  AssociationAlreadyExists,
  AssociationDoesNotExist,
  AssociationExecutionDoesNotExist,
  AssociationLimitExceeded,
  AssociationVersionLimitExceeded,
  AutomationDefinitionNotApprovedException,
  AutomationDefinitionNotFoundException,
  AutomationDefinitionVersionNotFoundException,
  AutomationExecutionLimitExceededException,
  AutomationExecutionNotFoundException,
  AutomationStepNotFoundException,
  CancelCommandRequest,
  CancelMaintenanceWindowExecutionRequest,
  CancelMaintenanceWindowExecutionResult,
  ComplianceTypeCountLimitExceededException,
  ConflictException,
  CreateActivationRequest,
  CreateActivationResult,
  CreateAssociationBatchRequest,
  CreateAssociationBatchResult,
  CreateAssociationRequest,
  CreateAssociationResult,
  CreateCloudConnectorRequest,
  CreateCloudConnectorResult,
  CreateDocumentRequest,
  CreateDocumentResult,
  CreateMaintenanceWindowRequest,
  CreateMaintenanceWindowResult,
  CreateOpsItemRequest,
  CreateOpsItemResponse,
  CreateOpsMetadataRequest,
  CreateOpsMetadataResult,
  CreatePatchBaselineRequest,
  CreatePatchBaselineResult,
  CreateResourceDataSyncRequest,
  CustomSchemaCountLimitExceededException,
  DeleteActivationRequest,
  DeleteAssociationRequest,
  DeleteCloudConnectorRequest,
  DeleteCloudConnectorResult,
  DeleteDocumentRequest,
  DeleteInventoryRequest,
  DeleteInventoryResult,
  DeleteMaintenanceWindowRequest,
  DeleteMaintenanceWindowResult,
  DeleteOpsItemRequest,
  DeleteOpsMetadataRequest,
  DeleteParameterRequest,
  DeleteParametersRequest,
  DeleteParametersResult,
  DeletePatchBaselineRequest,
  DeletePatchBaselineResult,
  DeleteResourceDataSyncRequest,
  DeleteResourcePolicyRequest,
  DeregisterDefaultHostManagementConfigurationRequest,
  DeregisterManagedInstanceRequest,
  DeregisterPatchBaselineForPatchGroupRequest,
  DeregisterPatchBaselineForPatchGroupResult,
  DeregisterTargetFromMaintenanceWindowRequest,
  DeregisterTargetFromMaintenanceWindowResult,
  DeregisterTaskFromMaintenanceWindowRequest,
  DeregisterTaskFromMaintenanceWindowResult,
  DescribeActivationsRequest,
  DescribeActivationsResult,
  DescribeAssociationExecutionsRequest,
  DescribeAssociationExecutionsResult,
  DescribeAssociationExecutionTargetsRequest,
  DescribeAssociationExecutionTargetsResult,
  DescribeAssociationRequest,
  DescribeAssociationResult,
  DescribeAutomationExecutionsRequest,
  DescribeAutomationExecutionsResult,
  DescribeAutomationStepExecutionsRequest,
  DescribeAutomationStepExecutionsResult,
  DescribeAvailablePatchesRequest,
  DescribeAvailablePatchesResult,
  DescribeDocumentPermissionRequest,
  DescribeDocumentPermissionResponse,
  DescribeDocumentRequest,
  DescribeDocumentResult,
  DescribeEffectiveInstanceAssociationsRequest,
  DescribeEffectiveInstanceAssociationsResult,
  DescribeEffectivePatchesForPatchBaselineRequest,
  DescribeEffectivePatchesForPatchBaselineResult,
  DescribeInstanceAssociationsStatusRequest,
  DescribeInstanceAssociationsStatusResult,
  DescribeInstanceInformationRequest,
  DescribeInstanceInformationResult,
  DescribeInstancePatchesRequest,
  DescribeInstancePatchesResult,
  DescribeInstancePatchStatesForPatchGroupRequest,
  DescribeInstancePatchStatesForPatchGroupResult,
  DescribeInstancePatchStatesRequest,
  DescribeInstancePatchStatesResult,
  DescribeInstancePropertiesRequest,
  DescribeInstancePropertiesResult,
  DescribeInventoryDeletionsRequest,
  DescribeInventoryDeletionsResult,
  DescribeMaintenanceWindowExecutionsRequest,
  DescribeMaintenanceWindowExecutionsResult,
  DescribeMaintenanceWindowExecutionTaskInvocationsRequest,
  DescribeMaintenanceWindowExecutionTaskInvocationsResult,
  DescribeMaintenanceWindowExecutionTasksRequest,
  DescribeMaintenanceWindowExecutionTasksResult,
  DescribeMaintenanceWindowScheduleRequest,
  DescribeMaintenanceWindowScheduleResult,
  DescribeMaintenanceWindowsForTargetRequest,
  DescribeMaintenanceWindowsForTargetResult,
  DescribeMaintenanceWindowsRequest,
  DescribeMaintenanceWindowsResult,
  DescribeMaintenanceWindowTargetsRequest,
  DescribeMaintenanceWindowTargetsResult,
  DescribeMaintenanceWindowTasksRequest,
  DescribeMaintenanceWindowTasksResult,
  DescribeOpsItemsRequest,
  DescribeOpsItemsResponse,
  DescribeParametersRequest,
  DescribeParametersResult,
  DescribePatchBaselinesRequest,
  DescribePatchBaselinesResult,
  DescribePatchGroupStateRequest,
  DescribePatchGroupStateResult,
  DescribePatchGroupsRequest,
  DescribePatchGroupsResult,
  DescribePatchPropertiesRequest,
  DescribePatchPropertiesResult,
  DescribeSessionsRequest,
  DescribeSessionsResponse,
  DisassociateOpsItemRelatedItemRequest,
  DocumentAlreadyExists,
  DocumentLimitExceeded,
  DocumentPermissionLimit,
  DocumentVersionLimitExceeded,
  DoesNotExistException,
  DuplicateDocumentContent,
  DuplicateDocumentVersionName,
  DuplicateInstanceId,
  FeatureNotAvailableException,
  GetAccessTokenRequest,
  GetAccessTokenResponse,
  GetAutomationExecutionRequest,
  GetAutomationExecutionResult,
  GetCalendarStateRequest,
  GetCalendarStateResponse,
  GetCloudConnectorRequest,
  GetCloudConnectorResult,
  GetCommandInvocationRequest,
  GetCommandInvocationResult,
  GetConnectionStatusRequest,
  GetConnectionStatusResponse,
  GetDefaultPatchBaselineRequest,
  GetDefaultPatchBaselineResult,
  GetDeployablePatchSnapshotForInstanceRequest,
  GetDeployablePatchSnapshotForInstanceResult,
  GetDocumentRequest,
  GetDocumentResult,
  GetExecutionPreviewRequest,
  GetExecutionPreviewResponse,
  GetInventoryRequest,
  GetInventoryResult,
  GetInventorySchemaRequest,
  GetInventorySchemaResult,
  GetMaintenanceWindowExecutionRequest,
  GetMaintenanceWindowExecutionResult,
  GetMaintenanceWindowExecutionTaskInvocationRequest,
  GetMaintenanceWindowExecutionTaskInvocationResult,
  GetMaintenanceWindowExecutionTaskRequest,
  GetMaintenanceWindowExecutionTaskResult,
  GetMaintenanceWindowRequest,
  GetMaintenanceWindowResult,
  GetMaintenanceWindowTaskRequest,
  GetMaintenanceWindowTaskResult,
  GetOpsItemRequest,
  GetOpsItemResponse,
  GetOpsMetadataRequest,
  GetOpsMetadataResult,
  GetOpsSummaryRequest,
  GetOpsSummaryResult,
  GetParameterHistoryRequest,
  GetParameterHistoryResult,
  GetParameterRequest,
  GetParameterResult,
  GetParametersByPathRequest,
  GetParametersByPathResult,
  GetParametersRequest,
  GetParametersResult,
  GetPatchBaselineForPatchGroupRequest,
  GetPatchBaselineForPatchGroupResult,
  GetPatchBaselineRequest,
  GetPatchBaselineResult,
  GetResourcePoliciesRequest,
  GetResourcePoliciesResponse,
  GetServiceSettingRequest,
  GetServiceSettingResult,
  HierarchyLevelLimitExceededException,
  HierarchyTypeMismatchException,
  IdempotentParameterMismatch,
  IncompatiblePolicyException,
  InternalServerError,
  InvalidActivation,
  InvalidActivationId,
  InvalidAggregatorException,
  InvalidAllowedPatternException,
  InvalidAssociation,
  InvalidAssociationVersion,
  InvalidAutomationExecutionParametersException,
  InvalidAutomationSignalException,
  InvalidAutomationStatusUpdateException,
  InvalidCommandId,
  InvalidDeleteInventoryParametersException,
  InvalidDeletionIdException,
  InvalidDocument,
  InvalidDocumentContent,
  InvalidDocumentOperation,
  InvalidDocumentSchemaVersion,
  InvalidDocumentType,
  InvalidDocumentVersion,
  InvalidFilter,
  InvalidFilterKey,
  InvalidFilterOption,
  InvalidFilterValue,
  InvalidInstanceId,
  InvalidInstanceInformationFilterValue,
  InvalidInstancePropertyFilterValue,
  InvalidInventoryGroupException,
  InvalidInventoryItemContextException,
  InvalidInventoryRequestException,
  InvalidItemContentException,
  InvalidKeyId,
  InvalidNextToken,
  InvalidNotificationConfig,
  InvalidOptionException,
  InvalidOutputFolder,
  InvalidOutputLocation,
  InvalidParameters,
  InvalidPermissionType,
  InvalidPluginName,
  InvalidPolicyAttributeException,
  InvalidPolicyTypeException,
  InvalidResourceId,
  InvalidResourceType,
  InvalidResultAttributeException,
  InvalidRole,
  InvalidSchedule,
  InvalidTag,
  InvalidTarget,
  InvalidTargetMaps,
  InvalidTypeNameException,
  InvalidUpdate,
  InvocationDoesNotExist,
  ItemContentMismatchException,
  ItemSizeLimitExceededException,
  LabelParameterVersionRequest,
  LabelParameterVersionResult,
  ListAssociationsRequest,
  ListAssociationsResult,
  ListAssociationVersionsRequest,
  ListAssociationVersionsResult,
  ListCloudConnectorsRequest,
  ListCloudConnectorsResult,
  ListCommandInvocationsRequest,
  ListCommandInvocationsResult,
  ListCommandsRequest,
  ListCommandsResult,
  ListComplianceItemsRequest,
  ListComplianceItemsResult,
  ListComplianceSummariesRequest,
  ListComplianceSummariesResult,
  ListDocumentMetadataHistoryRequest,
  ListDocumentMetadataHistoryResponse,
  ListDocumentsRequest,
  ListDocumentsResult,
  ListDocumentVersionsRequest,
  ListDocumentVersionsResult,
  ListInventoryEntriesRequest,
  ListInventoryEntriesResult,
  ListNodesRequest,
  ListNodesResult,
  ListNodesSummaryRequest,
  ListNodesSummaryResult,
  ListOpsItemEventsRequest,
  ListOpsItemEventsResponse,
  ListOpsItemRelatedItemsRequest,
  ListOpsItemRelatedItemsResponse,
  ListOpsMetadataRequest,
  ListOpsMetadataResult,
  ListResourceComplianceSummariesRequest,
  ListResourceComplianceSummariesResult,
  ListResourceDataSyncRequest,
  ListResourceDataSyncResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResult,
  MalformedResourcePolicyDocumentException,
  MaxDocumentSizeExceeded,
  ModifyDocumentPermissionRequest,
  NoLongerSupportedException,
  OpsItemAccessDeniedException,
  OpsItemAlreadyExistsException,
  OpsItemConflictException,
  OpsItemInvalidParameterException,
  OpsItemLimitExceededException,
  OpsItemNotFoundException,
  OpsItemRelatedItemAlreadyExistsException,
  OpsItemRelatedItemAssociationNotFoundException,
  OpsMetadataAlreadyExistsException,
  OpsMetadataInvalidArgumentException,
  OpsMetadataKeyLimitExceededException,
  OpsMetadataLimitExceededException,
  OpsMetadataNotFoundException,
  OpsMetadataTooManyUpdatesException,
  ParameterAlreadyExists,
  ParameterLimitExceeded,
  ParameterMaxVersionLimitExceeded,
  ParameterNotFound,
  ParameterPatternMismatchException,
  ParameterVersionLabelLimitExceeded,
  ParameterVersionNotFound,
  PoliciesLimitExceededException,
  PutComplianceItemsRequest,
  PutInventoryRequest,
  PutInventoryResult,
  PutParameterRequest,
  PutParameterResult,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  RegisterDefaultHostManagementConfigurationRequest,
  RegisterDefaultHostManagementConfigurationResult,
  RegisterDefaultPatchBaselineRequest,
  RegisterDefaultPatchBaselineResult,
  RegisterPatchBaselineForPatchGroupRequest,
  RegisterPatchBaselineForPatchGroupResult,
  RegisterTargetWithMaintenanceWindowRequest,
  RegisterTargetWithMaintenanceWindowResult,
  RegisterTaskWithMaintenanceWindowRequest,
  RegisterTaskWithMaintenanceWindowResult,
  RemoveTagsFromResourceRequest,
  ResetServiceSettingRequest,
  ResetServiceSettingResult,
  ResourceDataSyncAlreadyExistsException,
  ResourceDataSyncConflictException,
  ResourceDataSyncCountExceededException,
  ResourceDataSyncInvalidConfigurationException,
  ResourceDataSyncNotFoundException,
  ResourceInUseException,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ResourcePolicyConflictException,
  ResourcePolicyInvalidParameterException,
  ResourcePolicyLimitExceededException,
  ResourcePolicyNotFoundException,
  ResumeSessionRequest,
  ResumeSessionResponse,
  SendAutomationSignalRequest,
  SendCommandRequest,
  SendCommandResult,
  ServiceQuotaExceededException,
  ServiceSettingNotFound,
  StartAccessRequestRequest,
  StartAccessRequestResponse,
  StartAssociationsOnceRequest,
  StartAutomationExecutionRequest,
  StartAutomationExecutionResult,
  StartChangeRequestExecutionRequest,
  StartChangeRequestExecutionResult,
  StartExecutionPreviewRequest,
  StartExecutionPreviewResponse,
  StartSessionRequest,
  StartSessionResponse,
  StatusUnchanged,
  StopAutomationExecutionRequest,
  SubTypeCountLimitExceededException,
  TargetInUseException,
  TargetNotConnected,
  TerminateSessionRequest,
  TerminateSessionResponse,
  ThrottlingException,
  TooManyTagsError,
  TooManyUpdates,
  TotalSizeLimitExceededException,
  UnlabelParameterVersionRequest,
  UnlabelParameterVersionResult,
  UnsupportedCalendarException,
  UnsupportedFeatureRequiredException,
  UnsupportedInventoryItemContextException,
  UnsupportedInventorySchemaVersionException,
  UnsupportedOperatingSystem,
  UnsupportedOperationException,
  UnsupportedParameterType,
  UnsupportedPlatformType,
  UpdateAssociationRequest,
  UpdateAssociationResult,
  UpdateAssociationStatusRequest,
  UpdateAssociationStatusResult,
  UpdateCloudConnectorRequest,
  UpdateCloudConnectorResult,
  UpdateDocumentDefaultVersionRequest,
  UpdateDocumentDefaultVersionResult,
  UpdateDocumentMetadataRequest,
  UpdateDocumentRequest,
  UpdateDocumentResult,
  UpdateMaintenanceWindowRequest,
  UpdateMaintenanceWindowResult,
  UpdateMaintenanceWindowTargetRequest,
  UpdateMaintenanceWindowTargetResult,
  UpdateMaintenanceWindowTaskRequest,
  UpdateMaintenanceWindowTaskResult,
  UpdateManagedInstanceRoleRequest,
  UpdateOpsItemRequest,
  UpdateOpsMetadataRequest,
  UpdateOpsMetadataResult,
  UpdatePatchBaselineRequest,
  UpdatePatchBaselineResult,
  UpdateResourceDataSyncRequest,
  UpdateServiceSettingRequest,
  ValidateCloudConnectorRequest,
  ValidateCloudConnectorResult,
  ValidationException,
} from "./schemas.js";

export const ssmService: AwsServiceDefinition = {
  service: "com.amazonaws.ssm#AmazonSSM",
  version: "2014-11-06",
  protocol: "awsJson1_1",
  signingName: "ssm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ssm-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ssm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-fips.{region}.api.amazonwebservices.eu",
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

const ssmErrorInvalidResourceId = {
  name: "InvalidResourceId",
  code: "InvalidResourceId",
  retryable: null,
  schema: InvalidResourceId,
};

const ssmErrorInvalidResourceType = {
  name: "InvalidResourceType",
  code: "InvalidResourceType",
  retryable: null,
  schema: InvalidResourceType,
};

const ssmErrorTooManyTagsError = {
  name: "TooManyTagsError",
  code: "TooManyTagsError",
  retryable: null,
  schema: TooManyTagsError,
};

const ssmErrorTooManyUpdates = {
  name: "TooManyUpdates",
  code: "TooManyUpdates",
  retryable: null,
  schema: TooManyUpdates,
};

const ssmErrorInternalServerError = {
  name: "InternalServerError",
  code: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const ssmErrorOpsItemConflictException = {
  name: "OpsItemConflictException",
  code: "OpsItemConflictException",
  retryable: null,
  schema: OpsItemConflictException,
};

const ssmErrorOpsItemInvalidParameterException = {
  name: "OpsItemInvalidParameterException",
  code: "OpsItemInvalidParameterException",
  retryable: null,
  schema: OpsItemInvalidParameterException,
};

const ssmErrorOpsItemLimitExceededException = {
  name: "OpsItemLimitExceededException",
  code: "OpsItemLimitExceededException",
  retryable: null,
  schema: OpsItemLimitExceededException,
};

const ssmErrorOpsItemNotFoundException = {
  name: "OpsItemNotFoundException",
  code: "OpsItemNotFoundException",
  retryable: null,
  schema: OpsItemNotFoundException,
};

const ssmErrorOpsItemRelatedItemAlreadyExistsException = {
  name: "OpsItemRelatedItemAlreadyExistsException",
  code: "OpsItemRelatedItemAlreadyExistsException",
  retryable: null,
  schema: OpsItemRelatedItemAlreadyExistsException,
};

const ssmErrorDuplicateInstanceId = {
  name: "DuplicateInstanceId",
  code: "DuplicateInstanceId",
  retryable: null,
  schema: DuplicateInstanceId,
};

const ssmErrorInvalidCommandId = {
  name: "InvalidCommandId",
  code: "InvalidCommandId",
  retryable: null,
  schema: InvalidCommandId,
};

const ssmErrorInvalidInstanceId = {
  name: "InvalidInstanceId",
  code: "InvalidInstanceId",
  retryable: null,
  schema: InvalidInstanceId,
};

const ssmErrorDoesNotExistException = {
  name: "DoesNotExistException",
  code: "DoesNotExistException",
  retryable: null,
  schema: DoesNotExistException,
};

const ssmErrorInvalidParameters = {
  name: "InvalidParameters",
  code: "InvalidParameters",
  retryable: null,
  schema: InvalidParameters,
};

const ssmErrorAssociationAlreadyExists = {
  name: "AssociationAlreadyExists",
  code: "AssociationAlreadyExists",
  retryable: null,
  schema: AssociationAlreadyExists,
};

const ssmErrorAssociationLimitExceeded = {
  name: "AssociationLimitExceeded",
  code: "AssociationLimitExceeded",
  retryable: null,
  schema: AssociationLimitExceeded,
};

const ssmErrorInvalidDocument = {
  name: "InvalidDocument",
  code: "InvalidDocument",
  retryable: null,
  schema: InvalidDocument,
};

const ssmErrorInvalidDocumentVersion = {
  name: "InvalidDocumentVersion",
  code: "InvalidDocumentVersion",
  retryable: null,
  schema: InvalidDocumentVersion,
};

const ssmErrorInvalidOutputLocation = {
  name: "InvalidOutputLocation",
  code: "InvalidOutputLocation",
  retryable: null,
  schema: InvalidOutputLocation,
};

const ssmErrorInvalidSchedule = {
  name: "InvalidSchedule",
  code: "InvalidSchedule",
  retryable: null,
  schema: InvalidSchedule,
};

const ssmErrorInvalidTag = {
  name: "InvalidTag",
  code: "InvalidTag",
  retryable: null,
  schema: InvalidTag,
};

const ssmErrorInvalidTarget = {
  name: "InvalidTarget",
  code: "InvalidTarget",
  retryable: null,
  schema: InvalidTarget,
};

const ssmErrorInvalidTargetMaps = {
  name: "InvalidTargetMaps",
  code: "InvalidTargetMaps",
  retryable: null,
  schema: InvalidTargetMaps,
};

const ssmErrorUnsupportedPlatformType = {
  name: "UnsupportedPlatformType",
  code: "UnsupportedPlatformType",
  retryable: null,
  schema: UnsupportedPlatformType,
};

const ssmErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const ssmErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const ssmErrorDocumentAlreadyExists = {
  name: "DocumentAlreadyExists",
  code: "DocumentAlreadyExists",
  retryable: null,
  schema: DocumentAlreadyExists,
};

const ssmErrorDocumentLimitExceeded = {
  name: "DocumentLimitExceeded",
  code: "DocumentLimitExceeded",
  retryable: null,
  schema: DocumentLimitExceeded,
};

const ssmErrorInvalidDocumentContent = {
  name: "InvalidDocumentContent",
  code: "InvalidDocumentContent",
  retryable: null,
  schema: InvalidDocumentContent,
};

const ssmErrorInvalidDocumentSchemaVersion = {
  name: "InvalidDocumentSchemaVersion",
  code: "InvalidDocumentSchemaVersion",
  retryable: null,
  schema: InvalidDocumentSchemaVersion,
};

const ssmErrorMaxDocumentSizeExceeded = {
  name: "MaxDocumentSizeExceeded",
  code: "MaxDocumentSizeExceeded",
  retryable: null,
  schema: MaxDocumentSizeExceeded,
};

const ssmErrorNoLongerSupportedException = {
  name: "NoLongerSupportedException",
  code: "NoLongerSupported",
  retryable: null,
  schema: NoLongerSupportedException,
};

const ssmErrorIdempotentParameterMismatch = {
  name: "IdempotentParameterMismatch",
  code: "IdempotentParameterMismatch",
  retryable: null,
  schema: IdempotentParameterMismatch,
};

const ssmErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  code: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const ssmErrorOpsItemAccessDeniedException = {
  name: "OpsItemAccessDeniedException",
  code: "OpsItemAccessDeniedException",
  retryable: null,
  schema: OpsItemAccessDeniedException,
};

const ssmErrorOpsItemAlreadyExistsException = {
  name: "OpsItemAlreadyExistsException",
  code: "OpsItemAlreadyExistsException",
  retryable: null,
  schema: OpsItemAlreadyExistsException,
};

const ssmErrorOpsMetadataAlreadyExistsException = {
  name: "OpsMetadataAlreadyExistsException",
  code: "OpsMetadataAlreadyExistsException",
  retryable: null,
  schema: OpsMetadataAlreadyExistsException,
};

const ssmErrorOpsMetadataInvalidArgumentException = {
  name: "OpsMetadataInvalidArgumentException",
  code: "OpsMetadataInvalidArgumentException",
  retryable: null,
  schema: OpsMetadataInvalidArgumentException,
};

const ssmErrorOpsMetadataLimitExceededException = {
  name: "OpsMetadataLimitExceededException",
  code: "OpsMetadataLimitExceededException",
  retryable: null,
  schema: OpsMetadataLimitExceededException,
};

const ssmErrorOpsMetadataTooManyUpdatesException = {
  name: "OpsMetadataTooManyUpdatesException",
  code: "OpsMetadataTooManyUpdatesException",
  retryable: null,
  schema: OpsMetadataTooManyUpdatesException,
};

const ssmErrorResourceDataSyncAlreadyExistsException = {
  name: "ResourceDataSyncAlreadyExistsException",
  code: "ResourceDataSyncAlreadyExists",
  retryable: null,
  schema: ResourceDataSyncAlreadyExistsException,
};

const ssmErrorResourceDataSyncCountExceededException = {
  name: "ResourceDataSyncCountExceededException",
  code: "ResourceDataSyncCountExceeded",
  retryable: null,
  schema: ResourceDataSyncCountExceededException,
};

const ssmErrorResourceDataSyncInvalidConfigurationException = {
  name: "ResourceDataSyncInvalidConfigurationException",
  code: "ResourceDataSyncInvalidConfiguration",
  retryable: null,
  schema: ResourceDataSyncInvalidConfigurationException,
};

const ssmErrorInvalidActivation = {
  name: "InvalidActivation",
  code: "InvalidActivation",
  retryable: null,
  schema: InvalidActivation,
};

const ssmErrorInvalidActivationId = {
  name: "InvalidActivationId",
  code: "InvalidActivationId",
  retryable: null,
  schema: InvalidActivationId,
};

const ssmErrorAssociationDoesNotExist = {
  name: "AssociationDoesNotExist",
  code: "AssociationDoesNotExist",
  retryable: null,
  schema: AssociationDoesNotExist,
};

const ssmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const ssmErrorAssociatedInstances = {
  name: "AssociatedInstances",
  code: "AssociatedInstances",
  retryable: null,
  schema: AssociatedInstances,
};

const ssmErrorInvalidDocumentOperation = {
  name: "InvalidDocumentOperation",
  code: "InvalidDocumentOperation",
  retryable: null,
  schema: InvalidDocumentOperation,
};

const ssmErrorInvalidDeleteInventoryParametersException = {
  name: "InvalidDeleteInventoryParametersException",
  code: "InvalidDeleteInventoryParameters",
  retryable: null,
  schema: InvalidDeleteInventoryParametersException,
};

const ssmErrorInvalidInventoryRequestException = {
  name: "InvalidInventoryRequestException",
  code: "InvalidInventoryRequest",
  retryable: null,
  schema: InvalidInventoryRequestException,
};

const ssmErrorInvalidOptionException = {
  name: "InvalidOptionException",
  code: "InvalidOption",
  retryable: null,
  schema: InvalidOptionException,
};

const ssmErrorInvalidTypeNameException = {
  name: "InvalidTypeNameException",
  code: "InvalidTypeName",
  retryable: null,
  schema: InvalidTypeNameException,
};

const ssmErrorOpsMetadataNotFoundException = {
  name: "OpsMetadataNotFoundException",
  code: "OpsMetadataNotFoundException",
  retryable: null,
  schema: OpsMetadataNotFoundException,
};

const ssmErrorParameterNotFound = {
  name: "ParameterNotFound",
  code: "ParameterNotFound",
  retryable: null,
  schema: ParameterNotFound,
};

const ssmErrorResourceInUseException = {
  name: "ResourceInUseException",
  code: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const ssmErrorResourceDataSyncNotFoundException = {
  name: "ResourceDataSyncNotFoundException",
  code: "ResourceDataSyncNotFound",
  retryable: null,
  schema: ResourceDataSyncNotFoundException,
};

const ssmErrorMalformedResourcePolicyDocumentException = {
  name: "MalformedResourcePolicyDocumentException",
  code: "MalformedResourcePolicyDocumentException",
  retryable: null,
  schema: MalformedResourcePolicyDocumentException,
};

const ssmErrorResourcePolicyConflictException = {
  name: "ResourcePolicyConflictException",
  code: "ResourcePolicyConflictException",
  retryable: null,
  schema: ResourcePolicyConflictException,
};

const ssmErrorResourcePolicyInvalidParameterException = {
  name: "ResourcePolicyInvalidParameterException",
  code: "ResourcePolicyInvalidParameterException",
  retryable: null,
  schema: ResourcePolicyInvalidParameterException,
};

const ssmErrorResourcePolicyNotFoundException = {
  name: "ResourcePolicyNotFoundException",
  code: "ResourcePolicyNotFoundException",
  retryable: null,
  schema: ResourcePolicyNotFoundException,
};

const ssmErrorTargetInUseException = {
  name: "TargetInUseException",
  code: "TargetInUseException",
  retryable: null,
  schema: TargetInUseException,
};

const ssmErrorInvalidFilter = {
  name: "InvalidFilter",
  code: "InvalidFilter",
  retryable: null,
  schema: InvalidFilter,
};

const ssmErrorInvalidNextToken = {
  name: "InvalidNextToken",
  code: "InvalidNextToken",
  retryable: null,
  schema: InvalidNextToken,
};

const ssmErrorInvalidAssociationVersion = {
  name: "InvalidAssociationVersion",
  code: "InvalidAssociationVersion",
  retryable: null,
  schema: InvalidAssociationVersion,
};

const ssmErrorAssociationExecutionDoesNotExist = {
  name: "AssociationExecutionDoesNotExist",
  code: "AssociationExecutionDoesNotExist",
  retryable: null,
  schema: AssociationExecutionDoesNotExist,
};

const ssmErrorInvalidFilterKey = {
  name: "InvalidFilterKey",
  code: "InvalidFilterKey",
  retryable: null,
  schema: InvalidFilterKey,
};

const ssmErrorInvalidFilterValue = {
  name: "InvalidFilterValue",
  code: "InvalidFilterValue",
  retryable: null,
  schema: InvalidFilterValue,
};

const ssmErrorAutomationExecutionNotFoundException = {
  name: "AutomationExecutionNotFoundException",
  code: "AutomationExecutionNotFound",
  retryable: null,
  schema: AutomationExecutionNotFoundException,
};

const ssmErrorInvalidPermissionType = {
  name: "InvalidPermissionType",
  code: "InvalidPermissionType",
  retryable: null,
  schema: InvalidPermissionType,
};

const ssmErrorUnsupportedOperatingSystem = {
  name: "UnsupportedOperatingSystem",
  code: "UnsupportedOperatingSystem",
  retryable: null,
  schema: UnsupportedOperatingSystem,
};

const ssmErrorInvalidInstanceInformationFilterValue = {
  name: "InvalidInstanceInformationFilterValue",
  code: "InvalidInstanceInformationFilterValue",
  retryable: null,
  schema: InvalidInstanceInformationFilterValue,
};

const ssmErrorInvalidInstancePropertyFilterValue = {
  name: "InvalidInstancePropertyFilterValue",
  code: "InvalidInstancePropertyFilterValue",
  retryable: null,
  schema: InvalidInstancePropertyFilterValue,
};

const ssmErrorInvalidDeletionIdException = {
  name: "InvalidDeletionIdException",
  code: "InvalidDeletionId",
  retryable: null,
  schema: InvalidDeletionIdException,
};

const ssmErrorInvalidFilterOption = {
  name: "InvalidFilterOption",
  code: "InvalidFilterOption",
  retryable: null,
  schema: InvalidFilterOption,
};

const ssmErrorOpsItemRelatedItemAssociationNotFoundException = {
  name: "OpsItemRelatedItemAssociationNotFoundException",
  code: "OpsItemRelatedItemAssociationNotFoundException",
  retryable: null,
  schema: OpsItemRelatedItemAssociationNotFoundException,
};

const ssmErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const ssmErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ssmErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ssmErrorInvalidDocumentType = {
  name: "InvalidDocumentType",
  code: "InvalidDocumentType",
  retryable: null,
  schema: InvalidDocumentType,
};

const ssmErrorUnsupportedCalendarException = {
  name: "UnsupportedCalendarException",
  code: "UnsupportedCalendarException",
  retryable: null,
  schema: UnsupportedCalendarException,
};

const ssmErrorInvalidPluginName = {
  name: "InvalidPluginName",
  code: "InvalidPluginName",
  retryable: null,
  schema: InvalidPluginName,
};

const ssmErrorInvocationDoesNotExist = {
  name: "InvocationDoesNotExist",
  code: "InvocationDoesNotExist",
  retryable: null,
  schema: InvocationDoesNotExist,
};

const ssmErrorUnsupportedFeatureRequiredException = {
  name: "UnsupportedFeatureRequiredException",
  code: "UnsupportedFeatureRequiredException",
  retryable: null,
  schema: UnsupportedFeatureRequiredException,
};

const ssmErrorInvalidAggregatorException = {
  name: "InvalidAggregatorException",
  code: "InvalidAggregator",
  retryable: null,
  schema: InvalidAggregatorException,
};

const ssmErrorInvalidInventoryGroupException = {
  name: "InvalidInventoryGroupException",
  code: "InvalidInventoryGroup",
  retryable: null,
  schema: InvalidInventoryGroupException,
};

const ssmErrorInvalidResultAttributeException = {
  name: "InvalidResultAttributeException",
  code: "InvalidResultAttribute",
  retryable: null,
  schema: InvalidResultAttributeException,
};

const ssmErrorInvalidKeyId = {
  name: "InvalidKeyId",
  code: "InvalidKeyId",
  retryable: null,
  schema: InvalidKeyId,
};

const ssmErrorParameterVersionNotFound = {
  name: "ParameterVersionNotFound",
  code: "ParameterVersionNotFound",
  retryable: null,
  schema: ParameterVersionNotFound,
};

const ssmErrorServiceSettingNotFound = {
  name: "ServiceSettingNotFound",
  code: "ServiceSettingNotFound",
  retryable: null,
  schema: ServiceSettingNotFound,
};

const ssmErrorParameterVersionLabelLimitExceeded = {
  name: "ParameterVersionLabelLimitExceeded",
  code: "ParameterVersionLabelLimitExceeded",
  retryable: null,
  schema: ParameterVersionLabelLimitExceeded,
};

const ssmErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  code: "UnsupportedOperation",
  retryable: null,
  schema: UnsupportedOperationException,
};

const ssmErrorDocumentPermissionLimit = {
  name: "DocumentPermissionLimit",
  code: "DocumentPermissionLimit",
  retryable: null,
  schema: DocumentPermissionLimit,
};

const ssmErrorComplianceTypeCountLimitExceededException = {
  name: "ComplianceTypeCountLimitExceededException",
  code: "ComplianceTypeCountLimitExceeded",
  retryable: null,
  schema: ComplianceTypeCountLimitExceededException,
};

const ssmErrorInvalidItemContentException = {
  name: "InvalidItemContentException",
  code: "InvalidItemContent",
  retryable: null,
  schema: InvalidItemContentException,
};

const ssmErrorItemSizeLimitExceededException = {
  name: "ItemSizeLimitExceededException",
  code: "ItemSizeLimitExceeded",
  retryable: null,
  schema: ItemSizeLimitExceededException,
};

const ssmErrorTotalSizeLimitExceededException = {
  name: "TotalSizeLimitExceededException",
  code: "TotalSizeLimitExceeded",
  retryable: null,
  schema: TotalSizeLimitExceededException,
};

const ssmErrorCustomSchemaCountLimitExceededException = {
  name: "CustomSchemaCountLimitExceededException",
  code: "CustomSchemaCountLimitExceeded",
  retryable: null,
  schema: CustomSchemaCountLimitExceededException,
};

const ssmErrorInvalidInventoryItemContextException = {
  name: "InvalidInventoryItemContextException",
  code: "InvalidInventoryItemContext",
  retryable: null,
  schema: InvalidInventoryItemContextException,
};

const ssmErrorItemContentMismatchException = {
  name: "ItemContentMismatchException",
  code: "ItemContentMismatch",
  retryable: null,
  schema: ItemContentMismatchException,
};

const ssmErrorSubTypeCountLimitExceededException = {
  name: "SubTypeCountLimitExceededException",
  code: "SubTypeCountLimitExceeded",
  retryable: null,
  schema: SubTypeCountLimitExceededException,
};

const ssmErrorUnsupportedInventoryItemContextException = {
  name: "UnsupportedInventoryItemContextException",
  code: "UnsupportedInventoryItemContext",
  retryable: null,
  schema: UnsupportedInventoryItemContextException,
};

const ssmErrorUnsupportedInventorySchemaVersionException = {
  name: "UnsupportedInventorySchemaVersionException",
  code: "UnsupportedInventorySchemaVersion",
  retryable: null,
  schema: UnsupportedInventorySchemaVersionException,
};

const ssmErrorHierarchyLevelLimitExceededException = {
  name: "HierarchyLevelLimitExceededException",
  code: "HierarchyLevelLimitExceededException",
  retryable: null,
  schema: HierarchyLevelLimitExceededException,
};

const ssmErrorHierarchyTypeMismatchException = {
  name: "HierarchyTypeMismatchException",
  code: "HierarchyTypeMismatchException",
  retryable: null,
  schema: HierarchyTypeMismatchException,
};

const ssmErrorIncompatiblePolicyException = {
  name: "IncompatiblePolicyException",
  code: "IncompatiblePolicyException",
  retryable: null,
  schema: IncompatiblePolicyException,
};

const ssmErrorInvalidAllowedPatternException = {
  name: "InvalidAllowedPatternException",
  code: "InvalidAllowedPatternException",
  retryable: null,
  schema: InvalidAllowedPatternException,
};

const ssmErrorInvalidPolicyAttributeException = {
  name: "InvalidPolicyAttributeException",
  code: "InvalidPolicyAttributeException",
  retryable: null,
  schema: InvalidPolicyAttributeException,
};

const ssmErrorInvalidPolicyTypeException = {
  name: "InvalidPolicyTypeException",
  code: "InvalidPolicyTypeException",
  retryable: null,
  schema: InvalidPolicyTypeException,
};

const ssmErrorParameterAlreadyExists = {
  name: "ParameterAlreadyExists",
  code: "ParameterAlreadyExists",
  retryable: null,
  schema: ParameterAlreadyExists,
};

const ssmErrorParameterLimitExceeded = {
  name: "ParameterLimitExceeded",
  code: "ParameterLimitExceeded",
  retryable: null,
  schema: ParameterLimitExceeded,
};

const ssmErrorParameterMaxVersionLimitExceeded = {
  name: "ParameterMaxVersionLimitExceeded",
  code: "ParameterMaxVersionLimitExceeded",
  retryable: null,
  schema: ParameterMaxVersionLimitExceeded,
};

const ssmErrorParameterPatternMismatchException = {
  name: "ParameterPatternMismatchException",
  code: "ParameterPatternMismatchException",
  retryable: null,
  schema: ParameterPatternMismatchException,
};

const ssmErrorPoliciesLimitExceededException = {
  name: "PoliciesLimitExceededException",
  code: "PoliciesLimitExceededException",
  retryable: null,
  schema: PoliciesLimitExceededException,
};

const ssmErrorUnsupportedParameterType = {
  name: "UnsupportedParameterType",
  code: "UnsupportedParameterType",
  retryable: null,
  schema: UnsupportedParameterType,
};

const ssmErrorResourcePolicyLimitExceededException = {
  name: "ResourcePolicyLimitExceededException",
  code: "ResourcePolicyLimitExceededException",
  retryable: null,
  schema: ResourcePolicyLimitExceededException,
};

const ssmErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExistsException",
  retryable: null,
  schema: AlreadyExistsException,
};

const ssmErrorFeatureNotAvailableException = {
  name: "FeatureNotAvailableException",
  code: "FeatureNotAvailableException",
  retryable: null,
  schema: FeatureNotAvailableException,
};

const ssmErrorAutomationStepNotFoundException = {
  name: "AutomationStepNotFoundException",
  code: "AutomationStepNotFoundException",
  retryable: null,
  schema: AutomationStepNotFoundException,
};

const ssmErrorInvalidAutomationSignalException = {
  name: "InvalidAutomationSignalException",
  code: "InvalidAutomationSignalException",
  retryable: null,
  schema: InvalidAutomationSignalException,
};

const ssmErrorInvalidNotificationConfig = {
  name: "InvalidNotificationConfig",
  code: "InvalidNotificationConfig",
  retryable: null,
  schema: InvalidNotificationConfig,
};

const ssmErrorInvalidOutputFolder = {
  name: "InvalidOutputFolder",
  code: "InvalidOutputFolder",
  retryable: null,
  schema: InvalidOutputFolder,
};

const ssmErrorInvalidRole = {
  name: "InvalidRole",
  code: "InvalidRole",
  retryable: null,
  schema: InvalidRole,
};

const ssmErrorInvalidAssociation = {
  name: "InvalidAssociation",
  code: "InvalidAssociation",
  retryable: null,
  schema: InvalidAssociation,
};

const ssmErrorAutomationDefinitionNotFoundException = {
  name: "AutomationDefinitionNotFoundException",
  code: "AutomationDefinitionNotFound",
  retryable: null,
  schema: AutomationDefinitionNotFoundException,
};

const ssmErrorAutomationDefinitionVersionNotFoundException = {
  name: "AutomationDefinitionVersionNotFoundException",
  code: "AutomationDefinitionVersionNotFound",
  retryable: null,
  schema: AutomationDefinitionVersionNotFoundException,
};

const ssmErrorAutomationExecutionLimitExceededException = {
  name: "AutomationExecutionLimitExceededException",
  code: "AutomationExecutionLimitExceeded",
  retryable: null,
  schema: AutomationExecutionLimitExceededException,
};

const ssmErrorInvalidAutomationExecutionParametersException = {
  name: "InvalidAutomationExecutionParametersException",
  code: "InvalidAutomationExecutionParameters",
  retryable: null,
  schema: InvalidAutomationExecutionParametersException,
};

const ssmErrorAutomationDefinitionNotApprovedException = {
  name: "AutomationDefinitionNotApprovedException",
  code: "AutomationDefinitionNotApproved",
  retryable: null,
  schema: AutomationDefinitionNotApprovedException,
};

const ssmErrorTargetNotConnected = {
  name: "TargetNotConnected",
  code: "TargetNotConnected",
  retryable: null,
  schema: TargetNotConnected,
};

const ssmErrorInvalidAutomationStatusUpdateException = {
  name: "InvalidAutomationStatusUpdateException",
  code: "InvalidAutomationStatusUpdateException",
  retryable: null,
  schema: InvalidAutomationStatusUpdateException,
};

const ssmErrorAssociationVersionLimitExceeded = {
  name: "AssociationVersionLimitExceeded",
  code: "AssociationVersionLimitExceeded",
  retryable: null,
  schema: AssociationVersionLimitExceeded,
};

const ssmErrorInvalidUpdate = {
  name: "InvalidUpdate",
  code: "InvalidUpdate",
  retryable: null,
  schema: InvalidUpdate,
};

const ssmErrorStatusUnchanged = {
  name: "StatusUnchanged",
  code: "StatusUnchanged",
  retryable: null,
  schema: StatusUnchanged,
};

const ssmErrorDocumentVersionLimitExceeded = {
  name: "DocumentVersionLimitExceeded",
  code: "DocumentVersionLimitExceeded",
  retryable: null,
  schema: DocumentVersionLimitExceeded,
};

const ssmErrorDuplicateDocumentContent = {
  name: "DuplicateDocumentContent",
  code: "DuplicateDocumentContent",
  retryable: null,
  schema: DuplicateDocumentContent,
};

const ssmErrorDuplicateDocumentVersionName = {
  name: "DuplicateDocumentVersionName",
  code: "DuplicateDocumentVersionName",
  retryable: null,
  schema: DuplicateDocumentVersionName,
};

const ssmErrorOpsMetadataKeyLimitExceededException = {
  name: "OpsMetadataKeyLimitExceededException",
  code: "OpsMetadataKeyLimitExceededException",
  retryable: null,
  schema: OpsMetadataKeyLimitExceededException,
};

const ssmErrorResourceDataSyncConflictException = {
  name: "ResourceDataSyncConflictException",
  code: "ResourceDataSyncConflictException",
  retryable: null,
  schema: ResourceDataSyncConflictException,
};

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddTagsToResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsToResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorTooManyTagsError,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const associateOpsItemRelatedItemOperation = () =>
  ({
    name: "AssociateOpsItemRelatedItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.AssociateOpsItemRelatedItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateOpsItemRelatedItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateOpsItemRelatedItemRequest,
    output: AssociateOpsItemRelatedItemResponse,
    errors: [
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorOpsItemRelatedItemAlreadyExistsException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const cancelCommandOperation = () =>
  ({
    name: "CancelCommand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CancelCommand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelCommandRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelCommandRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidCommandId,
      ssmErrorInvalidInstanceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const cancelMaintenanceWindowExecutionOperation = () =>
  ({
    name: "CancelMaintenanceWindowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CancelMaintenanceWindowExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelMaintenanceWindowExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelMaintenanceWindowExecutionRequest,
    output: CancelMaintenanceWindowExecutionResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const createActivationOperation = () =>
  ({
    name: "CreateActivation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateActivation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateActivationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateActivationRequest,
    output: CreateActivationResult,
    errors: [ssmErrorInvalidParameters, ssmErrorInternalServerError],
  }) as const;

const createAssociationOperation = () =>
  ({
    name: "CreateAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAssociationRequest,
    output: CreateAssociationResult,
    errors: [
      ssmErrorAssociationAlreadyExists,
      ssmErrorAssociationLimitExceeded,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTag,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createAssociationBatchOperation = () =>
  ({
    name: "CreateAssociationBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateAssociationBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAssociationBatchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAssociationBatchRequest,
    output: CreateAssociationBatchResult,
    errors: [
      ssmErrorAssociationLimitExceeded,
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createCloudConnectorOperation = () =>
  ({
    name: "CreateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCloudConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCloudConnectorRequest,
    output: CreateCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorServiceQuotaExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createDocumentOperation = () =>
  ({
    name: "CreateDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDocumentRequest,
    output: CreateDocumentResult,
    errors: [
      ssmErrorDocumentAlreadyExists,
      ssmErrorDocumentLimitExceeded,
      ssmErrorInvalidDocumentContent,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorNoLongerSupportedException,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createMaintenanceWindowOperation = () =>
  ({
    name: "CreateMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMaintenanceWindowRequest,
    output: CreateMaintenanceWindowResult,
    errors: [
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createOpsItemOperation = () =>
  ({
    name: "CreateOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateOpsItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOpsItemRequest,
    output: CreateOpsItemResponse,
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemAlreadyExistsException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createOpsMetadataOperation = () =>
  ({
    name: "CreateOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateOpsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOpsMetadataRequest,
    output: CreateOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataAlreadyExistsException,
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataLimitExceededException,
      ssmErrorOpsMetadataTooManyUpdatesException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createPatchBaselineOperation = () =>
  ({
    name: "CreatePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreatePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreatePatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePatchBaselineRequest,
    output: CreatePatchBaselineResult,
    errors: [
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createResourceDataSyncOperation = () =>
  ({
    name: "CreateResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateResourceDataSyncRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncAlreadyExistsException,
      ssmErrorResourceDataSyncCountExceededException,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteActivationOperation = () =>
  ({
    name: "DeleteActivation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteActivation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteActivationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteActivationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidActivation,
      ssmErrorInvalidActivationId,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteAssociationOperation = () =>
  ({
    name: "DeleteAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAssociationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteCloudConnectorOperation = () =>
  ({
    name: "DeleteCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCloudConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCloudConnectorRequest,
    output: DeleteCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorResourceNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteDocumentOperation = () =>
  ({
    name: "DeleteDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDocumentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAssociatedInstances,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteInventoryOperation = () =>
  ({
    name: "DeleteInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteInventoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInventoryRequest,
    output: DeleteInventoryResult,
    errors: [
      ssmErrorInvalidDeleteInventoryParametersException,
      ssmErrorInvalidInventoryRequestException,
      ssmErrorInvalidOptionException,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteMaintenanceWindowOperation = () =>
  ({
    name: "DeleteMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMaintenanceWindowRequest,
    output: DeleteMaintenanceWindowResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const deleteOpsItemOperation = () =>
  ({
    name: "DeleteOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOpsItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOpsItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteOpsMetadataOperation = () =>
  ({
    name: "DeleteOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOpsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOpsMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteParameterOperation = () =>
  ({
    name: "DeleteParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteParameterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteParameterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorParameterNotFound, ssmErrorInternalServerError],
  }) as const;

const deleteParametersOperation = () =>
  ({
    name: "DeleteParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteParametersRequest,
    output: DeleteParametersResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const deletePatchBaselineOperation = () =>
  ({
    name: "DeletePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeletePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePatchBaselineRequest,
    output: DeletePatchBaselineResult,
    errors: [ssmErrorResourceInUseException, ssmErrorInternalServerError],
  }) as const;

const deleteResourceDataSyncOperation = () =>
  ({
    name: "DeleteResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourceDataSyncRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorMalformedResourcePolicyDocumentException,
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyConflictException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorResourcePolicyNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deregisterDefaultHostManagementConfigurationOperation = () =>
  ({
    name: "DeregisterDefaultHostManagementConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterDefaultHostManagementConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterDefaultHostManagementConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterDefaultHostManagementConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorInternalServerError],
  }) as const;

const deregisterManagedInstanceOperation = () =>
  ({
    name: "DeregisterManagedInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterManagedInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterManagedInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterManagedInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorInvalidInstanceId, ssmErrorInternalServerError],
  }) as const;

const deregisterPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "DeregisterPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterPatchBaselineForPatchGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterPatchBaselineForPatchGroupRequest,
    output: DeregisterPatchBaselineForPatchGroupResult,
    errors: [ssmErrorInvalidResourceId, ssmErrorInternalServerError],
  }) as const;

const deregisterTargetFromMaintenanceWindowOperation = () =>
  ({
    name: "DeregisterTargetFromMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterTargetFromMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterTargetFromMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterTargetFromMaintenanceWindowRequest,
    output: DeregisterTargetFromMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorTargetInUseException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deregisterTaskFromMaintenanceWindowOperation = () =>
  ({
    name: "DeregisterTaskFromMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterTaskFromMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterTaskFromMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterTaskFromMaintenanceWindowRequest,
    output: DeregisterTaskFromMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeActivationsOperation = () =>
  ({
    name: "DescribeActivations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeActivations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeActivationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeActivationsRequest,
    output: DescribeActivationsResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationOperation = () =>
  ({
    name: "DescribeAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAssociationRequest,
    output: DescribeAssociationResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidAssociationVersion,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationExecutionTargetsOperation = () =>
  ({
    name: "DescribeAssociationExecutionTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociationExecutionTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAssociationExecutionTargetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAssociationExecutionTargetsRequest,
    output: DescribeAssociationExecutionTargetsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorAssociationExecutionDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationExecutionsOperation = () =>
  ({
    name: "DescribeAssociationExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociationExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAssociationExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAssociationExecutionsRequest,
    output: DescribeAssociationExecutionsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAutomationExecutionsOperation = () =>
  ({
    name: "DescribeAutomationExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAutomationExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAutomationExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAutomationExecutionsRequest,
    output: DescribeAutomationExecutionsResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAutomationStepExecutionsOperation = () =>
  ({
    name: "DescribeAutomationStepExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAutomationStepExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAutomationStepExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAutomationStepExecutionsRequest,
    output: DescribeAutomationStepExecutionsResult,
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAvailablePatchesOperation = () =>
  ({
    name: "DescribeAvailablePatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAvailablePatches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAvailablePatchesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAvailablePatchesRequest,
    output: DescribeAvailablePatchesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeDocumentOperation = () =>
  ({
    name: "DescribeDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDocumentRequest,
    output: DescribeDocumentResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeDocumentPermissionOperation = () =>
  ({
    name: "DescribeDocumentPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeDocumentPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDocumentPermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDocumentPermissionRequest,
    output: DescribeDocumentPermissionResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidPermissionType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeEffectiveInstanceAssociationsOperation = () =>
  ({
    name: "DescribeEffectiveInstanceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeEffectiveInstanceAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeEffectiveInstanceAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEffectiveInstanceAssociationsRequest,
    output: DescribeEffectiveInstanceAssociationsResult,
    errors: [
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeEffectivePatchesForPatchBaselineOperation = () =>
  ({
    name: "DescribeEffectivePatchesForPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeEffectivePatchesForPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeEffectivePatchesForPatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEffectivePatchesForPatchBaselineRequest,
    output: DescribeEffectivePatchesForPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorUnsupportedOperatingSystem,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstanceAssociationsStatusOperation = () =>
  ({
    name: "DescribeInstanceAssociationsStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceAssociationsStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstanceAssociationsStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstanceAssociationsStatusRequest,
    output: DescribeInstanceAssociationsStatusResult,
    errors: [
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstanceInformationOperation = () =>
  ({
    name: "DescribeInstanceInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceInformation",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstanceInformationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstanceInformationRequest,
    output: DescribeInstanceInformationResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInstanceInformationFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePatchStatesOperation = () =>
  ({
    name: "DescribeInstancePatchStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatchStates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstancePatchStatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstancePatchStatesRequest,
    output: DescribeInstancePatchStatesResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const describeInstancePatchStatesForPatchGroupOperation = () =>
  ({
    name: "DescribeInstancePatchStatesForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatchStatesForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstancePatchStatesForPatchGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstancePatchStatesForPatchGroupRequest,
    output: DescribeInstancePatchStatesForPatchGroupResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePatchesOperation = () =>
  ({
    name: "DescribeInstancePatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstancePatchesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstancePatchesRequest,
    output: DescribeInstancePatchesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePropertiesOperation = () =>
  ({
    name: "DescribeInstanceProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInstancePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstancePropertiesRequest,
    output: DescribeInstancePropertiesResult,
    errors: [
      ssmErrorInvalidActivationId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInstancePropertyFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInventoryDeletionsOperation = () =>
  ({
    name: "DescribeInventoryDeletions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInventoryDeletions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInventoryDeletionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInventoryDeletionsRequest,
    output: DescribeInventoryDeletionsResult,
    errors: [
      ssmErrorInvalidDeletionIdException,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeMaintenanceWindowExecutionTaskInvocationsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutionTaskInvocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowExecutionTaskInvocationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowExecutionTaskInvocationsRequest,
    output: DescribeMaintenanceWindowExecutionTaskInvocationsResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowExecutionTasksOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutionTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowExecutionTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowExecutionTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowExecutionTasksRequest,
    output: DescribeMaintenanceWindowExecutionTasksResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowExecutionsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowExecutionsRequest,
    output: DescribeMaintenanceWindowExecutionsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowScheduleOperation = () =>
  ({
    name: "DescribeMaintenanceWindowSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowScheduleRequest,
    output: DescribeMaintenanceWindowScheduleResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowTargetsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowTargetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowTargetsRequest,
    output: DescribeMaintenanceWindowTargetsResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowTasksOperation = () =>
  ({
    name: "DescribeMaintenanceWindowTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowTasksRequest,
    output: DescribeMaintenanceWindowTasksResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowsOperation = () =>
  ({
    name: "DescribeMaintenanceWindows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindows",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowsRequest,
    output: DescribeMaintenanceWindowsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowsForTargetOperation = () =>
  ({
    name: "DescribeMaintenanceWindowsForTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowsForTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMaintenanceWindowsForTargetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMaintenanceWindowsForTargetRequest,
    output: DescribeMaintenanceWindowsForTargetResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeOpsItemsOperation = () =>
  ({
    name: "DescribeOpsItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeOpsItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeOpsItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOpsItemsRequest,
    output: DescribeOpsItemsResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeParametersOperation = () =>
  ({
    name: "DescribeParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeParametersRequest,
    output: DescribeParametersResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterOption,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describePatchBaselinesOperation = () =>
  ({
    name: "DescribePatchBaselines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchBaselines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribePatchBaselinesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePatchBaselinesRequest,
    output: DescribePatchBaselinesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describePatchGroupStateOperation = () =>
  ({
    name: "DescribePatchGroupState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchGroupState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePatchGroupStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePatchGroupStateRequest,
    output: DescribePatchGroupStateResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const describePatchGroupsOperation = () =>
  ({
    name: "DescribePatchGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribePatchGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePatchGroupsRequest,
    output: DescribePatchGroupsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describePatchPropertiesOperation = () =>
  ({
    name: "DescribePatchProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribePatchPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePatchPropertiesRequest,
    output: DescribePatchPropertiesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeSessionsOperation = () =>
  ({
    name: "DescribeSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSessionsRequest,
    output: DescribeSessionsResponse,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const disassociateOpsItemRelatedItemOperation = () =>
  ({
    name: "DisassociateOpsItemRelatedItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DisassociateOpsItemRelatedItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateOpsItemRelatedItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateOpsItemRelatedItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorOpsItemRelatedItemAssociationNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getAccessTokenOperation = () =>
  ({
    name: "GetAccessToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetAccessToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAccessTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAccessTokenRequest,
    output: GetAccessTokenResponse,
    errors: [
      ssmErrorAccessDeniedException,
      ssmErrorResourceNotFoundException,
      ssmErrorThrottlingException,
      ssmErrorValidationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getAutomationExecutionOperation = () =>
  ({
    name: "GetAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAutomationExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAutomationExecutionRequest,
    output: GetAutomationExecutionResult,
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getCalendarStateOperation = () =>
  ({
    name: "GetCalendarState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCalendarState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCalendarStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCalendarStateRequest,
    output: GetCalendarStateResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentType,
      ssmErrorUnsupportedCalendarException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getCloudConnectorOperation = () =>
  ({
    name: "GetCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCloudConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCloudConnectorRequest,
    output: GetCloudConnectorResult,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

const getCommandInvocationOperation = () =>
  ({
    name: "GetCommandInvocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCommandInvocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCommandInvocationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCommandInvocationRequest,
    output: GetCommandInvocationResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidPluginName,
      ssmErrorInvocationDoesNotExist,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getConnectionStatusOperation = () =>
  ({
    name: "GetConnectionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetConnectionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetConnectionStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConnectionStatusRequest,
    output: GetConnectionStatusResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getDefaultPatchBaselineOperation = () =>
  ({
    name: "GetDefaultPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDefaultPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDefaultPatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDefaultPatchBaselineRequest,
    output: GetDefaultPatchBaselineResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getDeployablePatchSnapshotForInstanceOperation = () =>
  ({
    name: "GetDeployablePatchSnapshotForInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDeployablePatchSnapshotForInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeployablePatchSnapshotForInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeployablePatchSnapshotForInstanceRequest,
    output: GetDeployablePatchSnapshotForInstanceResult,
    errors: [
      ssmErrorUnsupportedFeatureRequiredException,
      ssmErrorUnsupportedOperatingSystem,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getDocumentOperation = () =>
  ({
    name: "GetDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDocumentRequest,
    output: GetDocumentResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getExecutionPreviewOperation = () =>
  ({
    name: "GetExecutionPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetExecutionPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetExecutionPreviewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetExecutionPreviewRequest,
    output: GetExecutionPreviewResponse,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

const getInventoryOperation = () =>
  ({
    name: "GetInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetInventoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInventoryRequest,
    output: GetInventoryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidInventoryGroupException,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidResultAttributeException,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getInventorySchemaOperation = () =>
  ({
    name: "GetInventorySchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetInventorySchema",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetInventorySchemaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInventorySchemaRequest,
    output: GetInventorySchemaResult,
    errors: [
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getMaintenanceWindowOperation = () =>
  ({
    name: "GetMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaintenanceWindowRequest,
    output: GetMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionOperation = () =>
  ({
    name: "GetMaintenanceWindowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaintenanceWindowExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaintenanceWindowExecutionRequest,
    output: GetMaintenanceWindowExecutionResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionTaskOperation = () =>
  ({
    name: "GetMaintenanceWindowExecutionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecutionTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaintenanceWindowExecutionTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaintenanceWindowExecutionTaskRequest,
    output: GetMaintenanceWindowExecutionTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionTaskInvocationOperation = () =>
  ({
    name: "GetMaintenanceWindowExecutionTaskInvocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaintenanceWindowExecutionTaskInvocationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaintenanceWindowExecutionTaskInvocationRequest,
    output: GetMaintenanceWindowExecutionTaskInvocationResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowTaskOperation = () =>
  ({
    name: "GetMaintenanceWindowTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaintenanceWindowTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaintenanceWindowTaskRequest,
    output: GetMaintenanceWindowTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getOpsItemOperation = () =>
  ({
    name: "GetOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOpsItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOpsItemRequest,
    output: GetOpsItemResponse,
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getOpsMetadataOperation = () =>
  ({
    name: "GetOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOpsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOpsMetadataRequest,
    output: GetOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getOpsSummaryOperation = () =>
  ({
    name: "GetOpsSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetOpsSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOpsSummaryRequest,
    output: GetOpsSummaryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParameterOperation = () =>
  ({
    name: "GetParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetParameterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetParameterRequest,
    output: GetParameterResult,
    errors: [
      ssmErrorInvalidKeyId,
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionNotFound,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParameterHistoryOperation = () =>
  ({
    name: "GetParameterHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameterHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetParameterHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetParameterHistoryRequest,
    output: GetParameterHistoryResult,
    errors: [
      ssmErrorInvalidKeyId,
      ssmErrorInvalidNextToken,
      ssmErrorParameterNotFound,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParametersOperation = () =>
  ({
    name: "GetParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetParametersRequest,
    output: GetParametersResult,
    errors: [ssmErrorInvalidKeyId, ssmErrorInternalServerError],
  }) as const;

const getParametersByPathOperation = () =>
  ({
    name: "GetParametersByPath",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParametersByPath",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetParametersByPathRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetParametersByPathRequest,
    output: GetParametersByPathResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterOption,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidKeyId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getPatchBaselineOperation = () =>
  ({
    name: "GetPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPatchBaselineRequest,
    output: GetPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "GetPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPatchBaselineForPatchGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPatchBaselineForPatchGroupRequest,
    output: GetPatchBaselineForPatchGroupResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getResourcePoliciesOperation = () =>
  ({
    name: "GetResourcePolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetResourcePolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetResourcePoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePoliciesRequest,
    output: GetResourcePoliciesResponse,
    errors: [
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getServiceSettingOperation = () =>
  ({
    name: "GetServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetServiceSettingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetServiceSettingRequest,
    output: GetServiceSettingResult,
    errors: [ssmErrorServiceSettingNotFound, ssmErrorInternalServerError],
  }) as const;

const labelParameterVersionOperation = () =>
  ({
    name: "LabelParameterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.LabelParameterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: LabelParameterVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: LabelParameterVersionRequest,
    output: LabelParameterVersionResult,
    errors: [
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionLabelLimitExceeded,
      ssmErrorParameterVersionNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listAssociationVersionsOperation = () =>
  ({
    name: "ListAssociationVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListAssociationVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAssociationVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociationVersionsRequest,
    output: ListAssociationVersionsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listAssociationsOperation = () =>
  ({
    name: "ListAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociationsRequest,
    output: ListAssociationsResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const listCloudConnectorsOperation = () =>
  ({
    name: "ListCloudConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCloudConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCloudConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCloudConnectorsRequest,
    output: ListCloudConnectorsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const listCommandInvocationsOperation = () =>
  ({
    name: "ListCommandInvocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCommandInvocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCommandInvocationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCommandInvocationsRequest,
    output: ListCommandInvocationsResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listCommandsOperation = () =>
  ({
    name: "ListCommands",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCommands",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCommandsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCommandsRequest,
    output: ListCommandsResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listComplianceItemsOperation = () =>
  ({
    name: "ListComplianceItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListComplianceItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListComplianceItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListComplianceItemsRequest,
    output: ListComplianceItemsResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listComplianceSummariesOperation = () =>
  ({
    name: "ListComplianceSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListComplianceSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListComplianceSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListComplianceSummariesRequest,
    output: ListComplianceSummariesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentMetadataHistoryOperation = () =>
  ({
    name: "ListDocumentMetadataHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocumentMetadataHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListDocumentMetadataHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDocumentMetadataHistoryRequest,
    output: ListDocumentMetadataHistoryResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentVersionsOperation = () =>
  ({
    name: "ListDocumentVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocumentVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDocumentVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDocumentVersionsRequest,
    output: ListDocumentVersionsResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentsOperation = () =>
  ({
    name: "ListDocuments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocuments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDocumentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDocumentsRequest,
    output: ListDocumentsResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listInventoryEntriesOperation = () =>
  ({
    name: "ListInventoryEntries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListInventoryEntries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListInventoryEntriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInventoryEntriesRequest,
    output: ListInventoryEntriesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNodesRequest,
    output: ListNodesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorUnsupportedOperationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listNodesSummaryOperation = () =>
  ({
    name: "ListNodesSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListNodesSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListNodesSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNodesSummaryRequest,
    output: ListNodesSummaryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorUnsupportedOperationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsItemEventsOperation = () =>
  ({
    name: "ListOpsItemEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsItemEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpsItemEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOpsItemEventsRequest,
    output: ListOpsItemEventsResponse,
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsItemRelatedItemsOperation = () =>
  ({
    name: "ListOpsItemRelatedItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsItemRelatedItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpsItemRelatedItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOpsItemRelatedItemsRequest,
    output: ListOpsItemRelatedItemsResponse,
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsMetadataOperation = () =>
  ({
    name: "ListOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOpsMetadataRequest,
    output: ListOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listResourceComplianceSummariesOperation = () =>
  ({
    name: "ListResourceComplianceSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListResourceComplianceSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceComplianceSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceComplianceSummariesRequest,
    output: ListResourceComplianceSummariesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listResourceDataSyncOperation = () =>
  ({
    name: "ListResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceDataSyncRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceDataSyncRequest,
    output: ListResourceDataSyncResult,
    errors: [
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResult,
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const modifyDocumentPermissionOperation = () =>
  ({
    name: "ModifyDocumentPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ModifyDocumentPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyDocumentPermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyDocumentPermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorDocumentLimitExceeded,
      ssmErrorDocumentPermissionLimit,
      ssmErrorInvalidDocument,
      ssmErrorInvalidPermissionType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putComplianceItemsOperation = () =>
  ({
    name: "PutComplianceItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutComplianceItems",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutComplianceItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutComplianceItemsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorComplianceTypeCountLimitExceededException,
      ssmErrorInvalidItemContentException,
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorItemSizeLimitExceededException,
      ssmErrorTotalSizeLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putInventoryOperation = () =>
  ({
    name: "PutInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutInventoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutInventoryRequest,
    output: PutInventoryResult,
    errors: [
      ssmErrorCustomSchemaCountLimitExceededException,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInventoryItemContextException,
      ssmErrorInvalidItemContentException,
      ssmErrorInvalidTypeNameException,
      ssmErrorItemContentMismatchException,
      ssmErrorItemSizeLimitExceededException,
      ssmErrorSubTypeCountLimitExceededException,
      ssmErrorTotalSizeLimitExceededException,
      ssmErrorUnsupportedInventoryItemContextException,
      ssmErrorUnsupportedInventorySchemaVersionException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putParameterOperation = () =>
  ({
    name: "PutParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutParameterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutParameterRequest,
    output: PutParameterResult,
    errors: [
      ssmErrorHierarchyLevelLimitExceededException,
      ssmErrorHierarchyTypeMismatchException,
      ssmErrorIncompatiblePolicyException,
      ssmErrorInvalidAllowedPatternException,
      ssmErrorInvalidKeyId,
      ssmErrorInvalidPolicyAttributeException,
      ssmErrorInvalidPolicyTypeException,
      ssmErrorParameterAlreadyExists,
      ssmErrorParameterLimitExceeded,
      ssmErrorParameterMaxVersionLimitExceeded,
      ssmErrorParameterPatternMismatchException,
      ssmErrorPoliciesLimitExceededException,
      ssmErrorTooManyUpdates,
      ssmErrorUnsupportedParameterType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponse,
    errors: [
      ssmErrorMalformedResourcePolicyDocumentException,
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyConflictException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorResourcePolicyLimitExceededException,
      ssmErrorResourcePolicyNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerDefaultHostManagementConfigurationOperation = () =>
  ({
    name: "RegisterDefaultHostManagementConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterDefaultHostManagementConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterDefaultHostManagementConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterDefaultHostManagementConfigurationRequest,
    output: RegisterDefaultHostManagementConfigurationResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const registerDefaultPatchBaselineOperation = () =>
  ({
    name: "RegisterDefaultPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterDefaultPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterDefaultPatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterDefaultPatchBaselineRequest,
    output: RegisterDefaultPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "RegisterPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterPatchBaselineForPatchGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterPatchBaselineForPatchGroupRequest,
    output: RegisterPatchBaselineForPatchGroupResult,
    errors: [
      ssmErrorAlreadyExistsException,
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerTargetWithMaintenanceWindowOperation = () =>
  ({
    name: "RegisterTargetWithMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterTargetWithMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RegisterTargetWithMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterTargetWithMaintenanceWindowRequest,
    output: RegisterTargetWithMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerTaskWithMaintenanceWindowOperation = () =>
  ({
    name: "RegisterTaskWithMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterTaskWithMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RegisterTaskWithMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterTaskWithMaintenanceWindowRequest,
    output: RegisterTaskWithMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorFeatureNotAvailableException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveTagsFromResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveTagsFromResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const resetServiceSettingOperation = () =>
  ({
    name: "ResetServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ResetServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResetServiceSettingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResetServiceSettingRequest,
    output: ResetServiceSettingResult,
    errors: [
      ssmErrorServiceSettingNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const resumeSessionOperation = () =>
  ({
    name: "ResumeSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ResumeSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResumeSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResumeSessionRequest,
    output: ResumeSessionResponse,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const sendAutomationSignalOperation = () =>
  ({
    name: "SendAutomationSignal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.SendAutomationSignal",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SendAutomationSignalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SendAutomationSignalRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorAutomationStepNotFoundException,
      ssmErrorInvalidAutomationSignalException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const sendCommandOperation = () =>
  ({
    name: "SendCommand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.SendCommand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SendCommandRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SendCommandRequest,
    output: SendCommandResult,
    errors: [
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNotificationConfig,
      ssmErrorInvalidOutputFolder,
      ssmErrorInvalidParameters,
      ssmErrorInvalidRole,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startAccessRequestOperation = () =>
  ({
    name: "StartAccessRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAccessRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartAccessRequestRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartAccessRequestRequest,
    output: StartAccessRequestResponse,
    errors: [
      ssmErrorAccessDeniedException,
      ssmErrorResourceNotFoundException,
      ssmErrorServiceQuotaExceededException,
      ssmErrorThrottlingException,
      ssmErrorValidationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startAssociationsOnceOperation = () =>
  ({
    name: "StartAssociationsOnce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAssociationsOnce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartAssociationsOnceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartAssociationsOnceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorAssociationDoesNotExist, ssmErrorInvalidAssociation],
  }) as const;

const startAutomationExecutionOperation = () =>
  ({
    name: "StartAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartAutomationExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartAutomationExecutionRequest,
    output: StartAutomationExecutionResult,
    errors: [
      ssmErrorAutomationDefinitionNotFoundException,
      ssmErrorAutomationDefinitionVersionNotFoundException,
      ssmErrorAutomationExecutionLimitExceededException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorInvalidAutomationExecutionParametersException,
      ssmErrorInvalidTarget,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startChangeRequestExecutionOperation = () =>
  ({
    name: "StartChangeRequestExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartChangeRequestExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartChangeRequestExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartChangeRequestExecutionRequest,
    output: StartChangeRequestExecutionResult,
    errors: [
      ssmErrorAutomationDefinitionNotApprovedException,
      ssmErrorAutomationDefinitionNotFoundException,
      ssmErrorAutomationDefinitionVersionNotFoundException,
      ssmErrorAutomationExecutionLimitExceededException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorInvalidAutomationExecutionParametersException,
      ssmErrorNoLongerSupportedException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startExecutionPreviewOperation = () =>
  ({
    name: "StartExecutionPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartExecutionPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartExecutionPreviewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartExecutionPreviewRequest,
    output: StartExecutionPreviewResponse,
    errors: [ssmErrorValidationException, ssmErrorInternalServerError],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartSessionRequest,
    output: StartSessionResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorTargetNotConnected,
      ssmErrorInternalServerError,
    ],
  }) as const;

const stopAutomationExecutionOperation = () =>
  ({
    name: "StopAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StopAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopAutomationExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopAutomationExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInvalidAutomationStatusUpdateException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.TerminateSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TerminateSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateSessionRequest,
    output: TerminateSessionResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const unlabelParameterVersionOperation = () =>
  ({
    name: "UnlabelParameterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UnlabelParameterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UnlabelParameterVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UnlabelParameterVersionRequest,
    output: UnlabelParameterVersionResult,
    errors: [
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateAssociationOperation = () =>
  ({
    name: "UpdateAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAssociationRequest,
    output: UpdateAssociationResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorAssociationVersionLimitExceeded,
      ssmErrorInvalidAssociationVersion,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorInvalidUpdate,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateAssociationStatusOperation = () =>
  ({
    name: "UpdateAssociationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateAssociationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAssociationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAssociationStatusRequest,
    output: UpdateAssociationStatusResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorStatusUnchanged,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateCloudConnectorOperation = () =>
  ({
    name: "UpdateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCloudConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCloudConnectorRequest,
    output: UpdateCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorResourceNotFoundException,
      ssmErrorServiceQuotaExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentOperation = () =>
  ({
    name: "UpdateDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDocumentRequest,
    output: UpdateDocumentResult,
    errors: [
      ssmErrorDocumentVersionLimitExceeded,
      ssmErrorDuplicateDocumentContent,
      ssmErrorDuplicateDocumentVersionName,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentContent,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorInvalidDocumentVersion,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentDefaultVersionOperation = () =>
  ({
    name: "UpdateDocumentDefaultVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocumentDefaultVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDocumentDefaultVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDocumentDefaultVersionRequest,
    output: UpdateDocumentDefaultVersionResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentMetadataOperation = () =>
  ({
    name: "UpdateDocumentMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocumentMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDocumentMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDocumentMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidDocumentVersion,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateMaintenanceWindowOperation = () =>
  ({
    name: "UpdateMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMaintenanceWindowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMaintenanceWindowRequest,
    output: UpdateMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateMaintenanceWindowTargetOperation = () =>
  ({
    name: "UpdateMaintenanceWindowTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindowTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMaintenanceWindowTargetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMaintenanceWindowTargetRequest,
    output: UpdateMaintenanceWindowTargetResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateMaintenanceWindowTaskOperation = () =>
  ({
    name: "UpdateMaintenanceWindowTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindowTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMaintenanceWindowTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMaintenanceWindowTaskRequest,
    output: UpdateMaintenanceWindowTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateManagedInstanceRoleOperation = () =>
  ({
    name: "UpdateManagedInstanceRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateManagedInstanceRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateManagedInstanceRoleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateManagedInstanceRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorInvalidInstanceId, ssmErrorInternalServerError],
  }) as const;

const updateOpsItemOperation = () =>
  ({
    name: "UpdateOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateOpsItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateOpsItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemAlreadyExistsException,
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateOpsMetadataOperation = () =>
  ({
    name: "UpdateOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateOpsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateOpsMetadataRequest,
    output: UpdateOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataKeyLimitExceededException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorOpsMetadataTooManyUpdatesException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updatePatchBaselineOperation = () =>
  ({
    name: "UpdatePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdatePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePatchBaselineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePatchBaselineRequest,
    output: UpdatePatchBaselineResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateResourceDataSyncOperation = () =>
  ({
    name: "UpdateResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateResourceDataSyncRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncConflictException,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateServiceSettingOperation = () =>
  ({
    name: "UpdateServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateServiceSettingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateServiceSettingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorServiceSettingNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const validateCloudConnectorOperation = () =>
  ({
    name: "ValidateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ValidateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ValidateCloudConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ValidateCloudConnectorRequest,
    output: ValidateCloudConnectorResult,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

/** Adds or overwrites one or more tags for the specified resource. Tags are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example: Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(addTagsToResourceOperation()),
  );

/** Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are tools in Amazon Web Services Systems Manager. */
export const makeAssociateOpsItemRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(associateOpsItemRelatedItemOperation()),
  );

/** Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped. Success means AWS accepted the request. */
export const makeCancelCommand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(cancelCommandOperation()),
  );

/** Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion. */
export const makeCancelMaintenanceWindowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(cancelMaintenanceWindowExecutionOperation()),
  );

/** Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager tools. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see Using Amazon Web Services Systems Manager in hybrid and multicloud environments in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateActivation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createActivationOperation()),
  );

/** A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a tool in Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. */
export const makeCreateAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createAssociationOperation()),
  );

/** Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets. */
export const makeCreateAssociationBatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createAssociationBatchOperation()),
  );

/** Creates a cloud connector that establishes a connection between Systems Manager and a third-party cloud environment. */
export const makeCreateCloudConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createCloudConnectorOperation()),
  );

/** Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see Amazon Web Services Systems Manager Documents in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createDocumentOperation()),
  );

/** Creates a new maintenance window. */
export const makeCreateMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createMaintenanceWindowOperation()),
  );

/** Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateOpsItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createOpsItemOperation()),
  );

/** If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type. */
export const makeCreateOpsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createOpsMetadataOperation()),
  );

/** Creates a patch baseline. */
export const makeCreatePatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createPatchBaselineOperation()),
  );

/** A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: SyncToDestination and SyncFromSource. Success means AWS accepted the request. */
export const makeCreateResourceDataSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(createResourceDataSyncOperation()),
  );

/** Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes. Success means AWS accepted the request. */
export const makeDeleteActivation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteActivationOperation()),
  );

/** Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the Targets parameter, then you must delete the association by using the association ID. Success means AWS accepted the request. */
export const makeDeleteAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteAssociationOperation()),
  );

/** Deletes a cloud connector. */
export const makeDeleteCloudConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteCloudConnectorOperation()),
  );

/** Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document. Success means AWS accepted the request. */
export const makeDeleteDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteDocumentOperation()),
  );

/** Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema. */
export const makeDeleteInventory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteInventoryOperation()),
  );

/** Deletes a maintenance window. */
export const makeDeleteMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteMaintenanceWindowOperation()),
  );

/** Delete an OpsItem. You must have permission in Identity and Access Management (IAM) to delete an OpsItem. Success means AWS accepted the request. */
export const makeDeleteOpsItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteOpsItemOperation()),
  );

/** Delete OpsMetadata related to an application. Success means AWS accepted the request. */
export const makeDeleteOpsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteOpsMetadataOperation()),
  );

/** Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. Success means AWS accepted the request. */
export const makeDeleteParameter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteParameterOperation()),
  );

/** Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. */
export const makeDeleteParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteParametersOperation()),
  );

/** Deletes a patch baseline. */
export const makeDeletePatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deletePatchBaselineOperation()),
  );

/** Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data. Success means AWS accepted the request. */
export const makeDeleteResourceDataSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteResourceDataSyncOperation()),
  );

/** Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deleteResourcePolicyOperation()),
  );

/** Removes the Default Host Management Configuration (DHMC) for an Amazon Web Services account and Amazon Web Services Region. After you deregister DHMC, Amazon EC2 instances are no longer automatically managed as managed nodes by Amazon Web Services Systems Manager. Success means AWS accepted the request. */
export const makeDeregisterDefaultHostManagementConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterDefaultHostManagementConfigurationOperation(),
    ),
  );

/** Removes the server or virtual machine from the list of registered servers. Success means AWS accepted the request. */
export const makeDeregisterManagedInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(deregisterManagedInstanceOperation()),
  );

/** Removes a patch group from a patch baseline. */
export const makeDeregisterPatchBaselineForPatchGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterPatchBaselineForPatchGroupOperation(),
    ),
  );

/** Removes a target from a maintenance window. */
export const makeDeregisterTargetFromMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterTargetFromMaintenanceWindowOperation(),
    ),
  );

/** Removes a task from a maintenance window. */
export const makeDeregisterTaskFromMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterTaskFromMaintenanceWindowOperation(),
    ),
  );

/** Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation. This call returns one page. Use describeActivationsPages to read subsequent pages. */
export const makeDescribeActivations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeActivationsOperation()),
  );

/** Describes the association for the specified target or managed node. If you created the association by using the Targets parameter, then you must retrieve the association by using the association ID. */
export const makeDescribeAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeAssociationOperation()),
  );

/** Views information about a specific execution of a specific association. This call returns one page. Use describeAssociationExecutionTargetsPages to read subsequent pages. */
export const makeDescribeAssociationExecutionTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeAssociationExecutionTargetsOperation(),
    ),
  );

/** Views all executions for a specific association ID. This call returns one page. Use describeAssociationExecutionsPages to read subsequent pages. */
export const makeDescribeAssociationExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeAssociationExecutionsOperation()),
  );

/** Provides details about all active and terminated Automation executions. This call returns one page. Use describeAutomationExecutionsPages to read subsequent pages. */
export const makeDescribeAutomationExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeAutomationExecutionsOperation()),
  );

/** Information about all active and terminated step executions in an Automation workflow. This call returns one page. Use describeAutomationStepExecutionsPages to read subsequent pages. */
export const makeDescribeAutomationStepExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeAutomationStepExecutionsOperation()),
  );

/** Lists all patches eligible to be included in a patch baseline. This call returns one page. Use describeAvailablePatchesPages to read subsequent pages. */
export const makeDescribeAvailablePatches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeAvailablePatchesOperation()),
  );

/** Describes the specified Amazon Web Services Systems Manager document (SSM document). */
export const makeDescribeDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeDocumentOperation()),
  );

/** Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (All). */
export const makeDescribeDocumentPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeDocumentPermissionOperation()),
  );

/** All associations for the managed nodes. This call returns one page. Use describeEffectiveInstanceAssociationsPages to read subsequent pages. */
export const makeDescribeEffectiveInstanceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeEffectiveInstanceAssociationsOperation(),
    ),
  );

/** Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only. This call returns one page. Use describeEffectivePatchesForPatchBaselinePages to read subsequent pages. */
export const makeDescribeEffectivePatchesForPatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeEffectivePatchesForPatchBaselineOperation(),
    ),
  );

/** The status of the associations for the managed nodes. This call returns one page. Use describeInstanceAssociationsStatusPages to read subsequent pages. */
export const makeDescribeInstanceAssociationsStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeInstanceAssociationsStatusOperation(),
    ),
  );

/** Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated. This call returns one page. Use describeInstanceInformationPages to read subsequent pages. */
export const makeDescribeInstanceInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstanceInformationOperation()),
  );

/** Retrieves the high-level patch state of one or more managed nodes. This call returns one page. Use describeInstancePatchStatesPages to read subsequent pages. */
export const makeDescribeInstancePatchStates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePatchStatesOperation()),
  );

/** Retrieves the high-level patch state for the managed nodes in the specified patch group. This call returns one page. Use describeInstancePatchStatesForPatchGroupPages to read subsequent pages. */
export const makeDescribeInstancePatchStatesForPatchGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeInstancePatchStatesForPatchGroupOperation(),
    ),
  );

/** Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node. This call returns one page. Use describeInstancePatchesPages to read subsequent pages. */
export const makeDescribeInstancePatches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePatchesOperation()),
  );

/** An API operation used by the Systems Manager console to display information about Systems Manager managed nodes. This call returns one page. Use describeInstancePropertiesPages to read subsequent pages. */
export const makeDescribeInstanceProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePropertiesOperation()),
  );

/** Describes a specific delete inventory operation. This call returns one page. Use describeInventoryDeletionsPages to read subsequent pages. */
export const makeDescribeInventoryDeletions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeInventoryDeletionsOperation()),
  );

/** Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution. This call returns one page. Use describeMaintenanceWindowExecutionTaskInvocationsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutionTaskInvocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionTaskInvocationsOperation(),
    ),
  );

/** For a given maintenance window execution, lists the tasks that were run. This call returns one page. Use describeMaintenanceWindowExecutionTasksPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutionTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionTasksOperation(),
    ),
  );

/** Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window. This call returns one page. Use describeMaintenanceWindowExecutionsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionsOperation(),
    ),
  );

/** Retrieves information about upcoming executions of a maintenance window. This call returns one page. Use describeMaintenanceWindowSchedulePages to read subsequent pages. */
export const makeDescribeMaintenanceWindowSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowScheduleOperation()),
  );

/** Lists the targets registered with the maintenance window. This call returns one page. Use describeMaintenanceWindowTargetsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowTargetsOperation()),
  );

/** Lists the tasks in a maintenance window. This call returns one page. Use describeMaintenanceWindowTasksPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowTasksOperation()),
  );

/** Retrieves the maintenance windows in an Amazon Web Services account. This call returns one page. Use describeMaintenanceWindowsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowsOperation()),
  );

/** Retrieves information about the maintenance window targets or tasks that a managed node is associated with. This call returns one page. Use describeMaintenanceWindowsForTargetPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowsForTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowsForTargetOperation(),
    ),
  );

/** Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. This call returns one page. Use describeOpsItemsPages to read subsequent pages. */
export const makeDescribeOpsItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeOpsItemsOperation()),
  );

/** Lists the parameters in your Amazon Web Services account or the parameters shared with you when you enable the Shared option. This call returns one page. Use describeParametersPages to read subsequent pages. */
export const makeDescribeParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeParametersOperation()),
  );

/** Lists the patch baselines in your Amazon Web Services account. This call returns one page. Use describePatchBaselinesPages to read subsequent pages. */
export const makeDescribePatchBaselines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchBaselinesOperation()),
  );

/** Returns high-level aggregated patch compliance state information for a patch group. */
export const makeDescribePatchGroupState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchGroupStateOperation()),
  );

/** Lists all patch groups that have been registered with patch baselines. This call returns one page. Use describePatchGroupsPages to read subsequent pages. */
export const makeDescribePatchGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchGroupsOperation()),
  );

/** Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as CreatePatchBaseline, UpdatePatchBaseline, DescribeAvailablePatches, and DescribePatchBaselines. This call returns one page. Use describePatchPropertiesPages to read subsequent pages. */
export const makeDescribePatchProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchPropertiesOperation()),
  );

/** Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days. This call returns one page. Use describeSessionsPages to read subsequent pages. */
export const makeDescribeSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(describeSessionsOperation()),
  );

/** Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a tool in Amazon Web Services Systems Manager. Success means AWS accepted the request. */
export const makeDisassociateOpsItemRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(disassociateOpsItemRelatedItemOperation()),
  );

/** Returns a credentials set to be used with just-in-time node access. */
export const makeGetAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getAccessTokenOperation()),
  );

/** Get detailed information about a particular Automation execution. */
export const makeGetAutomationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getAutomationExecutionOperation()),
  );

/** Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, GetCalendarState returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don't specify a time, GetCalendarState uses the current time. Change Calendar entries have two possible states: OPEN or CLOSED. */
export const makeGetCalendarState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getCalendarStateOperation()),
  );

/** Returns detailed information about a cloud connector. */
export const makeGetCloudConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getCloudConnectorOperation()),
  );

/** Returns detailed information about command execution for an invocation or plugin. The Run Command API follows an eventual consistency model, due to the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your resources might not be immediately visible to all subsequent commands you run. You should keep this in mind when you carry out an API command that immediately follows a previous API command. */
export const makeGetCommandInvocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getCommandInvocationOperation()),
  );

/** Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections. */
export const makeGetConnectionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getConnectionStatusOperation()),
  );

/** Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system. */
export const makeGetDefaultPatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getDefaultPatchBaselineOperation()),
  );

/** Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the AWS-RunPatchBaseline Systems Manager document (SSM document). */
export const makeGetDeployablePatchSnapshotForInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      getDeployablePatchSnapshotForInstanceOperation(),
    ),
  );

/** Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document). */
export const makeGetDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getDocumentOperation()),
  );

/** Initiates the process of retrieving an existing preview that shows the effects that running a specified Automation runbook would have on the targeted resources. */
export const makeGetExecutionPreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getExecutionPreviewOperation()),
  );

/** Query inventory information. This includes managed node status, such as Stopped or Terminated. This call returns one page. Use getInventoryPages to read subsequent pages. */
export const makeGetInventory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getInventoryOperation()),
  );

/** Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type. This call returns one page. Use getInventorySchemaPages to read subsequent pages. */
export const makeGetInventorySchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getInventorySchemaOperation()),
  );

/** Retrieves a maintenance window. */
export const makeGetMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowOperation()),
  );

/** Retrieves details about a specific a maintenance window execution. */
export const makeGetMaintenanceWindowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowExecutionOperation()),
  );

/** Retrieves the details about a specific task run as part of a maintenance window execution. */
export const makeGetMaintenanceWindowExecutionTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowExecutionTaskOperation()),
  );

/** Retrieves information about a specific task running on a specific target. */
export const makeGetMaintenanceWindowExecutionTaskInvocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      getMaintenanceWindowExecutionTaskInvocationOperation(),
    ),
  );

/** Retrieves the details of a maintenance window task. */
export const makeGetMaintenanceWindowTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowTaskOperation()),
  );

/** Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
export const makeGetOpsItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsItemOperation()),
  );

/** View operational metadata related to an application in Application Manager. */
export const makeGetOpsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsMetadataOperation()),
  );

/** View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. This call returns one page. Use getOpsSummaryPages to read subsequent pages. */
export const makeGetOpsSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsSummaryOperation()),
  );

/** Get information about a single parameter by specifying the parameter name. */
export const makeGetParameter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getParameterOperation()),
  );

/** Retrieves the history of all changes to a parameter. This call returns one page. Use getParameterHistoryPages to read subsequent pages. */
export const makeGetParameterHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getParameterHistoryOperation()),
  );

/** Get information about one or more parameters by specifying multiple parameter names. */
export const makeGetParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getParametersOperation()),
  );

/** Retrieve information about one or more parameters under a specified level in a hierarchy. This call returns one page. Use getParametersByPathPages to read subsequent pages. */
export const makeGetParametersByPath = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getParametersByPathOperation()),
  );

/** Retrieves information about a patch baseline. */
export const makeGetPatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getPatchBaselineOperation()),
  );

/** Retrieves the patch baseline that should be used for the specified patch group. */
export const makeGetPatchBaselineForPatchGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getPatchBaselineForPatchGroupOperation()),
  );

/** Returns an array of the Policy object. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
export const makeGetResourcePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getResourcePoliciesOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of false. This means the user can't use this feature unless they change the setting to true and intentionally opt in for a paid feature. */
export const makeGetServiceSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(getServiceSettingOperation()),
  );

/** A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. */
export const makeLabelParameterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(labelParameterVersionOperation()),
  );

/** Retrieves all versions of an association for a specific association ID. This call returns one page. Use listAssociationVersionsPages to read subsequent pages. */
export const makeListAssociationVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listAssociationVersionsOperation()),
  );

/** Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listAssociationsOperation()),
  );

/** Returns a list of cloud connectors in the current Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
export const makeListCloudConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listCloudConnectorsOperation()),
  );

/** An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs SendCommand against three managed nodes, then a command invocation is created for each requested managed node ID. ListCommandInvocations provide status about command execution. This call returns one page. Use listCommandInvocationsPages to read subsequent pages. */
export const makeListCommandInvocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listCommandInvocationsOperation()),
  );

/** Lists the commands requested by users of the Amazon Web Services account. This call returns one page. Use listCommandsPages to read subsequent pages. */
export const makeListCommands = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listCommandsOperation()),
  );

/** For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter. This call returns one page. Use listComplianceItemsPages to read subsequent pages. */
export const makeListComplianceItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listComplianceItemsOperation()),
  );

/** Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify. This call returns one page. Use listComplianceSummariesPages to read subsequent pages. */
export const makeListComplianceSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listComplianceSummariesOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
export const makeListDocumentMetadataHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentMetadataHistoryOperation()),
  );

/** List all versions for a document. This call returns one page. Use listDocumentVersionsPages to read subsequent pages. */
export const makeListDocumentVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentVersionsOperation()),
  );

/** Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter. This call returns one page. Use listDocumentsPages to read subsequent pages. */
export const makeListDocuments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentsOperation()),
  );

/** A list of inventory items returned by the request. */
export const makeListInventoryEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listInventoryEntriesOperation()),
  );

/** Takes in filters and returns a list of managed nodes matching the filter criteria. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listNodesOperation()),
  );

/** Generates a summary of managed instance/node metadata based on the filters and aggregators you specify. Results are grouped by the input aggregator you specify. This call returns one page. Use listNodesSummaryPages to read subsequent pages. */
export const makeListNodesSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listNodesSummaryOperation()),
  );

/** Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter. This call returns one page. Use listOpsItemEventsPages to read subsequent pages. */
export const makeListOpsItemEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsItemEventsOperation()),
  );

/** Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listOpsItemRelatedItemsPages to read subsequent pages. */
export const makeListOpsItemRelatedItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsItemRelatedItemsOperation()),
  );

/** Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs. This call returns one page. Use listOpsMetadataPages to read subsequent pages. */
export const makeListOpsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsMetadataOperation()),
  );

/** Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify. This call returns one page. Use listResourceComplianceSummariesPages to read subsequent pages. */
export const makeListResourceComplianceSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listResourceComplianceSummariesOperation()),
  );

/** Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed. This call returns one page. Use listResourceDataSyncPages to read subsequent pages. */
export const makeListResourceDataSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listResourceDataSyncOperation()),
  );

/** Returns a list of the tags assigned to the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(listTagsForResourceOperation()),
  );

/** Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify All as the account ID. Success means AWS accepted the request. */
export const makeModifyDocumentPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(modifyDocumentPermissionOperation()),
  );

/** Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request. Success means AWS accepted the request. */
export const makePutComplianceItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(putComplianceItemsOperation()),
  );

/** Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist. */
export const makePutInventory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(putInventoryOperation()),
  );

/** Create or update a parameter in Parameter Store. */
export const makePutParameter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(putParameterOperation()),
  );

/** Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(putResourcePolicyOperation()),
  );

/** Enables Default Host Management Configuration (DHMC) for the current Amazon Web Services account and Amazon Web Services Region. With DHMC enabled, you don't need to configure additional resources, such as an instance profile, to use your Amazon EC2 instances as managed nodes in Amazon Web Services Systems Manager. */
export const makeRegisterDefaultHostManagementConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      registerDefaultHostManagementConfigurationOperation(),
    ),
  );

/** Defines the default patch baseline for the relevant operating system. */
export const makeRegisterDefaultPatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(registerDefaultPatchBaselineOperation()),
  );

/** Registers a patch baseline for a patch group. */
export const makeRegisterPatchBaselineForPatchGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      registerPatchBaselineForPatchGroupOperation(),
    ),
  );

/** Registers a target with a maintenance window. */
export const makeRegisterTargetWithMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(
      registerTargetWithMaintenanceWindowOperation(),
    ),
  );

/** Adds a new task to a maintenance window. */
export const makeRegisterTaskWithMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(registerTaskWithMaintenanceWindowOperation()),
  );

/** Removes tag keys from the specified resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(removeTagsFromResourceOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. */
export const makeResetServiceSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(resetServiceSettingOperation()),
  );

/** Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions. */
export const makeResumeSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(resumeSessionOperation()),
  );

/** Sends a signal to an Automation execution to change the current behavior or status of the execution. Success means AWS accepted the request. */
export const makeSendAutomationSignal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(sendAutomationSignalOperation()),
  );

/** Runs commands on one or more managed nodes. */
export const makeSendCommand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(sendCommandOperation()),
  );

/** Starts the workflow for just-in-time node access sessions. */
export const makeStartAccessRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startAccessRequestOperation()),
  );

/** Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations. Success means AWS accepted the request. */
export const makeStartAssociationsOnce = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startAssociationsOnceOperation()),
  );

/** Initiates execution of an Automation runbook. */
export const makeStartAutomationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startAutomationExecutionOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
export const makeStartChangeRequestExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startChangeRequestExecutionOperation()),
  );

/** Initiates the process of creating a preview showing the effects that running a specified Automation runbook would have on the targeted resources. */
export const makeStartExecutionPreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startExecutionPreviewOperation()),
  );

/** Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs. */
export const makeStartSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(startSessionOperation()),
  );

/** Stop an Automation that is currently running. Success means AWS accepted the request. */
export const makeStopAutomationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(stopAutomationExecutionOperation()),
  );

/** Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed. */
export const makeTerminateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(terminateSessionOperation()),
  );

/** Remove a label or labels from a parameter. */
export const makeUnlabelParameterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(unlabelParameterVersionOperation()),
  );

/** Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call UpdateAssociation, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the Name parameter. Before calling this API action, we recommend that you call the DescribeAssociation API operation and make a note of all optional parameters required for your UpdateAssociation call. */
export const makeUpdateAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateAssociationOperation()),
  );

/** Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node. */
export const makeUpdateAssociationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateAssociationStatusOperation()),
  );

/** Updates an existing cloud connector with new configuration details. */
export const makeUpdateCloudConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateCloudConnectorOperation()),
  );

/** Updates one or more values for an SSM document. */
export const makeUpdateDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentOperation()),
  );

/** Set the default version of a document. */
export const makeUpdateDocumentDefaultVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentDefaultVersionOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. Success means AWS accepted the request. */
export const makeUpdateDocumentMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentMetadataOperation()),
  );

/** Updates an existing maintenance window. Only specified parameters are modified. */
export const makeUpdateMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowOperation()),
  );

/** Modifies the target of an existing maintenance window. You can change the following: */
export const makeUpdateMaintenanceWindowTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowTargetOperation()),
  );

/** Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values: */
export const makeUpdateMaintenanceWindowTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowTaskOperation()),
  );

/** Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see CreateActivation. Success means AWS accepted the request. */
export const makeUpdateManagedInstanceRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateManagedInstanceRoleOperation()),
  );

/** Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. Success means AWS accepted the request. */
export const makeUpdateOpsItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateOpsItemOperation()),
  );

/** Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager. */
export const makeUpdateOpsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateOpsMetadataOperation()),
  );

/** Modifies an existing patch baseline. Fields not specified in the request are left unchanged. */
export const makeUpdatePatchBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updatePatchBaselineOperation()),
  );

/** Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the Include only the current account option, you can't edit that sync later and choose the Include all accounts from my Organizations configuration option. Instead, you must delete the first resource data sync, and create a new one. Success means AWS accepted the request. */
export const makeUpdateResourceDataSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateResourceDataSyncOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. Success means AWS accepted the request. */
export const makeUpdateServiceSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(updateServiceSettingOperation()),
  );

/** Validates the configuration and connectivity of a cloud connector. This call returns one page. Use validateCloudConnectorPages to read subsequent pages. */
export const makeValidateCloudConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmService)(validateCloudConnectorOperation()),
  );

/** The makeSSMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssmService);
  const bindOperationPages = aws.bindOperationPages(ssmService);
  const describeActivationsOperationDefinition = describeActivationsOperation();
  const describeAssociationExecutionTargetsOperationDefinition =
    describeAssociationExecutionTargetsOperation();
  const describeAssociationExecutionsOperationDefinition =
    describeAssociationExecutionsOperation();
  const describeAutomationExecutionsOperationDefinition =
    describeAutomationExecutionsOperation();
  const describeAutomationStepExecutionsOperationDefinition =
    describeAutomationStepExecutionsOperation();
  const describeAvailablePatchesOperationDefinition =
    describeAvailablePatchesOperation();
  const describeEffectiveInstanceAssociationsOperationDefinition =
    describeEffectiveInstanceAssociationsOperation();
  const describeEffectivePatchesForPatchBaselineOperationDefinition =
    describeEffectivePatchesForPatchBaselineOperation();
  const describeInstanceAssociationsStatusOperationDefinition =
    describeInstanceAssociationsStatusOperation();
  const describeInstanceInformationOperationDefinition =
    describeInstanceInformationOperation();
  const describeInstancePatchStatesOperationDefinition =
    describeInstancePatchStatesOperation();
  const describeInstancePatchStatesForPatchGroupOperationDefinition =
    describeInstancePatchStatesForPatchGroupOperation();
  const describeInstancePatchesOperationDefinition =
    describeInstancePatchesOperation();
  const describeInstancePropertiesOperationDefinition =
    describeInstancePropertiesOperation();
  const describeInventoryDeletionsOperationDefinition =
    describeInventoryDeletionsOperation();
  const describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition =
    describeMaintenanceWindowExecutionTaskInvocationsOperation();
  const describeMaintenanceWindowExecutionTasksOperationDefinition =
    describeMaintenanceWindowExecutionTasksOperation();
  const describeMaintenanceWindowExecutionsOperationDefinition =
    describeMaintenanceWindowExecutionsOperation();
  const describeMaintenanceWindowScheduleOperationDefinition =
    describeMaintenanceWindowScheduleOperation();
  const describeMaintenanceWindowTargetsOperationDefinition =
    describeMaintenanceWindowTargetsOperation();
  const describeMaintenanceWindowTasksOperationDefinition =
    describeMaintenanceWindowTasksOperation();
  const describeMaintenanceWindowsOperationDefinition =
    describeMaintenanceWindowsOperation();
  const describeMaintenanceWindowsForTargetOperationDefinition =
    describeMaintenanceWindowsForTargetOperation();
  const describeOpsItemsOperationDefinition = describeOpsItemsOperation();
  const describeParametersOperationDefinition = describeParametersOperation();
  const describePatchBaselinesOperationDefinition =
    describePatchBaselinesOperation();
  const describePatchGroupsOperationDefinition = describePatchGroupsOperation();
  const describePatchPropertiesOperationDefinition =
    describePatchPropertiesOperation();
  const describeSessionsOperationDefinition = describeSessionsOperation();
  const getInventoryOperationDefinition = getInventoryOperation();
  const getInventorySchemaOperationDefinition = getInventorySchemaOperation();
  const getOpsSummaryOperationDefinition = getOpsSummaryOperation();
  const getParameterHistoryOperationDefinition = getParameterHistoryOperation();
  const getParametersByPathOperationDefinition = getParametersByPathOperation();
  const getResourcePoliciesOperationDefinition = getResourcePoliciesOperation();
  const listAssociationVersionsOperationDefinition =
    listAssociationVersionsOperation();
  const listAssociationsOperationDefinition = listAssociationsOperation();
  const listCloudConnectorsOperationDefinition = listCloudConnectorsOperation();
  const listCommandInvocationsOperationDefinition =
    listCommandInvocationsOperation();
  const listCommandsOperationDefinition = listCommandsOperation();
  const listComplianceItemsOperationDefinition = listComplianceItemsOperation();
  const listComplianceSummariesOperationDefinition =
    listComplianceSummariesOperation();
  const listDocumentVersionsOperationDefinition =
    listDocumentVersionsOperation();
  const listDocumentsOperationDefinition = listDocumentsOperation();
  const listNodesOperationDefinition = listNodesOperation();
  const listNodesSummaryOperationDefinition = listNodesSummaryOperation();
  const listOpsItemEventsOperationDefinition = listOpsItemEventsOperation();
  const listOpsItemRelatedItemsOperationDefinition =
    listOpsItemRelatedItemsOperation();
  const listOpsMetadataOperationDefinition = listOpsMetadataOperation();
  const listResourceComplianceSummariesOperationDefinition =
    listResourceComplianceSummariesOperation();
  const listResourceDataSyncOperationDefinition =
    listResourceDataSyncOperation();
  const validateCloudConnectorOperationDefinition =
    validateCloudConnectorOperation();
  return {
    /** Adds or overwrites one or more tags for the specified resource. Tags are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example: Success means AWS accepted the request. */
    addTagsToResource: bindOperation(addTagsToResourceOperation()),
    /** Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are tools in Amazon Web Services Systems Manager. */
    associateOpsItemRelatedItem: bindOperation(
      associateOpsItemRelatedItemOperation(),
    ),
    /** Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped. Success means AWS accepted the request. */
    cancelCommand: bindOperation(cancelCommandOperation()),
    /** Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion. */
    cancelMaintenanceWindowExecution: bindOperation(
      cancelMaintenanceWindowExecutionOperation(),
    ),
    /** Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager tools. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see Using Amazon Web Services Systems Manager in hybrid and multicloud environments in the Amazon Web Services Systems Manager User Guide. */
    createActivation: bindOperation(createActivationOperation()),
    /** A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a tool in Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. */
    createAssociation: bindOperation(createAssociationOperation()),
    /** Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets. */
    createAssociationBatch: bindOperation(createAssociationBatchOperation()),
    /** Creates a cloud connector that establishes a connection between Systems Manager and a third-party cloud environment. */
    createCloudConnector: bindOperation(createCloudConnectorOperation()),
    /** Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see Amazon Web Services Systems Manager Documents in the Amazon Web Services Systems Manager User Guide. */
    createDocument: bindOperation(createDocumentOperation()),
    /** Creates a new maintenance window. */
    createMaintenanceWindow: bindOperation(createMaintenanceWindowOperation()),
    /** Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    createOpsItem: bindOperation(createOpsItemOperation()),
    /** If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type. */
    createOpsMetadata: bindOperation(createOpsMetadataOperation()),
    /** Creates a patch baseline. */
    createPatchBaseline: bindOperation(createPatchBaselineOperation()),
    /** A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: SyncToDestination and SyncFromSource. Success means AWS accepted the request. */
    createResourceDataSync: bindOperation(createResourceDataSyncOperation()),
    /** Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes. Success means AWS accepted the request. */
    deleteActivation: bindOperation(deleteActivationOperation()),
    /** Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the Targets parameter, then you must delete the association by using the association ID. Success means AWS accepted the request. */
    deleteAssociation: bindOperation(deleteAssociationOperation()),
    /** Deletes a cloud connector. */
    deleteCloudConnector: bindOperation(deleteCloudConnectorOperation()),
    /** Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document. Success means AWS accepted the request. */
    deleteDocument: bindOperation(deleteDocumentOperation()),
    /** Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema. */
    deleteInventory: bindOperation(deleteInventoryOperation()),
    /** Deletes a maintenance window. */
    deleteMaintenanceWindow: bindOperation(deleteMaintenanceWindowOperation()),
    /** Delete an OpsItem. You must have permission in Identity and Access Management (IAM) to delete an OpsItem. Success means AWS accepted the request. */
    deleteOpsItem: bindOperation(deleteOpsItemOperation()),
    /** Delete OpsMetadata related to an application. Success means AWS accepted the request. */
    deleteOpsMetadata: bindOperation(deleteOpsMetadataOperation()),
    /** Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. Success means AWS accepted the request. */
    deleteParameter: bindOperation(deleteParameterOperation()),
    /** Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. */
    deleteParameters: bindOperation(deleteParametersOperation()),
    /** Deletes a patch baseline. */
    deletePatchBaseline: bindOperation(deletePatchBaselineOperation()),
    /** Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data. Success means AWS accepted the request. */
    deleteResourceDataSync: bindOperation(deleteResourceDataSyncOperation()),
    /** Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Removes the Default Host Management Configuration (DHMC) for an Amazon Web Services account and Amazon Web Services Region. After you deregister DHMC, Amazon EC2 instances are no longer automatically managed as managed nodes by Amazon Web Services Systems Manager. Success means AWS accepted the request. */
    deregisterDefaultHostManagementConfiguration: bindOperation(
      deregisterDefaultHostManagementConfigurationOperation(),
    ),
    /** Removes the server or virtual machine from the list of registered servers. Success means AWS accepted the request. */
    deregisterManagedInstance: bindOperation(
      deregisterManagedInstanceOperation(),
    ),
    /** Removes a patch group from a patch baseline. */
    deregisterPatchBaselineForPatchGroup: bindOperation(
      deregisterPatchBaselineForPatchGroupOperation(),
    ),
    /** Removes a target from a maintenance window. */
    deregisterTargetFromMaintenanceWindow: bindOperation(
      deregisterTargetFromMaintenanceWindowOperation(),
    ),
    /** Removes a task from a maintenance window. */
    deregisterTaskFromMaintenanceWindow: bindOperation(
      deregisterTaskFromMaintenanceWindowOperation(),
    ),
    /** Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation. This call returns one page. Use describeActivationsPages to read subsequent pages. */
    describeActivations: bindOperation(describeActivationsOperationDefinition),
    /** Describes the association for the specified target or managed node. If you created the association by using the Targets parameter, then you must retrieve the association by using the association ID. */
    describeAssociation: bindOperation(describeAssociationOperation()),
    /** Views information about a specific execution of a specific association. This call returns one page. Use describeAssociationExecutionTargetsPages to read subsequent pages. */
    describeAssociationExecutionTargets: bindOperation(
      describeAssociationExecutionTargetsOperationDefinition,
    ),
    /** Views all executions for a specific association ID. This call returns one page. Use describeAssociationExecutionsPages to read subsequent pages. */
    describeAssociationExecutions: bindOperation(
      describeAssociationExecutionsOperationDefinition,
    ),
    /** Provides details about all active and terminated Automation executions. This call returns one page. Use describeAutomationExecutionsPages to read subsequent pages. */
    describeAutomationExecutions: bindOperation(
      describeAutomationExecutionsOperationDefinition,
    ),
    /** Information about all active and terminated step executions in an Automation workflow. This call returns one page. Use describeAutomationStepExecutionsPages to read subsequent pages. */
    describeAutomationStepExecutions: bindOperation(
      describeAutomationStepExecutionsOperationDefinition,
    ),
    /** Lists all patches eligible to be included in a patch baseline. This call returns one page. Use describeAvailablePatchesPages to read subsequent pages. */
    describeAvailablePatches: bindOperation(
      describeAvailablePatchesOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Systems Manager document (SSM document). */
    describeDocument: bindOperation(describeDocumentOperation()),
    /** Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (All). */
    describeDocumentPermission: bindOperation(
      describeDocumentPermissionOperation(),
    ),
    /** All associations for the managed nodes. This call returns one page. Use describeEffectiveInstanceAssociationsPages to read subsequent pages. */
    describeEffectiveInstanceAssociations: bindOperation(
      describeEffectiveInstanceAssociationsOperationDefinition,
    ),
    /** Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only. This call returns one page. Use describeEffectivePatchesForPatchBaselinePages to read subsequent pages. */
    describeEffectivePatchesForPatchBaseline: bindOperation(
      describeEffectivePatchesForPatchBaselineOperationDefinition,
    ),
    /** The status of the associations for the managed nodes. This call returns one page. Use describeInstanceAssociationsStatusPages to read subsequent pages. */
    describeInstanceAssociationsStatus: bindOperation(
      describeInstanceAssociationsStatusOperationDefinition,
    ),
    /** Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated. This call returns one page. Use describeInstanceInformationPages to read subsequent pages. */
    describeInstanceInformation: bindOperation(
      describeInstanceInformationOperationDefinition,
    ),
    /** Retrieves the high-level patch state of one or more managed nodes. This call returns one page. Use describeInstancePatchStatesPages to read subsequent pages. */
    describeInstancePatchStates: bindOperation(
      describeInstancePatchStatesOperationDefinition,
    ),
    /** Retrieves the high-level patch state for the managed nodes in the specified patch group. This call returns one page. Use describeInstancePatchStatesForPatchGroupPages to read subsequent pages. */
    describeInstancePatchStatesForPatchGroup: bindOperation(
      describeInstancePatchStatesForPatchGroupOperationDefinition,
    ),
    /** Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node. This call returns one page. Use describeInstancePatchesPages to read subsequent pages. */
    describeInstancePatches: bindOperation(
      describeInstancePatchesOperationDefinition,
    ),
    /** An API operation used by the Systems Manager console to display information about Systems Manager managed nodes. This call returns one page. Use describeInstancePropertiesPages to read subsequent pages. */
    describeInstanceProperties: bindOperation(
      describeInstancePropertiesOperationDefinition,
    ),
    /** Describes a specific delete inventory operation. This call returns one page. Use describeInventoryDeletionsPages to read subsequent pages. */
    describeInventoryDeletions: bindOperation(
      describeInventoryDeletionsOperationDefinition,
    ),
    /** Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution. This call returns one page. Use describeMaintenanceWindowExecutionTaskInvocationsPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTaskInvocations: bindOperation(
      describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition,
    ),
    /** For a given maintenance window execution, lists the tasks that were run. This call returns one page. Use describeMaintenanceWindowExecutionTasksPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTasks: bindOperation(
      describeMaintenanceWindowExecutionTasksOperationDefinition,
    ),
    /** Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window. This call returns one page. Use describeMaintenanceWindowExecutionsPages to read subsequent pages. */
    describeMaintenanceWindowExecutions: bindOperation(
      describeMaintenanceWindowExecutionsOperationDefinition,
    ),
    /** Retrieves information about upcoming executions of a maintenance window. This call returns one page. Use describeMaintenanceWindowSchedulePages to read subsequent pages. */
    describeMaintenanceWindowSchedule: bindOperation(
      describeMaintenanceWindowScheduleOperationDefinition,
    ),
    /** Lists the targets registered with the maintenance window. This call returns one page. Use describeMaintenanceWindowTargetsPages to read subsequent pages. */
    describeMaintenanceWindowTargets: bindOperation(
      describeMaintenanceWindowTargetsOperationDefinition,
    ),
    /** Lists the tasks in a maintenance window. This call returns one page. Use describeMaintenanceWindowTasksPages to read subsequent pages. */
    describeMaintenanceWindowTasks: bindOperation(
      describeMaintenanceWindowTasksOperationDefinition,
    ),
    /** Retrieves the maintenance windows in an Amazon Web Services account. This call returns one page. Use describeMaintenanceWindowsPages to read subsequent pages. */
    describeMaintenanceWindows: bindOperation(
      describeMaintenanceWindowsOperationDefinition,
    ),
    /** Retrieves information about the maintenance window targets or tasks that a managed node is associated with. This call returns one page. Use describeMaintenanceWindowsForTargetPages to read subsequent pages. */
    describeMaintenanceWindowsForTarget: bindOperation(
      describeMaintenanceWindowsForTargetOperationDefinition,
    ),
    /** Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. This call returns one page. Use describeOpsItemsPages to read subsequent pages. */
    describeOpsItems: bindOperation(describeOpsItemsOperationDefinition),
    /** Lists the parameters in your Amazon Web Services account or the parameters shared with you when you enable the Shared option. This call returns one page. Use describeParametersPages to read subsequent pages. */
    describeParameters: bindOperation(describeParametersOperationDefinition),
    /** Lists the patch baselines in your Amazon Web Services account. This call returns one page. Use describePatchBaselinesPages to read subsequent pages. */
    describePatchBaselines: bindOperation(
      describePatchBaselinesOperationDefinition,
    ),
    /** Returns high-level aggregated patch compliance state information for a patch group. */
    describePatchGroupState: bindOperation(describePatchGroupStateOperation()),
    /** Lists all patch groups that have been registered with patch baselines. This call returns one page. Use describePatchGroupsPages to read subsequent pages. */
    describePatchGroups: bindOperation(describePatchGroupsOperationDefinition),
    /** Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as CreatePatchBaseline, UpdatePatchBaseline, DescribeAvailablePatches, and DescribePatchBaselines. This call returns one page. Use describePatchPropertiesPages to read subsequent pages. */
    describePatchProperties: bindOperation(
      describePatchPropertiesOperationDefinition,
    ),
    /** Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days. This call returns one page. Use describeSessionsPages to read subsequent pages. */
    describeSessions: bindOperation(describeSessionsOperationDefinition),
    /** Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a tool in Amazon Web Services Systems Manager. Success means AWS accepted the request. */
    disassociateOpsItemRelatedItem: bindOperation(
      disassociateOpsItemRelatedItemOperation(),
    ),
    /** Returns a credentials set to be used with just-in-time node access. */
    getAccessToken: bindOperation(getAccessTokenOperation()),
    /** Get detailed information about a particular Automation execution. */
    getAutomationExecution: bindOperation(getAutomationExecutionOperation()),
    /** Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, GetCalendarState returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don't specify a time, GetCalendarState uses the current time. Change Calendar entries have two possible states: OPEN or CLOSED. */
    getCalendarState: bindOperation(getCalendarStateOperation()),
    /** Returns detailed information about a cloud connector. */
    getCloudConnector: bindOperation(getCloudConnectorOperation()),
    /** Returns detailed information about command execution for an invocation or plugin. The Run Command API follows an eventual consistency model, due to the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your resources might not be immediately visible to all subsequent commands you run. You should keep this in mind when you carry out an API command that immediately follows a previous API command. */
    getCommandInvocation: bindOperation(getCommandInvocationOperation()),
    /** Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections. */
    getConnectionStatus: bindOperation(getConnectionStatusOperation()),
    /** Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system. */
    getDefaultPatchBaseline: bindOperation(getDefaultPatchBaselineOperation()),
    /** Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the AWS-RunPatchBaseline Systems Manager document (SSM document). */
    getDeployablePatchSnapshotForInstance: bindOperation(
      getDeployablePatchSnapshotForInstanceOperation(),
    ),
    /** Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document). */
    getDocument: bindOperation(getDocumentOperation()),
    /** Initiates the process of retrieving an existing preview that shows the effects that running a specified Automation runbook would have on the targeted resources. */
    getExecutionPreview: bindOperation(getExecutionPreviewOperation()),
    /** Query inventory information. This includes managed node status, such as Stopped or Terminated. This call returns one page. Use getInventoryPages to read subsequent pages. */
    getInventory: bindOperation(getInventoryOperationDefinition),
    /** Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type. This call returns one page. Use getInventorySchemaPages to read subsequent pages. */
    getInventorySchema: bindOperation(getInventorySchemaOperationDefinition),
    /** Retrieves a maintenance window. */
    getMaintenanceWindow: bindOperation(getMaintenanceWindowOperation()),
    /** Retrieves details about a specific a maintenance window execution. */
    getMaintenanceWindowExecution: bindOperation(
      getMaintenanceWindowExecutionOperation(),
    ),
    /** Retrieves the details about a specific task run as part of a maintenance window execution. */
    getMaintenanceWindowExecutionTask: bindOperation(
      getMaintenanceWindowExecutionTaskOperation(),
    ),
    /** Retrieves information about a specific task running on a specific target. */
    getMaintenanceWindowExecutionTaskInvocation: bindOperation(
      getMaintenanceWindowExecutionTaskInvocationOperation(),
    ),
    /** Retrieves the details of a maintenance window task. */
    getMaintenanceWindowTask: bindOperation(
      getMaintenanceWindowTaskOperation(),
    ),
    /** Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    getOpsItem: bindOperation(getOpsItemOperation()),
    /** View operational metadata related to an application in Application Manager. */
    getOpsMetadata: bindOperation(getOpsMetadataOperation()),
    /** View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. This call returns one page. Use getOpsSummaryPages to read subsequent pages. */
    getOpsSummary: bindOperation(getOpsSummaryOperationDefinition),
    /** Get information about a single parameter by specifying the parameter name. */
    getParameter: bindOperation(getParameterOperation()),
    /** Retrieves the history of all changes to a parameter. This call returns one page. Use getParameterHistoryPages to read subsequent pages. */
    getParameterHistory: bindOperation(getParameterHistoryOperationDefinition),
    /** Get information about one or more parameters by specifying multiple parameter names. */
    getParameters: bindOperation(getParametersOperation()),
    /** Retrieve information about one or more parameters under a specified level in a hierarchy. This call returns one page. Use getParametersByPathPages to read subsequent pages. */
    getParametersByPath: bindOperation(getParametersByPathOperationDefinition),
    /** Retrieves information about a patch baseline. */
    getPatchBaseline: bindOperation(getPatchBaselineOperation()),
    /** Retrieves the patch baseline that should be used for the specified patch group. */
    getPatchBaselineForPatchGroup: bindOperation(
      getPatchBaselineForPatchGroupOperation(),
    ),
    /** Returns an array of the Policy object. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
    getResourcePolicies: bindOperation(getResourcePoliciesOperationDefinition),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of false. This means the user can't use this feature unless they change the setting to true and intentionally opt in for a paid feature. */
    getServiceSetting: bindOperation(getServiceSettingOperation()),
    /** A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. */
    labelParameterVersion: bindOperation(labelParameterVersionOperation()),
    /** Retrieves all versions of an association for a specific association ID. This call returns one page. Use listAssociationVersionsPages to read subsequent pages. */
    listAssociationVersions: bindOperation(
      listAssociationVersionsOperationDefinition,
    ),
    /** Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listAssociationsPages to read subsequent pages. */
    listAssociations: bindOperation(listAssociationsOperationDefinition),
    /** Returns a list of cloud connectors in the current Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
    listCloudConnectors: bindOperation(listCloudConnectorsOperationDefinition),
    /** An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs SendCommand against three managed nodes, then a command invocation is created for each requested managed node ID. ListCommandInvocations provide status about command execution. This call returns one page. Use listCommandInvocationsPages to read subsequent pages. */
    listCommandInvocations: bindOperation(
      listCommandInvocationsOperationDefinition,
    ),
    /** Lists the commands requested by users of the Amazon Web Services account. This call returns one page. Use listCommandsPages to read subsequent pages. */
    listCommands: bindOperation(listCommandsOperationDefinition),
    /** For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter. This call returns one page. Use listComplianceItemsPages to read subsequent pages. */
    listComplianceItems: bindOperation(listComplianceItemsOperationDefinition),
    /** Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify. This call returns one page. Use listComplianceSummariesPages to read subsequent pages. */
    listComplianceSummaries: bindOperation(
      listComplianceSummariesOperationDefinition,
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    listDocumentMetadataHistory: bindOperation(
      listDocumentMetadataHistoryOperation(),
    ),
    /** List all versions for a document. This call returns one page. Use listDocumentVersionsPages to read subsequent pages. */
    listDocumentVersions: bindOperation(
      listDocumentVersionsOperationDefinition,
    ),
    /** Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter. This call returns one page. Use listDocumentsPages to read subsequent pages. */
    listDocuments: bindOperation(listDocumentsOperationDefinition),
    /** A list of inventory items returned by the request. */
    listInventoryEntries: bindOperation(listInventoryEntriesOperation()),
    /** Takes in filters and returns a list of managed nodes matching the filter criteria. This call returns one page. Use listNodesPages to read subsequent pages. */
    listNodes: bindOperation(listNodesOperationDefinition),
    /** Generates a summary of managed instance/node metadata based on the filters and aggregators you specify. Results are grouped by the input aggregator you specify. This call returns one page. Use listNodesSummaryPages to read subsequent pages. */
    listNodesSummary: bindOperation(listNodesSummaryOperationDefinition),
    /** Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter. This call returns one page. Use listOpsItemEventsPages to read subsequent pages. */
    listOpsItemEvents: bindOperation(listOpsItemEventsOperationDefinition),
    /** Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listOpsItemRelatedItemsPages to read subsequent pages. */
    listOpsItemRelatedItems: bindOperation(
      listOpsItemRelatedItemsOperationDefinition,
    ),
    /** Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs. This call returns one page. Use listOpsMetadataPages to read subsequent pages. */
    listOpsMetadata: bindOperation(listOpsMetadataOperationDefinition),
    /** Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify. This call returns one page. Use listResourceComplianceSummariesPages to read subsequent pages. */
    listResourceComplianceSummaries: bindOperation(
      listResourceComplianceSummariesOperationDefinition,
    ),
    /** Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed. This call returns one page. Use listResourceDataSyncPages to read subsequent pages. */
    listResourceDataSync: bindOperation(
      listResourceDataSyncOperationDefinition,
    ),
    /** Returns a list of the tags assigned to the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify All as the account ID. Success means AWS accepted the request. */
    modifyDocumentPermission: bindOperation(
      modifyDocumentPermissionOperation(),
    ),
    /** Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request. Success means AWS accepted the request. */
    putComplianceItems: bindOperation(putComplianceItemsOperation()),
    /** Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist. */
    putInventory: bindOperation(putInventoryOperation()),
    /** Create or update a parameter in Parameter Store. */
    putParameter: bindOperation(putParameterOperation()),
    /** Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Enables Default Host Management Configuration (DHMC) for the current Amazon Web Services account and Amazon Web Services Region. With DHMC enabled, you don't need to configure additional resources, such as an instance profile, to use your Amazon EC2 instances as managed nodes in Amazon Web Services Systems Manager. */
    registerDefaultHostManagementConfiguration: bindOperation(
      registerDefaultHostManagementConfigurationOperation(),
    ),
    /** Defines the default patch baseline for the relevant operating system. */
    registerDefaultPatchBaseline: bindOperation(
      registerDefaultPatchBaselineOperation(),
    ),
    /** Registers a patch baseline for a patch group. */
    registerPatchBaselineForPatchGroup: bindOperation(
      registerPatchBaselineForPatchGroupOperation(),
    ),
    /** Registers a target with a maintenance window. */
    registerTargetWithMaintenanceWindow: bindOperation(
      registerTargetWithMaintenanceWindowOperation(),
    ),
    /** Adds a new task to a maintenance window. */
    registerTaskWithMaintenanceWindow: bindOperation(
      registerTaskWithMaintenanceWindowOperation(),
    ),
    /** Removes tag keys from the specified resource. Success means AWS accepted the request. */
    removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. */
    resetServiceSetting: bindOperation(resetServiceSettingOperation()),
    /** Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions. */
    resumeSession: bindOperation(resumeSessionOperation()),
    /** Sends a signal to an Automation execution to change the current behavior or status of the execution. Success means AWS accepted the request. */
    sendAutomationSignal: bindOperation(sendAutomationSignalOperation()),
    /** Runs commands on one or more managed nodes. */
    sendCommand: bindOperation(sendCommandOperation()),
    /** Starts the workflow for just-in-time node access sessions. */
    startAccessRequest: bindOperation(startAccessRequestOperation()),
    /** Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations. Success means AWS accepted the request. */
    startAssociationsOnce: bindOperation(startAssociationsOnceOperation()),
    /** Initiates execution of an Automation runbook. */
    startAutomationExecution: bindOperation(
      startAutomationExecutionOperation(),
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    startChangeRequestExecution: bindOperation(
      startChangeRequestExecutionOperation(),
    ),
    /** Initiates the process of creating a preview showing the effects that running a specified Automation runbook would have on the targeted resources. */
    startExecutionPreview: bindOperation(startExecutionPreviewOperation()),
    /** Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs. */
    startSession: bindOperation(startSessionOperation()),
    /** Stop an Automation that is currently running. Success means AWS accepted the request. */
    stopAutomationExecution: bindOperation(stopAutomationExecutionOperation()),
    /** Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed. */
    terminateSession: bindOperation(terminateSessionOperation()),
    /** Remove a label or labels from a parameter. */
    unlabelParameterVersion: bindOperation(unlabelParameterVersionOperation()),
    /** Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call UpdateAssociation, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the Name parameter. Before calling this API action, we recommend that you call the DescribeAssociation API operation and make a note of all optional parameters required for your UpdateAssociation call. */
    updateAssociation: bindOperation(updateAssociationOperation()),
    /** Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node. */
    updateAssociationStatus: bindOperation(updateAssociationStatusOperation()),
    /** Updates an existing cloud connector with new configuration details. */
    updateCloudConnector: bindOperation(updateCloudConnectorOperation()),
    /** Updates one or more values for an SSM document. */
    updateDocument: bindOperation(updateDocumentOperation()),
    /** Set the default version of a document. */
    updateDocumentDefaultVersion: bindOperation(
      updateDocumentDefaultVersionOperation(),
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. Success means AWS accepted the request. */
    updateDocumentMetadata: bindOperation(updateDocumentMetadataOperation()),
    /** Updates an existing maintenance window. Only specified parameters are modified. */
    updateMaintenanceWindow: bindOperation(updateMaintenanceWindowOperation()),
    /** Modifies the target of an existing maintenance window. You can change the following: */
    updateMaintenanceWindowTarget: bindOperation(
      updateMaintenanceWindowTargetOperation(),
    ),
    /** Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values: */
    updateMaintenanceWindowTask: bindOperation(
      updateMaintenanceWindowTaskOperation(),
    ),
    /** Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see CreateActivation. Success means AWS accepted the request. */
    updateManagedInstanceRole: bindOperation(
      updateManagedInstanceRoleOperation(),
    ),
    /** Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. Success means AWS accepted the request. */
    updateOpsItem: bindOperation(updateOpsItemOperation()),
    /** Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager. */
    updateOpsMetadata: bindOperation(updateOpsMetadataOperation()),
    /** Modifies an existing patch baseline. Fields not specified in the request are left unchanged. */
    updatePatchBaseline: bindOperation(updatePatchBaselineOperation()),
    /** Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the Include only the current account option, you can't edit that sync later and choose the Include all accounts from my Organizations configuration option. Instead, you must delete the first resource data sync, and create a new one. Success means AWS accepted the request. */
    updateResourceDataSync: bindOperation(updateResourceDataSyncOperation()),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. Success means AWS accepted the request. */
    updateServiceSetting: bindOperation(updateServiceSettingOperation()),
    /** Validates the configuration and connectivity of a cloud connector. This call returns one page. Use validateCloudConnectorPages to read subsequent pages. */
    validateCloudConnector: bindOperation(
      validateCloudConnectorOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeActivationsPages: bindOperationPages(
      describeActivationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionTargetsPages: bindOperationPages(
      describeAssociationExecutionTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionsPages: bindOperationPages(
      describeAssociationExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationExecutionsPages: bindOperationPages(
      describeAutomationExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationStepExecutionsPages: bindOperationPages(
      describeAutomationStepExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAvailablePatchesPages: bindOperationPages(
      describeAvailablePatchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectiveInstanceAssociationsPages: bindOperationPages(
      describeEffectiveInstanceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectivePatchesForPatchBaselinePages: bindOperationPages(
      describeEffectivePatchesForPatchBaselineOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceAssociationsStatusPages: bindOperationPages(
      describeInstanceAssociationsStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceInformationPages: bindOperationPages(
      describeInstanceInformationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesPages: bindOperationPages(
      describeInstancePatchStatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesForPatchGroupPages: bindOperationPages(
      describeInstancePatchStatesForPatchGroupOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchesPages: bindOperationPages(
      describeInstancePatchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePropertiesPages: bindOperationPages(
      describeInstancePropertiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInventoryDeletionsPages: bindOperationPages(
      describeInventoryDeletionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTaskInvocationsPages: bindOperationPages(
      describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTasksPages: bindOperationPages(
      describeMaintenanceWindowExecutionTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionsPages: bindOperationPages(
      describeMaintenanceWindowExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowSchedulePages: bindOperationPages(
      describeMaintenanceWindowScheduleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTargetsPages: bindOperationPages(
      describeMaintenanceWindowTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTasksPages: bindOperationPages(
      describeMaintenanceWindowTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsPages: bindOperationPages(
      describeMaintenanceWindowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsForTargetPages: bindOperationPages(
      describeMaintenanceWindowsForTargetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOpsItemsPages: bindOperationPages(
      describeOpsItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeParametersPages: bindOperationPages(
      describeParametersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchBaselinesPages: bindOperationPages(
      describePatchBaselinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchGroupsPages: bindOperationPages(
      describePatchGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchPropertiesPages: bindOperationPages(
      describePatchPropertiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSessionsPages: bindOperationPages(
      describeSessionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventoryPages: bindOperationPages(getInventoryOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventorySchemaPages: bindOperationPages(
      getInventorySchemaOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOpsSummaryPages: bindOperationPages(getOpsSummaryOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParameterHistoryPages: bindOperationPages(
      getParameterHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParametersByPathPages: bindOperationPages(
      getParametersByPathOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcePoliciesPages: bindOperationPages(
      getResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationVersionsPages: bindOperationPages(
      listAssociationVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationsPages: bindOperationPages(
      listAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudConnectorsPages: bindOperationPages(
      listCloudConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandInvocationsPages: bindOperationPages(
      listCommandInvocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandsPages: bindOperationPages(listCommandsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceItemsPages: bindOperationPages(
      listComplianceItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceSummariesPages: bindOperationPages(
      listComplianceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentVersionsPages: bindOperationPages(
      listDocumentVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentsPages: bindOperationPages(listDocumentsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesPages: bindOperationPages(listNodesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesSummaryPages: bindOperationPages(
      listNodesSummaryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemEventsPages: bindOperationPages(
      listOpsItemEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemRelatedItemsPages: bindOperationPages(
      listOpsItemRelatedItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsMetadataPages: bindOperationPages(
      listOpsMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceComplianceSummariesPages: bindOperationPages(
      listResourceComplianceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceDataSyncPages: bindOperationPages(
      listResourceDataSyncOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    validateCloudConnectorPages: bindOperationPages(
      validateCloudConnectorOperationDefinition,
    ),
  };
});
