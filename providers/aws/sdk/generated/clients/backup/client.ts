import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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

const backupErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas.InvalidParameterValueException,
};

const backupErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const backupErrorMissingParameterValueException = {
  name: "MissingParameterValueException",
  retryable: null,
  schema: Schemas.MissingParameterValueException,
};

const backupErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const backupErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas.ServiceUnavailableException,
};

const backupErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  retryable: null,
  schema: Schemas.InvalidResourceStateException,
};

const backupErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: Schemas.AlreadyExistsException,
};

const backupErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const backupErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const backupErrorDependencyFailureException = {
  name: "DependencyFailureException",
  retryable: null,
  schema: Schemas.DependencyFailureException,
};

const associateBackupVaultMpaApprovalTeamOperation = () =>
  ({
    name: "AssociateBackupVaultMpaApprovalTeam",
    method: "PUT",
    path: "/backup-vaults/:BackupVaultName/mpaApprovalTeam",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.AssociateBackupVaultMpaApprovalTeamInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.AssociateBackupVaultMpaApprovalTeamInput.mapFields(
        FxStruct.pick(["RequesterComment", "MpaApprovalTeamArn"]),
      ),
    },
    input: Schemas.AssociateBackupVaultMpaApprovalTeamInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const cancelLegalHoldOperation = () =>
  ({
    name: "CancelLegalHold",
    method: "DELETE",
    path: "/legal-holds/:LegalHoldId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CancelLegalHoldInput.mapFields(
        FxStruct.pick(["LegalHoldId"]),
      ),
      query: Schemas.CancelLegalHoldInput.mapFields(
        FxStruct.pick(["CancelDescription", "RetainRecordInDays"]),
      ).pipe(
        FxSchema.encodeKeys({
          CancelDescription: "cancelDescription",
          RetainRecordInDays: "retainRecordInDays",
        }),
      ),
    },
    input: Schemas.CancelLegalHoldInput,
    output: HttpApiSchema.Empty(201),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidResourceStateException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createBackupAccessPointOperation = () =>
  ({
    name: "CreateBackupAccessPoint",
    method: "PUT",
    path: "/backup-access-point/create",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateBackupAccessPointRequest.mapFields(
        FxStruct.pick([
          "AccessPointMetadata",
          "AccessPointPolicy",
          "RecoveryPointArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas.CreateBackupAccessPointRequest,
    output: Schemas.CreateBackupAccessPointResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createBackupPlanOperation = () =>
  ({
    name: "CreateBackupPlan",
    method: "PUT",
    path: "/backup/plans",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateBackupPlanInput.mapFields(
        FxStruct.pick(["BackupPlan", "BackupPlanTags", "CreatorRequestId"]),
      ),
    },
    input: Schemas.CreateBackupPlanInput,
    output: Schemas.CreateBackupPlanResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createBackupSelectionOperation = () =>
  ({
    name: "CreateBackupSelection",
    method: "PUT",
    path: "/backup/plans/:BackupPlanId/selections",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateBackupSelectionInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
      payload: Schemas.CreateBackupSelectionInput.mapFields(
        FxStruct.pick(["BackupSelection", "CreatorRequestId"]),
      ),
    },
    input: Schemas.CreateBackupSelectionInput,
    output: Schemas.CreateBackupSelectionResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createBackupVaultOperation = () =>
  ({
    name: "CreateBackupVault",
    method: "PUT",
    path: "/backup-vaults/:BackupVaultName",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.CreateBackupVaultInput.mapFields(
        FxStruct.pick([
          "BackupVaultTags",
          "EncryptionKeyArn",
          "CreatorRequestId",
        ]),
      ),
    },
    input: Schemas.CreateBackupVaultInput,
    output: Schemas.CreateBackupVaultResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createFrameworkOperation = () =>
  ({
    name: "CreateFramework",
    method: "POST",
    path: "/audit/frameworks",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateFrameworkInput.mapFields(
        FxStruct.pick([
          "IdempotencyToken",
          "FrameworkControls",
          "FrameworkName",
          "FrameworkTags",
          "FrameworkDescription",
        ]),
      ),
    },
    input: Schemas.CreateFrameworkInput,
    output: Schemas.CreateFrameworkResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createLegalHoldOperation = () =>
  ({
    name: "CreateLegalHold",
    method: "POST",
    path: "/legal-holds",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateLegalHoldInput.mapFields(
        FxStruct.pick([
          "IdempotencyToken",
          "Description",
          "RecoveryPointSelection",
          "Title",
          "Tags",
        ]),
      ),
    },
    input: Schemas.CreateLegalHoldInput,
    output: Schemas.CreateLegalHoldResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createLogicallyAirGappedBackupVaultOperation = () =>
  ({
    name: "CreateLogicallyAirGappedBackupVault",
    method: "PUT",
    path: "/logically-air-gapped-backup-vaults/:BackupVaultName",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateLogicallyAirGappedBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.CreateLogicallyAirGappedBackupVaultInput.mapFields(
        FxStruct.pick([
          "BackupVaultTags",
          "EncryptionKeyArn",
          "MaxRetentionDays",
          "MinRetentionDays",
          "CreatorRequestId",
        ]),
      ),
    },
    input: Schemas.CreateLogicallyAirGappedBackupVaultInput,
    output: Schemas.CreateLogicallyAirGappedBackupVaultResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createReportPlanOperation = () =>
  ({
    name: "CreateReportPlan",
    method: "POST",
    path: "/audit/report-plans",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateReportPlanInput.mapFields(
        FxStruct.pick([
          "ReportSetting",
          "IdempotencyToken",
          "ReportPlanDescription",
          "ReportPlanName",
          "ReportDeliveryChannel",
          "ReportPlanTags",
        ]),
      ),
    },
    input: Schemas.CreateReportPlanInput,
    output: Schemas.CreateReportPlanResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createRestoreAccessBackupVaultOperation = () =>
  ({
    name: "CreateRestoreAccessBackupVault",
    method: "PUT",
    path: "/restore-access-backup-vaults",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateRestoreAccessBackupVaultInput.mapFields(
        FxStruct.pick([
          "BackupVaultTags",
          "BackupVaultName",
          "RequesterComment",
          "SourceBackupVaultArn",
          "CreatorRequestId",
        ]),
      ),
    },
    input: Schemas.CreateRestoreAccessBackupVaultInput,
    output: Schemas.CreateRestoreAccessBackupVaultResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createRestoreTestingPlanOperation = () =>
  ({
    name: "CreateRestoreTestingPlan",
    method: "PUT",
    path: "/restore-testing/plans",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateRestoreTestingPlanInput.mapFields(
        FxStruct.pick(["RestoreTestingPlan", "CreatorRequestId", "Tags"]),
      ),
    },
    input: Schemas.CreateRestoreTestingPlanInput,
    output: Schemas.CreateRestoreTestingPlanResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createRestoreTestingSelectionOperation = () =>
  ({
    name: "CreateRestoreTestingSelection",
    method: "PUT",
    path: "/restore-testing/plans/:RestoreTestingPlanName/selections",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateRestoreTestingSelectionInput.mapFields(
        FxStruct.pick(["RestoreTestingPlanName"]),
      ),
      payload: Schemas.CreateRestoreTestingSelectionInput.mapFields(
        FxStruct.pick(["RestoreTestingSelection", "CreatorRequestId"]),
      ),
    },
    input: Schemas.CreateRestoreTestingSelectionInput,
    output: Schemas.CreateRestoreTestingSelectionResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const createTieringConfigurationOperation = () =>
  ({
    name: "CreateTieringConfiguration",
    method: "PUT",
    path: "/tiering-configurations",
    idempotencyTokens: ["CreatorRequestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateTieringConfigurationInput.mapFields(
        FxStruct.pick([
          "TieringConfigurationTags",
          "CreatorRequestId",
          "TieringConfiguration",
        ]),
      ),
    },
    input: Schemas.CreateTieringConfigurationInput,
    output: Schemas.CreateTieringConfigurationResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupAccessPointOperation = () =>
  ({
    name: "DeleteBackupAccessPoint",
    method: "DELETE",
    path: "/backup-access-point/delete/:AccessPointArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteBackupAccessPointInput.mapFields(
        FxStruct.pick(["AccessPointArn"]),
      ),
    },
    input: Schemas.DeleteBackupAccessPointInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupPlanOperation = () =>
  ({
    name: "DeleteBackupPlan",
    method: "DELETE",
    path: "/backup/plans/:BackupPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupPlanInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
    },
    input: Schemas.DeleteBackupPlanInput,
    output: Schemas.DeleteBackupPlanResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupSelectionOperation = () =>
  ({
    name: "DeleteBackupSelection",
    method: "DELETE",
    path: "/backup/plans/:BackupPlanId/selections/:SelectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupSelectionInput.mapFields(
        FxStruct.pick(["BackupPlanId", "SelectionId"]),
      ),
    },
    input: Schemas.DeleteBackupSelectionInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupVaultOperation = () =>
  ({
    name: "DeleteBackupVault",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.DeleteBackupVaultInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupVaultAccessPolicyOperation = () =>
  ({
    name: "DeleteBackupVaultAccessPolicy",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName/access-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupVaultAccessPolicyInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.DeleteBackupVaultAccessPolicyInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupVaultLockConfigurationOperation = () =>
  ({
    name: "DeleteBackupVaultLockConfiguration",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName/vault-lock",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupVaultLockConfigurationInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.DeleteBackupVaultLockConfigurationInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteBackupVaultNotificationsOperation = () =>
  ({
    name: "DeleteBackupVaultNotifications",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName/notification-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteBackupVaultNotificationsInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.DeleteBackupVaultNotificationsInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteFrameworkOperation = () =>
  ({
    name: "DeleteFramework",
    method: "DELETE",
    path: "/audit/frameworks/:FrameworkName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteFrameworkInput.mapFields(
        FxStruct.pick(["FrameworkName"]),
      ),
    },
    input: Schemas.DeleteFrameworkInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteRecoveryPointOperation = () =>
  ({
    name: "DeleteRecoveryPoint",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteRecoveryPointInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
    },
    input: Schemas.DeleteRecoveryPointInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorInvalidResourceStateException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteReportPlanOperation = () =>
  ({
    name: "DeleteReportPlan",
    method: "DELETE",
    path: "/audit/report-plans/:ReportPlanName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteReportPlanInput.mapFields(
        FxStruct.pick(["ReportPlanName"]),
      ),
    },
    input: Schemas.DeleteReportPlanInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteRestoreTestingPlanOperation = () =>
  ({
    name: "DeleteRestoreTestingPlan",
    method: "DELETE",
    path: "/restore-testing/plans/:RestoreTestingPlanName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRestoreTestingPlanInput.mapFields(
        FxStruct.pick(["RestoreTestingPlanName"]),
      ),
    },
    input: Schemas.DeleteRestoreTestingPlanInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidRequestException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteRestoreTestingSelectionOperation = () =>
  ({
    name: "DeleteRestoreTestingSelection",
    method: "DELETE",
    path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRestoreTestingSelectionInput.mapFields(
        FxStruct.pick([
          "RestoreTestingSelectionName",
          "RestoreTestingPlanName",
        ]),
      ),
    },
    input: Schemas.DeleteRestoreTestingSelectionInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const deleteTieringConfigurationOperation = () =>
  ({
    name: "DeleteTieringConfiguration",
    method: "DELETE",
    path: "/tiering-configurations/:TieringConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteTieringConfigurationInput.mapFields(
        FxStruct.pick(["TieringConfigurationName"]),
      ),
    },
    input: Schemas.DeleteTieringConfigurationInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeBackupAccessPointOperation = () =>
  ({
    name: "DescribeBackupAccessPoint",
    method: "GET",
    path: "/backup-access-point/:AccessPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeBackupAccessPointInput.mapFields(
        FxStruct.pick(["AccessPointArn"]),
      ),
    },
    input: Schemas.DescribeBackupAccessPointInput,
    output: Schemas.DescribeBackupAccessPointResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeBackupJobOperation = () =>
  ({
    name: "DescribeBackupJob",
    method: "GET",
    path: "/backup-jobs/:BackupJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeBackupJobInput.mapFields(
        FxStruct.pick(["BackupJobId"]),
      ),
    },
    input: Schemas.DescribeBackupJobInput,
    output: Schemas.DescribeBackupJobResponseContent,
    errors: [
      backupErrorDependencyFailureException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeBackupVaultOperation = () =>
  ({
    name: "DescribeBackupVault",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      query: Schemas.DescribeBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          BackupVaultAccountId: "backupVaultAccountId",
        }),
      ),
    },
    input: Schemas.DescribeBackupVaultInput,
    output: Schemas.DescribeBackupVaultResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeCopyJobOperation = () =>
  ({
    name: "DescribeCopyJob",
    method: "GET",
    path: "/copy-jobs/:CopyJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeCopyJobInput.mapFields(
        FxStruct.pick(["CopyJobId"]),
      ),
    },
    input: Schemas.DescribeCopyJobInput,
    output: Schemas.DescribeCopyJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeFrameworkOperation = () =>
  ({
    name: "DescribeFramework",
    method: "GET",
    path: "/audit/frameworks/:FrameworkName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeFrameworkInput.mapFields(
        FxStruct.pick(["FrameworkName"]),
      ),
    },
    input: Schemas.DescribeFrameworkInput,
    output: Schemas.DescribeFrameworkResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeGlobalSettingsOperation = () =>
  ({
    name: "DescribeGlobalSettings",
    method: "GET",
    path: "/global-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas.DescribeGlobalSettingsInput,
    output: Schemas.DescribeGlobalSettingsResponseContent,
    errors: [
      backupErrorInvalidRequestException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeProtectedResourceOperation = () =>
  ({
    name: "DescribeProtectedResource",
    method: "GET",
    path: "/resources/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeProtectedResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
    },
    input: Schemas.DescribeProtectedResourceInput,
    output: Schemas.DescribeProtectedResourceResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeRecoveryPointOperation = () =>
  ({
    name: "DescribeRecoveryPoint",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeRecoveryPointInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
      query: Schemas.DescribeRecoveryPointInput.mapFields(
        FxStruct.pick(["BackupVaultAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          BackupVaultAccountId: "backupVaultAccountId",
        }),
      ),
    },
    input: Schemas.DescribeRecoveryPointInput,
    output: Schemas.DescribeRecoveryPointResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeRegionSettingsOperation = () =>
  ({
    name: "DescribeRegionSettings",
    method: "GET",
    path: "/account-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas.DescribeRegionSettingsInput,
    output: Schemas.DescribeRegionSettingsResponseContent,
    errors: [backupErrorServiceUnavailableException],
  }) as const;

const describeReportJobOperation = () =>
  ({
    name: "DescribeReportJob",
    method: "GET",
    path: "/audit/report-jobs/:ReportJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeReportJobInput.mapFields(
        FxStruct.pick(["ReportJobId"]),
      ),
    },
    input: Schemas.DescribeReportJobInput,
    output: Schemas.DescribeReportJobResponseContent,
    errors: [
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeReportPlanOperation = () =>
  ({
    name: "DescribeReportPlan",
    method: "GET",
    path: "/audit/report-plans/:ReportPlanName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeReportPlanInput.mapFields(
        FxStruct.pick(["ReportPlanName"]),
      ),
    },
    input: Schemas.DescribeReportPlanInput,
    output: Schemas.DescribeReportPlanResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeRestoreJobOperation = () =>
  ({
    name: "DescribeRestoreJob",
    method: "GET",
    path: "/restore-jobs/:RestoreJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeRestoreJobInput.mapFields(
        FxStruct.pick(["RestoreJobId"]),
      ),
    },
    input: Schemas.DescribeRestoreJobInput,
    output: Schemas.DescribeRestoreJobResponseContent,
    errors: [
      backupErrorDependencyFailureException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const describeScanJobOperation = () =>
  ({
    name: "DescribeScanJob",
    method: "GET",
    path: "/scan/jobs/:ScanJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeScanJobInput.mapFields(
        FxStruct.pick(["ScanJobId"]),
      ),
    },
    input: Schemas.DescribeScanJobInput,
    output: Schemas.DescribeScanJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateBackupVaultMpaApprovalTeamOperation = () =>
  ({
    name: "DisassociateBackupVaultMpaApprovalTeam",
    method: "POST",
    path: "/backup-vaults/:BackupVaultName/mpaApprovalTeam?delete",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DisassociateBackupVaultMpaApprovalTeamInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.DisassociateBackupVaultMpaApprovalTeamInput.mapFields(
        FxStruct.pick(["RequesterComment"]),
      ),
    },
    input: Schemas.DisassociateBackupVaultMpaApprovalTeamInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateRecoveryPointOperation = () =>
  ({
    name: "DisassociateRecoveryPoint",
    method: "POST",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DisassociateRecoveryPointInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
    },
    input: Schemas.DisassociateRecoveryPointInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorInvalidResourceStateException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateRecoveryPointFromParentOperation = () =>
  ({
    name: "DisassociateRecoveryPointFromParent",
    method: "DELETE",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/parentAssociation",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DisassociateRecoveryPointFromParentInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
    },
    input: Schemas.DisassociateRecoveryPointFromParentInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const exportBackupPlanTemplateOperation = () =>
  ({
    name: "ExportBackupPlanTemplate",
    method: "GET",
    path: "/backup/plans/:BackupPlanId/toTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ExportBackupPlanTemplateInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
    },
    input: Schemas.ExportBackupPlanTemplateInput,
    output: Schemas.ExportBackupPlanTemplateResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupPlanOperation = () =>
  ({
    name: "GetBackupPlan",
    method: "GET",
    path: "/backup/plans/:BackupPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetBackupPlanInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
      query: Schemas.GetBackupPlanInput.mapFields(
        FxStruct.pick(["VersionId", "MaxScheduledRunsPreview"]),
      ).pipe(
        FxSchema.encodeKeys({
          VersionId: "versionId",
        }),
      ),
    },
    input: Schemas.GetBackupPlanInput,
    output: Schemas.GetBackupPlanResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupPlanFromJSONOperation = () =>
  ({
    name: "GetBackupPlanFromJSON",
    method: "POST",
    path: "/backup/template/json/toPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetBackupPlanFromJSONInput.mapFields(
        FxStruct.pick(["BackupPlanTemplateJson"]),
      ),
    },
    input: Schemas.GetBackupPlanFromJSONInput,
    output: Schemas.GetBackupPlanFromJSONResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupPlanFromTemplateOperation = () =>
  ({
    name: "GetBackupPlanFromTemplate",
    method: "GET",
    path: "/backup/template/plans/:BackupPlanTemplateId/toPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetBackupPlanFromTemplateInput.mapFields(
        FxStruct.pick(["BackupPlanTemplateId"]),
      ),
    },
    input: Schemas.GetBackupPlanFromTemplateInput,
    output: Schemas.GetBackupPlanFromTemplateResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupSelectionOperation = () =>
  ({
    name: "GetBackupSelection",
    method: "GET",
    path: "/backup/plans/:BackupPlanId/selections/:SelectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetBackupSelectionInput.mapFields(
        FxStruct.pick(["BackupPlanId", "SelectionId"]),
      ),
    },
    input: Schemas.GetBackupSelectionInput,
    output: Schemas.GetBackupSelectionResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupVaultAccessPolicyOperation = () =>
  ({
    name: "GetBackupVaultAccessPolicy",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/access-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetBackupVaultAccessPolicyInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.GetBackupVaultAccessPolicyInput,
    output: Schemas.GetBackupVaultAccessPolicyResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getBackupVaultNotificationsOperation = () =>
  ({
    name: "GetBackupVaultNotifications",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/notification-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetBackupVaultNotificationsInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
    },
    input: Schemas.GetBackupVaultNotificationsInput,
    output: Schemas.GetBackupVaultNotificationsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getLegalHoldOperation = () =>
  ({
    name: "GetLegalHold",
    method: "GET",
    path: "/legal-holds/:LegalHoldId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetLegalHoldInput.mapFields(
        FxStruct.pick(["LegalHoldId"]),
      ),
    },
    input: Schemas.GetLegalHoldInput,
    output: Schemas.GetLegalHoldResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getPITRMalwareScanResultsOperation = () =>
  ({
    name: "GetPITRMalwareScanResults",
    method: "GET",
    path: "/scan/pitr-malware-scan-results",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetPITRMalwareScanResultsInput.mapFields(
        FxStruct.pick([
          "BackupVaultName",
          "ScanEndTime",
          "MalwareScanner",
          "RecoveryPointArn",
        ]),
      ),
    },
    input: Schemas.GetPITRMalwareScanResultsInput,
    output: Schemas.GetPITRMalwareScanResultsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRecoveryPointIndexDetailsOperation = () =>
  ({
    name: "GetRecoveryPointIndexDetails",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/index",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRecoveryPointIndexDetailsInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
    },
    input: Schemas.GetRecoveryPointIndexDetailsInput,
    output: Schemas.GetRecoveryPointIndexDetailsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRecoveryPointRestoreMetadataOperation = () =>
  ({
    name: "GetRecoveryPointRestoreMetadata",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/restore-metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRecoveryPointRestoreMetadataInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
      query: Schemas.GetRecoveryPointRestoreMetadataInput.mapFields(
        FxStruct.pick(["BackupVaultAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          BackupVaultAccountId: "backupVaultAccountId",
        }),
      ),
    },
    input: Schemas.GetRecoveryPointRestoreMetadataInput,
    output: Schemas.GetRecoveryPointRestoreMetadataResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRestoreJobMetadataOperation = () =>
  ({
    name: "GetRestoreJobMetadata",
    method: "GET",
    path: "/restore-jobs/:RestoreJobId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRestoreJobMetadataInput.mapFields(
        FxStruct.pick(["RestoreJobId"]),
      ),
    },
    input: Schemas.GetRestoreJobMetadataInput,
    output: Schemas.GetRestoreJobMetadataResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRestoreTestingInferredMetadataOperation = () =>
  ({
    name: "GetRestoreTestingInferredMetadata",
    method: "GET",
    path: "/restore-testing/inferred-metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetRestoreTestingInferredMetadataInput.mapFields(
        FxStruct.pick([
          "BackupVaultName",
          "RecoveryPointArn",
          "BackupVaultAccountId",
        ]),
      ),
    },
    input: Schemas.GetRestoreTestingInferredMetadataInput,
    output: Schemas.GetRestoreTestingInferredMetadataResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRestoreTestingPlanOperation = () =>
  ({
    name: "GetRestoreTestingPlan",
    method: "GET",
    path: "/restore-testing/plans/:RestoreTestingPlanName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRestoreTestingPlanInput.mapFields(
        FxStruct.pick(["RestoreTestingPlanName"]),
      ),
    },
    input: Schemas.GetRestoreTestingPlanInput,
    output: Schemas.GetRestoreTestingPlanResponseContent,
    errors: [
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getRestoreTestingSelectionOperation = () =>
  ({
    name: "GetRestoreTestingSelection",
    method: "GET",
    path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRestoreTestingSelectionInput.mapFields(
        FxStruct.pick([
          "RestoreTestingSelectionName",
          "RestoreTestingPlanName",
        ]),
      ),
    },
    input: Schemas.GetRestoreTestingSelectionInput,
    output: Schemas.GetRestoreTestingSelectionResponseContent,
    errors: [
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const getSupportedResourceTypesOperation = () =>
  ({
    name: "GetSupportedResourceTypes",
    method: "GET",
    path: "/supported-resource-types",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas.Unit,
    output: Schemas.GetSupportedResourceTypesResponseContent,
    errors: [backupErrorServiceUnavailableException],
  }) as const;

const getTieringConfigurationOperation = () =>
  ({
    name: "GetTieringConfiguration",
    method: "GET",
    path: "/tiering-configurations/:TieringConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTieringConfigurationInput.mapFields(
        FxStruct.pick(["TieringConfigurationName"]),
      ),
    },
    input: Schemas.GetTieringConfigurationInput,
    output: Schemas.GetTieringConfigurationResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupAccessPointsOperation = () =>
  ({
    name: "ListBackupAccessPoints",
    method: "GET",
    path: "/backup-access-point",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupAccessPointsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListBackupAccessPointsRequest,
    output: Schemas.ListBackupAccessPointsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupAccessPointsByRecoveryPointOperation = () =>
  ({
    name: "ListBackupAccessPointsByRecoveryPoint",
    method: "POST",
    path: "/backup-access-point/recovery-point/:RecoveryPointArn",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListBackupAccessPointsByRecoveryPointRequest.mapFields(
        FxStruct.pick(["RecoveryPointArn"]),
      ),
      query: Schemas.ListBackupAccessPointsByRecoveryPointRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListBackupAccessPointsByRecoveryPointRequest,
    output: Schemas.ListBackupAccessPointsByRecoveryPointResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupAccessPointsByResourceOperation = () =>
  ({
    name: "ListBackupAccessPointsByResource",
    method: "POST",
    path: "/backup-access-point/resource/:ResourceArn",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListBackupAccessPointsByResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.ListBackupAccessPointsByResourceRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListBackupAccessPointsByResourceRequest,
    output: Schemas.ListBackupAccessPointsByResourceResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupJobSummariesOperation = () =>
  ({
    name: "ListBackupJobSummaries",
    method: "GET",
    path: "/audit/backup-job-summaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupJobSummariesInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.ListBackupJobSummariesInput,
    output: Schemas.ListBackupJobSummariesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupJobsOperation = () =>
  ({
    name: "ListBackupJobs",
    method: "GET",
    path: "/backup-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupJobsInput.mapFields(
        FxStruct.pick([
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
        FxSchema.encodeKeys({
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
    input: Schemas.ListBackupJobsInput,
    output: Schemas.ListBackupJobsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupPlanTemplatesOperation = () =>
  ({
    name: "ListBackupPlanTemplates",
    method: "GET",
    path: "/backup/template/plans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupPlanTemplatesInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListBackupPlanTemplatesInput,
    output: Schemas.ListBackupPlanTemplatesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupPlanVersionsOperation = () =>
  ({
    name: "ListBackupPlanVersions",
    method: "GET",
    path: "/backup/plans/:BackupPlanId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListBackupPlanVersionsInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
      query: Schemas.ListBackupPlanVersionsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListBackupPlanVersionsInput,
    output: Schemas.ListBackupPlanVersionsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupPlansOperation = () =>
  ({
    name: "ListBackupPlans",
    method: "GET",
    path: "/backup/plans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupPlansInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "IncludeDeleted"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          IncludeDeleted: "includeDeleted",
        }),
      ),
    },
    input: Schemas.ListBackupPlansInput,
    output: Schemas.ListBackupPlansResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupSelectionsOperation = () =>
  ({
    name: "ListBackupSelections",
    method: "GET",
    path: "/backup/plans/:BackupPlanId/selections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListBackupSelectionsInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
      query: Schemas.ListBackupSelectionsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListBackupSelectionsInput,
    output: Schemas.ListBackupSelectionsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listBackupVaultsOperation = () =>
  ({
    name: "ListBackupVaults",
    method: "GET",
    path: "/backup-vaults",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListBackupVaultsInput.mapFields(
        FxStruct.pick(["NextToken", "ByShared", "MaxResults", "ByVaultType"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          ByShared: "shared",
          MaxResults: "maxResults",
          ByVaultType: "vaultType",
        }),
      ),
    },
    input: Schemas.ListBackupVaultsInput,
    output: Schemas.ListBackupVaultsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listCopyJobSummariesOperation = () =>
  ({
    name: "ListCopyJobSummaries",
    method: "GET",
    path: "/audit/copy-job-summaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListCopyJobSummariesInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.ListCopyJobSummariesInput,
    output: Schemas.ListCopyJobSummariesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listCopyJobsOperation = () =>
  ({
    name: "ListCopyJobs",
    method: "GET",
    path: "/copy-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListCopyJobsInput.mapFields(
        FxStruct.pick([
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
        FxSchema.encodeKeys({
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
    input: Schemas.ListCopyJobsInput,
    output: Schemas.ListCopyJobsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listFrameworksOperation = () =>
  ({
    name: "ListFrameworks",
    method: "GET",
    path: "/audit/frameworks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListFrameworksInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListFrameworksInput,
    output: Schemas.ListFrameworksResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listIndexedRecoveryPointsOperation = () =>
  ({
    name: "ListIndexedRecoveryPoints",
    method: "GET",
    path: "/indexes/recovery-point",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListIndexedRecoveryPointsInput.mapFields(
        FxStruct.pick([
          "IndexStatus",
          "NextToken",
          "MaxResults",
          "CreatedAfter",
          "SourceResourceArn",
          "ResourceType",
          "CreatedBefore",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListIndexedRecoveryPointsInput,
    output: Schemas.ListIndexedRecoveryPointsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listLegalHoldsOperation = () =>
  ({
    name: "ListLegalHolds",
    method: "GET",
    path: "/legal-holds",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListLegalHoldsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListLegalHoldsInput,
    output: Schemas.ListLegalHoldsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listProtectedResourcesOperation = () =>
  ({
    name: "ListProtectedResources",
    method: "GET",
    path: "/resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListProtectedResourcesInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListProtectedResourcesInput,
    output: Schemas.ListProtectedResourcesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listProtectedResourcesByBackupVaultOperation = () =>
  ({
    name: "ListProtectedResourcesByBackupVault",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListProtectedResourcesByBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      query: Schemas.ListProtectedResourcesByBackupVaultInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "BackupVaultAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          BackupVaultAccountId: "backupVaultAccountId",
        }),
      ),
    },
    input: Schemas.ListProtectedResourcesByBackupVaultInput,
    output: Schemas.ListProtectedResourcesByBackupVaultResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRecoveryPointsByBackupVaultOperation = () =>
  ({
    name: "ListRecoveryPointsByBackupVault",
    method: "GET",
    path: "/backup-vaults/:BackupVaultName/recovery-points",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRecoveryPointsByBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      query: Schemas.ListRecoveryPointsByBackupVaultInput.mapFields(
        FxStruct.pick([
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
        FxSchema.encodeKeys({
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
    input: Schemas.ListRecoveryPointsByBackupVaultInput,
    output: Schemas.ListRecoveryPointsByBackupVaultResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRecoveryPointsByLegalHoldOperation = () =>
  ({
    name: "ListRecoveryPointsByLegalHold",
    method: "GET",
    path: "/legal-holds/:LegalHoldId/recovery-points",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRecoveryPointsByLegalHoldInput.mapFields(
        FxStruct.pick(["LegalHoldId"]),
      ),
      query: Schemas.ListRecoveryPointsByLegalHoldInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListRecoveryPointsByLegalHoldInput,
    output: Schemas.ListRecoveryPointsByLegalHoldResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRecoveryPointsByResourceOperation = () =>
  ({
    name: "ListRecoveryPointsByResource",
    method: "GET",
    path: "/resources/:ResourceArn/recovery-points",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRecoveryPointsByResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.ListRecoveryPointsByResourceInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "ManagedByAWSBackupOnly"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ManagedByAWSBackupOnly: "managedByAWSBackupOnly",
        }),
      ),
    },
    input: Schemas.ListRecoveryPointsByResourceInput,
    output: Schemas.ListRecoveryPointsByResourceResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listReportJobsOperation = () =>
  ({
    name: "ListReportJobs",
    method: "GET",
    path: "/audit/report-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListReportJobsInput.mapFields(
        FxStruct.pick([
          "ByReportPlanName",
          "ByCreationAfter",
          "NextToken",
          "MaxResults",
          "ByStatus",
          "ByCreationBefore",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          ByReportPlanName: "ReportPlanName",
          ByCreationAfter: "CreationAfter",
          ByStatus: "Status",
          ByCreationBefore: "CreationBefore",
        }),
      ),
    },
    input: Schemas.ListReportJobsInput,
    output: Schemas.ListReportJobsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listReportPlansOperation = () =>
  ({
    name: "ListReportPlans",
    method: "GET",
    path: "/audit/report-plans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListReportPlansInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListReportPlansInput,
    output: Schemas.ListReportPlansResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreAccessBackupVaultsOperation = () =>
  ({
    name: "ListRestoreAccessBackupVaults",
    method: "GET",
    path: "/logically-air-gapped-backup-vaults/:BackupVaultName/restore-access-backup-vaults",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRestoreAccessBackupVaultsInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      query: Schemas.ListRestoreAccessBackupVaultsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListRestoreAccessBackupVaultsInput,
    output: Schemas.ListRestoreAccessBackupVaultsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreJobSummariesOperation = () =>
  ({
    name: "ListRestoreJobSummaries",
    method: "GET",
    path: "/audit/restore-job-summaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListRestoreJobSummariesInput.mapFields(
        FxStruct.pick([
          "AggregationPeriod",
          "AccountId",
          "NextToken",
          "State",
          "MaxResults",
          "ResourceType",
        ]),
      ),
    },
    input: Schemas.ListRestoreJobSummariesInput,
    output: Schemas.ListRestoreJobSummariesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreJobsOperation = () =>
  ({
    name: "ListRestoreJobs",
    method: "GET",
    path: "/restore-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListRestoreJobsInput.mapFields(
        FxStruct.pick([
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
        FxSchema.encodeKeys({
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
    input: Schemas.ListRestoreJobsInput,
    output: Schemas.ListRestoreJobsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreJobsByProtectedResourceOperation = () =>
  ({
    name: "ListRestoreJobsByProtectedResource",
    method: "GET",
    path: "/resources/:ResourceArn/restore-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRestoreJobsByProtectedResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.ListRestoreJobsByProtectedResourceInput.mapFields(
        FxStruct.pick([
          "ByRecoveryPointCreationDateAfter",
          "NextToken",
          "MaxResults",
          "ByStatus",
          "ByRecoveryPointCreationDateBefore",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          ByRecoveryPointCreationDateAfter: "recoveryPointCreationDateAfter",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ByStatus: "status",
          ByRecoveryPointCreationDateBefore: "recoveryPointCreationDateBefore",
        }),
      ),
    },
    input: Schemas.ListRestoreJobsByProtectedResourceInput,
    output: Schemas.ListRestoreJobsByProtectedResourceResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreTestingPlansOperation = () =>
  ({
    name: "ListRestoreTestingPlans",
    method: "GET",
    path: "/restore-testing/plans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListRestoreTestingPlansInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListRestoreTestingPlansInput,
    output: Schemas.ListRestoreTestingPlansResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listRestoreTestingSelectionsOperation = () =>
  ({
    name: "ListRestoreTestingSelections",
    method: "GET",
    path: "/restore-testing/plans/:RestoreTestingPlanName/selections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRestoreTestingSelectionsInput.mapFields(
        FxStruct.pick(["RestoreTestingPlanName"]),
      ),
      query: Schemas.ListRestoreTestingSelectionsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas.ListRestoreTestingSelectionsInput,
    output: Schemas.ListRestoreTestingSelectionsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listScanJobSummariesOperation = () =>
  ({
    name: "ListScanJobSummaries",
    method: "GET",
    path: "/audit/scan-job-summaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListScanJobSummariesInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.ListScanJobSummariesInput,
    output: Schemas.ListScanJobSummariesResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listScanJobsOperation = () =>
  ({
    name: "ListScanJobs",
    method: "GET",
    path: "/scan/jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListScanJobsInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.ListScanJobsInput,
    output: Schemas.ListScanJobsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/tags/:ResourceArn",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListTagsInput.mapFields(FxStruct.pick(["ResourceArn"])),
      query: Schemas.ListTagsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListTagsInput,
    output: Schemas.ListTagsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const listTieringConfigurationsOperation = () =>
  ({
    name: "ListTieringConfigurations",
    method: "GET",
    path: "/tiering-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListTieringConfigurationsInput.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListTieringConfigurationsInput,
    output: Schemas.ListTieringConfigurationsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const putBackupVaultAccessPolicyOperation = () =>
  ({
    name: "PutBackupVaultAccessPolicy",
    method: "PUT",
    path: "/backup-vaults/:BackupVaultName/access-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutBackupVaultAccessPolicyInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.PutBackupVaultAccessPolicyInput.mapFields(
        FxStruct.pick(["Policy"]),
      ),
    },
    input: Schemas.PutBackupVaultAccessPolicyInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const putBackupVaultLockConfigurationOperation = () =>
  ({
    name: "PutBackupVaultLockConfiguration",
    method: "PUT",
    path: "/backup-vaults/:BackupVaultName/vault-lock",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutBackupVaultLockConfigurationInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.PutBackupVaultLockConfigurationInput.mapFields(
        FxStruct.pick([
          "ChangeableForDays",
          "MaxRetentionDays",
          "MinRetentionDays",
        ]),
      ),
    },
    input: Schemas.PutBackupVaultLockConfigurationInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const putBackupVaultNotificationsOperation = () =>
  ({
    name: "PutBackupVaultNotifications",
    method: "PUT",
    path: "/backup-vaults/:BackupVaultName/notification-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutBackupVaultNotificationsInput.mapFields(
        FxStruct.pick(["BackupVaultName"]),
      ),
      payload: Schemas.PutBackupVaultNotificationsInput.mapFields(
        FxStruct.pick(["SNSTopicArn", "BackupVaultEvents"]),
      ),
    },
    input: Schemas.PutBackupVaultNotificationsInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const putRestoreValidationResultOperation = () =>
  ({
    name: "PutRestoreValidationResult",
    method: "PUT",
    path: "/restore-jobs/:RestoreJobId/validations",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.PutRestoreValidationResultInput.mapFields(
        FxStruct.pick(["RestoreJobId"]),
      ),
      payload: Schemas.PutRestoreValidationResultInput.mapFields(
        FxStruct.pick(["ValidationStatus", "ValidationStatusMessage"]),
      ),
    },
    input: Schemas.PutRestoreValidationResultInput,
    output: HttpApiSchema.Empty(204),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const revokeRestoreAccessBackupVaultOperation = () =>
  ({
    name: "RevokeRestoreAccessBackupVault",
    method: "DELETE",
    path: "/logically-air-gapped-backup-vaults/:BackupVaultName/restore-access-backup-vaults/:RestoreAccessBackupVaultArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.RevokeRestoreAccessBackupVaultInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RestoreAccessBackupVaultArn"]),
      ),
      query: Schemas.RevokeRestoreAccessBackupVaultInput.mapFields(
        FxStruct.pick(["RequesterComment"]),
      ).pipe(
        FxSchema.encodeKeys({
          RequesterComment: "requesterComment",
        }),
      ),
    },
    input: Schemas.RevokeRestoreAccessBackupVaultInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const startBackupJobOperation = () =>
  ({
    name: "StartBackupJob",
    method: "PUT",
    path: "/backup-jobs",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartBackupJobInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.StartBackupJobInput,
    output: Schemas.StartBackupJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const startCopyJobOperation = () =>
  ({
    name: "StartCopyJob",
    method: "PUT",
    path: "/copy-jobs",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartCopyJobInput.mapFields(
        FxStruct.pick([
          "IdempotencyToken",
          "Lifecycle",
          "RecoveryPointArn",
          "IamRoleArn",
          "SourceBackupVaultName",
          "DestinationBackupVaultArn",
        ]),
      ),
    },
    input: Schemas.StartCopyJobInput,
    output: Schemas.StartCopyJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const startReportJobOperation = () =>
  ({
    name: "StartReportJob",
    method: "POST",
    path: "/audit/report-jobs/:ReportPlanName",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StartReportJobInput.mapFields(
        FxStruct.pick(["ReportPlanName"]),
      ),
      payload: Schemas.StartReportJobInput.mapFields(
        FxStruct.pick(["IdempotencyToken"]),
      ),
    },
    input: Schemas.StartReportJobInput,
    output: Schemas.StartReportJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const startRestoreJobOperation = () =>
  ({
    name: "StartRestoreJob",
    method: "PUT",
    path: "/restore-jobs",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartRestoreJobInput.mapFields(
        FxStruct.pick([
          "IdempotencyToken",
          "RecoveryPointArn",
          "Metadata",
          "CopySourceTagsToRestoredResource",
          "ResourceType",
          "IamRoleArn",
        ]),
      ),
    },
    input: Schemas.StartRestoreJobInput,
    output: Schemas.StartRestoreJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const startScanJobOperation = () =>
  ({
    name: "StartScanJob",
    method: "PUT",
    path: "/scan/job",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.StartScanJobInput.mapFields(
        FxStruct.pick([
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
    input: Schemas.StartScanJobInput,
    output: Schemas.StartScanJobResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const stopBackupJobOperation = () =>
  ({
    name: "StopBackupJob",
    method: "POST",
    path: "/backup-jobs/:BackupJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StopBackupJobInput.mapFields(
        FxStruct.pick(["BackupJobId"]),
      ),
    },
    input: Schemas.StopBackupJobInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.TagResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.TagResourceInput.mapFields(FxStruct.pick(["Tags"])),
    },
    input: Schemas.TagResourceInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untag/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UntagResourceInput.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.UntagResourceInput.mapFields(
        FxStruct.pick(["TagKeyList"]),
      ),
    },
    input: Schemas.UntagResourceInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateBackupPlanOperation = () =>
  ({
    name: "UpdateBackupPlan",
    method: "POST",
    path: "/backup/plans/:BackupPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateBackupPlanInput.mapFields(
        FxStruct.pick(["BackupPlanId"]),
      ),
      payload: Schemas.UpdateBackupPlanInput.mapFields(
        FxStruct.pick(["BackupPlan"]),
      ),
    },
    input: Schemas.UpdateBackupPlanInput,
    output: Schemas.UpdateBackupPlanResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateFrameworkOperation = () =>
  ({
    name: "UpdateFramework",
    method: "PUT",
    path: "/audit/frameworks/:FrameworkName",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFrameworkInput.mapFields(
        FxStruct.pick(["FrameworkName"]),
      ),
      payload: Schemas.UpdateFrameworkInput.mapFields(
        FxStruct.pick([
          "IdempotencyToken",
          "FrameworkControls",
          "FrameworkDescription",
        ]),
      ),
    },
    input: Schemas.UpdateFrameworkInput,
    output: Schemas.UpdateFrameworkResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateGlobalSettingsOperation = () =>
  ({
    name: "UpdateGlobalSettings",
    method: "PUT",
    path: "/global-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.UpdateGlobalSettingsInput.mapFields(
        FxStruct.pick(["GlobalSettings"]),
      ),
    },
    input: Schemas.UpdateGlobalSettingsInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateRecoveryPointIndexSettingsOperation = () =>
  ({
    name: "UpdateRecoveryPointIndexSettings",
    method: "POST",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn/index",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRecoveryPointIndexSettingsInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
      payload: Schemas.UpdateRecoveryPointIndexSettingsInput.mapFields(
        FxStruct.pick(["Index", "IamRoleArn"]),
      ),
    },
    input: Schemas.UpdateRecoveryPointIndexSettingsInput,
    output: Schemas.UpdateRecoveryPointIndexSettingsResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateRecoveryPointLifecycleOperation = () =>
  ({
    name: "UpdateRecoveryPointLifecycle",
    method: "POST",
    path: "/backup-vaults/:BackupVaultName/recovery-points/:RecoveryPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRecoveryPointLifecycleInput.mapFields(
        FxStruct.pick(["BackupVaultName", "RecoveryPointArn"]),
      ),
      payload: Schemas.UpdateRecoveryPointLifecycleInput.mapFields(
        FxStruct.pick(["Lifecycle"]),
      ),
    },
    input: Schemas.UpdateRecoveryPointLifecycleInput,
    output: Schemas.UpdateRecoveryPointLifecycleResponseContent,
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorInvalidRequestException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateRegionSettingsOperation = () =>
  ({
    name: "UpdateRegionSettings",
    method: "PUT",
    path: "/account-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.UpdateRegionSettingsInput.mapFields(
        FxStruct.pick([
          "ResourceTypeOptInPreference",
          "ResourceTypeManagementPreference",
        ]),
      ),
    },
    input: Schemas.UpdateRegionSettingsInput,
    output: HttpApiSchema.Empty(200),
    errors: [
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateReportPlanOperation = () =>
  ({
    name: "UpdateReportPlan",
    method: "PUT",
    path: "/audit/report-plans/:ReportPlanName",
    idempotencyTokens: ["IdempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateReportPlanInput.mapFields(
        FxStruct.pick(["ReportPlanName"]),
      ),
      payload: Schemas.UpdateReportPlanInput.mapFields(
        FxStruct.pick([
          "ReportSetting",
          "IdempotencyToken",
          "ReportPlanDescription",
          "ReportDeliveryChannel",
        ]),
      ),
    },
    input: Schemas.UpdateReportPlanInput,
    output: Schemas.UpdateReportPlanResponseContent,
    errors: [
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateRestoreTestingPlanOperation = () =>
  ({
    name: "UpdateRestoreTestingPlan",
    method: "PUT",
    path: "/restore-testing/plans/:RestoreTestingPlanName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRestoreTestingPlanInput.mapFields(
        FxStruct.pick(["RestoreTestingPlanName"]),
      ),
      payload: Schemas.UpdateRestoreTestingPlanInput.mapFields(
        FxStruct.pick(["RestoreTestingPlan"]),
      ),
    },
    input: Schemas.UpdateRestoreTestingPlanInput,
    output: Schemas.UpdateRestoreTestingPlanResponseContent,
    errors: [
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateRestoreTestingSelectionOperation = () =>
  ({
    name: "UpdateRestoreTestingSelection",
    method: "PUT",
    path: "/restore-testing/plans/:RestoreTestingPlanName/selections/:RestoreTestingSelectionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRestoreTestingSelectionInput.mapFields(
        FxStruct.pick([
          "RestoreTestingSelectionName",
          "RestoreTestingPlanName",
        ]),
      ),
      payload: Schemas.UpdateRestoreTestingSelectionInput.mapFields(
        FxStruct.pick(["RestoreTestingSelection"]),
      ),
    },
    input: Schemas.UpdateRestoreTestingSelectionInput,
    output: Schemas.UpdateRestoreTestingSelectionResponseContent,
    errors: [
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

const updateTieringConfigurationOperation = () =>
  ({
    name: "UpdateTieringConfiguration",
    method: "PUT",
    path: "/tiering-configurations/:TieringConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateTieringConfigurationInput.mapFields(
        FxStruct.pick(["TieringConfigurationName"]),
      ),
      payload: Schemas.UpdateTieringConfigurationInput.mapFields(
        FxStruct.pick(["TieringConfiguration"]),
      ),
    },
    input: Schemas.UpdateTieringConfigurationInput,
    output: Schemas.UpdateTieringConfigurationResponseContent,
    errors: [
      backupErrorAlreadyExistsException,
      backupErrorConflictException,
      backupErrorInvalidParameterValueException,
      backupErrorLimitExceededException,
      backupErrorMissingParameterValueException,
      backupErrorResourceNotFoundException,
      backupErrorServiceUnavailableException,
    ],
  }) as const;

/** Associates an MPA approval team with a backup vault. Success means AWS accepted the request. */
export const makeAssociateBackupVaultMpaApprovalTeam = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      associateBackupVaultMpaApprovalTeamOperation(),
    ),
  );

/** Removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions. Success means AWS accepted the request. */
export const makeCancelLegalHold = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(cancelLegalHoldOperation()),
  );

/** Creates a backup access point for an Amazon S3 recovery point. A backup access point provides on-demand, read-only access to the backup data in a recovery point through an Amazon S3 access point, without initiating a restore. */
export const makeCreateBackupAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createBackupAccessPointOperation()),
  );

/** Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources. */
export const makeCreateBackupPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createBackupPlanOperation()),
  );

/** Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see Assigning resources programmatically. */
export const makeCreateBackupSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createBackupSelectionOperation()),
  );

/** Creates a logical container where backups are stored. A CreateBackupVault request includes a name, optionally one or more resource tags, an encryption key, and a request ID. */
export const makeCreateBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createBackupVaultOperation()),
  );

/** Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance. */
export const makeCreateFramework = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createFrameworkOperation()),
  );

/** Creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point. */
export const makeCreateLegalHold = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createLegalHoldOperation()),
  );

/** Creates a logical container to where backups may be copied. */
export const makeCreateLogicallyAirGappedBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      createLogicallyAirGappedBackupVaultOperation(),
    ),
  );

/** Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it. */
export const makeCreateReportPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createReportPlanOperation()),
  );

/** Creates a restore access backup vault that provides temporary access to recovery points in a logically air-gapped backup vault, subject to MPA approval. */
export const makeCreateRestoreAccessBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createRestoreAccessBackupVaultOperation()),
  );

/** Creates a restore testing plan. */
export const makeCreateRestoreTestingPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createRestoreTestingPlanOperation()),
  );

/** This request can be sent after CreateRestoreTestingPlan request returns successfully. This is the second part of creating a resource testing plan, and it must be completed sequentially. */
export const makeCreateRestoreTestingSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createRestoreTestingSelectionOperation()),
  );

/** Creates a tiering configuration. */
export const makeCreateTieringConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(createTieringConfigurationOperation()),
  );

/** Deletes a backup access point. This deletes the underlying Amazon S3 access point and, if no other backup access points remain for the recovery point, resumes lifecycle transitions for that recovery point. Success means AWS accepted the request. */
export const makeDeleteBackupAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupAccessPointOperation()),
  );

/** Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist. */
export const makeDeleteBackupPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupPlanOperation()),
  );

/** Deletes the resource selection associated with a backup plan that is specified by the SelectionId. Success means AWS accepted the request. */
export const makeDeleteBackupSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupSelectionOperation()),
  );

/** Deletes the backup vault identified by its name. A vault can be deleted only if it is empty. Success means AWS accepted the request. */
export const makeDeleteBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupVaultOperation()),
  );

/** Deletes the policy document that manages permissions on a backup vault. Success means AWS accepted the request. */
export const makeDeleteBackupVaultAccessPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupVaultAccessPolicyOperation()),
  );

/** Deletes Backup Vault Lock from a backup vault specified by a backup vault name. Success means AWS accepted the request. */
export const makeDeleteBackupVaultLockConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      deleteBackupVaultLockConfigurationOperation(),
    ),
  );

/** Deletes event notifications for the specified backup vault. Success means AWS accepted the request. */
export const makeDeleteBackupVaultNotifications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteBackupVaultNotificationsOperation()),
  );

/** Deletes the framework specified by a framework name. Success means AWS accepted the request. */
export const makeDeleteFramework = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteFrameworkOperation()),
  );

/** Deletes the recovery point specified by a recovery point ID. Success means AWS accepted the request. */
export const makeDeleteRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteRecoveryPointOperation()),
  );

/** Deletes the report plan specified by a report plan name. Success means AWS accepted the request. */
export const makeDeleteReportPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteReportPlanOperation()),
  );

/** This request deletes the specified restore testing plan. Success means AWS accepted the request. */
export const makeDeleteRestoreTestingPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteRestoreTestingPlanOperation()),
  );

/** Input the Restore Testing Plan name and Restore Testing Selection name. Success means AWS accepted the request. */
export const makeDeleteRestoreTestingSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteRestoreTestingSelectionOperation()),
  );

/** Deletes the tiering configuration specified by a tiering configuration name. Success means AWS accepted the request. */
export const makeDeleteTieringConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(deleteTieringConfigurationOperation()),
  );

/** Returns metadata about a backup access point, including its status and the details of the underlying Amazon S3 access point. */
export const makeDescribeBackupAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeBackupAccessPointOperation()),
  );

/** Returns backup job details for the specified BackupJobId. */
export const makeDescribeBackupJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeBackupJobOperation()),
  );

/** Returns metadata about a backup vault specified by its name. */
export const makeDescribeBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeBackupVaultOperation()),
  );

/** Returns metadata associated with creating a copy of a resource. */
export const makeDescribeCopyJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeCopyJobOperation()),
  );

/** Returns the framework details for the specified FrameworkName. */
export const makeDescribeFramework = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeFrameworkOperation()),
  );

/** Describes whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not a member of an Organizations organization. Example: describe-global-settings --region us-west-2 */
export const makeDescribeGlobalSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeGlobalSettingsOperation()),
  );

/** Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource. */
export const makeDescribeProtectedResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeProtectedResourceOperation()),
  );

/** Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle. */
export const makeDescribeRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeRecoveryPointOperation()),
  );

/** Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. */
export const makeDescribeRegionSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeRegionSettingsOperation()),
  );

/** Returns the details associated with creating a report as specified by its ReportJobId. */
export const makeDescribeReportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeReportJobOperation()),
  );

/** Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region. */
export const makeDescribeReportPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeReportPlanOperation()),
  );

/** Returns metadata associated with a restore job that is specified by a job ID. */
export const makeDescribeRestoreJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeRestoreJobOperation()),
  );

/** Returns scan job details for the specified ScanJobID. */
export const makeDescribeScanJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(describeScanJobOperation()),
  );

/** Removes the association between an MPA approval team and a backup vault, disabling the MPA approval workflow for restore operations. Success means AWS accepted the request. */
export const makeDisassociateBackupVaultMpaApprovalTeam = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      disassociateBackupVaultMpaApprovalTeamOperation(),
    ),
  );

/** Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan. Success means AWS accepted the request. */
export const makeDisassociateRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(disassociateRecoveryPointOperation()),
  );

/** This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point. Success means AWS accepted the request. */
export const makeDisassociateRecoveryPointFromParent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      disassociateRecoveryPointFromParentOperation(),
    ),
  );

/** Returns the backup plan that is specified by the plan ID as a backup template. */
export const makeExportBackupPlanTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(exportBackupPlanTemplateOperation()),
  );

/** Returns BackupPlan details for the specified BackupPlanId. The details are the body of a backup plan in JSON format, in addition to plan metadata. */
export const makeGetBackupPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupPlanOperation()),
  );

/** Returns a valid JSON document specifying a backup plan or an error. */
export const makeGetBackupPlanFromJSON = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupPlanFromJSONOperation()),
  );

/** Returns the template specified by its templateId as a backup plan. */
export const makeGetBackupPlanFromTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupPlanFromTemplateOperation()),
  );

/** Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan. */
export const makeGetBackupSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupSelectionOperation()),
  );

/** Returns the access policy document that is associated with the named backup vault. */
export const makeGetBackupVaultAccessPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupVaultAccessPolicyOperation()),
  );

/** Returns event notifications for the specified backup vault. */
export const makeGetBackupVaultNotifications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getBackupVaultNotificationsOperation()),
  );

/** This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata. */
export const makeGetLegalHold = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getLegalHoldOperation()),
  );

/** Returns the malware scan results for a specified point in time within a continuous (point-in-time recovery) backup. */
export const makeGetPITRMalwareScanResults = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getPITRMalwareScanResultsOperation()),
  );

/** This operation returns the metadata and details specific to the backup index associated with the specified recovery point. */
export const makeGetRecoveryPointIndexDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getRecoveryPointIndexDetailsOperation()),
  );

/** Returns a set of metadata key-value pairs that were used to create the backup. */
export const makeGetRecoveryPointRestoreMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      getRecoveryPointRestoreMetadataOperation(),
    ),
  );

/** This request returns the metadata for the specified restore job. */
export const makeGetRestoreJobMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getRestoreJobMetadataOperation()),
  );

/** This request returns the minimal required set of metadata needed to start a restore job with secure default settings. BackupVaultName and RecoveryPointArn are required parameters. BackupVaultAccountId is an optional parameter. */
export const makeGetRestoreTestingInferredMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      getRestoreTestingInferredMetadataOperation(),
    ),
  );

/** Returns RestoreTestingPlan details for the specified RestoreTestingPlanName. The details are the body of a restore testing plan in JSON format, in addition to plan metadata. */
export const makeGetRestoreTestingPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getRestoreTestingPlanOperation()),
  );

/** Returns RestoreTestingSelection, which displays resources and elements of the restore testing plan. */
export const makeGetRestoreTestingSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getRestoreTestingSelectionOperation()),
  );

/** Returns the Amazon Web Services resource types supported by Backup. */
export const makeGetSupportedResourceTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getSupportedResourceTypesOperation()),
  );

/** Returns TieringConfiguration details for the specified TieringConfigurationName. The details are the body of a tiering configuration in JSON format, in addition to configuration metadata. */
export const makeGetTieringConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(getTieringConfigurationOperation()),
  );

/** Returns a list of the backup access points in your account and Region. This call returns one page. Use listBackupAccessPointsPages to read subsequent pages. */
export const makeListBackupAccessPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupAccessPointsOperation()),
  );

/** Returns the backup access points associated with the specified recovery point. This call returns one page. Use listBackupAccessPointsByRecoveryPointPages to read subsequent pages. */
export const makeListBackupAccessPointsByRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      listBackupAccessPointsByRecoveryPointOperation(),
    ),
  );

/** Returns the backup access points associated with the specified resource, such as an Amazon S3 bucket. This call returns one page. Use listBackupAccessPointsByResourcePages to read subsequent pages. */
export const makeListBackupAccessPointsByResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      listBackupAccessPointsByResourceOperation(),
    ),
  );

/** This is a request for a summary of backup jobs created or running within the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listBackupJobSummariesPages to read subsequent pages. */
export const makeListBackupJobSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupJobSummariesOperation()),
  );

/** Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these monitoring tools. This call returns one page. Use listBackupJobsPages to read subsequent pages. */
export const makeListBackupJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupJobsOperation()),
  );

/** Lists the backup plan templates. This call returns one page. Use listBackupPlanTemplatesPages to read subsequent pages. */
export const makeListBackupPlanTemplates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupPlanTemplatesOperation()),
  );

/** Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs. This call returns one page. Use listBackupPlanVersionsPages to read subsequent pages. */
export const makeListBackupPlanVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupPlanVersionsOperation()),
  );

/** Lists the active backup plans for the account. This call returns one page. Use listBackupPlansPages to read subsequent pages. */
export const makeListBackupPlans = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupPlansOperation()),
  );

/** Returns an array containing metadata of the resources associated with the target backup plan. This call returns one page. Use listBackupSelectionsPages to read subsequent pages. */
export const makeListBackupSelections = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupSelectionsOperation()),
  );

/** Returns a list of recovery point storage containers along with information about them. This call returns one page. Use listBackupVaultsPages to read subsequent pages. */
export const makeListBackupVaults = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listBackupVaultsOperation()),
  );

/** This request obtains a list of copy jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listCopyJobSummariesPages to read subsequent pages. */
export const makeListCopyJobSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listCopyJobSummariesOperation()),
  );

/** Returns metadata about your copy jobs. This call returns one page. Use listCopyJobsPages to read subsequent pages. */
export const makeListCopyJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listCopyJobsOperation()),
  );

/** Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listFrameworksPages to read subsequent pages. */
export const makeListFrameworks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listFrameworksOperation()),
  );

/** This operation returns a list of recovery points that have an associated index, belonging to the specified account. This call returns one page. Use listIndexedRecoveryPointsPages to read subsequent pages. */
export const makeListIndexedRecoveryPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listIndexedRecoveryPointsOperation()),
  );

/** This action returns metadata about active and previous legal holds. This call returns one page. Use listLegalHoldsPages to read subsequent pages. */
export const makeListLegalHolds = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listLegalHoldsOperation()),
  );

/** Returns an array of resources with recovery points created by Backup (regardless of the recovery point's status), including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type. This call returns one page. Use listProtectedResourcesPages to read subsequent pages. */
export const makeListProtectedResources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listProtectedResourcesOperation()),
  );

/** This request lists the protected resources corresponding to each backup vault. This call returns one page. Use listProtectedResourcesByBackupVaultPages to read subsequent pages. */
export const makeListProtectedResourcesByBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      listProtectedResourcesByBackupVaultOperation(),
    ),
  );

/** Returns detailed information about the recovery points stored in a backup vault. This call returns one page. Use listRecoveryPointsByBackupVaultPages to read subsequent pages. */
export const makeListRecoveryPointsByBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      listRecoveryPointsByBackupVaultOperation(),
    ),
  );

/** This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold. This call returns one page. Use listRecoveryPointsByLegalHoldPages to read subsequent pages. */
export const makeListRecoveryPointsByLegalHold = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRecoveryPointsByLegalHoldOperation()),
  );

/** The information about the recovery points of the type specified by a resource Amazon Resource Name (ARN). This call returns one page. Use listRecoveryPointsByResourcePages to read subsequent pages. */
export const makeListRecoveryPointsByResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRecoveryPointsByResourceOperation()),
  );

/** Returns details about your report jobs. This call returns one page. Use listReportJobsPages to read subsequent pages. */
export const makeListReportJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listReportJobsOperation()),
  );

/** Returns a list of your report plans. For detailed information about a single report plan, use DescribeReportPlan. This call returns one page. Use listReportPlansPages to read subsequent pages. */
export const makeListReportPlans = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listReportPlansOperation()),
  );

/** Returns a list of restore access backup vaults associated with a specified backup vault. This call returns one page. Use listRestoreAccessBackupVaultsPages to read subsequent pages. */
export const makeListRestoreAccessBackupVaults = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRestoreAccessBackupVaultsOperation()),
  );

/** This request obtains a summary of restore jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listRestoreJobSummariesPages to read subsequent pages. */
export const makeListRestoreJobSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRestoreJobSummariesOperation()),
  );

/** Returns a list of jobs that Backup initiated to restore a saved resource, including details about the recovery process. This call returns one page. Use listRestoreJobsPages to read subsequent pages. */
export const makeListRestoreJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRestoreJobsOperation()),
  );

/** This returns restore jobs that contain the specified protected resource. This call returns one page. Use listRestoreJobsByProtectedResourcePages to read subsequent pages. */
export const makeListRestoreJobsByProtectedResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      listRestoreJobsByProtectedResourceOperation(),
    ),
  );

/** Returns a list of restore testing plans. This call returns one page. Use listRestoreTestingPlansPages to read subsequent pages. */
export const makeListRestoreTestingPlans = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRestoreTestingPlansOperation()),
  );

/** Returns a list of restore testing selections. Can be filtered by MaxResults and RestoreTestingPlanName. This call returns one page. Use listRestoreTestingSelectionsPages to read subsequent pages. */
export const makeListRestoreTestingSelections = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listRestoreTestingSelectionsOperation()),
  );

/** This is a request for a summary of scan jobs created or running within the most recent 14 days. This call returns one page. Use listScanJobSummariesPages to read subsequent pages. */
export const makeListScanJobSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listScanJobSummariesOperation()),
  );

/** Returns a list of existing scan jobs for an authenticated account for the last 30 days. This call returns one page. Use listScanJobsPages to read subsequent pages. */
export const makeListScanJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listScanJobsOperation()),
  );

/** Returns the tags assigned to the resource, such as a target recovery point, backup plan, or backup vault. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listTagsOperation()),
  );

/** Returns a list of tiering configurations. This call returns one page. Use listTieringConfigurationsPages to read subsequent pages. */
export const makeListTieringConfigurations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(listTieringConfigurationsOperation()),
  );

/** Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format. Success means AWS accepted the request. */
export const makePutBackupVaultAccessPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(putBackupVaultAccessPolicyOperation()),
  );

/** Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault. Success means AWS accepted the request. */
export const makePutBackupVaultLockConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      putBackupVaultLockConfigurationOperation(),
    ),
  );

/** Turns on notifications on a backup vault for the specified topic and events. Success means AWS accepted the request. */
export const makePutBackupVaultNotifications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(putBackupVaultNotificationsOperation()),
  );

/** This request allows you to send your independent self-run restore test validation results. RestoreJobId and ValidationStatus are required. Optionally, you can input a ValidationStatusMessage. Success means AWS accepted the request. */
export const makePutRestoreValidationResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(putRestoreValidationResultOperation()),
  );

/** Revokes access to a restore access backup vault, removing the ability to restore from its recovery points and permanently deleting the vault. Success means AWS accepted the request. */
export const makeRevokeRestoreAccessBackupVault = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(revokeRestoreAccessBackupVaultOperation()),
  );

/** Starts an on-demand backup job for the specified resource. */
export const makeStartBackupJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(startBackupJobOperation()),
  );

/** Starts a job to create a one-time copy of the specified resource. */
export const makeStartCopyJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(startCopyJobOperation()),
  );

/** Starts an on-demand report job for the specified report plan. */
export const makeStartReportJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(startReportJobOperation()),
  );

/** Recovers the saved resource identified by an Amazon Resource Name (ARN). */
export const makeStartRestoreJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(startRestoreJobOperation()),
  );

/** Starts scanning jobs for specific resources. */
export const makeStartScanJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(startScanJobOperation()),
  );

/** Attempts to cancel a job to create a one-time backup of a resource. Success means AWS accepted the request. */
export const makeStopBackupJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(stopBackupJobOperation()),
  );

/** Assigns a set of key-value pairs to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(tagResourceOperation()),
  );

/** Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN) Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(untagResourceOperation()),
  );

/** Updates the specified backup plan. The new version is uniquely identified by its ID. */
export const makeUpdateBackupPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateBackupPlanOperation()),
  );

/** Updates the specified framework. */
export const makeUpdateFramework = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateFrameworkOperation()),
  );

/** Updates whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not an Organizations management account. Use the DescribeGlobalSettings API to determine the current settings. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateGlobalSettingsOperation()),
  );

/** This operation updates the settings of a recovery point index. */
export const makeUpdateRecoveryPointIndexSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(
      updateRecoveryPointIndexSettingsOperation(),
    ),
  );

/** Sets the transition lifecycle of a recovery point. */
export const makeUpdateRecoveryPointLifecycle = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateRecoveryPointLifecycleOperation()),
  );

/** Updates the current service opt-in settings for the Region. Success means AWS accepted the request. */
export const makeUpdateRegionSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateRegionSettingsOperation()),
  );

/** Updates the specified report plan. */
export const makeUpdateReportPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateReportPlanOperation()),
  );

/** This request will send changes to your specified restore testing plan. RestoreTestingPlanName cannot be updated after it is created. */
export const makeUpdateRestoreTestingPlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateRestoreTestingPlanOperation()),
  );

/** Updates the specified restore testing selection. */
export const makeUpdateRestoreTestingSelection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateRestoreTestingSelectionOperation()),
  );

/** This request will send changes to your specified tiering configuration. TieringConfigurationName cannot be updated after it is created. */
export const makeUpdateTieringConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(backupService)(updateTieringConfigurationOperation()),
  );

/** The makeBackupClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBackupClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(backupService);
    const bindOperationPages = aws.bindOperationPages(backupService);
    const listBackupAccessPointsOperationDefinition =
      listBackupAccessPointsOperation();
    const listBackupAccessPointsByRecoveryPointOperationDefinition =
      listBackupAccessPointsByRecoveryPointOperation();
    const listBackupAccessPointsByResourceOperationDefinition =
      listBackupAccessPointsByResourceOperation();
    const listBackupJobSummariesOperationDefinition =
      listBackupJobSummariesOperation();
    const listBackupJobsOperationDefinition = listBackupJobsOperation();
    const listBackupPlanTemplatesOperationDefinition =
      listBackupPlanTemplatesOperation();
    const listBackupPlanVersionsOperationDefinition =
      listBackupPlanVersionsOperation();
    const listBackupPlansOperationDefinition = listBackupPlansOperation();
    const listBackupSelectionsOperationDefinition =
      listBackupSelectionsOperation();
    const listBackupVaultsOperationDefinition = listBackupVaultsOperation();
    const listCopyJobSummariesOperationDefinition =
      listCopyJobSummariesOperation();
    const listCopyJobsOperationDefinition = listCopyJobsOperation();
    const listFrameworksOperationDefinition = listFrameworksOperation();
    const listIndexedRecoveryPointsOperationDefinition =
      listIndexedRecoveryPointsOperation();
    const listLegalHoldsOperationDefinition = listLegalHoldsOperation();
    const listProtectedResourcesOperationDefinition =
      listProtectedResourcesOperation();
    const listProtectedResourcesByBackupVaultOperationDefinition =
      listProtectedResourcesByBackupVaultOperation();
    const listRecoveryPointsByBackupVaultOperationDefinition =
      listRecoveryPointsByBackupVaultOperation();
    const listRecoveryPointsByLegalHoldOperationDefinition =
      listRecoveryPointsByLegalHoldOperation();
    const listRecoveryPointsByResourceOperationDefinition =
      listRecoveryPointsByResourceOperation();
    const listReportJobsOperationDefinition = listReportJobsOperation();
    const listReportPlansOperationDefinition = listReportPlansOperation();
    const listRestoreAccessBackupVaultsOperationDefinition =
      listRestoreAccessBackupVaultsOperation();
    const listRestoreJobSummariesOperationDefinition =
      listRestoreJobSummariesOperation();
    const listRestoreJobsOperationDefinition = listRestoreJobsOperation();
    const listRestoreJobsByProtectedResourceOperationDefinition =
      listRestoreJobsByProtectedResourceOperation();
    const listRestoreTestingPlansOperationDefinition =
      listRestoreTestingPlansOperation();
    const listRestoreTestingSelectionsOperationDefinition =
      listRestoreTestingSelectionsOperation();
    const listScanJobSummariesOperationDefinition =
      listScanJobSummariesOperation();
    const listScanJobsOperationDefinition = listScanJobsOperation();
    const listTagsOperationDefinition = listTagsOperation();
    const listTieringConfigurationsOperationDefinition =
      listTieringConfigurationsOperation();
    return {
      /** Associates an MPA approval team with a backup vault. Success means AWS accepted the request. */
      associateBackupVaultMpaApprovalTeam: bindOperation(
        associateBackupVaultMpaApprovalTeamOperation(),
      ),
      /** Removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions. Success means AWS accepted the request. */
      cancelLegalHold: bindOperation(cancelLegalHoldOperation()),
      /** Creates a backup access point for an Amazon S3 recovery point. A backup access point provides on-demand, read-only access to the backup data in a recovery point through an Amazon S3 access point, without initiating a restore. */
      createBackupAccessPoint: bindOperation(
        createBackupAccessPointOperation(),
      ),
      /** Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources. */
      createBackupPlan: bindOperation(createBackupPlanOperation()),
      /** Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see Assigning resources programmatically. */
      createBackupSelection: bindOperation(createBackupSelectionOperation()),
      /** Creates a logical container where backups are stored. A CreateBackupVault request includes a name, optionally one or more resource tags, an encryption key, and a request ID. */
      createBackupVault: bindOperation(createBackupVaultOperation()),
      /** Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance. */
      createFramework: bindOperation(createFrameworkOperation()),
      /** Creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point. */
      createLegalHold: bindOperation(createLegalHoldOperation()),
      /** Creates a logical container to where backups may be copied. */
      createLogicallyAirGappedBackupVault: bindOperation(
        createLogicallyAirGappedBackupVaultOperation(),
      ),
      /** Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it. */
      createReportPlan: bindOperation(createReportPlanOperation()),
      /** Creates a restore access backup vault that provides temporary access to recovery points in a logically air-gapped backup vault, subject to MPA approval. */
      createRestoreAccessBackupVault: bindOperation(
        createRestoreAccessBackupVaultOperation(),
      ),
      /** Creates a restore testing plan. */
      createRestoreTestingPlan: bindOperation(
        createRestoreTestingPlanOperation(),
      ),
      /** This request can be sent after CreateRestoreTestingPlan request returns successfully. This is the second part of creating a resource testing plan, and it must be completed sequentially. */
      createRestoreTestingSelection: bindOperation(
        createRestoreTestingSelectionOperation(),
      ),
      /** Creates a tiering configuration. */
      createTieringConfiguration: bindOperation(
        createTieringConfigurationOperation(),
      ),
      /** Deletes a backup access point. This deletes the underlying Amazon S3 access point and, if no other backup access points remain for the recovery point, resumes lifecycle transitions for that recovery point. Success means AWS accepted the request. */
      deleteBackupAccessPoint: bindOperation(
        deleteBackupAccessPointOperation(),
      ),
      /** Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist. */
      deleteBackupPlan: bindOperation(deleteBackupPlanOperation()),
      /** Deletes the resource selection associated with a backup plan that is specified by the SelectionId. Success means AWS accepted the request. */
      deleteBackupSelection: bindOperation(deleteBackupSelectionOperation()),
      /** Deletes the backup vault identified by its name. A vault can be deleted only if it is empty. Success means AWS accepted the request. */
      deleteBackupVault: bindOperation(deleteBackupVaultOperation()),
      /** Deletes the policy document that manages permissions on a backup vault. Success means AWS accepted the request. */
      deleteBackupVaultAccessPolicy: bindOperation(
        deleteBackupVaultAccessPolicyOperation(),
      ),
      /** Deletes Backup Vault Lock from a backup vault specified by a backup vault name. Success means AWS accepted the request. */
      deleteBackupVaultLockConfiguration: bindOperation(
        deleteBackupVaultLockConfigurationOperation(),
      ),
      /** Deletes event notifications for the specified backup vault. Success means AWS accepted the request. */
      deleteBackupVaultNotifications: bindOperation(
        deleteBackupVaultNotificationsOperation(),
      ),
      /** Deletes the framework specified by a framework name. Success means AWS accepted the request. */
      deleteFramework: bindOperation(deleteFrameworkOperation()),
      /** Deletes the recovery point specified by a recovery point ID. Success means AWS accepted the request. */
      deleteRecoveryPoint: bindOperation(deleteRecoveryPointOperation()),
      /** Deletes the report plan specified by a report plan name. Success means AWS accepted the request. */
      deleteReportPlan: bindOperation(deleteReportPlanOperation()),
      /** This request deletes the specified restore testing plan. Success means AWS accepted the request. */
      deleteRestoreTestingPlan: bindOperation(
        deleteRestoreTestingPlanOperation(),
      ),
      /** Input the Restore Testing Plan name and Restore Testing Selection name. Success means AWS accepted the request. */
      deleteRestoreTestingSelection: bindOperation(
        deleteRestoreTestingSelectionOperation(),
      ),
      /** Deletes the tiering configuration specified by a tiering configuration name. Success means AWS accepted the request. */
      deleteTieringConfiguration: bindOperation(
        deleteTieringConfigurationOperation(),
      ),
      /** Returns metadata about a backup access point, including its status and the details of the underlying Amazon S3 access point. */
      describeBackupAccessPoint: bindOperation(
        describeBackupAccessPointOperation(),
      ),
      /** Returns backup job details for the specified BackupJobId. */
      describeBackupJob: bindOperation(describeBackupJobOperation()),
      /** Returns metadata about a backup vault specified by its name. */
      describeBackupVault: bindOperation(describeBackupVaultOperation()),
      /** Returns metadata associated with creating a copy of a resource. */
      describeCopyJob: bindOperation(describeCopyJobOperation()),
      /** Returns the framework details for the specified FrameworkName. */
      describeFramework: bindOperation(describeFrameworkOperation()),
      /** Describes whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not a member of an Organizations organization. Example: describe-global-settings --region us-west-2 */
      describeGlobalSettings: bindOperation(describeGlobalSettingsOperation()),
      /** Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource. */
      describeProtectedResource: bindOperation(
        describeProtectedResourceOperation(),
      ),
      /** Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle. */
      describeRecoveryPoint: bindOperation(describeRecoveryPointOperation()),
      /** Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. */
      describeRegionSettings: bindOperation(describeRegionSettingsOperation()),
      /** Returns the details associated with creating a report as specified by its ReportJobId. */
      describeReportJob: bindOperation(describeReportJobOperation()),
      /** Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region. */
      describeReportPlan: bindOperation(describeReportPlanOperation()),
      /** Returns metadata associated with a restore job that is specified by a job ID. */
      describeRestoreJob: bindOperation(describeRestoreJobOperation()),
      /** Returns scan job details for the specified ScanJobID. */
      describeScanJob: bindOperation(describeScanJobOperation()),
      /** Removes the association between an MPA approval team and a backup vault, disabling the MPA approval workflow for restore operations. Success means AWS accepted the request. */
      disassociateBackupVaultMpaApprovalTeam: bindOperation(
        disassociateBackupVaultMpaApprovalTeamOperation(),
      ),
      /** Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan. Success means AWS accepted the request. */
      disassociateRecoveryPoint: bindOperation(
        disassociateRecoveryPointOperation(),
      ),
      /** This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point. Success means AWS accepted the request. */
      disassociateRecoveryPointFromParent: bindOperation(
        disassociateRecoveryPointFromParentOperation(),
      ),
      /** Returns the backup plan that is specified by the plan ID as a backup template. */
      exportBackupPlanTemplate: bindOperation(
        exportBackupPlanTemplateOperation(),
      ),
      /** Returns BackupPlan details for the specified BackupPlanId. The details are the body of a backup plan in JSON format, in addition to plan metadata. */
      getBackupPlan: bindOperation(getBackupPlanOperation()),
      /** Returns a valid JSON document specifying a backup plan or an error. */
      getBackupPlanFromJSON: bindOperation(getBackupPlanFromJSONOperation()),
      /** Returns the template specified by its templateId as a backup plan. */
      getBackupPlanFromTemplate: bindOperation(
        getBackupPlanFromTemplateOperation(),
      ),
      /** Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan. */
      getBackupSelection: bindOperation(getBackupSelectionOperation()),
      /** Returns the access policy document that is associated with the named backup vault. */
      getBackupVaultAccessPolicy: bindOperation(
        getBackupVaultAccessPolicyOperation(),
      ),
      /** Returns event notifications for the specified backup vault. */
      getBackupVaultNotifications: bindOperation(
        getBackupVaultNotificationsOperation(),
      ),
      /** This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata. */
      getLegalHold: bindOperation(getLegalHoldOperation()),
      /** Returns the malware scan results for a specified point in time within a continuous (point-in-time recovery) backup. */
      getPITRMalwareScanResults: bindOperation(
        getPITRMalwareScanResultsOperation(),
      ),
      /** This operation returns the metadata and details specific to the backup index associated with the specified recovery point. */
      getRecoveryPointIndexDetails: bindOperation(
        getRecoveryPointIndexDetailsOperation(),
      ),
      /** Returns a set of metadata key-value pairs that were used to create the backup. */
      getRecoveryPointRestoreMetadata: bindOperation(
        getRecoveryPointRestoreMetadataOperation(),
      ),
      /** This request returns the metadata for the specified restore job. */
      getRestoreJobMetadata: bindOperation(getRestoreJobMetadataOperation()),
      /** This request returns the minimal required set of metadata needed to start a restore job with secure default settings. BackupVaultName and RecoveryPointArn are required parameters. BackupVaultAccountId is an optional parameter. */
      getRestoreTestingInferredMetadata: bindOperation(
        getRestoreTestingInferredMetadataOperation(),
      ),
      /** Returns RestoreTestingPlan details for the specified RestoreTestingPlanName. The details are the body of a restore testing plan in JSON format, in addition to plan metadata. */
      getRestoreTestingPlan: bindOperation(getRestoreTestingPlanOperation()),
      /** Returns RestoreTestingSelection, which displays resources and elements of the restore testing plan. */
      getRestoreTestingSelection: bindOperation(
        getRestoreTestingSelectionOperation(),
      ),
      /** Returns the Amazon Web Services resource types supported by Backup. */
      getSupportedResourceTypes: bindOperation(
        getSupportedResourceTypesOperation(),
      ),
      /** Returns TieringConfiguration details for the specified TieringConfigurationName. The details are the body of a tiering configuration in JSON format, in addition to configuration metadata. */
      getTieringConfiguration: bindOperation(
        getTieringConfigurationOperation(),
      ),
      /** Returns a list of the backup access points in your account and Region. This call returns one page. Use listBackupAccessPointsPages to read subsequent pages. */
      listBackupAccessPoints: bindOperation(
        listBackupAccessPointsOperationDefinition,
      ),
      /** Returns the backup access points associated with the specified recovery point. This call returns one page. Use listBackupAccessPointsByRecoveryPointPages to read subsequent pages. */
      listBackupAccessPointsByRecoveryPoint: bindOperation(
        listBackupAccessPointsByRecoveryPointOperationDefinition,
      ),
      /** Returns the backup access points associated with the specified resource, such as an Amazon S3 bucket. This call returns one page. Use listBackupAccessPointsByResourcePages to read subsequent pages. */
      listBackupAccessPointsByResource: bindOperation(
        listBackupAccessPointsByResourceOperationDefinition,
      ),
      /** This is a request for a summary of backup jobs created or running within the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listBackupJobSummariesPages to read subsequent pages. */
      listBackupJobSummaries: bindOperation(
        listBackupJobSummariesOperationDefinition,
      ),
      /** Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these monitoring tools. This call returns one page. Use listBackupJobsPages to read subsequent pages. */
      listBackupJobs: bindOperation(listBackupJobsOperationDefinition),
      /** Lists the backup plan templates. This call returns one page. Use listBackupPlanTemplatesPages to read subsequent pages. */
      listBackupPlanTemplates: bindOperation(
        listBackupPlanTemplatesOperationDefinition,
      ),
      /** Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs. This call returns one page. Use listBackupPlanVersionsPages to read subsequent pages. */
      listBackupPlanVersions: bindOperation(
        listBackupPlanVersionsOperationDefinition,
      ),
      /** Lists the active backup plans for the account. This call returns one page. Use listBackupPlansPages to read subsequent pages. */
      listBackupPlans: bindOperation(listBackupPlansOperationDefinition),
      /** Returns an array containing metadata of the resources associated with the target backup plan. This call returns one page. Use listBackupSelectionsPages to read subsequent pages. */
      listBackupSelections: bindOperation(
        listBackupSelectionsOperationDefinition,
      ),
      /** Returns a list of recovery point storage containers along with information about them. This call returns one page. Use listBackupVaultsPages to read subsequent pages. */
      listBackupVaults: bindOperation(listBackupVaultsOperationDefinition),
      /** This request obtains a list of copy jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, MessageCategory, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listCopyJobSummariesPages to read subsequent pages. */
      listCopyJobSummaries: bindOperation(
        listCopyJobSummariesOperationDefinition,
      ),
      /** Returns metadata about your copy jobs. This call returns one page. Use listCopyJobsPages to read subsequent pages. */
      listCopyJobs: bindOperation(listCopyJobsOperationDefinition),
      /** Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listFrameworksPages to read subsequent pages. */
      listFrameworks: bindOperation(listFrameworksOperationDefinition),
      /** This operation returns a list of recovery points that have an associated index, belonging to the specified account. This call returns one page. Use listIndexedRecoveryPointsPages to read subsequent pages. */
      listIndexedRecoveryPoints: bindOperation(
        listIndexedRecoveryPointsOperationDefinition,
      ),
      /** This action returns metadata about active and previous legal holds. This call returns one page. Use listLegalHoldsPages to read subsequent pages. */
      listLegalHolds: bindOperation(listLegalHoldsOperationDefinition),
      /** Returns an array of resources with recovery points created by Backup (regardless of the recovery point's status), including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type. This call returns one page. Use listProtectedResourcesPages to read subsequent pages. */
      listProtectedResources: bindOperation(
        listProtectedResourcesOperationDefinition,
      ),
      /** This request lists the protected resources corresponding to each backup vault. This call returns one page. Use listProtectedResourcesByBackupVaultPages to read subsequent pages. */
      listProtectedResourcesByBackupVault: bindOperation(
        listProtectedResourcesByBackupVaultOperationDefinition,
      ),
      /** Returns detailed information about the recovery points stored in a backup vault. This call returns one page. Use listRecoveryPointsByBackupVaultPages to read subsequent pages. */
      listRecoveryPointsByBackupVault: bindOperation(
        listRecoveryPointsByBackupVaultOperationDefinition,
      ),
      /** This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold. This call returns one page. Use listRecoveryPointsByLegalHoldPages to read subsequent pages. */
      listRecoveryPointsByLegalHold: bindOperation(
        listRecoveryPointsByLegalHoldOperationDefinition,
      ),
      /** The information about the recovery points of the type specified by a resource Amazon Resource Name (ARN). This call returns one page. Use listRecoveryPointsByResourcePages to read subsequent pages. */
      listRecoveryPointsByResource: bindOperation(
        listRecoveryPointsByResourceOperationDefinition,
      ),
      /** Returns details about your report jobs. This call returns one page. Use listReportJobsPages to read subsequent pages. */
      listReportJobs: bindOperation(listReportJobsOperationDefinition),
      /** Returns a list of your report plans. For detailed information about a single report plan, use DescribeReportPlan. This call returns one page. Use listReportPlansPages to read subsequent pages. */
      listReportPlans: bindOperation(listReportPlansOperationDefinition),
      /** Returns a list of restore access backup vaults associated with a specified backup vault. This call returns one page. Use listRestoreAccessBackupVaultsPages to read subsequent pages. */
      listRestoreAccessBackupVaults: bindOperation(
        listRestoreAccessBackupVaultsOperationDefinition,
      ),
      /** This request obtains a summary of restore jobs created or running within the the most recent 14 days. You can include parameters AccountID, State, ResourceType, AggregationPeriod, MaxResults, or NextToken to filter results. This call returns one page. Use listRestoreJobSummariesPages to read subsequent pages. */
      listRestoreJobSummaries: bindOperation(
        listRestoreJobSummariesOperationDefinition,
      ),
      /** Returns a list of jobs that Backup initiated to restore a saved resource, including details about the recovery process. This call returns one page. Use listRestoreJobsPages to read subsequent pages. */
      listRestoreJobs: bindOperation(listRestoreJobsOperationDefinition),
      /** This returns restore jobs that contain the specified protected resource. This call returns one page. Use listRestoreJobsByProtectedResourcePages to read subsequent pages. */
      listRestoreJobsByProtectedResource: bindOperation(
        listRestoreJobsByProtectedResourceOperationDefinition,
      ),
      /** Returns a list of restore testing plans. This call returns one page. Use listRestoreTestingPlansPages to read subsequent pages. */
      listRestoreTestingPlans: bindOperation(
        listRestoreTestingPlansOperationDefinition,
      ),
      /** Returns a list of restore testing selections. Can be filtered by MaxResults and RestoreTestingPlanName. This call returns one page. Use listRestoreTestingSelectionsPages to read subsequent pages. */
      listRestoreTestingSelections: bindOperation(
        listRestoreTestingSelectionsOperationDefinition,
      ),
      /** This is a request for a summary of scan jobs created or running within the most recent 14 days. This call returns one page. Use listScanJobSummariesPages to read subsequent pages. */
      listScanJobSummaries: bindOperation(
        listScanJobSummariesOperationDefinition,
      ),
      /** Returns a list of existing scan jobs for an authenticated account for the last 30 days. This call returns one page. Use listScanJobsPages to read subsequent pages. */
      listScanJobs: bindOperation(listScanJobsOperationDefinition),
      /** Returns the tags assigned to the resource, such as a target recovery point, backup plan, or backup vault. This call returns one page. Use listTagsPages to read subsequent pages. */
      listTags: bindOperation(listTagsOperationDefinition),
      /** Returns a list of tiering configurations. This call returns one page. Use listTieringConfigurationsPages to read subsequent pages. */
      listTieringConfigurations: bindOperation(
        listTieringConfigurationsOperationDefinition,
      ),
      /** Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format. Success means AWS accepted the request. */
      putBackupVaultAccessPolicy: bindOperation(
        putBackupVaultAccessPolicyOperation(),
      ),
      /** Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault. Success means AWS accepted the request. */
      putBackupVaultLockConfiguration: bindOperation(
        putBackupVaultLockConfigurationOperation(),
      ),
      /** Turns on notifications on a backup vault for the specified topic and events. Success means AWS accepted the request. */
      putBackupVaultNotifications: bindOperation(
        putBackupVaultNotificationsOperation(),
      ),
      /** This request allows you to send your independent self-run restore test validation results. RestoreJobId and ValidationStatus are required. Optionally, you can input a ValidationStatusMessage. Success means AWS accepted the request. */
      putRestoreValidationResult: bindOperation(
        putRestoreValidationResultOperation(),
      ),
      /** Revokes access to a restore access backup vault, removing the ability to restore from its recovery points and permanently deleting the vault. Success means AWS accepted the request. */
      revokeRestoreAccessBackupVault: bindOperation(
        revokeRestoreAccessBackupVaultOperation(),
      ),
      /** Starts an on-demand backup job for the specified resource. */
      startBackupJob: bindOperation(startBackupJobOperation()),
      /** Starts a job to create a one-time copy of the specified resource. */
      startCopyJob: bindOperation(startCopyJobOperation()),
      /** Starts an on-demand report job for the specified report plan. */
      startReportJob: bindOperation(startReportJobOperation()),
      /** Recovers the saved resource identified by an Amazon Resource Name (ARN). */
      startRestoreJob: bindOperation(startRestoreJobOperation()),
      /** Starts scanning jobs for specific resources. */
      startScanJob: bindOperation(startScanJobOperation()),
      /** Attempts to cancel a job to create a one-time backup of a resource. Success means AWS accepted the request. */
      stopBackupJob: bindOperation(stopBackupJobOperation()),
      /** Assigns a set of key-value pairs to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN) Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified backup plan. The new version is uniquely identified by its ID. */
      updateBackupPlan: bindOperation(updateBackupPlanOperation()),
      /** Updates the specified framework. */
      updateFramework: bindOperation(updateFrameworkOperation()),
      /** Updates whether the Amazon Web Services account has enabled different cross-account management options, including cross-account backup, multi-party approval, and delegated administrator. Returns an error if the account is not an Organizations management account. Use the DescribeGlobalSettings API to determine the current settings. Success means AWS accepted the request. */
      updateGlobalSettings: bindOperation(updateGlobalSettingsOperation()),
      /** This operation updates the settings of a recovery point index. */
      updateRecoveryPointIndexSettings: bindOperation(
        updateRecoveryPointIndexSettingsOperation(),
      ),
      /** Sets the transition lifecycle of a recovery point. */
      updateRecoveryPointLifecycle: bindOperation(
        updateRecoveryPointLifecycleOperation(),
      ),
      /** Updates the current service opt-in settings for the Region. Success means AWS accepted the request. */
      updateRegionSettings: bindOperation(updateRegionSettingsOperation()),
      /** Updates the specified report plan. */
      updateReportPlan: bindOperation(updateReportPlanOperation()),
      /** This request will send changes to your specified restore testing plan. RestoreTestingPlanName cannot be updated after it is created. */
      updateRestoreTestingPlan: bindOperation(
        updateRestoreTestingPlanOperation(),
      ),
      /** Updates the specified restore testing selection. */
      updateRestoreTestingSelection: bindOperation(
        updateRestoreTestingSelectionOperation(),
      ),
      /** This request will send changes to your specified tiering configuration. TieringConfigurationName cannot be updated after it is created. */
      updateTieringConfiguration: bindOperation(
        updateTieringConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupAccessPointsPages: bindOperationPages(
        listBackupAccessPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupAccessPointsByRecoveryPointPages: bindOperationPages(
        listBackupAccessPointsByRecoveryPointOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupAccessPointsByResourcePages: bindOperationPages(
        listBackupAccessPointsByResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupJobSummariesPages: bindOperationPages(
        listBackupJobSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupJobsPages: bindOperationPages(
        listBackupJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupPlanTemplatesPages: bindOperationPages(
        listBackupPlanTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupPlanVersionsPages: bindOperationPages(
        listBackupPlanVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupPlansPages: bindOperationPages(
        listBackupPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupSelectionsPages: bindOperationPages(
        listBackupSelectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBackupVaultsPages: bindOperationPages(
        listBackupVaultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCopyJobSummariesPages: bindOperationPages(
        listCopyJobSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCopyJobsPages: bindOperationPages(listCopyJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFrameworksPages: bindOperationPages(
        listFrameworksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndexedRecoveryPointsPages: bindOperationPages(
        listIndexedRecoveryPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLegalHoldsPages: bindOperationPages(
        listLegalHoldsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProtectedResourcesPages: bindOperationPages(
        listProtectedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProtectedResourcesByBackupVaultPages: bindOperationPages(
        listProtectedResourcesByBackupVaultOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecoveryPointsByBackupVaultPages: bindOperationPages(
        listRecoveryPointsByBackupVaultOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecoveryPointsByLegalHoldPages: bindOperationPages(
        listRecoveryPointsByLegalHoldOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecoveryPointsByResourcePages: bindOperationPages(
        listRecoveryPointsByResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportJobsPages: bindOperationPages(
        listReportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportPlansPages: bindOperationPages(
        listReportPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreAccessBackupVaultsPages: bindOperationPages(
        listRestoreAccessBackupVaultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreJobSummariesPages: bindOperationPages(
        listRestoreJobSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreJobsPages: bindOperationPages(
        listRestoreJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreJobsByProtectedResourcePages: bindOperationPages(
        listRestoreJobsByProtectedResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreTestingPlansPages: bindOperationPages(
        listRestoreTestingPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRestoreTestingSelectionsPages: bindOperationPages(
        listRestoreTestingSelectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScanJobSummariesPages: bindOperationPages(
        listScanJobSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScanJobsPages: bindOperationPages(listScanJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsPages: bindOperationPages(listTagsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTieringConfigurationsPages: bindOperationPages(
        listTieringConfigurationsOperationDefinition,
      ),
    };
  },
);
