// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Schema } from "effect";

export type _String2b51q9tud948o = string;

export const _String2b51q9tud948o = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "_String2b51q9tud948o",
  }),
);

export type _String2kf2le5wn1rwd = string;

export const _String2kf2le5wn1rwd = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2kf2le5wn1rwd",
  }),
);

export type Tag = {
  readonly Key: _String2b51q9tud948o;
  readonly Value?: _String2kf2le5wn1rwd;
};

export const Tag = Schema.Struct({
  Key: _String2b51q9tud948o,
  Value: Schema.optionalKey(_String2kf2le5wn1rwd),
}).annotate({ identifier: "Tag" });

export type _String1z31cktvd3586 = string;

export const _String1z31cktvd3586 = Schema.String.check(
  Schema.isMinCodePoints(4).annotate({
    expected: "a string with at least 4 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
      expected: "a string matching the RegExp .*",
      identifier: "_String1z31cktvd3586",
    }),
  );

export type _Error221dj9jsp9gyz = { readonly Message?: _String1z31cktvd3586 };

export const _Error221dj9jsp9gyz = Schema.Struct({
  Message: Schema.optionalKey(_String1z31cktvd3586),
}).annotate({ identifier: "_Error221dj9jsp9gyz" });

export type _String2r2gm70w29bu5 = string;

export const _String2r2gm70w29bu5 = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      identifier: "_String2r2gm70w29bu5",
    }),
  );

export type _String2rkicl9iht3lz = string;

export const _String2rkicl9iht3lz = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[a-f0-9\\-]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-f0-9\\-]+$",
      identifier: "_String2rkicl9iht3lz",
    }),
  );

export type _String21hi49sune4dk = string;

export const _String21hi49sune4dk = Schema.String.check(
  Schema.isMinCodePoints(12).annotate({
    expected: "a string with at least 12 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d+$",
      identifier: "_String21hi49sune4dk",
    }),
  );

export type QueryStatus =
  | "QUEUED"
  | "RUNNING"
  | "FINISHED"
  | "FAILED"
  | "CANCELLED"
  | "TIMED_OUT";

export const QueryStatus = Schema.Literals([
  "QUEUED",
  "RUNNING",
  "FINISHED",
  "FAILED",
  "CANCELLED",
  "TIMED_OUT",
]).annotate({ identifier: "QueryStatus" });

export type _String2os1mbwpuk8s5 = string;

export const _String2os1mbwpuk8s5 = Schema.String.check(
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
      new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
      identifier: "_String2os1mbwpuk8s5",
    }),
  );

export type _String2acbgisr7cipp = string;

export const _String2acbgisr7cipp = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
      expected: "a string matching the RegExp .*",
      identifier: "_String2acbgisr7cipp",
    }),
  );

export type DestinationType = "EVENT_DATA_STORE" | "AWS_SERVICE";

export const DestinationType = Schema.Literals([
  "EVENT_DATA_STORE",
  "AWS_SERVICE",
]).annotate({ identifier: "DestinationType" });

export type _String241ub53e0blat = string;

export const _String241ub53e0blat = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:*]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:*]+$",
      identifier: "_String241ub53e0blat",
    }),
  );

export type Destination = {
  readonly Type: DestinationType;
  readonly Location: _String241ub53e0blat;
};

export const Destination = Schema.Struct({
  Type: DestinationType,
  Location: _String241ub53e0blat,
}).annotate({ identifier: "Destination" });

export type _String2h6td6l2d2qsz = string;

export const _String2h6td6l2d2qsz = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      identifier: "_String2h6td6l2d2qsz",
    }),
  );

export type _String26k3xmhqqacdw = string;

export const _String26k3xmhqqacdw = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")).annotate(
      {
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        identifier: "_String26k3xmhqqacdw",
      },
    ),
  );

export type RefreshScheduleFrequencyUnit = "HOURS" | "DAYS";

export const RefreshScheduleFrequencyUnit = Schema.Literals([
  "HOURS",
  "DAYS",
]).annotate({ identifier: "RefreshScheduleFrequencyUnit" });

export type RefreshScheduleFrequency = {
  readonly Unit?: RefreshScheduleFrequencyUnit;
  readonly Value?: number;
};

export const RefreshScheduleFrequency = Schema.Struct({
  Unit: Schema.optionalKey(RefreshScheduleFrequencyUnit),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "RefreshScheduleFrequency" });

export type RefreshScheduleStatus = "ENABLED" | "DISABLED";

export const RefreshScheduleStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "RefreshScheduleStatus" });

export type _String2cyhur5bdcwim = string;

export const _String2cyhur5bdcwim = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^[0-9]{2}:[0-9]{2}$", "u")).annotate({
    expected: "a string matching the RegExp ^[0-9]{2}:[0-9]{2}$",
    identifier: "_String2cyhur5bdcwim",
  }),
);

export type RefreshSchedule = {
  readonly Frequency?: RefreshScheduleFrequency;
  readonly Status?: RefreshScheduleStatus;
  readonly TimeOfDay?: _String2cyhur5bdcwim;
};

export const RefreshSchedule = Schema.Struct({
  Frequency: Schema.optionalKey(RefreshScheduleFrequency),
  Status: Schema.optionalKey(RefreshScheduleStatus),
  TimeOfDay: Schema.optionalKey(_String2cyhur5bdcwim),
}).annotate({ identifier: "RefreshSchedule" });

export type _String29mjhubjkoxtz = string;

export const _String29mjhubjkoxtz = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
      expected: "a string matching the RegExp ^",
      identifier: "_String29mjhubjkoxtz",
    }),
  );

export type _String20rcq4q7kh2v0 = string;

export const _String20rcq4q7kh2v0 = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
      expected: "a string matching the RegExp .*",
      identifier: "_String20rcq4q7kh2v0",
    }),
  );

export type _String20k3jt1ixdygx = string;

export const _String20k3jt1ixdygx = Schema.String.check(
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
      new globalThis.RegExp("^[a-zA-Z0-9._\\- ]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._\\- ]+$",
      identifier: "_String20k3jt1ixdygx",
    }),
  );

export type ViewPropertiesMap = { readonly [x: string]: _String20k3jt1ixdygx };

export const ViewPropertiesMap = Schema.Record(
  Schema.String,
  _String20k3jt1ixdygx,
).check(
  Schema.isPropertyNames(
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
          new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._\\-]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ViewPropertiesMap",
  }),
);

export type RequestWidget = {
  readonly QueryStatement: _String29mjhubjkoxtz;
  readonly QueryParameters?: globalThis.ReadonlyArray<_String20rcq4q7kh2v0>;
  readonly ViewProperties: ViewPropertiesMap;
};

export const RequestWidget = Schema.Struct({
  QueryStatement: _String29mjhubjkoxtz,
  QueryParameters: Schema.optionalKey(
    Schema.Array(_String20rcq4q7kh2v0)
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
  ViewProperties: ViewPropertiesMap,
}).annotate({ identifier: "RequestWidget" });

export type _String26wlvsq9q2c7c = string;

export const _String26wlvsq9q2c7c = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
    identifier: "_String26wlvsq9q2c7c",
  }),
);

export type DashboardType = "MANAGED" | "CUSTOM";

export const DashboardType = Schema.Literals(["MANAGED", "CUSTOM"]).annotate({
  identifier: "DashboardType",
});

export type _String2tg4m59khsn63 = string;

export const _String2tg4m59khsn63 = Schema.String.check(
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
      new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9._\\-]*$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9._\\-]*$",
      identifier: "_String2tg4m59khsn63",
    }),
  );

export type Widget = {
  readonly QueryAlias?: _String2tg4m59khsn63;
  readonly QueryStatement?: _String29mjhubjkoxtz;
  readonly QueryParameters?: globalThis.ReadonlyArray<_String20rcq4q7kh2v0>;
  readonly ViewProperties?: ViewPropertiesMap;
};

export const Widget = Schema.Struct({
  QueryAlias: Schema.optionalKey(_String2tg4m59khsn63),
  QueryStatement: Schema.optionalKey(_String29mjhubjkoxtz),
  QueryParameters: Schema.optionalKey(
    Schema.Array(_String20rcq4q7kh2v0)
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
  ViewProperties: Schema.optionalKey(ViewPropertiesMap),
}).annotate({ identifier: "Widget" });

export type _String2fplqj3ng1njp = string;

export const _String2fplqj3ng1njp = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
      expected: "a string matching the RegExp .*",
      identifier: "_String2fplqj3ng1njp",
    }),
  );

export type _String1ysnpry1igiff = string;

export const _String1ysnpry1igiff = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[\\w|\\d|\\.|_]+$", "u")).annotate(
      {
        expected: "a string matching the RegExp ^[\\w|\\d|\\.|_]+$",
        identifier: "_String1ysnpry1igiff",
      },
    ),
  );

export type _String20z8y3xmfgtsy = string;

export const _String20z8y3xmfgtsy = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
      expected: "a string matching the RegExp ^.+$",
      identifier: "_String20z8y3xmfgtsy",
    }),
  );

export type AdvancedFieldSelector = {
  readonly Field: _String1ysnpry1igiff;
  readonly Equals?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
  readonly StartsWith?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
  readonly EndsWith?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
  readonly NotEquals?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
  readonly NotStartsWith?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
  readonly NotEndsWith?: globalThis.ReadonlyArray<_String20z8y3xmfgtsy>;
};

export const AdvancedFieldSelector = Schema.Struct({
  Field: _String1ysnpry1igiff,
  Equals: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  StartsWith: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  EndsWith: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotEquals: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotStartsWith: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  NotEndsWith: Schema.optionalKey(
    Schema.Array(_String20z8y3xmfgtsy).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "AdvancedFieldSelector" });

export type AdvancedEventSelector = {
  readonly Name?: _String2fplqj3ng1njp;
  readonly FieldSelectors: globalThis.ReadonlyArray<AdvancedFieldSelector>;
};

export const AdvancedEventSelector = Schema.Struct({
  Name: Schema.optionalKey(_String2fplqj3ng1njp),
  FieldSelectors: Schema.Array(AdvancedFieldSelector).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "AdvancedEventSelector" });

export type _String22rysiowcwdgy = string;

export const _String22rysiowcwdgy = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(350).annotate({
      expected: "a string with at most 350 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      identifier: "_String22rysiowcwdgy",
    }),
  );

export type BillingMode =
  | "EXTENDABLE_RETENTION_PRICING"
  | "FIXED_RETENTION_PRICING";

export const BillingMode = Schema.Literals([
  "EXTENDABLE_RETENTION_PRICING",
  "FIXED_RETENTION_PRICING",
]).annotate({ identifier: "BillingMode" });

export type EventDataStoreStatus =
  | "CREATED"
  | "ENABLED"
  | "PENDING_DELETION"
  | "STARTING_INGESTION"
  | "STOPPING_INGESTION"
  | "STOPPED_INGESTION";

export const EventDataStoreStatus = Schema.Literals([
  "CREATED",
  "ENABLED",
  "PENDING_DELETION",
  "STARTING_INGESTION",
  "STOPPING_INGESTION",
  "STOPPED_INGESTION",
]).annotate({ identifier: "EventDataStoreStatus" });

export type _Error2mbq2b92t2rsj = { readonly Message?: _String1z31cktvd3586 };

export const _Error2mbq2b92t2rsj = Schema.Struct({
  Message: Schema.optionalKey(_String1z31cktvd3586),
}).annotate({ identifier: "_Error2mbq2b92t2rsj" });

export type _String1y8034mgbwhkf = string;

export const _String1y8034mgbwhkf = Schema.String.check(
  Schema.isMinCodePoints(10).annotate({
    expected: "a string with at least 10 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d+$",
      identifier: "_String1y8034mgbwhkf",
    }),
  );

export type QueryStatisticsForDescribeQuery = {
  readonly EventsMatched?: number;
  readonly EventsScanned?: number;
  readonly BytesScanned?: number;
  readonly ExecutionTimeInMillis?: number;
  readonly CreationTime?: number;
};

export const QueryStatisticsForDescribeQuery = Schema.Struct({
  EventsMatched: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EventsScanned: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  BytesScanned: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ExecutionTimeInMillis: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "QueryStatisticsForDescribeQuery" });

export type _String2hp4xurl14sto = string;

export const _String2hp4xurl14sto = Schema.String.check(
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
      new globalThis.RegExp(
        "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      identifier: "_String2hp4xurl14sto",
    }),
  );

export type DeliveryStatus =
  | "SUCCESS"
  | "FAILED"
  | "FAILED_SIGNING_FILE"
  | "PENDING"
  | "RESOURCE_NOT_FOUND"
  | "ACCESS_DENIED"
  | "ACCESS_DENIED_SIGNING_FILE"
  | "CANCELLED"
  | "UNKNOWN";

export const DeliveryStatus = Schema.Literals([
  "SUCCESS",
  "FAILED",
  "FAILED_SIGNING_FILE",
  "PENDING",
  "RESOURCE_NOT_FOUND",
  "ACCESS_DENIED",
  "ACCESS_DENIED_SIGNING_FILE",
  "CANCELLED",
  "UNKNOWN",
]).annotate({ identifier: "DeliveryStatus" });

export type _String2v9zz2tc2lgim = string;

export const _String2v9zz2tc2lgim = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[ -~\\n]*$",
      identifier: "_String2v9zz2tc2lgim",
    }),
  );

export type Trail = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly HomeRegion?: string;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly HasCustomEventSelectors?: boolean;
  readonly HasInsightSelectors?: boolean;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const Trail = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  S3BucketName: Schema.optionalKey(Schema.String),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  SnsTopicName: Schema.optionalKey(Schema.String),
  SnsTopicARN: Schema.optionalKey(Schema.String),
  IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
  IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
  HomeRegion: Schema.optionalKey(Schema.String),
  TrailARN: Schema.optionalKey(Schema.String),
  LogFileValidationEnabled: Schema.optionalKey(Schema.Boolean),
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  HasCustomEventSelectors: Schema.optionalKey(Schema.Boolean),
  HasInsightSelectors: Schema.optionalKey(Schema.Boolean),
  IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Trail" });

export type FederationStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED";

export const FederationStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
]).annotate({ identifier: "FederationStatus" });

export type _String2imyfv5etrprj = string;

export const _String2imyfv5etrprj = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(125).annotate({
      expected: "a string with at most 125 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:@=\\+,\\.]+$",
      identifier: "_String2imyfv5etrprj",
    }),
  );

export type SourceConfig = {
  readonly ApplyToAllRegions?: boolean;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const SourceConfig = Schema.Struct({
  ApplyToAllRegions: Schema.optionalKey(Schema.Boolean),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
}).annotate({ identifier: "SourceConfig" });

export type IngestionStatus = {
  readonly LatestIngestionSuccessTime?: number;
  readonly LatestIngestionSuccessEventID?: _String2rkicl9iht3lz;
  readonly LatestIngestionErrorCode?: _String1z31cktvd3586;
  readonly LatestIngestionAttemptTime?: number;
  readonly LatestIngestionAttemptEventID?: _String2rkicl9iht3lz;
};

export const IngestionStatus = Schema.Struct({
  LatestIngestionSuccessTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestIngestionSuccessEventID: Schema.optionalKey(_String2rkicl9iht3lz),
  LatestIngestionErrorCode: Schema.optionalKey(_String1z31cktvd3586),
  LatestIngestionAttemptTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestIngestionAttemptEventID: Schema.optionalKey(_String2rkicl9iht3lz),
}).annotate({ identifier: "IngestionStatus" });

export type DashboardStatus =
  | "CREATING"
  | "CREATED"
  | "UPDATING"
  | "UPDATED"
  | "DELETING";

export const DashboardStatus = Schema.Literals([
  "CREATING",
  "CREATED",
  "UPDATING",
  "UPDATED",
  "DELETING",
]).annotate({ identifier: "DashboardStatus" });

export type MaxEventSize = "Standard" | "Large";

export const MaxEventSize = Schema.Literals(["Standard", "Large"]).annotate({
  identifier: "MaxEventSize",
});

export type Type = "TagContext" | "RequestContext";

export const Type = Schema.Literals(["TagContext", "RequestContext"]).annotate({
  identifier: "Type",
});

export type ContextKeySelector = {
  readonly Type: Type;
  readonly Equals: globalThis.ReadonlyArray<_String2b51q9tud948o>;
};

export const ContextKeySelector = Schema.Struct({
  Type: Type,
  Equals: Schema.Array(_String2b51q9tud948o)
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
}).annotate({ identifier: "ContextKeySelector" });

export type Template = "API_ACTIVITY" | "RESOURCE_ACCESS" | "USER_ACTIONS";

export const Template = Schema.Literals([
  "API_ACTIVITY",
  "RESOURCE_ACCESS",
  "USER_ACTIONS",
]).annotate({ identifier: "Template" });

export type EventCategoryAggregation = "Data";

export const EventCategoryAggregation = Schema.Literal("Data").annotate({
  identifier: "EventCategoryAggregation",
});

export type AggregationConfiguration = {
  readonly Templates: globalThis.ReadonlyArray<Template>;
  readonly EventCategory: EventCategoryAggregation;
};

export const AggregationConfiguration = Schema.Struct({
  Templates: Schema.Array(Template)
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
  EventCategory: EventCategoryAggregation,
}).annotate({ identifier: "AggregationConfiguration" });

export type _String2n01rfk2epwoh = string;

export const _String2n01rfk2epwoh = Schema.String.check(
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
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      identifier: "_String2n01rfk2epwoh",
    }),
  );

export type _String213fnuhppchn8 = string;

export const _String213fnuhppchn8 = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      identifier: "_String213fnuhppchn8",
    }),
  );

export type PartitionKey = {
  readonly Name: _String2n01rfk2epwoh;
  readonly Type: _String213fnuhppchn8;
};

export const PartitionKey = Schema.Struct({
  Name: _String2n01rfk2epwoh,
  Type: _String213fnuhppchn8,
}).annotate({ identifier: "PartitionKey" });

export type ReadWriteType = "ReadOnly" | "WriteOnly" | "All";

export const ReadWriteType = Schema.Literals([
  "ReadOnly",
  "WriteOnly",
  "All",
]).annotate({ identifier: "ReadWriteType" });

export type DataResource = {
  readonly Type?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const DataResource = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DataResource" });

export type EventSelector = {
  readonly ReadWriteType?: ReadWriteType;
  readonly IncludeManagementEvents?: boolean;
  readonly DataResources?: globalThis.ReadonlyArray<DataResource>;
  readonly ExcludeManagementEventSources?: globalThis.ReadonlyArray<string>;
};

export const EventSelector = Schema.Struct({
  ReadWriteType: Schema.optionalKey(ReadWriteType),
  IncludeManagementEvents: Schema.optionalKey(Schema.Boolean),
  DataResources: Schema.optionalKey(Schema.Array(DataResource)),
  ExcludeManagementEventSources: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
}).annotate({ identifier: "EventSelector" });

export type S3ImportSource = {
  readonly S3LocationUri: string;
  readonly S3BucketRegion: string;
  readonly S3BucketAccessRoleArn: string;
};

export const S3ImportSource = Schema.Struct({
  S3LocationUri: Schema.String,
  S3BucketRegion: Schema.String,
  S3BucketAccessRoleArn: Schema.String,
}).annotate({ identifier: "S3ImportSource" });

export type ImportSource = { readonly S3: S3ImportSource };

export const ImportSource = Schema.Struct({ S3: S3ImportSource }).annotate({
  identifier: "ImportSource",
});

export type ImportStatus =
  | "INITIALIZING"
  | "IN_PROGRESS"
  | "FAILED"
  | "STOPPED"
  | "COMPLETED";

export const ImportStatus = Schema.Literals([
  "INITIALIZING",
  "IN_PROGRESS",
  "FAILED",
  "STOPPED",
  "COMPLETED",
]).annotate({ identifier: "ImportStatus" });

export type ImportStatistics = {
  readonly PrefixesFound?: number;
  readonly PrefixesCompleted?: number;
  readonly FilesCompleted?: number;
  readonly EventsCompleted?: number;
  readonly FailedEntries?: number;
};

export const ImportStatistics = Schema.Struct({
  PrefixesFound: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  PrefixesCompleted: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FilesCompleted: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EventsCompleted: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedEntries: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ImportStatistics" });

export type InsightType = "ApiCallRateInsight" | "ApiErrorRateInsight";

export const InsightType = Schema.Literals([
  "ApiCallRateInsight",
  "ApiErrorRateInsight",
]).annotate({ identifier: "InsightType" });

export type SourceEventCategory = "Management" | "Data";

export const SourceEventCategory = Schema.Literals([
  "Management",
  "Data",
]).annotate({ identifier: "SourceEventCategory" });

export type InsightSelector = {
  readonly InsightType?: InsightType;
  readonly EventCategories?: globalThis.ReadonlyArray<SourceEventCategory>;
};

export const InsightSelector = Schema.Struct({
  InsightType: Schema.optionalKey(InsightType),
  EventCategories: Schema.optionalKey(Schema.Array(SourceEventCategory)),
}).annotate({ identifier: "InsightSelector" });

export type QueryStatistics = {
  readonly ResultsCount?: number;
  readonly TotalResultsCount?: number;
  readonly BytesScanned?: number;
};

export const QueryStatistics = Schema.Struct({
  ResultsCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TotalResultsCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  BytesScanned: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "QueryStatistics" });

export type QueryResultColumn = { readonly [x: string]: string };

export const QueryResultColumn = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryResultColumn",
  }),
);

export type _String2b7hrukec3176 = string;

export const _String2b7hrukec3176 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(8192).annotate({
    expected: "a string with at most 8192 code points",
    identifier: "_String2b7hrukec3176",
  }),
);

export type Channel = {
  readonly ChannelArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
};

export const Channel = Schema.Struct({
  ChannelArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
}).annotate({ identifier: "Channel" });

export type DashboardDetail = {
  readonly DashboardArn?: _String26wlvsq9q2c7c;
  readonly Type?: DashboardType;
};

export const DashboardDetail = Schema.Struct({
  DashboardArn: Schema.optionalKey(_String26wlvsq9q2c7c),
  Type: Schema.optionalKey(DashboardType),
}).annotate({ identifier: "DashboardDetail" });

export type EventDataStore = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly TerminationProtectionEnabled?: boolean;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const EventDataStore = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "EventDataStore" });

export type ImportFailureStatus = "FAILED" | "RETRY" | "SUCCEEDED";

export const ImportFailureStatus = Schema.Literals([
  "FAILED",
  "RETRY",
  "SUCCEEDED",
]).annotate({ identifier: "ImportFailureStatus" });

export type ImportFailureListItem = {
  readonly Location?: string;
  readonly Status?: ImportFailureStatus;
  readonly ErrorType?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdatedTime?: number;
};

export const ImportFailureListItem = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ImportFailureStatus),
  ErrorType: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ImportFailureListItem" });

export type ImportsListItem = {
  readonly ImportId?: _String2rkicl9iht3lz;
  readonly ImportStatus?: ImportStatus;
  readonly Destinations?: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const ImportsListItem = Schema.Struct({
  ImportId: Schema.optionalKey(_String2rkicl9iht3lz),
  ImportStatus: Schema.optionalKey(ImportStatus),
  Destinations: Schema.optionalKey(
    Schema.Array(_String2h6td6l2d2qsz)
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
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ImportsListItem" });

export type ListInsightsDataType = "InsightsEvents";

export const ListInsightsDataType = Schema.Literal("InsightsEvents").annotate({
  identifier: "ListInsightsDataType",
});

export type _String284re7ueiboxc = string;

export const _String284re7ueiboxc = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(2000).annotate({
    expected: "a string with at most 2000 code points",
    identifier: "_String284re7ueiboxc",
  }),
);

export type ListInsightsDataDimensions = {
  readonly [x: string]: _String284re7ueiboxc;
};

export const ListInsightsDataDimensions = Schema.Record(
  Schema.String,
  _String284re7ueiboxc,
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.Literals(["EventId", "EventName", "EventSource"]),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ListInsightsDataDimensions",
    }),
  );

export type Resource = {
  readonly ResourceType?: string;
  readonly ResourceName?: string;
};

export const Resource = Schema.Struct({
  ResourceType: Schema.optionalKey(Schema.String),
  ResourceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Resource" });

export type Event = {
  readonly EventId?: string;
  readonly EventName?: string;
  readonly ReadOnly?: string;
  readonly AccessKeyId?: string;
  readonly EventTime?: number;
  readonly EventSource?: string;
  readonly Username?: string;
  readonly Resources?: globalThis.ReadonlyArray<Resource>;
  readonly CloudTrailEvent?: string;
};

export const Event = Schema.Struct({
  EventId: Schema.optionalKey(Schema.String),
  EventName: Schema.optionalKey(Schema.String),
  ReadOnly: Schema.optionalKey(Schema.String),
  AccessKeyId: Schema.optionalKey(Schema.String),
  EventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventSource: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  Resources: Schema.optionalKey(Schema.Array(Resource)),
  CloudTrailEvent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Event" });

export type _String2qnuvvojjw6je = string;

export const _String2qnuvvojjw6je = Schema.String.check(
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
      new globalThis.RegExp("^[a-z0-9_-]+\\.amazonaws\\.com$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-z0-9_-]+\\.amazonaws\\.com$",
      identifier: "_String2qnuvvojjw6je",
    }),
  );

export type _String2uxnxkfn2d7k7 = string;

export const _String2uxnxkfn2d7k7 = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[A-Za-z0-9_]+$",
      identifier: "_String2uxnxkfn2d7k7",
    }),
  );

export type _String2hfurm5903adq = string;

export const _String2hfurm5903adq = Schema.String.check(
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
      new globalThis.RegExp("^[\\w\\d\\s_.,\\-:\\[\\]]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[\\w\\d\\s_.,\\-:\\[\\]]+$",
      identifier: "_String2hfurm5903adq",
    }),
  );

export type InsightsMetricDataType = "FillWithZeros" | "NonZeroData";

export const InsightsMetricDataType = Schema.Literals([
  "FillWithZeros",
  "NonZeroData",
]).annotate({ identifier: "InsightsMetricDataType" });

export type _String27v9lpgdv8w3q = string;

export const _String27v9lpgdv8w3q = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(5000).annotate({
    expected: "a string with at most 5000 code points",
    identifier: "_String27v9lpgdv8w3q",
  }),
);

export type PublicKey = {
  readonly Value?: string;
  readonly ValidityStartTime?: number;
  readonly ValidityEndTime?: number;
  readonly Fingerprint?: string;
};

export const PublicKey = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  ValidityStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ValidityEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Fingerprint: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PublicKey" });

export type Query = {
  readonly QueryId?: _String2rkicl9iht3lz;
  readonly QueryStatus?: QueryStatus;
  readonly CreationTime?: number;
};

export const Query = Schema.Struct({
  QueryId: Schema.optionalKey(_String2rkicl9iht3lz),
  QueryStatus: Schema.optionalKey(QueryStatus),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Query" });

export type ResourceTag = {
  readonly ResourceId?: string;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
};

export const ResourceTag = Schema.Struct({
  ResourceId: Schema.optionalKey(Schema.String),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceTag" });

export type TrailInfo = {
  readonly TrailARN?: string;
  readonly Name?: string;
  readonly HomeRegion?: string;
};

export const TrailInfo = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  HomeRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TrailInfo" });

export type LookupAttributeKey =
  | "EventId"
  | "EventName"
  | "ReadOnly"
  | "Username"
  | "ResourceType"
  | "ResourceName"
  | "EventSource"
  | "AccessKeyId";

export const LookupAttributeKey = Schema.Literals([
  "EventId",
  "EventName",
  "ReadOnly",
  "Username",
  "ResourceType",
  "ResourceName",
  "EventSource",
  "AccessKeyId",
]).annotate({ identifier: "LookupAttributeKey" });

export type LookupAttribute = {
  readonly AttributeKey: LookupAttributeKey;
  readonly AttributeValue: _String284re7ueiboxc;
};

export const LookupAttribute = Schema.Struct({
  AttributeKey: LookupAttributeKey,
  AttributeValue: _String284re7ueiboxc,
}).annotate({ identifier: "LookupAttribute" });

export type EventCategory = "insight";

export const EventCategory = Schema.Literal("insight").annotate({
  identifier: "EventCategory",
});

export type _String23l55kkelxy84 = string;

export const _String23l55kkelxy84 = Schema.String.check(
  Schema.isMinCodePoints(2).annotate({
    expected: "a string with at least 2 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[ -~\\n]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[ -~\\n]*$",
      identifier: "_String23l55kkelxy84",
    }),
  );

export type SearchSampleQueriesSearchResult = {
  readonly Name?: string;
  readonly Description?: string;
  readonly SQL?: string;
  readonly Relevance?: number;
};

export const SearchSampleQueriesSearchResult = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  SQL: Schema.optionalKey(Schema.String),
  Relevance: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "float" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SearchSampleQueriesSearchResult" });

export type _String25pzg37g14pic = string;

export const _String25pzg37g14pic = Schema.String.check(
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
      new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:]+$",
      identifier: "_String25pzg37g14pic",
    }),
  );

export type QueryParameterValues = {
  readonly [x: string]: _String25pzg37g14pic;
};

export const QueryParameterValues = Schema.Record(
  Schema.String,
  _String25pzg37g14pic,
).check(
  Schema.isPropertyNames(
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
          new globalThis.RegExp("^[a-zA-Z0-9._/\\-:$]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9._/\\-:$]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryParameterValues",
  }),
);

export type AddTagsRequest = {
  readonly ResourceId: string;
  readonly TagsList: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsRequest = Schema.Struct({
  ResourceId: Schema.String,
  TagsList: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type ChannelARNInvalidException = _Error221dj9jsp9gyz;

export const ChannelARNInvalidException = _Error221dj9jsp9gyz;

export type CloudTrailARNInvalidException = _Error221dj9jsp9gyz;

export const CloudTrailARNInvalidException = _Error221dj9jsp9gyz;

export type EventDataStoreARNInvalidException = _Error221dj9jsp9gyz;

export const EventDataStoreARNInvalidException = _Error221dj9jsp9gyz;

export type InactiveEventDataStoreException = _Error221dj9jsp9gyz;

export const InactiveEventDataStoreException = _Error221dj9jsp9gyz;

export type InvalidTagParameterException = _Error221dj9jsp9gyz;

export const InvalidTagParameterException = _Error221dj9jsp9gyz;

export type InvalidTrailNameException = _Error221dj9jsp9gyz;

export const InvalidTrailNameException = _Error221dj9jsp9gyz;

export type NotOrganizationMasterAccountException = _Error221dj9jsp9gyz;

export const NotOrganizationMasterAccountException = _Error221dj9jsp9gyz;

export type OperationNotPermittedException = _Error221dj9jsp9gyz;

export const OperationNotPermittedException = _Error221dj9jsp9gyz;

export type ResourceNotFoundException = _Error221dj9jsp9gyz;

export const ResourceNotFoundException = _Error221dj9jsp9gyz;

export type ResourceTypeNotSupportedException = _Error221dj9jsp9gyz;

export const ResourceTypeNotSupportedException = _Error221dj9jsp9gyz;

export type TagsLimitExceededException = _Error221dj9jsp9gyz;

export const TagsLimitExceededException = _Error221dj9jsp9gyz;

export type UnsupportedOperationException = _Error221dj9jsp9gyz;

export const UnsupportedOperationException = _Error221dj9jsp9gyz;

export type NoManagementAccountSLRExistsException = _Error221dj9jsp9gyz;

export const NoManagementAccountSLRExistsException = _Error221dj9jsp9gyz;

export type ChannelNotFoundException = _Error221dj9jsp9gyz;

export const ChannelNotFoundException = _Error221dj9jsp9gyz;

export type EventDataStoreNotFoundException = _Error221dj9jsp9gyz;

export const EventDataStoreNotFoundException = _Error221dj9jsp9gyz;

export type ConflictException = _Error221dj9jsp9gyz;

export const ConflictException = _Error221dj9jsp9gyz;

export type CancelQueryRequest = {
  readonly EventDataStore?: _String2r2gm70w29bu5;
  readonly QueryId: _String2rkicl9iht3lz;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const CancelQueryRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(_String2r2gm70w29bu5),
  QueryId: _String2rkicl9iht3lz,
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type CancelQueryResponse = {
  readonly QueryId: _String2rkicl9iht3lz;
  readonly QueryStatus: QueryStatus;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const CancelQueryResponse = Schema.Struct({
  QueryId: _String2rkicl9iht3lz,
  QueryStatus: QueryStatus,
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type InactiveQueryException = _Error221dj9jsp9gyz;

export const InactiveQueryException = _Error221dj9jsp9gyz;

export type InvalidParameterException = _Error221dj9jsp9gyz;

export const InvalidParameterException = _Error221dj9jsp9gyz;

export type QueryIdNotFoundException = _Error221dj9jsp9gyz;

export const QueryIdNotFoundException = _Error221dj9jsp9gyz;

export type CreateChannelRequest = {
  readonly Name: _String2os1mbwpuk8s5;
  readonly Source: _String2acbgisr7cipp;
  readonly Destinations: globalThis.ReadonlyArray<Destination>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateChannelRequest = Schema.Struct({
  Name: _String2os1mbwpuk8s5,
  Source: _String2acbgisr7cipp,
  Destinations: Schema.Array(Destination)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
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
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateChannelResponse = {
  readonly ChannelArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Source?: _String2acbgisr7cipp;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Source: Schema.optionalKey(_String2acbgisr7cipp),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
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
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type ChannelAlreadyExistsException = _Error221dj9jsp9gyz;

export const ChannelAlreadyExistsException = _Error221dj9jsp9gyz;

export type ChannelMaxLimitExceededException = _Error221dj9jsp9gyz;

export const ChannelMaxLimitExceededException = _Error221dj9jsp9gyz;

export type InvalidEventDataStoreCategoryException = _Error221dj9jsp9gyz;

export const InvalidEventDataStoreCategoryException = _Error221dj9jsp9gyz;

export type InvalidSourceException = _Error221dj9jsp9gyz;

export const InvalidSourceException = _Error221dj9jsp9gyz;

export type CreateDashboardRequest = {
  readonly Name: _String26k3xmhqqacdw;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly TerminationProtectionEnabled?: boolean;
  readonly Widgets?: globalThis.ReadonlyArray<RequestWidget>;
};

export const CreateDashboardRequest = Schema.Struct({
  Name: _String26k3xmhqqacdw,
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
});

export type CreateDashboardResponse = {
  readonly DashboardArn?: _String26wlvsq9q2c7c;
  readonly Name?: _String26k3xmhqqacdw;
  readonly Type?: DashboardType;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
};

export const CreateDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(_String26wlvsq9q2c7c),
  Name: Schema.optionalKey(_String26k3xmhqqacdw),
  Type: Schema.optionalKey(DashboardType),
  Widgets: Schema.optionalKey(Schema.Array(Widget)),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type InsufficientEncryptionPolicyException = _Error221dj9jsp9gyz;

export const InsufficientEncryptionPolicyException = _Error221dj9jsp9gyz;

export type InvalidQueryStatementException = _Error221dj9jsp9gyz;

export const InvalidQueryStatementException = _Error221dj9jsp9gyz;

export type ServiceQuotaExceededException = _Error221dj9jsp9gyz;

export const ServiceQuotaExceededException = _Error221dj9jsp9gyz;

export type CreateEventDataStoreRequest = {
  readonly Name: _String2os1mbwpuk8s5;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly StartIngestion?: boolean;
  readonly BillingMode?: BillingMode;
};

export const CreateEventDataStoreRequest = Schema.Struct({
  Name: _String2os1mbwpuk8s5,
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  StartIngestion: Schema.optionalKey(Schema.Boolean),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type CreateEventDataStoreResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly BillingMode?: BillingMode;
};

export const CreateEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type CloudTrailAccessNotEnabledException = _Error221dj9jsp9gyz;

export const CloudTrailAccessNotEnabledException = _Error221dj9jsp9gyz;

export type EventDataStoreAlreadyExistsException = _Error221dj9jsp9gyz;

export const EventDataStoreAlreadyExistsException = _Error221dj9jsp9gyz;

export type EventDataStoreMaxLimitExceededException = _Error221dj9jsp9gyz;

export const EventDataStoreMaxLimitExceededException = _Error221dj9jsp9gyz;

export type InsufficientDependencyServiceAccessPermissionException =
  _Error221dj9jsp9gyz;

export const InsufficientDependencyServiceAccessPermissionException =
  _Error221dj9jsp9gyz;

export type InvalidEventSelectorsException = _Error221dj9jsp9gyz;

export const InvalidEventSelectorsException = _Error221dj9jsp9gyz;

export type InvalidKmsKeyIdException = _Error221dj9jsp9gyz;

export const InvalidKmsKeyIdException = _Error221dj9jsp9gyz;

export type KmsException = _Error221dj9jsp9gyz;

export const KmsException = _Error221dj9jsp9gyz;

export type KmsKeyNotFoundException = _Error221dj9jsp9gyz;

export const KmsKeyNotFoundException = _Error221dj9jsp9gyz;

export type OrganizationNotInAllFeaturesModeException = _Error221dj9jsp9gyz;

export const OrganizationNotInAllFeaturesModeException = _Error221dj9jsp9gyz;

export type OrganizationsNotInUseException = _Error221dj9jsp9gyz;

export const OrganizationsNotInUseException = _Error221dj9jsp9gyz;

export type ThrottlingException = _Error221dj9jsp9gyz;

export const ThrottlingException = _Error221dj9jsp9gyz;

export type CreateTrailRequest = {
  readonly Name: string;
  readonly S3BucketName: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly EnableLogFileValidation?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly TagsList?: globalThis.ReadonlyArray<Tag>;
  readonly RecursiveLogging?: boolean;
};

export const CreateTrailRequest = Schema.Struct({
  Name: Schema.String,
  S3BucketName: Schema.String,
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  SnsTopicName: Schema.optionalKey(Schema.String),
  IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
  IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
  EnableLogFileValidation: Schema.optionalKey(Schema.Boolean),
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
  TagsList: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
});

export type CreateTrailResponse = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const CreateTrailResponse = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  S3BucketName: Schema.optionalKey(Schema.String),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  SnsTopicName: Schema.optionalKey(Schema.String),
  SnsTopicARN: Schema.optionalKey(Schema.String),
  IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
  IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
  TrailARN: Schema.optionalKey(Schema.String),
  LogFileValidationEnabled: Schema.optionalKey(Schema.Boolean),
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
});

export type CloudTrailInvalidClientTokenIdException = _Error221dj9jsp9gyz;

export const CloudTrailInvalidClientTokenIdException = _Error221dj9jsp9gyz;

export type CloudWatchLogsDeliveryUnavailableException = _Error221dj9jsp9gyz;

export const CloudWatchLogsDeliveryUnavailableException = _Error221dj9jsp9gyz;

export type InvalidCloudWatchLogsLogGroupArnException = _Error221dj9jsp9gyz;

export const InvalidCloudWatchLogsLogGroupArnException = _Error221dj9jsp9gyz;

export type InvalidCloudWatchLogsRoleArnException = _Error221dj9jsp9gyz;

export const InvalidCloudWatchLogsRoleArnException = _Error221dj9jsp9gyz;

export type InvalidParameterCombinationException = _Error221dj9jsp9gyz;

export const InvalidParameterCombinationException = _Error221dj9jsp9gyz;

export type InvalidS3BucketNameException = _Error221dj9jsp9gyz;

export const InvalidS3BucketNameException = _Error221dj9jsp9gyz;

export type InvalidS3PrefixException = _Error221dj9jsp9gyz;

export const InvalidS3PrefixException = _Error221dj9jsp9gyz;

export type InvalidSnsTopicNameException = _Error221dj9jsp9gyz;

export const InvalidSnsTopicNameException = _Error221dj9jsp9gyz;

export type KmsKeyDisabledException = _Error2mbq2b92t2rsj;

export const KmsKeyDisabledException = _Error2mbq2b92t2rsj;

export type TrailAlreadyExistsException = _Error221dj9jsp9gyz;

export const TrailAlreadyExistsException = _Error221dj9jsp9gyz;

export type InsufficientS3BucketPolicyException = _Error221dj9jsp9gyz;

export const InsufficientS3BucketPolicyException = _Error221dj9jsp9gyz;

export type InsufficientSnsTopicPolicyException = _Error221dj9jsp9gyz;

export const InsufficientSnsTopicPolicyException = _Error221dj9jsp9gyz;

export type MaximumNumberOfTrailsExceededException = _Error221dj9jsp9gyz;

export const MaximumNumberOfTrailsExceededException = _Error221dj9jsp9gyz;

export type S3BucketDoesNotExistException = _Error221dj9jsp9gyz;

export const S3BucketDoesNotExistException = _Error221dj9jsp9gyz;

export type TrailNotProvidedException = _Error221dj9jsp9gyz;

export const TrailNotProvidedException = _Error221dj9jsp9gyz;

export type DeleteChannelRequest = { readonly Channel: _String2h6td6l2d2qsz };

export const DeleteChannelRequest = Schema.Struct({
  Channel: _String2h6td6l2d2qsz,
});

export type DeleteDashboardRequest = {
  readonly DashboardId: _String26wlvsq9q2c7c;
};

export const DeleteDashboardRequest = Schema.Struct({
  DashboardId: _String26wlvsq9q2c7c,
});

export type DeleteEventDataStoreRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const DeleteEventDataStoreRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type ChannelExistsForEDSException = _Error221dj9jsp9gyz;

export const ChannelExistsForEDSException = _Error221dj9jsp9gyz;

export type EventDataStoreFederationEnabledException = _Error221dj9jsp9gyz;

export const EventDataStoreFederationEnabledException = _Error221dj9jsp9gyz;

export type EventDataStoreHasOngoingImportException = _Error221dj9jsp9gyz;

export const EventDataStoreHasOngoingImportException = _Error221dj9jsp9gyz;

export type EventDataStoreTerminationProtectedException = _Error221dj9jsp9gyz;

export const EventDataStoreTerminationProtectedException = _Error221dj9jsp9gyz;

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: _String2h6td6l2d2qsz;
};

export const DeleteResourcePolicyRequest = Schema.Struct({
  ResourceArn: _String2h6td6l2d2qsz,
});

export type ResourceARNNotValidException = _Error221dj9jsp9gyz;

export const ResourceARNNotValidException = _Error221dj9jsp9gyz;

export type ResourcePolicyNotFoundException = _Error221dj9jsp9gyz;

export const ResourcePolicyNotFoundException = _Error221dj9jsp9gyz;

export type DeleteTrailRequest = { readonly Name: string };

export const DeleteTrailRequest = Schema.Struct({ Name: Schema.String });

export type InvalidHomeRegionException = _Error221dj9jsp9gyz;

export const InvalidHomeRegionException = _Error221dj9jsp9gyz;

export type TrailNotFoundException = _Error221dj9jsp9gyz;

export const TrailNotFoundException = _Error221dj9jsp9gyz;

export type DeregisterOrganizationDelegatedAdminRequest = {
  readonly DelegatedAdminAccountId: _String21hi49sune4dk;
};

export const DeregisterOrganizationDelegatedAdminRequest = Schema.Struct({
  DelegatedAdminAccountId: _String21hi49sune4dk,
});

export type AccountNotRegisteredException = _Error221dj9jsp9gyz;

export const AccountNotRegisteredException = _Error221dj9jsp9gyz;

export type NotOrganizationManagementAccountException = _Error221dj9jsp9gyz;

export const NotOrganizationManagementAccountException = _Error221dj9jsp9gyz;

export type AccountNotFoundException = _Error221dj9jsp9gyz;

export const AccountNotFoundException = _Error221dj9jsp9gyz;

export type DescribeQueryRequest = {
  readonly EventDataStore?: _String2r2gm70w29bu5;
  readonly QueryId?: _String2rkicl9iht3lz;
  readonly QueryAlias?: _String2tg4m59khsn63;
  readonly RefreshId?: _String1y8034mgbwhkf;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const DescribeQueryRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(_String2r2gm70w29bu5),
  QueryId: Schema.optionalKey(_String2rkicl9iht3lz),
  QueryAlias: Schema.optionalKey(_String2tg4m59khsn63),
  RefreshId: Schema.optionalKey(_String1y8034mgbwhkf),
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type DescribeQueryResponse = {
  readonly QueryId?: _String2rkicl9iht3lz;
  readonly QueryString?: _String29mjhubjkoxtz;
  readonly QueryStatus?: QueryStatus;
  readonly QueryStatistics?: QueryStatisticsForDescribeQuery;
  readonly ErrorMessage?: _String1z31cktvd3586;
  readonly DeliveryS3Uri?: _String2hp4xurl14sto;
  readonly DeliveryStatus?: DeliveryStatus;
  readonly Prompt?: _String2v9zz2tc2lgim;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const DescribeQueryResponse = Schema.Struct({
  QueryId: Schema.optionalKey(_String2rkicl9iht3lz),
  QueryString: Schema.optionalKey(_String29mjhubjkoxtz),
  QueryStatus: Schema.optionalKey(QueryStatus),
  QueryStatistics: Schema.optionalKey(QueryStatisticsForDescribeQuery),
  ErrorMessage: Schema.optionalKey(_String1z31cktvd3586),
  DeliveryS3Uri: Schema.optionalKey(_String2hp4xurl14sto),
  DeliveryStatus: Schema.optionalKey(DeliveryStatus),
  Prompt: Schema.optionalKey(_String2v9zz2tc2lgim),
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type DescribeTrailsRequest = {
  readonly trailNameList?: globalThis.ReadonlyArray<string>;
  readonly includeShadowTrails?: boolean;
};

export const DescribeTrailsRequest = Schema.Struct({
  trailNameList: Schema.optionalKey(Schema.Array(Schema.String)),
  includeShadowTrails: Schema.optionalKey(Schema.Boolean),
});

export type DescribeTrailsResponse = {
  readonly trailList?: globalThis.ReadonlyArray<Trail>;
};

export const DescribeTrailsResponse = Schema.Struct({
  trailList: Schema.optionalKey(Schema.Array(Trail)),
});

export type DisableFederationRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const DisableFederationRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type DisableFederationResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly FederationStatus?: FederationStatus;
};

export const DisableFederationResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  FederationStatus: Schema.optionalKey(FederationStatus),
});

export type ConcurrentModificationException = _Error221dj9jsp9gyz;

export const ConcurrentModificationException = _Error221dj9jsp9gyz;

export type AccessDeniedException = _Error221dj9jsp9gyz;

export const AccessDeniedException = _Error221dj9jsp9gyz;

export type EnableFederationRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
  readonly FederationRoleArn: _String2imyfv5etrprj;
};

export const EnableFederationRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
  FederationRoleArn: _String2imyfv5etrprj,
});

export type EnableFederationResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: _String2imyfv5etrprj;
};

export const EnableFederationResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(_String2imyfv5etrprj),
});

export type GenerateQueryRequest = {
  readonly EventDataStores: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly Prompt: _String2v9zz2tc2lgim;
};

export const GenerateQueryRequest = Schema.Struct({
  EventDataStores: Schema.Array(_String2h6td6l2d2qsz)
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
  Prompt: _String2v9zz2tc2lgim,
});

export type GenerateQueryResponse = {
  readonly QueryStatement?: _String29mjhubjkoxtz;
  readonly QueryAlias?: _String2tg4m59khsn63;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const GenerateQueryResponse = Schema.Struct({
  QueryStatement: Schema.optionalKey(_String29mjhubjkoxtz),
  QueryAlias: Schema.optionalKey(_String2tg4m59khsn63),
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type GenerateResponseException = _Error221dj9jsp9gyz;

export const GenerateResponseException = _Error221dj9jsp9gyz;

export type GetChannelRequest = { readonly Channel: _String2h6td6l2d2qsz };

export const GetChannelRequest = Schema.Struct({
  Channel: _String2h6td6l2d2qsz,
});

export type GetChannelResponse = {
  readonly ChannelArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Source?: _String2acbgisr7cipp;
  readonly SourceConfig?: SourceConfig;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly IngestionStatus?: IngestionStatus;
};

export const GetChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Source: Schema.optionalKey(_String2acbgisr7cipp),
  SourceConfig: Schema.optionalKey(SourceConfig),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  IngestionStatus: Schema.optionalKey(IngestionStatus),
});

export type GetDashboardRequest = {
  readonly DashboardId: _String26wlvsq9q2c7c;
};

export const GetDashboardRequest = Schema.Struct({
  DashboardId: _String26wlvsq9q2c7c,
});

export type GetDashboardResponse = {
  readonly DashboardArn?: _String26wlvsq9q2c7c;
  readonly Type?: DashboardType;
  readonly Status?: DashboardStatus;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly LastRefreshId?: _String1y8034mgbwhkf;
  readonly LastRefreshFailureReason?: _String1z31cktvd3586;
  readonly TerminationProtectionEnabled?: boolean;
};

export const GetDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(_String26wlvsq9q2c7c),
  Type: Schema.optionalKey(DashboardType),
  Status: Schema.optionalKey(DashboardStatus),
  Widgets: Schema.optionalKey(Schema.Array(Widget)),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastRefreshId: Schema.optionalKey(_String1y8034mgbwhkf),
  LastRefreshFailureReason: Schema.optionalKey(_String1z31cktvd3586),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type GetEventConfigurationRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: string;
};

export const GetEventConfigurationRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(Schema.String),
});

export type GetEventConfigurationResponse = {
  readonly TrailARN?: string;
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const GetEventConfigurationResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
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
});

export type InvalidEventDataStoreStatusException = _Error221dj9jsp9gyz;

export const InvalidEventDataStoreStatusException = _Error221dj9jsp9gyz;

export type GetEventDataStoreRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const GetEventDataStoreRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type GetEventDataStoreResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly BillingMode?: BillingMode;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: _String2imyfv5etrprj;
  readonly PartitionKeys?: globalThis.ReadonlyArray<PartitionKey>;
};

export const GetEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  BillingMode: Schema.optionalKey(BillingMode),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(_String2imyfv5etrprj),
  PartitionKeys: Schema.optionalKey(
    Schema.Array(PartitionKey)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type GetEventSelectorsRequest = { readonly TrailName: string };

export const GetEventSelectorsRequest = Schema.Struct({
  TrailName: Schema.String,
});

export type GetEventSelectorsResponse = {
  readonly TrailARN?: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const GetEventSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type GetImportRequest = { readonly ImportId: _String2rkicl9iht3lz };

export const GetImportRequest = Schema.Struct({
  ImportId: _String2rkicl9iht3lz,
});

export type GetImportResponse = {
  readonly ImportId?: _String2rkicl9iht3lz;
  readonly Destinations?: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly ImportStatistics?: ImportStatistics;
};

export const GetImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(_String2rkicl9iht3lz),
  Destinations: Schema.optionalKey(
    Schema.Array(_String2h6td6l2d2qsz)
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
  ImportSource: Schema.optionalKey(ImportSource),
  StartEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportStatistics: Schema.optionalKey(ImportStatistics),
});

export type ImportNotFoundException = _Error221dj9jsp9gyz;

export const ImportNotFoundException = _Error221dj9jsp9gyz;

export type GetInsightSelectorsRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: _String2h6td6l2d2qsz;
};

export const GetInsightSelectorsRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(_String2h6td6l2d2qsz),
});

export type GetInsightSelectorsResponse = {
  readonly TrailARN?: string;
  readonly InsightSelectors?: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly InsightsDestination?: _String2h6td6l2d2qsz;
};

export const GetInsightSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.optionalKey(Schema.Array(InsightSelector)),
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  InsightsDestination: Schema.optionalKey(_String2h6td6l2d2qsz),
});

export type InsightNotEnabledException = _Error221dj9jsp9gyz;

export const InsightNotEnabledException = _Error221dj9jsp9gyz;

export type GetQueryResultsRequest = {
  readonly EventDataStore?: _String2r2gm70w29bu5;
  readonly QueryId: _String2rkicl9iht3lz;
  readonly NextToken?: _String1z31cktvd3586;
  readonly MaxQueryResults?: number;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const GetQueryResultsRequest = Schema.Struct({
  EventDataStore: Schema.optionalKey(_String2r2gm70w29bu5),
  QueryId: _String2rkicl9iht3lz,
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
  MaxQueryResults: Schema.optionalKey(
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
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type GetQueryResultsResponse = {
  readonly QueryStatus?: QueryStatus;
  readonly QueryStatistics?: QueryStatistics;
  readonly QueryResultRows?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<QueryResultColumn>
  >;
  readonly NextToken?: _String1z31cktvd3586;
  readonly ErrorMessage?: _String1z31cktvd3586;
};

export const GetQueryResultsResponse = Schema.Struct({
  QueryStatus: Schema.optionalKey(QueryStatus),
  QueryStatistics: Schema.optionalKey(QueryStatistics),
  QueryResultRows: Schema.optionalKey(
    Schema.Array(Schema.Array(QueryResultColumn)),
  ),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
  ErrorMessage: Schema.optionalKey(_String1z31cktvd3586),
});

export type InvalidMaxResultsException = _Error221dj9jsp9gyz;

export const InvalidMaxResultsException = _Error221dj9jsp9gyz;

export type InvalidNextTokenException = _Error221dj9jsp9gyz;

export const InvalidNextTokenException = _Error221dj9jsp9gyz;

export type GetResourcePolicyRequest = {
  readonly ResourceArn: _String2h6td6l2d2qsz;
};

export const GetResourcePolicyRequest = Schema.Struct({
  ResourceArn: _String2h6td6l2d2qsz,
});

export type GetResourcePolicyResponse = {
  readonly ResourceArn?: _String2h6td6l2d2qsz;
  readonly ResourcePolicy?: _String2b7hrukec3176;
  readonly DelegatedAdminResourcePolicy?: _String2b7hrukec3176;
};

export const GetResourcePolicyResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  ResourcePolicy: Schema.optionalKey(_String2b7hrukec3176),
  DelegatedAdminResourcePolicy: Schema.optionalKey(_String2b7hrukec3176),
});

export type GetTrailRequest = { readonly Name: string };

export const GetTrailRequest = Schema.Struct({ Name: Schema.String });

export type GetTrailResponse = { readonly Trail?: Trail };

export const GetTrailResponse = Schema.Struct({
  Trail: Schema.optionalKey(Trail),
});

export type GetTrailStatusRequest = { readonly Name: string };

export const GetTrailStatusRequest = Schema.Struct({ Name: Schema.String });

export type GetTrailStatusResponse = {
  readonly IsLogging?: boolean;
  readonly LatestDeliveryError?: string;
  readonly LatestNotificationError?: string;
  readonly LatestDeliveryTime?: number;
  readonly LatestNotificationTime?: number;
  readonly StartLoggingTime?: number;
  readonly StopLoggingTime?: number;
  readonly LatestCloudWatchLogsDeliveryError?: string;
  readonly LatestCloudWatchLogsDeliveryTime?: number;
  readonly LatestDigestDeliveryTime?: number;
  readonly LatestDigestDeliveryError?: string;
  readonly LatestDeliveryAttemptTime?: string;
  readonly LatestNotificationAttemptTime?: string;
  readonly LatestNotificationAttemptSucceeded?: string;
  readonly LatestDeliveryAttemptSucceeded?: string;
  readonly TimeLoggingStarted?: string;
  readonly TimeLoggingStopped?: string;
};

export const GetTrailStatusResponse = Schema.Struct({
  IsLogging: Schema.optionalKey(Schema.Boolean),
  LatestDeliveryError: Schema.optionalKey(Schema.String),
  LatestNotificationError: Schema.optionalKey(Schema.String),
  LatestDeliveryTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestNotificationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StartLoggingTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StopLoggingTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestCloudWatchLogsDeliveryError: Schema.optionalKey(Schema.String),
  LatestCloudWatchLogsDeliveryTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestDigestDeliveryTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestDigestDeliveryError: Schema.optionalKey(Schema.String),
  LatestDeliveryAttemptTime: Schema.optionalKey(Schema.String),
  LatestNotificationAttemptTime: Schema.optionalKey(Schema.String),
  LatestNotificationAttemptSucceeded: Schema.optionalKey(Schema.String),
  LatestDeliveryAttemptSucceeded: Schema.optionalKey(Schema.String),
  TimeLoggingStarted: Schema.optionalKey(Schema.String),
  TimeLoggingStopped: Schema.optionalKey(Schema.String),
});

export type ListChannelsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListChannelsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListChannelsResponse = {
  readonly Channels?: globalThis.ReadonlyArray<Channel>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListChannelsResponse = Schema.Struct({
  Channels: Schema.optionalKey(Schema.Array(Channel)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListDashboardsRequest = {
  readonly NamePrefix?: _String26k3xmhqqacdw;
  readonly Type?: DashboardType;
  readonly NextToken?: _String1z31cktvd3586;
  readonly MaxResults?: number;
};

export const ListDashboardsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String26k3xmhqqacdw),
  Type: Schema.optionalKey(DashboardType),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
  MaxResults: Schema.optionalKey(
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
});

export type ListDashboardsResponse = {
  readonly Dashboards?: globalThis.ReadonlyArray<DashboardDetail>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListDashboardsResponse = Schema.Struct({
  Dashboards: Schema.optionalKey(Schema.Array(DashboardDetail)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListEventDataStoresRequest = {
  readonly NextToken?: _String1z31cktvd3586;
  readonly MaxResults?: number;
};

export const ListEventDataStoresRequest = Schema.Struct({
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
  MaxResults: Schema.optionalKey(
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
});

export type ListEventDataStoresResponse = {
  readonly EventDataStores?: globalThis.ReadonlyArray<EventDataStore>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListEventDataStoresResponse = Schema.Struct({
  EventDataStores: Schema.optionalKey(Schema.Array(EventDataStore)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListImportFailuresRequest = {
  readonly ImportId: _String2rkicl9iht3lz;
  readonly MaxResults?: number;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListImportFailuresRequest = Schema.Struct({
  ImportId: _String2rkicl9iht3lz,
  MaxResults: Schema.optionalKey(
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
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListImportFailuresResponse = {
  readonly Failures?: globalThis.ReadonlyArray<ImportFailureListItem>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListImportFailuresResponse = Schema.Struct({
  Failures: Schema.optionalKey(Schema.Array(ImportFailureListItem)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListImportsRequest = {
  readonly MaxResults?: number;
  readonly Destination?: _String2h6td6l2d2qsz;
  readonly ImportStatus?: ImportStatus;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListImportsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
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
  Destination: Schema.optionalKey(_String2h6td6l2d2qsz),
  ImportStatus: Schema.optionalKey(ImportStatus),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListImportsResponse = {
  readonly Imports?: globalThis.ReadonlyArray<ImportsListItem>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListImportsResponse = Schema.Struct({
  Imports: Schema.optionalKey(Schema.Array(ImportsListItem)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListInsightsDataRequest = {
  readonly InsightSource: _String2h6td6l2d2qsz;
  readonly DataType: ListInsightsDataType;
  readonly Dimensions?: ListInsightsDataDimensions;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly MaxResults?: number;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListInsightsDataRequest = Schema.Struct({
  InsightSource: _String2h6td6l2d2qsz,
  DataType: ListInsightsDataType,
  Dimensions: Schema.optionalKey(ListInsightsDataDimensions),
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
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListInsightsDataResponse = {
  readonly Events?: globalThis.ReadonlyArray<Event>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListInsightsDataResponse = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(Event)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type ListInsightsMetricDataRequest = {
  readonly TrailName?: string;
  readonly EventSource: _String2qnuvvojjw6je;
  readonly EventName: _String2uxnxkfn2d7k7;
  readonly InsightType: InsightType;
  readonly ErrorCode?: _String2hfurm5903adq;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly Period?: number;
  readonly DataType?: InsightsMetricDataType;
  readonly MaxResults?: number;
  readonly NextToken?: _String27v9lpgdv8w3q;
};

export const ListInsightsMetricDataRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventSource: _String2qnuvvojjw6je,
  EventName: _String2uxnxkfn2d7k7,
  InsightType: InsightType,
  ErrorCode: Schema.optionalKey(_String2hfurm5903adq),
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
  Period: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  DataType: Schema.optionalKey(InsightsMetricDataType),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(21600).annotate({
          expected: "a value less than or equal to 21600",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(_String27v9lpgdv8w3q),
});

export type ListInsightsMetricDataResponse = {
  readonly TrailARN?: string;
  readonly EventSource?: _String2qnuvvojjw6je;
  readonly EventName?: _String2uxnxkfn2d7k7;
  readonly InsightType?: InsightType;
  readonly ErrorCode?: _String2hfurm5903adq;
  readonly Timestamps?: globalThis.ReadonlyArray<number>;
  readonly Values?: globalThis.ReadonlyArray<number>;
  readonly NextToken?: _String27v9lpgdv8w3q;
};

export const ListInsightsMetricDataResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSource: Schema.optionalKey(_String2qnuvvojjw6je),
  EventName: Schema.optionalKey(_String2uxnxkfn2d7k7),
  InsightType: Schema.optionalKey(InsightType),
  ErrorCode: Schema.optionalKey(_String2hfurm5903adq),
  Timestamps: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(_String27v9lpgdv8w3q),
});

export type ListPublicKeysRequest = {
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly NextToken?: string;
};

export const ListPublicKeysRequest = Schema.Struct({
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
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListPublicKeysResponse = {
  readonly PublicKeyList?: globalThis.ReadonlyArray<PublicKey>;
  readonly NextToken?: string;
};

export const ListPublicKeysResponse = Schema.Struct({
  PublicKeyList: Schema.optionalKey(Schema.Array(PublicKey)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidTimeRangeException = _Error221dj9jsp9gyz;

export const InvalidTimeRangeException = _Error221dj9jsp9gyz;

export type InvalidTokenException = _Error221dj9jsp9gyz;

export const InvalidTokenException = _Error221dj9jsp9gyz;

export type ListQueriesRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
  readonly NextToken?: _String1z31cktvd3586;
  readonly MaxResults?: number;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly QueryStatus?: QueryStatus;
};

export const ListQueriesRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
  MaxResults: Schema.optionalKey(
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
  QueryStatus: Schema.optionalKey(QueryStatus),
});

export type ListQueriesResponse = {
  readonly Queries?: globalThis.ReadonlyArray<Query>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const ListQueriesResponse = Schema.Struct({
  Queries: Schema.optionalKey(Schema.Array(Query)),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type InvalidDateRangeException = _Error221dj9jsp9gyz;

export const InvalidDateRangeException = _Error221dj9jsp9gyz;

export type InvalidQueryStatusException = _Error221dj9jsp9gyz;

export const InvalidQueryStatusException = _Error221dj9jsp9gyz;

export type ListTagsRequest = {
  readonly ResourceIdList: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListTagsRequest = Schema.Struct({
  ResourceIdList: Schema.Array(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsResponse = {
  readonly ResourceTagList?: globalThis.ReadonlyArray<ResourceTag>;
  readonly NextToken?: string;
};

export const ListTagsResponse = Schema.Struct({
  ResourceTagList: Schema.optionalKey(Schema.Array(ResourceTag)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTrailsRequest = { readonly NextToken?: string };

export const ListTrailsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTrailsResponse = {
  readonly Trails?: globalThis.ReadonlyArray<TrailInfo>;
  readonly NextToken?: string;
};

export const ListTrailsResponse = Schema.Struct({
  Trails: Schema.optionalKey(Schema.Array(TrailInfo)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type LookupEventsRequest = {
  readonly LookupAttributes?: globalThis.ReadonlyArray<LookupAttribute>;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly EventCategory?: EventCategory;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const LookupEventsRequest = Schema.Struct({
  LookupAttributes: Schema.optionalKey(Schema.Array(LookupAttribute)),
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
  EventCategory: Schema.optionalKey(EventCategory),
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

export type LookupEventsResponse = {
  readonly Events?: globalThis.ReadonlyArray<Event>;
  readonly NextToken?: string;
};

export const LookupEventsResponse = Schema.Struct({
  Events: Schema.optionalKey(Schema.Array(Event)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidEventCategoryException = _Error221dj9jsp9gyz;

export const InvalidEventCategoryException = _Error221dj9jsp9gyz;

export type InvalidLookupAttributesException = _Error221dj9jsp9gyz;

export const InvalidLookupAttributesException = _Error221dj9jsp9gyz;

export type PutEventConfigurationRequest = {
  readonly TrailName?: string;
  readonly EventDataStore?: string;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const PutEventConfigurationRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  EventDataStore: Schema.optionalKey(Schema.String),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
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
});

export type PutEventConfigurationResponse = {
  readonly TrailARN?: string;
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly MaxEventSize?: MaxEventSize;
  readonly ContextKeySelectors?: globalThis.ReadonlyArray<ContextKeySelector>;
  readonly AggregationConfigurations?: globalThis.ReadonlyArray<AggregationConfiguration>;
};

export const PutEventConfigurationResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  MaxEventSize: Schema.optionalKey(MaxEventSize),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  AggregationConfigurations: Schema.optionalKey(
    Schema.Array(AggregationConfiguration)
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
});

export type InsufficientIAMAccessPermissionException = _Error221dj9jsp9gyz;

export const InsufficientIAMAccessPermissionException = _Error221dj9jsp9gyz;

export type PutEventSelectorsRequest = {
  readonly TrailName: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const PutEventSelectorsRequest = Schema.Struct({
  TrailName: Schema.String,
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type PutEventSelectorsResponse = {
  readonly TrailARN?: string;
  readonly EventSelectors?: globalThis.ReadonlyArray<EventSelector>;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
};

export const PutEventSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  EventSelectors: Schema.optionalKey(Schema.Array(EventSelector)),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
});

export type PutInsightSelectorsRequest = {
  readonly TrailName?: string;
  readonly InsightSelectors: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStore?: _String2h6td6l2d2qsz;
  readonly InsightsDestination?: _String2h6td6l2d2qsz;
};

export const PutInsightSelectorsRequest = Schema.Struct({
  TrailName: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.Array(InsightSelector),
  EventDataStore: Schema.optionalKey(_String2h6td6l2d2qsz),
  InsightsDestination: Schema.optionalKey(_String2h6td6l2d2qsz),
});

export type PutInsightSelectorsResponse = {
  readonly TrailARN?: string;
  readonly InsightSelectors?: globalThis.ReadonlyArray<InsightSelector>;
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly InsightsDestination?: _String2h6td6l2d2qsz;
};

export const PutInsightSelectorsResponse = Schema.Struct({
  TrailARN: Schema.optionalKey(Schema.String),
  InsightSelectors: Schema.optionalKey(Schema.Array(InsightSelector)),
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  InsightsDestination: Schema.optionalKey(_String2h6td6l2d2qsz),
});

export type InvalidInsightSelectorsException = _Error221dj9jsp9gyz;

export const InvalidInsightSelectorsException = _Error221dj9jsp9gyz;

export type PutResourcePolicyRequest = {
  readonly ResourceArn: _String2h6td6l2d2qsz;
  readonly ResourcePolicy: _String2b7hrukec3176;
};

export const PutResourcePolicyRequest = Schema.Struct({
  ResourceArn: _String2h6td6l2d2qsz,
  ResourcePolicy: _String2b7hrukec3176,
});

export type PutResourcePolicyResponse = {
  readonly ResourceArn?: _String2h6td6l2d2qsz;
  readonly ResourcePolicy?: _String2b7hrukec3176;
  readonly DelegatedAdminResourcePolicy?: _String2b7hrukec3176;
};

export const PutResourcePolicyResponse = Schema.Struct({
  ResourceArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  ResourcePolicy: Schema.optionalKey(_String2b7hrukec3176),
  DelegatedAdminResourcePolicy: Schema.optionalKey(_String2b7hrukec3176),
});

export type ResourcePolicyNotValidException = _Error221dj9jsp9gyz;

export const ResourcePolicyNotValidException = _Error221dj9jsp9gyz;

export type RegisterOrganizationDelegatedAdminRequest = {
  readonly MemberAccountId: _String21hi49sune4dk;
};

export const RegisterOrganizationDelegatedAdminRequest = Schema.Struct({
  MemberAccountId: _String21hi49sune4dk,
});

export type AccountRegisteredException = _Error221dj9jsp9gyz;

export const AccountRegisteredException = _Error221dj9jsp9gyz;

export type CannotDelegateManagementAccountException = _Error221dj9jsp9gyz;

export const CannotDelegateManagementAccountException = _Error221dj9jsp9gyz;

export type DelegatedAdminAccountLimitExceededException = _Error221dj9jsp9gyz;

export const DelegatedAdminAccountLimitExceededException = _Error221dj9jsp9gyz;

export type RemoveTagsRequest = {
  readonly ResourceId: string;
  readonly TagsList: globalThis.ReadonlyArray<Tag>;
};

export const RemoveTagsRequest = Schema.Struct({
  ResourceId: Schema.String,
  TagsList: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type RestoreEventDataStoreRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const RestoreEventDataStoreRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type RestoreEventDataStoreResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly BillingMode?: BillingMode;
};

export const RestoreEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type SearchSampleQueriesRequest = {
  readonly SearchPhrase: _String23l55kkelxy84;
  readonly MaxResults?: number;
  readonly NextToken?: _String1z31cktvd3586;
};

export const SearchSampleQueriesRequest = Schema.Struct({
  SearchPhrase: _String23l55kkelxy84,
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
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type SearchSampleQueriesResponse = {
  readonly SearchResults?: globalThis.ReadonlyArray<SearchSampleQueriesSearchResult>;
  readonly NextToken?: _String1z31cktvd3586;
};

export const SearchSampleQueriesResponse = Schema.Struct({
  SearchResults: Schema.optionalKey(
    Schema.Array(SearchSampleQueriesSearchResult),
  ),
  NextToken: Schema.optionalKey(_String1z31cktvd3586),
});

export type StartDashboardRefreshRequest = {
  readonly DashboardId: _String26wlvsq9q2c7c;
  readonly QueryParameterValues?: QueryParameterValues;
};

export const StartDashboardRefreshRequest = Schema.Struct({
  DashboardId: _String26wlvsq9q2c7c,
  QueryParameterValues: Schema.optionalKey(QueryParameterValues),
});

export type StartDashboardRefreshResponse = {
  readonly RefreshId?: _String1y8034mgbwhkf;
};

export const StartDashboardRefreshResponse = Schema.Struct({
  RefreshId: Schema.optionalKey(_String1y8034mgbwhkf),
});

export type StartEventDataStoreIngestionRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const StartEventDataStoreIngestionRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type StartImportRequest = {
  readonly Destinations?: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportId?: _String2rkicl9iht3lz;
};

export const StartImportRequest = Schema.Struct({
  Destinations: Schema.optionalKey(
    Schema.Array(_String2h6td6l2d2qsz)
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
  ImportSource: Schema.optionalKey(ImportSource),
  StartEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportId: Schema.optionalKey(_String2rkicl9iht3lz),
});

export type StartImportResponse = {
  readonly ImportId?: _String2rkicl9iht3lz;
  readonly Destinations?: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly ImportSource?: ImportSource;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const StartImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(_String2rkicl9iht3lz),
  Destinations: Schema.optionalKey(
    Schema.Array(_String2h6td6l2d2qsz)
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
  ImportSource: Schema.optionalKey(ImportSource),
  StartEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type AccountHasOngoingImportException = _Error221dj9jsp9gyz;

export const AccountHasOngoingImportException = _Error221dj9jsp9gyz;

export type InvalidImportSourceException = _Error221dj9jsp9gyz;

export const InvalidImportSourceException = _Error221dj9jsp9gyz;

export type StartLoggingRequest = { readonly Name: string };

export const StartLoggingRequest = Schema.Struct({ Name: Schema.String });

export type StartQueryRequest = {
  readonly QueryStatement?: _String29mjhubjkoxtz;
  readonly DeliveryS3Uri?: _String2hp4xurl14sto;
  readonly QueryAlias?: _String2tg4m59khsn63;
  readonly QueryParameters?: globalThis.ReadonlyArray<_String20rcq4q7kh2v0>;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const StartQueryRequest = Schema.Struct({
  QueryStatement: Schema.optionalKey(_String29mjhubjkoxtz),
  DeliveryS3Uri: Schema.optionalKey(_String2hp4xurl14sto),
  QueryAlias: Schema.optionalKey(_String2tg4m59khsn63),
  QueryParameters: Schema.optionalKey(
    Schema.Array(_String20rcq4q7kh2v0)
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
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type StartQueryResponse = {
  readonly QueryId?: _String2rkicl9iht3lz;
  readonly EventDataStoreOwnerAccountId?: _String21hi49sune4dk;
};

export const StartQueryResponse = Schema.Struct({
  QueryId: Schema.optionalKey(_String2rkicl9iht3lz),
  EventDataStoreOwnerAccountId: Schema.optionalKey(_String21hi49sune4dk),
});

export type MaxConcurrentQueriesException = _Error221dj9jsp9gyz;

export const MaxConcurrentQueriesException = _Error221dj9jsp9gyz;

export type StopEventDataStoreIngestionRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
};

export const StopEventDataStoreIngestionRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
});

export type StopImportRequest = { readonly ImportId: _String2rkicl9iht3lz };

export const StopImportRequest = Schema.Struct({
  ImportId: _String2rkicl9iht3lz,
});

export type StopImportResponse = {
  readonly ImportId?: _String2rkicl9iht3lz;
  readonly ImportSource?: ImportSource;
  readonly Destinations?: globalThis.ReadonlyArray<_String2h6td6l2d2qsz>;
  readonly ImportStatus?: ImportStatus;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly StartEventTime?: number;
  readonly EndEventTime?: number;
  readonly ImportStatistics?: ImportStatistics;
};

export const StopImportResponse = Schema.Struct({
  ImportId: Schema.optionalKey(_String2rkicl9iht3lz),
  ImportSource: Schema.optionalKey(ImportSource),
  Destinations: Schema.optionalKey(
    Schema.Array(_String2h6td6l2d2qsz)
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
  ImportStatus: Schema.optionalKey(ImportStatus),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StartEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ImportStatistics: Schema.optionalKey(ImportStatistics),
});

export type StopLoggingRequest = { readonly Name: string };

export const StopLoggingRequest = Schema.Struct({ Name: Schema.String });

export type UpdateChannelRequest = {
  readonly Channel: _String2h6td6l2d2qsz;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
  readonly Name?: _String2os1mbwpuk8s5;
};

export const UpdateChannelRequest = Schema.Struct({
  Channel: _String2h6td6l2d2qsz,
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
});

export type UpdateChannelResponse = {
  readonly ChannelArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Source?: _String2acbgisr7cipp;
  readonly Destinations?: globalThis.ReadonlyArray<Destination>;
};

export const UpdateChannelResponse = Schema.Struct({
  ChannelArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Source: Schema.optionalKey(_String2acbgisr7cipp),
  Destinations: Schema.optionalKey(
    Schema.Array(Destination)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type UpdateDashboardRequest = {
  readonly DashboardId: _String26wlvsq9q2c7c;
  readonly Widgets?: globalThis.ReadonlyArray<RequestWidget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
};

export const UpdateDashboardRequest = Schema.Struct({
  DashboardId: _String26wlvsq9q2c7c,
  Widgets: Schema.optionalKey(Schema.Array(RequestWidget)),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateDashboardResponse = {
  readonly DashboardArn?: _String26wlvsq9q2c7c;
  readonly Name?: _String26k3xmhqqacdw;
  readonly Type?: DashboardType;
  readonly Widgets?: globalThis.ReadonlyArray<Widget>;
  readonly RefreshSchedule?: RefreshSchedule;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
};

export const UpdateDashboardResponse = Schema.Struct({
  DashboardArn: Schema.optionalKey(_String26wlvsq9q2c7c),
  Name: Schema.optionalKey(_String26k3xmhqqacdw),
  Type: Schema.optionalKey(DashboardType),
  Widgets: Schema.optionalKey(Schema.Array(Widget)),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateEventDataStoreRequest = {
  readonly EventDataStore: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly BillingMode?: BillingMode;
};

export const UpdateEventDataStoreRequest = Schema.Struct({
  EventDataStore: _String2h6td6l2d2qsz,
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  BillingMode: Schema.optionalKey(BillingMode),
});

export type UpdateEventDataStoreResponse = {
  readonly EventDataStoreArn?: _String2h6td6l2d2qsz;
  readonly Name?: _String2os1mbwpuk8s5;
  readonly Status?: EventDataStoreStatus;
  readonly AdvancedEventSelectors?: globalThis.ReadonlyArray<AdvancedEventSelector>;
  readonly MultiRegionEnabled?: boolean;
  readonly OrganizationEnabled?: boolean;
  readonly RetentionPeriod?: number;
  readonly TerminationProtectionEnabled?: boolean;
  readonly CreatedTimestamp?: number;
  readonly UpdatedTimestamp?: number;
  readonly KmsKeyId?: _String22rysiowcwdgy;
  readonly BillingMode?: BillingMode;
  readonly FederationStatus?: FederationStatus;
  readonly FederationRoleArn?: _String2imyfv5etrprj;
};

export const UpdateEventDataStoreResponse = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(_String2h6td6l2d2qsz),
  Name: Schema.optionalKey(_String2os1mbwpuk8s5),
  Status: Schema.optionalKey(EventDataStoreStatus),
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector),
  ),
  MultiRegionEnabled: Schema.optionalKey(Schema.Boolean),
  OrganizationEnabled: Schema.optionalKey(Schema.Boolean),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3653).annotate({
          expected: "a value less than or equal to 3653",
        }),
      ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  CreatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UpdatedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(_String22rysiowcwdgy),
  BillingMode: Schema.optionalKey(BillingMode),
  FederationStatus: Schema.optionalKey(FederationStatus),
  FederationRoleArn: Schema.optionalKey(_String2imyfv5etrprj),
});

export type UpdateTrailRequest = {
  readonly Name: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly EnableLogFileValidation?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const UpdateTrailRequest = Schema.Struct({
  Name: Schema.String,
  S3BucketName: Schema.optionalKey(Schema.String),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  SnsTopicName: Schema.optionalKey(Schema.String),
  IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
  IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
  EnableLogFileValidation: Schema.optionalKey(Schema.Boolean),
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
});

export type UpdateTrailResponse = {
  readonly Name?: string;
  readonly S3BucketName?: string;
  readonly S3KeyPrefix?: string;
  readonly SnsTopicName?: string;
  readonly SnsTopicARN?: string;
  readonly IncludeGlobalServiceEvents?: boolean;
  readonly IsMultiRegionTrail?: boolean;
  readonly TrailARN?: string;
  readonly LogFileValidationEnabled?: boolean;
  readonly CloudWatchLogsLogGroupArn?: string;
  readonly CloudWatchLogsRoleArn?: string;
  readonly KmsKeyId?: string;
  readonly IsOrganizationTrail?: boolean;
  readonly RecursiveLogging?: boolean;
};

export const UpdateTrailResponse = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  S3BucketName: Schema.optionalKey(Schema.String),
  S3KeyPrefix: Schema.optionalKey(Schema.String),
  SnsTopicName: Schema.optionalKey(Schema.String),
  SnsTopicARN: Schema.optionalKey(Schema.String),
  IncludeGlobalServiceEvents: Schema.optionalKey(Schema.Boolean),
  IsMultiRegionTrail: Schema.optionalKey(Schema.Boolean),
  TrailARN: Schema.optionalKey(Schema.String),
  LogFileValidationEnabled: Schema.optionalKey(Schema.Boolean),
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  CloudWatchLogsRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  IsOrganizationTrail: Schema.optionalKey(Schema.Boolean),
  RecursiveLogging: Schema.optionalKey(Schema.Boolean),
});
