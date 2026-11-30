// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ResourceTypeForTagging =
  | "Document"
  | "ManagedInstance"
  | "MaintenanceWindow"
  | "Parameter"
  | "PatchBaseline"
  | "OpsItem"
  | "OpsMetadata"
  | "Automation"
  | "Association"
  | "CloudConnector";

export const ResourceTypeForTagging = Schema.Literals([
  "Document",
  "ManagedInstance",
  "MaintenanceWindow",
  "Parameter",
  "PatchBaseline",
  "OpsItem",
  "OpsMetadata",
  "Automation",
  "Association",
  "CloudConnector",
]).annotate({ identifier: "ResourceTypeForTagging" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type RegistrationMetadataItem = {
  readonly Key: string;
  readonly Value: string;
};

export const RegistrationMetadataItem = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
}).annotate({ identifier: "RegistrationMetadataItem" });

export type Parameters = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const Parameters = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Parameters",
    }),
  );

export type Target = {
  readonly Key?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Target = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(163).annotate({
          expected: "a string with at most 163 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name$",
        }),
      ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "Target" });

export type S3OutputLocation = {
  readonly OutputS3Region?: string;
  readonly OutputS3BucketName?: string;
  readonly OutputS3KeyPrefix?: string;
};

export const S3OutputLocation = Schema.Struct({
  OutputS3Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  OutputS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  OutputS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "S3OutputLocation" });

export type InstanceAssociationOutputLocation = {
  readonly S3Location?: S3OutputLocation;
};

export const InstanceAssociationOutputLocation = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation),
}).annotate({ identifier: "InstanceAssociationOutputLocation" });

export type AssociationComplianceSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "UNSPECIFIED";

export const AssociationComplianceSeverity = Schema.Literals([
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "UNSPECIFIED",
]).annotate({ identifier: "AssociationComplianceSeverity" });

export type AssociationSyncCompliance = "AUTO" | "MANUAL";

export const AssociationSyncCompliance = Schema.Literals([
  "AUTO",
  "MANUAL",
]).annotate({ identifier: "AssociationSyncCompliance" });

export type Alarm = { readonly Name: string };

export const Alarm = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
}).annotate({ identifier: "Alarm" });

export type AlarmConfiguration = {
  readonly IgnorePollAlarmFailure?: boolean;
  readonly Alarms: globalThis.ReadonlyArray<Alarm>;
};

export const AlarmConfiguration = Schema.Struct({
  IgnorePollAlarmFailure: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Alarms: Schema.Array(Alarm)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
}).annotate({ identifier: "AlarmConfiguration" });

export type TargetLocation = {
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
  readonly TargetLocationMaxConcurrency?: string;
  readonly TargetLocationMaxErrors?: string;
  readonly ExecutionRoleName?: string;
  readonly TargetLocationAlarmConfiguration?: AlarmConfiguration;
  readonly IncludeChildOrganizationUnits?: boolean;
  readonly ExcludeAccounts?: globalThis.ReadonlyArray<string>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetsMaxConcurrency?: string;
  readonly TargetsMaxErrors?: string;
};

export const TargetLocation = Schema.Struct({
  Accounts: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Regions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  TargetLocationMaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  TargetLocationMaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  ExecutionRoleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@/-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@/-]+$",
        }),
      ),
  ),
  TargetLocationAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  IncludeChildOrganizationUnits: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  ExcludeAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(68).annotate({
            expected: "a string with at most 68 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((ou-[a-z0-9]{4,32}-[a-z0-9]{8,32})|(\\d{12}))$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((ou-[a-z0-9]{4,32}-[a-z0-9]{8,32})|(\\d{12}))$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5000).annotate({
          expected: "a value with a length of at most 5000",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  TargetsMaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  TargetsMaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
}).annotate({ identifier: "TargetLocation" });

export type TargetMap = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const TargetMap = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TargetMap",
    }),
  );

export type AssociationStatusName = "Pending" | "Success" | "Failed";

export const AssociationStatusName = Schema.Literals([
  "Pending",
  "Success",
  "Failed",
]).annotate({ identifier: "AssociationStatusName" });

export type AssociationStatus = {
  readonly Date: number;
  readonly Name: AssociationStatusName;
  readonly Message: string;
  readonly AdditionalInfo?: string;
};

export const AssociationStatus = Schema.Struct({
  Date: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Name: AssociationStatusName,
  Message: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  AdditionalInfo: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AssociationStatus" });

export type AssociationStatusAggregatedCount = { readonly [x: string]: number };

export const AssociationStatusAggregatedCount = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AssociationStatusAggregatedCount",
  }),
);

export type AssociationOverview = {
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly AssociationStatusAggregatedCount?: AssociationStatusAggregatedCount;
};

export const AssociationOverview = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  DetailedStatus: Schema.optionalKey(Schema.String),
  AssociationStatusAggregatedCount: Schema.optionalKey(
    AssociationStatusAggregatedCount,
  ),
}).annotate({ identifier: "AssociationOverview" });

export type ExternalAlarmState = "UNKNOWN" | "ALARM";

export const ExternalAlarmState = Schema.Literals([
  "UNKNOWN",
  "ALARM",
]).annotate({ identifier: "ExternalAlarmState" });

export type AlarmStateInformation = {
  readonly Name: string;
  readonly State: ExternalAlarmState;
};

export const AlarmStateInformation = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  State: ExternalAlarmState,
}).annotate({ identifier: "AlarmStateInformation" });

export type AssociationDescription = {
  readonly Name?: string;
  readonly InstanceId?: string;
  readonly AssociationVersion?: string;
  readonly Date?: number;
  readonly LastUpdateAssociationDate?: number;
  readonly Status?: AssociationStatus;
  readonly Overview?: AssociationOverview;
  readonly DocumentVersion?: string;
  readonly AutomationTargetParameterName?: string;
  readonly Parameters?: Parameters;
  readonly AssociationId?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: string;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly LastExecutionDate?: number;
  readonly LastSuccessfulExecutionDate?: number;
  readonly AssociationName?: string;
  readonly MaxErrors?: string;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly AssociationDispatchAssumeRole?: string;
};

export const AssociationDescription = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  Date: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastUpdateAssociationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(AssociationStatus),
  Overview: Schema.optionalKey(AssociationOverview),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  LastExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastSuccessfulExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
  SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
  ApplyOnlyAtCronInterval: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
}).annotate({ identifier: "AssociationDescription" });

export type CreateAssociationBatchRequestEntry = {
  readonly Name: string;
  readonly InstanceId?: string;
  readonly Parameters?: Parameters;
  readonly AutomationTargetParameterName?: string;
  readonly DocumentVersion?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: string;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: string;
  readonly MaxErrors?: string;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const CreateAssociationBatchRequestEntry = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
  SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
  ApplyOnlyAtCronInterval: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
}).annotate({ identifier: "CreateAssociationBatchRequestEntry" });

export type Fault = "Client" | "Server" | "Unknown";

export const Fault = Schema.Literals(["Client", "Server", "Unknown"]).annotate({
  identifier: "Fault",
});

export type FailedCreateAssociation = {
  readonly Entry?: CreateAssociationBatchRequestEntry;
  readonly Message?: string;
  readonly Fault?: Fault;
};

export const FailedCreateAssociation = Schema.Struct({
  Entry: Schema.optionalKey(CreateAssociationBatchRequestEntry),
  Message: Schema.optionalKey(Schema.String),
  Fault: Schema.optionalKey(Fault),
}).annotate({ identifier: "FailedCreateAssociation" });

export type AzureSubscription = {
  readonly Id: string;
  readonly DisplayName?: string;
};

export const AzureSubscription = Schema.Struct({
  Id: Schema.String.check(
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
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "AzureSubscription" });

export type ConfigurationTargets = {
  readonly Subscriptions: globalThis.ReadonlyArray<AzureSubscription>;
};

export const ConfigurationTargets = Schema.Union(
  [
    Schema.Struct({
      Subscriptions: Schema.Array(AzureSubscription)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(75).annotate({
            expected: "a value with a length of at most 75",
          }),
        ),
    }).annotate({ title: "Subscriptions" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConfigurationTargets" });

export type AzureConfiguration = {
  readonly TenantId: string;
  readonly TenantDisplayName?: string;
  readonly ApplicationId: string;
  readonly ApplicationDisplayName?: string;
  readonly Targets?: ConfigurationTargets;
};

export const AzureConfiguration = Schema.Struct({
  TenantId: Schema.String.check(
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
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  TenantDisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  ApplicationId: Schema.String.check(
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
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ApplicationDisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  Targets: Schema.optionalKey(ConfigurationTargets),
}).annotate({ identifier: "AzureConfiguration" });

export type CloudConnectorConfiguration = {
  readonly AzureConfiguration: AzureConfiguration;
};

export const CloudConnectorConfiguration = Schema.Union(
  [
    Schema.Struct({ AzureConfiguration: AzureConfiguration }).annotate({
      title: "AzureConfiguration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CloudConnectorConfiguration" });

export type DocumentRequires = {
  readonly Name: string;
  readonly Version?: string;
  readonly RequireType?: string;
  readonly VersionName?: string;
};

export const DocumentRequires = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  RequireType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
        }),
      ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "DocumentRequires" });

export type AttachmentsSourceKey =
  | "SourceUrl"
  | "S3FileUrl"
  | "AttachmentReference";

export const AttachmentsSourceKey = Schema.Literals([
  "SourceUrl",
  "S3FileUrl",
  "AttachmentReference",
]).annotate({ identifier: "AttachmentsSourceKey" });

export type AttachmentsSource = {
  readonly Key?: AttachmentsSourceKey;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Name?: string;
};

export const AttachmentsSource = Schema.Struct({
  Key: Schema.optionalKey(AttachmentsSourceKey),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "AttachmentsSource" });

export type DocumentType =
  | "Command"
  | "Policy"
  | "Automation"
  | "Session"
  | "Package"
  | "ApplicationConfiguration"
  | "ApplicationConfigurationSchema"
  | "DeploymentStrategy"
  | "ChangeCalendar"
  | "Automation.ChangeTemplate"
  | "ProblemAnalysis"
  | "ProblemAnalysisTemplate"
  | "CloudFormation"
  | "ConformancePackTemplate"
  | "QuickSetup"
  | "ManualApprovalPolicy"
  | "AutoApprovalPolicy";

export const DocumentType = Schema.Literals([
  "Command",
  "Policy",
  "Automation",
  "Session",
  "Package",
  "ApplicationConfiguration",
  "ApplicationConfigurationSchema",
  "DeploymentStrategy",
  "ChangeCalendar",
  "Automation.ChangeTemplate",
  "ProblemAnalysis",
  "ProblemAnalysisTemplate",
  "CloudFormation",
  "ConformancePackTemplate",
  "QuickSetup",
  "ManualApprovalPolicy",
  "AutoApprovalPolicy",
]).annotate({ identifier: "DocumentType" });

export type DocumentFormat = "YAML" | "JSON" | "TEXT";

export const DocumentFormat = Schema.Literals([
  "YAML",
  "JSON",
  "TEXT",
]).annotate({ identifier: "DocumentFormat" });

export type DocumentHashType = "Sha256" | "Sha1";

export const DocumentHashType = Schema.Literals(["Sha256", "Sha1"]).annotate({
  identifier: "DocumentHashType",
});

export type DocumentStatus =
  | "Creating"
  | "Active"
  | "Updating"
  | "Deleting"
  | "Failed";

export const DocumentStatus = Schema.Literals([
  "Creating",
  "Active",
  "Updating",
  "Deleting",
  "Failed",
]).annotate({ identifier: "DocumentStatus" });

export type DocumentParameterType = "String" | "StringList";

export const DocumentParameterType = Schema.Literals([
  "String",
  "StringList",
]).annotate({ identifier: "DocumentParameterType" });

export type DocumentParameter = {
  readonly Name?: string;
  readonly Type?: DocumentParameterType;
  readonly Description?: string;
  readonly DefaultValue?: string;
};

export const DocumentParameter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(DocumentParameterType),
  Description: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DocumentParameter" });

export type PlatformType = "Windows" | "Linux" | "MacOS";

export const PlatformType = Schema.Literals([
  "Windows",
  "Linux",
  "MacOS",
]).annotate({ identifier: "PlatformType" });

export type AttachmentInformation = { readonly Name?: string };

export const AttachmentInformation = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "AttachmentInformation" });

export type ReviewStatus = "APPROVED" | "NOT_REVIEWED" | "PENDING" | "REJECTED";

export const ReviewStatus = Schema.Literals([
  "APPROVED",
  "NOT_REVIEWED",
  "PENDING",
  "REJECTED",
]).annotate({ identifier: "ReviewStatus" });

export type ReviewInformation = {
  readonly ReviewedTime?: number;
  readonly Status?: ReviewStatus;
  readonly Reviewer?: string;
};

export const ReviewInformation = Schema.Struct({
  ReviewedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(ReviewStatus),
  Reviewer: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
        }),
      ),
  ),
}).annotate({ identifier: "ReviewInformation" });

export type DocumentDescription = {
  readonly Sha1?: string;
  readonly Hash?: string;
  readonly HashType?: DocumentHashType;
  readonly Name?: string;
  readonly DisplayName?: string;
  readonly VersionName?: string;
  readonly Owner?: string;
  readonly CreatedDate?: number;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly DocumentVersion?: string;
  readonly Description?: string;
  readonly Parameters?: globalThis.ReadonlyArray<DocumentParameter>;
  readonly PlatformTypes?: globalThis.ReadonlyArray<PlatformType>;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: string;
  readonly LatestVersion?: string;
  readonly DefaultVersion?: string;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AttachmentsInformation?: globalThis.ReadonlyArray<AttachmentInformation>;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly Author?: string;
  readonly ReviewInformation?: globalThis.ReadonlyArray<ReviewInformation>;
  readonly ApprovedVersion?: string;
  readonly PendingReviewVersion?: string;
  readonly ReviewStatus?: ReviewStatus;
  readonly Category?: globalThis.ReadonlyArray<string>;
  readonly CategoryEnum?: globalThis.ReadonlyArray<string>;
};

export const DocumentDescription = Schema.Struct({
  Sha1: Schema.optionalKey(Schema.String),
  Hash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  HashType: Schema.optionalKey(DocumentHashType),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  Owner: Schema.optionalKey(Schema.String),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(DocumentStatus),
  StatusInformation: Schema.optionalKey(Schema.String),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Array(DocumentParameter)),
  PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
  DocumentType: Schema.optionalKey(DocumentType),
  SchemaVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([0-9]+)\\.([0-9]+)$",
      }),
    ),
  ),
  LatestVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DefaultVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  AttachmentsInformation: Schema.optionalKey(
    Schema.Array(AttachmentInformation),
  ),
  Requires: Schema.optionalKey(
    Schema.Array(DocumentRequires).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Author: Schema.optionalKey(Schema.String),
  ReviewInformation: Schema.optionalKey(
    Schema.Array(ReviewInformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ApprovedVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  PendingReviewVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
  Category: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  CategoryEnum: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
}).annotate({ identifier: "DocumentDescription" });

export type OpsItemDataType = "SearchableString" | "String";

export const OpsItemDataType = Schema.Literals([
  "SearchableString",
  "String",
]).annotate({ identifier: "OpsItemDataType" });

export type OpsItemDataValue = {
  readonly Value?: string;
  readonly Type?: OpsItemDataType;
};

export const OpsItemDataValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*\\S[\\s\\S]*$",
      }),
    ),
  ),
  Type: Schema.optionalKey(OpsItemDataType),
}).annotate({ identifier: "OpsItemDataValue" });

export type OpsItemOperationalData = { readonly [x: string]: OpsItemDataValue };

export const OpsItemOperationalData = Schema.Record(
  Schema.String,
  OpsItemDataValue,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "OpsItemOperationalData",
  }),
);

export type OpsItemNotification = { readonly Arn?: string };

export const OpsItemNotification = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OpsItemNotification" });

export type RelatedOpsItem = { readonly OpsItemId: string };

export const RelatedOpsItem = Schema.Struct({
  OpsItemId: Schema.String,
}).annotate({ identifier: "RelatedOpsItem" });

export type MetadataValue = { readonly Value?: string };

export const MetadataValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
}).annotate({ identifier: "MetadataValue" });

export type MetadataMap = { readonly [x: string]: MetadataValue };

export const MetadataMap = Schema.Record(Schema.String, MetadataValue)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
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
            new globalThis.RegExp("^(?!\\s*$).+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(?!\\s*$).+$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "MetadataMap",
    }),
  );

export type OperatingSystem =
  | "WINDOWS"
  | "AMAZON_LINUX"
  | "AMAZON_LINUX_2"
  | "AMAZON_LINUX_2022"
  | "UBUNTU"
  | "REDHAT_ENTERPRISE_LINUX"
  | "SUSE"
  | "CENTOS"
  | "ORACLE_LINUX"
  | "DEBIAN"
  | "MACOS"
  | "RASPBIAN"
  | "ROCKY_LINUX"
  | "ALMA_LINUX"
  | "AMAZON_LINUX_2023";

export const OperatingSystem = Schema.Literals([
  "WINDOWS",
  "AMAZON_LINUX",
  "AMAZON_LINUX_2",
  "AMAZON_LINUX_2022",
  "UBUNTU",
  "REDHAT_ENTERPRISE_LINUX",
  "SUSE",
  "CENTOS",
  "ORACLE_LINUX",
  "DEBIAN",
  "MACOS",
  "RASPBIAN",
  "ROCKY_LINUX",
  "ALMA_LINUX",
  "AMAZON_LINUX_2023",
]).annotate({ identifier: "OperatingSystem" });

export type PatchFilterKey =
  | "ARCH"
  | "ADVISORY_ID"
  | "BUGZILLA_ID"
  | "PATCH_SET"
  | "PRODUCT"
  | "PRODUCT_FAMILY"
  | "CLASSIFICATION"
  | "CVE_ID"
  | "EPOCH"
  | "MSRC_SEVERITY"
  | "NAME"
  | "PATCH_ID"
  | "SECTION"
  | "PRIORITY"
  | "REPOSITORY"
  | "RELEASE"
  | "SEVERITY"
  | "SECURITY"
  | "VERSION";

export const PatchFilterKey = Schema.Literals([
  "ARCH",
  "ADVISORY_ID",
  "BUGZILLA_ID",
  "PATCH_SET",
  "PRODUCT",
  "PRODUCT_FAMILY",
  "CLASSIFICATION",
  "CVE_ID",
  "EPOCH",
  "MSRC_SEVERITY",
  "NAME",
  "PATCH_ID",
  "SECTION",
  "PRIORITY",
  "REPOSITORY",
  "RELEASE",
  "SEVERITY",
  "SECURITY",
  "VERSION",
]).annotate({ identifier: "PatchFilterKey" });

export type PatchFilter = {
  readonly Key: PatchFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const PatchFilter = Schema.Struct({
  Key: PatchFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
}).annotate({ identifier: "PatchFilter" });

export type PatchFilterGroup = {
  readonly PatchFilters: globalThis.ReadonlyArray<PatchFilter>;
};

export const PatchFilterGroup = Schema.Struct({
  PatchFilters: Schema.Array(PatchFilter)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
}).annotate({ identifier: "PatchFilterGroup" });

export type PatchComplianceLevel =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL"
  | "UNSPECIFIED";

export const PatchComplianceLevel = Schema.Literals([
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "INFORMATIONAL",
  "UNSPECIFIED",
]).annotate({ identifier: "PatchComplianceLevel" });

export type PatchRule = {
  readonly PatchFilterGroup: PatchFilterGroup;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApproveAfterDays?: number;
  readonly ApproveUntilDate?: string;
  readonly EnableNonSecurity?: boolean;
};

export const PatchRule = Schema.Struct({
  PatchFilterGroup: PatchFilterGroup,
  ComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApproveAfterDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(360).annotate({
          expected: "a value less than or equal to 360",
        }),
      ),
  ),
  ApproveUntilDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  EnableNonSecurity: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PatchRule" });

export type PatchRuleGroup = {
  readonly PatchRules: globalThis.ReadonlyArray<PatchRule>;
};

export const PatchRuleGroup = Schema.Struct({
  PatchRules: Schema.Array(PatchRule)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "PatchRuleGroup" });

export type PatchAction = "ALLOW_AS_DEPENDENCY" | "BLOCK";

export const PatchAction = Schema.Literals([
  "ALLOW_AS_DEPENDENCY",
  "BLOCK",
]).annotate({ identifier: "PatchAction" });

export type PatchSource = {
  readonly Name: string;
  readonly Products: globalThis.ReadonlyArray<string>;
  readonly Configuration: string;
};

export const PatchSource = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,50}$",
    }),
  ),
  Products: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  Configuration: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
}).annotate({ identifier: "PatchSource" });

export type PatchComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const PatchComplianceStatus = Schema.Literals([
  "COMPLIANT",
  "NON_COMPLIANT",
]).annotate({ identifier: "PatchComplianceStatus" });

export type ResourceDataSyncS3Format = "JsonSerDe";

export const ResourceDataSyncS3Format = Schema.Literal("JsonSerDe").annotate({
  identifier: "ResourceDataSyncS3Format",
});

export type ResourceDataSyncDestinationDataSharing = {
  readonly DestinationDataSharingType?: string;
};

export const ResourceDataSyncDestinationDataSharing = Schema.Struct({
  DestinationDataSharingType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResourceDataSyncDestinationDataSharing" });

export type ResourceDataSyncS3Destination = {
  readonly BucketName: string;
  readonly Prefix?: string;
  readonly SyncFormat: ResourceDataSyncS3Format;
  readonly Region: string;
  readonly AWSKMSKeyARN?: string;
  readonly DestinationDataSharing?: ResourceDataSyncDestinationDataSharing;
};

export const ResourceDataSyncS3Destination = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  SyncFormat: ResourceDataSyncS3Format,
  Region: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  AWSKMSKeyARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:", "u")).annotate({
          expected: "a string matching the RegExp ^arn:",
        }),
      ),
  ),
  DestinationDataSharing: Schema.optionalKey(
    ResourceDataSyncDestinationDataSharing,
  ),
}).annotate({ identifier: "ResourceDataSyncS3Destination" });

export type ResourceDataSyncOrganizationalUnit = {
  readonly OrganizationalUnitId?: string;
};

export const ResourceDataSyncOrganizationalUnit = Schema.Struct({
  OrganizationalUnitId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceDataSyncOrganizationalUnit" });

export type ResourceDataSyncAwsOrganizationsSource = {
  readonly OrganizationSourceType: string;
  readonly OrganizationalUnits?: globalThis.ReadonlyArray<ResourceDataSyncOrganizationalUnit>;
};

export const ResourceDataSyncAwsOrganizationsSource = Schema.Struct({
  OrganizationSourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  OrganizationalUnits: Schema.optionalKey(
    Schema.Array(ResourceDataSyncOrganizationalUnit)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceDataSyncAwsOrganizationsSource" });

export type ResourceDataSyncSource = {
  readonly SourceType: string;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions: globalThis.ReadonlyArray<string>;
  readonly IncludeFutureRegions?: boolean;
  readonly EnableAllOpsDataSources?: boolean;
};

export const ResourceDataSyncSource = Schema.Struct({
  SourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  AwsOrganizationsSource: Schema.optionalKey(
    ResourceDataSyncAwsOrganizationsSource,
  ),
  SourceRegions: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  IncludeFutureRegions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  EnableAllOpsDataSources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ResourceDataSyncSource" });

export type InventorySchemaDeleteOption = "DisableSchema" | "DeleteSchema";

export const InventorySchemaDeleteOption = Schema.Literals([
  "DisableSchema",
  "DeleteSchema",
]).annotate({ identifier: "InventorySchemaDeleteOption" });

export type InventoryDeletionSummaryItem = {
  readonly Version?: string;
  readonly Count?: number;
  readonly RemainingCount?: number;
};

export const InventoryDeletionSummaryItem = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
      }),
    ),
  ),
  Count: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  RemainingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "InventoryDeletionSummaryItem" });

export type InventoryDeletionSummary = {
  readonly TotalCount?: number;
  readonly RemainingCount?: number;
  readonly SummaryItems?: globalThis.ReadonlyArray<InventoryDeletionSummaryItem>;
};

export const InventoryDeletionSummary = Schema.Struct({
  TotalCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  RemainingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SummaryItems: Schema.optionalKey(Schema.Array(InventoryDeletionSummaryItem)),
}).annotate({ identifier: "InventoryDeletionSummary" });

export type DeletionMode = "RemoveSharing" | "RollbackMigration";

export const DeletionMode = Schema.Literals([
  "RemoveSharing",
  "RollbackMigration",
]).annotate({ identifier: "DeletionMode" });

export type DescribeActivationsFilterKeys =
  | "ActivationIds"
  | "DefaultInstanceName"
  | "IamRole";

export const DescribeActivationsFilterKeys = Schema.Literals([
  "ActivationIds",
  "DefaultInstanceName",
  "IamRole",
]).annotate({ identifier: "DescribeActivationsFilterKeys" });

export type DescribeActivationsFilter = {
  readonly FilterKey?: DescribeActivationsFilterKeys;
  readonly FilterValues?: globalThis.ReadonlyArray<string>;
};

export const DescribeActivationsFilter = Schema.Struct({
  FilterKey: Schema.optionalKey(DescribeActivationsFilterKeys),
  FilterValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DescribeActivationsFilter" });

export type Activation = {
  readonly ActivationId?: string;
  readonly Description?: string;
  readonly DefaultInstanceName?: string;
  readonly IamRole?: string;
  readonly RegistrationLimit?: number;
  readonly RegistrationsCount?: number;
  readonly ExpirationDate?: number;
  readonly Expired?: boolean;
  readonly CreatedDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const Activation = Schema.Struct({
  ActivationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  DefaultInstanceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  IamRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  RegistrationLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  RegistrationsCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  ExpirationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Expired: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
}).annotate({ identifier: "Activation" });

export type AssociationExecutionTargetsFilterKey =
  | "Status"
  | "ResourceId"
  | "ResourceType";

export const AssociationExecutionTargetsFilterKey = Schema.Literals([
  "Status",
  "ResourceId",
  "ResourceType",
]).annotate({ identifier: "AssociationExecutionTargetsFilterKey" });

export type AssociationExecutionTargetsFilter = {
  readonly Key: AssociationExecutionTargetsFilterKey;
  readonly Value: string;
};

export const AssociationExecutionTargetsFilter = Schema.Struct({
  Key: AssociationExecutionTargetsFilterKey,
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "AssociationExecutionTargetsFilter" });

export type OutputSource = {
  readonly OutputSourceId?: string;
  readonly OutputSourceType?: string;
};

export const OutputSource = Schema.Struct({
  OutputSourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  OutputSourceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OutputSource" });

export type AssociationExecutionTarget = {
  readonly AssociationId?: string;
  readonly AssociationVersion?: string;
  readonly ExecutionId?: string;
  readonly ResourceId?: string;
  readonly ResourceType?: string;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly LastExecutionDate?: number;
  readonly OutputSource?: OutputSource;
};

export const AssociationExecutionTarget = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  ExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  DetailedStatus: Schema.optionalKey(Schema.String),
  LastExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OutputSource: Schema.optionalKey(OutputSource),
}).annotate({ identifier: "AssociationExecutionTarget" });

export type AssociationExecutionFilterKey =
  | "ExecutionId"
  | "Status"
  | "CreatedTime";

export const AssociationExecutionFilterKey = Schema.Literals([
  "ExecutionId",
  "Status",
  "CreatedTime",
]).annotate({ identifier: "AssociationExecutionFilterKey" });

export type AssociationFilterOperatorType =
  | "EQUAL"
  | "LESS_THAN"
  | "GREATER_THAN";

export const AssociationFilterOperatorType = Schema.Literals([
  "EQUAL",
  "LESS_THAN",
  "GREATER_THAN",
]).annotate({ identifier: "AssociationFilterOperatorType" });

export type AssociationExecutionFilter = {
  readonly Key: AssociationExecutionFilterKey;
  readonly Value: string;
  readonly Type: AssociationFilterOperatorType;
};

export const AssociationExecutionFilter = Schema.Struct({
  Key: AssociationExecutionFilterKey,
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Type: AssociationFilterOperatorType,
}).annotate({ identifier: "AssociationExecutionFilter" });

export type AssociationExecution = {
  readonly AssociationId?: string;
  readonly AssociationVersion?: string;
  readonly ExecutionId?: string;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly CreatedTime?: number;
  readonly LastExecutionDate?: number;
  readonly ResourceCountByStatus?: string;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const AssociationExecution = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  ExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  DetailedStatus: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceCountByStatus: Schema.optionalKey(Schema.String),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "AssociationExecution" });

export type AutomationExecutionFilterKey =
  | "DocumentNamePrefix"
  | "ExecutionStatus"
  | "ExecutionId"
  | "ParentExecutionId"
  | "CurrentAction"
  | "StartTimeBefore"
  | "StartTimeAfter"
  | "AutomationType"
  | "TagKey"
  | "TargetResourceGroup"
  | "AutomationSubtype"
  | "OpsItemId";

export const AutomationExecutionFilterKey = Schema.Literals([
  "DocumentNamePrefix",
  "ExecutionStatus",
  "ExecutionId",
  "ParentExecutionId",
  "CurrentAction",
  "StartTimeBefore",
  "StartTimeAfter",
  "AutomationType",
  "TagKey",
  "TargetResourceGroup",
  "AutomationSubtype",
  "OpsItemId",
]).annotate({ identifier: "AutomationExecutionFilterKey" });

export type AutomationExecutionFilter = {
  readonly Key: AutomationExecutionFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const AutomationExecutionFilter = Schema.Struct({
  Key: AutomationExecutionFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "AutomationExecutionFilter" });

export type AutomationExecutionStatus =
  | "Pending"
  | "InProgress"
  | "Waiting"
  | "Success"
  | "TimedOut"
  | "Cancelling"
  | "Cancelled"
  | "Failed"
  | "PendingApproval"
  | "Approved"
  | "Rejected"
  | "Scheduled"
  | "RunbookInProgress"
  | "PendingChangeCalendarOverride"
  | "ChangeCalendarOverrideApproved"
  | "ChangeCalendarOverrideRejected"
  | "CompletedWithSuccess"
  | "CompletedWithFailure"
  | "Exited";

export const AutomationExecutionStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Waiting",
  "Success",
  "TimedOut",
  "Cancelling",
  "Cancelled",
  "Failed",
  "PendingApproval",
  "Approved",
  "Rejected",
  "Scheduled",
  "RunbookInProgress",
  "PendingChangeCalendarOverride",
  "ChangeCalendarOverrideApproved",
  "ChangeCalendarOverrideRejected",
  "CompletedWithSuccess",
  "CompletedWithFailure",
  "Exited",
]).annotate({ identifier: "AutomationExecutionStatus" });

export type AutomationParameterMap = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const AutomationParameterMap = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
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
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AutomationParameterMap",
    }),
  );

export type ExecutionMode = "Auto" | "Interactive";

export const ExecutionMode = Schema.Literals(["Auto", "Interactive"]).annotate({
  identifier: "ExecutionMode",
});

export type ResolvedTargets = {
  readonly ParameterValues?: globalThis.ReadonlyArray<string>;
  readonly Truncated?: boolean;
};

export const ResolvedTargets = Schema.Struct({
  ParameterValues: Schema.optionalKey(Schema.Array(Schema.String)),
  Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "ResolvedTargets" });

export type AutomationType = "CrossAccount" | "Local";

export const AutomationType = Schema.Literals([
  "CrossAccount",
  "Local",
]).annotate({ identifier: "AutomationType" });

export type AutomationSubtype = "ChangeRequest" | "AccessRequest";

export const AutomationSubtype = Schema.Literals([
  "ChangeRequest",
  "AccessRequest",
]).annotate({ identifier: "AutomationSubtype" });

export type Runbook = {
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
};

export const Runbook = Schema.Struct({
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  TargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
}).annotate({ identifier: "Runbook" });

export type AutomationExecutionMetadata = {
  readonly AutomationExecutionId?: string;
  readonly DocumentName?: string;
  readonly DocumentVersion?: string;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly ExecutionStartTime?: number;
  readonly ExecutionEndTime?: number;
  readonly ExecutedBy?: string;
  readonly LogFile?: string;
  readonly Outputs?: AutomationParameterMap;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: string;
  readonly CurrentStepName?: string;
  readonly CurrentAction?: string;
  readonly FailureMessage?: string;
  readonly WarningMessage?: string;
  readonly TargetParameterName?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly Target?: string;
  readonly AutomationType?: AutomationType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: string;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: number;
  readonly Runbooks?: globalThis.ReadonlyArray<Runbook>;
  readonly OpsItemId?: string;
  readonly AssociationId?: string;
  readonly ChangeRequestName?: string;
};

export const AutomationExecutionMetadata = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  AutomationExecutionStatus: Schema.optionalKey(AutomationExecutionStatus),
  ExecutionStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExecutionEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExecutedBy: Schema.optionalKey(Schema.String),
  LogFile: Schema.optionalKey(Schema.String),
  Outputs: Schema.optionalKey(AutomationParameterMap),
  Mode: Schema.optionalKey(ExecutionMode),
  ParentAutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  CurrentStepName: Schema.optionalKey(Schema.String),
  CurrentAction: Schema.optionalKey(Schema.String),
  FailureMessage: Schema.optionalKey(Schema.String),
  WarningMessage: Schema.optionalKey(Schema.String),
  TargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  ResolvedTargets: Schema.optionalKey(ResolvedTargets),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  Target: Schema.optionalKey(Schema.String),
  AutomationType: Schema.optionalKey(AutomationType),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  TargetLocationsURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      }),
    ),
  ),
  AutomationSubtype: Schema.optionalKey(AutomationSubtype),
  ScheduledTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Runbooks: Schema.optionalKey(
    Schema.Array(Runbook)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  OpsItemId: Schema.optionalKey(Schema.String),
  AssociationId: Schema.optionalKey(Schema.String),
  ChangeRequestName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AutomationExecutionMetadata" });

export type StepExecutionFilterKey =
  | "StartTimeBefore"
  | "StartTimeAfter"
  | "StepExecutionStatus"
  | "StepExecutionId"
  | "StepName"
  | "Action"
  | "ParentStepExecutionId"
  | "ParentStepIteration"
  | "ParentStepIteratorValue";

export const StepExecutionFilterKey = Schema.Literals([
  "StartTimeBefore",
  "StartTimeAfter",
  "StepExecutionStatus",
  "StepExecutionId",
  "StepName",
  "Action",
  "ParentStepExecutionId",
  "ParentStepIteration",
  "ParentStepIteratorValue",
]).annotate({ identifier: "StepExecutionFilterKey" });

export type StepExecutionFilter = {
  readonly Key: StepExecutionFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const StepExecutionFilter = Schema.Struct({
  Key: StepExecutionFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "StepExecutionFilter" });

export type NormalStringMap = { readonly [x: string]: string };

export const NormalStringMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "NormalStringMap",
  }),
);

export type FailureDetails = {
  readonly FailureStage?: string;
  readonly FailureType?: string;
  readonly Details?: AutomationParameterMap;
};

export const FailureDetails = Schema.Struct({
  FailureStage: Schema.optionalKey(Schema.String),
  FailureType: Schema.optionalKey(Schema.String),
  Details: Schema.optionalKey(AutomationParameterMap),
}).annotate({ identifier: "FailureDetails" });

export type ParentStepDetails = {
  readonly StepExecutionId?: string;
  readonly StepName?: string;
  readonly Action?: string;
  readonly Iteration?: number;
  readonly IteratorValue?: string;
};

export const ParentStepDetails = Schema.Struct({
  StepExecutionId: Schema.optionalKey(Schema.String),
  StepName: Schema.optionalKey(Schema.String),
  Action: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^aws:[a-zA-Z]{3,25}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^aws:[a-zA-Z]{3,25}$",
      }),
    ),
  ),
  Iteration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  IteratorValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ParentStepDetails" });

export type StepExecution = {
  readonly StepName?: string;
  readonly Action?: string;
  readonly TimeoutSeconds?: number;
  readonly OnFailure?: string;
  readonly MaxAttempts?: number;
  readonly ExecutionStartTime?: number;
  readonly ExecutionEndTime?: number;
  readonly StepStatus?: AutomationExecutionStatus;
  readonly ResponseCode?: string;
  readonly Inputs?: NormalStringMap;
  readonly Outputs?: AutomationParameterMap;
  readonly Response?: string;
  readonly FailureMessage?: string;
  readonly WarningMessage?: string;
  readonly FailureDetails?: FailureDetails;
  readonly StepExecutionId?: string;
  readonly OverriddenParameters?: AutomationParameterMap;
  readonly IsEnd?: boolean;
  readonly NextStep?: string;
  readonly IsCritical?: boolean;
  readonly ValidNextSteps?: globalThis.ReadonlyArray<string>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetLocation?: TargetLocation;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly ParentStepDetails?: ParentStepDetails;
};

export const StepExecution = Schema.Struct({
  StepName: Schema.optionalKey(Schema.String),
  Action: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^aws:[a-zA-Z]{3,25}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^aws:[a-zA-Z]{3,25}$",
      }),
    ),
  ),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  OnFailure: Schema.optionalKey(Schema.String),
  MaxAttempts: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ExecutionStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExecutionEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StepStatus: Schema.optionalKey(AutomationExecutionStatus),
  ResponseCode: Schema.optionalKey(Schema.String),
  Inputs: Schema.optionalKey(NormalStringMap),
  Outputs: Schema.optionalKey(AutomationParameterMap),
  Response: Schema.optionalKey(Schema.String),
  FailureMessage: Schema.optionalKey(Schema.String),
  WarningMessage: Schema.optionalKey(Schema.String),
  FailureDetails: Schema.optionalKey(FailureDetails),
  StepExecutionId: Schema.optionalKey(Schema.String),
  OverriddenParameters: Schema.optionalKey(AutomationParameterMap),
  IsEnd: Schema.optionalKey(Schema.Boolean),
  NextStep: Schema.optionalKey(Schema.String),
  IsCritical: Schema.optionalKey(Schema.Boolean),
  ValidNextSteps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TargetLocation: Schema.optionalKey(TargetLocation),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  ParentStepDetails: Schema.optionalKey(ParentStepDetails),
}).annotate({ identifier: "StepExecution" });

export type PatchOrchestratorFilter = {
  readonly Key?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const PatchOrchestratorFilter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PatchOrchestratorFilter" });

export type Patch = {
  readonly Id?: string;
  readonly ReleaseDate?: number;
  readonly Title?: string;
  readonly Description?: string;
  readonly ContentUrl?: string;
  readonly Vendor?: string;
  readonly ProductFamily?: string;
  readonly Product?: string;
  readonly Classification?: string;
  readonly MsrcSeverity?: string;
  readonly KbNumber?: string;
  readonly MsrcNumber?: string;
  readonly Language?: string;
  readonly AdvisoryIds?: globalThis.ReadonlyArray<string>;
  readonly BugzillaIds?: globalThis.ReadonlyArray<string>;
  readonly CVEIds?: globalThis.ReadonlyArray<string>;
  readonly Name?: string;
  readonly Epoch?: number;
  readonly Version?: string;
  readonly Release?: string;
  readonly Arch?: string;
  readonly Severity?: string;
  readonly Repository?: string;
};

export const Patch = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  ReleaseDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Title: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  ContentUrl: Schema.optionalKey(Schema.String),
  Vendor: Schema.optionalKey(Schema.String),
  ProductFamily: Schema.optionalKey(Schema.String),
  Product: Schema.optionalKey(Schema.String),
  Classification: Schema.optionalKey(Schema.String),
  MsrcSeverity: Schema.optionalKey(Schema.String),
  KbNumber: Schema.optionalKey(Schema.String),
  MsrcNumber: Schema.optionalKey(Schema.String),
  Language: Schema.optionalKey(Schema.String),
  AdvisoryIds: Schema.optionalKey(Schema.Array(Schema.String)),
  BugzillaIds: Schema.optionalKey(Schema.Array(Schema.String)),
  CVEIds: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Epoch: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Version: Schema.optionalKey(Schema.String),
  Release: Schema.optionalKey(Schema.String),
  Arch: Schema.optionalKey(Schema.String),
  Severity: Schema.optionalKey(Schema.String),
  Repository: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Patch" });

export type DocumentPermissionType = "Share";

export const DocumentPermissionType = Schema.Literal("Share").annotate({
  identifier: "DocumentPermissionType",
});

export type AccountSharingInfo = {
  readonly AccountId?: string;
  readonly SharedDocumentVersion?: string;
};

export const AccountSharingInfo = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[Aa][Ll][Ll]|[0-9]{12}$",
      }),
    ),
  ),
  SharedDocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(8).annotate({
          expected: "a string with at most 8 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|[$]ALL)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|[$]ALL)$",
        }),
      ),
  ),
}).annotate({ identifier: "AccountSharingInfo" });

export type InstanceAssociation = {
  readonly AssociationId?: string;
  readonly InstanceId?: string;
  readonly Content?: string;
  readonly AssociationVersion?: string;
};

export const InstanceAssociation = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
}).annotate({ identifier: "InstanceAssociation" });

export type PatchDeploymentStatus =
  | "APPROVED"
  | "PENDING_APPROVAL"
  | "EXPLICIT_APPROVED"
  | "EXPLICIT_REJECTED";

export const PatchDeploymentStatus = Schema.Literals([
  "APPROVED",
  "PENDING_APPROVAL",
  "EXPLICIT_APPROVED",
  "EXPLICIT_REJECTED",
]).annotate({ identifier: "PatchDeploymentStatus" });

export type PatchStatus = {
  readonly DeploymentStatus?: PatchDeploymentStatus;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApprovalDate?: number;
};

export const PatchStatus = Schema.Struct({
  DeploymentStatus: Schema.optionalKey(PatchDeploymentStatus),
  ComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApprovalDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PatchStatus" });

export type EffectivePatch = {
  readonly Patch?: Patch;
  readonly PatchStatus?: PatchStatus;
};

export const EffectivePatch = Schema.Struct({
  Patch: Schema.optionalKey(Patch),
  PatchStatus: Schema.optionalKey(PatchStatus),
}).annotate({ identifier: "EffectivePatch" });

export type S3OutputUrl = { readonly OutputUrl?: string };

export const S3OutputUrl = Schema.Struct({
  OutputUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3OutputUrl" });

export type InstanceAssociationOutputUrl = {
  readonly S3OutputUrl?: S3OutputUrl;
};

export const InstanceAssociationOutputUrl = Schema.Struct({
  S3OutputUrl: Schema.optionalKey(S3OutputUrl),
}).annotate({ identifier: "InstanceAssociationOutputUrl" });

export type InstanceAssociationStatusInfo = {
  readonly AssociationId?: string;
  readonly Name?: string;
  readonly DocumentVersion?: string;
  readonly AssociationVersion?: string;
  readonly InstanceId?: string;
  readonly ExecutionDate?: number;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly ExecutionSummary?: string;
  readonly ErrorCode?: string;
  readonly OutputUrl?: InstanceAssociationOutputUrl;
  readonly AssociationName?: string;
};

export const InstanceAssociationStatusInfo = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  ExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  DetailedStatus: Schema.optionalKey(Schema.String),
  ExecutionSummary: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ErrorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  OutputUrl: Schema.optionalKey(InstanceAssociationOutputUrl),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "InstanceAssociationStatusInfo" });

export type InstanceInformationFilterKey =
  | "InstanceIds"
  | "AgentVersion"
  | "PingStatus"
  | "PlatformTypes"
  | "ActivationIds"
  | "IamRole"
  | "ResourceType"
  | "AssociationStatus";

export const InstanceInformationFilterKey = Schema.Literals([
  "InstanceIds",
  "AgentVersion",
  "PingStatus",
  "PlatformTypes",
  "ActivationIds",
  "IamRole",
  "ResourceType",
  "AssociationStatus",
]).annotate({ identifier: "InstanceInformationFilterKey" });

export type InstanceInformationFilter = {
  readonly key: InstanceInformationFilterKey;
  readonly valueSet: globalThis.ReadonlyArray<string>;
};

export const InstanceInformationFilter = Schema.Struct({
  key: InstanceInformationFilterKey,
  valueSet: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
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
}).annotate({ identifier: "InstanceInformationFilter" });

export type InstanceInformationStringFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const InstanceInformationStringFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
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
}).annotate({ identifier: "InstanceInformationStringFilter" });

export type PingStatus = "Online" | "ConnectionLost" | "Inactive";

export const PingStatus = Schema.Literals([
  "Online",
  "ConnectionLost",
  "Inactive",
]).annotate({ identifier: "PingStatus" });

export type ResourceType = "ManagedInstance" | "EC2Instance";

export const ResourceType = Schema.Literals([
  "ManagedInstance",
  "EC2Instance",
]).annotate({ identifier: "ResourceType" });

export type InstanceAssociationStatusAggregatedCount = {
  readonly [x: string]: number;
};

export const InstanceAssociationStatusAggregatedCount = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "InstanceAssociationStatusAggregatedCount",
  }),
);

export type InstanceAggregatedAssociationOverview = {
  readonly DetailedStatus?: string;
  readonly InstanceAssociationStatusAggregatedCount?: InstanceAssociationStatusAggregatedCount;
};

export const InstanceAggregatedAssociationOverview = Schema.Struct({
  DetailedStatus: Schema.optionalKey(Schema.String),
  InstanceAssociationStatusAggregatedCount: Schema.optionalKey(
    InstanceAssociationStatusAggregatedCount,
  ),
}).annotate({ identifier: "InstanceAggregatedAssociationOverview" });

export type SourceType =
  | "AWS::EC2::Instance"
  | "AWS::IoT::Thing"
  | "AWS::SSM::ManagedInstance"
  | "Microsoft.Compute/virtualMachines";

export const SourceType = Schema.Literals([
  "AWS::EC2::Instance",
  "AWS::IoT::Thing",
  "AWS::SSM::ManagedInstance",
  "Microsoft.Compute/virtualMachines",
]).annotate({ identifier: "SourceType" });

export type InstanceInformation = {
  readonly InstanceId?: string;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: number;
  readonly AgentVersion?: string;
  readonly IsLatestVersion?: boolean;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: string;
  readonly PlatformVersion?: string;
  readonly ActivationId?: string;
  readonly IamRole?: string;
  readonly RegistrationDate?: number;
  readonly ResourceType?: ResourceType;
  readonly Name?: string;
  readonly IPAddress?: string;
  readonly ComputerName?: string;
  readonly AssociationStatus?: string;
  readonly LastAssociationExecutionDate?: number;
  readonly LastSuccessfulAssociationExecutionDate?: number;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: string;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: string;
};

export const InstanceInformation = Schema.Struct({
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  PingStatus: Schema.optionalKey(PingStatus),
  LastPingDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AgentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$",
      }),
    ),
  ),
  IsLatestVersion: Schema.optionalKey(Schema.Boolean),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(Schema.String),
  PlatformVersion: Schema.optionalKey(Schema.String),
  ActivationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  IamRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  RegistrationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceType: Schema.optionalKey(ResourceType),
  Name: Schema.optionalKey(Schema.String),
  IPAddress: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(46).annotate({
          expected: "a string with at most 46 code points",
        }),
      ),
  ),
  ComputerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  AssociationStatus: Schema.optionalKey(Schema.String),
  LastAssociationExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastSuccessfulAssociationExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AssociationOverview: Schema.optionalKey(
    InstanceAggregatedAssociationOverview,
  ),
  SourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:_-]*$",
        }),
      ),
  ),
  SourceType: Schema.optionalKey(SourceType),
  SourceLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,128}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,128}$",
        }),
      ),
  ),
}).annotate({ identifier: "InstanceInformation" });

export type PatchOperationType = "Scan" | "Install";

export const PatchOperationType = Schema.Literals(["Scan", "Install"]).annotate(
  { identifier: "PatchOperationType" },
);

export type RebootOption = "RebootIfNeeded" | "NoReboot";

export const RebootOption = Schema.Literals([
  "RebootIfNeeded",
  "NoReboot",
]).annotate({ identifier: "RebootOption" });

export type InstancePatchState = {
  readonly InstanceId: string;
  readonly PatchGroup: string;
  readonly BaselineId: string;
  readonly SnapshotId?: string;
  readonly InstallOverrideList?: string;
  readonly OwnerInformation?: string;
  readonly InstalledCount?: number;
  readonly InstalledOtherCount?: number;
  readonly InstalledPendingRebootCount?: number;
  readonly InstalledRejectedCount?: number;
  readonly MissingCount?: number;
  readonly FailedCount?: number;
  readonly UnreportedNotApplicableCount?: number;
  readonly NotApplicableCount?: number;
  readonly AvailableSecurityUpdateCount?: number;
  readonly OperationStartTime: number;
  readonly OperationEndTime: number;
  readonly Operation: PatchOperationType;
  readonly LastNoRebootInstallOperationTime?: number;
  readonly RebootOption?: RebootOption;
  readonly CriticalNonCompliantCount?: number;
  readonly SecurityNonCompliantCount?: number;
  readonly OtherNonCompliantCount?: number;
};

export const InstancePatchState = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  InstallOverrideList: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^https:\\/\\/.+$|^s3:\\/\\/([^/]+)\\/(.*?([^/]+))$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^https:\\/\\/.+$|^s3:\\/\\/([^/]+)\\/(.*?([^/]+))$",
        }),
      ),
  ),
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  InstalledCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstalledOtherCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstalledPendingRebootCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstalledRejectedCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  MissingCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  UnreportedNotApplicableCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NotApplicableCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  AvailableSecurityUpdateCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  OperationStartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  OperationEndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Operation: PatchOperationType,
  LastNoRebootInstallOperationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RebootOption: Schema.optionalKey(RebootOption),
  CriticalNonCompliantCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SecurityNonCompliantCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  OtherNonCompliantCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "InstancePatchState" });

export type InstancePatchStateOperatorType =
  | "Equal"
  | "NotEqual"
  | "LessThan"
  | "GreaterThan";

export const InstancePatchStateOperatorType = Schema.Literals([
  "Equal",
  "NotEqual",
  "LessThan",
  "GreaterThan",
]).annotate({ identifier: "InstancePatchStateOperatorType" });

export type InstancePatchStateFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type: InstancePatchStateOperatorType;
};

export const InstancePatchStateFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
  ),
  Values: Schema.Array(Schema.String)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  Type: InstancePatchStateOperatorType,
}).annotate({ identifier: "InstancePatchStateFilter" });

export type PatchComplianceDataState =
  | "INSTALLED"
  | "INSTALLED_OTHER"
  | "INSTALLED_PENDING_REBOOT"
  | "INSTALLED_REJECTED"
  | "MISSING"
  | "NOT_APPLICABLE"
  | "FAILED"
  | "AVAILABLE_SECURITY_UPDATE";

export const PatchComplianceDataState = Schema.Literals([
  "INSTALLED",
  "INSTALLED_OTHER",
  "INSTALLED_PENDING_REBOOT",
  "INSTALLED_REJECTED",
  "MISSING",
  "NOT_APPLICABLE",
  "FAILED",
  "AVAILABLE_SECURITY_UPDATE",
]).annotate({ identifier: "PatchComplianceDataState" });

export type PatchComplianceData = {
  readonly Title: string;
  readonly KBId: string;
  readonly Classification: string;
  readonly Severity: string;
  readonly State: PatchComplianceDataState;
  readonly InstalledTime: number;
  readonly CVEIds?: string;
};

export const PatchComplianceData = Schema.Struct({
  Title: Schema.String,
  KBId: Schema.String,
  Classification: Schema.String,
  Severity: Schema.String,
  State: PatchComplianceDataState,
  InstalledTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  CVEIds: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PatchComplianceData" });

export type InstancePropertyFilterKey =
  | "InstanceIds"
  | "AgentVersion"
  | "PingStatus"
  | "PlatformTypes"
  | "DocumentName"
  | "ActivationIds"
  | "IamRole"
  | "ResourceType"
  | "AssociationStatus";

export const InstancePropertyFilterKey = Schema.Literals([
  "InstanceIds",
  "AgentVersion",
  "PingStatus",
  "PlatformTypes",
  "DocumentName",
  "ActivationIds",
  "IamRole",
  "ResourceType",
  "AssociationStatus",
]).annotate({ identifier: "InstancePropertyFilterKey" });

export type InstancePropertyFilter = {
  readonly key: InstancePropertyFilterKey;
  readonly valueSet: globalThis.ReadonlyArray<string>;
};

export const InstancePropertyFilter = Schema.Struct({
  key: InstancePropertyFilterKey,
  valueSet: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,100000}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,100000}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
}).annotate({ identifier: "InstancePropertyFilter" });

export type InstancePropertyFilterOperator =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan";

export const InstancePropertyFilterOperator = Schema.Literals([
  "Equal",
  "NotEqual",
  "BeginWith",
  "LessThan",
  "GreaterThan",
]).annotate({ identifier: "InstancePropertyFilterOperator" });

export type InstancePropertyStringFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator?: InstancePropertyFilterOperator;
};

export const InstancePropertyStringFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100000).annotate({
        expected: "a string with at most 100000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.{1,100000}$", "u")).annotate({
        expected: "a string matching the RegExp ^.{1,100000}$",
      }),
    ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,100000}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,100000}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
  Operator: Schema.optionalKey(InstancePropertyFilterOperator),
}).annotate({ identifier: "InstancePropertyStringFilter" });

export type InstanceProperty = {
  readonly Name?: string;
  readonly InstanceId?: string;
  readonly InstanceType?: string;
  readonly InstanceRole?: string;
  readonly KeyName?: string;
  readonly InstanceState?: string;
  readonly Architecture?: string;
  readonly IPAddress?: string;
  readonly LaunchTime?: number;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: number;
  readonly AgentVersion?: string;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: string;
  readonly PlatformVersion?: string;
  readonly ActivationId?: string;
  readonly IamRole?: string;
  readonly RegistrationDate?: number;
  readonly ResourceType?: string;
  readonly ComputerName?: string;
  readonly AssociationStatus?: string;
  readonly LastAssociationExecutionDate?: number;
  readonly LastSuccessfulAssociationExecutionDate?: number;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: string;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: string;
  readonly AvailabilityZone?: string;
};

export const InstanceProperty = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  InstanceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  KeyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  InstanceState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  Architecture: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  IPAddress: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(46).annotate({
          expected: "a string with at most 46 code points",
        }),
      ),
  ),
  LaunchTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PingStatus: Schema.optionalKey(PingStatus),
  LastPingDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AgentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$",
      }),
    ),
  ),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  PlatformVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  ActivationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  IamRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  RegistrationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceType: Schema.optionalKey(Schema.String),
  ComputerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  AssociationStatus: Schema.optionalKey(Schema.String),
  LastAssociationExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastSuccessfulAssociationExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AssociationOverview: Schema.optionalKey(
    InstanceAggregatedAssociationOverview,
  ),
  SourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:_-]*$",
        }),
      ),
  ),
  SourceType: Schema.optionalKey(SourceType),
  SourceLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,128}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,128}$",
        }),
      ),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
}).annotate({ identifier: "InstanceProperty" });

export type InventoryDeletionStatus = "InProgress" | "Complete";

export const InventoryDeletionStatus = Schema.Literals([
  "InProgress",
  "Complete",
]).annotate({ identifier: "InventoryDeletionStatus" });

export type InventoryDeletionStatusItem = {
  readonly DeletionId?: string;
  readonly TypeName?: string;
  readonly DeletionStartTime?: number;
  readonly LastStatus?: InventoryDeletionStatus;
  readonly LastStatusMessage?: string;
  readonly DeletionSummary?: InventoryDeletionSummary;
  readonly LastStatusUpdateTime?: number;
};

export const InventoryDeletionStatusItem = Schema.Struct({
  DeletionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  DeletionStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastStatus: Schema.optionalKey(InventoryDeletionStatus),
  LastStatusMessage: Schema.optionalKey(Schema.String),
  DeletionSummary: Schema.optionalKey(InventoryDeletionSummary),
  LastStatusUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "InventoryDeletionStatusItem" });

export type MaintenanceWindowFilter = {
  readonly Key?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const MaintenanceWindowFilter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "MaintenanceWindowFilter" });

export type MaintenanceWindowTaskType =
  | "RUN_COMMAND"
  | "AUTOMATION"
  | "STEP_FUNCTIONS"
  | "LAMBDA";

export const MaintenanceWindowTaskType = Schema.Literals([
  "RUN_COMMAND",
  "AUTOMATION",
  "STEP_FUNCTIONS",
  "LAMBDA",
]).annotate({ identifier: "MaintenanceWindowTaskType" });

export type MaintenanceWindowExecutionStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "SUCCESS"
  | "FAILED"
  | "TIMED_OUT"
  | "CANCELLING"
  | "CANCELLED"
  | "SKIPPED_OVERLAPPING";

export const MaintenanceWindowExecutionStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "SUCCESS",
  "FAILED",
  "TIMED_OUT",
  "CANCELLING",
  "CANCELLED",
  "SKIPPED_OVERLAPPING",
]).annotate({ identifier: "MaintenanceWindowExecutionStatus" });

export type MaintenanceWindowExecutionTaskInvocationIdentity = {
  readonly WindowExecutionId?: string;
  readonly TaskExecutionId?: string;
  readonly InvocationId?: string;
  readonly ExecutionId?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly OwnerInformation?: string;
  readonly WindowTargetId?: string;
};

export const MaintenanceWindowExecutionTaskInvocationIdentity = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  InvocationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  ExecutionId: Schema.optionalKey(Schema.String),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  Parameters: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
}).annotate({ identifier: "MaintenanceWindowExecutionTaskInvocationIdentity" });

export type MaintenanceWindowExecutionTaskIdentity = {
  readonly WindowExecutionId?: string;
  readonly TaskExecutionId?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly TaskArn?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowExecutionTaskIdentity = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "MaintenanceWindowExecutionTaskIdentity" });

export type MaintenanceWindowExecution = {
  readonly WindowId?: string;
  readonly WindowExecutionId?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const MaintenanceWindowExecution = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "MaintenanceWindowExecution" });

export type MaintenanceWindowResourceType = "INSTANCE" | "RESOURCE_GROUP";

export const MaintenanceWindowResourceType = Schema.Literals([
  "INSTANCE",
  "RESOURCE_GROUP",
]).annotate({ identifier: "MaintenanceWindowResourceType" });

export type ScheduledWindowExecution = {
  readonly WindowId?: string;
  readonly Name?: string;
  readonly ExecutionTime?: string;
};

export const ScheduledWindowExecution = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  ExecutionTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScheduledWindowExecution" });

export type MaintenanceWindowTarget = {
  readonly WindowId?: string;
  readonly WindowTargetId?: string;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: string;
  readonly Name?: string;
  readonly Description?: string;
};

export const MaintenanceWindowTarget = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  ResourceType: Schema.optionalKey(MaintenanceWindowResourceType),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
}).annotate({ identifier: "MaintenanceWindowTarget" });

export type MaintenanceWindowTaskParameterValueExpression = {
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const MaintenanceWindowTaskParameterValueExpression = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
    ).annotate({ format: "password" }),
  ),
}).annotate({
  format: "password",
  identifier: "MaintenanceWindowTaskParameterValueExpression",
});

export type MaintenanceWindowTaskParameters = {
  readonly [x: string]: MaintenanceWindowTaskParameterValueExpression;
};

export const MaintenanceWindowTaskParameters = Schema.Record(
  Schema.String,
  MaintenanceWindowTaskParameterValueExpression,
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "MaintenanceWindowTaskParameters",
    }),
  );

export type LoggingInfo = {
  readonly S3BucketName: string;
  readonly S3KeyPrefix?: string;
  readonly S3Region: string;
};

export const LoggingInfo = Schema.Struct({
  S3BucketName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  S3Region: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
  ),
}).annotate({ identifier: "LoggingInfo" });

export type MaintenanceWindowTaskCutoffBehavior =
  | "CONTINUE_TASK"
  | "CANCEL_TASK";

export const MaintenanceWindowTaskCutoffBehavior = Schema.Literals([
  "CONTINUE_TASK",
  "CANCEL_TASK",
]).annotate({ identifier: "MaintenanceWindowTaskCutoffBehavior" });

export type MaintenanceWindowTask = {
  readonly WindowId?: string;
  readonly WindowTaskId?: string;
  readonly TaskArn?: string;
  readonly Type?: MaintenanceWindowTaskType;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly Priority?: number;
  readonly LoggingInfo?: LoggingInfo;
  readonly ServiceRoleArn?: string;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const MaintenanceWindowTask = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  Type: Schema.optionalKey(MaintenanceWindowTaskType),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
}).annotate({ identifier: "MaintenanceWindowTask" });

export type MaintenanceWindowIdentity = {
  readonly WindowId?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly Enabled?: boolean;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly Schedule?: string;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly EndDate?: string;
  readonly StartDate?: string;
  readonly NextExecutionTime?: string;
};

export const MaintenanceWindowIdentity = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  Cutoff: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  Schedule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ScheduleTimezone: Schema.optionalKey(Schema.String),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  EndDate: Schema.optionalKey(Schema.String),
  StartDate: Schema.optionalKey(Schema.String),
  NextExecutionTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaintenanceWindowIdentity" });

export type MaintenanceWindowIdentityForTarget = {
  readonly WindowId?: string;
  readonly Name?: string;
};

export const MaintenanceWindowIdentityForTarget = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
}).annotate({ identifier: "MaintenanceWindowIdentityForTarget" });

export type OpsItemFilterKey =
  | "Status"
  | "CreatedBy"
  | "Source"
  | "Priority"
  | "Title"
  | "OpsItemId"
  | "CreatedTime"
  | "LastModifiedTime"
  | "ActualStartTime"
  | "ActualEndTime"
  | "PlannedStartTime"
  | "PlannedEndTime"
  | "OperationalData"
  | "OperationalDataKey"
  | "OperationalDataValue"
  | "ResourceId"
  | "AutomationId"
  | "Category"
  | "Severity"
  | "OpsItemType"
  | "AccessRequestByRequesterArn"
  | "AccessRequestByRequesterId"
  | "AccessRequestByApproverArn"
  | "AccessRequestByApproverId"
  | "AccessRequestBySourceAccountId"
  | "AccessRequestBySourceOpsItemId"
  | "AccessRequestBySourceRegion"
  | "AccessRequestByIsReplica"
  | "AccessRequestByTargetResourceId"
  | "ChangeRequestByRequesterArn"
  | "ChangeRequestByRequesterName"
  | "ChangeRequestByApproverArn"
  | "ChangeRequestByApproverName"
  | "ChangeRequestByTemplate"
  | "ChangeRequestByTargetsResourceGroup"
  | "InsightByType"
  | "AccountId";

export const OpsItemFilterKey = Schema.Literals([
  "Status",
  "CreatedBy",
  "Source",
  "Priority",
  "Title",
  "OpsItemId",
  "CreatedTime",
  "LastModifiedTime",
  "ActualStartTime",
  "ActualEndTime",
  "PlannedStartTime",
  "PlannedEndTime",
  "OperationalData",
  "OperationalDataKey",
  "OperationalDataValue",
  "ResourceId",
  "AutomationId",
  "Category",
  "Severity",
  "OpsItemType",
  "AccessRequestByRequesterArn",
  "AccessRequestByRequesterId",
  "AccessRequestByApproverArn",
  "AccessRequestByApproverId",
  "AccessRequestBySourceAccountId",
  "AccessRequestBySourceOpsItemId",
  "AccessRequestBySourceRegion",
  "AccessRequestByIsReplica",
  "AccessRequestByTargetResourceId",
  "ChangeRequestByRequesterArn",
  "ChangeRequestByRequesterName",
  "ChangeRequestByApproverArn",
  "ChangeRequestByApproverName",
  "ChangeRequestByTemplate",
  "ChangeRequestByTargetsResourceGroup",
  "InsightByType",
  "AccountId",
]).annotate({ identifier: "OpsItemFilterKey" });

export type OpsItemFilterOperator =
  | "Equal"
  | "Contains"
  | "GreaterThan"
  | "LessThan";

export const OpsItemFilterOperator = Schema.Literals([
  "Equal",
  "Contains",
  "GreaterThan",
  "LessThan",
]).annotate({ identifier: "OpsItemFilterOperator" });

export type OpsItemFilter = {
  readonly Key: OpsItemFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator: OpsItemFilterOperator;
};

export const OpsItemFilter = Schema.Struct({
  Key: OpsItemFilterKey,
  Values: Schema.Array(Schema.String),
  Operator: OpsItemFilterOperator,
}).annotate({ identifier: "OpsItemFilter" });

export type OpsItemStatus =
  | "Open"
  | "InProgress"
  | "Resolved"
  | "Pending"
  | "TimedOut"
  | "Cancelling"
  | "Cancelled"
  | "Failed"
  | "CompletedWithSuccess"
  | "CompletedWithFailure"
  | "Scheduled"
  | "RunbookInProgress"
  | "PendingChangeCalendarOverride"
  | "ChangeCalendarOverrideApproved"
  | "ChangeCalendarOverrideRejected"
  | "PendingApproval"
  | "Approved"
  | "Revoked"
  | "Rejected"
  | "Closed";

export const OpsItemStatus = Schema.Literals([
  "Open",
  "InProgress",
  "Resolved",
  "Pending",
  "TimedOut",
  "Cancelling",
  "Cancelled",
  "Failed",
  "CompletedWithSuccess",
  "CompletedWithFailure",
  "Scheduled",
  "RunbookInProgress",
  "PendingChangeCalendarOverride",
  "ChangeCalendarOverrideApproved",
  "ChangeCalendarOverrideRejected",
  "PendingApproval",
  "Approved",
  "Revoked",
  "Rejected",
  "Closed",
]).annotate({ identifier: "OpsItemStatus" });

export type OpsItemSummary = {
  readonly CreatedBy?: string;
  readonly CreatedTime?: number;
  readonly LastModifiedBy?: string;
  readonly LastModifiedTime?: number;
  readonly Priority?: number;
  readonly Source?: string;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: string;
  readonly Title?: string;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: string;
  readonly Severity?: string;
  readonly OpsItemType?: string;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
};

export const OpsItemSummary = Schema.Struct({
  CreatedBy: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedBy: Schema.optionalKey(Schema.String),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Status: Schema.optionalKey(OpsItemStatus),
  OpsItemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Severity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  OpsItemType: Schema.optionalKey(Schema.String),
  ActualStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActualEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OpsItemSummary" });

export type ParametersFilterKey = "Name" | "Type" | "KeyId";

export const ParametersFilterKey = Schema.Literals([
  "Name",
  "Type",
  "KeyId",
]).annotate({ identifier: "ParametersFilterKey" });

export type ParametersFilter = {
  readonly Key: ParametersFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const ParametersFilter = Schema.Struct({
  Key: ParametersFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
}).annotate({ identifier: "ParametersFilter" });

export type ParameterStringFilter = {
  readonly Key: string;
  readonly Option?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const ParameterStringFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(132).annotate({
        expected: "a string with at most 132 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType)$",
      }),
    ),
  Option: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "ParameterStringFilter" });

export type ParameterType = "String" | "StringList" | "SecureString";

export const ParameterType = Schema.Literals([
  "String",
  "StringList",
  "SecureString",
]).annotate({ identifier: "ParameterType" });

export type ParameterTier = "Standard" | "Advanced" | "Intelligent-Tiering";

export const ParameterTier = Schema.Literals([
  "Standard",
  "Advanced",
  "Intelligent-Tiering",
]).annotate({ identifier: "ParameterTier" });

export type ParameterInlinePolicy = {
  readonly PolicyText?: string;
  readonly PolicyType?: string;
  readonly PolicyStatus?: string;
};

export const ParameterInlinePolicy = Schema.Struct({
  PolicyText: Schema.optionalKey(Schema.String),
  PolicyType: Schema.optionalKey(Schema.String),
  PolicyStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ParameterInlinePolicy" });

export type ParameterMetadata = {
  readonly Name?: string;
  readonly ARN?: string;
  readonly Type?: ParameterType;
  readonly KeyId?: string;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly Description?: string;
  readonly AllowedPattern?: string;
  readonly Version?: number;
  readonly Tier?: ParameterTier;
  readonly Policies?: globalThis.ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: string;
};

export const ParameterMetadata = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ARN: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-zA-Z0-9:/_-]+)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-zA-Z0-9:/_-]+)$",
        }),
      ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  AllowedPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Tier: Schema.optionalKey(ParameterTier),
  Policies: Schema.optionalKey(Schema.Array(ParameterInlinePolicy)),
  DataType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ParameterMetadata" });

export type PatchBaselineIdentity = {
  readonly BaselineId?: string;
  readonly BaselineName?: string;
  readonly OperatingSystem?: OperatingSystem;
  readonly BaselineDescription?: string;
  readonly DefaultBaseline?: boolean;
};

export const PatchBaselineIdentity = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  BaselineName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  BaselineDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DefaultBaseline: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "PatchBaselineIdentity" });

export type PatchGroupPatchBaselineMapping = {
  readonly PatchGroup?: string;
  readonly BaselineIdentity?: PatchBaselineIdentity;
};

export const PatchGroupPatchBaselineMapping = Schema.Struct({
  PatchGroup: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  BaselineIdentity: Schema.optionalKey(PatchBaselineIdentity),
}).annotate({ identifier: "PatchGroupPatchBaselineMapping" });

export type PatchProperty =
  | "PRODUCT"
  | "PRODUCT_FAMILY"
  | "CLASSIFICATION"
  | "MSRC_SEVERITY"
  | "PRIORITY"
  | "SEVERITY";

export const PatchProperty = Schema.Literals([
  "PRODUCT",
  "PRODUCT_FAMILY",
  "CLASSIFICATION",
  "MSRC_SEVERITY",
  "PRIORITY",
  "SEVERITY",
]).annotate({ identifier: "PatchProperty" });

export type PatchSet = "OS" | "APPLICATION";

export const PatchSet = Schema.Literals(["OS", "APPLICATION"]).annotate({
  identifier: "PatchSet",
});

export type PatchPropertyEntry = { readonly [x: string]: string };

export const PatchPropertyEntry = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "PatchPropertyEntry",
  }),
);

export type SessionState = "Active" | "History";

export const SessionState = Schema.Literals(["Active", "History"]).annotate({
  identifier: "SessionState",
});

export type SessionFilterKey =
  | "InvokedAfter"
  | "InvokedBefore"
  | "Target"
  | "Owner"
  | "Status"
  | "SessionId"
  | "AccessType";

export const SessionFilterKey = Schema.Literals([
  "InvokedAfter",
  "InvokedBefore",
  "Target",
  "Owner",
  "Status",
  "SessionId",
  "AccessType",
]).annotate({ identifier: "SessionFilterKey" });

export type SessionFilter = {
  readonly key: SessionFilterKey;
  readonly value: string;
};

export const SessionFilter = Schema.Struct({
  key: SessionFilterKey,
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
  ),
}).annotate({ identifier: "SessionFilter" });

export type SessionStatus =
  | "Connected"
  | "Connecting"
  | "Disconnected"
  | "Terminated"
  | "Terminating"
  | "Failed";

export const SessionStatus = Schema.Literals([
  "Connected",
  "Connecting",
  "Disconnected",
  "Terminated",
  "Terminating",
  "Failed",
]).annotate({ identifier: "SessionStatus" });

export type SessionManagerOutputUrl = {
  readonly S3OutputUrl?: string;
  readonly CloudWatchOutputUrl?: string;
};

export const SessionManagerOutputUrl = Schema.Struct({
  S3OutputUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2083).annotate({
        expected: "a string with at most 2083 code points",
      }),
    ),
  ),
  CloudWatchOutputUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2083).annotate({
        expected: "a string with at most 2083 code points",
      }),
    ),
  ),
}).annotate({ identifier: "SessionManagerOutputUrl" });

export type AccessType = "Standard" | "JustInTime";

export const AccessType = Schema.Literals(["Standard", "JustInTime"]).annotate({
  identifier: "AccessType",
});

export type Session = {
  readonly SessionId?: string;
  readonly Target?: string;
  readonly Status?: SessionStatus;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly DocumentName?: string;
  readonly Owner?: string;
  readonly Reason?: string;
  readonly Details?: string;
  readonly OutputUrl?: SessionManagerOutputUrl;
  readonly MaxSessionDuration?: string;
  readonly AccessType?: AccessType;
};

export const Session = Schema.Struct({
  SessionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(96).annotate({
        expected: "a string with at most 96 code points",
      }),
    ),
  ),
  Target: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(400).annotate({
        expected: "a string with at most 400 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(SessionStatus),
  StartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  Owner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Reason: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,256}$",
        }),
      ),
  ),
  Details: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  OutputUrl: Schema.optionalKey(SessionManagerOutputUrl),
  MaxSessionDuration: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4).annotate({
          expected: "a string with at most 4 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$",
        }),
      ),
  ),
  AccessType: Schema.optionalKey(AccessType),
}).annotate({ identifier: "Session" });

export type Credentials = {
  readonly AccessKeyId: string;
  readonly SecretAccessKey: string;
  readonly SessionToken: string;
  readonly ExpirationTime: number;
};

export const Credentials = Schema.Struct({
  AccessKeyId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\w{16,128}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\w{16,128}$",
    }),
  ),
  SecretAccessKey: Schema.String.annotate({ format: "password" }),
  SessionToken: Schema.String.annotate({ format: "password" }),
  ExpirationTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "Credentials" });

export type AccessRequestStatus =
  | "Approved"
  | "Rejected"
  | "Revoked"
  | "Expired"
  | "Pending";

export const AccessRequestStatus = Schema.Literals([
  "Approved",
  "Rejected",
  "Revoked",
  "Expired",
  "Pending",
]).annotate({ identifier: "AccessRequestStatus" });

export type ProgressCounters = {
  readonly TotalSteps?: number;
  readonly SuccessSteps?: number;
  readonly FailedSteps?: number;
  readonly CancelledSteps?: number;
  readonly TimedOutSteps?: number;
};

export const ProgressCounters = Schema.Struct({
  TotalSteps: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SuccessSteps: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedSteps: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CancelledSteps: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TimedOutSteps: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ProgressCounters" });

export type AutomationExecution = {
  readonly AutomationExecutionId?: string;
  readonly DocumentName?: string;
  readonly DocumentVersion?: string;
  readonly ExecutionStartTime?: number;
  readonly ExecutionEndTime?: number;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly StepExecutions?: globalThis.ReadonlyArray<StepExecution>;
  readonly StepExecutionsTruncated?: boolean;
  readonly Parameters?: AutomationParameterMap;
  readonly Outputs?: AutomationParameterMap;
  readonly FailureMessage?: string;
  readonly WarningMessage?: string;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: string;
  readonly ExecutedBy?: string;
  readonly CurrentStepName?: string;
  readonly CurrentAction?: string;
  readonly TargetParameterName?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly Target?: string;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ProgressCounters?: ProgressCounters;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: string;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: number;
  readonly Runbooks?: globalThis.ReadonlyArray<Runbook>;
  readonly OpsItemId?: string;
  readonly AssociationId?: string;
  readonly ChangeRequestName?: string;
  readonly Variables?: AutomationParameterMap;
};

export const AutomationExecution = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  ExecutionStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExecutionEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AutomationExecutionStatus: Schema.optionalKey(AutomationExecutionStatus),
  StepExecutions: Schema.optionalKey(Schema.Array(StepExecution)),
  StepExecutionsTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  Outputs: Schema.optionalKey(AutomationParameterMap),
  FailureMessage: Schema.optionalKey(Schema.String),
  WarningMessage: Schema.optionalKey(Schema.String),
  Mode: Schema.optionalKey(ExecutionMode),
  ParentAutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  ExecutedBy: Schema.optionalKey(Schema.String),
  CurrentStepName: Schema.optionalKey(Schema.String),
  CurrentAction: Schema.optionalKey(Schema.String),
  TargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  ResolvedTargets: Schema.optionalKey(ResolvedTargets),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  Target: Schema.optionalKey(Schema.String),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ProgressCounters: Schema.optionalKey(ProgressCounters),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  TargetLocationsURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      }),
    ),
  ),
  AutomationSubtype: Schema.optionalKey(AutomationSubtype),
  ScheduledTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Runbooks: Schema.optionalKey(
    Schema.Array(Runbook)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  OpsItemId: Schema.optionalKey(Schema.String),
  AssociationId: Schema.optionalKey(Schema.String),
  ChangeRequestName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Variables: Schema.optionalKey(AutomationParameterMap),
}).annotate({ identifier: "AutomationExecution" });

export type CalendarState = "OPEN" | "CLOSED";

export const CalendarState = Schema.Literals(["OPEN", "CLOSED"]).annotate({
  identifier: "CalendarState",
});

export type CommandInvocationStatus =
  | "Pending"
  | "InProgress"
  | "Delayed"
  | "Success"
  | "Cancelled"
  | "TimedOut"
  | "Failed"
  | "Cancelling";

export const CommandInvocationStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Delayed",
  "Success",
  "Cancelled",
  "TimedOut",
  "Failed",
  "Cancelling",
]).annotate({ identifier: "CommandInvocationStatus" });

export type CloudWatchOutputConfig = {
  readonly CloudWatchLogGroupName?: string;
  readonly CloudWatchOutputEnabled?: boolean;
};

export const CloudWatchOutputConfig = Schema.Struct({
  CloudWatchLogGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  CloudWatchOutputEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "CloudWatchOutputConfig" });

export type ConnectionStatus = "connected" | "notconnected";

export const ConnectionStatus = Schema.Literals([
  "connected",
  "notconnected",
]).annotate({ identifier: "ConnectionStatus" });

export type BaselineOverride = {
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly RejectedPatches?: globalThis.ReadonlyArray<string>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const BaselineOverride = Schema.Struct({
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(PatchAction),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    PatchComplianceStatus,
  ),
}).annotate({ identifier: "BaselineOverride" });

export type AttachmentHashType = "Sha256";

export const AttachmentHashType = Schema.Literal("Sha256").annotate({
  identifier: "AttachmentHashType",
});

export type AttachmentContent = {
  readonly Name?: string;
  readonly Size?: number;
  readonly Hash?: string;
  readonly HashType?: AttachmentHashType;
  readonly Url?: string;
};

export const AttachmentContent = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Hash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  HashType: Schema.optionalKey(AttachmentHashType),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AttachmentContent" });

export type ExecutionPreviewStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "Failed";

export const ExecutionPreviewStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Success",
  "Failed",
]).annotate({ identifier: "ExecutionPreviewStatus" });

export type StepPreviewMap = { readonly [x: string]: number };

export const StepPreviewMap = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.Literals(["Mutating", "NonMutating", "Undetermined"]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "StepPreviewMap",
  }),
);

export type TargetPreview = {
  readonly Count?: number;
  readonly TargetType?: string;
};

export const TargetPreview = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TargetType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TargetPreview" });

export type AutomationExecutionPreview = {
  readonly StepPreviews?: StepPreviewMap;
  readonly Regions?: globalThis.ReadonlyArray<string>;
  readonly TargetPreviews?: globalThis.ReadonlyArray<TargetPreview>;
  readonly TotalAccounts?: number;
};

export const AutomationExecutionPreview = Schema.Struct({
  StepPreviews: Schema.optionalKey(StepPreviewMap),
  Regions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  TargetPreviews: Schema.optionalKey(
    Schema.Array(TargetPreview)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  TotalAccounts: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AutomationExecutionPreview" });

export type ExecutionPreview = {
  readonly Automation: AutomationExecutionPreview;
};

export const ExecutionPreview = Schema.Union(
  [
    Schema.Struct({ Automation: AutomationExecutionPreview }).annotate({
      title: "Automation",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ExecutionPreview" });

export type InventoryQueryOperatorType =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan"
  | "Exists";

export const InventoryQueryOperatorType = Schema.Literals([
  "Equal",
  "NotEqual",
  "BeginWith",
  "LessThan",
  "GreaterThan",
  "Exists",
]).annotate({ identifier: "InventoryQueryOperatorType" });

export type InventoryFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type?: InventoryQueryOperatorType;
};

export const InventoryFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
  ),
  Values: Schema.Array(Schema.String)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
  Type: Schema.optionalKey(InventoryQueryOperatorType),
}).annotate({ identifier: "InventoryFilter" });

export type InventoryGroup = {
  readonly Name: string;
  readonly Filters: globalThis.ReadonlyArray<InventoryFilter>;
};

export const InventoryGroup = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
  ),
  Filters: Schema.Array(InventoryFilter)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "InventoryGroup" });

export type InventoryAggregator = {
  readonly Expression?: string;
  readonly Aggregators?: globalThis.ReadonlyArray<InventoryAggregator>;
  readonly Groups?: globalThis.ReadonlyArray<InventoryGroup>;
};

export const InventoryAggregator = Schema.Struct({
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  Aggregators: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<InventoryAggregator> => InventoryAggregator,
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(InventoryGroup)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(15).annotate({
          expected: "a value with a length of at most 15",
        }),
      ),
  ),
}).annotate({ identifier: "InventoryAggregator" });

export type ResultAttribute = { readonly TypeName: string };

export const ResultAttribute = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
}).annotate({ identifier: "ResultAttribute" });

export type InventoryItemEntry = { readonly [x: string]: string };

export const InventoryItemEntry = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "InventoryItemEntry",
    }),
  );

export type InventoryResultItem = {
  readonly TypeName: string;
  readonly SchemaVersion: string;
  readonly CaptureTime?: string;
  readonly ContentHash?: string;
  readonly Content: globalThis.ReadonlyArray<InventoryItemEntry>;
};

export const InventoryResultItem = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
  SchemaVersion: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
    }),
  ),
  CaptureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      }),
    ),
  ),
  ContentHash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Content: Schema.Array(InventoryItemEntry)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
}).annotate({ identifier: "InventoryResultItem" });

export type InventoryResultItemMap = {
  readonly [x: string]: InventoryResultItem;
};

export const InventoryResultItemMap = Schema.Record(
  Schema.String,
  InventoryResultItem,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "InventoryResultItemMap",
  }),
);

export type InventoryResultEntity = {
  readonly Id?: string;
  readonly Data?: InventoryResultItemMap;
};

export const InventoryResultEntity = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(InventoryResultItemMap),
}).annotate({ identifier: "InventoryResultEntity" });

export type InventoryAttributeDataType = "string" | "number";

export const InventoryAttributeDataType = Schema.Literals([
  "string",
  "number",
]).annotate({ identifier: "InventoryAttributeDataType" });

export type InventoryItemAttribute = {
  readonly Name: string;
  readonly DataType: InventoryAttributeDataType;
};

export const InventoryItemAttribute = Schema.Struct({
  Name: Schema.String,
  DataType: InventoryAttributeDataType,
}).annotate({ identifier: "InventoryItemAttribute" });

export type InventoryItemSchema = {
  readonly TypeName: string;
  readonly Version?: string;
  readonly Attributes: globalThis.ReadonlyArray<InventoryItemAttribute>;
  readonly DisplayName?: string;
};

export const InventoryItemSchema = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
      }),
    ),
  ),
  Attributes: Schema.Array(InventoryItemAttribute)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  DisplayName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InventoryItemSchema" });

export type NotificationEvent =
  | "All"
  | "InProgress"
  | "Success"
  | "TimedOut"
  | "Cancelled"
  | "Failed";

export const NotificationEvent = Schema.Literals([
  "All",
  "InProgress",
  "Success",
  "TimedOut",
  "Cancelled",
  "Failed",
]).annotate({ identifier: "NotificationEvent" });

export type NotificationType = "Command" | "Invocation";

export const NotificationType = Schema.Literals([
  "Command",
  "Invocation",
]).annotate({ identifier: "NotificationType" });

export type NotificationConfig = {
  readonly NotificationArn?: string;
  readonly NotificationEvents?: globalThis.ReadonlyArray<NotificationEvent>;
  readonly NotificationType?: NotificationType;
};

export const NotificationConfig = Schema.Struct({
  NotificationArn: Schema.optionalKey(Schema.String),
  NotificationEvents: Schema.optionalKey(Schema.Array(NotificationEvent)),
  NotificationType: Schema.optionalKey(NotificationType),
}).annotate({ identifier: "NotificationConfig" });

export type MaintenanceWindowRunCommandParameters = {
  readonly Comment?: string;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly DocumentHash?: string;
  readonly DocumentHashType?: DocumentHashType;
  readonly DocumentVersion?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly OutputS3BucketName?: string;
  readonly OutputS3KeyPrefix?: string;
  readonly Parameters?: Parameters;
  readonly ServiceRoleArn?: string;
  readonly TimeoutSeconds?: number;
};

export const MaintenanceWindowRunCommandParameters = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  DocumentHash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  DocumentHashType: Schema.optionalKey(DocumentHashType),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  OutputS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  OutputS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
  ),
}).annotate({ identifier: "MaintenanceWindowRunCommandParameters" });

export type MaintenanceWindowAutomationParameters = {
  readonly DocumentVersion?: string;
  readonly Parameters?: AutomationParameterMap;
};

export const MaintenanceWindowAutomationParameters = Schema.Struct({
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(AutomationParameterMap),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters" });

export type MaintenanceWindowStepFunctionsParameters = {
  readonly Input?: string;
  readonly Name?: string;
};

export const MaintenanceWindowStepFunctionsParameters = Schema.Struct({
  Input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
}).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" });

export type MaintenanceWindowLambdaParameters = {
  readonly ClientContext?: string;
  readonly Qualifier?: string;
  readonly Payload?: string;
};

export const MaintenanceWindowLambdaParameters = Schema.Struct({
  ClientContext: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(8000).annotate({
        expected: "a string with at most 8000 code points",
      }),
    ),
  ),
  Qualifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Payload: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
}).annotate({ identifier: "MaintenanceWindowLambdaParameters" });

export type MaintenanceWindowTaskInvocationParameters = {
  readonly RunCommand?: MaintenanceWindowRunCommandParameters;
  readonly Automation?: MaintenanceWindowAutomationParameters;
  readonly StepFunctions?: MaintenanceWindowStepFunctionsParameters;
  readonly Lambda?: MaintenanceWindowLambdaParameters;
};

export const MaintenanceWindowTaskInvocationParameters = Schema.Struct({
  RunCommand: Schema.optionalKey(MaintenanceWindowRunCommandParameters),
  Automation: Schema.optionalKey(MaintenanceWindowAutomationParameters),
  StepFunctions: Schema.optionalKey(MaintenanceWindowStepFunctionsParameters),
  Lambda: Schema.optionalKey(MaintenanceWindowLambdaParameters),
}).annotate({ identifier: "MaintenanceWindowTaskInvocationParameters" });

export type OpsItem = {
  readonly CreatedBy?: string;
  readonly OpsItemType?: string;
  readonly CreatedTime?: number;
  readonly Description?: string;
  readonly LastModifiedBy?: string;
  readonly LastModifiedTime?: number;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: string;
  readonly Version?: string;
  readonly Title?: string;
  readonly Source?: string;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: string;
  readonly Severity?: string;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly OpsItemArn?: string;
};

export const OpsItem = Schema.Struct({
  CreatedBy: Schema.optionalKey(Schema.String),
  OpsItemType: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*\\S[\\s\\S]*$",
        }),
      ),
  ),
  LastModifiedBy: Schema.optionalKey(Schema.String),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
  Status: Schema.optionalKey(OpsItemStatus),
  OpsItemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
  Version: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Severity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  ActualStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActualEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OpsItemArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
        }),
      ),
  ),
}).annotate({ identifier: "OpsItem" });

export type OpsFilterOperatorType =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan"
  | "Exists";

export const OpsFilterOperatorType = Schema.Literals([
  "Equal",
  "NotEqual",
  "BeginWith",
  "LessThan",
  "GreaterThan",
  "Exists",
]).annotate({ identifier: "OpsFilterOperatorType" });

export type OpsFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type?: OpsFilterOperatorType;
};

export const OpsFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
  ),
  Values: Schema.Array(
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
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
  Type: Schema.optionalKey(OpsFilterOperatorType),
}).annotate({ identifier: "OpsFilter" });

export type OpsAggregatorValueMap = { readonly [x: string]: string };

export const OpsAggregatorValueMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "OpsAggregatorValueMap",
    }),
  );

export type OpsAggregator = {
  readonly AggregatorType?: string;
  readonly TypeName?: string;
  readonly AttributeName?: string;
  readonly Values?: OpsAggregatorValueMap;
  readonly Filters?: globalThis.ReadonlyArray<OpsFilter>;
  readonly Aggregators?: globalThis.ReadonlyArray<OpsAggregator>;
};

export const OpsAggregator = Schema.Struct({
  AggregatorType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(range|count|sum)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(range|count|sum)$",
        }),
      ),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  AttributeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(OpsAggregatorValueMap),
  Filters: Schema.optionalKey(
    Schema.Array(OpsFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Aggregators: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<OpsAggregator> => OpsAggregator),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
}).annotate({ identifier: "OpsAggregator" });

export type OpsResultAttribute = { readonly TypeName: string };

export const OpsResultAttribute = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
}).annotate({ identifier: "OpsResultAttribute" });

export type OpsEntityItemEntry = { readonly [x: string]: string };

export const OpsEntityItemEntry = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "OpsEntityItemEntry",
    }),
  );

export type OpsEntityItem = {
  readonly CaptureTime?: string;
  readonly Content?: globalThis.ReadonlyArray<OpsEntityItemEntry>;
};

export const OpsEntityItem = Schema.Struct({
  CaptureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      }),
    ),
  ),
  Content: Schema.optionalKey(
    Schema.Array(OpsEntityItemEntry)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
}).annotate({ identifier: "OpsEntityItem" });

export type OpsEntityItemMap = { readonly [x: string]: OpsEntityItem };

export const OpsEntityItemMap = Schema.Record(
  Schema.String,
  OpsEntityItem,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "OpsEntityItemMap",
  }),
);

export type OpsEntity = {
  readonly Id?: string;
  readonly Data?: OpsEntityItemMap;
};

export const OpsEntity = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(OpsEntityItemMap),
}).annotate({ identifier: "OpsEntity" });

export type Parameter = {
  readonly Name?: string;
  readonly Type?: ParameterType;
  readonly Value?: string;
  readonly Version?: number;
  readonly Selector?: string;
  readonly SourceResult?: string;
  readonly LastModifiedDate?: number;
  readonly ARN?: string;
  readonly DataType?: string;
};

export const Parameter = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Type: Schema.optionalKey(ParameterType),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Selector: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  SourceResult: Schema.optionalKey(Schema.String),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ARN: Schema.optionalKey(Schema.String),
  DataType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Parameter" });

export type ParameterHistory = {
  readonly Name?: string;
  readonly Type?: ParameterType;
  readonly KeyId?: string;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly Description?: string;
  readonly Value?: string;
  readonly AllowedPattern?: string;
  readonly Version?: number;
  readonly Labels?: globalThis.ReadonlyArray<string>;
  readonly Tier?: ParameterTier;
  readonly Policies?: globalThis.ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: string;
};

export const ParameterHistory = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-zA-Z0-9:/_-]+)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-zA-Z0-9:/_-]+)$",
        }),
      ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  AllowedPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Labels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Tier: Schema.optionalKey(ParameterTier),
  Policies: Schema.optionalKey(Schema.Array(ParameterInlinePolicy)),
  DataType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ParameterHistory" });

export type GetResourcePoliciesResponseEntry = {
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
  readonly Policy?: string;
};

export const GetResourcePoliciesResponseEntry = Schema.Struct({
  PolicyId: Schema.optionalKey(Schema.String),
  PolicyHash: Schema.optionalKey(Schema.String),
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  ),
}).annotate({ identifier: "GetResourcePoliciesResponseEntry" });

export type ServiceSetting = {
  readonly SettingId?: string;
  readonly SettingValue?: string;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly ARN?: string;
  readonly Status?: string;
};

export const ServiceSetting = Schema.Struct({
  SettingId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  SettingValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  ARN: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServiceSetting" });

export type AssociationVersionInfo = {
  readonly AssociationId?: string;
  readonly AssociationVersion?: string;
  readonly CreatedDate?: number;
  readonly Name?: string;
  readonly DocumentVersion?: string;
  readonly Parameters?: Parameters;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: string;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: string;
  readonly MaxErrors?: string;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AssociationDispatchAssumeRole?: string;
};

export const AssociationVersionInfo = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
  SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
  ApplyOnlyAtCronInterval: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
}).annotate({ identifier: "AssociationVersionInfo" });

export type AssociationFilterKey =
  | "InstanceId"
  | "Name"
  | "AssociationId"
  | "AssociationStatusName"
  | "LastExecutedBefore"
  | "LastExecutedAfter"
  | "AssociationName"
  | "ResourceGroupName"
  | "CloudConnectorId";

export const AssociationFilterKey = Schema.Literals([
  "InstanceId",
  "Name",
  "AssociationId",
  "AssociationStatusName",
  "LastExecutedBefore",
  "LastExecutedAfter",
  "AssociationName",
  "ResourceGroupName",
  "CloudConnectorId",
]).annotate({ identifier: "AssociationFilterKey" });

export type AssociationFilter = {
  readonly key: AssociationFilterKey;
  readonly value: string;
};

export const AssociationFilter = Schema.Struct({
  key: AssociationFilterKey,
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "AssociationFilter" });

export type Association = {
  readonly Name?: string;
  readonly InstanceId?: string;
  readonly AssociationId?: string;
  readonly AssociationVersion?: string;
  readonly DocumentVersion?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly LastExecutionDate?: number;
  readonly Overview?: AssociationOverview;
  readonly ScheduleExpression?: string;
  readonly AssociationName?: string;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
};

export const Association = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  LastExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Overview: Schema.optionalKey(AssociationOverview),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
}).annotate({ identifier: "Association" });

export type CloudConnectorFilterKey = "SubscriptionId" | "TenantId";

export const CloudConnectorFilterKey = Schema.Literals([
  "SubscriptionId",
  "TenantId",
]).annotate({ identifier: "CloudConnectorFilterKey" });

export type CloudConnectorFilter = {
  readonly FilterKey?: CloudConnectorFilterKey;
  readonly FilterValues?: globalThis.ReadonlyArray<string>;
};

export const CloudConnectorFilter = Schema.Struct({
  FilterKey: Schema.optionalKey(CloudConnectorFilterKey),
  FilterValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "CloudConnectorFilter" });

export type CloudConnectorSummary = {
  readonly CloudConnectorId?: string;
  readonly DisplayName?: string;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const CloudConnectorSummary = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        }),
      ),
  ),
  DisplayName: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "CloudConnectorSummary" });

export type CommandFilterKey =
  | "InvokedAfter"
  | "InvokedBefore"
  | "Status"
  | "ExecutionStage"
  | "DocumentName";

export const CommandFilterKey = Schema.Literals([
  "InvokedAfter",
  "InvokedBefore",
  "Status",
  "ExecutionStage",
  "DocumentName",
]).annotate({ identifier: "CommandFilterKey" });

export type CommandFilter = {
  readonly key: CommandFilterKey;
  readonly value: string;
};

export const CommandFilter = Schema.Struct({
  key: CommandFilterKey,
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "CommandFilter" });

export type CommandPluginStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "TimedOut"
  | "Cancelled"
  | "Failed";

export const CommandPluginStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Success",
  "TimedOut",
  "Cancelled",
  "Failed",
]).annotate({ identifier: "CommandPluginStatus" });

export type CommandPlugin = {
  readonly Name?: string;
  readonly Status?: CommandPluginStatus;
  readonly StatusDetails?: string;
  readonly ResponseCode?: number;
  readonly ResponseStartDateTime?: number;
  readonly ResponseFinishDateTime?: number;
  readonly Output?: string;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorUrl?: string;
  readonly OutputS3Region?: string;
  readonly OutputS3BucketName?: string;
  readonly OutputS3KeyPrefix?: string;
};

export const CommandPlugin = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(CommandPluginStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  ResponseCode: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ResponseStartDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResponseFinishDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Output: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
  ),
  StandardOutputUrl: Schema.optionalKey(Schema.String),
  StandardErrorUrl: Schema.optionalKey(Schema.String),
  OutputS3Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  OutputS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  OutputS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "CommandPlugin" });

export type CommandInvocation = {
  readonly CommandId?: string;
  readonly InstanceId?: string;
  readonly InstanceName?: string;
  readonly Comment?: string;
  readonly DocumentName?: string;
  readonly DocumentVersion?: string;
  readonly RequestedDateTime?: number;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: string;
  readonly TraceOutput?: string;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorUrl?: string;
  readonly CommandPlugins?: globalThis.ReadonlyArray<CommandPlugin>;
  readonly ServiceRole?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const CommandInvocation = Schema.Struct({
  CommandId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  InstanceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  RequestedDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(CommandInvocationStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  TraceOutput: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
  ),
  StandardOutputUrl: Schema.optionalKey(Schema.String),
  StandardErrorUrl: Schema.optionalKey(Schema.String),
  CommandPlugins: Schema.optionalKey(Schema.Array(CommandPlugin)),
  ServiceRole: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
}).annotate({ identifier: "CommandInvocation" });

export type CommandStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "Cancelled"
  | "Failed"
  | "TimedOut"
  | "Cancelling";

export const CommandStatus = Schema.Literals([
  "Pending",
  "InProgress",
  "Success",
  "Cancelled",
  "Failed",
  "TimedOut",
  "Cancelling",
]).annotate({ identifier: "CommandStatus" });

export type Command = {
  readonly CommandId?: string;
  readonly DocumentName?: string;
  readonly DocumentVersion?: string;
  readonly Comment?: string;
  readonly ExpiresAfter?: number;
  readonly Parameters?: Parameters;
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly RequestedDateTime?: number;
  readonly Status?: CommandStatus;
  readonly StatusDetails?: string;
  readonly OutputS3Region?: string;
  readonly OutputS3BucketName?: string;
  readonly OutputS3KeyPrefix?: string;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly TargetCount?: number;
  readonly CompletedCount?: number;
  readonly ErrorCount?: number;
  readonly DeliveryTimedOutCount?: number;
  readonly ServiceRole?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly TimeoutSeconds?: number;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const Command = Schema.Struct({
  CommandId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  ExpiresAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  InstanceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  RequestedDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(CommandStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  OutputS3Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  OutputS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  OutputS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  TargetCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CompletedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ErrorCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  DeliveryTimedOutCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ServiceRole: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "Command" });

export type ComplianceQueryOperatorType =
  | "EQUAL"
  | "NOT_EQUAL"
  | "BEGIN_WITH"
  | "LESS_THAN"
  | "GREATER_THAN";

export const ComplianceQueryOperatorType = Schema.Literals([
  "EQUAL",
  "NOT_EQUAL",
  "BEGIN_WITH",
  "LESS_THAN",
  "GREATER_THAN",
]).annotate({ identifier: "ComplianceQueryOperatorType" });

export type ComplianceStringFilter = {
  readonly Key?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Type?: ComplianceQueryOperatorType;
};

export const ComplianceStringFilter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Type: Schema.optionalKey(ComplianceQueryOperatorType),
}).annotate({ identifier: "ComplianceStringFilter" });

export type ComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const ComplianceStatus = Schema.Literals([
  "COMPLIANT",
  "NON_COMPLIANT",
]).annotate({ identifier: "ComplianceStatus" });

export type ComplianceSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL"
  | "UNSPECIFIED";

export const ComplianceSeverity = Schema.Literals([
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "INFORMATIONAL",
  "UNSPECIFIED",
]).annotate({ identifier: "ComplianceSeverity" });

export type ComplianceExecutionSummary = {
  readonly ExecutionTime: number;
  readonly ExecutionId?: string;
  readonly ExecutionType?: string;
};

export const ComplianceExecutionSummary = Schema.Struct({
  ExecutionTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  ExecutionType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ComplianceExecutionSummary" });

export type ComplianceItemDetails = { readonly [x: string]: string };

export const ComplianceItemDetails = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ComplianceItemDetails",
  }),
);

export type ComplianceItem = {
  readonly ComplianceType?: string;
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly Id?: string;
  readonly Title?: string;
  readonly Status?: ComplianceStatus;
  readonly Severity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly Details?: ComplianceItemDetails;
};

export const ComplianceItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
        }),
      ),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Id: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ComplianceStatus),
  Severity: Schema.optionalKey(ComplianceSeverity),
  ExecutionSummary: Schema.optionalKey(ComplianceExecutionSummary),
  Details: Schema.optionalKey(ComplianceItemDetails),
}).annotate({ identifier: "ComplianceItem" });

export type SeveritySummary = {
  readonly CriticalCount?: number;
  readonly HighCount?: number;
  readonly MediumCount?: number;
  readonly LowCount?: number;
  readonly InformationalCount?: number;
  readonly UnspecifiedCount?: number;
};

export const SeveritySummary = Schema.Struct({
  CriticalCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  HighCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  MediumCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LowCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InformationalCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  UnspecifiedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "SeveritySummary" });

export type CompliantSummary = {
  readonly CompliantCount?: number;
  readonly SeveritySummary?: SeveritySummary;
};

export const CompliantSummary = Schema.Struct({
  CompliantCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SeveritySummary: Schema.optionalKey(SeveritySummary),
}).annotate({ identifier: "CompliantSummary" });

export type NonCompliantSummary = {
  readonly NonCompliantCount?: number;
  readonly SeveritySummary?: SeveritySummary;
};

export const NonCompliantSummary = Schema.Struct({
  NonCompliantCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SeveritySummary: Schema.optionalKey(SeveritySummary),
}).annotate({ identifier: "NonCompliantSummary" });

export type ComplianceSummaryItem = {
  readonly ComplianceType?: string;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ComplianceSummaryItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
        }),
      ),
  ),
  CompliantSummary: Schema.optionalKey(CompliantSummary),
  NonCompliantSummary: Schema.optionalKey(NonCompliantSummary),
}).annotate({ identifier: "ComplianceSummaryItem" });

export type DocumentMetadataEnum = "DocumentReviews";

export const DocumentMetadataEnum = Schema.Literal("DocumentReviews").annotate({
  identifier: "DocumentMetadataEnum",
});

export type DocumentReviewCommentType = "Comment";

export const DocumentReviewCommentType = Schema.Literal("Comment").annotate({
  identifier: "DocumentReviewCommentType",
});

export type DocumentReviewCommentSource = {
  readonly Type?: DocumentReviewCommentType;
  readonly Content?: string;
};

export const DocumentReviewCommentSource = Schema.Struct({
  Type: Schema.optionalKey(DocumentReviewCommentType),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
}).annotate({ identifier: "DocumentReviewCommentSource" });

export type DocumentReviewerResponseSource = {
  readonly CreateTime?: number;
  readonly UpdatedTime?: number;
  readonly ReviewStatus?: ReviewStatus;
  readonly Comment?: globalThis.ReadonlyArray<DocumentReviewCommentSource>;
  readonly Reviewer?: string;
};

export const DocumentReviewerResponseSource = Schema.Struct({
  CreateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
  Comment: Schema.optionalKey(
    Schema.Array(DocumentReviewCommentSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Reviewer: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
        }),
      ),
  ),
}).annotate({ identifier: "DocumentReviewerResponseSource" });

export type DocumentMetadataResponseInfo = {
  readonly ReviewerResponse?: globalThis.ReadonlyArray<DocumentReviewerResponseSource>;
};

export const DocumentMetadataResponseInfo = Schema.Struct({
  ReviewerResponse: Schema.optionalKey(
    Schema.Array(DocumentReviewerResponseSource),
  ),
}).annotate({ identifier: "DocumentMetadataResponseInfo" });

export type DocumentVersionInfo = {
  readonly Name?: string;
  readonly DisplayName?: string;
  readonly DocumentVersion?: string;
  readonly VersionName?: string;
  readonly CreatedDate?: number;
  readonly IsDefaultVersion?: boolean;
  readonly DocumentFormat?: DocumentFormat;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly ReviewStatus?: ReviewStatus;
};

export const DocumentVersionInfo = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  IsDefaultVersion: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  Status: Schema.optionalKey(DocumentStatus),
  StatusInformation: Schema.optionalKey(Schema.String),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
}).annotate({ identifier: "DocumentVersionInfo" });

export type DocumentFilterKey =
  | "Name"
  | "Owner"
  | "PlatformTypes"
  | "DocumentType";

export const DocumentFilterKey = Schema.Literals([
  "Name",
  "Owner",
  "PlatformTypes",
  "DocumentType",
]).annotate({ identifier: "DocumentFilterKey" });

export type DocumentFilter = {
  readonly key: DocumentFilterKey;
  readonly value: string;
};

export const DocumentFilter = Schema.Struct({
  key: DocumentFilterKey,
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "DocumentFilter" });

export type DocumentKeyValuesFilter = {
  readonly Key?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const DocumentKeyValuesFilter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "DocumentKeyValuesFilter" });

export type DocumentIdentifier = {
  readonly Name?: string;
  readonly CreatedDate?: number;
  readonly DisplayName?: string;
  readonly Owner?: string;
  readonly VersionName?: string;
  readonly PlatformTypes?: globalThis.ReadonlyArray<PlatformType>;
  readonly DocumentVersion?: string;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: string;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly ReviewStatus?: ReviewStatus;
  readonly Author?: string;
};

export const DocumentIdentifier = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  Owner: Schema.optionalKey(Schema.String),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentType: Schema.optionalKey(DocumentType),
  SchemaVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([0-9]+)\\.([0-9]+)$",
      }),
    ),
  ),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Requires: Schema.optionalKey(
    Schema.Array(DocumentRequires).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
  Author: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DocumentIdentifier" });

export type NodeFilterKey =
  | "AgentType"
  | "AgentVersion"
  | "ComputerName"
  | "InstanceId"
  | "InstanceStatus"
  | "IpAddress"
  | "ManagedStatus"
  | "PlatformName"
  | "PlatformType"
  | "PlatformVersion"
  | "ResourceType"
  | "OrganizationalUnitId"
  | "OrganizationalUnitPath"
  | "Region"
  | "AccountId"
  | "SourceType"
  | "SourceId"
  | "SourceLocation"
  | "AvailabilityZone"
  | "AvailabilityZoneId";

export const NodeFilterKey = Schema.Literals([
  "AgentType",
  "AgentVersion",
  "ComputerName",
  "InstanceId",
  "InstanceStatus",
  "IpAddress",
  "ManagedStatus",
  "PlatformName",
  "PlatformType",
  "PlatformVersion",
  "ResourceType",
  "OrganizationalUnitId",
  "OrganizationalUnitPath",
  "Region",
  "AccountId",
  "SourceType",
  "SourceId",
  "SourceLocation",
  "AvailabilityZone",
  "AvailabilityZoneId",
]).annotate({ identifier: "NodeFilterKey" });

export type NodeFilterOperatorType = "Equal" | "NotEqual" | "BeginWith";

export const NodeFilterOperatorType = Schema.Literals([
  "Equal",
  "NotEqual",
  "BeginWith",
]).annotate({ identifier: "NodeFilterOperatorType" });

export type NodeFilter = {
  readonly Key: NodeFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type?: NodeFilterOperatorType;
};

export const NodeFilter = Schema.Struct({
  Key: NodeFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  Type: Schema.optionalKey(NodeFilterOperatorType),
}).annotate({ identifier: "NodeFilter" });

export type NodeOwnerInfo = {
  readonly AccountId?: string;
  readonly OrganizationalUnitId?: string;
  readonly OrganizationalUnitPath?: string;
};

export const NodeOwnerInfo = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  OrganizationalUnitId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(68).annotate({
          expected: "a string with at most 68 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$",
        }),
      ),
  ),
  OrganizationalUnitPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
}).annotate({ identifier: "NodeOwnerInfo" });

export type ManagedStatus = "All" | "Managed" | "Unmanaged";

export const ManagedStatus = Schema.Literals([
  "All",
  "Managed",
  "Unmanaged",
]).annotate({ identifier: "ManagedStatus" });

export type InstanceInfo = {
  readonly AgentType?: string;
  readonly AgentVersion?: string;
  readonly ComputerName?: string;
  readonly InstanceStatus?: string;
  readonly IpAddress?: string;
  readonly ManagedStatus?: ManagedStatus;
  readonly Name?: string;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: string;
  readonly PlatformVersion?: string;
  readonly ResourceType?: ResourceType;
  readonly SourceType?: SourceType;
  readonly SourceId?: string;
  readonly SourceLocation?: string;
  readonly AvailabilityZone?: string;
  readonly AvailabilityZoneId?: string;
};

export const InstanceInfo = Schema.Struct({
  AgentType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  AgentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$",
      }),
    ),
  ),
  ComputerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  InstanceStatus: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  IpAddress: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(46).annotate({
          expected: "a string with at most 46 code points",
        }),
      ),
  ),
  ManagedStatus: Schema.optionalKey(ManagedStatus),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  PlatformVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  ResourceType: Schema.optionalKey(ResourceType),
  SourceType: Schema.optionalKey(SourceType),
  SourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:_-]*$",
        }),
      ),
  ),
  SourceLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.{1,128}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,128}$",
        }),
      ),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(120).annotate({
        expected: "a string with at most 120 code points",
      }),
    ),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
}).annotate({ identifier: "InstanceInfo" });

export type NodeType = { readonly Instance: InstanceInfo };

export const NodeType = Schema.Union(
  [Schema.Struct({ Instance: InstanceInfo }).annotate({ title: "Instance" })],
  { mode: "oneOf" },
).annotate({ identifier: "NodeType" });

export type Node = {
  readonly CaptureTime?: number;
  readonly Id?: string;
  readonly Owner?: NodeOwnerInfo;
  readonly Region?: string;
  readonly NodeType?: NodeType;
};

export const Node = Schema.Struct({
  CaptureTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  Owner: Schema.optionalKey(NodeOwnerInfo),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  NodeType: Schema.optionalKey(NodeType),
}).annotate({ identifier: "Node" });

export type NodeAggregatorType = "Count";

export const NodeAggregatorType = Schema.Literal("Count").annotate({
  identifier: "NodeAggregatorType",
});

export type NodeTypeName = "Instance";

export const NodeTypeName = Schema.Literal("Instance").annotate({
  identifier: "NodeTypeName",
});

export type NodeAttributeName =
  | "AgentVersion"
  | "PlatformName"
  | "PlatformType"
  | "PlatformVersion"
  | "Region"
  | "ResourceType"
  | "SourceType"
  | "AvailabilityZone";

export const NodeAttributeName = Schema.Literals([
  "AgentVersion",
  "PlatformName",
  "PlatformType",
  "PlatformVersion",
  "Region",
  "ResourceType",
  "SourceType",
  "AvailabilityZone",
]).annotate({ identifier: "NodeAttributeName" });

export type NodeAggregator = {
  readonly AggregatorType: NodeAggregatorType;
  readonly TypeName: NodeTypeName;
  readonly AttributeName: NodeAttributeName;
  readonly Aggregators?: globalThis.ReadonlyArray<NodeAggregator>;
};

export const NodeAggregator = Schema.Struct({
  AggregatorType: NodeAggregatorType,
  TypeName: NodeTypeName,
  AttributeName: NodeAttributeName,
  Aggregators: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<NodeAggregator> => NodeAggregator),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
}).annotate({ identifier: "NodeAggregator" });

export type NodeSummary = { readonly [x: string]: string };

export const NodeSummary = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "NodeSummary",
    }),
  );

export type OpsItemEventFilterKey = "OpsItemId";

export const OpsItemEventFilterKey = Schema.Literal("OpsItemId").annotate({
  identifier: "OpsItemEventFilterKey",
});

export type OpsItemEventFilterOperator = "Equal";

export const OpsItemEventFilterOperator = Schema.Literal("Equal").annotate({
  identifier: "OpsItemEventFilterOperator",
});

export type OpsItemEventFilter = {
  readonly Key: OpsItemEventFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator: OpsItemEventFilterOperator;
};

export const OpsItemEventFilter = Schema.Struct({
  Key: OpsItemEventFilterKey,
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(15).annotate({
          expected: "a string with at most 15 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
        }),
      ),
  ),
  Operator: OpsItemEventFilterOperator,
}).annotate({ identifier: "OpsItemEventFilter" });

export type OpsItemIdentity = { readonly Arn?: string };

export const OpsItemIdentity = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OpsItemIdentity" });

export type OpsItemEventSummary = {
  readonly OpsItemId?: string;
  readonly EventId?: string;
  readonly Source?: string;
  readonly DetailType?: string;
  readonly Detail?: string;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: number;
};

export const OpsItemEventSummary = Schema.Struct({
  OpsItemId: Schema.optionalKey(Schema.String),
  EventId: Schema.optionalKey(Schema.String),
  Source: Schema.optionalKey(Schema.String),
  DetailType: Schema.optionalKey(Schema.String),
  Detail: Schema.optionalKey(Schema.String),
  CreatedBy: Schema.optionalKey(OpsItemIdentity),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OpsItemEventSummary" });

export type OpsItemRelatedItemsFilterKey =
  | "ResourceType"
  | "AssociationId"
  | "ResourceUri";

export const OpsItemRelatedItemsFilterKey = Schema.Literals([
  "ResourceType",
  "AssociationId",
  "ResourceUri",
]).annotate({ identifier: "OpsItemRelatedItemsFilterKey" });

export type OpsItemRelatedItemsFilterOperator = "Equal";

export const OpsItemRelatedItemsFilterOperator = Schema.Literal(
  "Equal",
).annotate({ identifier: "OpsItemRelatedItemsFilterOperator" });

export type OpsItemRelatedItemsFilter = {
  readonly Key: OpsItemRelatedItemsFilterKey;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Operator: OpsItemRelatedItemsFilterOperator;
};

export const OpsItemRelatedItemsFilter = Schema.Struct({
  Key: OpsItemRelatedItemsFilterKey,
  Values: Schema.Array(Schema.String),
  Operator: OpsItemRelatedItemsFilterOperator,
}).annotate({ identifier: "OpsItemRelatedItemsFilter" });

export type OpsItemRelatedItemSummary = {
  readonly OpsItemId?: string;
  readonly AssociationId?: string;
  readonly ResourceType?: string;
  readonly AssociationType?: string;
  readonly ResourceUri?: string;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: number;
  readonly LastModifiedBy?: OpsItemIdentity;
  readonly LastModifiedTime?: number;
};

export const OpsItemRelatedItemSummary = Schema.Struct({
  OpsItemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
  AssociationId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
  AssociationType: Schema.optionalKey(Schema.String),
  ResourceUri: Schema.optionalKey(Schema.String),
  CreatedBy: Schema.optionalKey(OpsItemIdentity),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedBy: Schema.optionalKey(OpsItemIdentity),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OpsItemRelatedItemSummary" });

export type OpsMetadataFilter = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const OpsMetadataFilter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "OpsMetadataFilter" });

export type OpsMetadata = {
  readonly ResourceId?: string;
  readonly OpsMetadataArn?: string;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly CreationDate?: number;
};

export const OpsMetadata = Schema.Struct({
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  OpsMetadataArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
        }),
      ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OpsMetadata" });

export type ResourceComplianceSummaryItem = {
  readonly ComplianceType?: string;
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly Status?: ComplianceStatus;
  readonly OverallSeverity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ResourceComplianceSummaryItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
        }),
      ),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ComplianceStatus),
  OverallSeverity: Schema.optionalKey(ComplianceSeverity),
  ExecutionSummary: Schema.optionalKey(ComplianceExecutionSummary),
  CompliantSummary: Schema.optionalKey(CompliantSummary),
  NonCompliantSummary: Schema.optionalKey(NonCompliantSummary),
}).annotate({ identifier: "ResourceComplianceSummaryItem" });

export type ResourceDataSyncSourceWithState = {
  readonly SourceType?: string;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions?: globalThis.ReadonlyArray<string>;
  readonly IncludeFutureRegions?: boolean;
  readonly State?: string;
  readonly EnableAllOpsDataSources?: boolean;
};

export const ResourceDataSyncSourceWithState = Schema.Struct({
  SourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  AwsOrganizationsSource: Schema.optionalKey(
    ResourceDataSyncAwsOrganizationsSource,
  ),
  SourceRegions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  ),
  IncludeFutureRegions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  State: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  EnableAllOpsDataSources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ResourceDataSyncSourceWithState" });

export type LastResourceDataSyncStatus = "Successful" | "Failed" | "InProgress";

export const LastResourceDataSyncStatus = Schema.Literals([
  "Successful",
  "Failed",
  "InProgress",
]).annotate({ identifier: "LastResourceDataSyncStatus" });

export type ResourceDataSyncItem = {
  readonly SyncName?: string;
  readonly SyncType?: string;
  readonly SyncSource?: ResourceDataSyncSourceWithState;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly LastSyncTime?: number;
  readonly LastSuccessfulSyncTime?: number;
  readonly SyncLastModifiedTime?: number;
  readonly LastStatus?: LastResourceDataSyncStatus;
  readonly SyncCreatedTime?: number;
  readonly LastSyncStatusMessage?: string;
};

export const ResourceDataSyncItem = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SyncSource: Schema.optionalKey(ResourceDataSyncSourceWithState),
  S3Destination: Schema.optionalKey(ResourceDataSyncS3Destination),
  LastSyncTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastSuccessfulSyncTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SyncLastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastStatus: Schema.optionalKey(LastResourceDataSyncStatus),
  SyncCreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastSyncStatusMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResourceDataSyncItem" });

export type ComplianceItemEntry = {
  readonly Id?: string;
  readonly Title?: string;
  readonly Severity: ComplianceSeverity;
  readonly Status: ComplianceStatus;
  readonly Details?: ComplianceItemDetails;
};

export const ComplianceItemEntry = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  Severity: ComplianceSeverity,
  Status: ComplianceStatus,
  Details: Schema.optionalKey(ComplianceItemDetails),
}).annotate({ identifier: "ComplianceItemEntry" });

export type ComplianceUploadType = "COMPLETE" | "PARTIAL";

export const ComplianceUploadType = Schema.Literals([
  "COMPLETE",
  "PARTIAL",
]).annotate({ identifier: "ComplianceUploadType" });

export type InventoryItemContentContext = { readonly [x: string]: string };

export const InventoryItemContentContext = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "InventoryItemContentContext",
    }),
  );

export type InventoryItem = {
  readonly TypeName: string;
  readonly SchemaVersion: string;
  readonly CaptureTime: string;
  readonly ContentHash?: string;
  readonly Content?: globalThis.ReadonlyArray<InventoryItemEntry>;
  readonly Context?: InventoryItemContentContext;
};

export const InventoryItem = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
  SchemaVersion: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
    }),
  ),
  CaptureTime: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
    }),
  ),
  ContentHash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Content: Schema.optionalKey(
    Schema.Array(InventoryItemEntry)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
  Context: Schema.optionalKey(InventoryItemContentContext),
}).annotate({ identifier: "InventoryItem" });

export type SignalType =
  | "Approve"
  | "Reject"
  | "StartStep"
  | "StopStep"
  | "Resume"
  | "Revoke";

export const SignalType = Schema.Literals([
  "Approve",
  "Reject",
  "StartStep",
  "StopStep",
  "Resume",
  "Revoke",
]).annotate({ identifier: "SignalType" });

export type AutomationExecutionInputs = {
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly TargetLocationsURL?: string;
};

export const AutomationExecutionInputs = Schema.Struct({
  Parameters: Schema.optionalKey(AutomationParameterMap),
  TargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  TargetLocationsURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      }),
    ),
  ),
}).annotate({ identifier: "AutomationExecutionInputs" });

export type ExecutionInputs = {
  readonly Automation: AutomationExecutionInputs;
};

export const ExecutionInputs = Schema.Union(
  [
    Schema.Struct({ Automation: AutomationExecutionInputs }).annotate({
      title: "Automation",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ExecutionInputs" });

export type SessionManagerParameters = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const SessionManagerParameters = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "SessionManagerParameters",
  }),
);

export type StopType = "Complete" | "Cancel";

export const StopType = Schema.Literals(["Complete", "Cancel"]).annotate({
  identifier: "StopType",
});

export type DocumentDefaultVersionDescription = {
  readonly Name?: string;
  readonly DefaultVersion?: string;
  readonly DefaultVersionName?: string;
};

export const DocumentDefaultVersionDescription = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DefaultVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DefaultVersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
}).annotate({ identifier: "DocumentDefaultVersionDescription" });

export type DocumentReviewAction =
  | "SendForReview"
  | "UpdateReview"
  | "Approve"
  | "Reject";

export const DocumentReviewAction = Schema.Literals([
  "SendForReview",
  "UpdateReview",
  "Approve",
  "Reject",
]).annotate({ identifier: "DocumentReviewAction" });

export type DocumentReviews = {
  readonly Action: DocumentReviewAction;
  readonly Comment?: globalThis.ReadonlyArray<DocumentReviewCommentSource>;
};

export const DocumentReviews = Schema.Struct({
  Action: DocumentReviewAction,
  Comment: Schema.optionalKey(
    Schema.Array(DocumentReviewCommentSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "DocumentReviews" });

export type ValidationFindingType = "INFO" | "WARN" | "ERROR";

export const ValidationFindingType = Schema.Literals([
  "INFO",
  "WARN",
  "ERROR",
]).annotate({ identifier: "ValidationFindingType" });

export type ValidationFindingCode =
  | "TargetInaccessible"
  | "TargetUnusable"
  | "TargetStateWarning"
  | "AwsRoleAssumptionFailed"
  | "WebIdentityTokenFailed"
  | "OutboundWebIdentityFederationDisabled"
  | "ProviderCredentialCreationFailed"
  | "TenantSummary"
  | "SubscriptionAccessible";

export const ValidationFindingCode = Schema.Literals([
  "TargetInaccessible",
  "TargetUnusable",
  "TargetStateWarning",
  "AwsRoleAssumptionFailed",
  "WebIdentityTokenFailed",
  "OutboundWebIdentityFederationDisabled",
  "ProviderCredentialCreationFailed",
  "TenantSummary",
  "SubscriptionAccessible",
]).annotate({ identifier: "ValidationFindingCode" });

export type ValidationFindingScopeType = "azure:tenant" | "azure:subscription";

export const ValidationFindingScopeType = Schema.Literals([
  "azure:tenant",
  "azure:subscription",
]).annotate({ identifier: "ValidationFindingScopeType" });

export type ValidationFindingScope = {
  readonly Type?: ValidationFindingScopeType;
  readonly Id?: string;
};

export const ValidationFindingScope = Schema.Struct({
  Type: Schema.optionalKey(ValidationFindingScopeType),
  Id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ValidationFindingScope" });

export type ValidationFinding = {
  readonly Type?: ValidationFindingType;
  readonly Code?: ValidationFindingCode;
  readonly Message?: string;
  readonly ProviderMessage?: string;
  readonly Scope?: ValidationFindingScope;
};

export const ValidationFinding = Schema.Struct({
  Type: Schema.optionalKey(ValidationFindingType),
  Code: Schema.optionalKey(ValidationFindingCode),
  Message: Schema.optionalKey(Schema.String),
  ProviderMessage: Schema.optionalKey(Schema.String),
  Scope: Schema.optionalKey(ValidationFindingScope),
}).annotate({ identifier: "ValidationFinding" });

export type AddTagsToResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsToResourceRequest = Schema.Struct({
  ResourceType: ResourceTypeForTagging,
  ResourceId: Schema.String,
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
});

export type InvalidResourceId = { readonly [x: string]: Schema.Json };

export const InvalidResourceId = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidResourceType = { readonly [x: string]: Schema.Json };

export const InvalidResourceType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TooManyTagsError = { readonly [x: string]: Schema.Json };

export const TooManyTagsError = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TooManyUpdates = { readonly Message?: string };

export const TooManyUpdates = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InternalServerError = { readonly Message?: string };

export const InternalServerError = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AssociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: string;
  readonly AssociationType: string;
  readonly ResourceType: string;
  readonly ResourceUri: string;
};

export const AssociateOpsItemRelatedItemRequest = Schema.Struct({
  OpsItemId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
  AssociationType: Schema.String,
  ResourceType: Schema.String,
  ResourceUri: Schema.String,
});

export type AssociateOpsItemRelatedItemResponse = {
  readonly AssociationId?: string;
};

export const AssociateOpsItemRelatedItemResponse = Schema.Struct({
  AssociationId: Schema.optionalKey(Schema.String),
});

export type OpsItemConflictException = { readonly Message?: string };

export const OpsItemConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OpsItemInvalidParameterException = {
  readonly ParameterNames?: globalThis.ReadonlyArray<string>;
  readonly Message?: string;
};

export const OpsItemInvalidParameterException = Schema.Struct({
  ParameterNames: Schema.optionalKey(Schema.Array(Schema.String)),
  Message: Schema.optionalKey(Schema.String),
});

export type OpsItemLimitExceededException = {
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly LimitType?: string;
  readonly Message?: string;
};

export const OpsItemLimitExceededException = Schema.Struct({
  ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LimitType: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
});

export type OpsItemNotFoundException = { readonly Message?: string };

export const OpsItemNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OpsItemRelatedItemAlreadyExistsException = {
  readonly Message?: string;
  readonly ResourceUri?: string;
  readonly OpsItemId?: string;
};

export const OpsItemRelatedItemAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceUri: Schema.optionalKey(Schema.String),
  OpsItemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
});

export type CancelCommandRequest = {
  readonly CommandId: string;
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
};

export const CancelCommandRequest = Schema.Struct({
  CommandId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  InstanceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type DuplicateInstanceId = { readonly [x: string]: Schema.Json };

export const DuplicateInstanceId = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidCommandId = { readonly [x: string]: Schema.Json };

export const InvalidCommandId = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidInstanceId = { readonly Message?: string };

export const InvalidInstanceId = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CancelMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: string;
};

export const CancelMaintenanceWindowExecutionRequest = Schema.Struct({
  WindowExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
});

export type CancelMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: string;
};

export const CancelMaintenanceWindowExecutionResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
});

export type DoesNotExistException = { readonly Message?: string };

export const DoesNotExistException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateActivationRequest = {
  readonly Description?: string;
  readonly DefaultInstanceName?: string;
  readonly IamRole: string;
  readonly RegistrationLimit?: number;
  readonly ExpirationDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly RegistrationMetadata?: globalThis.ReadonlyArray<RegistrationMetadataItem>;
};

export const CreateActivationRequest = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  DefaultInstanceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  IamRole: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  RegistrationLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  ExpirationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  RegistrationMetadata: Schema.optionalKey(
    Schema.Array(RegistrationMetadataItem),
  ),
});

export type CreateActivationResult = {
  readonly ActivationId?: string;
  readonly ActivationCode?: string;
};

export const CreateActivationResult = Schema.Struct({
  ActivationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  ActivationCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
});

export type InvalidParameters = { readonly Message?: string };

export const InvalidParameters = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateAssociationRequest = {
  readonly Name: string;
  readonly DocumentVersion?: string;
  readonly InstanceId?: string;
  readonly Parameters?: Parameters;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: string;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: string;
  readonly AutomationTargetParameterName?: string;
  readonly MaxErrors?: string;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: string;
};

export const CreateAssociationRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
  SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
  ApplyOnlyAtCronInterval: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
});

export type CreateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const CreateAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type AssociationAlreadyExists = { readonly [x: string]: Schema.Json };

export const AssociationAlreadyExists = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type AssociationLimitExceeded = { readonly [x: string]: Schema.Json };

export const AssociationLimitExceeded = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidDocument = { readonly Message?: string };

export const InvalidDocument = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidDocumentVersion = { readonly Message?: string };

export const InvalidDocumentVersion = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidOutputLocation = { readonly [x: string]: Schema.Json };

export const InvalidOutputLocation = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidSchedule = { readonly Message?: string };

export const InvalidSchedule = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidTag = { readonly Message?: string };

export const InvalidTag = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidTarget = { readonly Message?: string };

export const InvalidTarget = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidTargetMaps = { readonly Message?: string };

export const InvalidTargetMaps = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedPlatformType = { readonly Message?: string };

export const UnsupportedPlatformType = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateAssociationBatchRequest = {
  readonly Entries: globalThis.ReadonlyArray<CreateAssociationBatchRequestEntry>;
  readonly AssociationDispatchAssumeRole?: string;
};

export const CreateAssociationBatchRequest = Schema.Struct({
  Entries: Schema.Array(CreateAssociationBatchRequestEntry).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
});

export type CreateAssociationBatchResult = {
  readonly Successful?: globalThis.ReadonlyArray<AssociationDescription>;
  readonly Failed?: globalThis.ReadonlyArray<FailedCreateAssociation>;
};

export const CreateAssociationBatchResult = Schema.Struct({
  Successful: Schema.optionalKey(Schema.Array(AssociationDescription)),
  Failed: Schema.optionalKey(Schema.Array(FailedCreateAssociation)),
});

export type CreateCloudConnectorRequest = {
  readonly DisplayName: string;
  readonly RoleArn: string;
  readonly Description?: string;
  readonly Configuration: CloudConnectorConfiguration;
  readonly ConfigConnectorArn: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCloudConnectorRequest = Schema.Struct({
  DisplayName: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
      }),
    ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
      }),
    ),
  Description: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  Configuration: CloudConnectorConfiguration,
  ConfigConnectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type CreateCloudConnectorResult = { readonly CloudConnectorId?: string };

export const CreateCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ServiceQuotaExceededException = {
  readonly Message: string;
  readonly ResourceId?: string;
  readonly ResourceType?: string;
  readonly QuotaCode: string;
  readonly ServiceCode: string;
};

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.String,
  ResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
  QuotaCode: Schema.String,
  ServiceCode: Schema.String,
});

export type CreateDocumentRequest = {
  readonly Content: string;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly Attachments?: globalThis.ReadonlyArray<AttachmentsSource>;
  readonly Name: string;
  readonly DisplayName?: string;
  readonly VersionName?: string;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDocumentRequest = Schema.Struct({
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Requires: Schema.optionalKey(
    Schema.Array(DocumentRequires).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentsSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  DocumentType: Schema.optionalKey(DocumentType),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type CreateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const CreateDocumentResult = Schema.Struct({
  DocumentDescription: Schema.optionalKey(DocumentDescription),
});

export type DocumentAlreadyExists = { readonly Message?: string };

export const DocumentAlreadyExists = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DocumentLimitExceeded = { readonly Message?: string };

export const DocumentLimitExceeded = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidDocumentContent = { readonly Message?: string };

export const InvalidDocumentContent = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidDocumentSchemaVersion = { readonly Message?: string };

export const InvalidDocumentSchemaVersion = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type MaxDocumentSizeExceeded = { readonly Message?: string };

export const MaxDocumentSizeExceeded = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type NoLongerSupportedException = { readonly Message?: string };

export const NoLongerSupportedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateMaintenanceWindowRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule: string;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration: number;
  readonly Cutoff: number;
  readonly AllowUnassociatedTargets: boolean;
  readonly ClientToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateMaintenanceWindowRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ScheduleTimezone: Schema.optionalKey(Schema.String),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(24).annotate({
        expected: "a value less than or equal to 24",
      }),
    ),
  Cutoff: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
  AllowUnassociatedTargets: Schema.Boolean.annotate({ default: false }),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type CreateMaintenanceWindowResult = { readonly WindowId?: string };

export const CreateMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
});

export type IdempotentParameterMismatch = { readonly Message?: string };

export const IdempotentParameterMismatch = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceLimitExceededException = { readonly Message?: string };

export const ResourceLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateOpsItemRequest = {
  readonly Description: string;
  readonly OpsItemType?: string;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Source: string;
  readonly Title: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Category?: string;
  readonly Severity?: string;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly AccountId?: string;
};

export const CreateOpsItemRequest = Schema.Struct({
  Description: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*\\S[\\s\\S]*$",
      }),
    ),
  OpsItemType: Schema.optionalKey(Schema.String),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
  Source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  Title: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Severity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  ActualStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActualEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
});

export type CreateOpsItemResponse = {
  readonly OpsItemId?: string;
  readonly OpsItemArn?: string;
};

export const CreateOpsItemResponse = Schema.Struct({
  OpsItemId: Schema.optionalKey(Schema.String),
  OpsItemArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
        }),
      ),
  ),
});

export type OpsItemAccessDeniedException = { readonly Message?: string };

export const OpsItemAccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OpsItemAlreadyExistsException = {
  readonly Message?: string;
  readonly OpsItemId?: string;
};

export const OpsItemAlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  OpsItemId: Schema.optionalKey(Schema.String),
});

export type CreateOpsMetadataRequest = {
  readonly ResourceId: string;
  readonly Metadata?: MetadataMap;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOpsMetadataRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
        expected: "a string matching the RegExp ^(?!\\s*$).+$",
      }),
    ),
  Metadata: Schema.optionalKey(MetadataMap),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type CreateOpsMetadataResult = { readonly OpsMetadataArn?: string };

export const CreateOpsMetadataResult = Schema.Struct({
  OpsMetadataArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
        }),
      ),
  ),
});

export type OpsMetadataAlreadyExistsException = { readonly message?: string };

export const OpsMetadataAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OpsMetadataInvalidArgumentException = { readonly message?: string };

export const OpsMetadataInvalidArgumentException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OpsMetadataLimitExceededException = { readonly message?: string };

export const OpsMetadataLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OpsMetadataTooManyUpdatesException = { readonly message?: string };

export const OpsMetadataTooManyUpdatesException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreatePatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
  readonly Name: string;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<string>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: string;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly ClientToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePatchBaselineRequest = Schema.Struct({
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(PatchAction),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    PatchComplianceStatus,
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type CreatePatchBaselineResult = { readonly BaselineId?: string };

export const CreatePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
});

export type CreateResourceDataSyncRequest = {
  readonly SyncName: string;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly SyncType?: string;
  readonly SyncSource?: ResourceDataSyncSource;
};

export const CreateResourceDataSyncRequest = Schema.Struct({
  SyncName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  S3Destination: Schema.optionalKey(ResourceDataSyncS3Destination),
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SyncSource: Schema.optionalKey(ResourceDataSyncSource),
});

export type ResourceDataSyncAlreadyExistsException = {
  readonly SyncName?: string;
};

export const ResourceDataSyncAlreadyExistsException = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type ResourceDataSyncCountExceededException = {
  readonly Message?: string;
};

export const ResourceDataSyncCountExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceDataSyncInvalidConfigurationException = {
  readonly Message?: string;
};

export const ResourceDataSyncInvalidConfigurationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteActivationRequest = { readonly ActivationId: string };

export const DeleteActivationRequest = Schema.Struct({
  ActivationId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    }),
  ),
});

export type InvalidActivation = { readonly Message?: string };

export const InvalidActivation = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidActivationId = { readonly Message?: string };

export const InvalidActivationId = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteAssociationRequest = {
  readonly Name?: string;
  readonly InstanceId?: string;
  readonly AssociationId?: string;
};

export const DeleteAssociationRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
});

export type AssociationDoesNotExist = { readonly Message?: string };

export const AssociationDoesNotExist = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteCloudConnectorRequest = { readonly CloudConnectorId: string };

export const DeleteCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
});

export type DeleteCloudConnectorResult = { readonly CloudConnectorId?: string };

export const DeleteCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteDocumentRequest = {
  readonly Name: string;
  readonly DocumentVersion?: string;
  readonly VersionName?: string;
  readonly Force?: boolean;
};

export const DeleteDocumentRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type AssociatedInstances = { readonly [x: string]: Schema.Json };

export const AssociatedInstances = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidDocumentOperation = { readonly Message?: string };

export const InvalidDocumentOperation = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteInventoryRequest = {
  readonly TypeName: string;
  readonly SchemaDeleteOption?: InventorySchemaDeleteOption;
  readonly DryRun?: boolean;
  readonly ClientToken?: string;
};

export const DeleteInventoryRequest = Schema.Struct({
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
  SchemaDeleteOption: Schema.optionalKey(InventorySchemaDeleteOption),
  DryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
  ),
});

export type DeleteInventoryResult = {
  readonly DeletionId?: string;
  readonly TypeName?: string;
  readonly DeletionSummary?: InventoryDeletionSummary;
};

export const DeleteInventoryResult = Schema.Struct({
  DeletionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  DeletionSummary: Schema.optionalKey(InventoryDeletionSummary),
});

export type InvalidDeleteInventoryParametersException = {
  readonly Message?: string;
};

export const InvalidDeleteInventoryParametersException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidInventoryRequestException = { readonly Message?: string };

export const InvalidInventoryRequestException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidOptionException = { readonly Message?: string };

export const InvalidOptionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidTypeNameException = { readonly Message?: string };

export const InvalidTypeNameException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteMaintenanceWindowRequest = { readonly WindowId: string };

export const DeleteMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
});

export type DeleteMaintenanceWindowResult = { readonly WindowId?: string };

export const DeleteMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
});

export type DeleteOpsItemRequest = { readonly OpsItemId: string };

export const DeleteOpsItemRequest = Schema.Struct({
  OpsItemId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
});

export type DeleteOpsMetadataRequest = { readonly OpsMetadataArn: string };

export const DeleteOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
      }),
    ),
});

export type OpsMetadataNotFoundException = { readonly message?: string };

export const OpsMetadataNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteParameterRequest = { readonly Name: string };

export const DeleteParameterRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type ParameterNotFound = { readonly message?: string };

export const ParameterNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteParametersRequest = {
  readonly Names: globalThis.ReadonlyArray<string>;
};

export const DeleteParametersRequest = Schema.Struct({
  Names: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type DeleteParametersResult = {
  readonly DeletedParameters?: globalThis.ReadonlyArray<string>;
  readonly InvalidParameters?: globalThis.ReadonlyArray<string>;
};

export const DeleteParametersResult = Schema.Struct({
  DeletedParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  InvalidParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type DeletePatchBaselineRequest = { readonly BaselineId: string };

export const DeletePatchBaselineRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
});

export type DeletePatchBaselineResult = { readonly BaselineId?: string };

export const DeletePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
});

export type ResourceInUseException = { readonly Message?: string };

export const ResourceInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteResourceDataSyncRequest = {
  readonly SyncName: string;
  readonly SyncType?: string;
};

export const DeleteResourceDataSyncRequest = Schema.Struct({
  SyncName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type ResourceDataSyncNotFoundException = {
  readonly SyncName?: string;
  readonly SyncType?: string;
  readonly Message?: string;
};

export const ResourceDataSyncNotFoundException = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: string;
  readonly PolicyId: string;
  readonly PolicyHash: string;
  readonly DeletionMode?: DeletionMode;
};

export const DeleteResourcePolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  PolicyId: Schema.String,
  PolicyHash: Schema.String,
  DeletionMode: Schema.optionalKey(DeletionMode),
});

export type MalformedResourcePolicyDocumentException = {
  readonly Message?: string;
};

export const MalformedResourcePolicyDocumentException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourcePolicyConflictException = { readonly Message?: string };

export const ResourcePolicyConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourcePolicyInvalidParameterException = {
  readonly ParameterNames?: globalThis.ReadonlyArray<string>;
  readonly Message?: string;
};

export const ResourcePolicyInvalidParameterException = Schema.Struct({
  ParameterNames: Schema.optionalKey(Schema.Array(Schema.String)),
  Message: Schema.optionalKey(Schema.String),
});

export type ResourcePolicyNotFoundException = { readonly Message?: string };

export const ResourcePolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeregisterManagedInstanceRequest = { readonly InstanceId: string };

export const DeregisterManagedInstanceRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(124).annotate({
        expected: "a string with at most 124 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
      }),
    ),
});

export type DeregisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: string;
  readonly PatchGroup: string;
};

export const DeregisterPatchBaselineForPatchGroupRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
});

export type DeregisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: string;
  readonly PatchGroup?: string;
};

export const DeregisterPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  PatchGroup: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
});

export type DeregisterTargetFromMaintenanceWindowRequest = {
  readonly WindowId: string;
  readonly WindowTargetId: string;
  readonly Safe?: boolean;
};

export const DeregisterTargetFromMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  WindowTargetId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  Safe: Schema.optionalKey(Schema.Boolean),
});

export type DeregisterTargetFromMaintenanceWindowResult = {
  readonly WindowId?: string;
  readonly WindowTargetId?: string;
};

export const DeregisterTargetFromMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
});

export type TargetInUseException = { readonly Message?: string };

export const TargetInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeregisterTaskFromMaintenanceWindowRequest = {
  readonly WindowId: string;
  readonly WindowTaskId: string;
};

export const DeregisterTaskFromMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  WindowTaskId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
});

export type DeregisterTaskFromMaintenanceWindowResult = {
  readonly WindowId?: string;
  readonly WindowTaskId?: string;
};

export const DeregisterTaskFromMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
});

export type DescribeActivationsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<DescribeActivationsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeActivationsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(DescribeActivationsFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeActivationsResult = {
  readonly ActivationList?: globalThis.ReadonlyArray<Activation>;
  readonly NextToken?: string;
};

export const DescribeActivationsResult = Schema.Struct({
  ActivationList: Schema.optionalKey(Schema.Array(Activation)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidFilter = { readonly Message?: string };

export const InvalidFilter = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidNextToken = { readonly Message?: string };

export const InvalidNextToken = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAssociationRequest = {
  readonly Name?: string;
  readonly InstanceId?: string;
  readonly AssociationId?: string;
  readonly AssociationVersion?: string;
};

export const DescribeAssociationRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  AssociationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
});

export type DescribeAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const DescribeAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type InvalidAssociationVersion = { readonly Message?: string };

export const InvalidAssociationVersion = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAssociationExecutionTargetsRequest = {
  readonly AssociationId: string;
  readonly ExecutionId: string;
  readonly Filters?: globalThis.ReadonlyArray<AssociationExecutionTargetsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionTargetsRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  ExecutionId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(AssociationExecutionTargetsFilter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAssociationExecutionTargetsResult = {
  readonly AssociationExecutionTargets?: globalThis.ReadonlyArray<AssociationExecutionTarget>;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionTargetsResult = Schema.Struct({
  AssociationExecutionTargets: Schema.optionalKey(
    Schema.Array(AssociationExecutionTarget),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type AssociationExecutionDoesNotExist = { readonly Message?: string };

export const AssociationExecutionDoesNotExist = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAssociationExecutionsRequest = {
  readonly AssociationId: string;
  readonly Filters?: globalThis.ReadonlyArray<AssociationExecutionFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionsRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(AssociationExecutionFilter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAssociationExecutionsResult = {
  readonly AssociationExecutions?: globalThis.ReadonlyArray<AssociationExecution>;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionsResult = Schema.Struct({
  AssociationExecutions: Schema.optionalKey(Schema.Array(AssociationExecution)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAutomationExecutionsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<AutomationExecutionFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAutomationExecutionsRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(AutomationExecutionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAutomationExecutionsResult = {
  readonly AutomationExecutionMetadataList?: globalThis.ReadonlyArray<AutomationExecutionMetadata>;
  readonly NextToken?: string;
};

export const DescribeAutomationExecutionsResult = Schema.Struct({
  AutomationExecutionMetadataList: Schema.optionalKey(
    Schema.Array(AutomationExecutionMetadata),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidFilterKey = { readonly [x: string]: Schema.Json };

export const InvalidFilterKey = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidFilterValue = { readonly Message?: string };

export const InvalidFilterValue = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAutomationStepExecutionsRequest = {
  readonly AutomationExecutionId: string;
  readonly Filters?: globalThis.ReadonlyArray<StepExecutionFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ReverseOrder?: boolean;
};

export const DescribeAutomationStepExecutionsRequest = Schema.Struct({
  AutomationExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(StepExecutionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  ReverseOrder: Schema.optionalKey(Schema.Boolean),
});

export type DescribeAutomationStepExecutionsResult = {
  readonly StepExecutions?: globalThis.ReadonlyArray<StepExecution>;
  readonly NextToken?: string;
};

export const DescribeAutomationStepExecutionsResult = Schema.Struct({
  StepExecutions: Schema.optionalKey(Schema.Array(StepExecution)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type AutomationExecutionNotFoundException = {
  readonly Message?: string;
};

export const AutomationExecutionNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAvailablePatchesRequest = {
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAvailablePatchesRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(PatchOrchestratorFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAvailablePatchesResult = {
  readonly Patches?: globalThis.ReadonlyArray<Patch>;
  readonly NextToken?: string;
};

export const DescribeAvailablePatchesResult = Schema.Struct({
  Patches: Schema.optionalKey(Schema.Array(Patch)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDocumentRequest = {
  readonly Name: string;
  readonly DocumentVersion?: string;
  readonly VersionName?: string;
};

export const DescribeDocumentRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
});

export type DescribeDocumentResult = {
  readonly Document?: DocumentDescription;
};

export const DescribeDocumentResult = Schema.Struct({
  Document: Schema.optionalKey(DocumentDescription),
});

export type DescribeDocumentPermissionRequest = {
  readonly Name: string;
  readonly PermissionType: DocumentPermissionType;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeDocumentPermissionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  PermissionType: DocumentPermissionType,
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDocumentPermissionResponse = {
  readonly AccountIds?: globalThis.ReadonlyArray<string>;
  readonly AccountSharingInfoList?: globalThis.ReadonlyArray<AccountSharingInfo>;
  readonly NextToken?: string;
};

export const DescribeDocumentPermissionResponse = Schema.Struct({
  AccountIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[Aa][Ll][Ll]|[0-9]{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AccountSharingInfoList: Schema.optionalKey(Schema.Array(AccountSharingInfo)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidPermissionType = { readonly Message?: string };

export const InvalidPermissionType = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeEffectiveInstanceAssociationsRequest = {
  readonly InstanceId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeEffectiveInstanceAssociationsRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeEffectiveInstanceAssociationsResult = {
  readonly Associations?: globalThis.ReadonlyArray<InstanceAssociation>;
  readonly NextToken?: string;
};

export const DescribeEffectiveInstanceAssociationsResult = Schema.Struct({
  Associations: Schema.optionalKey(Schema.Array(InstanceAssociation)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeEffectivePatchesForPatchBaselineRequest = {
  readonly BaselineId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeEffectivePatchesForPatchBaselineRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeEffectivePatchesForPatchBaselineResult = {
  readonly EffectivePatches?: globalThis.ReadonlyArray<EffectivePatch>;
  readonly NextToken?: string;
};

export const DescribeEffectivePatchesForPatchBaselineResult = Schema.Struct({
  EffectivePatches: Schema.optionalKey(Schema.Array(EffectivePatch)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type UnsupportedOperatingSystem = { readonly Message?: string };

export const UnsupportedOperatingSystem = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeInstanceAssociationsStatusRequest = {
  readonly InstanceId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeInstanceAssociationsStatusRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstanceAssociationsStatusResult = {
  readonly InstanceAssociationStatusInfos?: globalThis.ReadonlyArray<InstanceAssociationStatusInfo>;
  readonly NextToken?: string;
};

export const DescribeInstanceAssociationsStatusResult = Schema.Struct({
  InstanceAssociationStatusInfos: Schema.optionalKey(
    Schema.Array(InstanceAssociationStatusInfo),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstanceInformationRequest = {
  readonly InstanceInformationFilterList?: globalThis.ReadonlyArray<InstanceInformationFilter>;
  readonly Filters?: globalThis.ReadonlyArray<InstanceInformationStringFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeInstanceInformationRequest = Schema.Struct({
  InstanceInformationFilterList: Schema.optionalKey(
    Schema.Array(InstanceInformationFilter).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(InstanceInformationStringFilter).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstanceInformationResult = {
  readonly InstanceInformationList?: globalThis.ReadonlyArray<InstanceInformation>;
  readonly NextToken?: string;
};

export const DescribeInstanceInformationResult = Schema.Struct({
  InstanceInformationList: Schema.optionalKey(
    Schema.Array(InstanceInformation),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidInstanceInformationFilterValue = {
  readonly message?: string;
};

export const InvalidInstanceInformationFilterValue = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeInstancePatchStatesRequest = {
  readonly InstanceIds: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchStatesRequest = Schema.Struct({
  InstanceIds: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type DescribeInstancePatchStatesResult = {
  readonly InstancePatchStates?: globalThis.ReadonlyArray<InstancePatchState>;
  readonly NextToken?: string;
};

export const DescribeInstancePatchStatesResult = Schema.Struct({
  InstancePatchStates: Schema.optionalKey(Schema.Array(InstancePatchState)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstancePatchStatesForPatchGroupRequest = {
  readonly PatchGroup: string;
  readonly Filters?: globalThis.ReadonlyArray<InstancePatchStateFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchStatesForPatchGroupRequest = Schema.Struct({
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(InstancePatchStateFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type DescribeInstancePatchStatesForPatchGroupResult = {
  readonly InstancePatchStates?: globalThis.ReadonlyArray<InstancePatchState>;
  readonly NextToken?: string;
};

export const DescribeInstancePatchStatesForPatchGroupResult = Schema.Struct({
  InstancePatchStates: Schema.optionalKey(
    Schema.Array(InstancePatchState)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstancePatchesRequest = {
  readonly InstanceId: string;
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchesRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(PatchOrchestratorFilter)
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
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type DescribeInstancePatchesResult = {
  readonly Patches?: globalThis.ReadonlyArray<PatchComplianceData>;
  readonly NextToken?: string;
};

export const DescribeInstancePatchesResult = Schema.Struct({
  Patches: Schema.optionalKey(Schema.Array(PatchComplianceData)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstancePropertiesRequest = {
  readonly InstancePropertyFilterList?: globalThis.ReadonlyArray<InstancePropertyFilter>;
  readonly FiltersWithOperator?: globalThis.ReadonlyArray<InstancePropertyStringFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeInstancePropertiesRequest = Schema.Struct({
  InstancePropertyFilterList: Schema.optionalKey(
    Schema.Array(InstancePropertyFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
  ),
  FiltersWithOperator: Schema.optionalKey(
    Schema.Array(InstancePropertyStringFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInstancePropertiesResult = {
  readonly InstanceProperties?: globalThis.ReadonlyArray<InstanceProperty>;
  readonly NextToken?: string;
};

export const DescribeInstancePropertiesResult = Schema.Struct({
  InstanceProperties: Schema.optionalKey(Schema.Array(InstanceProperty)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidInstancePropertyFilterValue = { readonly message?: string };

export const InvalidInstancePropertyFilterValue = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeInventoryDeletionsRequest = {
  readonly DeletionId?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInventoryDeletionsRequest = Schema.Struct({
  DeletionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeInventoryDeletionsResult = {
  readonly InventoryDeletions?: globalThis.ReadonlyArray<InventoryDeletionStatusItem>;
  readonly NextToken?: string;
};

export const DescribeInventoryDeletionsResult = Schema.Struct({
  InventoryDeletions: Schema.optionalKey(
    Schema.Array(InventoryDeletionStatusItem),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidDeletionIdException = { readonly Message?: string };

export const InvalidDeletionIdException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = {
  readonly WindowExecutionId: string;
  readonly TaskId: string;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequest =
  Schema.Struct({
    WindowExecutionId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
    TaskId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
    Filters: Schema.optionalKey(
      Schema.Array(MaintenanceWindowFilter)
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
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = {
  readonly WindowExecutionTaskInvocationIdentities?: globalThis.ReadonlyArray<MaintenanceWindowExecutionTaskInvocationIdentity>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsResult =
  Schema.Struct({
    WindowExecutionTaskInvocationIdentities: Schema.optionalKey(
      Schema.Array(MaintenanceWindowExecutionTaskInvocationIdentity),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeMaintenanceWindowExecutionTasksRequest = {
  readonly WindowExecutionId: string;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTasksRequest = Schema.Struct({
  WindowExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowExecutionTasksResult = {
  readonly WindowExecutionTaskIdentities?: globalThis.ReadonlyArray<MaintenanceWindowExecutionTaskIdentity>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTasksResult = Schema.Struct({
  WindowExecutionTaskIdentities: Schema.optionalKey(
    Schema.Array(MaintenanceWindowExecutionTaskIdentity),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowExecutionsRequest = {
  readonly WindowId: string;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionsRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowExecutionsResult = {
  readonly WindowExecutions?: globalThis.ReadonlyArray<MaintenanceWindowExecution>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionsResult = Schema.Struct({
  WindowExecutions: Schema.optionalKey(
    Schema.Array(MaintenanceWindowExecution),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowScheduleRequest = {
  readonly WindowId?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowScheduleRequest = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  ResourceType: Schema.optionalKey(MaintenanceWindowResourceType),
  Filters: Schema.optionalKey(
    Schema.Array(PatchOrchestratorFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowScheduleResult = {
  readonly ScheduledWindowExecutions?: globalThis.ReadonlyArray<ScheduledWindowExecution>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowScheduleResult = Schema.Struct({
  ScheduledWindowExecutions: Schema.optionalKey(
    Schema.Array(ScheduledWindowExecution),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowTargetsRequest = {
  readonly WindowId: string;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTargetsRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowTargetsResult = {
  readonly Targets?: globalThis.ReadonlyArray<MaintenanceWindowTarget>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTargetsResult = Schema.Struct({
  Targets: Schema.optionalKey(Schema.Array(MaintenanceWindowTarget)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowTasksRequest = {
  readonly WindowId: string;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTasksRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowTasksResult = {
  readonly Tasks?: globalThis.ReadonlyArray<MaintenanceWindowTask>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTasksResult = Schema.Struct({
  Tasks: Schema.optionalKey(Schema.Array(MaintenanceWindowTask)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowsRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowsResult = {
  readonly WindowIdentities?: globalThis.ReadonlyArray<MaintenanceWindowIdentity>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowsResult = Schema.Struct({
  WindowIdentities: Schema.optionalKey(Schema.Array(MaintenanceWindowIdentity)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowsForTargetRequest = {
  readonly Targets: globalThis.ReadonlyArray<Target>;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowsForTargetRequest = Schema.Struct({
  Targets: Schema.Array(Target)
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
  ResourceType: MaintenanceWindowResourceType,
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeMaintenanceWindowsForTargetResult = {
  readonly WindowIdentities?: globalThis.ReadonlyArray<MaintenanceWindowIdentityForTarget>;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowsForTargetResult = Schema.Struct({
  WindowIdentities: Schema.optionalKey(
    Schema.Array(MaintenanceWindowIdentityForTarget),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOpsItemsRequest = {
  readonly OpsItemFilters?: globalThis.ReadonlyArray<OpsItemFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeOpsItemsRequest = Schema.Struct({
  OpsItemFilters: Schema.optionalKey(Schema.Array(OpsItemFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOpsItemsResponse = {
  readonly NextToken?: string;
  readonly OpsItemSummaries?: globalThis.ReadonlyArray<OpsItemSummary>;
};

export const DescribeOpsItemsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  OpsItemSummaries: Schema.optionalKey(Schema.Array(OpsItemSummary)),
});

export type DescribeParametersRequest = {
  readonly Filters?: globalThis.ReadonlyArray<ParametersFilter>;
  readonly ParameterFilters?: globalThis.ReadonlyArray<ParameterStringFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Shared?: boolean;
};

export const DescribeParametersRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ParametersFilter)),
  ParameterFilters: Schema.optionalKey(Schema.Array(ParameterStringFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Shared: Schema.optionalKey(Schema.Boolean),
});

export type DescribeParametersResult = {
  readonly Parameters?: globalThis.ReadonlyArray<ParameterMetadata>;
  readonly NextToken?: string;
};

export const DescribeParametersResult = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(ParameterMetadata)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidFilterOption = { readonly message?: string };

export const InvalidFilterOption = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribePatchBaselinesRequest = {
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribePatchBaselinesRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(PatchOrchestratorFilter)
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePatchBaselinesResult = {
  readonly BaselineIdentities?: globalThis.ReadonlyArray<PatchBaselineIdentity>;
  readonly NextToken?: string;
};

export const DescribePatchBaselinesResult = Schema.Struct({
  BaselineIdentities: Schema.optionalKey(Schema.Array(PatchBaselineIdentity)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePatchGroupStateRequest = { readonly PatchGroup: string };

export const DescribePatchGroupStateRequest = Schema.Struct({
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
});

export type DescribePatchGroupStateResult = {
  readonly Instances?: number;
  readonly InstancesWithInstalledPatches?: number;
  readonly InstancesWithInstalledOtherPatches?: number;
  readonly InstancesWithInstalledPendingRebootPatches?: number;
  readonly InstancesWithInstalledRejectedPatches?: number;
  readonly InstancesWithMissingPatches?: number;
  readonly InstancesWithFailedPatches?: number;
  readonly InstancesWithNotApplicablePatches?: number;
  readonly InstancesWithUnreportedNotApplicablePatches?: number;
  readonly InstancesWithCriticalNonCompliantPatches?: number;
  readonly InstancesWithSecurityNonCompliantPatches?: number;
  readonly InstancesWithOtherNonCompliantPatches?: number;
  readonly InstancesWithAvailableSecurityUpdates?: number;
};

export const DescribePatchGroupStateResult = Schema.Struct({
  Instances: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithInstalledPatches: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithInstalledOtherPatches: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithInstalledPendingRebootPatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithInstalledRejectedPatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithMissingPatches: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithFailedPatches: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithNotApplicablePatches: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithUnreportedNotApplicablePatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithCriticalNonCompliantPatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithSecurityNonCompliantPatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithOtherNonCompliantPatches: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  InstancesWithAvailableSecurityUpdates: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type DescribePatchGroupsRequest = {
  readonly MaxResults?: number;
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: string;
};

export const DescribePatchGroupsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  Filters: Schema.optionalKey(
    Schema.Array(PatchOrchestratorFilter)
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
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePatchGroupsResult = {
  readonly Mappings?: globalThis.ReadonlyArray<PatchGroupPatchBaselineMapping>;
  readonly NextToken?: string;
};

export const DescribePatchGroupsResult = Schema.Struct({
  Mappings: Schema.optionalKey(Schema.Array(PatchGroupPatchBaselineMapping)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePatchPropertiesRequest = {
  readonly OperatingSystem: OperatingSystem;
  readonly Property: PatchProperty;
  readonly PatchSet?: PatchSet;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribePatchPropertiesRequest = Schema.Struct({
  OperatingSystem: OperatingSystem,
  Property: PatchProperty,
  PatchSet: Schema.optionalKey(PatchSet),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePatchPropertiesResult = {
  readonly Properties?: globalThis.ReadonlyArray<PatchPropertyEntry>;
  readonly NextToken?: string;
};

export const DescribePatchPropertiesResult = Schema.Struct({
  Properties: Schema.optionalKey(Schema.Array(PatchPropertyEntry)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeSessionsRequest = {
  readonly State: SessionState;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<SessionFilter>;
};

export const DescribeSessionsRequest = Schema.Struct({
  State: SessionState,
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(
    Schema.Array(SessionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
});

export type DescribeSessionsResponse = {
  readonly Sessions?: globalThis.ReadonlyArray<Session>;
  readonly NextToken?: string;
};

export const DescribeSessionsResponse = Schema.Struct({
  Sessions: Schema.optionalKey(Schema.Array(Session)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DisassociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: string;
  readonly AssociationId: string;
};

export const DisassociateOpsItemRelatedItemRequest = Schema.Struct({
  OpsItemId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
  AssociationId: Schema.String,
});

export type OpsItemRelatedItemAssociationNotFoundException = {
  readonly Message?: string;
};

export const OpsItemRelatedItemAssociationNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetAccessTokenRequest = { readonly AccessRequestId: string };

export const GetAccessTokenRequest = Schema.Struct({
  AccessRequestId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
});

export type GetAccessTokenResponse = {
  readonly Credentials?: Credentials;
  readonly AccessRequestStatus?: AccessRequestStatus;
};

export const GetAccessTokenResponse = Schema.Struct({
  Credentials: Schema.optionalKey(Credentials),
  AccessRequestStatus: Schema.optionalKey(AccessRequestStatus),
});

export type AccessDeniedException = { readonly Message: string };

export const AccessDeniedException = Schema.Struct({ Message: Schema.String });

export type ThrottlingException = {
  readonly Message: string;
  readonly QuotaCode?: string;
  readonly ServiceCode?: string;
};

export const ThrottlingException = Schema.Struct({
  Message: Schema.String,
  QuotaCode: Schema.optionalKey(Schema.String),
  ServiceCode: Schema.optionalKey(Schema.String),
});

export type ValidationException = {
  readonly Message?: string;
  readonly ReasonCode?: string;
};

export const ValidationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ReasonCode: Schema.optionalKey(Schema.String),
});

export type GetAutomationExecutionRequest = {
  readonly AutomationExecutionId: string;
};

export const GetAutomationExecutionRequest = Schema.Struct({
  AutomationExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type GetAutomationExecutionResult = {
  readonly AutomationExecution?: AutomationExecution;
};

export const GetAutomationExecutionResult = Schema.Struct({
  AutomationExecution: Schema.optionalKey(AutomationExecution),
});

export type GetCalendarStateRequest = {
  readonly CalendarNames: globalThis.ReadonlyArray<string>;
  readonly AtTime?: string;
};

export const GetCalendarStateRequest = Schema.Struct({
  CalendarNames: Schema.Array(Schema.String),
  AtTime: Schema.optionalKey(Schema.String),
});

export type GetCalendarStateResponse = {
  readonly State?: CalendarState;
  readonly AtTime?: string;
  readonly NextTransitionTime?: string;
};

export const GetCalendarStateResponse = Schema.Struct({
  State: Schema.optionalKey(CalendarState),
  AtTime: Schema.optionalKey(Schema.String),
  NextTransitionTime: Schema.optionalKey(Schema.String),
});

export type InvalidDocumentType = { readonly Message?: string };

export const InvalidDocumentType = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedCalendarException = { readonly Message?: string };

export const UnsupportedCalendarException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetCloudConnectorRequest = { readonly CloudConnectorId: string };

export const GetCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
});

export type GetCloudConnectorResult = {
  readonly CloudConnectorArn?: string;
  readonly DisplayName?: string;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly ConfigConnectorArn?: string;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const GetCloudConnectorResult = Schema.Struct({
  CloudConnectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-cn|-us-gov)?:ssm:([^:]+):\\d{12}:cloud-connector\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-cn|-us-gov)?:ssm:([^:]+):\\d{12}:cloud-connector\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        }),
      ),
  ),
  DisplayName: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
        }),
      ),
  ),
  Configuration: Schema.optionalKey(CloudConnectorConfiguration),
  ConfigConnectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
        }),
      ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetCommandInvocationRequest = {
  readonly CommandId: string;
  readonly InstanceId: string;
  readonly PluginName?: string;
};

export const GetCommandInvocationRequest = Schema.Struct({
  CommandId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  PluginName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ),
  ),
});

export type GetCommandInvocationResult = {
  readonly CommandId?: string;
  readonly InstanceId?: string;
  readonly Comment?: string;
  readonly DocumentName?: string;
  readonly DocumentVersion?: string;
  readonly PluginName?: string;
  readonly ResponseCode?: number;
  readonly ExecutionStartDateTime?: string;
  readonly ExecutionElapsedTime?: string;
  readonly ExecutionEndDateTime?: string;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: string;
  readonly StandardOutputContent?: string;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorContent?: string;
  readonly StandardErrorUrl?: string;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const GetCommandInvocationResult = Schema.Struct({
  CommandId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  PluginName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ),
  ),
  ResponseCode: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ExecutionStartDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      }),
    ),
  ),
  ExecutionElapsedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      }),
    ),
  ),
  ExecutionEndDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      }),
    ),
  ),
  Status: Schema.optionalKey(CommandInvocationStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  StandardOutputContent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(24000).annotate({
        expected: "a string with at most 24000 code points",
      }),
    ),
  ),
  StandardOutputUrl: Schema.optionalKey(Schema.String),
  StandardErrorContent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8000).annotate({
        expected: "a string with at most 8000 code points",
      }),
    ),
  ),
  StandardErrorUrl: Schema.optionalKey(Schema.String),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
});

export type InvalidPluginName = { readonly [x: string]: Schema.Json };

export const InvalidPluginName = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvocationDoesNotExist = { readonly [x: string]: Schema.Json };

export const InvocationDoesNotExist = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type GetConnectionStatusRequest = { readonly Target: string };

export const GetConnectionStatusRequest = Schema.Struct({
  Target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
  ),
});

export type GetConnectionStatusResponse = {
  readonly Target?: string;
  readonly Status?: ConnectionStatus;
};

export const GetConnectionStatusResponse = Schema.Struct({
  Target: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(400).annotate({
        expected: "a string with at most 400 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ConnectionStatus),
});

export type GetDefaultPatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
};

export const GetDefaultPatchBaselineRequest = Schema.Struct({
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetDefaultPatchBaselineResult = {
  readonly BaselineId?: string;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetDefaultPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetDeployablePatchSnapshotForInstanceRequest = {
  readonly InstanceId: string;
  readonly SnapshotId: string;
  readonly BaselineOverride?: BaselineOverride;
  readonly UseS3DualStackEndpoint?: boolean;
};

export const GetDeployablePatchSnapshotForInstanceRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  SnapshotId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  BaselineOverride: Schema.optionalKey(BaselineOverride),
  UseS3DualStackEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetDeployablePatchSnapshotForInstanceResult = {
  readonly InstanceId?: string;
  readonly SnapshotId?: string;
  readonly SnapshotDownloadUrl?: string;
  readonly Product?: string;
};

export const GetDeployablePatchSnapshotForInstanceResult = Schema.Struct({
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  SnapshotDownloadUrl: Schema.optionalKey(Schema.String),
  Product: Schema.optionalKey(Schema.String),
});

export type UnsupportedFeatureRequiredException = { readonly Message?: string };

export const UnsupportedFeatureRequiredException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetDocumentRequest = {
  readonly Name: string;
  readonly VersionName?: string;
  readonly DocumentVersion?: string;
  readonly DocumentFormat?: DocumentFormat;
};

export const GetDocumentRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
});

export type GetDocumentResult = {
  readonly Name?: string;
  readonly CreatedDate?: number;
  readonly DisplayName?: string;
  readonly VersionName?: string;
  readonly DocumentVersion?: string;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly Content?: string;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly AttachmentsContent?: globalThis.ReadonlyArray<AttachmentContent>;
  readonly ReviewStatus?: ReviewStatus;
};

export const GetDocumentResult = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Status: Schema.optionalKey(DocumentStatus),
  StatusInformation: Schema.optionalKey(Schema.String),
  Content: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  DocumentType: Schema.optionalKey(DocumentType),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  Requires: Schema.optionalKey(
    Schema.Array(DocumentRequires).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  AttachmentsContent: Schema.optionalKey(Schema.Array(AttachmentContent)),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
});

export type GetExecutionPreviewRequest = {
  readonly ExecutionPreviewId: string;
};

export const GetExecutionPreviewRequest = Schema.Struct({
  ExecutionPreviewId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      }),
    ),
});

export type GetExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: string;
  readonly EndedAt?: number;
  readonly Status?: ExecutionPreviewStatus;
  readonly StatusMessage?: string;
  readonly ExecutionPreview?: ExecutionPreview;
};

export const GetExecutionPreviewResponse = Schema.Struct({
  ExecutionPreviewId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
        }),
      ),
  ),
  EndedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(ExecutionPreviewStatus),
  StatusMessage: Schema.optionalKey(Schema.String),
  ExecutionPreview: Schema.optionalKey(ExecutionPreview),
});

export type GetInventoryRequest = {
  readonly Filters?: globalThis.ReadonlyArray<InventoryFilter>;
  readonly Aggregators?: globalThis.ReadonlyArray<InventoryAggregator>;
  readonly ResultAttributes?: globalThis.ReadonlyArray<ResultAttribute>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const GetInventoryRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(InventoryFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Aggregators: Schema.optionalKey(
    Schema.Array(InventoryAggregator)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ResultAttributes: Schema.optionalKey(
    Schema.Array(ResultAttribute)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type GetInventoryResult = {
  readonly Entities?: globalThis.ReadonlyArray<InventoryResultEntity>;
  readonly NextToken?: string;
};

export const GetInventoryResult = Schema.Struct({
  Entities: Schema.optionalKey(Schema.Array(InventoryResultEntity)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidAggregatorException = { readonly Message?: string };

export const InvalidAggregatorException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidInventoryGroupException = { readonly Message?: string };

export const InvalidInventoryGroupException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidResultAttributeException = { readonly Message?: string };

export const InvalidResultAttributeException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetInventorySchemaRequest = {
  readonly TypeName?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly Aggregator?: boolean;
  readonly SubType?: boolean;
};

export const GetInventorySchemaRequest = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
  ),
  Aggregator: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  SubType: Schema.optionalKey(Schema.Boolean),
});

export type GetInventorySchemaResult = {
  readonly Schemas?: globalThis.ReadonlyArray<InventoryItemSchema>;
  readonly NextToken?: string;
};

export const GetInventorySchemaResult = Schema.Struct({
  Schemas: Schema.optionalKey(Schema.Array(InventoryItemSchema)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetMaintenanceWindowRequest = { readonly WindowId: string };

export const GetMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
});

export type GetMaintenanceWindowResult = {
  readonly WindowId?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: string;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly NextExecutionTime?: string;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly AllowUnassociatedTargets?: boolean;
  readonly Enabled?: boolean;
  readonly CreatedDate?: number;
  readonly ModifiedDate?: number;
};

export const GetMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ScheduleTimezone: Schema.optionalKey(Schema.String),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  NextExecutionTime: Schema.optionalKey(Schema.String),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  Cutoff: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  AllowUnassociatedTargets: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: string;
};

export const GetMaintenanceWindowExecutionRequest = Schema.Struct({
  WindowExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
});

export type GetMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: string;
  readonly TaskIds?: globalThis.ReadonlyArray<string>;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const GetMaintenanceWindowExecutionResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          }),
        ),
    ),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetMaintenanceWindowExecutionTaskRequest = {
  readonly WindowExecutionId: string;
  readonly TaskId: string;
};

export const GetMaintenanceWindowExecutionTaskRequest = Schema.Struct({
  WindowExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  TaskId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
});

export type GetMaintenanceWindowExecutionTaskResult = {
  readonly WindowExecutionId?: string;
  readonly TaskExecutionId?: string;
  readonly TaskArn?: string;
  readonly ServiceRole?: string;
  readonly Type?: MaintenanceWindowTaskType;
  readonly TaskParameters?: globalThis.ReadonlyArray<MaintenanceWindowTaskParameters>;
  readonly Priority?: number;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const GetMaintenanceWindowExecutionTaskResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ServiceRole: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(MaintenanceWindowTaskType),
  TaskParameters: Schema.optionalKey(
    Schema.Array(MaintenanceWindowTaskParameters).annotate({
      format: "password",
    }),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TriggeredAlarms: Schema.optionalKey(
    Schema.Array(AlarmStateInformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type GetMaintenanceWindowExecutionTaskInvocationRequest = {
  readonly WindowExecutionId: string;
  readonly TaskId: string;
  readonly InvocationId: string;
};

export const GetMaintenanceWindowExecutionTaskInvocationRequest = Schema.Struct(
  {
    WindowExecutionId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
    TaskId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
    InvocationId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  },
);

export type GetMaintenanceWindowExecutionTaskInvocationResult = {
  readonly WindowExecutionId?: string;
  readonly TaskExecutionId?: string;
  readonly InvocationId?: string;
  readonly ExecutionId?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly OwnerInformation?: string;
  readonly WindowTargetId?: string;
};

export const GetMaintenanceWindowExecutionTaskInvocationResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  TaskExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  InvocationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  ExecutionId: Schema.optionalKey(Schema.String),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  Parameters: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
});

export type GetMaintenanceWindowTaskRequest = {
  readonly WindowId: string;
  readonly WindowTaskId: string;
};

export const GetMaintenanceWindowTaskRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  WindowTaskId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
});

export type GetMaintenanceWindowTaskResult = {
  readonly WindowId?: string;
  readonly WindowTaskId?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: string;
  readonly ServiceRoleArn?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: string;
  readonly Description?: string;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const GetMaintenanceWindowTaskResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
  TaskInvocationParameters: Schema.optionalKey(
    MaintenanceWindowTaskInvocationParameters,
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type GetOpsItemRequest = {
  readonly OpsItemId: string;
  readonly OpsItemArn?: string;
};

export const GetOpsItemRequest = Schema.Struct({
  OpsItemId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
  OpsItemArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
        }),
      ),
  ),
});

export type GetOpsItemResponse = { readonly OpsItem?: OpsItem };

export const GetOpsItemResponse = Schema.Struct({
  OpsItem: Schema.optionalKey(OpsItem),
});

export type GetOpsMetadataRequest = {
  readonly OpsMetadataArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetOpsMetadataResult = {
  readonly ResourceId?: string;
  readonly Metadata?: MetadataMap;
  readonly NextToken?: string;
};

export const GetOpsMetadataResult = Schema.Struct({
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Metadata: Schema.optionalKey(MetadataMap),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetOpsSummaryRequest = {
  readonly SyncName?: string;
  readonly Filters?: globalThis.ReadonlyArray<OpsFilter>;
  readonly Aggregators?: globalThis.ReadonlyArray<OpsAggregator>;
  readonly ResultAttributes?: globalThis.ReadonlyArray<OpsResultAttribute>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const GetOpsSummaryRequest = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(OpsFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Aggregators: Schema.optionalKey(
    Schema.Array(OpsAggregator)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
  ),
  ResultAttributes: Schema.optionalKey(
    Schema.Array(OpsResultAttribute).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type GetOpsSummaryResult = {
  readonly Entities?: globalThis.ReadonlyArray<OpsEntity>;
  readonly NextToken?: string;
};

export const GetOpsSummaryResult = Schema.Struct({
  Entities: Schema.optionalKey(Schema.Array(OpsEntity)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetParameterRequest = {
  readonly Name: string;
  readonly WithDecryption?: boolean;
};

export const GetParameterRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  WithDecryption: Schema.optionalKey(Schema.Boolean),
});

export type GetParameterResult = { readonly Parameter?: Parameter };

export const GetParameterResult = Schema.Struct({
  Parameter: Schema.optionalKey(Parameter),
});

export type InvalidKeyId = { readonly message?: string };

export const InvalidKeyId = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ParameterVersionNotFound = { readonly message?: string };

export const ParameterVersionNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetParameterHistoryRequest = {
  readonly Name: string;
  readonly WithDecryption?: boolean;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetParameterHistoryRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  WithDecryption: Schema.optionalKey(Schema.Boolean),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetParameterHistoryResult = {
  readonly Parameters?: globalThis.ReadonlyArray<ParameterHistory>;
  readonly NextToken?: string;
};

export const GetParameterHistoryResult = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(ParameterHistory)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetParametersRequest = {
  readonly Names: globalThis.ReadonlyArray<string>;
  readonly WithDecryption?: boolean;
};

export const GetParametersRequest = Schema.Struct({
  Names: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  WithDecryption: Schema.optionalKey(Schema.Boolean),
});

export type GetParametersResult = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly InvalidParameters?: globalThis.ReadonlyArray<string>;
};

export const GetParametersResult = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
  InvalidParameters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type GetParametersByPathRequest = {
  readonly Path: string;
  readonly Recursive?: boolean;
  readonly ParameterFilters?: globalThis.ReadonlyArray<ParameterStringFilter>;
  readonly WithDecryption?: boolean;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetParametersByPathRequest = Schema.Struct({
  Path: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Recursive: Schema.optionalKey(Schema.Boolean),
  ParameterFilters: Schema.optionalKey(Schema.Array(ParameterStringFilter)),
  WithDecryption: Schema.optionalKey(Schema.Boolean),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetParametersByPathResult = {
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly NextToken?: string;
};

export const GetParametersByPathResult = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetPatchBaselineRequest = { readonly BaselineId: string };

export const GetPatchBaselineRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
});

export type GetPatchBaselineResult = {
  readonly BaselineId?: string;
  readonly Name?: string;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<string>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly PatchGroups?: globalThis.ReadonlyArray<string>;
  readonly CreatedDate?: number;
  readonly ModifiedDate?: number;
  readonly Description?: string;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const GetPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(PatchAction),
  PatchGroups: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
          }),
        ),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    PatchComplianceStatus,
  ),
});

export type GetPatchBaselineForPatchGroupRequest = {
  readonly PatchGroup: string;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupRequest = Schema.Struct({
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: string;
  readonly PatchGroup?: string;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  PatchGroup: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetResourcePoliciesRequest = {
  readonly ResourceArn: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const GetResourcePoliciesRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type GetResourcePoliciesResponse = {
  readonly NextToken?: string;
  readonly Policies?: globalThis.ReadonlyArray<GetResourcePoliciesResponseEntry>;
};

export const GetResourcePoliciesResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Policies: Schema.optionalKey(Schema.Array(GetResourcePoliciesResponseEntry)),
});

export type GetServiceSettingRequest = { readonly SettingId: string };

export const GetServiceSettingRequest = Schema.Struct({
  SettingId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type GetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const GetServiceSettingResult = Schema.Struct({
  ServiceSetting: Schema.optionalKey(ServiceSetting),
});

export type ServiceSettingNotFound = { readonly Message?: string };

export const ServiceSettingNotFound = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type LabelParameterVersionRequest = {
  readonly Name: string;
  readonly ParameterVersion?: number;
  readonly Labels: globalThis.ReadonlyArray<string>;
};

export const LabelParameterVersionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ParameterVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Labels: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type LabelParameterVersionResult = {
  readonly InvalidLabels?: globalThis.ReadonlyArray<string>;
  readonly ParameterVersion?: number;
};

export const LabelParameterVersionResult = Schema.Struct({
  InvalidLabels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ParameterVersion: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ParameterVersionLabelLimitExceeded = { readonly message?: string };

export const ParameterVersionLabelLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListAssociationVersionsRequest = {
  readonly AssociationId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAssociationVersionsRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAssociationVersionsResult = {
  readonly AssociationVersions?: globalThis.ReadonlyArray<AssociationVersionInfo>;
  readonly NextToken?: string;
};

export const ListAssociationVersionsResult = Schema.Struct({
  AssociationVersions: Schema.optionalKey(
    Schema.Array(AssociationVersionInfo).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAssociationsRequest = {
  readonly AssociationFilterList?: globalThis.ReadonlyArray<AssociationFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAssociationsRequest = Schema.Struct({
  AssociationFilterList: Schema.optionalKey(
    Schema.Array(AssociationFilter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAssociationsResult = {
  readonly Associations?: globalThis.ReadonlyArray<Association>;
  readonly NextToken?: string;
};

export const ListAssociationsResult = Schema.Struct({
  Associations: Schema.optionalKey(Schema.Array(Association)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListCloudConnectorsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<CloudConnectorFilter>;
};

export const ListCloudConnectorsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(
    Schema.Array(CloudConnectorFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type ListCloudConnectorsResult = {
  readonly CloudConnectors?: globalThis.ReadonlyArray<CloudConnectorSummary>;
  readonly NextToken?: string;
};

export const ListCloudConnectorsResult = Schema.Struct({
  CloudConnectors: Schema.optionalKey(Schema.Array(CloudConnectorSummary)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListCommandInvocationsRequest = {
  readonly CommandId?: string;
  readonly InstanceId?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<CommandFilter>;
  readonly Details?: boolean;
};

export const ListCommandInvocationsRequest = Schema.Struct({
  CommandId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(
    Schema.Array(CommandFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Details: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListCommandInvocationsResult = {
  readonly CommandInvocations?: globalThis.ReadonlyArray<CommandInvocation>;
  readonly NextToken?: string;
};

export const ListCommandInvocationsResult = Schema.Struct({
  CommandInvocations: Schema.optionalKey(Schema.Array(CommandInvocation)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListCommandsRequest = {
  readonly CommandId?: string;
  readonly InstanceId?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<CommandFilter>;
};

export const ListCommandsRequest = Schema.Struct({
  CommandId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(
    Schema.Array(CommandFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
});

export type ListCommandsResult = {
  readonly Commands?: globalThis.ReadonlyArray<Command>;
  readonly NextToken?: string;
};

export const ListCommandsResult = Schema.Struct({
  Commands: Schema.optionalKey(Schema.Array(Command)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListComplianceItemsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<ComplianceStringFilter>;
  readonly ResourceIds?: globalThis.ReadonlyArray<string>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListComplianceItemsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
  ResourceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListComplianceItemsResult = {
  readonly ComplianceItems?: globalThis.ReadonlyArray<ComplianceItem>;
  readonly NextToken?: string;
};

export const ListComplianceItemsResult = Schema.Struct({
  ComplianceItems: Schema.optionalKey(Schema.Array(ComplianceItem)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListComplianceSummariesRequest = {
  readonly Filters?: globalThis.ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListComplianceSummariesRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListComplianceSummariesResult = {
  readonly ComplianceSummaryItems?: globalThis.ReadonlyArray<ComplianceSummaryItem>;
  readonly NextToken?: string;
};

export const ListComplianceSummariesResult = Schema.Struct({
  ComplianceSummaryItems: Schema.optionalKey(
    Schema.Array(ComplianceSummaryItem),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentMetadataHistoryRequest = {
  readonly Name: string;
  readonly DocumentVersion?: string;
  readonly Metadata: DocumentMetadataEnum;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDocumentMetadataHistoryRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Metadata: DocumentMetadataEnum,
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListDocumentMetadataHistoryResponse = {
  readonly Name?: string;
  readonly DocumentVersion?: string;
  readonly Author?: string;
  readonly Metadata?: DocumentMetadataResponseInfo;
  readonly NextToken?: string;
};

export const ListDocumentMetadataHistoryResponse = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Author: Schema.optionalKey(Schema.String),
  Metadata: Schema.optionalKey(DocumentMetadataResponseInfo),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentVersionsRequest = {
  readonly Name: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListDocumentVersionsRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentVersionsResult = {
  readonly DocumentVersions?: globalThis.ReadonlyArray<DocumentVersionInfo>;
  readonly NextToken?: string;
};

export const ListDocumentVersionsResult = Schema.Struct({
  DocumentVersions: Schema.optionalKey(
    Schema.Array(DocumentVersionInfo).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentsRequest = {
  readonly DocumentFilterList?: globalThis.ReadonlyArray<DocumentFilter>;
  readonly Filters?: globalThis.ReadonlyArray<DocumentKeyValuesFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListDocumentsRequest = Schema.Struct({
  DocumentFilterList: Schema.optionalKey(
    Schema.Array(DocumentFilter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(DocumentKeyValuesFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentsResult = {
  readonly DocumentIdentifiers?: globalThis.ReadonlyArray<DocumentIdentifier>;
  readonly NextToken?: string;
};

export const ListDocumentsResult = Schema.Struct({
  DocumentIdentifiers: Schema.optionalKey(Schema.Array(DocumentIdentifier)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListInventoryEntriesRequest = {
  readonly InstanceId: string;
  readonly TypeName: string;
  readonly Filters?: globalThis.ReadonlyArray<InventoryFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListInventoryEntriesRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  TypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      }),
    ),
  Filters: Schema.optionalKey(
    Schema.Array(InventoryFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListInventoryEntriesResult = {
  readonly TypeName?: string;
  readonly InstanceId?: string;
  readonly SchemaVersion?: string;
  readonly CaptureTime?: string;
  readonly Entries?: globalThis.ReadonlyArray<InventoryItemEntry>;
  readonly NextToken?: string;
};

export const ListInventoryEntriesResult = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
      }),
    ),
  ),
  SchemaVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
      }),
    ),
  ),
  CaptureTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      }),
    ),
  ),
  Entries: Schema.optionalKey(
    Schema.Array(InventoryItemEntry)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListNodesRequest = {
  readonly SyncName?: string;
  readonly Filters?: globalThis.ReadonlyArray<NodeFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListNodesRequest = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(NodeFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListNodesResult = {
  readonly Nodes?: globalThis.ReadonlyArray<Node>;
  readonly NextToken?: string;
};

export const ListNodesResult = Schema.Struct({
  Nodes: Schema.optionalKey(
    Schema.Array(Node)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type UnsupportedOperationException = { readonly Message?: string };

export const UnsupportedOperationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ListNodesSummaryRequest = {
  readonly SyncName?: string;
  readonly Filters?: globalThis.ReadonlyArray<NodeFilter>;
  readonly Aggregators: globalThis.ReadonlyArray<NodeAggregator>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListNodesSummaryRequest = Schema.Struct({
  SyncName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(NodeFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  Aggregators: Schema.Array(NodeAggregator)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListNodesSummaryResult = {
  readonly Summary?: globalThis.ReadonlyArray<NodeSummary>;
  readonly NextToken?: string;
};

export const ListNodesSummaryResult = Schema.Struct({
  Summary: Schema.optionalKey(
    Schema.Array(NodeSummary)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListOpsItemEventsRequest = {
  readonly Filters?: globalThis.ReadonlyArray<OpsItemEventFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListOpsItemEventsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(OpsItemEventFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListOpsItemEventsResponse = {
  readonly NextToken?: string;
  readonly Summaries?: globalThis.ReadonlyArray<OpsItemEventSummary>;
};

export const ListOpsItemEventsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Summaries: Schema.optionalKey(Schema.Array(OpsItemEventSummary)),
});

export type ListOpsItemRelatedItemsRequest = {
  readonly OpsItemId?: string;
  readonly Filters?: globalThis.ReadonlyArray<OpsItemRelatedItemsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListOpsItemRelatedItemsRequest = Schema.Struct({
  OpsItemId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
  Filters: Schema.optionalKey(Schema.Array(OpsItemRelatedItemsFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListOpsItemRelatedItemsResponse = {
  readonly NextToken?: string;
  readonly Summaries?: globalThis.ReadonlyArray<OpsItemRelatedItemSummary>;
};

export const ListOpsItemRelatedItemsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Summaries: Schema.optionalKey(Schema.Array(OpsItemRelatedItemSummary)),
});

export type ListOpsMetadataRequest = {
  readonly Filters?: globalThis.ReadonlyArray<OpsMetadataFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListOpsMetadataRequest = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(OpsMetadataFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListOpsMetadataResult = {
  readonly OpsMetadataList?: globalThis.ReadonlyArray<OpsMetadata>;
  readonly NextToken?: string;
};

export const ListOpsMetadataResult = Schema.Struct({
  OpsMetadataList: Schema.optionalKey(
    Schema.Array(OpsMetadata)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResourceComplianceSummariesRequest = {
  readonly Filters?: globalThis.ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourceComplianceSummariesRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListResourceComplianceSummariesResult = {
  readonly ResourceComplianceSummaryItems?: globalThis.ReadonlyArray<ResourceComplianceSummaryItem>;
  readonly NextToken?: string;
};

export const ListResourceComplianceSummariesResult = Schema.Struct({
  ResourceComplianceSummaryItems: Schema.optionalKey(
    Schema.Array(ResourceComplianceSummaryItem),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResourceDataSyncRequest = {
  readonly SyncType?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourceDataSyncRequest = Schema.Struct({
  SyncType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListResourceDataSyncResult = {
  readonly ResourceDataSyncItems?: globalThis.ReadonlyArray<ResourceDataSyncItem>;
  readonly NextToken?: string;
};

export const ListResourceDataSyncResult = Schema.Struct({
  ResourceDataSyncItems: Schema.optionalKey(Schema.Array(ResourceDataSyncItem)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceType: ResourceTypeForTagging,
  ResourceId: Schema.String,
});

export type ListTagsForResourceResult = {
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResult = Schema.Struct({
  TagList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type ModifyDocumentPermissionRequest = {
  readonly Name: string;
  readonly PermissionType: DocumentPermissionType;
  readonly AccountIdsToAdd?: globalThis.ReadonlyArray<string>;
  readonly AccountIdsToRemove?: globalThis.ReadonlyArray<string>;
  readonly SharedDocumentVersion?: string;
};

export const ModifyDocumentPermissionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  PermissionType: DocumentPermissionType,
  AccountIdsToAdd: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[Aa][Ll][Ll]|[0-9]{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AccountIdsToRemove: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[Aa][Ll][Ll]|[0-9]{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  SharedDocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(8).annotate({
          expected: "a string with at most 8 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|[$]ALL)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|[$]ALL)$",
        }),
      ),
  ),
});

export type DocumentPermissionLimit = { readonly Message?: string };

export const DocumentPermissionLimit = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutComplianceItemsRequest = {
  readonly ResourceId: string;
  readonly ResourceType: string;
  readonly ComplianceType: string;
  readonly ExecutionSummary: ComplianceExecutionSummary;
  readonly Items: globalThis.ReadonlyArray<ComplianceItemEntry>;
  readonly ItemContentHash?: string;
  readonly UploadType?: ComplianceUploadType;
};

export const PutComplianceItemsRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  ComplianceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
      }),
    ),
  ExecutionSummary: ComplianceExecutionSummary,
  Items: Schema.Array(ComplianceItemEntry)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  ItemContentHash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  UploadType: Schema.optionalKey(ComplianceUploadType),
});

export type ComplianceTypeCountLimitExceededException = {
  readonly Message?: string;
};

export const ComplianceTypeCountLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidItemContentException = {
  readonly TypeName?: string;
  readonly Message?: string;
};

export const InvalidItemContentException = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  Message: Schema.optionalKey(Schema.String),
});

export type ItemSizeLimitExceededException = {
  readonly TypeName?: string;
  readonly Message?: string;
};

export const ItemSizeLimitExceededException = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  Message: Schema.optionalKey(Schema.String),
});

export type TotalSizeLimitExceededException = { readonly Message?: string };

export const TotalSizeLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutInventoryRequest = {
  readonly InstanceId: string;
  readonly Items: globalThis.ReadonlyArray<InventoryItem>;
};

export const PutInventoryRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  Items: Schema.Array(InventoryItem)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(30).annotate({
        expected: "a value with a length of at most 30",
      }),
    ),
});

export type PutInventoryResult = { readonly Message?: string };

export const PutInventoryResult = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CustomSchemaCountLimitExceededException = {
  readonly Message?: string;
};

export const CustomSchemaCountLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidInventoryItemContextException = {
  readonly Message?: string;
};

export const InvalidInventoryItemContextException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ItemContentMismatchException = {
  readonly TypeName?: string;
  readonly Message?: string;
};

export const ItemContentMismatchException = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  Message: Schema.optionalKey(Schema.String),
});

export type SubTypeCountLimitExceededException = { readonly Message?: string };

export const SubTypeCountLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedInventoryItemContextException = {
  readonly TypeName?: string;
  readonly Message?: string;
};

export const UnsupportedInventoryItemContextException = Schema.Struct({
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(AWS|Custom):.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(AWS|Custom):.*$",
        }),
      ),
  ),
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedInventorySchemaVersionException = {
  readonly Message?: string;
};

export const UnsupportedInventorySchemaVersionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutParameterRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly Value: string;
  readonly Type?: ParameterType;
  readonly KeyId?: string;
  readonly Overwrite?: boolean;
  readonly AllowedPattern?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Tier?: ParameterTier;
  readonly Policies?: string;
  readonly DataType?: string;
};

export const PutParameterRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Value: Schema.String.annotate({ format: "password" }),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-zA-Z0-9:/_-]+)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-zA-Z0-9:/_-]+)$",
        }),
      ),
  ),
  Overwrite: Schema.optionalKey(Schema.Boolean),
  AllowedPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Tier: Schema.optionalKey(ParameterTier),
  Policies: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  DataType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type PutParameterResult = {
  readonly Version?: number;
  readonly Tier?: ParameterTier;
};

export const PutParameterResult = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Tier: Schema.optionalKey(ParameterTier),
});

export type HierarchyLevelLimitExceededException = {
  readonly message?: string;
};

export const HierarchyLevelLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type HierarchyTypeMismatchException = { readonly message?: string };

export const HierarchyTypeMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IncompatiblePolicyException = { readonly message?: string };

export const IncompatiblePolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAllowedPatternException = { readonly message?: string };

export const InvalidAllowedPatternException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidPolicyAttributeException = { readonly message?: string };

export const InvalidPolicyAttributeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidPolicyTypeException = { readonly message?: string };

export const InvalidPolicyTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ParameterAlreadyExists = { readonly message?: string };

export const ParameterAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ParameterLimitExceeded = { readonly message?: string };

export const ParameterLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ParameterMaxVersionLimitExceeded = { readonly message?: string };

export const ParameterMaxVersionLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ParameterPatternMismatchException = { readonly message?: string };

export const ParameterPatternMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PoliciesLimitExceededException = { readonly message?: string };

export const PoliciesLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedParameterType = { readonly message?: string };

export const UnsupportedParameterType = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutResourcePolicyRequest = {
  readonly ResourceArn: string;
  readonly Policy: string;
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
};

export const PutResourcePolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Policy: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
      expected: "a string matching the RegExp ^(?!\\s*$).+$",
    }),
  ),
  PolicyId: Schema.optionalKey(Schema.String),
  PolicyHash: Schema.optionalKey(Schema.String),
});

export type PutResourcePolicyResponse = {
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
};

export const PutResourcePolicyResponse = Schema.Struct({
  PolicyId: Schema.optionalKey(Schema.String),
  PolicyHash: Schema.optionalKey(Schema.String),
});

export type ResourcePolicyLimitExceededException = {
  readonly Limit?: number;
  readonly LimitType?: string;
  readonly Message?: string;
};

export const ResourcePolicyLimitExceededException = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LimitType: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
});

export type RegisterDefaultPatchBaselineRequest = {
  readonly BaselineId: string;
};

export const RegisterDefaultPatchBaselineRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
});

export type RegisterDefaultPatchBaselineResult = {
  readonly BaselineId?: string;
};

export const RegisterDefaultPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
});

export type RegisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: string;
  readonly PatchGroup: string;
};

export const RegisterPatchBaselineForPatchGroupRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
  PatchGroup: Schema.String.check(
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
});

export type RegisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: string;
  readonly PatchGroup?: string;
};

export const RegisterPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  PatchGroup: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
});

export type AlreadyExistsException = { readonly Message?: string };

export const AlreadyExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type RegisterTargetWithMaintenanceWindowRequest = {
  readonly WindowId: string;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly Targets: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly ClientToken?: string;
};

export const RegisterTargetWithMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  ResourceType: MaintenanceWindowResourceType,
  Targets: Schema.Array(Target)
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
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type RegisterTargetWithMaintenanceWindowResult = {
  readonly WindowTargetId?: string;
};

export const RegisterTargetWithMaintenanceWindowResult = Schema.Struct({
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
});

export type RegisterTaskWithMaintenanceWindowRequest = {
  readonly WindowId: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn: string;
  readonly ServiceRoleArn?: string;
  readonly TaskType: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: string;
  readonly Description?: string;
  readonly ClientToken?: string;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const RegisterTaskWithMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TaskArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  TaskType: MaintenanceWindowTaskType,
  TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
  TaskInvocationParameters: Schema.optionalKey(
    MaintenanceWindowTaskInvocationParameters,
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type RegisterTaskWithMaintenanceWindowResult = {
  readonly WindowTaskId?: string;
};

export const RegisterTaskWithMaintenanceWindowResult = Schema.Struct({
  WindowTaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
});

export type FeatureNotAvailableException = { readonly Message?: string };

export const FeatureNotAvailableException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type RemoveTagsFromResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsFromResourceRequest = Schema.Struct({
  ResourceType: ResourceTypeForTagging,
  ResourceId: Schema.String,
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
});

export type ResetServiceSettingRequest = { readonly SettingId: string };

export const ResetServiceSettingRequest = Schema.Struct({
  SettingId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type ResetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const ResetServiceSettingResult = Schema.Struct({
  ServiceSetting: Schema.optionalKey(ServiceSetting),
});

export type ResumeSessionRequest = { readonly SessionId: string };

export const ResumeSessionRequest = Schema.Struct({
  SessionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(96).annotate({
      expected: "a string with at most 96 code points",
    }),
  ),
});

export type ResumeSessionResponse = {
  readonly SessionId?: string;
  readonly TokenValue?: string;
  readonly StreamUrl?: string;
};

export const ResumeSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(96).annotate({
        expected: "a string with at most 96 code points",
      }),
    ),
  ),
  TokenValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  StreamUrl: Schema.optionalKey(Schema.String),
});

export type SendAutomationSignalRequest = {
  readonly AutomationExecutionId: string;
  readonly SignalType: SignalType;
  readonly Payload?: AutomationParameterMap;
};

export const SendAutomationSignalRequest = Schema.Struct({
  AutomationExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  SignalType: SignalType,
  Payload: Schema.optionalKey(AutomationParameterMap),
});

export type AutomationStepNotFoundException = { readonly Message?: string };

export const AutomationStepNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidAutomationSignalException = { readonly Message?: string };

export const InvalidAutomationSignalException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type SendCommandRequest = {
  readonly InstanceIds?: globalThis.ReadonlyArray<string>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
  readonly DocumentHash?: string;
  readonly DocumentHashType?: DocumentHashType;
  readonly TimeoutSeconds?: number;
  readonly Comment?: string;
  readonly Parameters?: Parameters;
  readonly OutputS3Region?: string;
  readonly OutputS3BucketName?: string;
  readonly OutputS3KeyPrefix?: string;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly ServiceRoleArn?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const SendCommandRequest = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentHash: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  DocumentHashType: Schema.optionalKey(DocumentHashType),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
  ),
  Comment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  OutputS3Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  OutputS3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  OutputS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type SendCommandResult = { readonly Command?: Command };

export const SendCommandResult = Schema.Struct({
  Command: Schema.optionalKey(Command),
});

export type InvalidNotificationConfig = { readonly Message?: string };

export const InvalidNotificationConfig = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidOutputFolder = { readonly [x: string]: Schema.Json };

export const InvalidOutputFolder = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidRole = { readonly Message?: string };

export const InvalidRole = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type StartAccessRequestRequest = {
  readonly Reason: string;
  readonly Targets: globalThis.ReadonlyArray<Target>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const StartAccessRequestRequest = Schema.Struct({
  Reason: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  Targets: Schema.Array(Target)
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
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

export type StartAccessRequestResponse = { readonly AccessRequestId?: string };

export const StartAccessRequestResponse = Schema.Struct({
  AccessRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
      }),
    ),
  ),
});

export type StartAssociationsOnceRequest = {
  readonly AssociationIds: globalThis.ReadonlyArray<string>;
};

export const StartAssociationsOnceRequest = Schema.Struct({
  AssociationIds: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type InvalidAssociation = { readonly Message?: string };

export const InvalidAssociation = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type StartAutomationExecutionRequest = {
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
  readonly Parameters?: AutomationParameterMap;
  readonly ClientToken?: string;
  readonly Mode?: ExecutionMode;
  readonly TargetParameterName?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TargetLocationsURL?: string;
};

export const StartAutomationExecutionRequest = Schema.Struct({
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
        }),
      ),
  ),
  Mode: Schema.optionalKey(ExecutionMode),
  TargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  TargetLocationsURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      }),
    ),
  ),
});

export type StartAutomationExecutionResult = {
  readonly AutomationExecutionId?: string;
};

export const StartAutomationExecutionResult = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
});

export type AutomationDefinitionNotFoundException = {
  readonly Message?: string;
};

export const AutomationDefinitionNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AutomationDefinitionVersionNotFoundException = {
  readonly Message?: string;
};

export const AutomationDefinitionVersionNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AutomationExecutionLimitExceededException = {
  readonly Message?: string;
};

export const AutomationExecutionLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidAutomationExecutionParametersException = {
  readonly Message?: string;
};

export const InvalidAutomationExecutionParametersException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type StartChangeRequestExecutionRequest = {
  readonly ScheduledTime?: number;
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
  readonly Parameters?: AutomationParameterMap;
  readonly ChangeRequestName?: string;
  readonly ClientToken?: string;
  readonly AutoApprove?: boolean;
  readonly Runbooks: globalThis.ReadonlyArray<Runbook>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ScheduledEndTime?: number;
  readonly ChangeDetails?: string;
};

export const StartChangeRequestExecutionRequest = Schema.Struct({
  ScheduledTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  ChangeRequestName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
        }),
      ),
  ),
  AutoApprove: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Runbooks: Schema.Array(Runbook)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  ScheduledEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ChangeDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
  ),
});

export type StartChangeRequestExecutionResult = {
  readonly AutomationExecutionId?: string;
};

export const StartChangeRequestExecutionResult = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
});

export type AutomationDefinitionNotApprovedException = {
  readonly Message?: string;
};

export const AutomationDefinitionNotApprovedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type StartExecutionPreviewRequest = {
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
  readonly ExecutionInputs?: ExecutionInputs;
};

export const StartExecutionPreviewRequest = Schema.Struct({
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  ExecutionInputs: Schema.optionalKey(ExecutionInputs),
});

export type StartExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: string;
};

export const StartExecutionPreviewResponse = Schema.Struct({
  ExecutionPreviewId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
        }),
      ),
  ),
});

export type StartSessionRequest = {
  readonly Target: string;
  readonly DocumentName?: string;
  readonly Reason?: string;
  readonly Parameters?: SessionManagerParameters;
};

export const StartSessionRequest = Schema.Struct({
  Target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
  ),
  DocumentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  Reason: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")).annotate({
          expected: "a string matching the RegExp ^.{1,256}$",
        }),
      ),
  ),
  Parameters: Schema.optionalKey(SessionManagerParameters),
});

export type StartSessionResponse = {
  readonly SessionId?: string;
  readonly TokenValue?: string;
  readonly StreamUrl?: string;
};

export const StartSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(96).annotate({
        expected: "a string with at most 96 code points",
      }),
    ),
  ),
  TokenValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  StreamUrl: Schema.optionalKey(Schema.String),
});

export type TargetNotConnected = { readonly Message?: string };

export const TargetNotConnected = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type StopAutomationExecutionRequest = {
  readonly AutomationExecutionId: string;
  readonly Type?: StopType;
};

export const StopAutomationExecutionRequest = Schema.Struct({
  AutomationExecutionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  Type: Schema.optionalKey(StopType),
});

export type InvalidAutomationStatusUpdateException = {
  readonly Message?: string;
};

export const InvalidAutomationStatusUpdateException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TerminateSessionRequest = { readonly SessionId: string };

export const TerminateSessionRequest = Schema.Struct({
  SessionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(96).annotate({
      expected: "a string with at most 96 code points",
    }),
  ),
});

export type TerminateSessionResponse = { readonly SessionId?: string };

export const TerminateSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(96).annotate({
        expected: "a string with at most 96 code points",
      }),
    ),
  ),
});

export type UnlabelParameterVersionRequest = {
  readonly Name: string;
  readonly ParameterVersion: number;
  readonly Labels: globalThis.ReadonlyArray<string>;
};

export const UnlabelParameterVersionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ParameterVersion: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  Labels: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type UnlabelParameterVersionResult = {
  readonly RemovedLabels?: globalThis.ReadonlyArray<string>;
  readonly InvalidLabels?: globalThis.ReadonlyArray<string>;
};

export const UnlabelParameterVersionResult = Schema.Struct({
  RemovedLabels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  InvalidLabels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type UpdateAssociationRequest = {
  readonly AssociationId: string;
  readonly Parameters?: Parameters;
  readonly DocumentVersion?: string;
  readonly ScheduleExpression?: string;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly Name?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly AssociationName?: string;
  readonly AssociationVersion?: string;
  readonly AutomationTargetParameterName?: string;
  readonly MaxErrors?: string;
  readonly MaxConcurrency?: string;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: string;
};

export const UpdateAssociationRequest = Schema.Struct({
  AssociationId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  Parameters: Schema.optionalKey(Parameters),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
      }),
    ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  AssociationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
  AssociationVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
      }),
    ),
  ),
  AutomationTargetParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
  SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
  ApplyOnlyAtCronInterval: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
  TargetLocations: Schema.optionalKey(
    Schema.Array(TargetLocation)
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
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TargetMaps: Schema.optionalKey(
    Schema.Array(TargetMap)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
  ),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  AssociationDispatchAssumeRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
});

export type UpdateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type AssociationVersionLimitExceeded = { readonly Message?: string };

export const AssociationVersionLimitExceeded = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidUpdate = { readonly Message?: string };

export const InvalidUpdate = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UpdateAssociationStatusRequest = {
  readonly Name: string;
  readonly InstanceId: string;
  readonly AssociationStatus: AssociationStatus;
};

export const UpdateAssociationStatusRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    }),
  ),
  InstanceId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    }),
  ),
  AssociationStatus: AssociationStatus,
});

export type UpdateAssociationStatusResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationStatusResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type StatusUnchanged = { readonly [x: string]: Schema.Json };

export const StatusUnchanged = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UpdateCloudConnectorRequest = {
  readonly CloudConnectorId: string;
  readonly DisplayName?: string;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly Description?: string;
};

export const UpdateCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  DisplayName: Schema.optionalKey(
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
  Configuration: Schema.optionalKey(CloudConnectorConfiguration),
  Description: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$",
        }),
      ),
  ),
});

export type UpdateCloudConnectorResult = { readonly CloudConnectorId?: string };

export const UpdateCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type UpdateDocumentRequest = {
  readonly Content: string;
  readonly Attachments?: globalThis.ReadonlyArray<AttachmentsSource>;
  readonly Name: string;
  readonly DisplayName?: string;
  readonly VersionName?: string;
  readonly DocumentVersion?: string;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: string;
};

export const UpdateDocumentRequest = Schema.Struct({
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentsSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DisplayName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-:\\/ ]*$",
        }),
      ),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
        }),
      ),
  ),
});

export type UpdateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const UpdateDocumentResult = Schema.Struct({
  DocumentDescription: Schema.optionalKey(DocumentDescription),
});

export type DocumentVersionLimitExceeded = { readonly Message?: string };

export const DocumentVersionLimitExceeded = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateDocumentContent = { readonly Message?: string };

export const DuplicateDocumentContent = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateDocumentVersionName = { readonly Message?: string };

export const DuplicateDocumentVersionName = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UpdateDocumentDefaultVersionRequest = {
  readonly Name: string;
  readonly DocumentVersion: string;
};

export const UpdateDocumentDefaultVersionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^(^[1-9][0-9]*$)$", "u")).annotate({
      expected: "a string matching the RegExp ^(^[1-9][0-9]*$)$",
    }),
  ),
});

export type UpdateDocumentDefaultVersionResult = {
  readonly Description?: DocumentDefaultVersionDescription;
};

export const UpdateDocumentDefaultVersionResult = Schema.Struct({
  Description: Schema.optionalKey(DocumentDefaultVersionDescription),
});

export type UpdateDocumentMetadataRequest = {
  readonly Name: string;
  readonly DocumentVersion?: string;
  readonly DocumentReviews: DocumentReviews;
};

export const UpdateDocumentMetadataRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
  DocumentReviews: DocumentReviews,
});

export type UpdateMaintenanceWindowRequest = {
  readonly WindowId: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: string;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly AllowUnassociatedTargets?: boolean;
  readonly Enabled?: boolean;
  readonly Replace?: boolean;
};

export const UpdateMaintenanceWindowRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ScheduleTimezone: Schema.optionalKey(Schema.String),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  Cutoff: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  AllowUnassociatedTargets: Schema.optionalKey(Schema.Boolean),
  Enabled: Schema.optionalKey(Schema.Boolean),
  Replace: Schema.optionalKey(Schema.Boolean),
});

export type UpdateMaintenanceWindowResult = {
  readonly WindowId?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: string;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly AllowUnassociatedTargets?: boolean;
  readonly Enabled?: boolean;
};

export const UpdateMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ScheduleTimezone: Schema.optionalKey(Schema.String),
  ScheduleOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  Cutoff: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
  ),
  AllowUnassociatedTargets: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type UpdateMaintenanceWindowTargetRequest = {
  readonly WindowId: string;
  readonly WindowTargetId: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly Replace?: boolean;
};

export const UpdateMaintenanceWindowTargetRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  WindowTargetId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Replace: Schema.optionalKey(Schema.Boolean),
});

export type UpdateMaintenanceWindowTargetResult = {
  readonly WindowId?: string;
  readonly WindowTargetId?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: string;
  readonly Name?: string;
  readonly Description?: string;
};

export const UpdateMaintenanceWindowTargetResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
});

export type UpdateMaintenanceWindowTaskRequest = {
  readonly WindowId: string;
  readonly WindowTaskId: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: string;
  readonly ServiceRoleArn?: string;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: string;
  readonly Description?: string;
  readonly Replace?: boolean;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskRequest = Schema.Struct({
  WindowId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      }),
    ),
  WindowTaskId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
  TaskInvocationParameters: Schema.optionalKey(
    MaintenanceWindowTaskInvocationParameters,
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  Replace: Schema.optionalKey(Schema.Boolean),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type UpdateMaintenanceWindowTaskResult = {
  readonly WindowId?: string;
  readonly WindowTaskId?: string;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: string;
  readonly ServiceRoleArn?: string;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: string;
  readonly MaxErrors?: string;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: string;
  readonly Description?: string;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskResult = Schema.Struct({
  WindowId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
        }),
      ),
  ),
  WindowTaskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        }),
      ),
  ),
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  TaskArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
  TaskInvocationParameters: Schema.optionalKey(
    MaintenanceWindowTaskInvocationParameters,
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$",
        }),
      ),
  ),
  MaxErrors: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(7).annotate({
          expected: "a string with at most 7 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
        }),
      ),
  ),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type UpdateManagedInstanceRoleRequest = {
  readonly InstanceId: string;
  readonly IamRole: string;
};

export const UpdateManagedInstanceRoleRequest = Schema.Struct({
  InstanceId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(124).annotate({
        expected: "a string with at most 124 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
      }),
    ),
  IamRole: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type UpdateOpsItemRequest = {
  readonly Description?: string;
  readonly OperationalData?: OpsItemOperationalData;
  readonly OperationalDataToDelete?: globalThis.ReadonlyArray<string>;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId: string;
  readonly Title?: string;
  readonly Category?: string;
  readonly Severity?: string;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly OpsItemArn?: string;
};

export const UpdateOpsItemRequest = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*\\S[\\s\\S]*$",
        }),
      ),
  ),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  OperationalDataToDelete: Schema.optionalKey(Schema.Array(Schema.String)),
  Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
  ),
  RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
  Status: Schema.optionalKey(OpsItemStatus),
  OpsItemId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  Severity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
  ),
  ActualStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ActualEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PlannedEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  OpsItemArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
        }),
      ),
  ),
});

export type UpdateOpsMetadataRequest = {
  readonly OpsMetadataArn: string;
  readonly MetadataToUpdate?: MetadataMap;
  readonly KeysToDelete?: globalThis.ReadonlyArray<string>;
};

export const UpdateOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
      }),
    ),
  MetadataToUpdate: Schema.optionalKey(MetadataMap),
  KeysToDelete: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^(?!\\s*$).+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(?!\\s*$).+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type UpdateOpsMetadataResult = { readonly OpsMetadataArn?: string };

export const UpdateOpsMetadataResult = Schema.Struct({
  OpsMetadataArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
        }),
      ),
  ),
});

export type OpsMetadataKeyLimitExceededException = {
  readonly message?: string;
};

export const OpsMetadataKeyLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdatePatchBaselineRequest = {
  readonly BaselineId: string;
  readonly Name?: string;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<string>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: string;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly Replace?: boolean;
};

export const UpdatePatchBaselineRequest = Schema.Struct({
  BaselineId: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
      }),
    ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(PatchAction),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    PatchComplianceStatus,
  ),
  Replace: Schema.optionalKey(Schema.Boolean),
});

export type UpdatePatchBaselineResult = {
  readonly BaselineId?: string;
  readonly Name?: string;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<string>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly CreatedDate?: number;
  readonly ModifiedDate?: number;
  readonly Description?: string;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const UpdatePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
  ),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(PatchAction),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    PatchComplianceStatus,
  ),
});

export type UpdateResourceDataSyncRequest = {
  readonly SyncName: string;
  readonly SyncType: string;
  readonly SyncSource: ResourceDataSyncSource;
};

export const UpdateResourceDataSyncRequest = Schema.Struct({
  SyncName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  SyncType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  SyncSource: ResourceDataSyncSource,
});

export type ResourceDataSyncConflictException = { readonly Message?: string };

export const ResourceDataSyncConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UpdateServiceSettingRequest = {
  readonly SettingId: string;
  readonly SettingValue: string;
};

export const UpdateServiceSettingRequest = Schema.Struct({
  SettingId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  SettingValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
});

export type ValidateCloudConnectorRequest = {
  readonly CloudConnectorId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ValidateCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(75).annotate({
          expected: "a value less than or equal to 75",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ValidateCloudConnectorResult = {
  readonly ValidationFindings?: globalThis.ReadonlyArray<ValidationFinding>;
  readonly NextToken?: string;
};

export const ValidateCloudConnectorResult = Schema.Struct({
  ValidationFindings: Schema.optionalKey(Schema.Array(ValidationFinding)),
  NextToken: Schema.optionalKey(Schema.String),
});
