import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AlreadyExistsException,
  AssociateBackupVaultMpaApprovalTeamInput,
  CancelLegalHoldInput,
  ConflictException,
  CreateBackupAccessPointRequest,
  CreateBackupAccessPointResponseContent,
  CreateBackupPlanInput,
  CreateBackupPlanResponseContent,
  CreateBackupSelectionInput,
  CreateBackupSelectionResponseContent,
  CreateBackupVaultInput,
  CreateBackupVaultResponseContent,
  CreateFrameworkInput,
  CreateFrameworkResponseContent,
  CreateLegalHoldInput,
  CreateLegalHoldResponseContent,
  CreateLogicallyAirGappedBackupVaultInput,
  CreateLogicallyAirGappedBackupVaultResponseContent,
  CreateReportPlanInput,
  CreateReportPlanResponseContent,
  CreateRestoreAccessBackupVaultInput,
  CreateRestoreAccessBackupVaultResponseContent,
  CreateRestoreTestingPlanInput,
  CreateRestoreTestingPlanResponseContent,
  CreateRestoreTestingSelectionInput,
  CreateRestoreTestingSelectionResponseContent,
  CreateTieringConfigurationInput,
  CreateTieringConfigurationResponseContent,
  DeleteBackupAccessPointInput,
  DeleteBackupPlanInput,
  DeleteBackupPlanResponseContent,
  DeleteBackupSelectionInput,
  DeleteBackupVaultAccessPolicyInput,
  DeleteBackupVaultInput,
  DeleteBackupVaultLockConfigurationInput,
  DeleteBackupVaultNotificationsInput,
  DeleteFrameworkInput,
  DeleteRecoveryPointInput,
  DeleteReportPlanInput,
  DeleteRestoreTestingPlanInput,
  DeleteRestoreTestingSelectionInput,
  DeleteTieringConfigurationInput,
  DependencyFailureException,
  DescribeBackupAccessPointInput,
  DescribeBackupAccessPointResponseContent,
  DescribeBackupJobInput,
  DescribeBackupJobResponseContent,
  DescribeBackupVaultInput,
  DescribeBackupVaultResponseContent,
  DescribeCopyJobInput,
  DescribeCopyJobResponseContent,
  DescribeFrameworkInput,
  DescribeFrameworkResponseContent,
  DescribeGlobalSettingsInput,
  DescribeGlobalSettingsResponseContent,
  DescribeProtectedResourceInput,
  DescribeProtectedResourceResponseContent,
  DescribeRecoveryPointInput,
  DescribeRecoveryPointResponseContent,
  DescribeRegionSettingsInput,
  DescribeRegionSettingsResponseContent,
  DescribeReportJobInput,
  DescribeReportJobResponseContent,
  DescribeReportPlanInput,
  DescribeReportPlanResponseContent,
  DescribeRestoreJobInput,
  DescribeRestoreJobResponseContent,
  DescribeScanJobInput,
  DescribeScanJobResponseContent,
  DisassociateBackupVaultMpaApprovalTeamInput,
  DisassociateRecoveryPointFromParentInput,
  DisassociateRecoveryPointInput,
  ExportBackupPlanTemplateInput,
  ExportBackupPlanTemplateResponseContent,
  GetBackupPlanFromJSONInput,
  GetBackupPlanFromJSONResponseContent,
  GetBackupPlanFromTemplateInput,
  GetBackupPlanFromTemplateResponseContent,
  GetBackupPlanInput,
  GetBackupPlanResponseContent,
  GetBackupSelectionInput,
  GetBackupSelectionResponseContent,
  GetBackupVaultAccessPolicyInput,
  GetBackupVaultAccessPolicyResponseContent,
  GetBackupVaultNotificationsInput,
  GetBackupVaultNotificationsResponseContent,
  GetLegalHoldInput,
  GetLegalHoldResponseContent,
  GetPITRMalwareScanResultsInput,
  GetPITRMalwareScanResultsResponseContent,
  GetRecoveryPointIndexDetailsInput,
  GetRecoveryPointIndexDetailsResponseContent,
  GetRecoveryPointRestoreMetadataInput,
  GetRecoveryPointRestoreMetadataResponseContent,
  GetRestoreJobMetadataInput,
  GetRestoreJobMetadataResponseContent,
  GetRestoreTestingInferredMetadataInput,
  GetRestoreTestingInferredMetadataResponseContent,
  GetRestoreTestingPlanInput,
  GetRestoreTestingPlanResponseContent,
  GetRestoreTestingSelectionInput,
  GetRestoreTestingSelectionResponseContent,
  GetSupportedResourceTypesResponseContent,
  GetTieringConfigurationInput,
  GetTieringConfigurationResponseContent,
  InvalidParameterValueException,
  InvalidRequestException,
  InvalidResourceStateException,
  LimitExceededException,
  ListBackupAccessPointsByRecoveryPointRequest,
  ListBackupAccessPointsByRecoveryPointResponseContent,
  ListBackupAccessPointsByResourceRequest,
  ListBackupAccessPointsByResourceResponseContent,
  ListBackupAccessPointsRequest,
  ListBackupAccessPointsResponseContent,
  ListBackupJobSummariesInput,
  ListBackupJobSummariesResponseContent,
  ListBackupJobsInput,
  ListBackupJobsResponseContent,
  ListBackupPlansInput,
  ListBackupPlansResponseContent,
  ListBackupPlanTemplatesInput,
  ListBackupPlanTemplatesResponseContent,
  ListBackupPlanVersionsInput,
  ListBackupPlanVersionsResponseContent,
  ListBackupSelectionsInput,
  ListBackupSelectionsResponseContent,
  ListBackupVaultsInput,
  ListBackupVaultsResponseContent,
  ListCopyJobSummariesInput,
  ListCopyJobSummariesResponseContent,
  ListCopyJobsInput,
  ListCopyJobsResponseContent,
  ListFrameworksInput,
  ListFrameworksResponseContent,
  ListIndexedRecoveryPointsInput,
  ListIndexedRecoveryPointsResponseContent,
  ListLegalHoldsInput,
  ListLegalHoldsResponseContent,
  ListProtectedResourcesByBackupVaultInput,
  ListProtectedResourcesByBackupVaultResponseContent,
  ListProtectedResourcesInput,
  ListProtectedResourcesResponseContent,
  ListRecoveryPointsByBackupVaultInput,
  ListRecoveryPointsByBackupVaultResponseContent,
  ListRecoveryPointsByLegalHoldInput,
  ListRecoveryPointsByLegalHoldResponseContent,
  ListRecoveryPointsByResourceInput,
  ListRecoveryPointsByResourceResponseContent,
  ListReportJobsInput,
  ListReportJobsResponseContent,
  ListReportPlansInput,
  ListReportPlansResponseContent,
  ListRestoreAccessBackupVaultsInput,
  ListRestoreAccessBackupVaultsResponseContent,
  ListRestoreJobSummariesInput,
  ListRestoreJobSummariesResponseContent,
  ListRestoreJobsByProtectedResourceInput,
  ListRestoreJobsByProtectedResourceResponseContent,
  ListRestoreJobsInput,
  ListRestoreJobsResponseContent,
  ListRestoreTestingPlansInput,
  ListRestoreTestingPlansResponseContent,
  ListRestoreTestingSelectionsInput,
  ListRestoreTestingSelectionsResponseContent,
  ListScanJobSummariesInput,
  ListScanJobSummariesResponseContent,
  ListScanJobsInput,
  ListScanJobsResponseContent,
  ListTagsInput,
  ListTagsResponseContent,
  ListTieringConfigurationsInput,
  ListTieringConfigurationsResponseContent,
  MissingParameterValueException,
  PutBackupVaultAccessPolicyInput,
  PutBackupVaultLockConfigurationInput,
  PutBackupVaultNotificationsInput,
  PutRestoreValidationResultInput,
  ResourceNotFoundException,
  RevokeRestoreAccessBackupVaultInput,
  ServiceUnavailableException,
  StartBackupJobInput,
  StartBackupJobResponseContent,
  StartCopyJobInput,
  StartCopyJobResponseContent,
  StartReportJobInput,
  StartReportJobResponseContent,
  StartRestoreJobInput,
  StartRestoreJobResponseContent,
  StartScanJobInput,
  StartScanJobResponseContent,
  StopBackupJobInput,
  TagResourceInput,
  Unit,
  UntagResourceInput,
  UpdateBackupPlanInput,
  UpdateBackupPlanResponseContent,
  UpdateFrameworkInput,
  UpdateFrameworkResponseContent,
  UpdateGlobalSettingsInput,
  UpdateRecoveryPointIndexSettingsInput,
  UpdateRecoveryPointIndexSettingsResponseContent,
  UpdateRecoveryPointLifecycleInput,
  UpdateRecoveryPointLifecycleResponseContent,
  UpdateRegionSettingsInput,
  UpdateReportPlanInput,
  UpdateReportPlanResponseContent,
  UpdateRestoreTestingPlanInput,
  UpdateRestoreTestingPlanResponseContent,
  UpdateRestoreTestingSelectionInput,
  UpdateRestoreTestingSelectionResponseContent,
  UpdateTieringConfigurationInput,
  UpdateTieringConfigurationResponseContent,
} from "./schemas.js";

export const backupService: AwsServiceDefinition = {
  service: "com.amazonaws.backup#CryoControllerUserManager",
  version: "2018-11-15",
  protocol: "restJson1",
  signingName: "backup",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-fips.{region}.api.amazonwebservices.eu",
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

const backupErrors = {
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  MissingParameterValueException: {
    name: "MissingParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingParameterValueException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceUnavailableException: {
    name: "ServiceUnavailableException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceUnavailableException,
  },
  InvalidResourceStateException: {
    name: "InvalidResourceStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidResourceStateException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AlreadyExistsException,
  },
  ConflictException: {
    name: "ConflictException",
    code: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  DependencyFailureException: {
    name: "DependencyFailureException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: DependencyFailureException,
  },
};

const associateBackupVaultMpaApprovalTeamOperation = {
  name: "AssociateBackupVaultMpaApprovalTeam",
  method: "PUT",
  path: "/backup-vaults/:BackupVaultName/mpaApprovalTeam",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: AssociateBackupVaultMpaApprovalTeamInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: AssociateBackupVaultMpaApprovalTeamInput.mapFields(
      Fx.Struct.pick(["RequesterComment", "MpaApprovalTeamArn"]),
    ),
  },
  input: AssociateBackupVaultMpaApprovalTeamInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const cancelLegalHoldOperation = {
  name: "CancelLegalHold",
  method: "DELETE",
  path: "/legal-holds/:LegalHoldId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: false,
  },
  requestFields: {
    params: CancelLegalHoldInput.mapFields(Fx.Struct.pick(["LegalHoldId"])),
    query: CancelLegalHoldInput.mapFields(
      Fx.Struct.pick(["CancelDescription", "RetainRecordInDays"]),
    ).pipe(
      Schema.encodeKeys({
        CancelDescription: "cancelDescription",
        RetainRecordInDays: "retainRecordInDays",
      }),
    ),
  },
  input: CancelLegalHoldInput,
  output: HttpApiSchema.Empty(201),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidResourceStateException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createBackupAccessPointOperation = {
  name: "CreateBackupAccessPoint",
  method: "PUT",
  path: "/backup-access-point/create",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateBackupAccessPointRequest.mapFields(
      Fx.Struct.pick([
        "AccessPointMetadata",
        "AccessPointPolicy",
        "RecoveryPointArn",
        "Tags",
        "Name",
      ]),
    ),
  },
  input: CreateBackupAccessPointRequest,
  output: CreateBackupAccessPointResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createBackupPlanOperation = {
  name: "CreateBackupPlan",
  method: "PUT",
  path: "/backup/plans",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateBackupPlanInput.mapFields(
      Fx.Struct.pick(["BackupPlan", "BackupPlanTags", "CreatorRequestId"]),
    ),
  },
  input: CreateBackupPlanInput,
  output: CreateBackupPlanResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createBackupSelectionOperation = {
  name: "CreateBackupSelection",
  method: "PUT",
  path: "/backup/plans/:BackupPlanId/selections",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateBackupSelectionInput.mapFields(
      Fx.Struct.pick(["BackupPlanId"]),
    ),
    payload: CreateBackupSelectionInput.mapFields(
      Fx.Struct.pick(["BackupSelection", "CreatorRequestId"]),
    ),
  },
  input: CreateBackupSelectionInput,
  output: CreateBackupSelectionResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createBackupVaultOperation = {
  name: "CreateBackupVault",
  method: "PUT",
  path: "/backup-vaults/:BackupVaultName",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: CreateBackupVaultInput.mapFields(
      Fx.Struct.pick([
        "BackupVaultTags",
        "EncryptionKeyArn",
        "CreatorRequestId",
      ]),
    ),
  },
  input: CreateBackupVaultInput,
  output: CreateBackupVaultResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createFrameworkOperation = {
  name: "CreateFramework",
  method: "POST",
  path: "/audit/frameworks",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateFrameworkInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "FrameworkControls",
        "FrameworkName",
        "FrameworkTags",
        "FrameworkDescription",
      ]),
    ),
  },
  input: CreateFrameworkInput,
  output: CreateFrameworkResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createLegalHoldOperation = {
  name: "CreateLegalHold",
  method: "POST",
  path: "/legal-holds",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateLegalHoldInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "Description",
        "RecoveryPointSelection",
        "Title",
        "Tags",
      ]),
    ),
  },
  input: CreateLegalHoldInput,
  output: CreateLegalHoldResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createLogicallyAirGappedBackupVaultOperation = {
  name: "CreateLogicallyAirGappedBackupVault",
  method: "PUT",
  path: "/logically-air-gapped-backup-vaults/:BackupVaultName",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateLogicallyAirGappedBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: CreateLogicallyAirGappedBackupVaultInput.mapFields(
      Fx.Struct.pick([
        "BackupVaultTags",
        "EncryptionKeyArn",
        "MaxRetentionDays",
        "MinRetentionDays",
        "CreatorRequestId",
      ]),
    ),
  },
  input: CreateLogicallyAirGappedBackupVaultInput,
  output: CreateLogicallyAirGappedBackupVaultResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createReportPlanOperation = {
  name: "CreateReportPlan",
  method: "POST",
  path: "/audit/report-plans",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateReportPlanInput.mapFields(
      Fx.Struct.pick([
        "ReportSetting",
        "IdempotencyToken",
        "ReportPlanDescription",
        "ReportPlanName",
        "ReportDeliveryChannel",
        "ReportPlanTags",
      ]),
    ),
  },
  input: CreateReportPlanInput,
  output: CreateReportPlanResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createRestoreAccessBackupVaultOperation = {
  name: "CreateRestoreAccessBackupVault",
  method: "PUT",
  path: "/restore-access-backup-vaults",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateRestoreAccessBackupVaultInput.mapFields(
      Fx.Struct.pick([
        "BackupVaultTags",
        "BackupVaultName",
        "RequesterComment",
        "SourceBackupVaultArn",
        "CreatorRequestId",
      ]),
    ),
  },
  input: CreateRestoreAccessBackupVaultInput,
  output: CreateRestoreAccessBackupVaultResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createRestoreTestingPlanOperation = {
  name: "CreateRestoreTestingPlan",
  method: "PUT",
  path: "/restore-testing/plans",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateRestoreTestingPlanInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlan", "CreatorRequestId", "Tags"]),
    ),
  },
  input: CreateRestoreTestingPlanInput,
  output: CreateRestoreTestingPlanResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createRestoreTestingSelectionOperation = {
  name: "CreateRestoreTestingSelection",
  method: "PUT",
  path: "/restore-testing/plans/:RestoreTestingPlanName/selections",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlanName"]),
    ),
    payload: CreateRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingSelection", "CreatorRequestId"]),
    ),
  },
  input: CreateRestoreTestingSelectionInput,
  output: CreateRestoreTestingSelectionResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const createTieringConfigurationOperation = {
  name: "CreateTieringConfiguration",
  method: "PUT",
  path: "/tiering-configurations",
  headers: {},
  idempotencyTokens: ["CreatorRequestId"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateTieringConfigurationInput.mapFields(
      Fx.Struct.pick([
        "TieringConfigurationTags",
        "CreatorRequestId",
        "TieringConfiguration",
      ]),
    ),
  },
  input: CreateTieringConfigurationInput,
  output: CreateTieringConfigurationResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupAccessPointOperation = {
  name: "DeleteBackupAccessPoint",
  method: "DELETE",
  path: "/backup-access-point/delete/:AccessPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteBackupAccessPointInput.mapFields(
      Fx.Struct.pick(["AccessPointArn"]),
    ),
  },
  input: DeleteBackupAccessPointInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupPlanOperation = {
  name: "DeleteBackupPlan",
  method: "DELETE",
  path: "/backup/plans/:BackupPlanId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupPlanInput.mapFields(Fx.Struct.pick(["BackupPlanId"])),
  },
  input: DeleteBackupPlanInput,
  output: DeleteBackupPlanResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupSelectionOperation = {
  name: "DeleteBackupSelection",
  method: "DELETE",
  path: "/backup/plans/:BackupPlanId/selections/:SelectionId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupSelectionInput.mapFields(
      Fx.Struct.pick(["BackupPlanId", "SelectionId"]),
    ),
  },
  input: DeleteBackupSelectionInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupVaultOperation = {
  name: "DeleteBackupVault",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: DeleteBackupVaultInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupVaultAccessPolicyOperation = {
  name: "DeleteBackupVaultAccessPolicy",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName/access-policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupVaultAccessPolicyInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: DeleteBackupVaultAccessPolicyInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupVaultLockConfigurationOperation = {
  name: "DeleteBackupVaultLockConfiguration",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName/vault-lock",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupVaultLockConfigurationInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: DeleteBackupVaultLockConfigurationInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteBackupVaultNotificationsOperation = {
  name: "DeleteBackupVaultNotifications",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName/notification-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteBackupVaultNotificationsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: DeleteBackupVaultNotificationsInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteFrameworkOperation = {
  name: "DeleteFramework",
  method: "DELETE",
  path: "/audit/frameworks/:FrameworkName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteFrameworkInput.mapFields(Fx.Struct.pick(["FrameworkName"])),
  },
  input: DeleteFrameworkInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteRecoveryPointOperation = {
  name: "DeleteRecoveryPoint",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteRecoveryPointInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
  },
  input: DeleteRecoveryPointInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.InvalidResourceStateException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteReportPlanOperation = {
  name: "DeleteReportPlan",
  method: "DELETE",
  path: "/audit/report-plans/:ReportPlanName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteReportPlanInput.mapFields(Fx.Struct.pick(["ReportPlanName"])),
  },
  input: DeleteReportPlanInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteRestoreTestingPlanOperation = {
  name: "DeleteRestoreTestingPlan",
  method: "DELETE",
  path: "/restore-testing/plans/:RestoreTestingPlanName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteRestoreTestingPlanInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlanName"]),
    ),
  },
  input: DeleteRestoreTestingPlanInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidRequestException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteRestoreTestingSelectionOperation = {
  name: "DeleteRestoreTestingSelection",
  method: "DELETE",
  path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingSelectionName", "RestoreTestingPlanName"]),
    ),
  },
  input: DeleteRestoreTestingSelectionInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const deleteTieringConfigurationOperation = {
  name: "DeleteTieringConfiguration",
  method: "DELETE",
  path: "/tiering-configurations/:TieringConfigurationName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteTieringConfigurationInput.mapFields(
      Fx.Struct.pick(["TieringConfigurationName"]),
    ),
  },
  input: DeleteTieringConfigurationInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeBackupAccessPointOperation = {
  name: "DescribeBackupAccessPoint",
  method: "GET",
  path: "/backup-access-point/:AccessPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeBackupAccessPointInput.mapFields(
      Fx.Struct.pick(["AccessPointArn"]),
    ),
  },
  input: DescribeBackupAccessPointInput,
  output: DescribeBackupAccessPointResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeBackupJobOperation = {
  name: "DescribeBackupJob",
  method: "GET",
  path: "/backup-jobs/:BackupJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeBackupJobInput.mapFields(Fx.Struct.pick(["BackupJobId"])),
  },
  input: DescribeBackupJobInput,
  output: DescribeBackupJobResponseContent,
  errors: [
    backupErrors.DependencyFailureException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeBackupVaultOperation = {
  name: "DescribeBackupVault",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    query: DescribeBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultAccountId"]),
    ).pipe(
      Schema.encodeKeys({
        BackupVaultAccountId: "backupVaultAccountId",
      }),
    ),
  },
  input: DescribeBackupVaultInput,
  output: DescribeBackupVaultResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeCopyJobOperation = {
  name: "DescribeCopyJob",
  method: "GET",
  path: "/copy-jobs/:CopyJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeCopyJobInput.mapFields(Fx.Struct.pick(["CopyJobId"])),
  },
  input: DescribeCopyJobInput,
  output: DescribeCopyJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeFrameworkOperation = {
  name: "DescribeFramework",
  method: "GET",
  path: "/audit/frameworks/:FrameworkName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeFrameworkInput.mapFields(Fx.Struct.pick(["FrameworkName"])),
  },
  input: DescribeFrameworkInput,
  output: DescribeFrameworkResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeGlobalSettingsOperation = {
  name: "DescribeGlobalSettings",
  method: "GET",
  path: "/global-settings",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {},
  input: DescribeGlobalSettingsInput,
  output: DescribeGlobalSettingsResponseContent,
  errors: [
    backupErrors.InvalidRequestException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeProtectedResourceOperation = {
  name: "DescribeProtectedResource",
  method: "GET",
  path: "/resources/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeProtectedResourceInput.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
  },
  input: DescribeProtectedResourceInput,
  output: DescribeProtectedResourceResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeRecoveryPointOperation = {
  name: "DescribeRecoveryPoint",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeRecoveryPointInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
    query: DescribeRecoveryPointInput.mapFields(
      Fx.Struct.pick(["BackupVaultAccountId"]),
    ).pipe(
      Schema.encodeKeys({
        BackupVaultAccountId: "backupVaultAccountId",
      }),
    ),
  },
  input: DescribeRecoveryPointInput,
  output: DescribeRecoveryPointResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeRegionSettingsOperation = {
  name: "DescribeRegionSettings",
  method: "GET",
  path: "/account-settings",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {},
  input: DescribeRegionSettingsInput,
  output: DescribeRegionSettingsResponseContent,
  errors: [backupErrors.ServiceUnavailableException],
} as const;

const describeReportJobOperation = {
  name: "DescribeReportJob",
  method: "GET",
  path: "/audit/report-jobs/:ReportJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeReportJobInput.mapFields(Fx.Struct.pick(["ReportJobId"])),
  },
  input: DescribeReportJobInput,
  output: DescribeReportJobResponseContent,
  errors: [
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeReportPlanOperation = {
  name: "DescribeReportPlan",
  method: "GET",
  path: "/audit/report-plans/:ReportPlanName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeReportPlanInput.mapFields(
      Fx.Struct.pick(["ReportPlanName"]),
    ),
  },
  input: DescribeReportPlanInput,
  output: DescribeReportPlanResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeRestoreJobOperation = {
  name: "DescribeRestoreJob",
  method: "GET",
  path: "/restore-jobs/:RestoreJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeRestoreJobInput.mapFields(Fx.Struct.pick(["RestoreJobId"])),
  },
  input: DescribeRestoreJobInput,
  output: DescribeRestoreJobResponseContent,
  errors: [
    backupErrors.DependencyFailureException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const describeScanJobOperation = {
  name: "DescribeScanJob",
  method: "GET",
  path: "/scan/jobs/:ScanJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeScanJobInput.mapFields(Fx.Struct.pick(["ScanJobId"])),
  },
  input: DescribeScanJobInput,
  output: DescribeScanJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const disassociateBackupVaultMpaApprovalTeamOperation = {
  name: "DisassociateBackupVaultMpaApprovalTeam",
  method: "POST",
  path: "/backup-vaults/:BackupVaultName/mpaApprovalTeam?delete",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: DisassociateBackupVaultMpaApprovalTeamInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: DisassociateBackupVaultMpaApprovalTeamInput.mapFields(
      Fx.Struct.pick(["RequesterComment"]),
    ),
  },
  input: DisassociateBackupVaultMpaApprovalTeamInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const disassociateRecoveryPointOperation = {
  name: "DisassociateRecoveryPoint",
  method: "POST",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/disassociate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DisassociateRecoveryPointInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
  },
  input: DisassociateRecoveryPointInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.InvalidResourceStateException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const disassociateRecoveryPointFromParentOperation = {
  name: "DisassociateRecoveryPointFromParent",
  method: "DELETE",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/parentAssociation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DisassociateRecoveryPointFromParentInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
  },
  input: DisassociateRecoveryPointFromParentInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const exportBackupPlanTemplateOperation = {
  name: "ExportBackupPlanTemplate",
  method: "GET",
  path: "/backup/plans/:BackupPlanId/toTemplate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ExportBackupPlanTemplateInput.mapFields(
      Fx.Struct.pick(["BackupPlanId"]),
    ),
  },
  input: ExportBackupPlanTemplateInput,
  output: ExportBackupPlanTemplateResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupPlanOperation = {
  name: "GetBackupPlan",
  method: "GET",
  path: "/backup/plans/:BackupPlanId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetBackupPlanInput.mapFields(Fx.Struct.pick(["BackupPlanId"])),
    query: GetBackupPlanInput.mapFields(
      Fx.Struct.pick(["VersionId", "MaxScheduledRunsPreview"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
  },
  input: GetBackupPlanInput,
  output: GetBackupPlanResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupPlanFromJSONOperation = {
  name: "GetBackupPlanFromJSON",
  method: "POST",
  path: "/backup/template/json/toPlan",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: GetBackupPlanFromJSONInput.mapFields(
      Fx.Struct.pick(["BackupPlanTemplateJson"]),
    ),
  },
  input: GetBackupPlanFromJSONInput,
  output: GetBackupPlanFromJSONResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupPlanFromTemplateOperation = {
  name: "GetBackupPlanFromTemplate",
  method: "GET",
  path: "/backup/template/plans/:BackupPlanTemplateId/toPlan",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetBackupPlanFromTemplateInput.mapFields(
      Fx.Struct.pick(["BackupPlanTemplateId"]),
    ),
  },
  input: GetBackupPlanFromTemplateInput,
  output: GetBackupPlanFromTemplateResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupSelectionOperation = {
  name: "GetBackupSelection",
  method: "GET",
  path: "/backup/plans/:BackupPlanId/selections/:SelectionId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetBackupSelectionInput.mapFields(
      Fx.Struct.pick(["BackupPlanId", "SelectionId"]),
    ),
  },
  input: GetBackupSelectionInput,
  output: GetBackupSelectionResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupVaultAccessPolicyOperation = {
  name: "GetBackupVaultAccessPolicy",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/access-policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetBackupVaultAccessPolicyInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: GetBackupVaultAccessPolicyInput,
  output: GetBackupVaultAccessPolicyResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getBackupVaultNotificationsOperation = {
  name: "GetBackupVaultNotifications",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/notification-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetBackupVaultNotificationsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
  },
  input: GetBackupVaultNotificationsInput,
  output: GetBackupVaultNotificationsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getLegalHoldOperation = {
  name: "GetLegalHold",
  method: "GET",
  path: "/legal-holds/:LegalHoldId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetLegalHoldInput.mapFields(Fx.Struct.pick(["LegalHoldId"])),
  },
  input: GetLegalHoldInput,
  output: GetLegalHoldResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getPITRMalwareScanResultsOperation = {
  name: "GetPITRMalwareScanResults",
  method: "GET",
  path: "/scan/pitr-malware-scan-results",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: GetPITRMalwareScanResultsInput.mapFields(
      Fx.Struct.pick([
        "BackupVaultName",
        "ScanEndTime",
        "MalwareScanner",
        "RecoveryPointArn",
      ]),
    ),
  },
  input: GetPITRMalwareScanResultsInput,
  output: GetPITRMalwareScanResultsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRecoveryPointIndexDetailsOperation = {
  name: "GetRecoveryPointIndexDetails",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/index",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRecoveryPointIndexDetailsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
  },
  input: GetRecoveryPointIndexDetailsInput,
  output: GetRecoveryPointIndexDetailsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRecoveryPointRestoreMetadataOperation = {
  name: "GetRecoveryPointRestoreMetadata",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/restore-metadata",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRecoveryPointRestoreMetadataInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
    query: GetRecoveryPointRestoreMetadataInput.mapFields(
      Fx.Struct.pick(["BackupVaultAccountId"]),
    ).pipe(
      Schema.encodeKeys({
        BackupVaultAccountId: "backupVaultAccountId",
      }),
    ),
  },
  input: GetRecoveryPointRestoreMetadataInput,
  output: GetRecoveryPointRestoreMetadataResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRestoreJobMetadataOperation = {
  name: "GetRestoreJobMetadata",
  method: "GET",
  path: "/restore-jobs/:RestoreJobId/metadata",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRestoreJobMetadataInput.mapFields(
      Fx.Struct.pick(["RestoreJobId"]),
    ),
  },
  input: GetRestoreJobMetadataInput,
  output: GetRestoreJobMetadataResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRestoreTestingInferredMetadataOperation = {
  name: "GetRestoreTestingInferredMetadata",
  method: "GET",
  path: "/restore-testing/inferred-metadata",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: GetRestoreTestingInferredMetadataInput.mapFields(
      Fx.Struct.pick([
        "BackupVaultName",
        "RecoveryPointArn",
        "BackupVaultAccountId",
      ]),
    ),
  },
  input: GetRestoreTestingInferredMetadataInput,
  output: GetRestoreTestingInferredMetadataResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRestoreTestingPlanOperation = {
  name: "GetRestoreTestingPlan",
  method: "GET",
  path: "/restore-testing/plans/:RestoreTestingPlanName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRestoreTestingPlanInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlanName"]),
    ),
  },
  input: GetRestoreTestingPlanInput,
  output: GetRestoreTestingPlanResponseContent,
  errors: [
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getRestoreTestingSelectionOperation = {
  name: "GetRestoreTestingSelection",
  method: "GET",
  path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingSelectionName", "RestoreTestingPlanName"]),
    ),
  },
  input: GetRestoreTestingSelectionInput,
  output: GetRestoreTestingSelectionResponseContent,
  errors: [
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const getSupportedResourceTypesOperation = {
  name: "GetSupportedResourceTypes",
  method: "GET",
  path: "/supported-resource-types",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {},
  input: Unit,
  output: GetSupportedResourceTypesResponseContent,
  errors: [backupErrors.ServiceUnavailableException],
} as const;

const getTieringConfigurationOperation = {
  name: "GetTieringConfiguration",
  method: "GET",
  path: "/tiering-configurations/:TieringConfigurationName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetTieringConfigurationInput.mapFields(
      Fx.Struct.pick(["TieringConfigurationName"]),
    ),
  },
  input: GetTieringConfigurationInput,
  output: GetTieringConfigurationResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupAccessPointsOperation = {
  name: "ListBackupAccessPoints",
  method: "GET",
  path: "/backup-access-point",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupAccessPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupAccessPointsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListBackupAccessPointsRequest,
  output: ListBackupAccessPointsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupAccessPointsByRecoveryPointOperation = {
  name: "ListBackupAccessPointsByRecoveryPoint",
  method: "POST",
  path: "/backup-access-point/recovery-point/:RecoveryPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupAccessPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListBackupAccessPointsByRecoveryPointRequest.mapFields(
      Fx.Struct.pick(["RecoveryPointArn"]),
    ),
    query: ListBackupAccessPointsByRecoveryPointRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListBackupAccessPointsByRecoveryPointRequest,
  output: ListBackupAccessPointsByRecoveryPointResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupAccessPointsByResourceOperation = {
  name: "ListBackupAccessPointsByResource",
  method: "POST",
  path: "/backup-access-point/resource/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupAccessPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListBackupAccessPointsByResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: ListBackupAccessPointsByResourceRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListBackupAccessPointsByResourceRequest,
  output: ListBackupAccessPointsByResourceResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupJobSummariesOperation = {
  name: "ListBackupJobSummaries",
  method: "GET",
  path: "/audit/backup-job-summaries",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupJobSummariesInput.mapFields(
      Fx.Struct.pick([
        "AggregationPeriod",
        "AccountId",
        "NextToken",
        "State",
        "MaxResults",
        "ResourceType",
        "MessageCategory",
      ]),
    ),
  },
  input: ListBackupJobSummariesInput,
  output: ListBackupJobSummariesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupJobsOperation = {
  name: "ListBackupJobs",
  method: "GET",
  path: "/backup-jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupJobs",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupJobsInput.mapFields(
      Fx.Struct.pick([
        "ByResourceType",
        "ByBackupVaultName",
        "NextToken",
        "ByResourceArn",
        "MaxResults",
        "ByState",
        "ByAccountId",
        "ByCreatedAfter",
        "ByCreatedBefore",
        "ByCompleteAfter",
        "ByParentJobId",
        "ByMessageCategory",
        "ByCompleteBefore",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByResourceType: "resourceType",
        ByBackupVaultName: "backupVaultName",
        NextToken: "nextToken",
        ByResourceArn: "resourceArn",
        MaxResults: "maxResults",
        ByState: "state",
        ByAccountId: "accountId",
        ByCreatedAfter: "createdAfter",
        ByCreatedBefore: "createdBefore",
        ByCompleteAfter: "completeAfter",
        ByParentJobId: "parentJobId",
        ByMessageCategory: "messageCategory",
        ByCompleteBefore: "completeBefore",
      }),
    ),
  },
  input: ListBackupJobsInput,
  output: ListBackupJobsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupPlanTemplatesOperation = {
  name: "ListBackupPlanTemplates",
  method: "GET",
  path: "/backup/template/plans",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupPlanTemplatesList",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupPlanTemplatesInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListBackupPlanTemplatesInput,
  output: ListBackupPlanTemplatesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupPlanVersionsOperation = {
  name: "ListBackupPlanVersions",
  method: "GET",
  path: "/backup/plans/:BackupPlanId/versions",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupPlanVersionsList",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListBackupPlanVersionsInput.mapFields(
      Fx.Struct.pick(["BackupPlanId"]),
    ),
    query: ListBackupPlanVersionsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListBackupPlanVersionsInput,
  output: ListBackupPlanVersionsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupPlansOperation = {
  name: "ListBackupPlans",
  method: "GET",
  path: "/backup/plans",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupPlansList",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupPlansInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "IncludeDeleted"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        IncludeDeleted: "includeDeleted",
      }),
    ),
  },
  input: ListBackupPlansInput,
  output: ListBackupPlansResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupSelectionsOperation = {
  name: "ListBackupSelections",
  method: "GET",
  path: "/backup/plans/:BackupPlanId/selections",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupSelectionsList",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListBackupSelectionsInput.mapFields(
      Fx.Struct.pick(["BackupPlanId"]),
    ),
    query: ListBackupSelectionsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListBackupSelectionsInput,
  output: ListBackupSelectionsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listBackupVaultsOperation = {
  name: "ListBackupVaults",
  method: "GET",
  path: "/backup-vaults",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "BackupVaultList",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListBackupVaultsInput.mapFields(
      Fx.Struct.pick(["NextToken", "ByShared", "MaxResults", "ByVaultType"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        ByShared: "shared",
        MaxResults: "maxResults",
        ByVaultType: "vaultType",
      }),
    ),
  },
  input: ListBackupVaultsInput,
  output: ListBackupVaultsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listCopyJobSummariesOperation = {
  name: "ListCopyJobSummaries",
  method: "GET",
  path: "/audit/copy-job-summaries",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListCopyJobSummariesInput.mapFields(
      Fx.Struct.pick([
        "AggregationPeriod",
        "AccountId",
        "NextToken",
        "State",
        "MaxResults",
        "ResourceType",
        "MessageCategory",
      ]),
    ),
  },
  input: ListCopyJobSummariesInput,
  output: ListCopyJobSummariesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listCopyJobsOperation = {
  name: "ListCopyJobs",
  method: "GET",
  path: "/copy-jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "CopyJobs",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListCopyJobsInput.mapFields(
      Fx.Struct.pick([
        "ByResourceType",
        "BySourceRecoveryPointArn",
        "NextToken",
        "ByResourceArn",
        "MaxResults",
        "ByState",
        "ByAccountId",
        "ByCreatedAfter",
        "ByCreatedBefore",
        "ByCompleteAfter",
        "ByDestinationVaultArn",
        "ByParentJobId",
        "ByMessageCategory",
        "ByCompleteBefore",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByResourceType: "resourceType",
        BySourceRecoveryPointArn: "sourceRecoveryPointArn",
        NextToken: "nextToken",
        ByResourceArn: "resourceArn",
        MaxResults: "maxResults",
        ByState: "state",
        ByAccountId: "accountId",
        ByCreatedAfter: "createdAfter",
        ByCreatedBefore: "createdBefore",
        ByCompleteAfter: "completeAfter",
        ByDestinationVaultArn: "destinationVaultArn",
        ByParentJobId: "parentJobId",
        ByMessageCategory: "messageCategory",
        ByCompleteBefore: "completeBefore",
      }),
    ),
  },
  input: ListCopyJobsInput,
  output: ListCopyJobsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listFrameworksOperation = {
  name: "ListFrameworks",
  method: "GET",
  path: "/audit/frameworks",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListFrameworksInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListFrameworksInput,
  output: ListFrameworksResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listIndexedRecoveryPointsOperation = {
  name: "ListIndexedRecoveryPoints",
  method: "GET",
  path: "/indexes/recovery-point",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "IndexedRecoveryPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListIndexedRecoveryPointsInput.mapFields(
      Fx.Struct.pick([
        "IndexStatus",
        "NextToken",
        "MaxResults",
        "CreatedAfter",
        "SourceResourceArn",
        "ResourceType",
        "CreatedBefore",
      ]),
    ).pipe(
      Schema.encodeKeys({
        IndexStatus: "indexStatus",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        CreatedAfter: "createdAfter",
        SourceResourceArn: "sourceResourceArn",
        ResourceType: "resourceType",
        CreatedBefore: "createdBefore",
      }),
    ),
  },
  input: ListIndexedRecoveryPointsInput,
  output: ListIndexedRecoveryPointsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listLegalHoldsOperation = {
  name: "ListLegalHolds",
  method: "GET",
  path: "/legal-holds",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "LegalHolds",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListLegalHoldsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListLegalHoldsInput,
  output: ListLegalHoldsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listProtectedResourcesOperation = {
  name: "ListProtectedResources",
  method: "GET",
  path: "/resources",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Results",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListProtectedResourcesInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListProtectedResourcesInput,
  output: ListProtectedResourcesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listProtectedResourcesByBackupVaultOperation = {
  name: "ListProtectedResourcesByBackupVault",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/resources",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Results",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListProtectedResourcesByBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    query: ListProtectedResourcesByBackupVaultInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "BackupVaultAccountId"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        BackupVaultAccountId: "backupVaultAccountId",
      }),
    ),
  },
  input: ListProtectedResourcesByBackupVaultInput,
  output: ListProtectedResourcesByBackupVaultResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRecoveryPointsByBackupVaultOperation = {
  name: "ListRecoveryPointsByBackupVault",
  method: "GET",
  path: "/backup-vaults/:BackupVaultName/recovery-points",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RecoveryPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRecoveryPointsByBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    query: ListRecoveryPointsByBackupVaultInput.mapFields(
      Fx.Struct.pick([
        "ByResourceType",
        "ByCreatedBefore",
        "NextToken",
        "ByResourceArn",
        "ByBackupPlanId",
        "MaxResults",
        "ByParentRecoveryPointArn",
        "BackupVaultAccountId",
        "ByCreatedAfter",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByResourceType: "resourceType",
        ByCreatedBefore: "createdBefore",
        NextToken: "nextToken",
        ByResourceArn: "resourceArn",
        ByBackupPlanId: "backupPlanId",
        MaxResults: "maxResults",
        ByParentRecoveryPointArn: "parentRecoveryPointArn",
        BackupVaultAccountId: "backupVaultAccountId",
        ByCreatedAfter: "createdAfter",
      }),
    ),
  },
  input: ListRecoveryPointsByBackupVaultInput,
  output: ListRecoveryPointsByBackupVaultResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRecoveryPointsByLegalHoldOperation = {
  name: "ListRecoveryPointsByLegalHold",
  method: "GET",
  path: "/legal-holds/:LegalHoldId/recovery-points",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RecoveryPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRecoveryPointsByLegalHoldInput.mapFields(
      Fx.Struct.pick(["LegalHoldId"]),
    ),
    query: ListRecoveryPointsByLegalHoldInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListRecoveryPointsByLegalHoldInput,
  output: ListRecoveryPointsByLegalHoldResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRecoveryPointsByResourceOperation = {
  name: "ListRecoveryPointsByResource",
  method: "GET",
  path: "/resources/:ResourceArn/recovery-points",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RecoveryPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRecoveryPointsByResourceInput.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: ListRecoveryPointsByResourceInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "ManagedByAWSBackupOnly"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        ManagedByAWSBackupOnly: "managedByAWSBackupOnly",
      }),
    ),
  },
  input: ListRecoveryPointsByResourceInput,
  output: ListRecoveryPointsByResourceResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listReportJobsOperation = {
  name: "ListReportJobs",
  method: "GET",
  path: "/audit/report-jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListReportJobsInput.mapFields(
      Fx.Struct.pick([
        "ByReportPlanName",
        "ByCreationAfter",
        "NextToken",
        "MaxResults",
        "ByStatus",
        "ByCreationBefore",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByReportPlanName: "ReportPlanName",
        ByCreationAfter: "CreationAfter",
        ByStatus: "Status",
        ByCreationBefore: "CreationBefore",
      }),
    ),
  },
  input: ListReportJobsInput,
  output: ListReportJobsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listReportPlansOperation = {
  name: "ListReportPlans",
  method: "GET",
  path: "/audit/report-plans",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListReportPlansInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListReportPlansInput,
  output: ListReportPlansResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreAccessBackupVaultsOperation = {
  name: "ListRestoreAccessBackupVaults",
  method: "GET",
  path: "/logically-air-gapped-backup-vaults/:BackupVaultName/restore-access-backup-vaults",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RestoreAccessBackupVaults",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRestoreAccessBackupVaultsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    query: ListRestoreAccessBackupVaultsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListRestoreAccessBackupVaultsInput,
  output: ListRestoreAccessBackupVaultsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreJobSummariesOperation = {
  name: "ListRestoreJobSummaries",
  method: "GET",
  path: "/audit/restore-job-summaries",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListRestoreJobSummariesInput.mapFields(
      Fx.Struct.pick([
        "AggregationPeriod",
        "AccountId",
        "NextToken",
        "State",
        "MaxResults",
        "ResourceType",
      ]),
    ),
  },
  input: ListRestoreJobSummariesInput,
  output: ListRestoreJobSummariesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreJobsOperation = {
  name: "ListRestoreJobs",
  method: "GET",
  path: "/restore-jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RestoreJobs",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListRestoreJobsInput.mapFields(
      Fx.Struct.pick([
        "ByResourceType",
        "ByCreatedBefore",
        "ByCompleteAfter",
        "NextToken",
        "ByParentJobId",
        "MaxResults",
        "ByAccountId",
        "ByCompleteBefore",
        "ByCreatedAfter",
        "ByStatus",
        "ByRestoreTestingPlanArn",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByResourceType: "resourceType",
        ByCreatedBefore: "createdBefore",
        ByCompleteAfter: "completeAfter",
        NextToken: "nextToken",
        ByParentJobId: "parentJobId",
        MaxResults: "maxResults",
        ByAccountId: "accountId",
        ByCompleteBefore: "completeBefore",
        ByCreatedAfter: "createdAfter",
        ByStatus: "status",
        ByRestoreTestingPlanArn: "restoreTestingPlanArn",
      }),
    ),
  },
  input: ListRestoreJobsInput,
  output: ListRestoreJobsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreJobsByProtectedResourceOperation = {
  name: "ListRestoreJobsByProtectedResource",
  method: "GET",
  path: "/resources/:ResourceArn/restore-jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RestoreJobs",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRestoreJobsByProtectedResourceInput.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: ListRestoreJobsByProtectedResourceInput.mapFields(
      Fx.Struct.pick([
        "ByRecoveryPointCreationDateAfter",
        "NextToken",
        "MaxResults",
        "ByStatus",
        "ByRecoveryPointCreationDateBefore",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ByRecoveryPointCreationDateAfter: "recoveryPointCreationDateAfter",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        ByStatus: "status",
        ByRecoveryPointCreationDateBefore: "recoveryPointCreationDateBefore",
      }),
    ),
  },
  input: ListRestoreJobsByProtectedResourceInput,
  output: ListRestoreJobsByProtectedResourceResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreTestingPlansOperation = {
  name: "ListRestoreTestingPlans",
  method: "GET",
  path: "/restore-testing/plans",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RestoreTestingPlans",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListRestoreTestingPlansInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListRestoreTestingPlansInput,
  output: ListRestoreTestingPlansResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listRestoreTestingSelectionsOperation = {
  name: "ListRestoreTestingSelections",
  method: "GET",
  path: "/restore-testing/plans/:RestoreTestingPlanName/selections",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RestoreTestingSelections",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListRestoreTestingSelectionsInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlanName"]),
    ),
    query: ListRestoreTestingSelectionsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListRestoreTestingSelectionsInput,
  output: ListRestoreTestingSelectionsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listScanJobSummariesOperation = {
  name: "ListScanJobSummaries",
  method: "GET",
  path: "/audit/scan-job-summaries",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScanJobSummaries",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListScanJobSummariesInput.mapFields(
      Fx.Struct.pick([
        "AggregationPeriod",
        "AccountId",
        "NextToken",
        "MalwareScanner",
        "State",
        "MaxResults",
        "ScanResultStatus",
        "ResourceType",
      ]),
    ),
  },
  input: ListScanJobSummariesInput,
  output: ListScanJobSummariesResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listScanJobsOperation = {
  name: "ListScanJobs",
  method: "GET",
  path: "/scan/jobs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScanJobs",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListScanJobsInput.mapFields(
      Fx.Struct.pick([
        "ByResourceType",
        "ByBackupVaultName",
        "ByCompleteAfter",
        "NextToken",
        "ByResourceArn",
        "ByState",
        "MaxResults",
        "ByAccountId",
        "ByCompleteBefore",
        "ByRecoveryPointArn",
        "ByMalwareScanner",
        "ByScanResultStatus",
      ]),
    ),
  },
  input: ListScanJobsInput,
  output: ListScanJobsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listTagsOperation = {
  name: "ListTags",
  method: "GET",
  path: "/tags/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListTagsInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
    query: ListTagsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListTagsInput,
  output: ListTagsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const listTieringConfigurationsOperation = {
  name: "ListTieringConfigurations",
  method: "GET",
  path: "/tiering-configurations",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "TieringConfigurations",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListTieringConfigurationsInput.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: ListTieringConfigurationsInput,
  output: ListTieringConfigurationsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const putBackupVaultAccessPolicyOperation = {
  name: "PutBackupVaultAccessPolicy",
  method: "PUT",
  path: "/backup-vaults/:BackupVaultName/access-policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutBackupVaultAccessPolicyInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: PutBackupVaultAccessPolicyInput.mapFields(
      Fx.Struct.pick(["Policy"]),
    ),
  },
  input: PutBackupVaultAccessPolicyInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const putBackupVaultLockConfigurationOperation = {
  name: "PutBackupVaultLockConfiguration",
  method: "PUT",
  path: "/backup-vaults/:BackupVaultName/vault-lock",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutBackupVaultLockConfigurationInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: PutBackupVaultLockConfigurationInput.mapFields(
      Fx.Struct.pick([
        "ChangeableForDays",
        "MaxRetentionDays",
        "MinRetentionDays",
      ]),
    ),
  },
  input: PutBackupVaultLockConfigurationInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const putBackupVaultNotificationsOperation = {
  name: "PutBackupVaultNotifications",
  method: "PUT",
  path: "/backup-vaults/:BackupVaultName/notification-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutBackupVaultNotificationsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName"]),
    ),
    payload: PutBackupVaultNotificationsInput.mapFields(
      Fx.Struct.pick(["SNSTopicArn", "BackupVaultEvents"]),
    ),
  },
  input: PutBackupVaultNotificationsInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const putRestoreValidationResultOperation = {
  name: "PutRestoreValidationResult",
  method: "PUT",
  path: "/restore-jobs/:RestoreJobId/validations",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: PutRestoreValidationResultInput.mapFields(
      Fx.Struct.pick(["RestoreJobId"]),
    ),
    payload: PutRestoreValidationResultInput.mapFields(
      Fx.Struct.pick(["ValidationStatus", "ValidationStatusMessage"]),
    ),
  },
  input: PutRestoreValidationResultInput,
  output: HttpApiSchema.Empty(204),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const revokeRestoreAccessBackupVaultOperation = {
  name: "RevokeRestoreAccessBackupVault",
  method: "DELETE",
  path: "/logically-air-gapped-backup-vaults/:BackupVaultName/restore-access-backup-vaults/:RestoreAccessBackupVaultArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: RevokeRestoreAccessBackupVaultInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RestoreAccessBackupVaultArn"]),
    ),
    query: RevokeRestoreAccessBackupVaultInput.mapFields(
      Fx.Struct.pick(["RequesterComment"]),
    ).pipe(
      Schema.encodeKeys({
        RequesterComment: "requesterComment",
      }),
    ),
  },
  input: RevokeRestoreAccessBackupVaultInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const startBackupJobOperation = {
  name: "StartBackupJob",
  method: "PUT",
  path: "/backup-jobs",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: StartBackupJobInput.mapFields(
      Fx.Struct.pick([
        "ResourceArn",
        "IdempotencyToken",
        "RecoveryPointTags",
        "BackupVaultName",
        "LogicallyAirGappedBackupVaultArn",
        "Lifecycle",
        "BackupOptions",
        "Index",
        "IamRoleArn",
        "StartWindowMinutes",
        "CompleteWindowMinutes",
      ]),
    ),
  },
  input: StartBackupJobInput,
  output: StartBackupJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const startCopyJobOperation = {
  name: "StartCopyJob",
  method: "PUT",
  path: "/copy-jobs",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: StartCopyJobInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "Lifecycle",
        "RecoveryPointArn",
        "IamRoleArn",
        "SourceBackupVaultName",
        "DestinationBackupVaultArn",
      ]),
    ),
  },
  input: StartCopyJobInput,
  output: StartCopyJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const startReportJobOperation = {
  name: "StartReportJob",
  method: "POST",
  path: "/audit/report-jobs/:ReportPlanName",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: StartReportJobInput.mapFields(Fx.Struct.pick(["ReportPlanName"])),
    payload: StartReportJobInput.mapFields(
      Fx.Struct.pick(["IdempotencyToken"]),
    ),
  },
  input: StartReportJobInput,
  output: StartReportJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const startRestoreJobOperation = {
  name: "StartRestoreJob",
  method: "PUT",
  path: "/restore-jobs",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: StartRestoreJobInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "RecoveryPointArn",
        "Metadata",
        "CopySourceTagsToRestoredResource",
        "ResourceType",
        "IamRoleArn",
      ]),
    ),
  },
  input: StartRestoreJobInput,
  output: StartRestoreJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const startScanJobOperation = {
  name: "StartScanJob",
  method: "PUT",
  path: "/scan/job",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: StartScanJobInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "BackupVaultName",
        "ScanMode",
        "ScanBaseRecoveryPointArn",
        "MalwareScanner",
        "RecoveryPointArn",
        "ContinuousScanEndTime",
        "IamRoleArn",
        "ScannerRoleArn",
      ]),
    ),
  },
  input: StartScanJobInput,
  output: StartScanJobResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const stopBackupJobOperation = {
  name: "StopBackupJob",
  method: "POST",
  path: "/backup-jobs/:BackupJobId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: StopBackupJobInput.mapFields(Fx.Struct.pick(["BackupJobId"])),
  },
  input: StopBackupJobInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tags/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: TagResourceInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
    payload: TagResourceInput.mapFields(Fx.Struct.pick(["Tags"])),
  },
  input: TagResourceInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/untag/:ResourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UntagResourceInput.mapFields(Fx.Struct.pick(["ResourceArn"])),
    payload: UntagResourceInput.mapFields(Fx.Struct.pick(["TagKeyList"])),
  },
  input: UntagResourceInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateBackupPlanOperation = {
  name: "UpdateBackupPlan",
  method: "POST",
  path: "/backup/plans/:BackupPlanId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateBackupPlanInput.mapFields(Fx.Struct.pick(["BackupPlanId"])),
    payload: UpdateBackupPlanInput.mapFields(Fx.Struct.pick(["BackupPlan"])),
  },
  input: UpdateBackupPlanInput,
  output: UpdateBackupPlanResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateFrameworkOperation = {
  name: "UpdateFramework",
  method: "PUT",
  path: "/audit/frameworks/:FrameworkName",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFrameworkInput.mapFields(Fx.Struct.pick(["FrameworkName"])),
    payload: UpdateFrameworkInput.mapFields(
      Fx.Struct.pick([
        "IdempotencyToken",
        "FrameworkControls",
        "FrameworkDescription",
      ]),
    ),
  },
  input: UpdateFrameworkInput,
  output: UpdateFrameworkResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateGlobalSettingsOperation = {
  name: "UpdateGlobalSettings",
  method: "PUT",
  path: "/global-settings",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: UpdateGlobalSettingsInput.mapFields(
      Fx.Struct.pick(["GlobalSettings"]),
    ),
  },
  input: UpdateGlobalSettingsInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateRecoveryPointIndexSettingsOperation = {
  name: "UpdateRecoveryPointIndexSettings",
  method: "POST",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/index",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateRecoveryPointIndexSettingsInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
    payload: UpdateRecoveryPointIndexSettingsInput.mapFields(
      Fx.Struct.pick(["Index", "IamRoleArn"]),
    ),
  },
  input: UpdateRecoveryPointIndexSettingsInput,
  output: UpdateRecoveryPointIndexSettingsResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateRecoveryPointLifecycleOperation = {
  name: "UpdateRecoveryPointLifecycle",
  method: "POST",
  path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateRecoveryPointLifecycleInput.mapFields(
      Fx.Struct.pick(["BackupVaultName", "RecoveryPointArn"]),
    ),
    payload: UpdateRecoveryPointLifecycleInput.mapFields(
      Fx.Struct.pick(["Lifecycle"]),
    ),
  },
  input: UpdateRecoveryPointLifecycleInput,
  output: UpdateRecoveryPointLifecycleResponseContent,
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.InvalidRequestException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateRegionSettingsOperation = {
  name: "UpdateRegionSettings",
  method: "PUT",
  path: "/account-settings",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: UpdateRegionSettingsInput.mapFields(
      Fx.Struct.pick([
        "ResourceTypeOptInPreference",
        "ResourceTypeManagementPreference",
      ]),
    ),
  },
  input: UpdateRegionSettingsInput,
  output: HttpApiSchema.Empty(200),
  errors: [
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateReportPlanOperation = {
  name: "UpdateReportPlan",
  method: "PUT",
  path: "/audit/report-plans/:ReportPlanName",
  headers: {},
  idempotencyTokens: ["IdempotencyToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateReportPlanInput.mapFields(Fx.Struct.pick(["ReportPlanName"])),
    payload: UpdateReportPlanInput.mapFields(
      Fx.Struct.pick([
        "ReportSetting",
        "IdempotencyToken",
        "ReportPlanDescription",
        "ReportDeliveryChannel",
      ]),
    ),
  },
  input: UpdateReportPlanInput,
  output: UpdateReportPlanResponseContent,
  errors: [
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateRestoreTestingPlanOperation = {
  name: "UpdateRestoreTestingPlan",
  method: "PUT",
  path: "/restore-testing/plans/:RestoreTestingPlanName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateRestoreTestingPlanInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlanName"]),
    ),
    payload: UpdateRestoreTestingPlanInput.mapFields(
      Fx.Struct.pick(["RestoreTestingPlan"]),
    ),
  },
  input: UpdateRestoreTestingPlanInput,
  output: UpdateRestoreTestingPlanResponseContent,
  errors: [
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateRestoreTestingSelectionOperation = {
  name: "UpdateRestoreTestingSelection",
  method: "PUT",
  path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingSelectionName", "RestoreTestingPlanName"]),
    ),
    payload: UpdateRestoreTestingSelectionInput.mapFields(
      Fx.Struct.pick(["RestoreTestingSelection"]),
    ),
  },
  input: UpdateRestoreTestingSelectionInput,
  output: UpdateRestoreTestingSelectionResponseContent,
  errors: [
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

const updateTieringConfigurationOperation = {
  name: "UpdateTieringConfiguration",
  method: "PUT",
  path: "/tiering-configurations/:TieringConfigurationName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateTieringConfigurationInput.mapFields(
      Fx.Struct.pick(["TieringConfigurationName"]),
    ),
    payload: UpdateTieringConfigurationInput.mapFields(
      Fx.Struct.pick(["TieringConfiguration"]),
    ),
  },
  input: UpdateTieringConfigurationInput,
  output: UpdateTieringConfigurationResponseContent,
  errors: [
    backupErrors.AlreadyExistsException,
    backupErrors.ConflictException,
    backupErrors.InvalidParameterValueException,
    backupErrors.LimitExceededException,
    backupErrors.MissingParameterValueException,
    backupErrors.ResourceNotFoundException,
    backupErrors.ServiceUnavailableException,
  ],
} as const;

/** The makeBackupClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBackupClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(backupService);
  const bindOperationPages = aws.bindOperationPages(backupService);
  return {
    /** Associates an MPA approval team with a backup vault. Success means AWS accepted the request. */
    associateBackupVaultMpaApprovalTeam: bindOperation(
      associateBackupVaultMpaApprovalTeamOperation,
    ),
    /** Removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions. Success means AWS accepted the request. */
    cancelLegalHold: bindOperation(cancelLegalHoldOperation),
    /** Creates a backup access point for an Amazon S3 recovery point. A backup access point provides on-demand, read-only access to the backup data in a recovery point through an Amazon S3 access point, without initiating a restore. */
    createBackupAccessPoint: bindOperation(createBackupAccessPointOperation),
    /** Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources. */
    createBackupPlan: bindOperation(createBackupPlanOperation),
    /** Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see Assigning resources programmatically. */
    createBackupSelection: bindOperation(createBackupSelectionOperation),
    /** Creates a logical container where backups are stored. A CreateBackupVault request includes a name, optionally one or more resource tags, an encryption key, and a request ID. */
    createBackupVault: bindOperation(createBackupVaultOperation),
    /** Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance. */
    createFramework: bindOperation(createFrameworkOperation),
    /** Creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point. */
    createLegalHold: bindOperation(createLegalHoldOperation),
    /** Creates a logical container to where backups may be copied. */
    createLogicallyAirGappedBackupVault: bindOperation(
      createLogicallyAirGappedBackupVaultOperation,
    ),
    /** Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it. */
    createReportPlan: bindOperation(createReportPlanOperation),
    /** Creates a restore access backup vault that provides temporary access to recovery points in a logically air-gapped backup vault, subject to MPA approval. */
    createRestoreAccessBackupVault: bindOperation(
      createRestoreAccessBackupVaultOperation,
    ),
    /** Creates a restore testing plan. */
    createRestoreTestingPlan: bindOperation(createRestoreTestingPlanOperation),
    /** This request can be sent after CreateRestoreTestingPlan request returns successfully. This is the second part of creating a resource testing plan, and it must be completed sequentially. */
    createRestoreTestingSelection: bindOperation(
      createRestoreTestingSelectionOperation,
    ),
    /** Creates a tiering configuration. */
    createTieringConfiguration: bindOperation(
      createTieringConfigurationOperation,
    ),
    /** Deletes a backup access point. This deletes the underlying Amazon S3 access point and, if no other backup access points remain for the recovery point, resumes lifecycle transitions for that recovery point. Success means AWS accepted the request. */
    deleteBackupAccessPoint: bindOperation(deleteBackupAccessPointOperation),
    /** Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist. */
    deleteBackupPlan: bindOperation(deleteBackupPlanOperation),
    /** Deletes the resource selection associated with a backup plan that is specified by the SelectionId. Success means AWS accepted the request. */
    deleteBackupSelection: bindOperation(deleteBackupSelectionOperation),
    /** Deletes the backup vault identified by its name. A vault can be deleted only if it is empty. Success means AWS accepted the request. */
    deleteBackupVault: bindOperation(deleteBackupVaultOperation),
    /** Deletes the policy document that manages permissions on a backup vault. Success means AWS accepted the request. */
    deleteBackupVaultAccessPolicy: bindOperation(
      deleteBackupVaultAccessPolicyOperation,
    ),
    /** Deletes Backup Vault Lock from a backup vault specified by a backup vault name. Success means AWS accepted the request. */
    deleteBackupVaultLockConfiguration: bindOperation(
      deleteBackupVaultLockConfigurationOperation,
    ),
    /** Deletes event notifications for the specified backup vault. Success means AWS accepted the request. */
    deleteBackupVaultNotifications: bindOperation(
      deleteBackupVaultNotificationsOperation,
    ),
    /** Deletes the framework specified by a framework name. Success means AWS accepted the request. */
    deleteFramework: bindOperation(deleteFrameworkOperation),
    /** Deletes the recovery point specified by a recovery point ID. Success means AWS accepted the request. */
    deleteRecoveryPoint: bindOperation(deleteRecoveryPointOperation),
    /** Deletes the report plan specified by a report plan name. Success means AWS accepted the request. */
    deleteReportPlan: bindOperation(deleteReportPlanOperation),
    /** This request deletes the specified restore testing plan. Success means AWS accepted the request. */
    deleteRestoreTestingPlan: bindOperation(deleteRestoreTestingPlanOperation),
    /** Input the Restore Testing Plan name and Restore Testing Selection name. Success means AWS accepted the request. */
    deleteRestoreTestingSelection: bindOperation(
      deleteRestoreTestingSelectionOperation,
    ),
    /** Deletes the tiering configuration specified by a tiering configuration name. Success means AWS accepted the request. */
    deleteTieringConfiguration: bindOperation(
      deleteTieringConfigurationOperation,
    ),
    /** Returns metadata about a backup access point, including its status and the details of the underlying Amazon S3 access point. */
    describeBackupAccessPoint: bindOperation(
      describeBackupAccessPointOperation,
    ),
    /** Returns backup job details for the specified BackupJobId. */
    describeBackupJob: bindOperation(describeBackupJobOperation),
    /** Returns metadata about a backup vault specified by its name. */
    describeBackupVault: bindOperation(describeBackupVaultOperation),
    /** Returns metadata associated with creating a copy of a resource. */
    describeCopyJob: bindOperation(describeCopyJobOperation),
    /** Returns the framework details for the specified FrameworkName. */
    describeFramework: bindOperation(describeFrameworkOperation),
    /** Describes whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not a member of an Organizations organization. Example: describe-global-settings --region us-west-2 */
    describeGlobalSettings: bindOperation(describeGlobalSettingsOperation),
    /** Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource. */
    describeProtectedResource: bindOperation(
      describeProtectedResourceOperation,
    ),
    /** Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle. */
    describeRecoveryPoint: bindOperation(describeRecoveryPointOperation),
    /** Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. */
    describeRegionSettings: bindOperation(describeRegionSettingsOperation),
    /** Returns the details associated with creating a report as specified by its ReportJobId. */
    describeReportJob: bindOperation(describeReportJobOperation),
    /** Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region. */
    describeReportPlan: bindOperation(describeReportPlanOperation),
    /** Returns metadata associated with a restore job that is specified by a job ID. */
    describeRestoreJob: bindOperation(describeRestoreJobOperation),
    /** Returns scan job details for the specified ScanJobID. */
    describeScanJob: bindOperation(describeScanJobOperation),
    /** Removes the association between an MPA approval team and a backup vault, disabling the MPA approval workflow for restore operations. Success means AWS accepted the request. */
    disassociateBackupVaultMpaApprovalTeam: bindOperation(
      disassociateBackupVaultMpaApprovalTeamOperation,
    ),
    /** Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan. Success means AWS accepted the request. */
    disassociateRecoveryPoint: bindOperation(
      disassociateRecoveryPointOperation,
    ),
    /** This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point. Success means AWS accepted the request. */
    disassociateRecoveryPointFromParent: bindOperation(
      disassociateRecoveryPointFromParentOperation,
    ),
    /** Returns the backup plan that is specified by the plan ID as a backup template. */
    exportBackupPlanTemplate: bindOperation(exportBackupPlanTemplateOperation),
    /** Returns BackupPlan details for the specified BackupPlanId. The details are the body of a backup plan in JSON format, in addition to plan metadata. */
    getBackupPlan: bindOperation(getBackupPlanOperation),
    /** Returns a valid JSON document specifying a backup plan or an error. */
    getBackupPlanFromJSON: bindOperation(getBackupPlanFromJSONOperation),
    /** Returns the template specified by its templateId as a backup plan. */
    getBackupPlanFromTemplate: bindOperation(
      getBackupPlanFromTemplateOperation,
    ),
    /** Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan. */
    getBackupSelection: bindOperation(getBackupSelectionOperation),
    /** Returns the access policy document that is associated with the named backup vault. */
    getBackupVaultAccessPolicy: bindOperation(
      getBackupVaultAccessPolicyOperation,
    ),
    /** Returns event notifications for the specified backup vault. */
    getBackupVaultNotifications: bindOperation(
      getBackupVaultNotificationsOperation,
    ),
    /** This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata. */
    getLegalHold: bindOperation(getLegalHoldOperation),
    /** Returns the malware scan results for a specified point in time within a continuous (point-in-time recovery) backup. */
    getPITRMalwareScanResults: bindOperation(
      getPITRMalwareScanResultsOperation,
    ),
    /** This operation returns the metadata and details specific to the backup index associated with the specified recovery point. */
    getRecoveryPointIndexDetails: bindOperation(
      getRecoveryPointIndexDetailsOperation,
    ),
    /** Returns a set of metadata key-value pairs that were used to create the backup. */
    getRecoveryPointRestoreMetadata: bindOperation(
      getRecoveryPointRestoreMetadataOperation,
    ),
    /** This request returns the metadata for the specified restore job. */
    getRestoreJobMetadata: bindOperation(getRestoreJobMetadataOperation),
    /** This request returns the minimal required set of metadata needed to start a restore job with secure default settings. BackupVaultName and RecoveryPointArn are required parameters. BackupVaultAccountId is an optional parameter. */
    getRestoreTestingInferredMetadata: bindOperation(
      getRestoreTestingInferredMetadataOperation,
    ),
    /** Returns RestoreTestingPlan details for the specified RestoreTestingPlanName. The details are the body of a restore testing plan in JSON format, in addition to plan metadata. */
    getRestoreTestingPlan: bindOperation(getRestoreTestingPlanOperation),
    /** Returns RestoreTestingSelection, which displays resources and elements of the restore testing plan. */
    getRestoreTestingSelection: bindOperation(
      getRestoreTestingSelectionOperation,
    ),
    /** Returns the Amazon Web Services resource types supported by Backup. */
    getSupportedResourceTypes: bindOperation(
      getSupportedResourceTypesOperation,
    ),
    /** Returns TieringConfiguration details for the specified TieringConfigurationName. The details are the body of a tiering configuration in JSON format, in addition to configuration metadata. */
    getTieringConfiguration: bindOperation(getTieringConfigurationOperation),
    /** Returns a list of the backup access points in your account and Region. This call returns one page. Use listBackupAccessPointsPages to read subsequent pages. */
    listBackupAccessPoints: bindOperation(listBackupAccessPointsOperation),
    /** Returns the backup access points associated with the specified recovery point. This call returns one page. Use listBackupAccessPointsByRecoveryPointPages to read subsequent pages. */
    listBackupAccessPointsByRecoveryPoint: bindOperation(
      listBackupAccessPointsByRecoveryPointOperation,
    ),
    /** Returns the backup access points associated with the specified resource, such as an Amazon S3 bucket. This call returns one page. Use listBackupAccessPointsByResourcePages to read subsequent pages. */
    listBackupAccessPointsByResource: bindOperation(
      listBackupAccessPointsByResourceOperation,
    ),
    /** This is a request for a summary of backup jobs created or running within the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listBackupJobSummariesPages to read subsequent pages. */
    listBackupJobSummaries: bindOperation(listBackupJobSummariesOperation),
    /** Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these monitoring tools. This call returns one page. Use listBackupJobsPages to read subsequent pages. */
    listBackupJobs: bindOperation(listBackupJobsOperation),
    /** Lists the backup plan templates. This call returns one page. Use listBackupPlanTemplatesPages to read subsequent pages. */
    listBackupPlanTemplates: bindOperation(listBackupPlanTemplatesOperation),
    /** Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs. This call returns one page. Use listBackupPlanVersionsPages to read subsequent pages. */
    listBackupPlanVersions: bindOperation(listBackupPlanVersionsOperation),
    /** Lists the active backup plans for the account. This call returns one page. Use listBackupPlansPages to read subsequent pages. */
    listBackupPlans: bindOperation(listBackupPlansOperation),
    /** Returns an array containing metadata of the resources associated with the target backup plan. This call returns one page. Use listBackupSelectionsPages to read subsequent pages. */
    listBackupSelections: bindOperation(listBackupSelectionsOperation),
    /** Returns a list of recovery point storage containers along with information about them. This call returns one page. Use listBackupVaultsPages to read subsequent pages. */
    listBackupVaults: bindOperation(listBackupVaultsOperation),
    /** This request obtains a list of copy jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listCopyJobSummariesPages to read subsequent pages. */
    listCopyJobSummaries: bindOperation(listCopyJobSummariesOperation),
    /** Returns metadata about your copy jobs. This call returns one page. Use listCopyJobsPages to read subsequent pages. */
    listCopyJobs: bindOperation(listCopyJobsOperation),
    /** Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listFrameworksPages to read subsequent pages. */
    listFrameworks: bindOperation(listFrameworksOperation),
    /** This operation returns a list of recovery points that have an associated index, belonging to the specified account. This call returns one page. Use listIndexedRecoveryPointsPages to read subsequent pages. */
    listIndexedRecoveryPoints: bindOperation(
      listIndexedRecoveryPointsOperation,
    ),
    /** This action returns metadata about active and previous legal holds. This call returns one page. Use listLegalHoldsPages to read subsequent pages. */
    listLegalHolds: bindOperation(listLegalHoldsOperation),
    /** Returns an array of resources with recovery points created by Backup (regardless of the recovery point's status), including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type. This call returns one page. Use listProtectedResourcesPages to read subsequent pages. */
    listProtectedResources: bindOperation(listProtectedResourcesOperation),
    /** This request lists the protected resources corresponding to each backup vault. This call returns one page. Use listProtectedResourcesByBackupVaultPages to read subsequent pages. */
    listProtectedResourcesByBackupVault: bindOperation(
      listProtectedResourcesByBackupVaultOperation,
    ),
    /** Returns detailed information about the recovery points stored in a backup vault. This call returns one page. Use listRecoveryPointsByBackupVaultPages to read subsequent pages. */
    listRecoveryPointsByBackupVault: bindOperation(
      listRecoveryPointsByBackupVaultOperation,
    ),
    /** This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold. This call returns one page. Use listRecoveryPointsByLegalHoldPages to read subsequent pages. */
    listRecoveryPointsByLegalHold: bindOperation(
      listRecoveryPointsByLegalHoldOperation,
    ),
    /** The information about the recovery points of the type specified by a resource Amazon Resource Name (ARN). This call returns one page. Use listRecoveryPointsByResourcePages to read subsequent pages. */
    listRecoveryPointsByResource: bindOperation(
      listRecoveryPointsByResourceOperation,
    ),
    /** Returns details about your report jobs. This call returns one page. Use listReportJobsPages to read subsequent pages. */
    listReportJobs: bindOperation(listReportJobsOperation),
    /** Returns a list of your report plans. For detailed information about a single report plan, use DescribeReportPlan. This call returns one page. Use listReportPlansPages to read subsequent pages. */
    listReportPlans: bindOperation(listReportPlansOperation),
    /** Returns a list of restore access backup vaults associated with a specified backup vault. This call returns one page. Use listRestoreAccessBackupVaultsPages to read subsequent pages. */
    listRestoreAccessBackupVaults: bindOperation(
      listRestoreAccessBackupVaultsOperation,
    ),
    /** This request obtains a summary of restore jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listRestoreJobSummariesPages to read subsequent pages. */
    listRestoreJobSummaries: bindOperation(listRestoreJobSummariesOperation),
    /** Returns a list of jobs that Backup initiated to restore a saved resource, including details about the recovery process. This call returns one page. Use listRestoreJobsPages to read subsequent pages. */
    listRestoreJobs: bindOperation(listRestoreJobsOperation),
    /** This returns restore jobs that contain the specified protected resource. This call returns one page. Use listRestoreJobsByProtectedResourcePages to read subsequent pages. */
    listRestoreJobsByProtectedResource: bindOperation(
      listRestoreJobsByProtectedResourceOperation,
    ),
    /** Returns a list of restore testing plans. This call returns one page. Use listRestoreTestingPlansPages to read subsequent pages. */
    listRestoreTestingPlans: bindOperation(listRestoreTestingPlansOperation),
    /** Returns a list of restore testing selections. Can be filtered by MaxResults and RestoreTestingPlanName. This call returns one page. Use listRestoreTestingSelectionsPages to read subsequent pages. */
    listRestoreTestingSelections: bindOperation(
      listRestoreTestingSelectionsOperation,
    ),
    /** This is a request for a summary of scan jobs created or running within the most recent 14 days. This call returns one page. Use listScanJobSummariesPages to read subsequent pages. */
    listScanJobSummaries: bindOperation(listScanJobSummariesOperation),
    /** Returns a list of existing scan jobs for an authenticated account for the last 30 days. This call returns one page. Use listScanJobsPages to read subsequent pages. */
    listScanJobs: bindOperation(listScanJobsOperation),
    /** Returns the tags assigned to the resource, such as a target recovery point, backup plan, or backup vault. This call returns one page. Use listTagsPages to read subsequent pages. */
    listTags: bindOperation(listTagsOperation),
    /** Returns a list of tiering configurations. This call returns one page. Use listTieringConfigurationsPages to read subsequent pages. */
    listTieringConfigurations: bindOperation(
      listTieringConfigurationsOperation,
    ),
    /** Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format. Success means AWS accepted the request. */
    putBackupVaultAccessPolicy: bindOperation(
      putBackupVaultAccessPolicyOperation,
    ),
    /** Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault. Success means AWS accepted the request. */
    putBackupVaultLockConfiguration: bindOperation(
      putBackupVaultLockConfigurationOperation,
    ),
    /** Turns on notifications on a backup vault for the specified topic and events. Success means AWS accepted the request. */
    putBackupVaultNotifications: bindOperation(
      putBackupVaultNotificationsOperation,
    ),
    /** This request allows you to send your independent self-run restore test validation results. RestoreJobId and ValidationStatus are required. Optionally, you can input a ValidationStatusMessage. Success means AWS accepted the request. */
    putRestoreValidationResult: bindOperation(
      putRestoreValidationResultOperation,
    ),
    /** Revokes access to a restore access backup vault, removing the ability to restore from its recovery points and permanently deleting the vault. Success means AWS accepted the request. */
    revokeRestoreAccessBackupVault: bindOperation(
      revokeRestoreAccessBackupVaultOperation,
    ),
    /** Starts an on-demand backup job for the specified resource. */
    startBackupJob: bindOperation(startBackupJobOperation),
    /** Starts a job to create a one-time copy of the specified resource. */
    startCopyJob: bindOperation(startCopyJobOperation),
    /** Starts an on-demand report job for the specified report plan. */
    startReportJob: bindOperation(startReportJobOperation),
    /** Recovers the saved resource identified by an Amazon Resource Name (ARN). */
    startRestoreJob: bindOperation(startRestoreJobOperation),
    /** Starts scanning jobs for specific resources. */
    startScanJob: bindOperation(startScanJobOperation),
    /** Attempts to cancel a job to create a one-time backup of a resource. Success means AWS accepted the request. */
    stopBackupJob: bindOperation(stopBackupJobOperation),
    /** Assigns a set of key-value pairs to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN) Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the specified backup plan. The new version is uniquely identified by its ID. */
    updateBackupPlan: bindOperation(updateBackupPlanOperation),
    /** Updates the specified framework. */
    updateFramework: bindOperation(updateFrameworkOperation),
    /** Updates whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not an Organizations management account. Use the DescribeGlobalSettings API to determine the current settings. Success means AWS accepted the request. */
    updateGlobalSettings: bindOperation(updateGlobalSettingsOperation),
    /** This operation updates the settings of a recovery point index. */
    updateRecoveryPointIndexSettings: bindOperation(
      updateRecoveryPointIndexSettingsOperation,
    ),
    /** Sets the transition lifecycle of a recovery point. */
    updateRecoveryPointLifecycle: bindOperation(
      updateRecoveryPointLifecycleOperation,
    ),
    /** Updates the current service opt-in settings for the Region. Success means AWS accepted the request. */
    updateRegionSettings: bindOperation(updateRegionSettingsOperation),
    /** Updates the specified report plan. */
    updateReportPlan: bindOperation(updateReportPlanOperation),
    /** This request will send changes to your specified restore testing plan. RestoreTestingPlanName cannot be updated after it is created. */
    updateRestoreTestingPlan: bindOperation(updateRestoreTestingPlanOperation),
    /** Updates the specified restore testing selection. */
    updateRestoreTestingSelection: bindOperation(
      updateRestoreTestingSelectionOperation,
    ),
    /** This request will send changes to your specified tiering configuration. TieringConfigurationName cannot be updated after it is created. */
    updateTieringConfiguration: bindOperation(
      updateTieringConfigurationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupAccessPointsPages: bindOperationPages(
      listBackupAccessPointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupAccessPointsByRecoveryPointPages: bindOperationPages(
      listBackupAccessPointsByRecoveryPointOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupAccessPointsByResourcePages: bindOperationPages(
      listBackupAccessPointsByResourceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupJobSummariesPages: bindOperationPages(
      listBackupJobSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupJobsPages: bindOperationPages(listBackupJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupPlanTemplatesPages: bindOperationPages(
      listBackupPlanTemplatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupPlanVersionsPages: bindOperationPages(
      listBackupPlanVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupPlansPages: bindOperationPages(listBackupPlansOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupSelectionsPages: bindOperationPages(
      listBackupSelectionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBackupVaultsPages: bindOperationPages(listBackupVaultsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCopyJobSummariesPages: bindOperationPages(
      listCopyJobSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCopyJobsPages: bindOperationPages(listCopyJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFrameworksPages: bindOperationPages(listFrameworksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIndexedRecoveryPointsPages: bindOperationPages(
      listIndexedRecoveryPointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLegalHoldsPages: bindOperationPages(listLegalHoldsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectedResourcesPages: bindOperationPages(
      listProtectedResourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectedResourcesByBackupVaultPages: bindOperationPages(
      listProtectedResourcesByBackupVaultOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPointsByBackupVaultPages: bindOperationPages(
      listRecoveryPointsByBackupVaultOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPointsByLegalHoldPages: bindOperationPages(
      listRecoveryPointsByLegalHoldOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPointsByResourcePages: bindOperationPages(
      listRecoveryPointsByResourceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReportJobsPages: bindOperationPages(listReportJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReportPlansPages: bindOperationPages(listReportPlansOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreAccessBackupVaultsPages: bindOperationPages(
      listRestoreAccessBackupVaultsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreJobSummariesPages: bindOperationPages(
      listRestoreJobSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreJobsPages: bindOperationPages(listRestoreJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreJobsByProtectedResourcePages: bindOperationPages(
      listRestoreJobsByProtectedResourceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreTestingPlansPages: bindOperationPages(
      listRestoreTestingPlansOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRestoreTestingSelectionsPages: bindOperationPages(
      listRestoreTestingSelectionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScanJobSummariesPages: bindOperationPages(
      listScanJobSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScanJobsPages: bindOperationPages(listScanJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsPages: bindOperationPages(listTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTieringConfigurationsPages: bindOperationPages(
      listTieringConfigurationsOperation,
    ),
  };
});
