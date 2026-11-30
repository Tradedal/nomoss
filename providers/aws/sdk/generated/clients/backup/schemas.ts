// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type AccessPointMetadataMap = { readonly [x: string]: string };

export const AccessPointMetadataMap = Schema.Record(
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
      expected: "an object with property names matching the schema",
      identifier: "AccessPointMetadataMap",
    }),
  );

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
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
  )
  .check(
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TagMap",
    }),
  );

export type AccessPointStatus =
  | "AVAILABLE"
  | "CREATING"
  | "DELETING"
  | "DISASSOCIATED"
  | "DISASSOCIATING"
  | "EXPIRED"
  | "FAILED"
  | string;

export const AccessPointStatus = Schema.Union([
  Schema.Literal("AVAILABLE"),
  Schema.Literal("CREATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("DISASSOCIATED"),
  Schema.Literal("DISASSOCIATING"),
  Schema.Literal("EXPIRED"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "AccessPointStatus" });

export type LifecycleDeleteAfterEvent = "DELETE_AFTER_COPY";

export const LifecycleDeleteAfterEvent = Schema.Literal(
  "DELETE_AFTER_COPY",
).annotate({ identifier: "LifecycleDeleteAfterEvent" });

export type Lifecycle = {
  readonly MoveToColdStorageAfterDays?: number;
  readonly DeleteAfterDays?: number;
  readonly OptInToArchiveForSupportedResources?: boolean;
  readonly DeleteAfterEvent?: LifecycleDeleteAfterEvent;
};

export const Lifecycle = Schema.Struct({
  MoveToColdStorageAfterDays: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  DeleteAfterDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  OptInToArchiveForSupportedResources: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  DeleteAfterEvent: Schema.optionalKey(
    optionalRestJsonMember(LifecycleDeleteAfterEvent),
  ),
}).annotate({ identifier: "Lifecycle" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Tags",
    }),
  );

export type CopyAction = {
  readonly Lifecycle?: Lifecycle;
  readonly DestinationBackupVaultArn: string;
};

export const CopyAction = Schema.Struct({
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  DestinationBackupVaultArn: Schema.String,
}).annotate({ identifier: "CopyAction" });

export type IndexAction = {
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
};

export const IndexAction = Schema.Struct({
  ResourceTypes: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
          }),
        ),
      ),
    ),
  ),
}).annotate({ identifier: "IndexAction" });

export type MalwareScanner = "GUARDDUTY";

export const MalwareScanner = Schema.Literal("GUARDDUTY").annotate({
  identifier: "MalwareScanner",
});

export type ScanMode = "FULL_SCAN" | "INCREMENTAL_SCAN" | string;

export const ScanMode = Schema.Union([
  Schema.Literal("FULL_SCAN"),
  Schema.Literal("INCREMENTAL_SCAN"),
  Schema.String,
]).annotate({ identifier: "ScanMode" });

export type ScanAction = {
  readonly MalwareScanner?: MalwareScanner;
  readonly ScanMode?: ScanMode;
};

export const ScanAction = Schema.Struct({
  MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
  ScanMode: Schema.optionalKey(optionalRestJsonMember(ScanMode)),
}).annotate({ identifier: "ScanAction" });

export type BackupRuleInput = {
  readonly RuleName: string;
  readonly TargetBackupVaultName: string;
  readonly TargetLogicallyAirGappedBackupVaultArn?: string;
  readonly ScheduleExpression?: string;
  readonly StartWindowMinutes?: number;
  readonly CompletionWindowMinutes?: number;
  readonly Lifecycle?: Lifecycle;
  readonly RecoveryPointTags?: Tags;
  readonly CopyActions?: globalThis.ReadonlyArray<CopyAction>;
  readonly EnableContinuousBackup?: boolean;
  readonly ScheduleExpressionTimezone?: string;
  readonly IndexActions?: globalThis.ReadonlyArray<IndexAction>;
  readonly ScanActions?: globalThis.ReadonlyArray<ScanAction>;
};

export const BackupRuleInput = Schema.Struct({
  RuleName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
    }),
  ),
  TargetBackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ScheduleExpression: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StartWindowMinutes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  CompletionWindowMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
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
}).annotate({ identifier: "BackupRuleInput" });

export type BackupOptions = { readonly [x: string]: string };

export const BackupOptions = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "BackupOptions",
  }),
);

export type AdvancedBackupSetting = {
  readonly ResourceType?: string;
  readonly BackupOptions?: BackupOptions;
};

export const AdvancedBackupSetting = Schema.Struct({
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
}).annotate({ identifier: "AdvancedBackupSetting" });

export type ScanSetting = {
  readonly MalwareScanner?: MalwareScanner;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly ScannerRoleArn?: string;
};

export const ScanSetting = Schema.Struct({
  MalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
  ResourceTypes: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
          }),
        ),
      ),
    ),
  ),
  ScannerRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ScanSetting" });

export type BackupPlanInput = {
  readonly BackupPlanName: string;
  readonly Rules: globalThis.ReadonlyArray<BackupRuleInput>;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
  readonly ScanSettings?: globalThis.ReadonlyArray<ScanSetting>;
};

export const BackupPlanInput = Schema.Struct({
  BackupPlanName: Schema.String,
  Rules: Schema.Array(BackupRuleInput),
  AdvancedBackupSettings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
  ),
  ScanSettings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ScanSetting)),
  ),
}).annotate({ identifier: "BackupPlanInput" });

export type ConditionType = "STRINGEQUALS";

export const ConditionType = Schema.Literal("STRINGEQUALS").annotate({
  identifier: "ConditionType",
});

export type Condition = {
  readonly ConditionType: ConditionType;
  readonly ConditionKey: string;
  readonly ConditionValue: string;
};

export const Condition = Schema.Struct({
  ConditionType: ConditionType,
  ConditionKey: Schema.String,
  ConditionValue: Schema.String,
}).annotate({ identifier: "Condition" });

export type ConditionParameter = {
  readonly ConditionKey?: string;
  readonly ConditionValue?: string;
};

export const ConditionParameter = Schema.Struct({
  ConditionKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ConditionValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ConditionParameter" });

export type Conditions = {
  readonly StringEquals?: globalThis.ReadonlyArray<ConditionParameter>;
  readonly StringNotEquals?: globalThis.ReadonlyArray<ConditionParameter>;
  readonly StringLike?: globalThis.ReadonlyArray<ConditionParameter>;
  readonly StringNotLike?: globalThis.ReadonlyArray<ConditionParameter>;
};

export const Conditions = Schema.Struct({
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
}).annotate({ identifier: "Conditions" });

export type BackupSelection = {
  readonly SelectionName: string;
  readonly IamRoleArn: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
  readonly ListOfTags?: globalThis.ReadonlyArray<Condition>;
  readonly NotResources?: globalThis.ReadonlyArray<string>;
  readonly Conditions?: Conditions;
};

export const BackupSelection = Schema.Struct({
  SelectionName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
    }),
  ),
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
}).annotate({ identifier: "BackupSelection" });

export type ControlInputParameter = {
  readonly ParameterName?: string;
  readonly ParameterValue?: string;
};

export const ControlInputParameter = Schema.Struct({
  ParameterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ParameterValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ControlInputParameter" });

export type StringMap = { readonly [x: string]: string };

export const StringMap = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "stringMap",
  }),
);

export type ControlScope = {
  readonly ComplianceResourceIds?: globalThis.ReadonlyArray<string>;
  readonly ComplianceResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly Tags?: StringMap;
};

export const ControlScope = Schema.Struct({
  ComplianceResourceIds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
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
}).annotate({ identifier: "ControlScope" });

export type FrameworkControl = {
  readonly ControlName: string;
  readonly ControlInputParameters?: globalThis.ReadonlyArray<ControlInputParameter>;
  readonly ControlScope?: ControlScope;
};

export const FrameworkControl = Schema.Struct({
  ControlName: Schema.String,
  ControlInputParameters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ControlInputParameter)),
  ),
  ControlScope: Schema.optionalKey(optionalRestJsonMember(ControlScope)),
}).annotate({ identifier: "FrameworkControl" });

export type DateRange = { readonly FromDate: number; readonly ToDate: number };

export const DateRange = Schema.Struct({
  FromDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ToDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "DateRange" });

export type RecoveryPointSelection = {
  readonly VaultNames?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly DateRange?: DateRange;
};

export const RecoveryPointSelection = Schema.Struct({
  VaultNames: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  ResourceIdentifiers: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  DateRange: Schema.optionalKey(optionalRestJsonMember(DateRange)),
}).annotate({ identifier: "RecoveryPointSelection" });

export type LegalHoldStatus =
  | "CREATING"
  | "ACTIVE"
  | "CANCELING"
  | "CANCELED"
  | string;

export const LegalHoldStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("CANCELING"),
  Schema.Literal("CANCELED"),
  Schema.String,
]).annotate({ identifier: "LegalHoldStatus" });

export type VaultState = "CREATING" | "AVAILABLE" | "FAILED" | string;

export const VaultState = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("AVAILABLE"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "VaultState" });

export type ReportDeliveryChannel = {
  readonly S3BucketName: string;
  readonly S3KeyPrefix?: string;
  readonly Formats?: globalThis.ReadonlyArray<string>;
};

export const ReportDeliveryChannel = Schema.Struct({
  S3BucketName: Schema.String,
  S3KeyPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Formats: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ReportDeliveryChannel" });

export type ReportSetting = {
  readonly ReportTemplate: string;
  readonly FrameworkArns?: globalThis.ReadonlyArray<string>;
  readonly NumberOfFrameworks?: number;
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly OrganizationUnits?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
};

export const ReportSetting = Schema.Struct({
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
}).annotate({ identifier: "ReportSetting" });

export type RestoreTestingRecoveryPointSelectionAlgorithm =
  | "LATEST_WITHIN_WINDOW"
  | "RANDOM_WITHIN_WINDOW"
  | string;

export const RestoreTestingRecoveryPointSelectionAlgorithm = Schema.Union([
  Schema.Literal("LATEST_WITHIN_WINDOW"),
  Schema.Literal("RANDOM_WITHIN_WINDOW"),
  Schema.String,
]).annotate({ identifier: "RestoreTestingRecoveryPointSelectionAlgorithm" });

export type RestoreTestingRecoveryPointType =
  | "CONTINUOUS"
  | "SNAPSHOT"
  | string;

export const RestoreTestingRecoveryPointType = Schema.Union([
  Schema.Literal("CONTINUOUS"),
  Schema.Literal("SNAPSHOT"),
  Schema.String,
]).annotate({ identifier: "RestoreTestingRecoveryPointType" });

export type RestoreTestingRecoveryPointSelection = {
  readonly Algorithm?: RestoreTestingRecoveryPointSelectionAlgorithm;
  readonly ExcludeVaults?: globalThis.ReadonlyArray<string>;
  readonly IncludeVaults?: globalThis.ReadonlyArray<string>;
  readonly RecoveryPointTypes?: globalThis.ReadonlyArray<RestoreTestingRecoveryPointType>;
  readonly SelectionWindowDays?: number;
};

export const RestoreTestingRecoveryPointSelection = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingRecoveryPointSelection" });

export type RestoreTestingPlanForCreate = {
  readonly RecoveryPointSelection: RestoreTestingRecoveryPointSelection;
  readonly RestoreTestingPlanName: string;
  readonly ScheduleExpression: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartWindowHours?: number;
};

export const RestoreTestingPlanForCreate = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingPlanForCreate" });

export type SensitiveStringMap = { readonly [x: string]: string };

export const SensitiveStringMap = Schema.Record(Schema.String, Schema.String)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "SensitiveStringMap",
    }),
  );

export type KeyValue = { readonly Key: string; readonly Value: string };

export const KeyValue = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "KeyValue" });

export type ProtectedResourceConditions = {
  readonly StringEquals?: globalThis.ReadonlyArray<KeyValue>;
  readonly StringNotEquals?: globalThis.ReadonlyArray<KeyValue>;
};

export const ProtectedResourceConditions = Schema.Struct({
  StringEquals: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(KeyValue)),
  ),
  StringNotEquals: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(KeyValue)),
  ),
}).annotate({ identifier: "ProtectedResourceConditions" });

export type RestoreTestingSelectionForCreate = {
  readonly IamRoleArn: string;
  readonly ProtectedResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ProtectedResourceConditions?: ProtectedResourceConditions;
  readonly ProtectedResourceType: string;
  readonly RestoreMetadataOverrides?: SensitiveStringMap;
  readonly RestoreTestingSelectionName: string;
  readonly ValidationWindowHours?: number;
};

export const RestoreTestingSelectionForCreate = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingSelectionForCreate" });

export type ResourceSelection = {
  readonly Resources: globalThis.ReadonlyArray<string>;
  readonly TieringDownSettingsInDays: number;
  readonly ResourceType: string;
};

export const ResourceSelection = Schema.Struct({
  Resources: Schema.Array(Schema.String),
  TieringDownSettingsInDays: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(60).annotate({
      expected: "a value greater than or equal to 60",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(36500).annotate({
      expected: "a value less than or equal to 36500",
    }),
  ),
  ResourceType: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
    }),
  ),
}).annotate({ identifier: "ResourceSelection" });

export type TieringConfigurationInputForCreate = {
  readonly TieringConfigurationName: string;
  readonly BackupVaultName: string;
  readonly ResourceSelection: globalThis.ReadonlyArray<ResourceSelection>;
};

export const TieringConfigurationInputForCreate = Schema.Struct({
  TieringConfigurationName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
    }),
  ),
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(\\*|[a-zA-Z0-9\\-_]{2,50})$",
    }),
  ),
  ResourceSelection: Schema.Array(ResourceSelection),
}).annotate({ identifier: "TieringConfigurationInputForCreate" });

export type BackupJobState =
  | "CREATED"
  | "PENDING"
  | "RUNNING"
  | "ABORTING"
  | "ABORTED"
  | "COMPLETED"
  | "FAILED"
  | "EXPIRED"
  | "PARTIAL"
  | string;

export const BackupJobState = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("PENDING"),
  Schema.Literal("RUNNING"),
  Schema.Literal("ABORTING"),
  Schema.Literal("ABORTED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILED"),
  Schema.Literal("EXPIRED"),
  Schema.Literal("PARTIAL"),
  Schema.String,
]).annotate({ identifier: "BackupJobState" });

export type RecoveryPointCreator = {
  readonly BackupPlanId?: string;
  readonly BackupPlanArn?: string;
  readonly BackupPlanName?: string;
  readonly BackupPlanVersion?: string;
  readonly BackupRuleId?: string;
  readonly BackupRuleName?: string;
  readonly BackupRuleCron?: string;
  readonly BackupRuleTimezone?: string;
};

export const RecoveryPointCreator = Schema.Struct({
  BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupRuleName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupRuleCron: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupRuleTimezone: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "RecoveryPointCreator" });

export type BackupJobChildJobsInState = { readonly [x: string]: number };

export const BackupJobChildJobsInState = Schema.Record(
  Schema.String,
  Schema.Finite,
).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "CREATED",
      "PENDING",
      "RUNNING",
      "ABORTING",
      "ABORTED",
      "COMPLETED",
      "FAILED",
      "EXPIRED",
      "PARTIAL",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "BackupJobChildJobsInState",
  }),
);

export type VaultType =
  | "BACKUP_VAULT"
  | "LOGICALLY_AIR_GAPPED_BACKUP_VAULT"
  | "RESTORE_ACCESS_BACKUP_VAULT"
  | string;

export const VaultType = Schema.Union([
  Schema.Literal("BACKUP_VAULT"),
  Schema.Literal("LOGICALLY_AIR_GAPPED_BACKUP_VAULT"),
  Schema.Literal("RESTORE_ACCESS_BACKUP_VAULT"),
  Schema.String,
]).annotate({ identifier: "VaultType" });

export type MpaSessionStatus = "PENDING" | "APPROVED" | "FAILED" | string;

export const MpaSessionStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("APPROVED"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "MpaSessionStatus" });

export type LatestMpaApprovalTeamUpdate = {
  readonly MpaSessionArn?: string;
  readonly Status?: MpaSessionStatus;
  readonly StatusMessage?: string;
  readonly InitiationDate?: number;
  readonly ExpiryDate?: number;
};

export const LatestMpaApprovalTeamUpdate = Schema.Struct({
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
}).annotate({ identifier: "LatestMpaApprovalTeamUpdate" });

export type EncryptionKeyType =
  | "AWS_OWNED_KMS_KEY"
  | "CUSTOMER_MANAGED_KMS_KEY"
  | string;

export const EncryptionKeyType = Schema.Union([
  Schema.Literal("AWS_OWNED_KMS_KEY"),
  Schema.Literal("CUSTOMER_MANAGED_KMS_KEY"),
  Schema.String,
]).annotate({ identifier: "EncryptionKeyType" });

export type CopyJobState =
  | "CREATED"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "PARTIAL"
  | string;

export const CopyJobState = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("RUNNING"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILED"),
  Schema.Literal("PARTIAL"),
  Schema.String,
]).annotate({ identifier: "CopyJobState" });

export type CopyJobChildJobsInState = { readonly [x: string]: number };

export const CopyJobChildJobsInState = Schema.Record(
  Schema.String,
  Schema.Finite,
).check(
  Schema.isPropertyNames(
    Schema.Literals(["CREATED", "RUNNING", "COMPLETED", "FAILED", "PARTIAL"]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "CopyJobChildJobsInState",
  }),
);

export type CopyJob = {
  readonly AccountId?: string;
  readonly CopyJobId?: string;
  readonly SourceBackupVaultArn?: string;
  readonly SourceRecoveryPointArn?: string;
  readonly DestinationBackupVaultArn?: string;
  readonly DestinationVaultType?: string;
  readonly DestinationVaultLockState?: string;
  readonly DestinationRecoveryPointArn?: string;
  readonly DestinationEncryptionKeyArn?: string;
  readonly DestinationRecoveryPointLifecycle?: Lifecycle;
  readonly ResourceArn?: string;
  readonly CreationDate?: number;
  readonly CompletionDate?: number;
  readonly State?: CopyJobState;
  readonly StatusMessage?: string;
  readonly BackupSizeInBytes?: number;
  readonly IamRoleArn?: string;
  readonly CreatedBy?: RecoveryPointCreator;
  readonly CreatedByBackupJobId?: string;
  readonly ResourceType?: string;
  readonly ParentJobId?: string;
  readonly IsParent?: boolean;
  readonly CompositeMemberIdentifier?: string;
  readonly NumberOfChildJobs?: number;
  readonly ChildJobsInState?: CopyJobChildJobsInState;
  readonly ResourceName?: string;
  readonly MessageCategory?: string;
};

export const CopyJob = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreatedBy: Schema.optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
  CreatedByBackupJobId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  ParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IsParent: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  CompositeMemberIdentifier: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  NumberOfChildJobs: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  ChildJobsInState: Schema.optionalKey(
    optionalRestJsonMember(CopyJobChildJobsInState),
  ),
  ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "CopyJob" });

export type GlobalSettings = { readonly [x: string]: string };

export const GlobalSettings = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "GlobalSettings",
  }),
);

export type RecoveryPointStatus =
  | "COMPLETED"
  | "PARTIAL"
  | "DELETING"
  | "EXPIRED"
  | "AVAILABLE"
  | "STOPPED"
  | "CREATING"
  | string;

export const RecoveryPointStatus = Schema.Union([
  Schema.Literal("COMPLETED"),
  Schema.Literal("PARTIAL"),
  Schema.Literal("DELETING"),
  Schema.Literal("EXPIRED"),
  Schema.Literal("AVAILABLE"),
  Schema.Literal("STOPPED"),
  Schema.Literal("CREATING"),
  Schema.String,
]).annotate({ identifier: "RecoveryPointStatus" });

export type CalculatedLifecycle = {
  readonly MoveToColdStorageAt?: number;
  readonly DeleteAt?: number;
};

export const CalculatedLifecycle = Schema.Struct({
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
}).annotate({ identifier: "CalculatedLifecycle" });

export type StorageClass = "WARM" | "COLD" | "DELETED" | string;

export const StorageClass = Schema.Union([
  Schema.Literal("WARM"),
  Schema.Literal("COLD"),
  Schema.Literal("DELETED"),
  Schema.String,
]).annotate({ identifier: "StorageClass" });

export type IndexStatus = "PENDING" | "ACTIVE" | "FAILED" | "DELETING" | string;

export const IndexStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("FAILED"),
  Schema.Literal("DELETING"),
  Schema.String,
]).annotate({ identifier: "IndexStatus" });

export type ScanJobState =
  | "COMPLETED"
  | "COMPLETED_WITH_ISSUES"
  | "FAILED"
  | "CANCELED"
  | string;

export const ScanJobState = Schema.Union([
  Schema.Literal("COMPLETED"),
  Schema.Literal("COMPLETED_WITH_ISSUES"),
  Schema.Literal("FAILED"),
  Schema.Literal("CANCELED"),
  Schema.String,
]).annotate({ identifier: "ScanJobState" });

export type ScanFinding = "MALWARE";

export const ScanFinding = Schema.Literal("MALWARE").annotate({
  identifier: "ScanFinding",
});

export type ScanResult = {
  readonly MalwareScanner?: MalwareScanner;
  readonly ScanJobState?: ScanJobState;
  readonly LastScanTimestamp?: number;
  readonly Findings?: globalThis.ReadonlyArray<ScanFinding>;
};

export const ScanResult = Schema.Struct({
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
}).annotate({ identifier: "ScanResult" });

export type ResourceTypeOptInPreference = { readonly [x: string]: boolean };

export const ResourceTypeOptInPreference = Schema.Record(
  Schema.String,
  Schema.Boolean.annotate({ default: false }),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResourceTypeOptInPreference",
  }),
);

export type ResourceTypeManagementPreference = {
  readonly [x: string]: boolean;
};

export const ResourceTypeManagementPreference = Schema.Record(
  Schema.String,
  Schema.Boolean.annotate({ default: false }),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResourceTypeManagementPreference",
  }),
);

export type ReportDestination = {
  readonly S3BucketName?: string;
  readonly S3Keys?: globalThis.ReadonlyArray<string>;
};

export const ReportDestination = Schema.Struct({
  S3BucketName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  S3Keys: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ReportDestination" });

export type ReportJob = {
  readonly ReportJobId?: string;
  readonly ReportPlanArn?: string;
  readonly ReportTemplate?: string;
  readonly CreationTime?: number;
  readonly CompletionTime?: number;
  readonly Status?: string;
  readonly StatusMessage?: string;
  readonly ReportDestination?: ReportDestination;
};

export const ReportJob = Schema.Struct({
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
}).annotate({ identifier: "ReportJob" });

export type ReportPlan = {
  readonly ReportPlanArn?: string;
  readonly ReportPlanName?: string;
  readonly ReportPlanDescription?: string;
  readonly ReportSetting?: ReportSetting;
  readonly ReportDeliveryChannel?: ReportDeliveryChannel;
  readonly DeploymentStatus?: string;
  readonly CreationTime?: number;
  readonly LastAttemptedExecutionTime?: number;
  readonly LastSuccessfulExecutionTime?: number;
};

export const ReportPlan = Schema.Struct({
  ReportPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ReportPlanName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
        ),
    ),
  ),
  ReportPlanDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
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
}).annotate({ identifier: "ReportPlan" });

export type RestoreJobStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "ABORTED"
  | "FAILED"
  | string;

export const RestoreJobStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("RUNNING"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("ABORTED"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "RestoreJobStatus" });

export type RestoreJobCreator = { readonly RestoreTestingPlanArn?: string };

export const RestoreJobCreator = Schema.Struct({
  RestoreTestingPlanArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "RestoreJobCreator" });

export type RestoreValidationStatus =
  | "FAILED"
  | "SUCCESSFUL"
  | "TIMED_OUT"
  | "VALIDATING"
  | string;

export const RestoreValidationStatus = Schema.Union([
  Schema.Literal("FAILED"),
  Schema.Literal("SUCCESSFUL"),
  Schema.Literal("TIMED_OUT"),
  Schema.Literal("VALIDATING"),
  Schema.String,
]).annotate({ identifier: "RestoreValidationStatus" });

export type RestoreDeletionStatus =
  | "DELETING"
  | "FAILED"
  | "SUCCESSFUL"
  | string;

export const RestoreDeletionStatus = Schema.Union([
  Schema.Literal("DELETING"),
  Schema.Literal("FAILED"),
  Schema.Literal("SUCCESSFUL"),
  Schema.String,
]).annotate({ identifier: "RestoreDeletionStatus" });

export type ScanJobCreator = {
  readonly BackupPlanArn: string;
  readonly BackupPlanId: string;
  readonly BackupPlanVersion: string;
  readonly BackupRuleId: string;
};

export const ScanJobCreator = Schema.Struct({
  BackupPlanArn: Schema.String,
  BackupPlanId: Schema.String,
  BackupPlanVersion: Schema.String,
  BackupRuleId: Schema.String,
}).annotate({ identifier: "ScanJobCreator" });

export type ScanResourceType = "EBS" | "EC2" | "S3" | string;

export const ScanResourceType = Schema.Union([
  Schema.Literal("EBS"),
  Schema.Literal("EC2"),
  Schema.Literal("S3"),
  Schema.String,
]).annotate({ identifier: "ScanResourceType" });

export type ScanResultStatus =
  | "NO_THREATS_FOUND"
  | "THREATS_FOUND"
  | "UNKNOWN"
  | string;

export const ScanResultStatus = Schema.Union([
  Schema.Literal("NO_THREATS_FOUND"),
  Schema.Literal("THREATS_FOUND"),
  Schema.Literal("UNKNOWN"),
  Schema.String,
]).annotate({ identifier: "ScanResultStatus" });

export type ScanResultInfo = { readonly ScanResultStatus: ScanResultStatus };

export const ScanResultInfo = Schema.Struct({
  ScanResultStatus: ScanResultStatus,
}).annotate({ identifier: "ScanResultInfo" });

export type ScanState =
  | "CANCELED"
  | "COMPLETED"
  | "COMPLETED_WITH_ISSUES"
  | "CREATED"
  | "FAILED"
  | "RUNNING"
  | string;

export const ScanState = Schema.Union([
  Schema.Literal("CANCELED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("COMPLETED_WITH_ISSUES"),
  Schema.Literal("CREATED"),
  Schema.Literal("FAILED"),
  Schema.Literal("RUNNING"),
  Schema.String,
]).annotate({ identifier: "ScanState" });

export type BackupRule = {
  readonly RuleName: string;
  readonly TargetBackupVaultName: string;
  readonly TargetLogicallyAirGappedBackupVaultArn?: string;
  readonly ScheduleExpression?: string;
  readonly StartWindowMinutes?: number;
  readonly CompletionWindowMinutes?: number;
  readonly Lifecycle?: Lifecycle;
  readonly RecoveryPointTags?: Tags;
  readonly RuleId?: string;
  readonly CopyActions?: globalThis.ReadonlyArray<CopyAction>;
  readonly EnableContinuousBackup?: boolean;
  readonly ScheduleExpressionTimezone?: string;
  readonly IndexActions?: globalThis.ReadonlyArray<IndexAction>;
  readonly ScanActions?: globalThis.ReadonlyArray<ScanAction>;
};

export const BackupRule = Schema.Struct({
  RuleName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
    }),
  ),
  TargetBackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ScheduleExpression: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StartWindowMinutes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  CompletionWindowMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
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
}).annotate({ identifier: "BackupRule" });

export type BackupPlan = {
  readonly BackupPlanName: string;
  readonly Rules: globalThis.ReadonlyArray<BackupRule>;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
  readonly ScanSettings?: globalThis.ReadonlyArray<ScanSetting>;
};

export const BackupPlan = Schema.Struct({
  BackupPlanName: Schema.String,
  Rules: Schema.Array(BackupRule),
  AdvancedBackupSettings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AdvancedBackupSetting)),
  ),
  ScanSettings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ScanSetting)),
  ),
}).annotate({ identifier: "BackupPlan" });

export type RuleExecutionType =
  | "CONTINUOUS"
  | "SNAPSHOTS"
  | "CONTINUOUS_AND_SNAPSHOTS"
  | string;

export const RuleExecutionType = Schema.Union([
  Schema.Literal("CONTINUOUS"),
  Schema.Literal("SNAPSHOTS"),
  Schema.Literal("CONTINUOUS_AND_SNAPSHOTS"),
  Schema.String,
]).annotate({ identifier: "RuleExecutionType" });

export type ScheduledPlanExecutionMember = {
  readonly ExecutionTime?: number;
  readonly RuleId?: string;
  readonly RuleExecutionType?: RuleExecutionType;
};

export const ScheduledPlanExecutionMember = Schema.Struct({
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
}).annotate({ identifier: "ScheduledPlanExecutionMember" });

export type BackupVaultEvent =
  | "BACKUP_JOB_STARTED"
  | "BACKUP_JOB_COMPLETED"
  | "BACKUP_JOB_SUCCESSFUL"
  | "BACKUP_JOB_FAILED"
  | "BACKUP_JOB_EXPIRED"
  | "RESTORE_JOB_STARTED"
  | "RESTORE_JOB_COMPLETED"
  | "RESTORE_JOB_SUCCESSFUL"
  | "RESTORE_JOB_FAILED"
  | "COPY_JOB_STARTED"
  | "COPY_JOB_SUCCESSFUL"
  | "COPY_JOB_FAILED"
  | "RECOVERY_POINT_MODIFIED"
  | "BACKUP_PLAN_CREATED"
  | "BACKUP_PLAN_MODIFIED"
  | "S3_BACKUP_OBJECT_FAILED"
  | "S3_RESTORE_OBJECT_FAILED"
  | "CONTINUOUS_BACKUP_INTERRUPTED"
  | "RECOVERY_POINT_INDEX_COMPLETED"
  | "RECOVERY_POINT_INDEX_DELETED"
  | "RECOVERY_POINT_INDEXING_FAILED"
  | "EKS_RESTORE_OBJECT_FAILED"
  | "EKS_RESTORE_OBJECT_SKIPPED"
  | "EKS_BACKUP_OBJECT_FAILED"
  | "ACCESS_POINT_AVAILABLE"
  | "ACCESS_POINT_CREATION_FAILED"
  | "ACCESS_POINT_DELETED"
  | "ACCESS_POINT_DELETION_FAILED"
  | "ACCESS_POINT_EXPIRED"
  | "ACCESS_POINT_DISASSOCIATED"
  | string;

export const BackupVaultEvent = Schema.Union([
  Schema.Literal("BACKUP_JOB_STARTED"),
  Schema.Literal("BACKUP_JOB_COMPLETED"),
  Schema.Literal("BACKUP_JOB_SUCCESSFUL"),
  Schema.Literal("BACKUP_JOB_FAILED"),
  Schema.Literal("BACKUP_JOB_EXPIRED"),
  Schema.Literal("RESTORE_JOB_STARTED"),
  Schema.Literal("RESTORE_JOB_COMPLETED"),
  Schema.Literal("RESTORE_JOB_SUCCESSFUL"),
  Schema.Literal("RESTORE_JOB_FAILED"),
  Schema.Literal("COPY_JOB_STARTED"),
  Schema.Literal("COPY_JOB_SUCCESSFUL"),
  Schema.Literal("COPY_JOB_FAILED"),
  Schema.Literal("RECOVERY_POINT_MODIFIED"),
  Schema.Literal("BACKUP_PLAN_CREATED"),
  Schema.Literal("BACKUP_PLAN_MODIFIED"),
  Schema.Literal("S3_BACKUP_OBJECT_FAILED"),
  Schema.Literal("S3_RESTORE_OBJECT_FAILED"),
  Schema.Literal("CONTINUOUS_BACKUP_INTERRUPTED"),
  Schema.Literal("RECOVERY_POINT_INDEX_COMPLETED"),
  Schema.Literal("RECOVERY_POINT_INDEX_DELETED"),
  Schema.Literal("RECOVERY_POINT_INDEXING_FAILED"),
  Schema.Literal("EKS_RESTORE_OBJECT_FAILED"),
  Schema.Literal("EKS_RESTORE_OBJECT_SKIPPED"),
  Schema.Literal("EKS_BACKUP_OBJECT_FAILED"),
  Schema.Literal("ACCESS_POINT_AVAILABLE"),
  Schema.Literal("ACCESS_POINT_CREATION_FAILED"),
  Schema.Literal("ACCESS_POINT_DELETED"),
  Schema.Literal("ACCESS_POINT_DELETION_FAILED"),
  Schema.Literal("ACCESS_POINT_EXPIRED"),
  Schema.Literal("ACCESS_POINT_DISASSOCIATED"),
  Schema.String,
]).annotate({ identifier: "BackupVaultEvent" });

export type Metadata = { readonly [x: string]: string };

export const Metadata = Schema.Record(Schema.String, Schema.String)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Metadata",
    }),
  );

export type RestoreTestingPlanForGet = {
  readonly CreationTime: number;
  readonly CreatorRequestId?: string;
  readonly LastExecutionTime?: number;
  readonly LastUpdateTime?: number;
  readonly RecoveryPointSelection: RestoreTestingRecoveryPointSelection;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
  readonly ScheduleExpression: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartWindowHours?: number;
};

export const RestoreTestingPlanForGet = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingPlanForGet" });

export type RestoreTestingSelectionForGet = {
  readonly CreationTime: number;
  readonly CreatorRequestId?: string;
  readonly IamRoleArn: string;
  readonly ProtectedResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ProtectedResourceConditions?: ProtectedResourceConditions;
  readonly ProtectedResourceType: string;
  readonly RestoreMetadataOverrides?: SensitiveStringMap;
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
  readonly ValidationWindowHours?: number;
};

export const RestoreTestingSelectionForGet = Schema.Struct({
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
}).annotate({ identifier: "RestoreTestingSelectionForGet" });

export type TieringConfiguration = {
  readonly TieringConfigurationName: string;
  readonly TieringConfigurationArn?: string;
  readonly BackupVaultName: string;
  readonly ResourceSelection: globalThis.ReadonlyArray<ResourceSelection>;
  readonly CreatorRequestId?: string;
  readonly CreationTime?: number;
  readonly LastUpdatedTime?: number;
};

export const TieringConfiguration = Schema.Struct({
  TieringConfigurationName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
    }),
  ),
  TieringConfigurationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(\\*|[a-zA-Z0-9\\-_]{2,50})$",
    }),
  ),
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
}).annotate({ identifier: "TieringConfiguration" });

export type ListAccessPointsMember = {
  readonly AccessPointArn: string;
  readonly AccessPointMetadata: AccessPointMetadataMap;
  readonly BackupVaultArn?: string;
  readonly BackupVaultName: string;
  readonly CreationTime: number;
  readonly Name: string;
  readonly RecoveryPointArn: string;
  readonly ResourceArn: string;
  readonly ResourceType: string;
  readonly Status: AccessPointStatus;
  readonly StatusMessage?: string;
};

export const ListAccessPointsMember = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
    }),
  ),
  AccessPointMetadata: AccessPointMetadataMap,
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      }),
    ),
  RecoveryPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$",
    }),
  ),
  ResourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:).+$",
    }),
  ),
  ResourceType: Schema.String,
  Status: AccessPointStatus,
  StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ListAccessPointsMember" });

export type BackupJobStatus =
  | "CREATED"
  | "PENDING"
  | "RUNNING"
  | "ABORTING"
  | "ABORTED"
  | "COMPLETED"
  | "FAILED"
  | "EXPIRED"
  | "PARTIAL"
  | "AGGREGATE_ALL"
  | "ANY"
  | string;

export const BackupJobStatus = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("PENDING"),
  Schema.Literal("RUNNING"),
  Schema.Literal("ABORTING"),
  Schema.Literal("ABORTED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILED"),
  Schema.Literal("EXPIRED"),
  Schema.Literal("PARTIAL"),
  Schema.Literal("AGGREGATE_ALL"),
  Schema.Literal("ANY"),
  Schema.String,
]).annotate({ identifier: "BackupJobStatus" });

export type AggregationPeriod =
  | "ONE_DAY"
  | "SEVEN_DAYS"
  | "FOURTEEN_DAYS"
  | string;

export const AggregationPeriod = Schema.Union([
  Schema.Literal("ONE_DAY"),
  Schema.Literal("SEVEN_DAYS"),
  Schema.Literal("FOURTEEN_DAYS"),
  Schema.String,
]).annotate({ identifier: "AggregationPeriod" });

export type BackupJobSummary = {
  readonly Region?: string;
  readonly AccountId?: string;
  readonly State?: BackupJobStatus;
  readonly ResourceType?: string;
  readonly MessageCategory?: string;
  readonly Count?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const BackupJobSummary = Schema.Struct({
  Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(BackupJobStatus)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "BackupJobSummary" });

export type BackupJob = {
  readonly AccountId?: string;
  readonly BackupJobId?: string;
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly VaultType?: string;
  readonly VaultLockState?: string;
  readonly RecoveryPointArn?: string;
  readonly RecoveryPointLifecycle?: Lifecycle;
  readonly EncryptionKeyArn?: string;
  readonly IsEncrypted?: boolean;
  readonly ResourceArn?: string;
  readonly CreationDate?: number;
  readonly CompletionDate?: number;
  readonly State?: BackupJobState;
  readonly StatusMessage?: string;
  readonly PercentDone?: string;
  readonly BackupSizeInBytes?: number;
  readonly IamRoleArn?: string;
  readonly CreatedBy?: RecoveryPointCreator;
  readonly ExpectedCompletionDate?: number;
  readonly StartBy?: number;
  readonly ResourceType?: string;
  readonly BytesTransferred?: number;
  readonly BackupOptions?: BackupOptions;
  readonly BackupType?: string;
  readonly ParentJobId?: string;
  readonly IsParent?: boolean;
  readonly ResourceName?: string;
  readonly InitiationDate?: number;
  readonly MessageCategory?: string;
};

export const BackupJob = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VaultType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VaultLockState: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointLifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  BytesTransferred: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
}).annotate({ identifier: "BackupJob" });

export type BackupPlanTemplatesListMember = {
  readonly BackupPlanTemplateId?: string;
  readonly BackupPlanTemplateName?: string;
};

export const BackupPlanTemplatesListMember = Schema.Struct({
  BackupPlanTemplateId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  BackupPlanTemplateName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "BackupPlanTemplatesListMember" });

export type BackupPlansListMember = {
  readonly BackupPlanArn?: string;
  readonly BackupPlanId?: string;
  readonly CreationDate?: number;
  readonly DeletionDate?: number;
  readonly VersionId?: string;
  readonly BackupPlanName?: string;
  readonly CreatorRequestId?: string;
  readonly LastExecutionDate?: number;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
};

export const BackupPlansListMember = Schema.Struct({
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
}).annotate({ identifier: "BackupPlansListMember" });

export type BackupSelectionsListMember = {
  readonly SelectionId?: string;
  readonly SelectionName?: string;
  readonly BackupPlanId?: string;
  readonly CreationDate?: number;
  readonly CreatorRequestId?: string;
  readonly IamRoleArn?: string;
};

export const BackupSelectionsListMember = Schema.Struct({
  SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SelectionName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "BackupSelectionsListMember" });

export type BackupVaultListMember = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly VaultType?: VaultType;
  readonly VaultState?: VaultState;
  readonly CreationDate?: number;
  readonly EncryptionKeyArn?: string;
  readonly CreatorRequestId?: string;
  readonly NumberOfRecoveryPoints?: number;
  readonly Locked?: boolean;
  readonly MinRetentionDays?: number;
  readonly MaxRetentionDays?: number;
  readonly LockDate?: number;
  readonly EncryptionKeyType?: EncryptionKeyType;
};

export const BackupVaultListMember = Schema.Struct({
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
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
  MinRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  MaxRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
}).annotate({ identifier: "BackupVaultListMember" });

export type CopyJobStatus =
  | "CREATED"
  | "RUNNING"
  | "ABORTING"
  | "ABORTED"
  | "COMPLETING"
  | "COMPLETED"
  | "FAILING"
  | "FAILED"
  | "PARTIAL"
  | "AGGREGATE_ALL"
  | "ANY"
  | string;

export const CopyJobStatus = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("RUNNING"),
  Schema.Literal("ABORTING"),
  Schema.Literal("ABORTED"),
  Schema.Literal("COMPLETING"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILING"),
  Schema.Literal("FAILED"),
  Schema.Literal("PARTIAL"),
  Schema.Literal("AGGREGATE_ALL"),
  Schema.Literal("ANY"),
  Schema.String,
]).annotate({ identifier: "CopyJobStatus" });

export type CopyJobSummary = {
  readonly Region?: string;
  readonly AccountId?: string;
  readonly State?: CopyJobStatus;
  readonly ResourceType?: string;
  readonly MessageCategory?: string;
  readonly Count?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const CopyJobSummary = Schema.Struct({
  Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(CopyJobStatus)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "CopyJobSummary" });

export type Framework = {
  readonly FrameworkName?: string;
  readonly FrameworkArn?: string;
  readonly FrameworkDescription?: string;
  readonly NumberOfControls?: number;
  readonly CreationTime?: number;
  readonly DeploymentStatus?: string;
};

export const Framework = Schema.Struct({
  FrameworkName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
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
}).annotate({ identifier: "Framework" });

export type IndexedRecoveryPoint = {
  readonly RecoveryPointArn?: string;
  readonly SourceResourceArn?: string;
  readonly IamRoleArn?: string;
  readonly BackupCreationDate?: number;
  readonly ResourceType?: string;
  readonly IndexCreationDate?: number;
  readonly IndexStatus?: IndexStatus;
  readonly IndexStatusMessage?: string;
  readonly BackupVaultArn?: string;
};

export const IndexedRecoveryPoint = Schema.Struct({
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupCreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  IndexCreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
  IndexStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "IndexedRecoveryPoint" });

export type LegalHold = {
  readonly Title?: string;
  readonly Status?: LegalHoldStatus;
  readonly Description?: string;
  readonly LegalHoldId?: string;
  readonly LegalHoldArn?: string;
  readonly CreationDate?: number;
  readonly CancellationDate?: number;
};

export const LegalHold = Schema.Struct({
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
}).annotate({ identifier: "LegalHold" });

export type ProtectedResource = {
  readonly ResourceArn?: string;
  readonly ResourceType?: string;
  readonly LastBackupTime?: number;
  readonly ResourceName?: string;
  readonly LastBackupVaultArn?: string;
  readonly LastRecoveryPointArn?: string;
};

export const ProtectedResource = Schema.Struct({
  ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  LastBackupTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LastBackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LastRecoveryPointArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "ProtectedResource" });

export type AggregatedScanResult = {
  readonly FailedScan?: boolean;
  readonly Findings?: globalThis.ReadonlyArray<ScanFinding>;
  readonly LastComputed?: number;
};

export const AggregatedScanResult = Schema.Struct({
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
}).annotate({ identifier: "AggregatedScanResult" });

export type RecoveryPointByBackupVault = {
  readonly RecoveryPointArn?: string;
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly SourceBackupVaultArn?: string;
  readonly ResourceArn?: string;
  readonly ResourceType?: string;
  readonly CreatedBy?: RecoveryPointCreator;
  readonly IamRoleArn?: string;
  readonly Status?: RecoveryPointStatus;
  readonly StatusMessage?: string;
  readonly CreationDate?: number;
  readonly InitiationDate?: number;
  readonly CompletionDate?: number;
  readonly BackupSizeInBytes?: number;
  readonly CalculatedLifecycle?: CalculatedLifecycle;
  readonly Lifecycle?: Lifecycle;
  readonly EncryptionKeyArn?: string;
  readonly IsEncrypted?: boolean;
  readonly LastRestoreTime?: number;
  readonly ParentRecoveryPointArn?: string;
  readonly CompositeMemberIdentifier?: string;
  readonly IsParent?: boolean;
  readonly ResourceName?: string;
  readonly VaultType?: VaultType;
  readonly IndexStatus?: IndexStatus;
  readonly IndexStatusMessage?: string;
  readonly EncryptionKeyType?: EncryptionKeyType;
  readonly AggregatedScanResult?: AggregatedScanResult;
};

export const RecoveryPointByBackupVault = Schema.Struct({
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
  IndexStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  EncryptionKeyType: Schema.optionalKey(
    optionalRestJsonMember(EncryptionKeyType),
  ),
  AggregatedScanResult: Schema.optionalKey(
    optionalRestJsonMember(AggregatedScanResult),
  ),
}).annotate({ identifier: "RecoveryPointByBackupVault" });

export type RecoveryPointMember = {
  readonly RecoveryPointArn?: string;
  readonly ResourceArn?: string;
  readonly ResourceType?: string;
  readonly BackupVaultName?: string;
};

export const RecoveryPointMember = Schema.Struct({
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "RecoveryPointMember" });

export type RecoveryPointByResource = {
  readonly RecoveryPointArn?: string;
  readonly CreationDate?: number;
  readonly Status?: RecoveryPointStatus;
  readonly StatusMessage?: string;
  readonly EncryptionKeyArn?: string;
  readonly BackupSizeBytes?: number;
  readonly BackupVaultName?: string;
  readonly IsParent?: boolean;
  readonly ParentRecoveryPointArn?: string;
  readonly ResourceName?: string;
  readonly VaultType?: VaultType;
  readonly IndexStatus?: IndexStatus;
  readonly IndexStatusMessage?: string;
  readonly EncryptionKeyType?: EncryptionKeyType;
  readonly AggregatedScanResult?: AggregatedScanResult;
};

export const RecoveryPointByResource = Schema.Struct({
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
  BackupSizeBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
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
  IndexStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  EncryptionKeyType: Schema.optionalKey(
    optionalRestJsonMember(EncryptionKeyType),
  ),
  AggregatedScanResult: Schema.optionalKey(
    optionalRestJsonMember(AggregatedScanResult),
  ),
}).annotate({ identifier: "RecoveryPointByResource" });

export type MpaRevokeSessionStatus = "PENDING" | "FAILED" | string;

export const MpaRevokeSessionStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "MpaRevokeSessionStatus" });

export type LatestRevokeRequest = {
  readonly MpaSessionArn?: string;
  readonly Status?: MpaRevokeSessionStatus;
  readonly StatusMessage?: string;
  readonly InitiationDate?: number;
  readonly ExpiryDate?: number;
};

export const LatestRevokeRequest = Schema.Struct({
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
}).annotate({ identifier: "LatestRevokeRequest" });

export type RestoreAccessBackupVaultListMember = {
  readonly RestoreAccessBackupVaultArn?: string;
  readonly CreationDate?: number;
  readonly ApprovalDate?: number;
  readonly VaultState?: VaultState;
  readonly LatestRevokeRequest?: LatestRevokeRequest;
};

export const RestoreAccessBackupVaultListMember = Schema.Struct({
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
}).annotate({ identifier: "RestoreAccessBackupVaultListMember" });

export type RestoreJobState =
  | "CREATED"
  | "PENDING"
  | "RUNNING"
  | "ABORTED"
  | "COMPLETED"
  | "FAILED"
  | "AGGREGATE_ALL"
  | "ANY"
  | string;

export const RestoreJobState = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("PENDING"),
  Schema.Literal("RUNNING"),
  Schema.Literal("ABORTED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILED"),
  Schema.Literal("AGGREGATE_ALL"),
  Schema.Literal("ANY"),
  Schema.String,
]).annotate({ identifier: "RestoreJobState" });

export type RestoreJobSummary = {
  readonly Region?: string;
  readonly AccountId?: string;
  readonly State?: RestoreJobState;
  readonly ResourceType?: string;
  readonly Count?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const RestoreJobSummary = Schema.Struct({
  Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(RestoreJobState)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "RestoreJobSummary" });

export type RestoreJobsListMember = {
  readonly AccountId?: string;
  readonly RestoreJobId?: string;
  readonly RecoveryPointArn?: string;
  readonly SourceResourceArn?: string;
  readonly BackupVaultArn?: string;
  readonly CreationDate?: number;
  readonly CompletionDate?: number;
  readonly Status?: RestoreJobStatus;
  readonly StatusMessage?: string;
  readonly PercentDone?: string;
  readonly BackupSizeInBytes?: number;
  readonly IamRoleArn?: string;
  readonly ExpectedCompletionTimeMinutes?: number;
  readonly CreatedResourceArn?: string;
  readonly ResourceType?: string;
  readonly RecoveryPointCreationDate?: number;
  readonly IsParent?: boolean;
  readonly ParentJobId?: string;
  readonly CreatedBy?: RestoreJobCreator;
  readonly ValidationStatus?: RestoreValidationStatus;
  readonly ValidationStatusMessage?: string;
  readonly DeletionStatus?: RestoreDeletionStatus;
  readonly DeletionStatusMessage?: string;
};

export const RestoreJobsListMember = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ExpectedCompletionTimeMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  CreatedResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "RestoreJobsListMember" });

export type RestoreTestingPlanForList = {
  readonly CreationTime: number;
  readonly LastExecutionTime?: number;
  readonly LastUpdateTime?: number;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
  readonly ScheduleExpression: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartWindowHours?: number;
};

export const RestoreTestingPlanForList = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingPlanForList" });

export type RestoreTestingSelectionForList = {
  readonly CreationTime: number;
  readonly IamRoleArn: string;
  readonly ProtectedResourceType: string;
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
  readonly ValidationWindowHours?: number;
};

export const RestoreTestingSelectionForList = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingSelectionForList" });

export type ScanJobStatus =
  | "CREATED"
  | "COMPLETED"
  | "COMPLETED_WITH_ISSUES"
  | "RUNNING"
  | "FAILED"
  | "CANCELED"
  | "AGGREGATE_ALL"
  | "ANY"
  | string;

export const ScanJobStatus = Schema.Union([
  Schema.Literal("CREATED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("COMPLETED_WITH_ISSUES"),
  Schema.Literal("RUNNING"),
  Schema.Literal("FAILED"),
  Schema.Literal("CANCELED"),
  Schema.Literal("AGGREGATE_ALL"),
  Schema.Literal("ANY"),
  Schema.String,
]).annotate({ identifier: "ScanJobStatus" });

export type ScanJobSummary = {
  readonly Region?: string;
  readonly AccountId?: string;
  readonly State?: ScanJobStatus;
  readonly ResourceType?: string;
  readonly Count?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly MalwareScanner?: MalwareScanner;
  readonly ScanResultStatus?: ScanResultStatus;
};

export const ScanJobSummary = Schema.Struct({
  Region: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(ScanJobStatus)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
}).annotate({ identifier: "ScanJobSummary" });

export type ScanJob = {
  readonly AccountId: string;
  readonly BackupVaultArn: string;
  readonly BackupVaultName: string;
  readonly CompletionDate?: number;
  readonly ContinuousScanEndTime?: number;
  readonly ContinuousScanStartTime?: number;
  readonly CreatedBy: ScanJobCreator;
  readonly CreationDate: number;
  readonly IamRoleArn: string;
  readonly MalwareScanner: MalwareScanner;
  readonly RecoveryPointArn: string;
  readonly ResourceArn: string;
  readonly ResourceName: string;
  readonly ResourceType: ScanResourceType;
  readonly ScanBaseRecoveryPointArn?: string;
  readonly ScanId?: string;
  readonly ScanJobId: string;
  readonly ScanMode: ScanMode;
  readonly ScanResult?: ScanResultInfo;
  readonly ScannerRoleArn: string;
  readonly State?: ScanState;
  readonly StatusMessage?: string;
};

export const ScanJob = Schema.Struct({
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
}).annotate({ identifier: "ScanJob" });

export type TieringConfigurationsListMember = {
  readonly TieringConfigurationArn?: string;
  readonly TieringConfigurationName?: string;
  readonly BackupVaultName?: string;
  readonly CreationTime?: number;
  readonly LastUpdatedTime?: number;
};

export const TieringConfigurationsListMember = Schema.Struct({
  TieringConfigurationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  TieringConfigurationName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
        }),
      ),
    ),
  ),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*|[a-zA-Z0-9\\-_]{2,50})$",
        }),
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
  LastUpdatedTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "TieringConfigurationsListMember" });

export type Index = "ENABLED" | "DISABLED" | string;

export const Index = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.String,
]).annotate({ identifier: "Index" });

export type RestoreTestingPlanForUpdate = {
  readonly RecoveryPointSelection?: RestoreTestingRecoveryPointSelection;
  readonly ScheduleExpression?: string;
  readonly ScheduleExpressionTimezone?: string;
  readonly StartWindowHours?: number;
};

export const RestoreTestingPlanForUpdate = Schema.Struct({
  RecoveryPointSelection: Schema.optionalKey(
    optionalRestJsonMember(RestoreTestingRecoveryPointSelection),
  ),
  ScheduleExpression: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
}).annotate({ identifier: "RestoreTestingPlanForUpdate" });

export type RestoreTestingSelectionForUpdate = {
  readonly IamRoleArn?: string;
  readonly ProtectedResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ProtectedResourceConditions?: ProtectedResourceConditions;
  readonly RestoreMetadataOverrides?: SensitiveStringMap;
  readonly ValidationWindowHours?: number;
};

export const RestoreTestingSelectionForUpdate = Schema.Struct({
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
}).annotate({ identifier: "RestoreTestingSelectionForUpdate" });

export type TieringConfigurationInputForUpdate = {
  readonly ResourceSelection: globalThis.ReadonlyArray<ResourceSelection>;
  readonly BackupVaultName: string;
};

export const TieringConfigurationInputForUpdate = Schema.Struct({
  ResourceSelection: Schema.Array(ResourceSelection),
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(\\*|[a-zA-Z0-9\\-_]{2,50})$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(\\*|[a-zA-Z0-9\\-_]{2,50})$",
    }),
  ),
}).annotate({ identifier: "TieringConfigurationInputForUpdate" });

export type AssociateBackupVaultMpaApprovalTeamInput = {
  readonly BackupVaultName: string;
  readonly MpaApprovalTeamArn: string;
  readonly RequesterComment?: string;
};

export const AssociateBackupVaultMpaApprovalTeamInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  MpaApprovalTeamArn: Schema.String,
  RequesterComment: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type InvalidParameterValueException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const InvalidParameterValueException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InvalidRequestException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const InvalidRequestException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type MissingParameterValueException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const MissingParameterValueException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotFoundException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServiceUnavailableException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const ServiceUnavailableException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CancelLegalHoldInput = {
  readonly LegalHoldId: string;
  readonly CancelDescription: string;
  readonly RetainRecordInDays?: number;
};

export const CancelLegalHoldInput = Schema.Struct({
  LegalHoldId: Schema.String,
  CancelDescription: Schema.String,
  RetainRecordInDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type InvalidResourceStateException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const InvalidResourceStateException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBackupAccessPointRequest = {
  readonly AccessPointMetadata?: AccessPointMetadataMap;
  readonly AccessPointPolicy?: string;
  readonly Name: string;
  readonly RecoveryPointArn: string;
  readonly Tags?: TagMap;
};

export const CreateBackupAccessPointRequest = Schema.Struct({
  AccessPointMetadata: Schema.optionalKey(
    optionalRestJsonMember(AccessPointMetadataMap),
  ),
  AccessPointPolicy: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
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
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      }),
    ),
  RecoveryPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$",
    }),
  ),
  Tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type CreateBackupAccessPointResponseContent = {
  readonly AccessPointArn: string;
  readonly Status: AccessPointStatus;
};

export const CreateBackupAccessPointResponseContent = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
    }),
  ),
  Status: AccessPointStatus,
});

export type AlreadyExistsException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly CreatorRequestId?: string;
  readonly Arn?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const AlreadyExistsException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ConflictException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const ConflictException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type LimitExceededException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const LimitExceededException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBackupPlanInput = {
  readonly BackupPlan: BackupPlanInput;
  readonly BackupPlanTags?: Tags;
  readonly CreatorRequestId?: string;
};

export const CreateBackupPlanInput = Schema.Struct({
  BackupPlan: BackupPlanInput,
  BackupPlanTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBackupPlanResponseContent = {
  readonly BackupPlanId?: string;
  readonly BackupPlanArn?: string;
  readonly CreationDate?: number;
  readonly VersionId?: string;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
};

export const CreateBackupPlanResponseContent = Schema.Struct({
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
});

export type CreateBackupSelectionInput = {
  readonly BackupPlanId: string;
  readonly BackupSelection: BackupSelection;
  readonly CreatorRequestId?: string;
};

export const CreateBackupSelectionInput = Schema.Struct({
  BackupPlanId: Schema.String,
  BackupSelection: BackupSelection,
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBackupSelectionResponseContent = {
  readonly SelectionId?: string;
  readonly BackupPlanId?: string;
  readonly CreationDate?: number;
};

export const CreateBackupSelectionResponseContent = Schema.Struct({
  SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type CreateBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly BackupVaultTags?: Tags;
  readonly EncryptionKeyArn?: string;
  readonly CreatorRequestId?: string;
};

export const CreateBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateBackupVaultResponseContent = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly CreationDate?: number;
};

export const CreateBackupVaultResponseContent = Schema.Struct({
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type CreateFrameworkInput = {
  readonly FrameworkName: string;
  readonly FrameworkDescription?: string;
  readonly FrameworkControls: globalThis.ReadonlyArray<FrameworkControl>;
  readonly IdempotencyToken?: string;
  readonly FrameworkTags?: StringMap;
};

export const CreateFrameworkInput = Schema.Struct({
  FrameworkName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
  FrameworkDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
  FrameworkControls: Schema.Array(FrameworkControl),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  FrameworkTags: Schema.optionalKey(optionalRestJsonMember(StringMap)),
});

export type CreateFrameworkResponseContent = {
  readonly FrameworkName?: string;
  readonly FrameworkArn?: string;
};

export const CreateFrameworkResponseContent = Schema.Struct({
  FrameworkName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
        ),
    ),
  ),
  FrameworkArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateLegalHoldInput = {
  readonly Title: string;
  readonly Description: string;
  readonly IdempotencyToken?: string;
  readonly RecoveryPointSelection?: RecoveryPointSelection;
  readonly Tags?: Tags;
};

export const CreateLegalHoldInput = Schema.Struct({
  Title: Schema.String,
  Description: Schema.String,
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointSelection: Schema.optionalKey(
    optionalRestJsonMember(RecoveryPointSelection),
  ),
  Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateLegalHoldResponseContent = {
  readonly Title?: string;
  readonly Status?: LegalHoldStatus;
  readonly Description?: string;
  readonly LegalHoldId?: string;
  readonly LegalHoldArn?: string;
  readonly CreationDate?: number;
  readonly RecoveryPointSelection?: RecoveryPointSelection;
};

export const CreateLegalHoldResponseContent = Schema.Struct({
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
});

export type CreateLogicallyAirGappedBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly BackupVaultTags?: Tags;
  readonly CreatorRequestId?: string;
  readonly MinRetentionDays: number;
  readonly MaxRetentionDays: number;
  readonly EncryptionKeyArn?: string;
};

export const CreateLogicallyAirGappedBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MinRetentionDays: Schema.Finite,
  MaxRetentionDays: Schema.Finite,
  EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateLogicallyAirGappedBackupVaultResponseContent = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly CreationDate?: number;
  readonly VaultState?: VaultState;
};

export const CreateLogicallyAirGappedBackupVaultResponseContent = Schema.Struct(
  {
    BackupVaultName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
          }),
        ),
      ),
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
  },
);

export type CreateReportPlanInput = {
  readonly ReportPlanName: string;
  readonly ReportPlanDescription?: string;
  readonly ReportDeliveryChannel: ReportDeliveryChannel;
  readonly ReportSetting: ReportSetting;
  readonly ReportPlanTags?: StringMap;
  readonly IdempotencyToken?: string;
};

export const CreateReportPlanInput = Schema.Struct({
  ReportPlanName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
  ReportPlanDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
  ReportDeliveryChannel: ReportDeliveryChannel,
  ReportSetting: ReportSetting,
  ReportPlanTags: Schema.optionalKey(optionalRestJsonMember(StringMap)),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateReportPlanResponseContent = {
  readonly ReportPlanName?: string;
  readonly ReportPlanArn?: string;
  readonly CreationTime?: number;
};

export const CreateReportPlanResponseContent = Schema.Struct({
  ReportPlanName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
});

export type CreateRestoreAccessBackupVaultInput = {
  readonly SourceBackupVaultArn: string;
  readonly BackupVaultName?: string;
  readonly BackupVaultTags?: Tags;
  readonly CreatorRequestId?: string;
  readonly RequesterComment?: string;
};

export const CreateRestoreAccessBackupVaultInput = Schema.Struct({
  SourceBackupVaultArn: Schema.String,
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RequesterComment: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type CreateRestoreAccessBackupVaultResponseContent = {
  readonly RestoreAccessBackupVaultArn?: string;
  readonly VaultState?: VaultState;
  readonly RestoreAccessBackupVaultName?: string;
  readonly CreationDate?: number;
};

export const CreateRestoreAccessBackupVaultResponseContent = Schema.Struct({
  RestoreAccessBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
  RestoreAccessBackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type CreateRestoreTestingPlanInput = {
  readonly CreatorRequestId?: string;
  readonly RestoreTestingPlan: RestoreTestingPlanForCreate;
  readonly Tags?: SensitiveStringMap;
};

export const CreateRestoreTestingPlanInput = Schema.Struct({
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreTestingPlan: RestoreTestingPlanForCreate,
  Tags: Schema.optionalKey(optionalRestJsonMember(SensitiveStringMap)),
});

export type CreateRestoreTestingPlanResponseContent = {
  readonly CreationTime: number;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
};

export const CreateRestoreTestingPlanResponseContent = Schema.Struct({
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RestoreTestingPlanArn: Schema.String,
  RestoreTestingPlanName: Schema.String,
});

export type CreateRestoreTestingSelectionInput = {
  readonly CreatorRequestId?: string;
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelection: RestoreTestingSelectionForCreate;
};

export const CreateRestoreTestingSelectionInput = Schema.Struct({
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelection: RestoreTestingSelectionForCreate,
});

export type CreateRestoreTestingSelectionResponseContent = {
  readonly CreationTime: number;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
};

export const CreateRestoreTestingSelectionResponseContent = Schema.Struct({
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RestoreTestingPlanArn: Schema.String,
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
});

export type CreateTieringConfigurationInput = {
  readonly TieringConfiguration: TieringConfigurationInputForCreate;
  readonly TieringConfigurationTags?: Tags;
  readonly CreatorRequestId?: string;
};

export const CreateTieringConfigurationInput = Schema.Struct({
  TieringConfiguration: TieringConfigurationInputForCreate,
  TieringConfigurationTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateTieringConfigurationResponseContent = {
  readonly TieringConfigurationArn?: string;
  readonly TieringConfigurationName?: string;
  readonly CreationTime?: number;
};

export const CreateTieringConfigurationResponseContent = Schema.Struct({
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
});

export type DeleteBackupAccessPointInput = { readonly AccessPointArn: string };

export const DeleteBackupAccessPointInput = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
    }),
  ),
});

export type DeleteBackupPlanInput = { readonly BackupPlanId: string };

export const DeleteBackupPlanInput = Schema.Struct({
  BackupPlanId: Schema.String,
});

export type DeleteBackupPlanResponseContent = {
  readonly BackupPlanId?: string;
  readonly BackupPlanArn?: string;
  readonly DeletionDate?: number;
  readonly VersionId?: string;
};

export const DeleteBackupPlanResponseContent = Schema.Struct({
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
});

export type DeleteBackupSelectionInput = {
  readonly BackupPlanId: string;
  readonly SelectionId: string;
};

export const DeleteBackupSelectionInput = Schema.Struct({
  BackupPlanId: Schema.String,
  SelectionId: Schema.String,
});

export type DeleteBackupVaultInput = { readonly BackupVaultName: string };

export const DeleteBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String,
});

export type DeleteBackupVaultAccessPolicyInput = {
  readonly BackupVaultName: string;
};

export const DeleteBackupVaultAccessPolicyInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
});

export type DeleteBackupVaultLockConfigurationInput = {
  readonly BackupVaultName: string;
};

export const DeleteBackupVaultLockConfigurationInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
});

export type DeleteBackupVaultNotificationsInput = {
  readonly BackupVaultName: string;
};

export const DeleteBackupVaultNotificationsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
});

export type DeleteFrameworkInput = { readonly FrameworkName: string };

export const DeleteFrameworkInput = Schema.Struct({
  FrameworkName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
});

export type DeleteRecoveryPointInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
};

export const DeleteRecoveryPointInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
});

export type DeleteReportPlanInput = { readonly ReportPlanName: string };

export const DeleteReportPlanInput = Schema.Struct({
  ReportPlanName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
});

export type DeleteRestoreTestingPlanInput = {
  readonly RestoreTestingPlanName: string;
};

export const DeleteRestoreTestingPlanInput = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
});

export type DeleteRestoreTestingSelectionInput = {
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
};

export const DeleteRestoreTestingSelectionInput = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
});

export type DeleteTieringConfigurationInput = {
  readonly TieringConfigurationName: string;
};

export const DeleteTieringConfigurationInput = Schema.Struct({
  TieringConfigurationName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
    }),
  ),
});

export type DescribeBackupAccessPointInput = {
  readonly AccessPointArn: string;
};

export const DescribeBackupAccessPointInput = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
    }),
  ),
});

export type DescribeBackupAccessPointResponseContent = {
  readonly AccessPointArn: string;
  readonly AccessPointMetadata?: AccessPointMetadataMap;
  readonly BackupVaultArn?: string;
  readonly BackupVaultName: string;
  readonly CreationTime: number;
  readonly Name: string;
  readonly RecoveryPointArn: string;
  readonly ResourceArn: string;
  readonly ResourceType: string;
  readonly Status: AccessPointStatus;
  readonly StatusMessage?: string;
};

export const DescribeBackupAccessPointResponseContent = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:backup:[a-z-\\d]+:\\d{12}:accesspoint\\/)[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
    }),
  ),
  AccessPointMetadata: Schema.optionalKey(
    optionalRestJsonMember(AccessPointMetadataMap),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\da-z]{1}[\\da-z-]{1,48}[\\da-z]{1}(?<!-s3alias)(?<!-ext-s3alias)$",
      }),
    ),
  RecoveryPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$",
    }),
  ),
  ResourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:).+$",
    }),
  ),
  ResourceType: Schema.String,
  Status: AccessPointStatus,
  StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeBackupJobInput = { readonly BackupJobId: string };

export const DescribeBackupJobInput = Schema.Struct({
  BackupJobId: Schema.String,
});

export type DescribeBackupJobResponseContent = {
  readonly AccountId?: string;
  readonly BackupJobId?: string;
  readonly BackupVaultName?: string;
  readonly RecoveryPointLifecycle?: Lifecycle;
  readonly BackupVaultArn?: string;
  readonly VaultType?: string;
  readonly VaultLockState?: string;
  readonly RecoveryPointArn?: string;
  readonly EncryptionKeyArn?: string;
  readonly IsEncrypted?: boolean;
  readonly ResourceArn?: string;
  readonly CreationDate?: number;
  readonly CompletionDate?: number;
  readonly State?: BackupJobState;
  readonly StatusMessage?: string;
  readonly PercentDone?: string;
  readonly BackupSizeInBytes?: number;
  readonly IamRoleArn?: string;
  readonly CreatedBy?: RecoveryPointCreator;
  readonly ResourceType?: string;
  readonly BytesTransferred?: number;
  readonly ExpectedCompletionDate?: number;
  readonly StartBy?: number;
  readonly BackupOptions?: BackupOptions;
  readonly BackupType?: string;
  readonly ParentJobId?: string;
  readonly IsParent?: boolean;
  readonly NumberOfChildJobs?: number;
  readonly ChildJobsInState?: BackupJobChildJobsInState;
  readonly ResourceName?: string;
  readonly InitiationDate?: number;
  readonly MessageCategory?: string;
};

export const DescribeBackupJobResponseContent = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  RecoveryPointLifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VaultType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VaultLockState: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreatedBy: Schema.optionalKey(optionalRestJsonMember(RecoveryPointCreator)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  BytesTransferred: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
  NumberOfChildJobs: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
  MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DependencyFailureException = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Type?: string;
  readonly Context?: string;
};

export const DependencyFailureException = Schema.Struct({
  Code: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Context: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly BackupVaultAccountId?: string;
};

export const DescribeBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String,
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type DescribeBackupVaultResponseContent = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly VaultType?: VaultType;
  readonly VaultState?: VaultState;
  readonly EncryptionKeyArn?: string;
  readonly CreationDate?: number;
  readonly CreatorRequestId?: string;
  readonly NumberOfRecoveryPoints?: number;
  readonly Locked?: boolean;
  readonly MinRetentionDays?: number;
  readonly MaxRetentionDays?: number;
  readonly LockDate?: number;
  readonly SourceBackupVaultArn?: string;
  readonly MpaApprovalTeamArn?: string;
  readonly MpaSessionArn?: string;
  readonly LatestMpaApprovalTeamUpdate?: LatestMpaApprovalTeamUpdate;
  readonly EncryptionKeyType?: EncryptionKeyType;
};

export const DescribeBackupVaultResponseContent = Schema.Struct({
  BackupVaultName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
  VaultState: Schema.optionalKey(optionalRestJsonMember(VaultState)),
  EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NumberOfRecoveryPoints: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Locked: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  MinRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  MaxRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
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
  MpaApprovalTeamArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MpaSessionArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LatestMpaApprovalTeamUpdate: Schema.optionalKey(
    optionalRestJsonMember(LatestMpaApprovalTeamUpdate),
  ),
  EncryptionKeyType: Schema.optionalKey(
    optionalRestJsonMember(EncryptionKeyType),
  ),
});

export type DescribeCopyJobInput = { readonly CopyJobId: string };

export const DescribeCopyJobInput = Schema.Struct({ CopyJobId: Schema.String });

export type DescribeCopyJobResponseContent = { readonly CopyJob?: CopyJob };

export const DescribeCopyJobResponseContent = Schema.Struct({
  CopyJob: Schema.optionalKey(optionalRestJsonMember(CopyJob)),
});

export type DescribeFrameworkInput = { readonly FrameworkName: string };

export const DescribeFrameworkInput = Schema.Struct({
  FrameworkName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
});

export type DescribeFrameworkResponseContent = {
  readonly FrameworkName?: string;
  readonly FrameworkArn?: string;
  readonly FrameworkDescription?: string;
  readonly FrameworkControls?: globalThis.ReadonlyArray<FrameworkControl>;
  readonly CreationTime?: number;
  readonly DeploymentStatus?: string;
  readonly FrameworkStatus?: string;
  readonly IdempotencyToken?: string;
};

export const DescribeFrameworkResponseContent = Schema.Struct({
  FrameworkName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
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
  DeploymentStatus: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  FrameworkStatus: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeGlobalSettingsInput = { readonly [x: string]: never };

export const DescribeGlobalSettingsInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeGlobalSettingsResponseContent = {
  readonly GlobalSettings?: GlobalSettings;
  readonly LastUpdateTime?: number;
};

export const DescribeGlobalSettingsResponseContent = Schema.Struct({
  GlobalSettings: Schema.optionalKey(optionalRestJsonMember(GlobalSettings)),
  LastUpdateTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type DescribeProtectedResourceInput = { readonly ResourceArn: string };

export const DescribeProtectedResourceInput = Schema.Struct({
  ResourceArn: Schema.String,
});

export type DescribeProtectedResourceResponseContent = {
  readonly ResourceArn?: string;
  readonly ResourceType?: string;
  readonly LastBackupTime?: number;
  readonly ResourceName?: string;
  readonly LastBackupVaultArn?: string;
  readonly LastRecoveryPointArn?: string;
  readonly LatestRestoreExecutionTimeMinutes?: number;
  readonly LatestRestoreJobCreationDate?: number;
  readonly LatestRestoreRecoveryPointCreationDate?: number;
};

export const DescribeProtectedResourceResponseContent = Schema.Struct({
  ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  LastBackupTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ResourceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LastBackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LastRecoveryPointArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  LatestRestoreExecutionTimeMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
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
});

export type DescribeRecoveryPointInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
  readonly BackupVaultAccountId?: string;
};

export const DescribeRecoveryPointInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
});

export type DescribeRecoveryPointResponseContent = {
  readonly RecoveryPointArn?: string;
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly SourceBackupVaultArn?: string;
  readonly ResourceArn?: string;
  readonly ResourceType?: string;
  readonly CreatedBy?: RecoveryPointCreator;
  readonly IamRoleArn?: string;
  readonly Status?: RecoveryPointStatus;
  readonly StatusMessage?: string;
  readonly CreationDate?: number;
  readonly InitiationDate?: number;
  readonly CompletionDate?: number;
  readonly BackupSizeInBytes?: number;
  readonly CalculatedLifecycle?: CalculatedLifecycle;
  readonly Lifecycle?: Lifecycle;
  readonly EncryptionKeyArn?: string;
  readonly IsEncrypted?: boolean;
  readonly StorageClass?: StorageClass;
  readonly LastRestoreTime?: number;
  readonly ParentRecoveryPointArn?: string;
  readonly CompositeMemberIdentifier?: string;
  readonly IsParent?: boolean;
  readonly ResourceName?: string;
  readonly VaultType?: VaultType;
  readonly IndexStatus?: IndexStatus;
  readonly IndexStatusMessage?: string;
  readonly EncryptionKeyType?: EncryptionKeyType;
  readonly ScanResults?: globalThis.ReadonlyArray<ScanResult>;
};

export const DescribeRecoveryPointResponseContent = Schema.Struct({
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  CalculatedLifecycle: Schema.optionalKey(
    optionalRestJsonMember(CalculatedLifecycle),
  ),
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  EncryptionKeyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  IndexStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  EncryptionKeyType: Schema.optionalKey(
    optionalRestJsonMember(EncryptionKeyType),
  ),
  ScanResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(ScanResult)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
  ),
});

export type DescribeRegionSettingsInput = { readonly [x: string]: never };

export const DescribeRegionSettingsInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeRegionSettingsResponseContent = {
  readonly ResourceTypeOptInPreference?: ResourceTypeOptInPreference;
  readonly ResourceTypeManagementPreference?: ResourceTypeManagementPreference;
};

export const DescribeRegionSettingsResponseContent = Schema.Struct({
  ResourceTypeOptInPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceTypeOptInPreference),
  ),
  ResourceTypeManagementPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceTypeManagementPreference),
  ),
});

export type DescribeReportJobInput = { readonly ReportJobId: string };

export const DescribeReportJobInput = Schema.Struct({
  ReportJobId: Schema.String,
});

export type DescribeReportJobResponseContent = {
  readonly ReportJob?: ReportJob;
};

export const DescribeReportJobResponseContent = Schema.Struct({
  ReportJob: Schema.optionalKey(optionalRestJsonMember(ReportJob)),
});

export type DescribeReportPlanInput = { readonly ReportPlanName: string };

export const DescribeReportPlanInput = Schema.Struct({
  ReportPlanName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
});

export type DescribeReportPlanResponseContent = {
  readonly ReportPlan?: ReportPlan;
};

export const DescribeReportPlanResponseContent = Schema.Struct({
  ReportPlan: Schema.optionalKey(optionalRestJsonMember(ReportPlan)),
});

export type DescribeRestoreJobInput = { readonly RestoreJobId: string };

export const DescribeRestoreJobInput = Schema.Struct({
  RestoreJobId: Schema.String,
});

export type DescribeRestoreJobResponseContent = {
  readonly AccountId?: string;
  readonly RestoreJobId?: string;
  readonly RecoveryPointArn?: string;
  readonly SourceResourceArn?: string;
  readonly BackupVaultArn?: string;
  readonly CreationDate?: number;
  readonly CompletionDate?: number;
  readonly Status?: RestoreJobStatus;
  readonly StatusMessage?: string;
  readonly PercentDone?: string;
  readonly BackupSizeInBytes?: number;
  readonly IamRoleArn?: string;
  readonly ExpectedCompletionTimeMinutes?: number;
  readonly CreatedResourceArn?: string;
  readonly ResourceType?: string;
  readonly RecoveryPointCreationDate?: number;
  readonly CreatedBy?: RestoreJobCreator;
  readonly ValidationStatus?: RestoreValidationStatus;
  readonly ValidationStatusMessage?: string;
  readonly DeletionStatus?: RestoreDeletionStatus;
  readonly DeletionStatusMessage?: string;
  readonly IsParent?: boolean;
  readonly ParentJobId?: string;
};

export const DescribeRestoreJobResponseContent = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  BackupSizeInBytes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ExpectedCompletionTimeMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  CreatedResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
});

export type DescribeScanJobInput = { readonly ScanJobId: string };

export const DescribeScanJobInput = Schema.Struct({ ScanJobId: Schema.String });

export type DescribeScanJobResponseContent = {
  readonly AccountId: string;
  readonly BackupVaultArn: string;
  readonly BackupVaultName: string;
  readonly CompletionDate?: number;
  readonly ContinuousScanEndTime?: number;
  readonly ContinuousScanStartTime?: number;
  readonly CreatedBy: ScanJobCreator;
  readonly CreationDate: number;
  readonly IamRoleArn: string;
  readonly MalwareScanner: MalwareScanner;
  readonly RecoveryPointArn: string;
  readonly ResourceArn: string;
  readonly ResourceName: string;
  readonly ResourceType: ScanResourceType;
  readonly ScanBaseRecoveryPointArn?: string;
  readonly ScanId?: string;
  readonly ScanJobId: string;
  readonly ScanMode: ScanMode;
  readonly ScanResult?: ScanResultInfo;
  readonly ScannerRoleArn: string;
  readonly State: ScanState;
  readonly StatusMessage?: string;
};

export const DescribeScanJobResponseContent = Schema.Struct({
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
});

export type DisassociateBackupVaultMpaApprovalTeamInput = {
  readonly BackupVaultName: string;
  readonly RequesterComment?: string;
};

export const DisassociateBackupVaultMpaApprovalTeamInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RequesterComment: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type DisassociateRecoveryPointInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
};

export const DisassociateRecoveryPointInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
});

export type DisassociateRecoveryPointFromParentInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
};

export const DisassociateRecoveryPointFromParentInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
});

export type ExportBackupPlanTemplateInput = { readonly BackupPlanId: string };

export const ExportBackupPlanTemplateInput = Schema.Struct({
  BackupPlanId: Schema.String,
});

export type ExportBackupPlanTemplateResponseContent = {
  readonly BackupPlanTemplateJson?: string;
};

export const ExportBackupPlanTemplateResponseContent = Schema.Struct({
  BackupPlanTemplateJson: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type GetBackupPlanInput = {
  readonly BackupPlanId: string;
  readonly VersionId?: string;
  readonly MaxScheduledRunsPreview?: number;
};

export const GetBackupPlanInput = Schema.Struct({
  BackupPlanId: Schema.String,
  VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxScheduledRunsPreview: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
    ),
  ),
});

export type GetBackupPlanResponseContent = {
  readonly BackupPlan?: BackupPlan;
  readonly BackupPlanId?: string;
  readonly BackupPlanArn?: string;
  readonly VersionId?: string;
  readonly CreatorRequestId?: string;
  readonly CreationDate?: number;
  readonly DeletionDate?: number;
  readonly LastExecutionDate?: number;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
  readonly ScheduledRunsPreview?: globalThis.ReadonlyArray<ScheduledPlanExecutionMember>;
};

export const GetBackupPlanResponseContent = Schema.Struct({
  BackupPlan: Schema.optionalKey(optionalRestJsonMember(BackupPlan)),
  BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  VersionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
});

export type GetBackupPlanFromJSONInput = {
  readonly BackupPlanTemplateJson: string;
};

export const GetBackupPlanFromJSONInput = Schema.Struct({
  BackupPlanTemplateJson: Schema.String,
});

export type GetBackupPlanFromJSONResponseContent = {
  readonly BackupPlan?: BackupPlan;
};

export const GetBackupPlanFromJSONResponseContent = Schema.Struct({
  BackupPlan: Schema.optionalKey(optionalRestJsonMember(BackupPlan)),
});

export type GetBackupPlanFromTemplateInput = {
  readonly BackupPlanTemplateId: string;
};

export const GetBackupPlanFromTemplateInput = Schema.Struct({
  BackupPlanTemplateId: Schema.String,
});

export type GetBackupPlanFromTemplateResponseContent = {
  readonly BackupPlanDocument?: BackupPlan;
};

export const GetBackupPlanFromTemplateResponseContent = Schema.Struct({
  BackupPlanDocument: Schema.optionalKey(optionalRestJsonMember(BackupPlan)),
});

export type GetBackupSelectionInput = {
  readonly BackupPlanId: string;
  readonly SelectionId: string;
};

export const GetBackupSelectionInput = Schema.Struct({
  BackupPlanId: Schema.String,
  SelectionId: Schema.String,
});

export type GetBackupSelectionResponseContent = {
  readonly BackupSelection?: BackupSelection;
  readonly SelectionId?: string;
  readonly BackupPlanId?: string;
  readonly CreationDate?: number;
  readonly CreatorRequestId?: string;
};

export const GetBackupSelectionResponseContent = Schema.Struct({
  BackupSelection: Schema.optionalKey(optionalRestJsonMember(BackupSelection)),
  SelectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CreationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetBackupVaultAccessPolicyInput = {
  readonly BackupVaultName: string;
};

export const GetBackupVaultAccessPolicyInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
});

export type GetBackupVaultAccessPolicyResponseContent = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly Policy?: string;
};

export const GetBackupVaultAccessPolicyResponseContent = Schema.Struct({
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetBackupVaultNotificationsInput = {
  readonly BackupVaultName: string;
};

export const GetBackupVaultNotificationsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
});

export type GetBackupVaultNotificationsResponseContent = {
  readonly BackupVaultName?: string;
  readonly BackupVaultArn?: string;
  readonly SNSTopicArn?: string;
  readonly BackupVaultEvents?: globalThis.ReadonlyArray<BackupVaultEvent>;
};

export const GetBackupVaultNotificationsResponseContent = Schema.Struct({
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SNSTopicArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultEvents: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupVaultEvent)),
  ),
});

export type GetLegalHoldInput = { readonly LegalHoldId: string };

export const GetLegalHoldInput = Schema.Struct({ LegalHoldId: Schema.String });

export type GetLegalHoldResponseContent = {
  readonly Title?: string;
  readonly Status?: LegalHoldStatus;
  readonly Description?: string;
  readonly CancelDescription?: string;
  readonly LegalHoldId?: string;
  readonly LegalHoldArn?: string;
  readonly CreationDate?: number;
  readonly CancellationDate?: number;
  readonly RetainRecordUntil?: number;
  readonly RecoveryPointSelection?: RecoveryPointSelection;
};

export const GetLegalHoldResponseContent = Schema.Struct({
  Title: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Status: Schema.optionalKey(optionalRestJsonMember(LegalHoldStatus)),
  Description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CancelDescription: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
});

export type GetPITRMalwareScanResultsInput = {
  readonly RecoveryPointArn: string;
  readonly BackupVaultName: string;
  readonly ScanEndTime: number;
  readonly MalwareScanner: MalwareScanner;
};

export const GetPITRMalwareScanResultsInput = Schema.Struct({
  RecoveryPointArn: Schema.String,
  BackupVaultName: Schema.String,
  ScanEndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  MalwareScanner: MalwareScanner,
});

export type GetPITRMalwareScanResultsResponseContent = {
  readonly ScanEndTime: number;
  readonly ScanResult: ScanResultInfo;
  readonly LastScanJobTime?: number;
  readonly ScanId?: string;
  readonly ScanMode?: ScanMode;
};

export const GetPITRMalwareScanResultsResponseContent = Schema.Struct({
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
});

export type GetRecoveryPointIndexDetailsInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
};

export const GetRecoveryPointIndexDetailsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
});

export type GetRecoveryPointIndexDetailsResponseContent = {
  readonly RecoveryPointArn?: string;
  readonly BackupVaultArn?: string;
  readonly SourceResourceArn?: string;
  readonly IndexCreationDate?: number;
  readonly IndexDeletionDate?: number;
  readonly IndexCompletionDate?: number;
  readonly IndexStatus?: IndexStatus;
  readonly IndexStatusMessage?: string;
  readonly TotalItemsIndexed?: number;
};

export const GetRecoveryPointIndexDetailsResponseContent = Schema.Struct({
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  SourceResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  IndexStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  TotalItemsIndexed: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type GetRecoveryPointRestoreMetadataInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
  readonly BackupVaultAccountId?: string;
};

export const GetRecoveryPointRestoreMetadataInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
});

export type GetRecoveryPointRestoreMetadataResponseContent = {
  readonly BackupVaultArn?: string;
  readonly RecoveryPointArn?: string;
  readonly RestoreMetadata?: Metadata;
  readonly ResourceType?: string;
};

export const GetRecoveryPointRestoreMetadataResponseContent = Schema.Struct({
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreMetadata: Schema.optionalKey(optionalRestJsonMember(Metadata)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
});

export type GetRestoreJobMetadataInput = { readonly RestoreJobId: string };

export const GetRestoreJobMetadataInput = Schema.Struct({
  RestoreJobId: Schema.String,
});

export type GetRestoreJobMetadataResponseContent = {
  readonly RestoreJobId?: string;
  readonly Metadata?: Metadata;
};

export const GetRestoreJobMetadataResponseContent = Schema.Struct({
  RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Metadata: Schema.optionalKey(optionalRestJsonMember(Metadata)),
});

export type GetRestoreTestingInferredMetadataInput = {
  readonly BackupVaultAccountId?: string;
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
};

export const GetRestoreTestingInferredMetadataInput = Schema.Struct({
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  BackupVaultName: Schema.String,
  RecoveryPointArn: Schema.String,
});

export type GetRestoreTestingInferredMetadataResponseContent = {
  readonly InferredMetadata: StringMap;
};

export const GetRestoreTestingInferredMetadataResponseContent = Schema.Struct({
  InferredMetadata: StringMap,
});

export type GetRestoreTestingPlanInput = {
  readonly RestoreTestingPlanName: string;
};

export const GetRestoreTestingPlanInput = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
});

export type GetRestoreTestingPlanResponseContent = {
  readonly RestoreTestingPlan: RestoreTestingPlanForGet;
};

export const GetRestoreTestingPlanResponseContent = Schema.Struct({
  RestoreTestingPlan: RestoreTestingPlanForGet,
});

export type GetRestoreTestingSelectionInput = {
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
};

export const GetRestoreTestingSelectionInput = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
});

export type GetRestoreTestingSelectionResponseContent = {
  readonly RestoreTestingSelection: RestoreTestingSelectionForGet;
};

export const GetRestoreTestingSelectionResponseContent = Schema.Struct({
  RestoreTestingSelection: RestoreTestingSelectionForGet,
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type GetSupportedResourceTypesResponseContent = {
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
};

export const GetSupportedResourceTypesResponseContent = Schema.Struct({
  ResourceTypes: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
          }),
        ),
      ),
    ),
  ),
});

export type GetTieringConfigurationInput = {
  readonly TieringConfigurationName: string;
};

export const GetTieringConfigurationInput = Schema.Struct({
  TieringConfigurationName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
    }),
  ),
});

export type GetTieringConfigurationResponseContent = {
  readonly TieringConfiguration?: TieringConfiguration;
};

export const GetTieringConfigurationResponseContent = Schema.Struct({
  TieringConfiguration: Schema.optionalKey(
    optionalRestJsonMember(TieringConfiguration),
  ),
});

export type ListBackupAccessPointsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListBackupAccessPointsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 100 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupAccessPointsResponseContent = {
  readonly BackupAccessPoints: globalThis.ReadonlyArray<ListAccessPointsMember>;
  readonly NextToken?: string;
};

export const ListBackupAccessPointsResponseContent = Schema.Struct({
  BackupAccessPoints: Schema.Array(ListAccessPointsMember),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupAccessPointsByRecoveryPointRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly RecoveryPointArn: string;
};

export const ListBackupAccessPointsByRecoveryPointRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 100 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:[a-z-\\d]+:).+$",
    }),
  ),
});

export type ListBackupAccessPointsByRecoveryPointResponseContent = {
  readonly BackupAccessPoints: globalThis.ReadonlyArray<ListAccessPointsMember>;
  readonly NextToken?: string;
};

export const ListBackupAccessPointsByRecoveryPointResponseContent =
  Schema.Struct({
    BackupAccessPoints: Schema.Array(ListAccessPointsMember),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  });

export type ListBackupAccessPointsByResourceRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly ResourceArn: string;
};

export const ListBackupAccessPointsByResourceRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 100 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(arn:aws[a-z-]*:[a-z-\\d]+:).+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(arn:aws[a-z-]*:[a-z-\\d]+:).+$",
    }),
  ),
});

export type ListBackupAccessPointsByResourceResponseContent = {
  readonly BackupAccessPoints: globalThis.ReadonlyArray<ListAccessPointsMember>;
  readonly NextToken?: string;
};

export const ListBackupAccessPointsByResourceResponseContent = Schema.Struct({
  BackupAccessPoints: Schema.Array(ListAccessPointsMember),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupJobSummariesInput = {
  readonly AccountId?: string;
  readonly State?: BackupJobStatus;
  readonly ResourceType?: string;
  readonly MessageCategory?: string;
  readonly AggregationPeriod?: AggregationPeriod;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListBackupJobSummariesInput = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(BackupJobStatus)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AggregationPeriod: Schema.optionalKey(
    optionalRestJsonMember(AggregationPeriod),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupJobSummariesResponseContent = {
  readonly BackupJobSummaries?: globalThis.ReadonlyArray<BackupJobSummary>;
  readonly AggregationPeriod?: string;
  readonly NextToken?: string;
};

export const ListBackupJobSummariesResponseContent = Schema.Struct({
  BackupJobSummaries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupJobSummary)),
  ),
  AggregationPeriod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupJobsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ByResourceArn?: string;
  readonly ByState?: BackupJobState;
  readonly ByBackupVaultName?: string;
  readonly ByCreatedBefore?: number;
  readonly ByCreatedAfter?: number;
  readonly ByResourceType?: string;
  readonly ByAccountId?: string;
  readonly ByCompleteAfter?: number;
  readonly ByCompleteBefore?: number;
  readonly ByParentJobId?: string;
  readonly ByMessageCategory?: string;
};

export const ListBackupJobsInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByState: Schema.optionalKey(optionalRestJsonMember(BackupJobState)),
  ByBackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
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
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  ByAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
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
  ByCompleteBefore: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ByParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByMessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupJobsResponseContent = {
  readonly BackupJobs?: globalThis.ReadonlyArray<BackupJob>;
  readonly NextToken?: string;
};

export const ListBackupJobsResponseContent = Schema.Struct({
  BackupJobs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupJob)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListBackupPlanTemplatesInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListBackupPlanTemplatesInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListBackupPlanTemplatesResponseContent = {
  readonly NextToken?: string;
  readonly BackupPlanTemplatesList?: globalThis.ReadonlyArray<BackupPlanTemplatesListMember>;
};

export const ListBackupPlanTemplatesResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanTemplatesList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupPlanTemplatesListMember)),
  ),
});

export type ListBackupPlanVersionsInput = {
  readonly BackupPlanId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListBackupPlanVersionsInput = Schema.Struct({
  BackupPlanId: Schema.String,
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListBackupPlanVersionsResponseContent = {
  readonly NextToken?: string;
  readonly BackupPlanVersionsList?: globalThis.ReadonlyArray<BackupPlansListMember>;
};

export const ListBackupPlanVersionsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlanVersionsList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupPlansListMember)),
  ),
});

export type ListBackupPlansInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly IncludeDeleted?: boolean;
};

export const ListBackupPlansInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  IncludeDeleted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
});

export type ListBackupPlansResponseContent = {
  readonly NextToken?: string;
  readonly BackupPlansList?: globalThis.ReadonlyArray<BackupPlansListMember>;
};

export const ListBackupPlansResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupPlansList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupPlansListMember)),
  ),
});

export type ListBackupSelectionsInput = {
  readonly BackupPlanId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListBackupSelectionsInput = Schema.Struct({
  BackupPlanId: Schema.String,
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListBackupSelectionsResponseContent = {
  readonly NextToken?: string;
  readonly BackupSelectionsList?: globalThis.ReadonlyArray<BackupSelectionsListMember>;
};

export const ListBackupSelectionsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BackupSelectionsList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupSelectionsListMember)),
  ),
});

export type ListBackupVaultsInput = {
  readonly ByVaultType?: VaultType;
  readonly ByShared?: boolean;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListBackupVaultsInput = Schema.Struct({
  ByVaultType: Schema.optionalKey(optionalRestJsonMember(VaultType)),
  ByShared: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListBackupVaultsResponseContent = {
  readonly BackupVaultList?: globalThis.ReadonlyArray<BackupVaultListMember>;
  readonly NextToken?: string;
};

export const ListBackupVaultsResponseContent = Schema.Struct({
  BackupVaultList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(BackupVaultListMember)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListCopyJobSummariesInput = {
  readonly AccountId?: string;
  readonly State?: CopyJobStatus;
  readonly ResourceType?: string;
  readonly MessageCategory?: string;
  readonly AggregationPeriod?: AggregationPeriod;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListCopyJobSummariesInput = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(CopyJobStatus)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  MessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  AggregationPeriod: Schema.optionalKey(
    optionalRestJsonMember(AggregationPeriod),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListCopyJobSummariesResponseContent = {
  readonly CopyJobSummaries?: globalThis.ReadonlyArray<CopyJobSummary>;
  readonly AggregationPeriod?: string;
  readonly NextToken?: string;
};

export const ListCopyJobSummariesResponseContent = Schema.Struct({
  CopyJobSummaries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CopyJobSummary)),
  ),
  AggregationPeriod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListCopyJobsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ByResourceArn?: string;
  readonly ByState?: CopyJobState;
  readonly ByCreatedBefore?: number;
  readonly ByCreatedAfter?: number;
  readonly ByResourceType?: string;
  readonly ByDestinationVaultArn?: string;
  readonly ByAccountId?: string;
  readonly ByCompleteBefore?: number;
  readonly ByCompleteAfter?: number;
  readonly ByParentJobId?: string;
  readonly ByMessageCategory?: string;
  readonly BySourceRecoveryPointArn?: string;
};

export const ListCopyJobsInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  ByDestinationVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ByAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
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
  ByCompleteAfter: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ByParentJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByMessageCategory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BySourceRecoveryPointArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type ListCopyJobsResponseContent = {
  readonly CopyJobs?: globalThis.ReadonlyArray<CopyJob>;
  readonly NextToken?: string;
};

export const ListCopyJobsResponseContent = Schema.Struct({
  CopyJobs: Schema.optionalKey(optionalRestJsonMember(Schema.Array(CopyJob))),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListFrameworksInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFrameworksInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListFrameworksResponseContent = {
  readonly Frameworks?: globalThis.ReadonlyArray<Framework>;
  readonly NextToken?: string;
};

export const ListFrameworksResponseContent = Schema.Struct({
  Frameworks: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Framework)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListIndexedRecoveryPointsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly SourceResourceArn?: string;
  readonly CreatedBefore?: number;
  readonly CreatedAfter?: number;
  readonly ResourceType?: string;
  readonly IndexStatus?: IndexStatus;
};

export const ListIndexedRecoveryPointsInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  SourceResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
});

export type ListIndexedRecoveryPointsResponseContent = {
  readonly IndexedRecoveryPoints?: globalThis.ReadonlyArray<IndexedRecoveryPoint>;
  readonly NextToken?: string;
};

export const ListIndexedRecoveryPointsResponseContent = Schema.Struct({
  IndexedRecoveryPoints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(IndexedRecoveryPoint)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListLegalHoldsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListLegalHoldsInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListLegalHoldsResponseContent = {
  readonly NextToken?: string;
  readonly LegalHolds?: globalThis.ReadonlyArray<LegalHold>;
};

export const ListLegalHoldsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  LegalHolds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(LegalHold)),
  ),
});

export type ListProtectedResourcesInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListProtectedResourcesInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListProtectedResourcesResponseContent = {
  readonly Results?: globalThis.ReadonlyArray<ProtectedResource>;
  readonly NextToken?: string;
};

export const ListProtectedResourcesResponseContent = Schema.Struct({
  Results: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ProtectedResource)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListProtectedResourcesByBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly BackupVaultAccountId?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListProtectedResourcesByBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListProtectedResourcesByBackupVaultResponseContent = {
  readonly Results?: globalThis.ReadonlyArray<ProtectedResource>;
  readonly NextToken?: string;
};

export const ListProtectedResourcesByBackupVaultResponseContent = Schema.Struct(
  {
    Results: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ProtectedResource)),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  },
);

export type ListRecoveryPointsByBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly BackupVaultAccountId?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ByResourceArn?: string;
  readonly ByResourceType?: string;
  readonly ByBackupPlanId?: string;
  readonly ByCreatedBefore?: number;
  readonly ByCreatedAfter?: number;
  readonly ByParentRecoveryPointArn?: string;
};

export const ListRecoveryPointsByBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  BackupVaultAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
});

export type ListRecoveryPointsByBackupVaultResponseContent = {
  readonly NextToken?: string;
  readonly RecoveryPoints?: globalThis.ReadonlyArray<RecoveryPointByBackupVault>;
};

export const ListRecoveryPointsByBackupVaultResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPoints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RecoveryPointByBackupVault)),
  ),
});

export type ListRecoveryPointsByLegalHoldInput = {
  readonly LegalHoldId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListRecoveryPointsByLegalHoldInput = Schema.Struct({
  LegalHoldId: Schema.String,
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListRecoveryPointsByLegalHoldResponseContent = {
  readonly RecoveryPoints?: globalThis.ReadonlyArray<RecoveryPointMember>;
  readonly NextToken?: string;
};

export const ListRecoveryPointsByLegalHoldResponseContent = Schema.Struct({
  RecoveryPoints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RecoveryPointMember)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRecoveryPointsByResourceInput = {
  readonly ResourceArn: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ManagedByAWSBackupOnly?: boolean;
};

export const ListRecoveryPointsByResourceInput = Schema.Struct({
  ResourceArn: Schema.String,
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  ManagedByAWSBackupOnly: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type ListRecoveryPointsByResourceResponseContent = {
  readonly NextToken?: string;
  readonly RecoveryPoints?: globalThis.ReadonlyArray<RecoveryPointByResource>;
};

export const ListRecoveryPointsByResourceResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPoints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RecoveryPointByResource)),
  ),
});

export type ListReportJobsInput = {
  readonly ByReportPlanName?: string;
  readonly ByCreationBefore?: number;
  readonly ByCreationAfter?: number;
  readonly ByStatus?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListReportJobsInput = Schema.Struct({
  ByReportPlanName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListReportJobsResponseContent = {
  readonly ReportJobs?: globalThis.ReadonlyArray<ReportJob>;
  readonly NextToken?: string;
};

export const ListReportJobsResponseContent = Schema.Struct({
  ReportJobs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ReportJob)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListReportPlansInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListReportPlansInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListReportPlansResponseContent = {
  readonly ReportPlans?: globalThis.ReadonlyArray<ReportPlan>;
  readonly NextToken?: string;
};

export const ListReportPlansResponseContent = Schema.Struct({
  ReportPlans: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ReportPlan)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreAccessBackupVaultsInput = {
  readonly BackupVaultName: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListRestoreAccessBackupVaultsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListRestoreAccessBackupVaultsResponseContent = {
  readonly NextToken?: string;
  readonly RestoreAccessBackupVaults?: globalThis.ReadonlyArray<RestoreAccessBackupVaultListMember>;
};

export const ListRestoreAccessBackupVaultsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreAccessBackupVaults: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RestoreAccessBackupVaultListMember)),
  ),
});

export type ListRestoreJobSummariesInput = {
  readonly AccountId?: string;
  readonly State?: RestoreJobState;
  readonly ResourceType?: string;
  readonly AggregationPeriod?: AggregationPeriod;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListRestoreJobSummariesInput = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  State: Schema.optionalKey(optionalRestJsonMember(RestoreJobState)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  AggregationPeriod: Schema.optionalKey(
    optionalRestJsonMember(AggregationPeriod),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreJobSummariesResponseContent = {
  readonly RestoreJobSummaries?: globalThis.ReadonlyArray<RestoreJobSummary>;
  readonly AggregationPeriod?: string;
  readonly NextToken?: string;
};

export const ListRestoreJobSummariesResponseContent = Schema.Struct({
  RestoreJobSummaries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RestoreJobSummary)),
  ),
  AggregationPeriod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreJobsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ByAccountId?: string;
  readonly ByResourceType?: string;
  readonly ByCreatedBefore?: number;
  readonly ByCreatedAfter?: number;
  readonly ByStatus?: RestoreJobStatus;
  readonly ByCompleteBefore?: number;
  readonly ByCompleteAfter?: number;
  readonly ByRestoreTestingPlanArn?: string;
  readonly ByParentJobId?: string;
};

export const ListRestoreJobsInput = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  ByAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  ByResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
});

export type ListRestoreJobsResponseContent = {
  readonly RestoreJobs?: globalThis.ReadonlyArray<RestoreJobsListMember>;
  readonly NextToken?: string;
};

export const ListRestoreJobsResponseContent = Schema.Struct({
  RestoreJobs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RestoreJobsListMember)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreJobsByProtectedResourceInput = {
  readonly ResourceArn: string;
  readonly ByStatus?: RestoreJobStatus;
  readonly ByRecoveryPointCreationDateAfter?: number;
  readonly ByRecoveryPointCreationDateBefore?: number;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListRestoreJobsByProtectedResourceInput = Schema.Struct({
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListRestoreJobsByProtectedResourceResponseContent = {
  readonly RestoreJobs?: globalThis.ReadonlyArray<RestoreJobsListMember>;
  readonly NextToken?: string;
};

export const ListRestoreJobsByProtectedResourceResponseContent = Schema.Struct({
  RestoreJobs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RestoreJobsListMember)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreTestingPlansInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListRestoreTestingPlansInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListRestoreTestingPlansResponseContent = {
  readonly NextToken?: string;
  readonly RestoreTestingPlans: globalThis.ReadonlyArray<RestoreTestingPlanForList>;
};

export const ListRestoreTestingPlansResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreTestingPlans: Schema.Array(RestoreTestingPlanForList),
});

export type ListRestoreTestingSelectionsInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly RestoreTestingPlanName: string;
};

export const ListRestoreTestingSelectionsInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreTestingPlanName: Schema.String,
});

export type ListRestoreTestingSelectionsResponseContent = {
  readonly NextToken?: string;
  readonly RestoreTestingSelections: globalThis.ReadonlyArray<RestoreTestingSelectionForList>;
};

export const ListRestoreTestingSelectionsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RestoreTestingSelections: Schema.Array(RestoreTestingSelectionForList),
});

export type ListScanJobSummariesInput = {
  readonly AccountId?: string;
  readonly ResourceType?: string;
  readonly MalwareScanner?: MalwareScanner;
  readonly ScanResultStatus?: ScanResultStatus;
  readonly State?: ScanJobStatus;
  readonly AggregationPeriod?: AggregationPeriod;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListScanJobSummariesInput = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
  ),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListScanJobSummariesResponseContent = {
  readonly ScanJobSummaries?: globalThis.ReadonlyArray<ScanJobSummary>;
  readonly AggregationPeriod?: string;
  readonly NextToken?: string;
};

export const ListScanJobSummariesResponseContent = Schema.Struct({
  ScanJobSummaries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ScanJobSummary)),
  ),
  AggregationPeriod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListScanJobsInput = {
  readonly ByAccountId?: string;
  readonly ByBackupVaultName?: string;
  readonly ByCompleteAfter?: number;
  readonly ByCompleteBefore?: number;
  readonly ByMalwareScanner?: MalwareScanner;
  readonly ByRecoveryPointArn?: string;
  readonly ByResourceArn?: string;
  readonly ByResourceType?: ScanResourceType;
  readonly ByScanResultStatus?: ScanResultStatus;
  readonly ByState?: ScanState;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListScanJobsInput = Schema.Struct({
  ByAccountId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByBackupVaultName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  ByMalwareScanner: Schema.optionalKey(optionalRestJsonMember(MalwareScanner)),
  ByRecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByResourceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ByResourceType: Schema.optionalKey(optionalRestJsonMember(ScanResourceType)),
  ByScanResultStatus: Schema.optionalKey(
    optionalRestJsonMember(ScanResultStatus),
  ),
  ByState: Schema.optionalKey(optionalRestJsonMember(ScanState)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListScanJobsResponseContent = {
  readonly NextToken?: string;
  readonly ScanJobs: globalThis.ReadonlyArray<ScanJob>;
};

export const ListScanJobsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ScanJobs: Schema.Array(ScanJob),
});

export type ListTagsInput = {
  readonly ResourceArn: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListTagsInput = Schema.Struct({
  ResourceArn: Schema.String,
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListTagsResponseContent = {
  readonly NextToken?: string;
  readonly Tags?: Tags;
};

export const ListTagsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type ListTieringConfigurationsInput = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTieringConfigurationsInput = Schema.Struct({
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListTieringConfigurationsResponseContent = {
  readonly TieringConfigurations?: globalThis.ReadonlyArray<TieringConfigurationsListMember>;
  readonly NextToken?: string;
};

export const ListTieringConfigurationsResponseContent = Schema.Struct({
  TieringConfigurations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(TieringConfigurationsListMember)),
  ),
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutBackupVaultAccessPolicyInput = {
  readonly BackupVaultName: string;
  readonly Policy?: string;
};

export const PutBackupVaultAccessPolicyInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type PutBackupVaultLockConfigurationInput = {
  readonly BackupVaultName: string;
  readonly MinRetentionDays?: number;
  readonly MaxRetentionDays?: number;
  readonly ChangeableForDays?: number;
};

export const PutBackupVaultLockConfigurationInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  MinRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  MaxRetentionDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  ChangeableForDays: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type PutBackupVaultNotificationsInput = {
  readonly BackupVaultName: string;
  readonly SNSTopicArn: string;
  readonly BackupVaultEvents: globalThis.ReadonlyArray<BackupVaultEvent>;
};

export const PutBackupVaultNotificationsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  SNSTopicArn: Schema.String,
  BackupVaultEvents: Schema.Array(BackupVaultEvent),
});

export type PutRestoreValidationResultInput = {
  readonly RestoreJobId: string;
  readonly ValidationStatus: RestoreValidationStatus;
  readonly ValidationStatusMessage?: string;
};

export const PutRestoreValidationResultInput = Schema.Struct({
  RestoreJobId: Schema.String,
  ValidationStatus: RestoreValidationStatus,
  ValidationStatusMessage: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
});

export type RevokeRestoreAccessBackupVaultInput = {
  readonly BackupVaultName: string;
  readonly RestoreAccessBackupVaultArn: string;
  readonly RequesterComment?: string;
};

export const RevokeRestoreAccessBackupVaultInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RestoreAccessBackupVaultArn: Schema.String,
  RequesterComment: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
  ),
});

export type StartBackupJobInput = {
  readonly BackupVaultName: string;
  readonly LogicallyAirGappedBackupVaultArn?: string;
  readonly ResourceArn: string;
  readonly IamRoleArn: string;
  readonly IdempotencyToken?: string;
  readonly StartWindowMinutes?: number;
  readonly CompleteWindowMinutes?: number;
  readonly Lifecycle?: Lifecycle;
  readonly RecoveryPointTags?: Tags;
  readonly BackupOptions?: BackupOptions;
  readonly Index?: Index;
};

export const StartBackupJobInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  LogicallyAirGappedBackupVaultArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  ResourceArn: Schema.String,
  IamRoleArn: Schema.String,
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  StartWindowMinutes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  CompleteWindowMinutes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  RecoveryPointTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  BackupOptions: Schema.optionalKey(optionalRestJsonMember(BackupOptions)),
  Index: Schema.optionalKey(optionalRestJsonMember(Index)),
});

export type StartBackupJobResponseContent = {
  readonly BackupJobId?: string;
  readonly RecoveryPointArn?: string;
  readonly CreationDate?: number;
  readonly IsParent?: boolean;
};

export const StartBackupJobResponseContent = Schema.Struct({
  BackupJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
});

export type StartCopyJobInput = {
  readonly RecoveryPointArn: string;
  readonly SourceBackupVaultName: string;
  readonly DestinationBackupVaultArn: string;
  readonly IamRoleArn: string;
  readonly IdempotencyToken?: string;
  readonly Lifecycle?: Lifecycle;
};

export const StartCopyJobInput = Schema.Struct({
  RecoveryPointArn: Schema.String,
  SourceBackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  DestinationBackupVaultArn: Schema.String,
  IamRoleArn: Schema.String,
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
});

export type StartCopyJobResponseContent = {
  readonly CopyJobId?: string;
  readonly CreationDate?: number;
  readonly IsParent?: boolean;
};

export const StartCopyJobResponseContent = Schema.Struct({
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
});

export type StartReportJobInput = {
  readonly ReportPlanName: string;
  readonly IdempotencyToken?: string;
};

export const StartReportJobInput = Schema.Struct({
  ReportPlanName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type StartReportJobResponseContent = { readonly ReportJobId?: string };

export const StartReportJobResponseContent = Schema.Struct({
  ReportJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type StartRestoreJobInput = {
  readonly RecoveryPointArn: string;
  readonly Metadata: Metadata;
  readonly IamRoleArn?: string;
  readonly IdempotencyToken?: string;
  readonly ResourceType?: string;
  readonly CopySourceTagsToRestoredResource?: boolean;
};

export const StartRestoreJobInput = Schema.Struct({
  RecoveryPointArn: Schema.String,
  Metadata: Metadata,
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]{1,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]{1,50}$",
        }),
      ),
    ),
  ),
  CopySourceTagsToRestoredResource: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type StartRestoreJobResponseContent = { readonly RestoreJobId?: string };

export const StartRestoreJobResponseContent = Schema.Struct({
  RestoreJobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type StartScanJobInput = {
  readonly BackupVaultName: string;
  readonly ContinuousScanEndTime?: number;
  readonly IamRoleArn: string;
  readonly IdempotencyToken?: string;
  readonly MalwareScanner: MalwareScanner;
  readonly RecoveryPointArn: string;
  readonly ScanBaseRecoveryPointArn?: string;
  readonly ScanMode: ScanMode;
  readonly ScannerRoleArn: string;
};

export const StartScanJobInput = Schema.Struct({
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
});

export type StartScanJobResponseContent = {
  readonly CreationDate: number;
  readonly ScanJobId: string;
};

export const StartScanJobResponseContent = Schema.Struct({
  CreationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ScanJobId: Schema.String,
});

export type StopBackupJobInput = { readonly BackupJobId: string };

export const StopBackupJobInput = Schema.Struct({ BackupJobId: Schema.String });

export type TagResourceInput = {
  readonly ResourceArn: string;
  readonly Tags: Tags;
};

export const TagResourceInput = Schema.Struct({
  ResourceArn: Schema.String,
  Tags: Tags,
});

export type UntagResourceInput = {
  readonly ResourceArn: string;
  readonly TagKeyList: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceArn: Schema.String,
  TagKeyList: Schema.Array(Schema.String).annotate({ format: "password" }),
});

export type UpdateBackupPlanInput = {
  readonly BackupPlanId: string;
  readonly BackupPlan: BackupPlanInput;
};

export const UpdateBackupPlanInput = Schema.Struct({
  BackupPlanId: Schema.String,
  BackupPlan: BackupPlanInput,
});

export type UpdateBackupPlanResponseContent = {
  readonly BackupPlanId?: string;
  readonly BackupPlanArn?: string;
  readonly CreationDate?: number;
  readonly VersionId?: string;
  readonly AdvancedBackupSettings?: globalThis.ReadonlyArray<AdvancedBackupSetting>;
  readonly ScanSettings?: globalThis.ReadonlyArray<ScanSetting>;
};

export const UpdateBackupPlanResponseContent = Schema.Struct({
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
});

export type UpdateFrameworkInput = {
  readonly FrameworkName: string;
  readonly FrameworkDescription?: string;
  readonly FrameworkControls?: globalThis.ReadonlyArray<FrameworkControl>;
  readonly IdempotencyToken?: string;
};

export const UpdateFrameworkInput = Schema.Struct({
  FrameworkName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
  FrameworkDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
  FrameworkControls: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FrameworkControl)),
  ),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateFrameworkResponseContent = {
  readonly FrameworkName?: string;
  readonly FrameworkArn?: string;
  readonly CreationTime?: number;
};

export const UpdateFrameworkResponseContent = Schema.Struct({
  FrameworkName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
});

export type UpdateGlobalSettingsInput = {
  readonly GlobalSettings?: GlobalSettings;
};

export const UpdateGlobalSettingsInput = Schema.Struct({
  GlobalSettings: Schema.optionalKey(optionalRestJsonMember(GlobalSettings)),
});

export type UpdateRecoveryPointIndexSettingsInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
  readonly IamRoleArn?: string;
  readonly Index: Index;
};

export const UpdateRecoveryPointIndexSettingsInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
  IamRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Index: Index,
});

export type UpdateRecoveryPointIndexSettingsResponseContent = {
  readonly BackupVaultName?: string;
  readonly RecoveryPointArn?: string;
  readonly IndexStatus?: IndexStatus;
  readonly Index?: Index;
};

export const UpdateRecoveryPointIndexSettingsResponseContent = Schema.Struct({
  BackupVaultName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
        }),
      ),
    ),
  ),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  IndexStatus: Schema.optionalKey(optionalRestJsonMember(IndexStatus)),
  Index: Schema.optionalKey(optionalRestJsonMember(Index)),
});

export type UpdateRecoveryPointLifecycleInput = {
  readonly BackupVaultName: string;
  readonly RecoveryPointArn: string;
  readonly Lifecycle?: Lifecycle;
};

export const UpdateRecoveryPointLifecycleInput = Schema.Struct({
  BackupVaultName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    }),
  ),
  RecoveryPointArn: Schema.String,
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
});

export type UpdateRecoveryPointLifecycleResponseContent = {
  readonly BackupVaultArn?: string;
  readonly RecoveryPointArn?: string;
  readonly Lifecycle?: Lifecycle;
  readonly CalculatedLifecycle?: CalculatedLifecycle;
};

export const UpdateRecoveryPointLifecycleResponseContent = Schema.Struct({
  BackupVaultArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  RecoveryPointArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Lifecycle: Schema.optionalKey(optionalRestJsonMember(Lifecycle)),
  CalculatedLifecycle: Schema.optionalKey(
    optionalRestJsonMember(CalculatedLifecycle),
  ),
});

export type UpdateRegionSettingsInput = {
  readonly ResourceTypeOptInPreference?: ResourceTypeOptInPreference;
  readonly ResourceTypeManagementPreference?: ResourceTypeManagementPreference;
};

export const UpdateRegionSettingsInput = Schema.Struct({
  ResourceTypeOptInPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceTypeOptInPreference),
  ),
  ResourceTypeManagementPreference: Schema.optionalKey(
    optionalRestJsonMember(ResourceTypeManagementPreference),
  ),
});

export type UpdateReportPlanInput = {
  readonly ReportPlanName: string;
  readonly ReportPlanDescription?: string;
  readonly ReportDeliveryChannel?: ReportDeliveryChannel;
  readonly ReportSetting?: ReportSetting;
  readonly IdempotencyToken?: string;
};

export const UpdateReportPlanInput = Schema.Struct({
  ReportPlanName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
      }),
    ),
  ReportPlanDescription: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
  ReportDeliveryChannel: Schema.optionalKey(
    optionalRestJsonMember(ReportDeliveryChannel),
  ),
  ReportSetting: Schema.optionalKey(optionalRestJsonMember(ReportSetting)),
  IdempotencyToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateReportPlanResponseContent = {
  readonly ReportPlanName?: string;
  readonly ReportPlanArn?: string;
  readonly CreationTime?: number;
};

export const UpdateReportPlanResponseContent = Schema.Struct({
  ReportPlanName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][_a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][_a-zA-Z0-9]*$",
          }),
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
});

export type UpdateRestoreTestingPlanInput = {
  readonly RestoreTestingPlan: RestoreTestingPlanForUpdate;
  readonly RestoreTestingPlanName: string;
};

export const UpdateRestoreTestingPlanInput = Schema.Struct({
  RestoreTestingPlan: RestoreTestingPlanForUpdate,
  RestoreTestingPlanName: Schema.String,
});

export type UpdateRestoreTestingPlanResponseContent = {
  readonly CreationTime: number;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
  readonly UpdateTime: number;
};

export const UpdateRestoreTestingPlanResponseContent = Schema.Struct({
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RestoreTestingPlanArn: Schema.String,
  RestoreTestingPlanName: Schema.String,
  UpdateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type UpdateRestoreTestingSelectionInput = {
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelection: RestoreTestingSelectionForUpdate;
  readonly RestoreTestingSelectionName: string;
};

export const UpdateRestoreTestingSelectionInput = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelection: RestoreTestingSelectionForUpdate,
  RestoreTestingSelectionName: Schema.String,
});

export type UpdateRestoreTestingSelectionResponseContent = {
  readonly CreationTime: number;
  readonly RestoreTestingPlanArn: string;
  readonly RestoreTestingPlanName: string;
  readonly RestoreTestingSelectionName: string;
  readonly UpdateTime: number;
};

export const UpdateRestoreTestingSelectionResponseContent = Schema.Struct({
  CreationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RestoreTestingPlanArn: Schema.String,
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
  UpdateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type UpdateTieringConfigurationInput = {
  readonly TieringConfigurationName: string;
  readonly TieringConfiguration: TieringConfigurationInputForUpdate;
};

export const UpdateTieringConfigurationInput = Schema.Struct({
  TieringConfigurationName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
    }),
  ),
  TieringConfiguration: TieringConfigurationInputForUpdate,
});

export type UpdateTieringConfigurationResponseContent = {
  readonly TieringConfigurationArn?: string;
  readonly TieringConfigurationName?: string;
  readonly CreationTime?: number;
  readonly LastUpdatedTime?: number;
};

export const UpdateTieringConfigurationResponseContent = Schema.Struct({
  TieringConfigurationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  TieringConfigurationName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_]{1,200}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_]{1,200}$",
        }),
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
  LastUpdatedTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});
