// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:).+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u")),
);

export const AssociateBackupVaultMpaApprovalTeamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      MpaApprovalTeamArn: Schema.String,
      RequesterComment: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
    }),
  );

export type AssociateBackupVaultMpaApprovalTeamInput =
  typeof AssociateBackupVaultMpaApprovalTeamInput.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const InvalidRequestException = InvalidParameterValueException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const MissingParameterValueException = InvalidParameterValueException;

export type MissingParameterValueException =
  typeof MissingParameterValueException.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = InvalidParameterValueException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const CancelLegalHoldInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LegalHoldId: Schema.String,
    CancelDescription: Schema.String,
    RetainRecordInDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type CancelLegalHoldInput = typeof CancelLegalHoldInput.Type;

export const InvalidResourceStateException = InvalidParameterValueException;

export type InvalidResourceStateException =
  typeof InvalidResourceStateException.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = InvalidParameterValueException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateBackupSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type CreateBackupSelectionResponseContent =
  typeof CreateBackupSelectionResponseContent.Type;

export const CreateBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type CreateBackupVaultResponseContent =
  typeof CreateBackupVaultResponseContent.Type;

export const CreateFrameworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FrameworkName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreateFrameworkResponseContent =
  typeof CreateFrameworkResponseContent.Type;

export const CreateReportPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReportPlanName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      ReportPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
);

export type CreateReportPlanResponseContent =
  typeof CreateReportPlanResponseContent.Type;

export const CreateRestoreTestingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      RestoreTestingPlanArn: Schema.String,
      RestoreTestingPlanName: Schema.String,
    }),
  );

export type CreateRestoreTestingPlanResponseContent =
  typeof CreateRestoreTestingPlanResponseContent.Type;

export const CreateRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      RestoreTestingPlanArn: Schema.String,
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelectionName: Schema.String,
    }),
  );

export type CreateRestoreTestingSelectionResponseContent =
  typeof CreateRestoreTestingSelectionResponseContent.Type;

export const CreateTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TieringConfigurationArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      TieringConfigurationName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type CreateTieringConfigurationResponseContent =
  typeof CreateTieringConfigurationResponseContent.Type;

export const DeleteBackupAccessPointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessPointArn: Schema.String.check(schemaPattern_4),
    }),
);

export type DeleteBackupAccessPointInput =
  typeof DeleteBackupAccessPointInput.Type;

export const DeleteBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.String,
  }),
);

export type DeleteBackupPlanInput = typeof DeleteBackupPlanInput.Type;

export const DeleteBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      DeletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type DeleteBackupPlanResponseContent =
  typeof DeleteBackupPlanResponseContent.Type;

export const DeleteBackupSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.String,
    SelectionId: Schema.String,
  }),
);

export type DeleteBackupSelectionInput = typeof DeleteBackupSelectionInput.Type;

export const DeleteBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String,
  }),
);

export type DeleteBackupVaultInput = typeof DeleteBackupVaultInput.Type;

export const DeleteBackupVaultAccessPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
    }),
  );

export type DeleteBackupVaultAccessPolicyInput =
  typeof DeleteBackupVaultAccessPolicyInput.Type;

export const DeleteBackupVaultLockConfigurationInput =
  DeleteBackupVaultAccessPolicyInput;

export type DeleteBackupVaultLockConfigurationInput =
  typeof DeleteBackupVaultLockConfigurationInput.Type;

export const DeleteBackupVaultNotificationsInput =
  DeleteBackupVaultAccessPolicyInput;

export type DeleteBackupVaultNotificationsInput =
  typeof DeleteBackupVaultNotificationsInput.Type;

export const DeleteFrameworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FrameworkName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
  }),
);

export type DeleteFrameworkInput = typeof DeleteFrameworkInput.Type;

export const DeleteRecoveryPointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String.check(schemaPattern),
    RecoveryPointArn: Schema.String,
  }),
);

export type DeleteRecoveryPointInput = typeof DeleteRecoveryPointInput.Type;

export const DeleteReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportPlanName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
  }),
);

export type DeleteReportPlanInput = typeof DeleteReportPlanInput.Type;

export const DeleteRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestoreTestingPlanName: Schema.String,
    }),
);

export type DeleteRestoreTestingPlanInput =
  typeof DeleteRestoreTestingPlanInput.Type;

export const DeleteRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelectionName: Schema.String,
    }),
  );

export type DeleteRestoreTestingSelectionInput =
  typeof DeleteRestoreTestingSelectionInput.Type;

export const DeleteTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TieringConfigurationName: Schema.String.check(schemaPattern_7),
    }),
);

export type DeleteTieringConfigurationInput =
  typeof DeleteTieringConfigurationInput.Type;

export const DescribeBackupAccessPointInput = DeleteBackupAccessPointInput;

export type DescribeBackupAccessPointInput =
  typeof DescribeBackupAccessPointInput.Type;

export const DescribeBackupJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupJobId: Schema.String,
  }),
);

export type DescribeBackupJobInput = typeof DescribeBackupJobInput.Type;

export const DependencyFailureException = InvalidParameterValueException;

export type DependencyFailureException = typeof DependencyFailureException.Type;

export const DescribeBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String,
    BackupVaultAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type DescribeBackupVaultInput = typeof DescribeBackupVaultInput.Type;

export const DescribeCopyJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CopyJobId: Schema.String,
  }),
);

export type DescribeCopyJobInput = typeof DescribeCopyJobInput.Type;

export const DescribeFrameworkInput = DeleteFrameworkInput;

export type DescribeFrameworkInput = typeof DescribeFrameworkInput.Type;

export const DescribeGlobalSettingsInput = /* @__PURE__ */ initializeSchema(
  () => Schema.Record(Schema.String, Schema.Never),
);

export type DescribeGlobalSettingsInput =
  typeof DescribeGlobalSettingsInput.Type;

export const DescribeProtectedResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: Schema.String,
    }),
);

export type DescribeProtectedResourceInput =
  typeof DescribeProtectedResourceInput.Type;

export const DescribeProtectedResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      LastBackupTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastBackupVaultArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      LastRecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      LatestRestoreExecutionTimeMinutes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LatestRestoreJobCreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LatestRestoreRecoveryPointCreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type DescribeProtectedResourceResponseContent =
  typeof DescribeProtectedResourceResponseContent.Type;

export const DescribeRecoveryPointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String.check(schemaPattern),
    RecoveryPointArn: Schema.String,
    BackupVaultAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
  }),
);

export type DescribeRecoveryPointInput = typeof DescribeRecoveryPointInput.Type;

export const DescribeRegionSettingsInput = DescribeGlobalSettingsInput;

export type DescribeRegionSettingsInput =
  typeof DescribeRegionSettingsInput.Type;

export const DescribeReportJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportJobId: Schema.String,
  }),
);

export type DescribeReportJobInput = typeof DescribeReportJobInput.Type;

export const DescribeReportPlanInput = DeleteReportPlanInput;

export type DescribeReportPlanInput = typeof DescribeReportPlanInput.Type;

export const DescribeRestoreJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RestoreJobId: Schema.String,
  }),
);

export type DescribeRestoreJobInput = typeof DescribeRestoreJobInput.Type;

export const DescribeScanJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScanJobId: Schema.String,
  }),
);

export type DescribeScanJobInput = typeof DescribeScanJobInput.Type;

export const DisassociateBackupVaultMpaApprovalTeamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      RequesterComment: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
    }),
  );

export type DisassociateBackupVaultMpaApprovalTeamInput =
  typeof DisassociateBackupVaultMpaApprovalTeamInput.Type;

export const DisassociateRecoveryPointInput = DeleteRecoveryPointInput;

export type DisassociateRecoveryPointInput =
  typeof DisassociateRecoveryPointInput.Type;

export const DisassociateRecoveryPointFromParentInput =
  DeleteRecoveryPointInput;

export type DisassociateRecoveryPointFromParentInput =
  typeof DisassociateRecoveryPointFromParentInput.Type;

export const ExportBackupPlanTemplateInput = DeleteBackupPlanInput;

export type ExportBackupPlanTemplateInput =
  typeof ExportBackupPlanTemplateInput.Type;

export const ExportBackupPlanTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupPlanTemplateJson: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type ExportBackupPlanTemplateResponseContent =
  typeof ExportBackupPlanTemplateResponseContent.Type;

export const GetBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.String,
    VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxScheduledRunsPreview: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type GetBackupPlanInput = typeof GetBackupPlanInput.Type;

export const GetBackupPlanFromJSONInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanTemplateJson: Schema.String,
  }),
);

export type GetBackupPlanFromJSONInput = typeof GetBackupPlanFromJSONInput.Type;

export const GetBackupPlanFromTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanTemplateId: Schema.String,
    }),
);

export type GetBackupPlanFromTemplateInput =
  typeof GetBackupPlanFromTemplateInput.Type;

export const GetBackupSelectionInput = DeleteBackupSelectionInput;

export type GetBackupSelectionInput = typeof GetBackupSelectionInput.Type;

export const GetBackupVaultAccessPolicyInput =
  DeleteBackupVaultAccessPolicyInput;

export type GetBackupVaultAccessPolicyInput =
  typeof GetBackupVaultAccessPolicyInput.Type;

export const GetBackupVaultAccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetBackupVaultAccessPolicyResponseContent =
  typeof GetBackupVaultAccessPolicyResponseContent.Type;

export const GetBackupVaultNotificationsInput =
  DeleteBackupVaultAccessPolicyInput;

export type GetBackupVaultNotificationsInput =
  typeof GetBackupVaultNotificationsInput.Type;

export const GetLegalHoldInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LegalHoldId: Schema.String,
  }),
);

export type GetLegalHoldInput = typeof GetLegalHoldInput.Type;

export const GetRecoveryPointIndexDetailsInput = DeleteRecoveryPointInput;

export type GetRecoveryPointIndexDetailsInput =
  typeof GetRecoveryPointIndexDetailsInput.Type;

export const GetRecoveryPointRestoreMetadataInput = DescribeRecoveryPointInput;

export type GetRecoveryPointRestoreMetadataInput =
  typeof GetRecoveryPointRestoreMetadataInput.Type;

export const GetRestoreJobMetadataInput = DescribeRestoreJobInput;

export type GetRestoreJobMetadataInput = typeof GetRestoreJobMetadataInput.Type;

export const GetRestoreTestingInferredMetadataInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultAccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupVaultName: Schema.String,
      RecoveryPointArn: Schema.String,
    }),
  );

export type GetRestoreTestingInferredMetadataInput =
  typeof GetRestoreTestingInferredMetadataInput.Type;

export const GetRestoreTestingPlanInput = DeleteRestoreTestingPlanInput;

export type GetRestoreTestingPlanInput = typeof GetRestoreTestingPlanInput.Type;

export const GetRestoreTestingSelectionInput =
  DeleteRestoreTestingSelectionInput;

export type GetRestoreTestingSelectionInput =
  typeof GetRestoreTestingSelectionInput.Type;

export const Unit = DescribeGlobalSettingsInput;

export type Unit = typeof Unit.Type;

export const GetSupportedResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceTypes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(Schema.String.check(schemaPattern_10)),
        ),
      ),
    }),
  );

export type GetSupportedResourceTypesResponseContent =
  typeof GetSupportedResourceTypesResponseContent.Type;

export const GetTieringConfigurationInput = DeleteTieringConfigurationInput;

export type GetTieringConfigurationInput =
  typeof GetTieringConfigurationInput.Type;

export const ListBackupAccessPointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 100 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListBackupAccessPointsRequest =
  typeof ListBackupAccessPointsRequest.Type;

export const ListBackupAccessPointsByRecoveryPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 100 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.String.check(schemaPattern_3),
    }),
  );

export type ListBackupAccessPointsByRecoveryPointRequest =
  typeof ListBackupAccessPointsByRecoveryPointRequest.Type;

export const ListBackupAccessPointsByResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 100 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ResourceArn: Schema.String.check(schemaPattern_8),
    }),
  );

export type ListBackupAccessPointsByResourceRequest =
  typeof ListBackupAccessPointsByResourceRequest.Type;

export const ListBackupPlanTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListBackupPlanTemplatesInput =
  typeof ListBackupPlanTemplatesInput.Type;

export const ListBackupPlanVersionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanId: Schema.String,
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListBackupPlanVersionsInput =
  typeof ListBackupPlanVersionsInput.Type;

export const ListBackupPlansInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    IncludeDeleted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type ListBackupPlansInput = typeof ListBackupPlansInput.Type;

export const ListBackupSelectionsInput = ListBackupPlanVersionsInput;

export type ListBackupSelectionsInput = typeof ListBackupSelectionsInput.Type;

export const ListFrameworksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListFrameworksInput = typeof ListFrameworksInput.Type;

export const ListLegalHoldsInput = ListBackupPlanTemplatesInput;

export type ListLegalHoldsInput = typeof ListLegalHoldsInput.Type;

export const ListProtectedResourcesInput = ListBackupPlanTemplatesInput;

export type ListProtectedResourcesInput =
  typeof ListProtectedResourcesInput.Type;

export const ListProtectedResourcesByBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      BackupVaultAccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListProtectedResourcesByBackupVaultInput =
  typeof ListProtectedResourcesByBackupVaultInput.Type;

export const ListRecoveryPointsByBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      BackupVaultAccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ByResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      ByBackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ByCreatedBefore: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ByCreatedAfter: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ByParentRecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type ListRecoveryPointsByBackupVaultInput =
  typeof ListRecoveryPointsByBackupVaultInput.Type;

export const ListRecoveryPointsByLegalHoldInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LegalHoldId: Schema.String,
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPointsByLegalHoldInput =
  typeof ListRecoveryPointsByLegalHoldInput.Type;

export const ListRecoveryPointsByResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: Schema.String,
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ManagedByAWSBackupOnly: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
  );

export type ListRecoveryPointsByResourceInput =
  typeof ListRecoveryPointsByResourceInput.Type;

export const ListReportJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ByReportPlanName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    ByCreationBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCreationAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByStatus: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListReportJobsInput = typeof ListReportJobsInput.Type;

export const ListReportPlansInput = ListFrameworksInput;

export type ListReportPlansInput = typeof ListReportPlansInput.Type;

export const ListRestoreAccessBackupVaultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListRestoreAccessBackupVaultsInput =
  typeof ListRestoreAccessBackupVaultsInput.Type;

export const ListRestoreTestingPlansInput = ListFrameworksInput;

export type ListRestoreTestingPlansInput =
  typeof ListRestoreTestingPlansInput.Type;

export const ListRestoreTestingSelectionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RestoreTestingPlanName: Schema.String,
    }),
  );

export type ListRestoreTestingSelectionsInput =
  typeof ListRestoreTestingSelectionsInput.Type;

export const ListTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListTagsInput = typeof ListTagsInput.Type;

export const ListTieringConfigurationsInput = ListFrameworksInput;

export type ListTieringConfigurationsInput =
  typeof ListTieringConfigurationsInput.Type;

export const PutBackupVaultAccessPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type PutBackupVaultAccessPolicyInput =
  typeof PutBackupVaultAccessPolicyInput.Type;

export const PutBackupVaultLockConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      MinRetentionDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      MaxRetentionDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ChangeableForDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type PutBackupVaultLockConfigurationInput =
  typeof PutBackupVaultLockConfigurationInput.Type;

export const RevokeRestoreAccessBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      RestoreAccessBackupVaultArn: Schema.String,
      RequesterComment: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
    }),
  );

export type RevokeRestoreAccessBackupVaultInput =
  typeof RevokeRestoreAccessBackupVaultInput.Type;

export const StartBackupJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IsParent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
);

export type StartBackupJobResponseContent =
  typeof StartBackupJobResponseContent.Type;

export const StartCopyJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CopyJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IsParent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
);

export type StartCopyJobResponseContent =
  typeof StartCopyJobResponseContent.Type;

export const StartReportJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportPlanName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type StartReportJobInput = typeof StartReportJobInput.Type;

export const StartReportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReportJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type StartReportJobResponseContent =
  typeof StartReportJobResponseContent.Type;

export const StartRestoreJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type StartRestoreJobResponseContent =
  typeof StartRestoreJobResponseContent.Type;

export const StartScanJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreationDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      ScanJobId: Schema.String,
    }),
);

export type StartScanJobResponseContent =
  typeof StartScanJobResponseContent.Type;

export const StopBackupJobInput = DescribeBackupJobInput;

export type StopBackupJobInput = typeof StopBackupJobInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    TagKeyList: Schema.Array(Schema.String).annotate({ format: "password" }),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateFrameworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FrameworkName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
);

export type UpdateFrameworkResponseContent =
  typeof UpdateFrameworkResponseContent.Type;

export const UpdateReportPlanResponseContent = CreateReportPlanResponseContent;

export type UpdateReportPlanResponseContent =
  typeof UpdateReportPlanResponseContent.Type;

export const UpdateRestoreTestingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      RestoreTestingPlanArn: Schema.String,
      RestoreTestingPlanName: Schema.String,
      UpdateTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type UpdateRestoreTestingPlanResponseContent =
  typeof UpdateRestoreTestingPlanResponseContent.Type;

export const UpdateRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      RestoreTestingPlanArn: Schema.String,
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelectionName: Schema.String,
      UpdateTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type UpdateRestoreTestingSelectionResponseContent =
  typeof UpdateRestoreTestingSelectionResponseContent.Type;

export const UpdateTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TieringConfigurationArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      TieringConfigurationName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LastUpdatedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type UpdateTieringConfigurationResponseContent =
  typeof UpdateTieringConfigurationResponseContent.Type;

export const AccessPointMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ).annotate({
        identifier: "AccessPointMetadataMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AccessPointMetadataMap = typeof AccessPointMetadataMap.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema.isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema.isMaxProperties(200).annotate({
        expected: "a value with at most 200 entries",
      }),
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const AccessPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AccessPointStatus" }),
);

export type AccessPointStatus = typeof AccessPointStatus.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String)
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "stringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const LegalHoldStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LegalHoldStatus" }),
);

export type LegalHoldStatus = typeof LegalHoldStatus.Type;

export const VaultState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VaultState" }),
);

export type VaultState = typeof VaultState.Type;

export const ReportDeliveryChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketName: Schema.String,
    S3KeyPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Formats: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "ReportDeliveryChannel" }),
);

export type ReportDeliveryChannel = typeof ReportDeliveryChannel.Type;

export const ReportSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportTemplate: Schema.String,
    FrameworkArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    NumberOfFrameworks: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Accounts: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    OrganizationUnits: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Regions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "ReportSetting" }),
);

export type ReportSetting = typeof ReportSetting.Type;

export const SensitiveStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String)
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "SensitiveStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SensitiveStringMap = typeof SensitiveStringMap.Type;

export const BackupJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "BackupJobState" }),
);

export type BackupJobState = typeof BackupJobState.Type;

export const RecoveryPointCreator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupPlanName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupPlanVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    BackupRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupRuleName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupRuleCron: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupRuleTimezone: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "RecoveryPointCreator" }),
);

export type RecoveryPointCreator = typeof RecoveryPointCreator.Type;

export const BackupOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String.check(schemaPattern_10)).check(
    Schema.isPropertyNames(Schema.String.check(schemaPattern_10)).annotate({
      identifier: "BackupOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BackupOptions = typeof BackupOptions.Type;

export const BackupJobChildJobsInState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "BackupJobChildJobsInState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BackupJobChildJobsInState = typeof BackupJobChildJobsInState.Type;

export const VaultType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VaultType" }),
);

export type VaultType = typeof VaultType.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const GlobalSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "GlobalSettings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GlobalSettings = typeof GlobalSettings.Type;

export const RecoveryPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RecoveryPointStatus" }),
);

export type RecoveryPointStatus = typeof RecoveryPointStatus.Type;

export const CalculatedLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MoveToColdStorageAt: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    DeleteAt: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "CalculatedLifecycle" }),
);

export type CalculatedLifecycle = typeof CalculatedLifecycle.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof IndexStatus.Type;

export const ResourceTypeOptInPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Boolean.annotate({ default: false }),
    ).check(
      Schema.isPropertyNames(Schema.String.check(schemaPattern_10)).annotate({
        identifier: "ResourceTypeOptInPreference",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResourceTypeOptInPreference =
  typeof ResourceTypeOptInPreference.Type;

export const ResourceTypeManagementPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Boolean.annotate({ default: false }),
    ).check(
      Schema.isPropertyNames(Schema.String.check(schemaPattern_10)).annotate({
        identifier: "ResourceTypeManagementPreference",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ResourceTypeManagementPreference =
  typeof ResourceTypeManagementPreference.Type;

export const RestoreJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RestoreJobStatus" }),
);

export type RestoreJobStatus = typeof RestoreJobStatus.Type;

export const RestoreJobCreator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RestoreTestingPlanArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "RestoreJobCreator" }),
);

export type RestoreJobCreator = typeof RestoreJobCreator.Type;

export const RestoreValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RestoreValidationStatus" }),
);

export type RestoreValidationStatus = typeof RestoreValidationStatus.Type;

export const RestoreDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RestoreDeletionStatus" }),
);

export type RestoreDeletionStatus = typeof RestoreDeletionStatus.Type;

export const ScanJobCreator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanArn: Schema.String,
    BackupPlanId: Schema.String,
    BackupPlanVersion: Schema.String,
    BackupRuleId: Schema.String,
  }).annotate({ identifier: "ScanJobCreator" }),
);

export type ScanJobCreator = typeof ScanJobCreator.Type;

export const MalwareScanner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MalwareScanner" }),
);

export type MalwareScanner = typeof MalwareScanner.Type;

export const ScanResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanResourceType" }),
);

export type ScanResourceType = typeof ScanResourceType.Type;

export const ScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanMode" }),
);

export type ScanMode = typeof ScanMode.Type;

export const ScanState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanState" }),
);

export type ScanState = typeof ScanState.Type;

export const BackupVaultEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "BackupVaultEvent" }),
);

export type BackupVaultEvent = typeof BackupVaultEvent.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String)
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "Metadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Metadata = typeof Metadata.Type;

export const BackupJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "BackupJobStatus" }),
);

export type BackupJobStatus = typeof BackupJobStatus.Type;

export const AggregationPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AggregationPeriod" }),
);

export type AggregationPeriod = typeof AggregationPeriod.Type;

export const BackupPlanTemplatesListMember = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanTemplateId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupPlanTemplateName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }).annotate({ identifier: "BackupPlanTemplatesListMember" }),
);

export type BackupPlanTemplatesListMember =
  typeof BackupPlanTemplatesListMember.Type;

export const BackupSelectionsListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SelectionName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "BackupSelectionsListMember" }),
);

export type BackupSelectionsListMember = typeof BackupSelectionsListMember.Type;

export const CopyJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CopyJobStatus" }),
);

export type CopyJobStatus = typeof CopyJobStatus.Type;

export const CopyJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CopyJobState" }),
);

export type CopyJobState = typeof CopyJobState.Type;

export const Framework = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FrameworkName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    FrameworkArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    FrameworkDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    NumberOfControls: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    DeploymentStatus: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Framework" }),
);

export type Framework = typeof Framework.Type;

export const ProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    LastBackupTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LastBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    LastRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "ProtectedResource" }),
);

export type ProtectedResource = typeof ProtectedResource.Type;

export const RecoveryPointMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RecoveryPointMember" }),
);

export type RecoveryPointMember = typeof RecoveryPointMember.Type;

export const RestoreJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RestoreJobState" }),
);

export type RestoreJobState = typeof RestoreJobState.Type;

export const RestoreTestingPlanForList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LastExecutionTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastUpdateTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    RestoreTestingPlanArn: Schema.String,
    RestoreTestingPlanName: Schema.String,
    ScheduleExpression: Schema.String,
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    StartWindowHours: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "RestoreTestingPlanForList" }),
);

export type RestoreTestingPlanForList = typeof RestoreTestingPlanForList.Type;

export const RestoreTestingSelectionForList = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      IamRoleArn: Schema.String,
      ProtectedResourceType: Schema.String,
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelectionName: Schema.String,
      ValidationWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForList" }),
);

export type RestoreTestingSelectionForList =
  typeof RestoreTestingSelectionForList.Type;

export const ScanResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanResultStatus" }),
);

export type ScanResultStatus = typeof ScanResultStatus.Type;

export const ScanJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanJobStatus" }),
);

export type ScanJobStatus = typeof ScanJobStatus.Type;

export const TieringConfigurationsListMember = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TieringConfigurationArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      TieringConfigurationName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_7)),
      ),
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_11)),
      ),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LastUpdatedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "TieringConfigurationsListMember" }),
);

export type TieringConfigurationsListMember =
  typeof TieringConfigurationsListMember.Type;

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Index" }),
);

export type Index = typeof Index.Type;

export const ControlInputParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ParameterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ParameterValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ControlInputParameter" }),
);

export type ControlInputParameter = typeof ControlInputParameter.Type;

export const DateRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FromDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ToDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "DateRange" }),
);

export type DateRange = typeof DateRange.Type;

export const ResourceSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resources: Schema.Array(Schema.String),
    TieringDownSettingsInDays: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema.isLessThanOrEqualTo(36500).annotate({
        expected: "a value less than or equal to 36500",
      }),
    ),
    ResourceType: Schema.String.check(schemaPattern_10),
  }).annotate({ identifier: "ResourceSelection" }),
);

export type ResourceSelection = typeof ResourceSelection.Type;

export const LifecycleDeleteAfterEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LifecycleDeleteAfterEvent" }),
);

export type LifecycleDeleteAfterEvent = typeof LifecycleDeleteAfterEvent.Type;

export const MpaSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MpaSessionStatus" }),
);

export type MpaSessionStatus = typeof MpaSessionStatus.Type;

export const CopyJobChildJobsInState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "CopyJobChildJobsInState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CopyJobChildJobsInState = typeof CopyJobChildJobsInState.Type;

export const ScanJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanJobState" }),
);

export type ScanJobState = typeof ScanJobState.Type;

export const ScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScanFinding" }),
);

export type ScanFinding = typeof ScanFinding.Type;

export const ReportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    S3Keys: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "ReportDestination" }),
);

export type ReportDestination = typeof ReportDestination.Type;

export const RuleExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RuleExecutionType" }),
);

export type RuleExecutionType = typeof RuleExecutionType.Type;

export const IndexAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceTypes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String.check(schemaPattern_10)),
      ),
    ),
  }).annotate({ identifier: "IndexAction" }),
);

export type IndexAction = typeof IndexAction.Type;

export const ConditionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConditionType" }),
);

export type ConditionType = typeof ConditionType.Type;

export const ConditionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConditionKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ConditionValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ConditionParameter" }),
);

export type ConditionParameter = typeof ConditionParameter.Type;

export const RestoreTestingRecoveryPointSelectionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "RestoreTestingRecoveryPointSelectionAlgorithm",
    }),
  );

export type RestoreTestingRecoveryPointSelectionAlgorithm =
  typeof RestoreTestingRecoveryPointSelectionAlgorithm.Type;

export const RestoreTestingRecoveryPointType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "RestoreTestingRecoveryPointType" }),
);

export type RestoreTestingRecoveryPointType =
  typeof RestoreTestingRecoveryPointType.Type;

export const KeyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String,
    Value: Schema.String,
  }).annotate({ identifier: "KeyValue" }),
);

export type KeyValue = typeof KeyValue.Type;

export const MpaRevokeSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MpaRevokeSessionStatus" }),
);

export type MpaRevokeSessionStatus = typeof MpaRevokeSessionStatus.Type;

export const CreateBackupAccessPointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessPointMetadata: Schema.optionalKey(
        optionalRestJsonMember(AccessPointMetadataMap),
      ),
      AccessPointPolicy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(200000).annotate({
              expected: "a string with at most 200000 code points",
            }),
          ),
        ),
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_2,
      ),
      RecoveryPointArn: Schema.String.check(schemaPattern_3),
      Tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateBackupAccessPointRequest =
  typeof CreateBackupAccessPointRequest.Type;

export const CreateBackupAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessPointArn: Schema.String.check(schemaPattern_4),
      Status: AccessPointStatus,
    }),
  );

export type CreateBackupAccessPointResponseContent =
  typeof CreateBackupAccessPointResponseContent.Type;

export const DescribeBackupAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccessPointArn: Schema.String.check(schemaPattern_4),
      AccessPointMetadata: Schema.optionalKey(
        optionalRestJsonMember(AccessPointMetadataMap),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupVaultName: Schema.String.check(schemaPattern),
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_2,
      ),
      RecoveryPointArn: Schema.String.check(schemaPattern_3),
      ResourceArn: Schema.String.check(schemaPattern_8),
      ResourceType: Schema.String,
      Status: AccessPointStatus,
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type DescribeBackupAccessPointResponseContent =
  typeof DescribeBackupAccessPointResponseContent.Type;

export const ListAccessPointsMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessPointArn: Schema.String.check(schemaPattern_4),
    AccessPointMetadata: AccessPointMetadataMap,
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupVaultName: Schema.String.check(schemaPattern),
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_2,
    ),
    RecoveryPointArn: Schema.String.check(schemaPattern_3),
    ResourceArn: Schema.String.check(schemaPattern_8),
    ResourceType: Schema.String,
    Status: AccessPointStatus,
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ListAccessPointsMember" }),
);

export type ListAccessPointsMember = typeof ListAccessPointsMember.Type;

export const CreateBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String.check(schemaPattern),
    BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateBackupVaultInput = typeof CreateBackupVaultInput.Type;

export const CreateLogicallyAirGappedBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      MinRetentionDays: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      MaxRetentionDays: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      EncryptionKeyArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type CreateLogicallyAirGappedBackupVaultInput =
  typeof CreateLogicallyAirGappedBackupVaultInput.Type;

export const CreateRestoreAccessBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceBackupVaultArn: Schema.String,
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      RequesterComment: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
      ),
    }),
  );

export type CreateRestoreAccessBackupVaultInput =
  typeof CreateRestoreAccessBackupVaultInput.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    Tags: Tags,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetRestoreTestingInferredMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InferredMetadata: StringMap,
    }),
  );

export type GetRestoreTestingInferredMetadataResponseContent =
  typeof GetRestoreTestingInferredMetadataResponseContent.Type;

export const ControlScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceResourceIds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    ),
    ComplianceResourceTypes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Tags: Schema.optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "ControlScope" }),
);

export type ControlScope = typeof ControlScope.Type;

export const LegalHold = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Title: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Status: Schema.optionalKey(optionalRestJsonMember(LegalHoldStatus)),
    Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LegalHoldId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LegalHoldArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CancellationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "LegalHold" }),
);

export type LegalHold = typeof LegalHold.Type;

export const CreateLogicallyAirGappedBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
    }),
  );

export type CreateLogicallyAirGappedBackupVaultResponseContent =
  typeof CreateLogicallyAirGappedBackupVaultResponseContent.Type;

export const CreateRestoreAccessBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreAccessBackupVaultArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
      RestoreAccessBackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type CreateRestoreAccessBackupVaultResponseContent =
  typeof CreateRestoreAccessBackupVaultResponseContent.Type;

export const CreateReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportPlanName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
    ReportPlanDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    ReportDeliveryChannel: ReportDeliveryChannel,
    ReportSetting: ReportSetting,
    ReportPlanTags: Schema.optionalKey(optionalRestJsonMember(StringMap)),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateReportPlanInput = typeof CreateReportPlanInput.Type;

export const UpdateReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportPlanName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
    ReportPlanDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    ReportDeliveryChannel: Schema.optionalKey(
      optionalRestJsonMember(ReportDeliveryChannel),
    ),
    ReportSetting: Schema.optionalKey(optionalRestJsonMember(ReportSetting)),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateReportPlanInput = typeof UpdateReportPlanInput.Type;

export const ReportPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ReportPlanName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    ReportPlanDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    ReportSetting: Schema.optionalKey(optionalRestJsonMember(ReportSetting)),
    ReportDeliveryChannel: Schema.optionalKey(
      optionalRestJsonMember(ReportDeliveryChannel),
    ),
    DeploymentStatus: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastAttemptedExecutionTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastSuccessfulExecutionTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "ReportPlan" }),
);

export type ReportPlan = typeof ReportPlan.Type;

export const ListBackupJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByState: Schema.optionalKey(optionalRestJsonMember(BackupJobState)),
    ByBackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    ByCreatedBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCreatedAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    ByAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    ByCompleteAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCompleteBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByMessageCategory: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type ListBackupJobsInput = typeof ListBackupJobsInput.Type;

export const AdvancedBackupSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
  }).annotate({ identifier: "AdvancedBackupSetting" }),
);

export type AdvancedBackupSetting = typeof AdvancedBackupSetting.Type;

export const ListBackupVaultsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ByVaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
    ByShared: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListBackupVaultsInput = typeof ListBackupVaultsInput.Type;

export const BackupVaultListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
    VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NumberOfRecoveryPoints: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Locked: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    MinRetentionDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    MaxRetentionDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LockDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EncryptionKeyType: Schema.optionalKey(
      optionalRestJsonMember(EncryptionKeyType),
    ),
  }).annotate({ identifier: "BackupVaultListMember" }),
);

export type BackupVaultListMember = typeof BackupVaultListMember.Type;

export const DescribeGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GlobalSettings: Schema.optionalKey(
        optionalRestJsonMember(GlobalSettings),
      ),
      LastUpdateTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type DescribeGlobalSettingsResponseContent =
  typeof DescribeGlobalSettingsResponseContent.Type;

export const UpdateGlobalSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalSettings: Schema.optionalKey(optionalRestJsonMember(GlobalSettings)),
  }),
);

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInput.Type;

export const GetRecoveryPointIndexDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SourceResourceArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IndexCreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IndexDeletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IndexCompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
      IndexStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      TotalItemsIndexed: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type GetRecoveryPointIndexDetailsResponseContent =
  typeof GetRecoveryPointIndexDetailsResponseContent.Type;

export const ListIndexedRecoveryPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      SourceResourceArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreatedBefore: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatedAfter: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
    }),
);

export type ListIndexedRecoveryPointsInput =
  typeof ListIndexedRecoveryPointsInput.Type;

export const IndexedRecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceResourceArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupCreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    IndexCreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "IndexedRecoveryPoint" }),
);

export type IndexedRecoveryPoint = typeof IndexedRecoveryPoint.Type;

export const DescribeRegionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceTypeOptInPreference: Schema.optionalKey(
        optionalRestJsonMember(ResourceTypeOptInPreference),
      ),
      ResourceTypeManagementPreference: Schema.optionalKey(
        optionalRestJsonMember(ResourceTypeManagementPreference),
      ),
    }),
  );

export type DescribeRegionSettingsResponseContent =
  typeof DescribeRegionSettingsResponseContent.Type;

export const UpdateRegionSettingsInput = DescribeRegionSettingsResponseContent;

export type UpdateRegionSettingsInput = typeof UpdateRegionSettingsInput.Type;

export const ListRestoreJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    ByResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    ByCreatedBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCreatedAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByStatus: Schema.optionalKey(optionalRestJsonMember(RestoreJobStatus)),
    ByCompleteBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCompleteAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByRestoreTestingPlanArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ByParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListRestoreJobsInput = typeof ListRestoreJobsInput.Type;

export const ListRestoreJobsByProtectedResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: Schema.String,
      ByStatus: Schema.optionalKey(optionalRestJsonMember(RestoreJobStatus)),
      ByRecoveryPointCreationDateAfter: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ByRecoveryPointCreationDateBefore: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListRestoreJobsByProtectedResourceInput =
  typeof ListRestoreJobsByProtectedResourceInput.Type;

export const PutRestoreValidationResultInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestoreJobId: Schema.String,
      ValidationStatus: RestoreValidationStatus,
      ValidationStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
);

export type PutRestoreValidationResultInput =
  typeof PutRestoreValidationResultInput.Type;

export const DescribeRestoreJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      SourceResourceArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      Status: Schema.optionalKey(optionalRestJsonMember(RestoreJobStatus)),
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      PercentDone: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupSizeInBytes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ExpectedCompletionTimeMinutes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatedResourceArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      RecoveryPointCreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatedBy: Schema.optionalKey(optionalRestJsonMember(RestoreJobCreator)),
      ValidationStatus: Schema.optionalKey(
        optionalRestJsonMember(RestoreValidationStatus),
      ),
      ValidationStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      DeletionStatus: Schema.optionalKey(
        optionalRestJsonMember(RestoreDeletionStatus),
      ),
      DeletionStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IsParent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type DescribeRestoreJobResponseContent =
  typeof DescribeRestoreJobResponseContent.Type;

export const RestoreJobsListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceResourceArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Status: Schema.optionalKey(optionalRestJsonMember(RestoreJobStatus)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PercentDone: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupSizeInBytes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ExpectedCompletionTimeMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CreatedResourceArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    RecoveryPointCreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IsParent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatedBy: Schema.optionalKey(optionalRestJsonMember(RestoreJobCreator)),
    ValidationStatus: Schema.optionalKey(
      optionalRestJsonMember(RestoreValidationStatus),
    ),
    ValidationStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DeletionStatus: Schema.optionalKey(
      optionalRestJsonMember(RestoreDeletionStatus),
    ),
    DeletionStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "RestoreJobsListMember" }),
);

export type RestoreJobsListMember = typeof RestoreJobsListMember.Type;

export const GetPITRMalwareScanResultsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RecoveryPointArn: Schema.String,
      BackupVaultName: Schema.String,
      ScanEndTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      MalwareScanner: MalwareScanner,
    }),
);

export type GetPITRMalwareScanResultsInput =
  typeof GetPITRMalwareScanResultsInput.Type;

export const ScanSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
    ResourceTypes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String.check(schemaPattern_10)),
      ),
    ),
    ScannerRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ScanSetting" }),
);

export type ScanSetting = typeof ScanSetting.Type;

export const StartScanJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String,
    ContinuousScanEndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IamRoleArn: Schema.String,
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MalwareScanner: MalwareScanner,
    RecoveryPointArn: Schema.String,
    ScanBaseRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ScanMode: ScanMode,
    ScannerRoleArn: Schema.String,
  }),
);

export type StartScanJobInput = typeof StartScanJobInput.Type;

export const ScanAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanMode: Schema.optionalKey(optionalRestJsonMember(ScanMode)),
  }).annotate({ identifier: "ScanAction" }),
);

export type ScanAction = typeof ScanAction.Type;

export const GetBackupVaultNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SNSTopicArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupVaultEvents: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupVaultEvent)),
      ),
    }),
  );

export type GetBackupVaultNotificationsResponseContent =
  typeof GetBackupVaultNotificationsResponseContent.Type;

export const PutBackupVaultNotificationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      SNSTopicArn: Schema.String,
      BackupVaultEvents: Schema.Array(BackupVaultEvent),
    }),
  );

export type PutBackupVaultNotificationsInput =
  typeof PutBackupVaultNotificationsInput.Type;

export const GetRecoveryPointRestoreMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      RestoreMetadata: Schema.optionalKey(optionalRestJsonMember(Metadata)),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
    }),
  );

export type GetRecoveryPointRestoreMetadataResponseContent =
  typeof GetRecoveryPointRestoreMetadataResponseContent.Type;

export const GetRestoreJobMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Metadata: Schema.optionalKey(optionalRestJsonMember(Metadata)),
    }),
  );

export type GetRestoreJobMetadataResponseContent =
  typeof GetRestoreJobMetadataResponseContent.Type;

export const StartRestoreJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.String,
    Metadata: Metadata,
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    CopySourceTagsToRestoredResource: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }),
);

export type StartRestoreJobInput = typeof StartRestoreJobInput.Type;

export const BackupJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(BackupJobStatus)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Count: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StartTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "BackupJobSummary" }),
);

export type BackupJobSummary = typeof BackupJobSummary.Type;

export const ListBackupJobSummariesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(BackupJobStatus)),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      MessageCategory: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(AggregationPeriod),
      ),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListBackupJobSummariesInput =
  typeof ListBackupJobSummariesInput.Type;

export const ListBackupPlanTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanTemplatesList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupPlanTemplatesListMember)),
      ),
    }),
  );

export type ListBackupPlanTemplatesResponseContent =
  typeof ListBackupPlanTemplatesResponseContent.Type;

export const ListBackupSelectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupSelectionsList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupSelectionsListMember)),
      ),
    }),
  );

export type ListBackupSelectionsResponseContent =
  typeof ListBackupSelectionsResponseContent.Type;

export const ListCopyJobSummariesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(CopyJobStatus)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AggregationPeriod: Schema.optionalKey(
      optionalRestJsonMember(AggregationPeriod),
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListCopyJobSummariesInput = typeof ListCopyJobSummariesInput.Type;

export const CopyJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(CopyJobStatus)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Count: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StartTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "CopyJobSummary" }),
);

export type CopyJobSummary = typeof CopyJobSummary.Type;

export const ListCopyJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByState: Schema.optionalKey(optionalRestJsonMember(CopyJobState)),
    ByCreatedBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCreatedAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    ByDestinationVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ByAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    ByCompleteBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCompleteAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByMessageCategory: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    BySourceRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type ListCopyJobsInput = typeof ListCopyJobsInput.Type;

export const ListFrameworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Frameworks: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Framework)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListFrameworksResponseContent =
  typeof ListFrameworksResponseContent.Type;

export const ListProtectedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Results: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ProtectedResource)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListProtectedResourcesResponseContent =
  typeof ListProtectedResourcesResponseContent.Type;

export const ListProtectedResourcesByBackupVaultResponseContent =
  ListProtectedResourcesResponseContent;

export type ListProtectedResourcesByBackupVaultResponseContent =
  typeof ListProtectedResourcesByBackupVaultResponseContent.Type;

export const ListRecoveryPointsByLegalHoldResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecoveryPoints: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RecoveryPointMember)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListRecoveryPointsByLegalHoldResponseContent =
  typeof ListRecoveryPointsByLegalHoldResponseContent.Type;

export const ListRestoreJobSummariesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(RestoreJobState)),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(AggregationPeriod),
      ),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListRestoreJobSummariesInput =
  typeof ListRestoreJobSummariesInput.Type;

export const RestoreJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(RestoreJobState)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    Count: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StartTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "RestoreJobSummary" }),
);

export type RestoreJobSummary = typeof RestoreJobSummary.Type;

export const ListRestoreTestingPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RestoreTestingPlans: Schema.Array(RestoreTestingPlanForList),
    }),
  );

export type ListRestoreTestingPlansResponseContent =
  typeof ListRestoreTestingPlansResponseContent.Type;

export const ListRestoreTestingSelectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RestoreTestingSelections: Schema.Array(RestoreTestingSelectionForList),
    }),
  );

export type ListRestoreTestingSelectionsResponseContent =
  typeof ListRestoreTestingSelectionsResponseContent.Type;

export const ListScanJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ByAccountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByBackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ByCompleteAfter: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByCompleteBefore: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ByMalwareScanner: Schema.optionalKey(
      optionalRestJsonMember(MalwareScanner),
    ),
    ByRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ByResourceType: Schema.optionalKey(
      optionalRestJsonMember(ScanResourceType),
    ),
    ByScanResultStatus: Schema.optionalKey(
      optionalRestJsonMember(ScanResultStatus),
    ),
    ByState: Schema.optionalKey(optionalRestJsonMember(ScanState)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListScanJobsInput = typeof ListScanJobsInput.Type;

export const ScanResultInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScanResultStatus: ScanResultStatus,
  }).annotate({ identifier: "ScanResultInfo" }),
);

export type ScanResultInfo = typeof ScanResultInfo.Type;

export const ListScanJobSummariesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanResultStatus: Schema.optionalKey(
      optionalRestJsonMember(ScanResultStatus),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScanJobStatus)),
    AggregationPeriod: Schema.optionalKey(
      optionalRestJsonMember(AggregationPeriod),
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListScanJobSummariesInput = typeof ListScanJobSummariesInput.Type;

export const ScanJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScanJobStatus)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    Count: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StartTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanResultStatus: Schema.optionalKey(
      optionalRestJsonMember(ScanResultStatus),
    ),
  }).annotate({ identifier: "ScanJobSummary" }),
);

export type ScanJobSummary = typeof ScanJobSummary.Type;

export const ListTieringConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TieringConfigurations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(TieringConfigurationsListMember)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListTieringConfigurationsResponseContent =
  typeof ListTieringConfigurationsResponseContent.Type;

export const UpdateRecoveryPointIndexSettingsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      RecoveryPointArn: Schema.String,
      IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Index: Index,
    }),
  );

export type UpdateRecoveryPointIndexSettingsInput =
  typeof UpdateRecoveryPointIndexSettingsInput.Type;

export const UpdateRecoveryPointIndexSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
      Index: Schema.optionalKey(optionalRestJsonMember(Index)),
    }),
  );

export type UpdateRecoveryPointIndexSettingsResponseContent =
  typeof UpdateRecoveryPointIndexSettingsResponseContent.Type;

export const RecoveryPointSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VaultNames: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    ResourceIdentifiers: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    DateRange: Schema.optionalKey(optionalRestJsonMember(DateRange)),
  }).annotate({ identifier: "RecoveryPointSelection" }),
);

export type RecoveryPointSelection = typeof RecoveryPointSelection.Type;

export const TieringConfigurationInputForCreate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TieringConfigurationName: Schema.String.check(schemaPattern_7),
      BackupVaultName: Schema.String.check(schemaPattern_11),
      ResourceSelection: Schema.Array(ResourceSelection),
    }).annotate({ identifier: "TieringConfigurationInputForCreate" }),
  );

export type TieringConfigurationInputForCreate =
  typeof TieringConfigurationInputForCreate.Type;

export const TieringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TieringConfigurationName: Schema.String.check(schemaPattern_7),
    TieringConfigurationArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    BackupVaultName: Schema.String.check(schemaPattern_11),
    ResourceSelection: Schema.Array(ResourceSelection),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastUpdatedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "TieringConfiguration" }),
);

export type TieringConfiguration = typeof TieringConfiguration.Type;

export const TieringConfigurationInputForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceSelection: Schema.Array(ResourceSelection),
      BackupVaultName: Schema.String.check(schemaPattern_11),
    }).annotate({ identifier: "TieringConfigurationInputForUpdate" }),
  );

export type TieringConfigurationInputForUpdate =
  typeof TieringConfigurationInputForUpdate.Type;

export const Lifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MoveToColdStorageAfterDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    DeleteAfterDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    OptInToArchiveForSupportedResources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    DeleteAfterEvent: Schema.optionalKey(
      optionalRestJsonMember(LifecycleDeleteAfterEvent),
    ),
  }).annotate({ identifier: "Lifecycle" }),
);

export type Lifecycle = typeof Lifecycle.Type;

export const LatestMpaApprovalTeamUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MpaSessionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Status: Schema.optionalKey(optionalRestJsonMember(MpaSessionStatus)),
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      InitiationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ExpiryDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "LatestMpaApprovalTeamUpdate" }),
);

export type LatestMpaApprovalTeamUpdate =
  typeof LatestMpaApprovalTeamUpdate.Type;

export const ScanResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanJobState: Schema.optionalKey(optionalRestJsonMember(ScanJobState)),
    LastScanTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Findings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanFinding)),
    ),
  }).annotate({ identifier: "ScanResult" }),
);

export type ScanResult = typeof ScanResult.Type;

export const AggregatedScanResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedScan: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    Findings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanFinding)),
    ),
    LastComputed: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "AggregatedScanResult" }),
);

export type AggregatedScanResult = typeof AggregatedScanResult.Type;

export const ReportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReportJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ReportPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ReportTemplate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ReportDestination: Schema.optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
  }).annotate({ identifier: "ReportJob" }),
);

export type ReportJob = typeof ReportJob.Type;

export const ScheduledPlanExecutionMember = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExecutionTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      RuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RuleExecutionType: Schema.optionalKey(
        optionalRestJsonMember(RuleExecutionType),
      ),
    }).annotate({ identifier: "ScheduledPlanExecutionMember" }),
);

export type ScheduledPlanExecutionMember =
  typeof ScheduledPlanExecutionMember.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConditionType: ConditionType,
    ConditionKey: Schema.String,
    ConditionValue: Schema.String,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const Conditions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StringEquals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ConditionParameter)),
    ),
    StringNotEquals: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ConditionParameter)),
    ),
    StringLike: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ConditionParameter)),
    ),
    StringNotLike: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ConditionParameter)),
    ),
  }).annotate({ identifier: "Conditions" }),
);

export type Conditions = typeof Conditions.Type;

export const RestoreTestingRecoveryPointSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Algorithm: Schema.optionalKey(
        optionalRestJsonMember(RestoreTestingRecoveryPointSelectionAlgorithm),
      ),
      ExcludeVaults: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      IncludeVaults: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      RecoveryPointTypes: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RestoreTestingRecoveryPointType)),
      ),
      SelectionWindowDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingRecoveryPointSelection" }),
  );

export type RestoreTestingRecoveryPointSelection =
  typeof RestoreTestingRecoveryPointSelection.Type;

export const ProtectedResourceConditions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StringEquals: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(KeyValue)),
      ),
      StringNotEquals: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(KeyValue)),
      ),
    }).annotate({ identifier: "ProtectedResourceConditions" }),
);

export type ProtectedResourceConditions =
  typeof ProtectedResourceConditions.Type;

export const LatestRevokeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MpaSessionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Status: Schema.optionalKey(optionalRestJsonMember(MpaRevokeSessionStatus)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    InitiationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ExpiryDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "LatestRevokeRequest" }),
);

export type LatestRevokeRequest = typeof LatestRevokeRequest.Type;

export const ListBackupAccessPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupAccessPoints: Schema.Array(ListAccessPointsMember),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListBackupAccessPointsResponseContent =
  typeof ListBackupAccessPointsResponseContent.Type;

export const ListBackupAccessPointsByRecoveryPointResponseContent =
  ListBackupAccessPointsResponseContent;

export type ListBackupAccessPointsByRecoveryPointResponseContent =
  typeof ListBackupAccessPointsByRecoveryPointResponseContent.Type;

export const ListBackupAccessPointsByResourceResponseContent =
  ListBackupAccessPointsResponseContent;

export type ListBackupAccessPointsByResourceResponseContent =
  typeof ListBackupAccessPointsByResourceResponseContent.Type;

export const FrameworkControl = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ControlName: Schema.String,
    ControlInputParameters: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ControlInputParameter)),
    ),
    ControlScope: Schema.optionalKey(optionalRestJsonMember(ControlScope)),
  }).annotate({ identifier: "FrameworkControl" }),
);

export type FrameworkControl = typeof FrameworkControl.Type;

export const ListLegalHoldsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LegalHolds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(LegalHold)),
      ),
    }),
);

export type ListLegalHoldsResponseContent =
  typeof ListLegalHoldsResponseContent.Type;

export const DescribeReportPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReportPlan: Schema.optionalKey(optionalRestJsonMember(ReportPlan)),
    }),
  );

export type DescribeReportPlanResponseContent =
  typeof DescribeReportPlanResponseContent.Type;

export const ListReportPlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReportPlans: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ReportPlan)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListReportPlansResponseContent =
  typeof ListReportPlansResponseContent.Type;

export const CreateBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      AdvancedBackupSettings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
      ),
    }),
);

export type CreateBackupPlanResponseContent =
  typeof CreateBackupPlanResponseContent.Type;

export const BackupPlansListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    DeletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupPlanName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LastExecutionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    AdvancedBackupSettings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
    ),
  }).annotate({ identifier: "BackupPlansListMember" }),
);

export type BackupPlansListMember = typeof BackupPlansListMember.Type;

export const ListBackupVaultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupVaultList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupVaultListMember)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListBackupVaultsResponseContent =
  typeof ListBackupVaultsResponseContent.Type;

export const ListIndexedRecoveryPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexedRecoveryPoints: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(IndexedRecoveryPoint)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListIndexedRecoveryPointsResponseContent =
  typeof ListIndexedRecoveryPointsResponseContent.Type;

export const ListRestoreJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestoreJobs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RestoreJobsListMember)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListRestoreJobsResponseContent =
  typeof ListRestoreJobsResponseContent.Type;

export const ListRestoreJobsByProtectedResourceResponseContent =
  ListRestoreJobsResponseContent;

export type ListRestoreJobsByProtectedResourceResponseContent =
  typeof ListRestoreJobsByProtectedResourceResponseContent.Type;

export const UpdateBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      AdvancedBackupSettings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
      ),
      ScanSettings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ScanSetting)),
      ),
    }),
);

export type UpdateBackupPlanResponseContent =
  typeof UpdateBackupPlanResponseContent.Type;

export const ListBackupJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupJobSummaries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupJobSummary)),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListBackupJobSummariesResponseContent =
  typeof ListBackupJobSummariesResponseContent.Type;

export const ListCopyJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CopyJobSummaries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(CopyJobSummary)),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListCopyJobSummariesResponseContent =
  typeof ListCopyJobSummariesResponseContent.Type;

export const ListRestoreJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreJobSummaries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RestoreJobSummary)),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListRestoreJobSummariesResponseContent =
  typeof ListRestoreJobSummariesResponseContent.Type;

export const DescribeScanJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.String,
      BackupVaultArn: Schema.String,
      BackupVaultName: Schema.String,
      CompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ContinuousScanEndTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ContinuousScanStartTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatedBy: ScanJobCreator,
      CreationDate: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      IamRoleArn: Schema.String,
      MalwareScanner: MalwareScanner,
      RecoveryPointArn: Schema.String,
      ResourceArn: Schema.String,
      ResourceName: Schema.String,
      ResourceType: ScanResourceType,
      ScanBaseRecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ScanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ScanJobId: Schema.String,
      ScanMode: ScanMode,
      ScanResult: Schema.optionalKey(optionalRestJsonMember(ScanResultInfo)),
      ScannerRoleArn: Schema.String,
      State: ScanState,
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type DescribeScanJobResponseContent =
  typeof DescribeScanJobResponseContent.Type;

export const GetPITRMalwareScanResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScanEndTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      ScanResult: ScanResultInfo,
      LastScanJobTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ScanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ScanMode: Schema.optionalKey(optionalRestJsonMember(ScanMode)),
    }),
  );

export type GetPITRMalwareScanResultsResponseContent =
  typeof GetPITRMalwareScanResultsResponseContent.Type;

export const ScanJob = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String,
    BackupVaultArn: Schema.String,
    BackupVaultName: Schema.String,
    CompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ContinuousScanEndTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ContinuousScanStartTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CreatedBy: ScanJobCreator,
    CreationDate: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    IamRoleArn: Schema.String,
    MalwareScanner: MalwareScanner,
    RecoveryPointArn: Schema.String,
    ResourceArn: Schema.String,
    ResourceName: Schema.String,
    ResourceType: ScanResourceType,
    ScanBaseRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ScanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ScanJobId: Schema.String,
    ScanMode: ScanMode,
    ScanResult: Schema.optionalKey(optionalRestJsonMember(ScanResultInfo)),
    ScannerRoleArn: Schema.String,
    State: Schema.optionalKey(optionalRestJsonMember(ScanState)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ScanJob" }),
);

export type ScanJob = typeof ScanJob.Type;

export const ListScanJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScanJobSummaries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ScanJobSummary)),
      ),
      AggregationPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListScanJobSummariesResponseContent =
  typeof ListScanJobSummariesResponseContent.Type;

export const CreateLegalHoldInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Title: Schema.String,
    Description: Schema.String,
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RecoveryPointSelection: Schema.optionalKey(
      optionalRestJsonMember(RecoveryPointSelection),
    ),
    Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateLegalHoldInput = typeof CreateLegalHoldInput.Type;

export const CreateLegalHoldResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Title: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Status: Schema.optionalKey(optionalRestJsonMember(LegalHoldStatus)),
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LegalHoldId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LegalHoldArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      RecoveryPointSelection: Schema.optionalKey(
        optionalRestJsonMember(RecoveryPointSelection),
      ),
    }),
);

export type CreateLegalHoldResponseContent =
  typeof CreateLegalHoldResponseContent.Type;

export const GetLegalHoldResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Title: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Status: Schema.optionalKey(optionalRestJsonMember(LegalHoldStatus)),
      Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CancelDescription: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      LegalHoldId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LegalHoldArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CancellationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      RetainRecordUntil: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      RecoveryPointSelection: Schema.optionalKey(
        optionalRestJsonMember(RecoveryPointSelection),
      ),
    }),
);

export type GetLegalHoldResponseContent =
  typeof GetLegalHoldResponseContent.Type;

export const CreateTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TieringConfiguration: TieringConfigurationInputForCreate,
      TieringConfigurationTags: Schema.optionalKey(
        optionalRestJsonMember(Tags),
      ),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
);

export type CreateTieringConfigurationInput =
  typeof CreateTieringConfigurationInput.Type;

export const GetTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TieringConfiguration: Schema.optionalKey(
        optionalRestJsonMember(TieringConfiguration),
      ),
    }),
  );

export type GetTieringConfigurationResponseContent =
  typeof GetTieringConfigurationResponseContent.Type;

export const UpdateTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TieringConfigurationName: Schema.String.check(schemaPattern_7),
      TieringConfiguration: TieringConfigurationInputForUpdate,
    }),
);

export type UpdateTieringConfigurationInput =
  typeof UpdateTieringConfigurationInput.Type;

export const DescribeBackupJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
      ),
      BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      RecoveryPointLifecycle: Schema.optionalKey(
        optionalRestJsonMember(Lifecycle),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VaultType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VaultLockState: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      EncryptionKeyArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IsEncrypted: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(BackupJobState)),
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      PercentDone: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupSizeInBytes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreatedBy: Schema.optionalKey(
        optionalRestJsonMember(RecoveryPointCreator),
      ),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      BytesTransferred: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ExpectedCompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      StartBy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
      BackupType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      IsParent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      NumberOfChildJobs: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ChildJobsInState: Schema.optionalKey(
        optionalRestJsonMember(BackupJobChildJobsInState),
      ),
      ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      InitiationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      MessageCategory: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type DescribeBackupJobResponseContent =
  typeof DescribeBackupJobResponseContent.Type;

export const StartBackupJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupVaultName: Schema.String.check(schemaPattern),
    LogicallyAirGappedBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ResourceArn: Schema.String,
    IamRoleArn: Schema.String,
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    StartWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompleteWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
    Index: Schema.optionalKey(optionalRestJsonMember(Index)),
  }),
);

export type StartBackupJobInput = typeof StartBackupJobInput.Type;

export const StartCopyJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.String,
    SourceBackupVaultName: Schema.String.check(schemaPattern),
    DestinationBackupVaultArn: Schema.String,
    IamRoleArn: Schema.String,
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  }),
);

export type StartCopyJobInput = typeof StartCopyJobInput.Type;

export const UpdateRecoveryPointLifecycleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.String.check(schemaPattern),
      RecoveryPointArn: Schema.String,
      Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    }),
  );

export type UpdateRecoveryPointLifecycleInput =
  typeof UpdateRecoveryPointLifecycleInput.Type;

export const UpdateRecoveryPointLifecycleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
      CalculatedLifecycle: Schema.optionalKey(
        optionalRestJsonMember(CalculatedLifecycle),
      ),
    }),
  );

export type UpdateRecoveryPointLifecycleResponseContent =
  typeof UpdateRecoveryPointLifecycleResponseContent.Type;

export const CopyJob = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    CopyJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    SourceRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationVaultType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationVaultLockState: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationEncryptionKeyArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    DestinationRecoveryPointLifecycle: Schema.optionalKey(
      optionalRestJsonMember(Lifecycle),
    ),
    ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(CopyJobState)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupSizeInBytes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatedBy: Schema.optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    CreatedByBackupJobId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IsParent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    CompositeMemberIdentifier: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    NumberOfChildJobs: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ChildJobsInState: Schema.optionalKey(
      optionalRestJsonMember(CopyJobChildJobsInState),
    ),
    ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "CopyJob" }),
);

export type CopyJob = typeof CopyJob.Type;

export const BackupJob = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_9)),
    ),
    BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VaultType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VaultLockState: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RecoveryPointLifecycle: Schema.optionalKey(
      optionalRestJsonMember(Lifecycle),
    ),
    EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IsEncrypted: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(BackupJobState)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PercentDone: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupSizeInBytes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreatedBy: Schema.optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    ExpectedCompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StartBy: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    BytesTransferred: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
    BackupType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IsParent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    InitiationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "BackupJob" }),
);

export type BackupJob = typeof BackupJob.Type;

export const CopyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    DestinationBackupVaultArn: Schema.String,
  }).annotate({ identifier: "CopyAction" }),
);

export type CopyAction = typeof CopyAction.Type;

export const DescribeBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
      VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
      EncryptionKeyArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      NumberOfRecoveryPoints: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      Locked: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      MinRetentionDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      MaxRetentionDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LockDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      SourceBackupVaultArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      MpaApprovalTeamArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      MpaSessionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LatestMpaApprovalTeamUpdate: Schema.optionalKey(
        optionalRestJsonMember(LatestMpaApprovalTeamUpdate),
      ),
      EncryptionKeyType: Schema.optionalKey(
        optionalRestJsonMember(EncryptionKeyType),
      ),
    }),
  );

export type DescribeBackupVaultResponseContent =
  typeof DescribeBackupVaultResponseContent.Type;

export const DescribeRecoveryPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      BackupVaultName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      SourceBackupVaultArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ResourceType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
      ),
      CreatedBy: Schema.optionalKey(
        optionalRestJsonMember(RecoveryPointCreator),
      ),
      IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Status: Schema.optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
      StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      InitiationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CompletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      BackupSizeInBytes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CalculatedLifecycle: Schema.optionalKey(
        optionalRestJsonMember(CalculatedLifecycle),
      ),
      Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
      EncryptionKeyArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IsEncrypted: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      StorageClass: Schema.optionalKey(optionalRestJsonMember(StorageClass)),
      LastRestoreTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ParentRecoveryPointArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CompositeMemberIdentifier: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IsParent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
      IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
      IndexStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      EncryptionKeyType: Schema.optionalKey(
        optionalRestJsonMember(EncryptionKeyType),
      ),
      ScanResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(ScanResult).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeRecoveryPointResponseContent =
  typeof DescribeRecoveryPointResponseContent.Type;

export const RecoveryPointByBackupVault = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_10)),
    ),
    CreatedBy: Schema.optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Status: Schema.optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    InitiationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    BackupSizeInBytes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CalculatedLifecycle: Schema.optionalKey(
      optionalRestJsonMember(CalculatedLifecycle),
    ),
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IsEncrypted: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    LastRestoreTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ParentRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    CompositeMemberIdentifier: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    IsParent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
    IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    EncryptionKeyType: Schema.optionalKey(
      optionalRestJsonMember(EncryptionKeyType),
    ),
    AggregatedScanResult: Schema.optionalKey(
      optionalRestJsonMember(AggregatedScanResult),
    ),
  }).annotate({ identifier: "RecoveryPointByBackupVault" }),
);

export type RecoveryPointByBackupVault = typeof RecoveryPointByBackupVault.Type;

export const RecoveryPointByResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Status: Schema.optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BackupSizeBytes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    IsParent: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    ParentRecoveryPointArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
    IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    EncryptionKeyType: Schema.optionalKey(
      optionalRestJsonMember(EncryptionKeyType),
    ),
    AggregatedScanResult: Schema.optionalKey(
      optionalRestJsonMember(AggregatedScanResult),
    ),
  }).annotate({ identifier: "RecoveryPointByResource" }),
);

export type RecoveryPointByResource = typeof RecoveryPointByResource.Type;

export const DescribeReportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReportJob: Schema.optionalKey(optionalRestJsonMember(ReportJob)),
    }),
  );

export type DescribeReportJobResponseContent =
  typeof DescribeReportJobResponseContent.Type;

export const ListReportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReportJobs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ReportJob)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListReportJobsResponseContent =
  typeof ListReportJobsResponseContent.Type;

export const BackupSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SelectionName: Schema.String.check(schemaPattern_10),
    IamRoleArn: Schema.String,
    Resources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    ListOfTags: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Condition)),
    ),
    NotResources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Conditions: Schema.optionalKey(optionalRestJsonMember(Conditions)),
  }).annotate({ identifier: "BackupSelection" }),
);

export type BackupSelection = typeof BackupSelection.Type;

export const RestoreTestingPlanForCreate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RecoveryPointSelection: RestoreTestingRecoveryPointSelection,
      RestoreTestingPlanName: Schema.String,
      ScheduleExpression: Schema.String,
      ScheduleExpressionTimezone: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      StartWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingPlanForCreate" }),
);

export type RestoreTestingPlanForCreate =
  typeof RestoreTestingPlanForCreate.Type;

export const RestoreTestingPlanForGet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LastExecutionTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastUpdateTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    RecoveryPointSelection: RestoreTestingRecoveryPointSelection,
    RestoreTestingPlanArn: Schema.String,
    RestoreTestingPlanName: Schema.String,
    ScheduleExpression: Schema.String,
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    StartWindowHours: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "RestoreTestingPlanForGet" }),
);

export type RestoreTestingPlanForGet = typeof RestoreTestingPlanForGet.Type;

export const RestoreTestingPlanForUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RecoveryPointSelection: Schema.optionalKey(
        optionalRestJsonMember(RestoreTestingRecoveryPointSelection),
      ),
      ScheduleExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ScheduleExpressionTimezone: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      StartWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingPlanForUpdate" }),
);

export type RestoreTestingPlanForUpdate =
  typeof RestoreTestingPlanForUpdate.Type;

export const RestoreTestingSelectionForCreate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IamRoleArn: Schema.String,
      ProtectedResourceArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      ProtectedResourceConditions: Schema.optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      ProtectedResourceType: Schema.String,
      RestoreMetadataOverrides: Schema.optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      RestoreTestingSelectionName: Schema.String,
      ValidationWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForCreate" }),
  );

export type RestoreTestingSelectionForCreate =
  typeof RestoreTestingSelectionForCreate.Type;

export const RestoreTestingSelectionForGet = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IamRoleArn: Schema.String,
      ProtectedResourceArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      ProtectedResourceConditions: Schema.optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      ProtectedResourceType: Schema.String,
      RestoreMetadataOverrides: Schema.optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelectionName: Schema.String,
      ValidationWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForGet" }),
);

export type RestoreTestingSelectionForGet =
  typeof RestoreTestingSelectionForGet.Type;

export const RestoreTestingSelectionForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ProtectedResourceArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      ProtectedResourceConditions: Schema.optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      RestoreMetadataOverrides: Schema.optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      ValidationWindowHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForUpdate" }),
  );

export type RestoreTestingSelectionForUpdate =
  typeof RestoreTestingSelectionForUpdate.Type;

export const RestoreAccessBackupVaultListMember =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreAccessBackupVaultArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      ApprovalDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
      LatestRevokeRequest: Schema.optionalKey(
        optionalRestJsonMember(LatestRevokeRequest),
      ),
    }).annotate({ identifier: "RestoreAccessBackupVaultListMember" }),
  );

export type RestoreAccessBackupVaultListMember =
  typeof RestoreAccessBackupVaultListMember.Type;

export const CreateFrameworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FrameworkName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
    FrameworkDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    FrameworkControls: Schema.Array(FrameworkControl),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    FrameworkTags: Schema.optionalKey(optionalRestJsonMember(StringMap)),
  }),
);

export type CreateFrameworkInput = typeof CreateFrameworkInput.Type;

export const DescribeFrameworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FrameworkName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      FrameworkDescription: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
            schemaPattern_6,
          ),
        ),
      ),
      FrameworkControls: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FrameworkControl)),
      ),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      DeploymentStatus: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      FrameworkStatus: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      IdempotencyToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type DescribeFrameworkResponseContent =
  typeof DescribeFrameworkResponseContent.Type;

export const UpdateFrameworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FrameworkName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_5,
    ),
    FrameworkDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    FrameworkControls: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(FrameworkControl)),
    ),
    IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateFrameworkInput = typeof UpdateFrameworkInput.Type;

export const ListBackupPlanVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanVersionsList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupPlansListMember)),
      ),
    }),
  );

export type ListBackupPlanVersionsResponseContent =
  typeof ListBackupPlanVersionsResponseContent.Type;

export const ListBackupPlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlansList: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupPlansListMember)),
      ),
    }),
);

export type ListBackupPlansResponseContent =
  typeof ListBackupPlansResponseContent.Type;

export const ListScanJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ScanJobs: Schema.Array(ScanJob),
    }),
);

export type ListScanJobsResponseContent =
  typeof ListScanJobsResponseContent.Type;

export const DescribeCopyJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CopyJob: Schema.optionalKey(optionalRestJsonMember(CopyJob)),
    }),
);

export type DescribeCopyJobResponseContent =
  typeof DescribeCopyJobResponseContent.Type;

export const ListCopyJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CopyJobs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(CopyJob)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListCopyJobsResponseContent =
  typeof ListCopyJobsResponseContent.Type;

export const ListBackupJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupJobs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BackupJob)),
      ),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListBackupJobsResponseContent =
  typeof ListBackupJobsResponseContent.Type;

export const BackupRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleName: Schema.String.check(schemaPattern_10),
    TargetBackupVaultName: Schema.String.check(schemaPattern),
    TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ScheduleExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    StartWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    CopyActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(CopyAction)),
    ),
    EnableContinuousBackup: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    IndexActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(IndexAction)),
    ),
    ScanActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanAction)),
    ),
  }).annotate({ identifier: "BackupRuleInput" }),
);

export type BackupRuleInput = typeof BackupRuleInput.Type;

export const BackupRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleName: Schema.String.check(schemaPattern_10),
    TargetBackupVaultName: Schema.String.check(schemaPattern),
    TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    ScheduleExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    StartWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    CompletionWindowMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    RuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CopyActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(CopyAction)),
    ),
    EnableContinuousBackup: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    IndexActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(IndexAction)),
    ),
    ScanActions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanAction)),
    ),
  }).annotate({ identifier: "BackupRule" }),
);

export type BackupRule = typeof BackupRule.Type;

export const ListRecoveryPointsByBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPoints: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RecoveryPointByBackupVault)),
      ),
    }),
  );

export type ListRecoveryPointsByBackupVaultResponseContent =
  typeof ListRecoveryPointsByBackupVaultResponseContent.Type;

export const ListRecoveryPointsByResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RecoveryPoints: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RecoveryPointByResource)),
      ),
    }),
  );

export type ListRecoveryPointsByResourceResponseContent =
  typeof ListRecoveryPointsByResourceResponseContent.Type;

export const CreateBackupSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.String,
    BackupSelection: BackupSelection,
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateBackupSelectionInput = typeof CreateBackupSelectionInput.Type;

export const GetBackupSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupSelection: Schema.optionalKey(
        optionalRestJsonMember(BackupSelection),
      ),
      SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type GetBackupSelectionResponseContent =
  typeof GetBackupSelectionResponseContent.Type;

export const CreateRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      RestoreTestingPlan: RestoreTestingPlanForCreate,
      Tags: Schema.optionalKey(optionalRestJsonMember(SensitiveStringMap)),
    }),
);

export type CreateRestoreTestingPlanInput =
  typeof CreateRestoreTestingPlanInput.Type;

export const GetRestoreTestingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreTestingPlan: RestoreTestingPlanForGet,
    }),
  );

export type GetRestoreTestingPlanResponseContent =
  typeof GetRestoreTestingPlanResponseContent.Type;

export const UpdateRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RestoreTestingPlan: RestoreTestingPlanForUpdate,
      RestoreTestingPlanName: Schema.String,
    }),
);

export type UpdateRestoreTestingPlanInput =
  typeof UpdateRestoreTestingPlanInput.Type;

export const CreateRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelection: RestoreTestingSelectionForCreate,
    }),
  );

export type CreateRestoreTestingSelectionInput =
  typeof CreateRestoreTestingSelectionInput.Type;

export const GetRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreTestingSelection: RestoreTestingSelectionForGet,
    }),
  );

export type GetRestoreTestingSelectionResponseContent =
  typeof GetRestoreTestingSelectionResponseContent.Type;

export const UpdateRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RestoreTestingPlanName: Schema.String,
      RestoreTestingSelection: RestoreTestingSelectionForUpdate,
      RestoreTestingSelectionName: Schema.String,
    }),
  );

export type UpdateRestoreTestingSelectionInput =
  typeof UpdateRestoreTestingSelectionInput.Type;

export const ListRestoreAccessBackupVaultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RestoreAccessBackupVaults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(RestoreAccessBackupVaultListMember),
        ),
      ),
    }),
  );

export type ListRestoreAccessBackupVaultsResponseContent =
  typeof ListRestoreAccessBackupVaultsResponseContent.Type;

export const BackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanName: Schema.String,
    Rules: Schema.Array(BackupRuleInput),
    AdvancedBackupSettings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
    ),
    ScanSettings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanSetting)),
    ),
  }).annotate({ identifier: "BackupPlanInput" }),
);

export type BackupPlanInput = typeof BackupPlanInput.Type;

export const BackupPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanName: Schema.String,
    Rules: Schema.Array(BackupRule),
    AdvancedBackupSettings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
    ),
    ScanSettings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ScanSetting)),
    ),
  }).annotate({ identifier: "BackupPlan" }),
);

export type BackupPlan = typeof BackupPlan.Type;

export const CreateBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlan: BackupPlanInput,
    BackupPlanTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateBackupPlanInput = typeof CreateBackupPlanInput.Type;

export const UpdateBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupPlanId: Schema.String,
    BackupPlan: BackupPlanInput,
  }),
);

export type UpdateBackupPlanInput = typeof UpdateBackupPlanInput.Type;

export const GetBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BackupPlan: Schema.optionalKey(optionalRestJsonMember(BackupPlan)),
      BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreatorRequestId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      DeletionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LastExecutionDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      AdvancedBackupSettings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
      ),
      ScheduledRunsPreview: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ScheduledPlanExecutionMember)),
      ),
    }),
);

export type GetBackupPlanResponseContent =
  typeof GetBackupPlanResponseContent.Type;

export const GetBackupPlanFromJSONResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupPlan: Schema.optionalKey(optionalRestJsonMember(BackupPlan)),
    }),
  );

export type GetBackupPlanFromJSONResponseContent =
  typeof GetBackupPlanFromJSONResponseContent.Type;

export const GetBackupPlanFromTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupPlanDocument: Schema.optionalKey(
        optionalRestJsonMember(BackupPlan),
      ),
    }),
  );

export type GetBackupPlanFromTemplateResponseContent =
  typeof GetBackupPlanFromTemplateResponseContent.Type;
