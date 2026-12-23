// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:).+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+([.\\-][a-z0-9]+)*$", "u")),
);

export const AssociateBackupVaultMpaApprovalTeamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      MpaApprovalTeamArn: Schema_String,
      RequesterComment: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type AssociateBackupVaultMpaApprovalTeamInput =
  typeof AssociateBackupVaultMpaApprovalTeamInput.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Code: optionalKey(optionalRestJsonMember(Schema_String)),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
      Type: optionalKey(optionalRestJsonMember(Schema_String)),
      Context: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    LegalHoldId: Schema_String,
    CancelDescription: Schema_String,
    RetainRecordInDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type CancelLegalHoldInput = typeof CancelLegalHoldInput.Type;

export const InvalidResourceStateException = InvalidParameterValueException;

export type InvalidResourceStateException =
  typeof InvalidResourceStateException.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    Context: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = InvalidParameterValueException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateBackupSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SelectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateBackupSelectionResponseContent =
  typeof CreateBackupSelectionResponseContent.Type;

export const CreateBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateBackupVaultResponseContent =
  typeof CreateBackupVaultResponseContent.Type;

export const CreateFrameworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FrameworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateFrameworkResponseContent =
  typeof CreateFrameworkResponseContent.Type;

export const CreateLocalBackupVaultResponseContent =
  CreateBackupVaultResponseContent;

export type CreateLocalBackupVaultResponseContent =
  typeof CreateLocalBackupVaultResponseContent.Type;

export const CreateReportPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReportPlanName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      ReportPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateReportPlanResponseContent =
  typeof CreateReportPlanResponseContent.Type;

export const CreateRestoreTestingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RestoreTestingPlanArn: Schema_String,
      RestoreTestingPlanName: Schema_String,
    }),
  );

export type CreateRestoreTestingPlanResponseContent =
  typeof CreateRestoreTestingPlanResponseContent.Type;

export const CreateRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RestoreTestingPlanArn: Schema_String,
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelectionName: Schema_String,
    }),
  );

export type CreateRestoreTestingSelectionResponseContent =
  typeof CreateRestoreTestingSelectionResponseContent.Type;

export const CreateTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TieringConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TieringConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateTieringConfigurationResponseContent =
  typeof CreateTieringConfigurationResponseContent.Type;

export const DeleteBackupAccessPointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessPointArn: Schema_String.check(schemaPattern_4),
    }),
);

export type DeleteBackupAccessPointInput =
  typeof DeleteBackupAccessPointInput.Type;

export const DeleteBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: Schema_String,
  }),
);

export type DeleteBackupPlanInput = typeof DeleteBackupPlanInput.Type;

export const DeleteBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DeletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteBackupPlanResponseContent =
  typeof DeleteBackupPlanResponseContent.Type;

export const DeleteBackupSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: Schema_String,
    SelectionId: Schema_String,
  }),
);

export type DeleteBackupSelectionInput = typeof DeleteBackupSelectionInput.Type;

export const DeleteBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String,
  }),
);

export type DeleteBackupVaultInput = typeof DeleteBackupVaultInput.Type;

export const DeleteBackupVaultAccessPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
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
  Struct({
    FrameworkName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }),
);

export type DeleteFrameworkInput = typeof DeleteFrameworkInput.Type;

export const DeleteRecoveryPointInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String.check(schemaPattern),
    RecoveryPointArn: Schema_String,
  }),
);

export type DeleteRecoveryPointInput = typeof DeleteRecoveryPointInput.Type;

export const DeleteReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportPlanName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }),
);

export type DeleteReportPlanInput = typeof DeleteReportPlanInput.Type;

export const DeleteRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RestoreTestingPlanName: Schema_String,
    }),
);

export type DeleteRestoreTestingPlanInput =
  typeof DeleteRestoreTestingPlanInput.Type;

export const DeleteRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelectionName: Schema_String,
    }),
  );

export type DeleteRestoreTestingSelectionInput =
  typeof DeleteRestoreTestingSelectionInput.Type;

export const DeleteTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TieringConfigurationName: Schema_String.check(schemaPattern_7),
    }),
);

export type DeleteTieringConfigurationInput =
  typeof DeleteTieringConfigurationInput.Type;

export const DescribeBackupAccessPointInput = DeleteBackupAccessPointInput;

export type DescribeBackupAccessPointInput =
  typeof DescribeBackupAccessPointInput.Type;

export const DescribeBackupJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupJobId: Schema_String,
  }),
);

export type DescribeBackupJobInput = typeof DescribeBackupJobInput.Type;

export const DependencyFailureException = InvalidParameterValueException;

export type DependencyFailureException = typeof DependencyFailureException.Type;

export const DescribeBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String,
    BackupVaultAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeBackupVaultInput = typeof DescribeBackupVaultInput.Type;

export const DescribeCopyJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CopyJobId: Schema_String,
  }),
);

export type DescribeCopyJobInput = typeof DescribeCopyJobInput.Type;

export const DescribeFrameworkInput = DeleteFrameworkInput;

export type DescribeFrameworkInput = typeof DescribeFrameworkInput.Type;

export const DescribeGlobalSettingsInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type DescribeGlobalSettingsInput =
  typeof DescribeGlobalSettingsInput.Type;

export const DescribeProtectedResourceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String,
    }),
);

export type DescribeProtectedResourceInput =
  typeof DescribeProtectedResourceInput.Type;

export const DescribeProtectedResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      LastBackupTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      LastBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      LastRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      LatestRestoreExecutionTimeMinutes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LatestRestoreJobCreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LatestRestoreRecoveryPointCreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeProtectedResourceResponseContent =
  typeof DescribeProtectedResourceResponseContent.Type;

export const DescribeRecoveryPointInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String.check(schemaPattern),
    RecoveryPointArn: Schema_String,
    BackupVaultAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type DescribeRecoveryPointInput = typeof DescribeRecoveryPointInput.Type;

export const DescribeRegionSettingsInput = DescribeGlobalSettingsInput;

export type DescribeRegionSettingsInput =
  typeof DescribeRegionSettingsInput.Type;

export const DescribeReportJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportJobId: Schema_String,
  }),
);

export type DescribeReportJobInput = typeof DescribeReportJobInput.Type;

export const DescribeReportPlanInput = DeleteReportPlanInput;

export type DescribeReportPlanInput = typeof DescribeReportPlanInput.Type;

export const DescribeRestoreJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RestoreJobId: Schema_String,
  }),
);

export type DescribeRestoreJobInput = typeof DescribeRestoreJobInput.Type;

export const DescribeScanJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScanJobId: Schema_String,
  }),
);

export type DescribeScanJobInput = typeof DescribeScanJobInput.Type;

export const DisassociateBackupVaultMpaApprovalTeamInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      RequesterComment: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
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
    Struct({
      BackupPlanTemplateJson: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type ExportBackupPlanTemplateResponseContent =
  typeof ExportBackupPlanTemplateResponseContent.Type;

export const GetBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: Schema_String,
    VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxScheduledRunsPreview: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type GetBackupPlanInput = typeof GetBackupPlanInput.Type;

export const GetBackupPlanFromJSONInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanTemplateJson: Schema_String,
  }),
);

export type GetBackupPlanFromJSONInput = typeof GetBackupPlanFromJSONInput.Type;

export const GetBackupPlanFromTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupPlanTemplateId: Schema_String,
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
    Struct({
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Policy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBackupVaultAccessPolicyResponseContent =
  typeof GetBackupVaultAccessPolicyResponseContent.Type;

export const GetBackupVaultNotificationsInput =
  DeleteBackupVaultAccessPolicyInput;

export type GetBackupVaultNotificationsInput =
  typeof GetBackupVaultNotificationsInput.Type;

export const GetLegalHoldInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LegalHoldId: Schema_String,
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
    Struct({
      BackupVaultAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultName: Schema_String,
      RecoveryPointArn: Schema_String,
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
    Struct({
      ResourceTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)),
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
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBackupAccessPointsRequest =
  typeof ListBackupAccessPointsRequest.Type;

export const ListBackupAccessPointsByRecoveryPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: Schema_String.check(schemaPattern_3),
    }),
  );

export type ListBackupAccessPointsByRecoveryPointRequest =
  typeof ListBackupAccessPointsByRecoveryPointRequest.Type;

export const ListBackupAccessPointsByResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceArn: Schema_String.check(schemaPattern_8),
    }),
  );

export type ListBackupAccessPointsByResourceRequest =
  typeof ListBackupAccessPointsByResourceRequest.Type;

export const ListBackupPlanTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      BackupPlanId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    IncludeDeleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListBackupPlansInput = typeof ListBackupPlansInput.Type;

export const ListBackupSelectionsInput = ListBackupPlanVersionsInput;

export type ListBackupSelectionsInput = typeof ListBackupSelectionsInput.Type;

export const ListFrameworksInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      BackupVaultAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      BackupVaultAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ByResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ByResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      ByBackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      ByCreatedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ByCreatedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ByParentRecoveryPointArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type ListRecoveryPointsByBackupVaultInput =
  typeof ListRecoveryPointsByBackupVaultInput.Type;

export const ListRecoveryPointsByLegalHoldInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LegalHoldId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      ResourceArn: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      ManagedByAWSBackupOnly: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type ListRecoveryPointsByResourceInput =
  typeof ListRecoveryPointsByResourceInput.Type;

export const ListReportJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ByReportPlanName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    ByCreationBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCreationAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListReportJobsInput = typeof ListReportJobsInput.Type;

export const ListReportPlansInput = ListFrameworksInput;

export type ListReportPlansInput = typeof ListReportPlansInput.Type;

export const ListRestoreAccessBackupVaultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreTestingPlanName: Schema_String,
    }),
  );

export type ListRestoreTestingSelectionsInput =
  typeof ListRestoreTestingSelectionsInput.Type;

export const ListTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      Policy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type PutBackupVaultAccessPolicyInput =
  typeof PutBackupVaultAccessPolicyInput.Type;

export const PutBackupVaultLockConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      MinRetentionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MaxRetentionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ChangeableForDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type PutBackupVaultLockConfigurationInput =
  typeof PutBackupVaultLockConfigurationInput.Type;

export const RevokeRestoreAccessBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      RestoreAccessBackupVaultArn: Schema_String,
      RequesterComment: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type RevokeRestoreAccessBackupVaultInput =
  typeof RevokeRestoreAccessBackupVaultInput.Type;

export const StartBackupJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      IsParent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type StartBackupJobResponseContent =
  typeof StartBackupJobResponseContent.Type;

export const StartCopyJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CopyJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      IsParent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type StartCopyJobResponseContent =
  typeof StartCopyJobResponseContent.Type;

export const StartReportJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportPlanName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartReportJobInput = typeof StartReportJobInput.Type;

export const StartReportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReportJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartReportJobResponseContent =
  typeof StartReportJobResponseContent.Type;

export const StartRestoreJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RestoreJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartRestoreJobResponseContent =
  typeof StartRestoreJobResponseContent.Type;

export const StartScanJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ScanJobId: Schema_String,
    }),
);

export type StartScanJobResponseContent =
  typeof StartScanJobResponseContent.Type;

export const StopBackupJobInput = DescribeBackupJobInput;

export type StopBackupJobInput = typeof StopBackupJobInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeyList: Schema_Array(Schema_String).annotate({ format: "password" }),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateFrameworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FrameworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RestoreTestingPlanArn: Schema_String,
      RestoreTestingPlanName: Schema_String,
      UpdateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateRestoreTestingPlanResponseContent =
  typeof UpdateRestoreTestingPlanResponseContent.Type;

export const UpdateRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RestoreTestingPlanArn: Schema_String,
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelectionName: Schema_String,
      UpdateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateRestoreTestingSelectionResponseContent =
  typeof UpdateRestoreTestingSelectionResponseContent.Type;

export const UpdateTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TieringConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TieringConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateTieringConfigurationResponseContent =
  typeof UpdateTieringConfigurationResponseContent.Type;

export const AccessPointMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1)))
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
        identifier: "AccessPointMetadataMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AccessPointMetadataMap = typeof AccessPointMetadataMap.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(200).annotate({
        expected: "a value with at most 200 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const AccessPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessPointStatus" }),
);

export type AccessPointStatus = typeof AccessPointStatus.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "stringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const LegalHoldStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LegalHoldStatus" }),
);

export type LegalHoldStatus = typeof LegalHoldStatus.Type;

export const VaultState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VaultState" }),
);

export type VaultState = typeof VaultState.Type;

export const ReportDeliveryChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: Schema_String,
    S3KeyPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    Formats: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ReportDeliveryChannel" }),
);

export type ReportDeliveryChannel = typeof ReportDeliveryChannel.Type;

export const ReportSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportTemplate: Schema_String,
    FrameworkArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NumberOfFrameworks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Accounts: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    OrganizationUnits: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Regions: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ReportSetting" }),
);

export type ReportSetting = typeof ReportSetting.Type;

export const SensitiveStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "SensitiveStringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SensitiveStringMap = typeof SensitiveStringMap.Type;

export const BackupJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BackupJobState" }),
);

export type BackupJobState = typeof BackupJobState.Type;

export const RecoveryPointCreator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupPlanName: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupPlanVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupRuleId: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupRuleName: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupRuleCron: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupRuleTimezone: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RecoveryPointCreator" }),
);

export type RecoveryPointCreator = typeof RecoveryPointCreator.Type;

export const BackupOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_10)).check(
    isPropertyNames(Schema_String.check(schemaPattern_10)).annotate({
      identifier: "BackupOptions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BackupOptions = typeof BackupOptions.Type;

export const BackupJobChildJobsInState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "BackupJobChildJobsInState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BackupJobChildJobsInState = typeof BackupJobChildJobsInState.Type;

export const VaultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VaultType" }),
);

export type VaultType = typeof VaultType.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const GlobalSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "GlobalSettings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GlobalSettings = typeof GlobalSettings.Type;

export const RecoveryPointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoveryPointStatus" }),
);

export type RecoveryPointStatus = typeof RecoveryPointStatus.Type;

export const CalculatedLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MoveToColdStorageAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeleteAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CalculatedLifecycle" }),
);

export type CalculatedLifecycle = typeof CalculatedLifecycle.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof IndexStatus.Type;

export const ResourceTypeOptInPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Boolean.annotate({ default: false }),
    ).check(
      isPropertyNames(Schema_String.check(schemaPattern_10)).annotate({
        identifier: "ResourceTypeOptInPreference",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResourceTypeOptInPreference =
  typeof ResourceTypeOptInPreference.Type;

export const ResourceTypeManagementPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Boolean.annotate({ default: false }),
    ).check(
      isPropertyNames(Schema_String.check(schemaPattern_10)).annotate({
        identifier: "ResourceTypeManagementPreference",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ResourceTypeManagementPreference =
  typeof ResourceTypeManagementPreference.Type;

export const ResourceTypeOptInIncremental = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Boolean.annotate({ default: false }),
    ).check(
      isPropertyNames(Schema_String.check(schemaPattern_10)).annotate({
        identifier: "ResourceTypeOptInIncremental",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResourceTypeOptInIncremental =
  typeof ResourceTypeOptInIncremental.Type;

export const RestoreJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestoreJobStatus" }),
);

export type RestoreJobStatus = typeof RestoreJobStatus.Type;

export const RestoreJobCreator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RestoreTestingPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RestoreJobCreator" }),
);

export type RestoreJobCreator = typeof RestoreJobCreator.Type;

export const RestoreValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestoreValidationStatus" }),
);

export type RestoreValidationStatus = typeof RestoreValidationStatus.Type;

export const RestoreDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestoreDeletionStatus" }),
);

export type RestoreDeletionStatus = typeof RestoreDeletionStatus.Type;

export const ScanJobCreator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanArn: Schema_String,
    BackupPlanId: Schema_String,
    BackupPlanVersion: Schema_String,
    BackupRuleId: Schema_String,
  }).annotate({ identifier: "ScanJobCreator" }),
);

export type ScanJobCreator = typeof ScanJobCreator.Type;

export const MalwareScanner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MalwareScanner" }),
);

export type MalwareScanner = typeof MalwareScanner.Type;

export const ScanResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanResourceType" }),
);

export type ScanResourceType = typeof ScanResourceType.Type;

export const ScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanMode" }),
);

export type ScanMode = typeof ScanMode.Type;

export const ScanState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanState" }),
);

export type ScanState = typeof ScanState.Type;

export const BackupVaultEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BackupVaultEvent" }),
);

export type BackupVaultEvent = typeof BackupVaultEvent.Type;

export const ReportsInS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_12,
    ),
    KeyPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(200)),
      ),
    ),
    ExpectedBucketOwner: Schema_String.check(schemaPattern_9),
    ResourceTypes: Schema_Array(Schema_String.check(schemaPattern_10)),
  }).annotate({ identifier: "ReportsInS3Configuration" }),
);

export type ReportsInS3Configuration = typeof ReportsInS3Configuration.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "Metadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Metadata = typeof Metadata.Type;

export const BackupJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BackupJobStatus" }),
);

export type BackupJobStatus = typeof BackupJobStatus.Type;

export const AggregationPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationPeriod" }),
);

export type AggregationPeriod = typeof AggregationPeriod.Type;

export const BackupPlanTemplatesListMember = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupPlanTemplateId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanTemplateName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "BackupPlanTemplatesListMember" }),
);

export type BackupPlanTemplatesListMember =
  typeof BackupPlanTemplatesListMember.Type;

export const BackupSelectionsListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelectionId: optionalKey(optionalRestJsonMember(Schema_String)),
    SelectionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BackupSelectionsListMember" }),
);

export type BackupSelectionsListMember = typeof BackupSelectionsListMember.Type;

export const CopyJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CopyJobStatus" }),
);

export type CopyJobStatus = typeof CopyJobStatus.Type;

export const CopyJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CopyJobState" }),
);

export type CopyJobState = typeof CopyJobState.Type;

export const Framework = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FrameworkName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    FrameworkArn: optionalKey(optionalRestJsonMember(Schema_String)),
    FrameworkDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    NumberOfControls: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeploymentStatus: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Framework" }),
);

export type Framework = typeof Framework.Type;

export const ProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    LastBackupTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    LastBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LastRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProtectedResource" }),
);

export type ProtectedResource = typeof ProtectedResource.Type;

export const RecoveryPointMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    BackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "RecoveryPointMember" }),
);

export type RecoveryPointMember = typeof RecoveryPointMember.Type;

export const RestoreJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestoreJobState" }),
);

export type RestoreJobState = typeof RestoreJobState.Type;

export const RestoreTestingPlanForList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastExecutionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RestoreTestingPlanArn: Schema_String,
    RestoreTestingPlanName: Schema_String,
    ScheduleExpression: Schema_String,
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    StartWindowHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RestoreTestingPlanForList" }),
);

export type RestoreTestingPlanForList = typeof RestoreTestingPlanForList.Type;

export const RestoreTestingSelectionForList = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      IamRoleArn: Schema_String,
      ProtectedResourceType: Schema_String,
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelectionName: Schema_String,
      ValidationWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForList" }),
);

export type RestoreTestingSelectionForList =
  typeof RestoreTestingSelectionForList.Type;

export const ScanResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanResultStatus" }),
);

export type ScanResultStatus = typeof ScanResultStatus.Type;

export const ScanJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanJobStatus" }),
);

export type ScanJobStatus = typeof ScanJobStatus.Type;

export const TieringConfigurationsListMember = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TieringConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TieringConfigurationName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "TieringConfigurationsListMember" }),
);

export type TieringConfigurationsListMember =
  typeof TieringConfigurationsListMember.Type;

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Index" }),
);

export type Index = typeof Index.Type;

export const ControlInputParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParameterName: optionalKey(optionalRestJsonMember(Schema_String)),
    ParameterValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ControlInputParameter" }),
);

export type ControlInputParameter = typeof ControlInputParameter.Type;

export const DateRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ToDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DateRange" }),
);

export type DateRange = typeof DateRange.Type;

export const ResourceSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resources: Schema_Array(Schema_String),
    TieringDownSettingsInDays: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(36500).annotate({
        expected: "a value less than or equal to 36500",
      }),
    ),
    ResourceType: Schema_String.check(schemaPattern_10),
  }).annotate({ identifier: "ResourceSelection" }),
);

export type ResourceSelection = typeof ResourceSelection.Type;

export const LifecycleDeleteAfterEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifecycleDeleteAfterEvent" }),
);

export type LifecycleDeleteAfterEvent = typeof LifecycleDeleteAfterEvent.Type;

export const MpaSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpaSessionStatus" }),
);

export type MpaSessionStatus = typeof MpaSessionStatus.Type;

export const CopyJobChildJobsInState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "CopyJobChildJobsInState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CopyJobChildJobsInState = typeof CopyJobChildJobsInState.Type;

export const ScanJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanJobState" }),
);

export type ScanJobState = typeof ScanJobState.Type;

export const ScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanFinding" }),
);

export type ScanFinding = typeof ScanFinding.Type;

export const ReportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: optionalKey(optionalRestJsonMember(Schema_String)),
    S3Keys: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ReportDestination" }),
);

export type ReportDestination = typeof ReportDestination.Type;

export const RuleExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleExecutionType" }),
);

export type RuleExecutionType = typeof RuleExecutionType.Type;

export const IndexAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_10)),
      ),
    ),
  }).annotate({ identifier: "IndexAction" }),
);

export type IndexAction = typeof IndexAction.Type;

export const LocalBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupToLocalVaultOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    DeleteAfterDays: Schema_Number.check(Schema_isFinite()),
    DeleteAfterNextBackup: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LocalBackupConfiguration" }),
);

export type LocalBackupConfiguration = typeof LocalBackupConfiguration.Type;

export const ConditionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConditionType" }),
);

export type ConditionType = typeof ConditionType.Type;

export const ConditionParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConditionKey: optionalKey(optionalRestJsonMember(Schema_String)),
    ConditionValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConditionParameter" }),
);

export type ConditionParameter = typeof ConditionParameter.Type;

export const RestoreTestingRecoveryPointSelectionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RestoreTestingRecoveryPointSelectionAlgorithm",
    }),
  );

export type RestoreTestingRecoveryPointSelectionAlgorithm =
  typeof RestoreTestingRecoveryPointSelectionAlgorithm.Type;

export const RestoreTestingRecoveryPointType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RestoreTestingRecoveryPointType" }),
);

export type RestoreTestingRecoveryPointType =
  typeof RestoreTestingRecoveryPointType.Type;

export const KeyValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "KeyValue" }),
);

export type KeyValue = typeof KeyValue.Type;

export const MpaRevokeSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpaRevokeSessionStatus" }),
);

export type MpaRevokeSessionStatus = typeof MpaRevokeSessionStatus.Type;

export const CreateBackupAccessPointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessPointMetadata: optionalKey(
        optionalRestJsonMember(AccessPointMetadataMap),
      ),
      AccessPointPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200000)),
        ),
      ),
      Name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      RecoveryPointArn: Schema_String.check(schemaPattern_3),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateBackupAccessPointRequest =
  typeof CreateBackupAccessPointRequest.Type;

export const CreateBackupAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessPointArn: Schema_String.check(schemaPattern_4),
      Status: AccessPointStatus,
    }),
  );

export type CreateBackupAccessPointResponseContent =
  typeof CreateBackupAccessPointResponseContent.Type;

export const DescribeBackupAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessPointArn: Schema_String.check(schemaPattern_4),
      AccessPointMetadata: optionalKey(
        optionalRestJsonMember(AccessPointMetadataMap),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultName: Schema_String.check(schemaPattern),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      RecoveryPointArn: Schema_String.check(schemaPattern_3),
      ResourceArn: Schema_String.check(schemaPattern_8),
      ResourceType: Schema_String,
      Status: AccessPointStatus,
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBackupAccessPointResponseContent =
  typeof DescribeBackupAccessPointResponseContent.Type;

export const ListAccessPointsMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessPointArn: Schema_String.check(schemaPattern_4),
    AccessPointMetadata: AccessPointMetadataMap,
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultName: Schema_String.check(schemaPattern),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    RecoveryPointArn: Schema_String.check(schemaPattern_3),
    ResourceArn: Schema_String.check(schemaPattern_8),
    ResourceType: Schema_String,
    Status: AccessPointStatus,
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListAccessPointsMember" }),
);

export type ListAccessPointsMember = typeof ListAccessPointsMember.Type;

export const CreateBackupVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String.check(schemaPattern),
    BackupVaultTags: optionalKey(optionalRestJsonMember(Tags)),
    EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateBackupVaultInput = typeof CreateBackupVaultInput.Type;

export const CreateLocalBackupVaultInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String,
      BackupVaultName: Schema_String.check(schemaPattern),
      BackupVaultTags: optionalKey(optionalRestJsonMember(Tags)),
      EncryptionKeyArn: Schema_String,
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateLocalBackupVaultInput =
  typeof CreateLocalBackupVaultInput.Type;

export const CreateLogicallyAirGappedBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      BackupVaultTags: optionalKey(optionalRestJsonMember(Tags)),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      MinRetentionDays: Schema_Number.check(Schema_isFinite()),
      MaxRetentionDays: Schema_Number.check(Schema_isFinite()),
      EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateLogicallyAirGappedBackupVaultInput =
  typeof CreateLogicallyAirGappedBackupVaultInput.Type;

export const CreateRestoreAccessBackupVaultInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceBackupVaultArn: Schema_String,
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultTags: optionalKey(optionalRestJsonMember(Tags)),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      RequesterComment: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type CreateRestoreAccessBackupVaultInput =
  typeof CreateRestoreAccessBackupVaultInput.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Tags: Tags,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetRestoreTestingInferredMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferredMetadata: StringMap,
    }),
  );

export type GetRestoreTestingInferredMetadataResponseContent =
  typeof GetRestoreTestingInferredMetadataResponseContent.Type;

export const ControlScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceResourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    ComplianceResourceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Tags: optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "ControlScope" }),
);

export type ControlScope = typeof ControlScope.Type;

export const LegalHold = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(LegalHoldStatus)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    LegalHoldId: optionalKey(optionalRestJsonMember(Schema_String)),
    LegalHoldArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CancellationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LegalHold" }),
);

export type LegalHold = typeof LegalHold.Type;

export const CreateLogicallyAirGappedBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VaultState: optionalKey(optionalRestJsonMember(VaultState)),
    }),
  );

export type CreateLogicallyAirGappedBackupVaultResponseContent =
  typeof CreateLogicallyAirGappedBackupVaultResponseContent.Type;

export const CreateRestoreAccessBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreAccessBackupVaultArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VaultState: optionalKey(optionalRestJsonMember(VaultState)),
      RestoreAccessBackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateRestoreAccessBackupVaultResponseContent =
  typeof CreateRestoreAccessBackupVaultResponseContent.Type;

export const CreateReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportPlanName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    ReportPlanDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    ReportDeliveryChannel: ReportDeliveryChannel,
    ReportSetting: ReportSetting,
    ReportPlanTags: optionalKey(optionalRestJsonMember(StringMap)),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateReportPlanInput = typeof CreateReportPlanInput.Type;

export const UpdateReportPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportPlanName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    ReportPlanDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    ReportDeliveryChannel: optionalKey(
      optionalRestJsonMember(ReportDeliveryChannel),
    ),
    ReportSetting: optionalKey(optionalRestJsonMember(ReportSetting)),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateReportPlanInput = typeof UpdateReportPlanInput.Type;

export const ReportPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ReportPlanName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    ReportPlanDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    ReportSetting: optionalKey(optionalRestJsonMember(ReportSetting)),
    ReportDeliveryChannel: optionalKey(
      optionalRestJsonMember(ReportDeliveryChannel),
    ),
    DeploymentStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastAttemptedExecutionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastSuccessfulExecutionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReportPlan" }),
);

export type ReportPlan = typeof ReportPlan.Type;

export const ListBackupJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByState: optionalKey(optionalRestJsonMember(BackupJobState)),
    ByBackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ByCreatedBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCreatedAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    ByAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ByCompleteAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCompleteBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    ByMessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBackupJobsInput = typeof ListBackupJobsInput.Type;

export const AdvancedBackupSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    BackupOptions: optionalKey(optionalRestJsonMember(BackupOptions)),
  }).annotate({ identifier: "AdvancedBackupSetting" }),
);

export type AdvancedBackupSetting = typeof AdvancedBackupSetting.Type;

export const ListBackupVaultsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ByVaultType: optionalKey(optionalRestJsonMember(VaultType)),
    ByShared: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListBackupVaultsInput = typeof ListBackupVaultsInput.Type;

export const BackupVaultListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    VaultType: optionalKey(optionalRestJsonMember(VaultType)),
    VaultState: optionalKey(optionalRestJsonMember(VaultState)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    NumberOfRecoveryPoints: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Locked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MinRetentionDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MaxRetentionDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LockDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
    ApplianceArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BackupVaultListMember" }),
);

export type BackupVaultListMember = typeof BackupVaultListMember.Type;

export const DescribeGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalSettings: optionalKey(optionalRestJsonMember(GlobalSettings)),
      LastUpdateTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeGlobalSettingsResponseContent =
  typeof DescribeGlobalSettingsResponseContent.Type;

export const UpdateGlobalSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalSettings: optionalKey(optionalRestJsonMember(GlobalSettings)),
  }),
);

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInput.Type;

export const GetRecoveryPointIndexDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      IndexCreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      IndexDeletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      IndexCompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
      IndexStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      TotalItemsIndexed: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetRecoveryPointIndexDetailsResponseContent =
  typeof GetRecoveryPointIndexDetailsResponseContent.Type;

export const ListIndexedRecoveryPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      SourceResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
    }),
);

export type ListIndexedRecoveryPointsInput =
  typeof ListIndexedRecoveryPointsInput.Type;

export const IndexedRecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupCreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    IndexCreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IndexedRecoveryPoint" }),
);

export type IndexedRecoveryPoint = typeof IndexedRecoveryPoint.Type;

export const DescribeRegionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceTypeOptInPreference: optionalKey(
        optionalRestJsonMember(ResourceTypeOptInPreference),
      ),
      ResourceTypeManagementPreference: optionalKey(
        optionalRestJsonMember(ResourceTypeManagementPreference),
      ),
      ResourceTypeOptInIncremental: optionalKey(
        optionalRestJsonMember(ResourceTypeOptInIncremental),
      ),
    }),
  );

export type DescribeRegionSettingsResponseContent =
  typeof DescribeRegionSettingsResponseContent.Type;

export const UpdateRegionSettingsInput = DescribeRegionSettingsResponseContent;

export type UpdateRegionSettingsInput = typeof UpdateRegionSettingsInput.Type;

export const ListRestoreJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ByResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    ByCreatedBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCreatedAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByStatus: optionalKey(optionalRestJsonMember(RestoreJobStatus)),
    ByCompleteBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCompleteAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByRestoreTestingPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRestoreJobsInput = typeof ListRestoreJobsInput.Type;

export const ListRestoreJobsByProtectedResourceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Schema_String,
      ByStatus: optionalKey(optionalRestJsonMember(RestoreJobStatus)),
      ByRecoveryPointCreationDateAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ByRecoveryPointCreationDateBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      RestoreJobId: Schema_String,
      ValidationStatus: RestoreValidationStatus,
      ValidationStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type PutRestoreValidationResultInput =
  typeof PutRestoreValidationResultInput.Type;

export const DescribeRestoreJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      RestoreJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(RestoreJobStatus)),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      PercentDone: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ExpectedCompletionTimeMinutes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CreatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      RecoveryPointCreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: optionalKey(optionalRestJsonMember(RestoreJobCreator)),
      ValidationStatus: optionalKey(
        optionalRestJsonMember(RestoreValidationStatus),
      ),
      ValidationStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      DeletionStatus: optionalKey(
        optionalRestJsonMember(RestoreDeletionStatus),
      ),
      DeletionStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      IsParent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeRestoreJobResponseContent =
  typeof DescribeRestoreJobResponseContent.Type;

export const RestoreJobsListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    RestoreJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RestoreJobStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    PercentDone: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ExpectedCompletionTimeMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    RecoveryPointCreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsParent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedBy: optionalKey(optionalRestJsonMember(RestoreJobCreator)),
    ValidationStatus: optionalKey(
      optionalRestJsonMember(RestoreValidationStatus),
    ),
    ValidationStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    DeletionStatus: optionalKey(optionalRestJsonMember(RestoreDeletionStatus)),
    DeletionStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RestoreJobsListMember" }),
);

export type RestoreJobsListMember = typeof RestoreJobsListMember.Type;

export const GetPITRMalwareScanResultsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecoveryPointArn: Schema_String,
      BackupVaultName: Schema_String,
      ScanEndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MalwareScanner: MalwareScanner,
    }),
);

export type GetPITRMalwareScanResultsInput =
  typeof GetPITRMalwareScanResultsInput.Type;

export const ScanSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ResourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_10)),
      ),
    ),
    ScannerRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScanSetting" }),
);

export type ScanSetting = typeof ScanSetting.Type;

export const StartScanJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String,
    ContinuousScanEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IamRoleArn: Schema_String,
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MalwareScanner: MalwareScanner,
    RecoveryPointArn: Schema_String,
    ScanBaseRecoveryPointArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ScanMode: ScanMode,
    ScannerRoleArn: Schema_String,
  }),
);

export type StartScanJobInput = typeof StartScanJobInput.Type;

export const ScanAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanMode: optionalKey(optionalRestJsonMember(ScanMode)),
  }).annotate({ identifier: "ScanAction" }),
);

export type ScanAction = typeof ScanAction.Type;

export const GetBackupVaultNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SNSTopicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultEvents: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupVaultEvent)),
      ),
      ReportsInS3: optionalKey(
        optionalRestJsonMember(ReportsInS3Configuration),
      ),
    }),
  );

export type GetBackupVaultNotificationsResponseContent =
  typeof GetBackupVaultNotificationsResponseContent.Type;

export const PutBackupVaultNotificationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      SNSTopicArn: Schema_String,
      BackupVaultEvents: Schema_Array(BackupVaultEvent),
      ReportsInS3: optionalKey(
        optionalRestJsonMember(ReportsInS3Configuration),
      ),
    }),
  );

export type PutBackupVaultNotificationsInput =
  typeof PutBackupVaultNotificationsInput.Type;

export const GetRecoveryPointRestoreMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreMetadata: optionalKey(optionalRestJsonMember(Metadata)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type GetRecoveryPointRestoreMetadataResponseContent =
  typeof GetRecoveryPointRestoreMetadataResponseContent.Type;

export const GetRestoreJobMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      Metadata: optionalKey(optionalRestJsonMember(Metadata)),
    }),
  );

export type GetRestoreJobMetadataResponseContent =
  typeof GetRestoreJobMetadataResponseContent.Type;

export const StartRestoreJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: Schema_String,
    Metadata: Metadata,
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    CopySourceTagsToRestoredResource: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type StartRestoreJobInput = typeof StartRestoreJobInput.Type;

export const BackupJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    State: optionalKey(optionalRestJsonMember(BackupJobStatus)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BackupJobSummary" }),
);

export type BackupJobSummary = typeof BackupJobSummary.Type;

export const ListBackupJobSummariesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      State: optionalKey(optionalRestJsonMember(BackupJobStatus)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
      AggregationPeriod: optionalKey(optionalRestJsonMember(AggregationPeriod)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBackupJobSummariesInput =
  typeof ListBackupJobSummariesInput.Type;

export const ListBackupPlanTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanTemplatesList: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupPlanTemplatesListMember)),
      ),
    }),
  );

export type ListBackupPlanTemplatesResponseContent =
  typeof ListBackupPlanTemplatesResponseContent.Type;

export const ListBackupSelectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupSelectionsList: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupSelectionsListMember)),
      ),
    }),
  );

export type ListBackupSelectionsResponseContent =
  typeof ListBackupSelectionsResponseContent.Type;

export const ListCopyJobSummariesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    State: optionalKey(optionalRestJsonMember(CopyJobStatus)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    AggregationPeriod: optionalKey(optionalRestJsonMember(AggregationPeriod)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListCopyJobSummariesInput = typeof ListCopyJobSummariesInput.Type;

export const CopyJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    State: optionalKey(optionalRestJsonMember(CopyJobStatus)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CopyJobSummary" }),
);

export type CopyJobSummary = typeof CopyJobSummary.Type;

export const ListCopyJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ByResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByState: optionalKey(optionalRestJsonMember(CopyJobState)),
    ByCreatedBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCreatedAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    ByDestinationVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ByCompleteBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCompleteAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    ByMessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    BySourceRecoveryPointArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type ListCopyJobsInput = typeof ListCopyJobsInput.Type;

export const ListFrameworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Frameworks: optionalKey(optionalRestJsonMember(Schema_Array(Framework))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFrameworksResponseContent =
  typeof ListFrameworksResponseContent.Type;

export const ListProtectedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: optionalKey(
        optionalRestJsonMember(Schema_Array(ProtectedResource)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      RecoveryPoints: optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryPointMember)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecoveryPointsByLegalHoldResponseContent =
  typeof ListRecoveryPointsByLegalHoldResponseContent.Type;

export const ListRestoreJobSummariesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      State: optionalKey(optionalRestJsonMember(RestoreJobState)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      AggregationPeriod: optionalKey(optionalRestJsonMember(AggregationPeriod)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRestoreJobSummariesInput =
  typeof ListRestoreJobSummariesInput.Type;

export const RestoreJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    State: optionalKey(optionalRestJsonMember(RestoreJobState)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RestoreJobSummary" }),
);

export type RestoreJobSummary = typeof RestoreJobSummary.Type;

export const ListRestoreTestingPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreTestingPlans: Schema_Array(RestoreTestingPlanForList),
    }),
  );

export type ListRestoreTestingPlansResponseContent =
  typeof ListRestoreTestingPlansResponseContent.Type;

export const ListRestoreTestingSelectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreTestingSelections: Schema_Array(RestoreTestingSelectionForList),
    }),
  );

export type ListRestoreTestingSelectionsResponseContent =
  typeof ListRestoreTestingSelectionsResponseContent.Type;

export const ListScanJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ByAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    ByBackupVaultName: optionalKey(optionalRestJsonMember(Schema_String)),
    ByCompleteAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByCompleteBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ByMalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ByRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ByResourceType: optionalKey(optionalRestJsonMember(ScanResourceType)),
    ByScanResultStatus: optionalKey(optionalRestJsonMember(ScanResultStatus)),
    ByState: optionalKey(optionalRestJsonMember(ScanState)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListScanJobsInput = typeof ListScanJobsInput.Type;

export const ScanResultInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScanResultStatus: ScanResultStatus,
  }).annotate({ identifier: "ScanResultInfo" }),
);

export type ScanResultInfo = typeof ScanResultInfo.Type;

export const ListScanJobSummariesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    MalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanResultStatus: optionalKey(optionalRestJsonMember(ScanResultStatus)),
    State: optionalKey(optionalRestJsonMember(ScanJobStatus)),
    AggregationPeriod: optionalKey(optionalRestJsonMember(AggregationPeriod)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListScanJobSummariesInput = typeof ListScanJobSummariesInput.Type;

export const ScanJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(optionalRestJsonMember(Schema_String)),
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    State: optionalKey(optionalRestJsonMember(ScanJobStatus)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanResultStatus: optionalKey(optionalRestJsonMember(ScanResultStatus)),
  }).annotate({ identifier: "ScanJobSummary" }),
);

export type ScanJobSummary = typeof ScanJobSummary.Type;

export const ListTieringConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TieringConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(TieringConfigurationsListMember)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTieringConfigurationsResponseContent =
  typeof ListTieringConfigurationsResponseContent.Type;

export const UpdateRecoveryPointIndexSettingsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      RecoveryPointArn: Schema_String,
      IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Index: Index,
    }),
  );

export type UpdateRecoveryPointIndexSettingsInput =
  typeof UpdateRecoveryPointIndexSettingsInput.Type;

export const UpdateRecoveryPointIndexSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
      Index: optionalKey(optionalRestJsonMember(Index)),
    }),
  );

export type UpdateRecoveryPointIndexSettingsResponseContent =
  typeof UpdateRecoveryPointIndexSettingsResponseContent.Type;

export const RecoveryPointSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VaultNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ResourceIdentifiers: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    DateRange: optionalKey(optionalRestJsonMember(DateRange)),
  }).annotate({ identifier: "RecoveryPointSelection" }),
);

export type RecoveryPointSelection = typeof RecoveryPointSelection.Type;

export const TieringConfigurationInputForCreate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TieringConfigurationName: Schema_String.check(schemaPattern_7),
      BackupVaultName: Schema_String.check(schemaPattern_11),
      ResourceSelection: Schema_Array(ResourceSelection),
    }).annotate({ identifier: "TieringConfigurationInputForCreate" }),
  );

export type TieringConfigurationInputForCreate =
  typeof TieringConfigurationInputForCreate.Type;

export const TieringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TieringConfigurationName: Schema_String.check(schemaPattern_7),
    TieringConfigurationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultName: Schema_String.check(schemaPattern_11),
    ResourceSelection: Schema_Array(ResourceSelection),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TieringConfiguration" }),
);

export type TieringConfiguration = typeof TieringConfiguration.Type;

export const TieringConfigurationInputForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceSelection: Schema_Array(ResourceSelection),
      BackupVaultName: Schema_String.check(schemaPattern_11),
    }).annotate({ identifier: "TieringConfigurationInputForUpdate" }),
  );

export type TieringConfigurationInputForUpdate =
  typeof TieringConfigurationInputForUpdate.Type;

export const Lifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MoveToColdStorageAfterDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DeleteAfterDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OptInToArchiveForSupportedResources: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    DeleteAfterEvent: optionalKey(
      optionalRestJsonMember(LifecycleDeleteAfterEvent),
    ),
  }).annotate({ identifier: "Lifecycle" }),
);

export type Lifecycle = typeof Lifecycle.Type;

export const LatestMpaApprovalTeamUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MpaSessionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(optionalRestJsonMember(MpaSessionStatus)),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      InitiationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ExpiryDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "LatestMpaApprovalTeamUpdate" }),
);

export type LatestMpaApprovalTeamUpdate =
  typeof LatestMpaApprovalTeamUpdate.Type;

export const ScanResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MalwareScanner: optionalKey(optionalRestJsonMember(MalwareScanner)),
    ScanJobState: optionalKey(optionalRestJsonMember(ScanJobState)),
    LastScanTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Findings: optionalKey(optionalRestJsonMember(Schema_Array(ScanFinding))),
  }).annotate({ identifier: "ScanResult" }),
);

export type ScanResult = typeof ScanResult.Type;

export const AggregatedScanResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedScan: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Findings: optionalKey(optionalRestJsonMember(Schema_Array(ScanFinding))),
    LastComputed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AggregatedScanResult" }),
);

export type AggregatedScanResult = typeof AggregatedScanResult.Type;

export const ReportJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    ReportPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ReportTemplate: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(Schema_String)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ReportDestination: optionalKey(optionalRestJsonMember(ReportDestination)),
  }).annotate({ identifier: "ReportJob" }),
);

export type ReportJob = typeof ReportJob.Type;

export const ScheduledPlanExecutionMember = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExecutionTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RuleId: optionalKey(optionalRestJsonMember(Schema_String)),
      RuleExecutionType: optionalKey(optionalRestJsonMember(RuleExecutionType)),
    }).annotate({ identifier: "ScheduledPlanExecutionMember" }),
);

export type ScheduledPlanExecutionMember =
  typeof ScheduledPlanExecutionMember.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConditionType: ConditionType,
    ConditionKey: Schema_String,
    ConditionValue: Schema_String,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const Conditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StringEquals: optionalKey(
      optionalRestJsonMember(Schema_Array(ConditionParameter)),
    ),
    StringNotEquals: optionalKey(
      optionalRestJsonMember(Schema_Array(ConditionParameter)),
    ),
    StringLike: optionalKey(
      optionalRestJsonMember(Schema_Array(ConditionParameter)),
    ),
    StringNotLike: optionalKey(
      optionalRestJsonMember(Schema_Array(ConditionParameter)),
    ),
  }).annotate({ identifier: "Conditions" }),
);

export type Conditions = typeof Conditions.Type;

export const RestoreTestingRecoveryPointSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Algorithm: optionalKey(
        optionalRestJsonMember(RestoreTestingRecoveryPointSelectionAlgorithm),
      ),
      ExcludeVaults: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      IncludeVaults: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      RecoveryPointTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(RestoreTestingRecoveryPointType)),
      ),
      SelectionWindowDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingRecoveryPointSelection" }),
  );

export type RestoreTestingRecoveryPointSelection =
  typeof RestoreTestingRecoveryPointSelection.Type;

export const ProtectedResourceConditions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StringEquals: optionalKey(optionalRestJsonMember(Schema_Array(KeyValue))),
      StringNotEquals: optionalKey(
        optionalRestJsonMember(Schema_Array(KeyValue)),
      ),
    }).annotate({ identifier: "ProtectedResourceConditions" }),
);

export type ProtectedResourceConditions =
  typeof ProtectedResourceConditions.Type;

export const LatestRevokeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MpaSessionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(MpaRevokeSessionStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    InitiationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpiryDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LatestRevokeRequest" }),
);

export type LatestRevokeRequest = typeof LatestRevokeRequest.Type;

export const ListBackupAccessPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupAccessPoints: Schema_Array(ListAccessPointsMember),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    ControlName: Schema_String,
    ControlInputParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(ControlInputParameter)),
    ),
    ControlScope: optionalKey(optionalRestJsonMember(ControlScope)),
  }).annotate({ identifier: "FrameworkControl" }),
);

export type FrameworkControl = typeof FrameworkControl.Type;

export const ListLegalHoldsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      LegalHolds: optionalKey(optionalRestJsonMember(Schema_Array(LegalHold))),
    }),
);

export type ListLegalHoldsResponseContent =
  typeof ListLegalHoldsResponseContent.Type;

export const DescribeReportPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportPlan: optionalKey(optionalRestJsonMember(ReportPlan)),
    }),
  );

export type DescribeReportPlanResponseContent =
  typeof DescribeReportPlanResponseContent.Type;

export const ListReportPlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReportPlans: optionalKey(
        optionalRestJsonMember(Schema_Array(ReportPlan)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListReportPlansResponseContent =
  typeof ListReportPlansResponseContent.Type;

export const CreateBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
      AdvancedBackupSettings: optionalKey(
        optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
      ),
    }),
);

export type CreateBackupPlanResponseContent =
  typeof CreateBackupPlanResponseContent.Type;

export const BackupPlansListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupPlanName: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    LastExecutionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AdvancedBackupSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
    ),
  }).annotate({ identifier: "BackupPlansListMember" }),
);

export type BackupPlansListMember = typeof BackupPlansListMember.Type;

export const ListBackupVaultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupVaultList: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupVaultListMember)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBackupVaultsResponseContent =
  typeof ListBackupVaultsResponseContent.Type;

export const ListIndexedRecoveryPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexedRecoveryPoints: optionalKey(
        optionalRestJsonMember(Schema_Array(IndexedRecoveryPoint)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIndexedRecoveryPointsResponseContent =
  typeof ListIndexedRecoveryPointsResponseContent.Type;

export const ListRestoreJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RestoreJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(RestoreJobsListMember)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
      AdvancedBackupSettings: optionalKey(
        optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
      ),
      ScanSettings: optionalKey(
        optionalRestJsonMember(Schema_Array(ScanSetting)),
      ),
    }),
);

export type UpdateBackupPlanResponseContent =
  typeof UpdateBackupPlanResponseContent.Type;

export const ListBackupJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupJobSummary)),
      ),
      AggregationPeriod: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBackupJobSummariesResponseContent =
  typeof ListBackupJobSummariesResponseContent.Type;

export const ListCopyJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CopyJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(CopyJobSummary)),
      ),
      AggregationPeriod: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCopyJobSummariesResponseContent =
  typeof ListCopyJobSummariesResponseContent.Type;

export const ListRestoreJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(RestoreJobSummary)),
      ),
      AggregationPeriod: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRestoreJobSummariesResponseContent =
  typeof ListRestoreJobSummariesResponseContent.Type;

export const DescribeScanJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: Schema_String,
      BackupVaultArn: Schema_String,
      BackupVaultName: Schema_String,
      CompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ContinuousScanEndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ContinuousScanStartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: ScanJobCreator,
      CreationDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      IamRoleArn: Schema_String,
      MalwareScanner: MalwareScanner,
      RecoveryPointArn: Schema_String,
      ResourceArn: Schema_String,
      ResourceName: Schema_String,
      ResourceType: ScanResourceType,
      ScanBaseRecoveryPointArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ScanId: optionalKey(optionalRestJsonMember(Schema_String)),
      ScanJobId: Schema_String,
      ScanMode: ScanMode,
      ScanResult: optionalKey(optionalRestJsonMember(ScanResultInfo)),
      ScannerRoleArn: Schema_String,
      State: ScanState,
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeScanJobResponseContent =
  typeof DescribeScanJobResponseContent.Type;

export const GetPITRMalwareScanResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScanEndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ScanResult: ScanResultInfo,
      LastScanJobTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ScanId: optionalKey(optionalRestJsonMember(Schema_String)),
      ScanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    }),
  );

export type GetPITRMalwareScanResultsResponseContent =
  typeof GetPITRMalwareScanResultsResponseContent.Type;

export const ScanJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String,
    BackupVaultArn: Schema_String,
    BackupVaultName: Schema_String,
    CompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContinuousScanEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContinuousScanStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBy: ScanJobCreator,
    CreationDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    IamRoleArn: Schema_String,
    MalwareScanner: MalwareScanner,
    RecoveryPointArn: Schema_String,
    ResourceArn: Schema_String,
    ResourceName: Schema_String,
    ResourceType: ScanResourceType,
    ScanBaseRecoveryPointArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ScanId: optionalKey(optionalRestJsonMember(Schema_String)),
    ScanJobId: Schema_String,
    ScanMode: ScanMode,
    ScanResult: optionalKey(optionalRestJsonMember(ScanResultInfo)),
    ScannerRoleArn: Schema_String,
    State: optionalKey(optionalRestJsonMember(ScanState)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScanJob" }),
);

export type ScanJob = typeof ScanJob.Type;

export const ListScanJobSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScanJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ScanJobSummary)),
      ),
      AggregationPeriod: optionalKey(optionalRestJsonMember(Schema_String)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScanJobSummariesResponseContent =
  typeof ListScanJobSummariesResponseContent.Type;

export const CreateLegalHoldInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: Schema_String,
    Description: Schema_String,
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RecoveryPointSelection: optionalKey(
      optionalRestJsonMember(RecoveryPointSelection),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateLegalHoldInput = typeof CreateLegalHoldInput.Type;

export const CreateLegalHoldResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(optionalRestJsonMember(LegalHoldStatus)),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      LegalHoldId: optionalKey(optionalRestJsonMember(Schema_String)),
      LegalHoldArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RecoveryPointSelection: optionalKey(
        optionalRestJsonMember(RecoveryPointSelection),
      ),
    }),
);

export type CreateLegalHoldResponseContent =
  typeof CreateLegalHoldResponseContent.Type;

export const GetLegalHoldResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(optionalRestJsonMember(LegalHoldStatus)),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      CancelDescription: optionalKey(optionalRestJsonMember(Schema_String)),
      LegalHoldId: optionalKey(optionalRestJsonMember(Schema_String)),
      LegalHoldArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CancellationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RetainRecordUntil: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RecoveryPointSelection: optionalKey(
        optionalRestJsonMember(RecoveryPointSelection),
      ),
    }),
);

export type GetLegalHoldResponseContent =
  typeof GetLegalHoldResponseContent.Type;

export const CreateTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TieringConfiguration: TieringConfigurationInputForCreate,
      TieringConfigurationTags: optionalKey(optionalRestJsonMember(Tags)),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateTieringConfigurationInput =
  typeof CreateTieringConfigurationInput.Type;

export const GetTieringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TieringConfiguration: optionalKey(
        optionalRestJsonMember(TieringConfiguration),
      ),
    }),
  );

export type GetTieringConfigurationResponseContent =
  typeof GetTieringConfigurationResponseContent.Type;

export const UpdateTieringConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TieringConfigurationName: Schema_String.check(schemaPattern_7),
      TieringConfiguration: TieringConfigurationInputForUpdate,
    }),
);

export type UpdateTieringConfigurationInput =
  typeof UpdateTieringConfigurationInput.Type;

export const DescribeBackupJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      BackupJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      RecoveryPointLifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      VaultType: optionalKey(optionalRestJsonMember(Schema_String)),
      VaultLockState: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      IsEncrypted: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(BackupJobState)),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      PercentDone: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedBy: optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      BytesTransferred: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ExpectedCompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StartBy: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BackupOptions: optionalKey(optionalRestJsonMember(BackupOptions)),
      BackupType: optionalKey(optionalRestJsonMember(Schema_String)),
      ParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      IsParent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberOfChildJobs: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ChildJobsInState: optionalKey(
        optionalRestJsonMember(BackupJobChildJobsInState),
      ),
      ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      InitiationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
      JobStatusCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBackupJobResponseContent =
  typeof DescribeBackupJobResponseContent.Type;

export const StartBackupJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupVaultName: Schema_String.check(schemaPattern),
    LogicallyAirGappedBackupVaultArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ResourceArn: Schema_String,
    IamRoleArn: Schema_String,
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    StartWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompleteWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: optionalKey(optionalRestJsonMember(Tags)),
    BackupOptions: optionalKey(optionalRestJsonMember(BackupOptions)),
    Index: optionalKey(optionalRestJsonMember(Index)),
  }),
);

export type StartBackupJobInput = typeof StartBackupJobInput.Type;

export const StartCopyJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: Schema_String,
    SourceBackupVaultName: Schema_String.check(schemaPattern),
    DestinationBackupVaultArn: Schema_String,
    IamRoleArn: Schema_String,
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
  }),
);

export type StartCopyJobInput = typeof StartCopyJobInput.Type;

export const UpdateRecoveryPointLifecycleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: Schema_String.check(schemaPattern),
      RecoveryPointArn: Schema_String,
      Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    }),
  );

export type UpdateRecoveryPointLifecycleInput =
  typeof UpdateRecoveryPointLifecycleInput.Type;

export const UpdateRecoveryPointLifecycleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
      CalculatedLifecycle: optionalKey(
        optionalRestJsonMember(CalculatedLifecycle),
      ),
    }),
  );

export type UpdateRecoveryPointLifecycleResponseContent =
  typeof UpdateRecoveryPointLifecycleResponseContent.Type;

export const CopyJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    CopyJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    DestinationBackupVaultArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DestinationVaultType: optionalKey(optionalRestJsonMember(Schema_String)),
    DestinationVaultLockState: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DestinationRecoveryPointArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DestinationEncryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DestinationRecoveryPointLifecycle: optionalKey(
      optionalRestJsonMember(Lifecycle),
    ),
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(CopyJobState)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedBy: optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    CreatedByBackupJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    ParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    IsParent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    CompositeMemberIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    NumberOfChildJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ChildJobsInState: optionalKey(
      optionalRestJsonMember(CopyJobChildJobsInState),
    ),
    ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CopyJob" }),
);

export type CopyJob = typeof CopyJob.Type;

export const BackupJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    BackupJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    VaultType: optionalKey(optionalRestJsonMember(Schema_String)),
    VaultLockState: optionalKey(optionalRestJsonMember(Schema_String)),
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    RecoveryPointLifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    IsEncrypted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(BackupJobState)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    PercentDone: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedBy: optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    ExpectedCompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StartBy: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    BytesTransferred: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BackupOptions: optionalKey(optionalRestJsonMember(BackupOptions)),
    BackupType: optionalKey(optionalRestJsonMember(Schema_String)),
    ParentJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    IsParent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    InitiationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MessageCategory: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BackupJob" }),
);

export type BackupJob = typeof BackupJob.Type;

export const CopyAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    DestinationBackupVaultArn: Schema_String,
  }).annotate({ identifier: "CopyAction" }),
);

export type CopyAction = typeof CopyAction.Type;

export const DescribeBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupVaultName: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      VaultType: optionalKey(optionalRestJsonMember(VaultType)),
      VaultState: optionalKey(optionalRestJsonMember(VaultState)),
      EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      NumberOfRecoveryPoints: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Locked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MinRetentionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MaxRetentionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LockDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SourceBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      MpaApprovalTeamArn: optionalKey(optionalRestJsonMember(Schema_String)),
      MpaSessionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      LatestMpaApprovalTeamUpdate: optionalKey(
        optionalRestJsonMember(LatestMpaApprovalTeamUpdate),
      ),
      EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
      ApplianceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBackupVaultResponseContent =
  typeof DescribeBackupVaultResponseContent.Type;

export const DescribeRecoveryPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupVaultName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      CreatedBy: optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
      IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InitiationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BackupSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CalculatedLifecycle: optionalKey(
        optionalRestJsonMember(CalculatedLifecycle),
      ),
      Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
      EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      IsEncrypted: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      StorageClass: optionalKey(optionalRestJsonMember(StorageClass)),
      LastRestoreTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ParentRecoveryPointArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CompositeMemberIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      IsParent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
      VaultType: optionalKey(optionalRestJsonMember(VaultType)),
      IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
      IndexStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
      ScanResults: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ScanResult).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
    }),
  );

export type DescribeRecoveryPointResponseContent =
  typeof DescribeRecoveryPointResponseContent.Type;

export const RecoveryPointByBackupVault = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    BackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceBackupVaultArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    CreatedBy: optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
    IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    InitiationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    BackupSizeInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CalculatedLifecycle: optionalKey(
      optionalRestJsonMember(CalculatedLifecycle),
    ),
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    IsEncrypted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LastRestoreTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ParentRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CompositeMemberIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    IsParent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    VaultType: optionalKey(optionalRestJsonMember(VaultType)),
    IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
    AggregatedScanResult: optionalKey(
      optionalRestJsonMember(AggregatedScanResult),
    ),
  }).annotate({ identifier: "RecoveryPointByBackupVault" }),
);

export type RecoveryPointByBackupVault = typeof RecoveryPointByBackupVault.Type;

export const RecoveryPointByResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RecoveryPointStatus)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    EncryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    BackupSizeBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BackupVaultName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    IsParent: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ParentRecoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    VaultType: optionalKey(optionalRestJsonMember(VaultType)),
    IndexStatus: optionalKey(optionalRestJsonMember(IndexStatus)),
    IndexStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    EncryptionKeyType: optionalKey(optionalRestJsonMember(EncryptionKeyType)),
    AggregatedScanResult: optionalKey(
      optionalRestJsonMember(AggregatedScanResult),
    ),
  }).annotate({ identifier: "RecoveryPointByResource" }),
);

export type RecoveryPointByResource = typeof RecoveryPointByResource.Type;

export const DescribeReportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportJob: optionalKey(optionalRestJsonMember(ReportJob)),
    }),
  );

export type DescribeReportJobResponseContent =
  typeof DescribeReportJobResponseContent.Type;

export const ListReportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReportJobs: optionalKey(optionalRestJsonMember(Schema_Array(ReportJob))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListReportJobsResponseContent =
  typeof ListReportJobsResponseContent.Type;

export const BackupSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelectionName: Schema_String.check(schemaPattern_10),
    IamRoleArn: Schema_String,
    Resources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    ListOfTags: optionalKey(optionalRestJsonMember(Schema_Array(Condition))),
    NotResources: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Conditions: optionalKey(optionalRestJsonMember(Conditions)),
  }).annotate({ identifier: "BackupSelection" }),
);

export type BackupSelection = typeof BackupSelection.Type;

export const RestoreTestingPlanForCreate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecoveryPointSelection: RestoreTestingRecoveryPointSelection,
      RestoreTestingPlanName: Schema_String,
      ScheduleExpression: Schema_String,
      ScheduleExpressionTimezone: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      StartWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingPlanForCreate" }),
);

export type RestoreTestingPlanForCreate =
  typeof RestoreTestingPlanForCreate.Type;

export const RestoreTestingPlanForGet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    LastExecutionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RecoveryPointSelection: RestoreTestingRecoveryPointSelection,
    RestoreTestingPlanArn: Schema_String,
    RestoreTestingPlanName: Schema_String,
    ScheduleExpression: Schema_String,
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    StartWindowHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RestoreTestingPlanForGet" }),
);

export type RestoreTestingPlanForGet = typeof RestoreTestingPlanForGet.Type;

export const RestoreTestingPlanForUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecoveryPointSelection: optionalKey(
        optionalRestJsonMember(RestoreTestingRecoveryPointSelection),
      ),
      ScheduleExpression: optionalKey(optionalRestJsonMember(Schema_String)),
      ScheduleExpressionTimezone: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      StartWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingPlanForUpdate" }),
);

export type RestoreTestingPlanForUpdate =
  typeof RestoreTestingPlanForUpdate.Type;

export const RestoreTestingSelectionForCreate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IamRoleArn: Schema_String,
      ProtectedResourceArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ProtectedResourceConditions: optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      ProtectedResourceType: Schema_String,
      RestoreMetadataOverrides: optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      RestoreTestingSelectionName: Schema_String,
      ValidationWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForCreate" }),
  );

export type RestoreTestingSelectionForCreate =
  typeof RestoreTestingSelectionForCreate.Type;

export const RestoreTestingSelectionForGet = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      IamRoleArn: Schema_String,
      ProtectedResourceArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ProtectedResourceConditions: optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      ProtectedResourceType: Schema_String,
      RestoreMetadataOverrides: optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelectionName: Schema_String,
      ValidationWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForGet" }),
);

export type RestoreTestingSelectionForGet =
  typeof RestoreTestingSelectionForGet.Type;

export const RestoreTestingSelectionForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IamRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ProtectedResourceArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      ProtectedResourceConditions: optionalKey(
        optionalRestJsonMember(ProtectedResourceConditions),
      ),
      RestoreMetadataOverrides: optionalKey(
        optionalRestJsonMember(SensitiveStringMap),
      ),
      ValidationWindowHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RestoreTestingSelectionForUpdate" }),
  );

export type RestoreTestingSelectionForUpdate =
  typeof RestoreTestingSelectionForUpdate.Type;

export const RestoreAccessBackupVaultListMember =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreAccessBackupVaultArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ApprovalDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VaultState: optionalKey(optionalRestJsonMember(VaultState)),
      LatestRevokeRequest: optionalKey(
        optionalRestJsonMember(LatestRevokeRequest),
      ),
    }).annotate({ identifier: "RestoreAccessBackupVaultListMember" }),
  );

export type RestoreAccessBackupVaultListMember =
  typeof RestoreAccessBackupVaultListMember.Type;

export const CreateFrameworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FrameworkName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    FrameworkDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    FrameworkControls: Schema_Array(FrameworkControl),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    FrameworkTags: optionalKey(optionalRestJsonMember(StringMap)),
  }),
);

export type CreateFrameworkInput = typeof CreateFrameworkInput.Type;

export const DescribeFrameworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FrameworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      FrameworkArn: optionalKey(optionalRestJsonMember(Schema_String)),
      FrameworkDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      FrameworkControls: optionalKey(
        optionalRestJsonMember(Schema_Array(FrameworkControl)),
      ),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DeploymentStatus: optionalKey(optionalRestJsonMember(Schema_String)),
      FrameworkStatus: optionalKey(optionalRestJsonMember(Schema_String)),
      IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeFrameworkResponseContent =
  typeof DescribeFrameworkResponseContent.Type;

export const UpdateFrameworkInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FrameworkName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    FrameworkDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    FrameworkControls: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameworkControl)),
    ),
    IdempotencyToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateFrameworkInput = typeof UpdateFrameworkInput.Type;

export const ListBackupPlanVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanVersionsList: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupPlansListMember)),
      ),
    }),
  );

export type ListBackupPlanVersionsResponseContent =
  typeof ListBackupPlanVersionsResponseContent.Type;

export const ListBackupPlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlansList: optionalKey(
        optionalRestJsonMember(Schema_Array(BackupPlansListMember)),
      ),
    }),
);

export type ListBackupPlansResponseContent =
  typeof ListBackupPlansResponseContent.Type;

export const ListScanJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      ScanJobs: Schema_Array(ScanJob),
    }),
);

export type ListScanJobsResponseContent =
  typeof ListScanJobsResponseContent.Type;

export const DescribeCopyJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CopyJob: optionalKey(optionalRestJsonMember(CopyJob)),
    }),
);

export type DescribeCopyJobResponseContent =
  typeof DescribeCopyJobResponseContent.Type;

export const ListCopyJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CopyJobs: optionalKey(optionalRestJsonMember(Schema_Array(CopyJob))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCopyJobsResponseContent =
  typeof ListCopyJobsResponseContent.Type;

export const ListBackupJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupJobs: optionalKey(optionalRestJsonMember(Schema_Array(BackupJob))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBackupJobsResponseContent =
  typeof ListBackupJobsResponseContent.Type;

export const BackupRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: Schema_String.check(schemaPattern_10),
    TargetBackupVaultName: Schema_String.check(schemaPattern),
    TargetLogicallyAirGappedBackupVaultArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ScheduleExpression: optionalKey(optionalRestJsonMember(Schema_String)),
    StartWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: optionalKey(optionalRestJsonMember(Tags)),
    CopyActions: optionalKey(optionalRestJsonMember(Schema_Array(CopyAction))),
    EnableContinuousBackup: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    IndexActions: optionalKey(
      optionalRestJsonMember(Schema_Array(IndexAction)),
    ),
    ScanActions: optionalKey(optionalRestJsonMember(Schema_Array(ScanAction))),
    LocalBackupConfiguration: optionalKey(
      optionalRestJsonMember(LocalBackupConfiguration),
    ),
  }).annotate({ identifier: "BackupRuleInput" }),
);

export type BackupRuleInput = typeof BackupRuleInput.Type;

export const BackupRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: Schema_String.check(schemaPattern_10),
    TargetBackupVaultName: Schema_String.check(schemaPattern),
    TargetLogicallyAirGappedBackupVaultArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ScheduleExpression: optionalKey(optionalRestJsonMember(Schema_String)),
    StartWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CompletionWindowMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Lifecycle: optionalKey(optionalRestJsonMember(Lifecycle)),
    RecoveryPointTags: optionalKey(optionalRestJsonMember(Tags)),
    RuleId: optionalKey(optionalRestJsonMember(Schema_String)),
    CopyActions: optionalKey(optionalRestJsonMember(Schema_Array(CopyAction))),
    EnableContinuousBackup: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    IndexActions: optionalKey(
      optionalRestJsonMember(Schema_Array(IndexAction)),
    ),
    ScanActions: optionalKey(optionalRestJsonMember(Schema_Array(ScanAction))),
    LocalBackupConfiguration: optionalKey(
      optionalRestJsonMember(LocalBackupConfiguration),
    ),
  }).annotate({ identifier: "BackupRule" }),
);

export type BackupRule = typeof BackupRule.Type;

export const ListRecoveryPointsByBackupVaultResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPoints: optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryPointByBackupVault)),
      ),
    }),
  );

export type ListRecoveryPointsByBackupVaultResponseContent =
  typeof ListRecoveryPointsByBackupVaultResponseContent.Type;

export const ListRecoveryPointsByResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryPoints: optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryPointByResource)),
      ),
    }),
  );

export type ListRecoveryPointsByResourceResponseContent =
  typeof ListRecoveryPointsByResourceResponseContent.Type;

export const CreateBackupSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: Schema_String,
    BackupSelection: BackupSelection,
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateBackupSelectionInput = typeof CreateBackupSelectionInput.Type;

export const GetBackupSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupSelection: optionalKey(optionalRestJsonMember(BackupSelection)),
      SelectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBackupSelectionResponseContent =
  typeof GetBackupSelectionResponseContent.Type;

export const CreateRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreTestingPlan: RestoreTestingPlanForCreate,
      Tags: optionalKey(optionalRestJsonMember(SensitiveStringMap)),
    }),
);

export type CreateRestoreTestingPlanInput =
  typeof CreateRestoreTestingPlanInput.Type;

export const GetRestoreTestingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreTestingPlan: RestoreTestingPlanForGet,
    }),
  );

export type GetRestoreTestingPlanResponseContent =
  typeof GetRestoreTestingPlanResponseContent.Type;

export const UpdateRestoreTestingPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RestoreTestingPlan: RestoreTestingPlanForUpdate,
      RestoreTestingPlanName: Schema_String,
    }),
);

export type UpdateRestoreTestingPlanInput =
  typeof UpdateRestoreTestingPlanInput.Type;

export const CreateRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelection: RestoreTestingSelectionForCreate,
    }),
  );

export type CreateRestoreTestingSelectionInput =
  typeof CreateRestoreTestingSelectionInput.Type;

export const GetRestoreTestingSelectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreTestingSelection: RestoreTestingSelectionForGet,
    }),
  );

export type GetRestoreTestingSelectionResponseContent =
  typeof GetRestoreTestingSelectionResponseContent.Type;

export const UpdateRestoreTestingSelectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RestoreTestingPlanName: Schema_String,
      RestoreTestingSelection: RestoreTestingSelectionForUpdate,
      RestoreTestingSelectionName: Schema_String,
    }),
  );

export type UpdateRestoreTestingSelectionInput =
  typeof UpdateRestoreTestingSelectionInput.Type;

export const ListRestoreAccessBackupVaultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RestoreAccessBackupVaults: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RestoreAccessBackupVaultListMember),
        ),
      ),
    }),
  );

export type ListRestoreAccessBackupVaultsResponseContent =
  typeof ListRestoreAccessBackupVaultsResponseContent.Type;

export const BackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanName: Schema_String,
    Rules: Schema_Array(BackupRuleInput),
    AdvancedBackupSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
    ),
    ScanSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(ScanSetting)),
    ),
  }).annotate({ identifier: "BackupPlanInput" }),
);

export type BackupPlanInput = typeof BackupPlanInput.Type;

export const BackupPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanName: Schema_String,
    Rules: Schema_Array(BackupRule),
    AdvancedBackupSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
    ),
    ScanSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(ScanSetting)),
    ),
  }).annotate({ identifier: "BackupPlan" }),
);

export type BackupPlan = typeof BackupPlan.Type;

export const CreateBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlan: BackupPlanInput,
    BackupPlanTags: optionalKey(optionalRestJsonMember(Tags)),
    CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateBackupPlanInput = typeof CreateBackupPlanInput.Type;

export const UpdateBackupPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupPlanId: Schema_String,
    BackupPlan: BackupPlanInput,
  }),
);

export type UpdateBackupPlanInput = typeof UpdateBackupPlanInput.Type;

export const GetBackupPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupPlan: optionalKey(optionalRestJsonMember(BackupPlan)),
      BackupPlanId: optionalKey(optionalRestJsonMember(Schema_String)),
      BackupPlanArn: optionalKey(optionalRestJsonMember(Schema_String)),
      VersionId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatorRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DeletionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastExecutionDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AdvancedBackupSettings: optionalKey(
        optionalRestJsonMember(Schema_Array(AdvancedBackupSetting)),
      ),
      ScheduledRunsPreview: optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduledPlanExecutionMember)),
      ),
    }),
);

export type GetBackupPlanResponseContent =
  typeof GetBackupPlanResponseContent.Type;

export const GetBackupPlanFromJSONResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupPlan: optionalKey(optionalRestJsonMember(BackupPlan)),
    }),
  );

export type GetBackupPlanFromJSONResponseContent =
  typeof GetBackupPlanFromJSONResponseContent.Type;

export const GetBackupPlanFromTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupPlanDocument: optionalKey(optionalRestJsonMember(BackupPlan)),
    }),
  );

export type GetBackupPlanFromTemplateResponseContent =
  typeof GetBackupPlanFromTemplateResponseContent.Type;
