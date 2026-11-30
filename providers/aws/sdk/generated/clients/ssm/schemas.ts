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

export type _String2qejpkgoc2jon = string;

export const _String2qejpkgoc2jon = Schema.String.check(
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
      identifier: "_String2qejpkgoc2jon",
    }),
  );

export type _String1yg13l2uke3v5 = string;

export const _String1yg13l2uke3v5 = Schema.String.check(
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
      identifier: "_String1yg13l2uke3v5",
    }),
  );

export type Tag = {
  readonly Key: _String2qejpkgoc2jon;
  readonly Value: _String1yg13l2uke3v5;
};

export const Tag = Schema.Struct({
  Key: _String2qejpkgoc2jon,
  Value: _String1yg13l2uke3v5,
}).annotate({ identifier: "Tag" });

export type _Error2gk8ummlb2853 = { readonly [x: string]: Schema.Json };

export const _Error2gk8ummlb2853 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "_Error2gk8ummlb2853" });

export type _Error2amntzmcc0nwv = { readonly Message?: string };

export const _Error2amntzmcc0nwv = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2amntzmcc0nwv" });

export type _String245hoi0bkhvct = string;

export const _String245hoi0bkhvct = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u")).annotate({
    expected: "a string matching the RegExp ^(oi)-[0-9a-f]{12}$",
    identifier: "_String245hoi0bkhvct",
  }),
);

export type _Error2l59okj6ys6mj = {
  readonly ParameterNames?: globalThis.ReadonlyArray<string>;
  readonly Message?: string;
};

export const _Error2l59okj6ys6mj = Schema.Struct({
  ParameterNames: Schema.optionalKey(Schema.Array(Schema.String)),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2l59okj6ys6mj" });

export type _Error2i7dw1h545em1 = {
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly LimitType?: string;
  readonly Message?: string;
};

export const _Error2i7dw1h545em1 = Schema.Struct({
  ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LimitType: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2i7dw1h545em1" });

export type _Error2ta5eu6j7p3c3 = {
  readonly Message?: string;
  readonly ResourceUri?: string;
  readonly OpsItemId?: _String245hoi0bkhvct;
};

export const _Error2ta5eu6j7p3c3 = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceUri: Schema.optionalKey(Schema.String),
  OpsItemId: Schema.optionalKey(_String245hoi0bkhvct),
}).annotate({ identifier: "_Error2ta5eu6j7p3c3" });

export type _String2j7q505u4whjf = string;

export const _String2j7q505u4whjf = Schema.String.check(
  Schema.isMinCodePoints(36).annotate({
    expected: "a string with at least 36 code points",
  }),
).check(
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "_String2j7q505u4whjf",
  }),
);

export type _String2qkf1jopzhaeg = string;

export const _String2qkf1jopzhaeg = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
  ).annotate({
    expected:
      "a string matching the RegExp ^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$",
    identifier: "_String2qkf1jopzhaeg",
  }),
);

export type _String2io9ojqrfmmzb = string;

export const _String2io9ojqrfmmzb = Schema.String.check(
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
      identifier: "_String2io9ojqrfmmzb",
    }),
  );

export type _String2pox0cge86s9p = string;

export const _String2pox0cge86s9p = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2pox0cge86s9p",
  }),
);

export type _String261bkc0ducdoz = string;

export const _String261bkc0ducdoz = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "_String261bkc0ducdoz",
  }),
);

export type _String2945j8q01e6f7 = string;

export const _String2945j8q01e6f7 = Schema.String.check(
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
      identifier: "_String2945j8q01e6f7",
    }),
  );

export type _String2i6whvd7h7xz6 = string;

export const _String2i6whvd7h7xz6 = Schema.String.check(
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
      identifier: "_String2i6whvd7h7xz6",
    }),
  );

export type RegistrationMetadataItem = {
  readonly Key: _String2945j8q01e6f7;
  readonly Value: _String2i6whvd7h7xz6;
};

export const RegistrationMetadataItem = Schema.Struct({
  Key: _String2945j8q01e6f7,
  Value: _String2i6whvd7h7xz6,
}).annotate({ identifier: "RegistrationMetadataItem" });

export type _String24sjg152j98nf = string;

export const _String24sjg152j98nf = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    identifier: "_String24sjg152j98nf",
  }),
);

export type _String2fit1utw01xk7 = string;

export const _String2fit1utw01xk7 = Schema.String.check(
  Schema.isMinCodePoints(20).annotate({
    expected: "a string with at least 20 code points",
  }),
).check(
  Schema.isMaxCodePoints(250).annotate({
    expected: "a string with at most 250 code points",
    identifier: "_String2fit1utw01xk7",
  }),
);

export type _String2bkkuw7g7xdsb = string;

export const _String2bkkuw7g7xdsb = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,128}$",
    identifier: "_String2bkkuw7g7xdsb",
  }),
);

export type _String2bpn2nfi6wjlr = string;

export const _String2bpn2nfi6wjlr = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
  ).annotate({
    expected:
      "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
    identifier: "_String2bpn2nfi6wjlr",
  }),
);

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

export type _String27ct35ir5wiy0 = string;

export const _String27ct35ir5wiy0 = Schema.String.check(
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
      identifier: "_String27ct35ir5wiy0",
    }),
  );

export type Target = {
  readonly Key?: _String27ct35ir5wiy0;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Target = Schema.Struct({
  Key: Schema.optionalKey(_String27ct35ir5wiy0),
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

export type _String266rwvuenay6h = string;

export const _String266rwvuenay6h = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
).check(
  Schema.isMaxCodePoints(20).annotate({
    expected: "a string with at most 20 code points",
    identifier: "_String266rwvuenay6h",
  }),
);

export type _String2leb0usuqq44m = string;

export const _String2leb0usuqq44m = Schema.String.check(
  Schema.isMinCodePoints(3).annotate({
    expected: "a string with at least 3 code points",
  }),
).check(
  Schema.isMaxCodePoints(63).annotate({
    expected: "a string with at most 63 code points",
    identifier: "_String2leb0usuqq44m",
  }),
);

export type _String2turubyrqqszd = string;

export const _String2turubyrqqszd = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(500).annotate({
    expected: "a string with at most 500 code points",
    identifier: "_String2turubyrqqszd",
  }),
);

export type S3OutputLocation = {
  readonly OutputS3Region?: _String266rwvuenay6h;
  readonly OutputS3BucketName?: _String2leb0usuqq44m;
  readonly OutputS3KeyPrefix?: _String2turubyrqqszd;
};

export const S3OutputLocation = Schema.Struct({
  OutputS3Region: Schema.optionalKey(_String266rwvuenay6h),
  OutputS3BucketName: Schema.optionalKey(_String2leb0usuqq44m),
  OutputS3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
}).annotate({ identifier: "S3OutputLocation" });

export type InstanceAssociationOutputLocation = {
  readonly S3Location?: S3OutputLocation;
};

export const InstanceAssociationOutputLocation = Schema.Struct({
  S3Location: Schema.optionalKey(S3OutputLocation),
}).annotate({ identifier: "InstanceAssociationOutputLocation" });

export type _String2kvvxonmq9yow = string;

export const _String2kvvxonmq9yow = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
    identifier: "_String2kvvxonmq9yow",
  }),
);

export type _String2ncufe0if9xvw = string;

export const _String2ncufe0if9xvw = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "_String2ncufe0if9xvw",
  }),
);

export type _String2kg5k1uhty2vw = string;

export const _String2kg5k1uhty2vw = Schema.String.check(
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
      new globalThis.RegExp("^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$",
      identifier: "_String2kg5k1uhty2vw",
    }),
  );

export type _String2chvl61ejrwuc = string;

export const _String2chvl61ejrwuc = Schema.String.check(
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
      identifier: "_String2chvl61ejrwuc",
    }),
  );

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

export type _String2utryga1xctxd = string;

export const _String2utryga1xctxd = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@/-]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w+=,.@/-]+$",
      identifier: "_String2utryga1xctxd",
    }),
  );

export type _String290vo3ektxwo7 = string;

export const _String290vo3ektxwo7 = Schema.String.check(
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
      identifier: "_String290vo3ektxwo7",
    }),
  );

export type Alarm = { readonly Name: _String290vo3ektxwo7 };

export const Alarm = Schema.Struct({ Name: _String290vo3ektxwo7 }).annotate({
  identifier: "Alarm",
});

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

export type _String2mlnjcey042gw = string;

export const _String2mlnjcey042gw = Schema.String.check(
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
      identifier: "_String2mlnjcey042gw",
    }),
  );

export type TargetLocation = {
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
  readonly TargetLocationMaxConcurrency?: _String2chvl61ejrwuc;
  readonly TargetLocationMaxErrors?: _String2kg5k1uhty2vw;
  readonly ExecutionRoleName?: _String2utryga1xctxd;
  readonly TargetLocationAlarmConfiguration?: AlarmConfiguration;
  readonly IncludeChildOrganizationUnits?: boolean;
  readonly ExcludeAccounts?: globalThis.ReadonlyArray<_String2mlnjcey042gw>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetsMaxConcurrency?: _String2chvl61ejrwuc;
  readonly TargetsMaxErrors?: _String2kg5k1uhty2vw;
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
  TargetLocationMaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  TargetLocationMaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  ExecutionRoleName: Schema.optionalKey(_String2utryga1xctxd),
  TargetLocationAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  IncludeChildOrganizationUnits: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  ExcludeAccounts: Schema.optionalKey(
    Schema.Array(_String2mlnjcey042gw)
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
  TargetsMaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  TargetsMaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
}).annotate({ identifier: "TargetLocation" });

export type TargetMap = {
  readonly [x: string]: globalThis.ReadonlyArray<_String2ncufe0if9xvw>;
};

export const TargetMap = Schema.Record(
  Schema.String,
  Schema.Array(_String2ncufe0if9xvw)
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

export type _String24yy6zcsa2d46 = string;

export const _String24yy6zcsa2d46 = Schema.String.check(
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
      new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$",
      identifier: "_String24yy6zcsa2d46",
    }),
  );

export type _String2vm7z6pu1ebfq = string;

export const _String2vm7z6pu1ebfq = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^(([$]LATEST)|([1-9][0-9]*))$",
    identifier: "_String2vm7z6pu1ebfq",
  }),
);

export type AssociationStatusName = "Pending" | "Success" | "Failed";

export const AssociationStatusName = Schema.Literals([
  "Pending",
  "Success",
  "Failed",
]).annotate({ identifier: "AssociationStatusName" });

export type _String2oj2fnjykfzyz = string;

export const _String2oj2fnjykfzyz = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "_String2oj2fnjykfzyz",
  }),
);

export type _String2j11sd2yfddrc = string;

export const _String2j11sd2yfddrc = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "_String2j11sd2yfddrc",
  }),
);

export type AssociationStatus = {
  readonly Date: number;
  readonly Name: AssociationStatusName;
  readonly Message: _String2oj2fnjykfzyz;
  readonly AdditionalInfo?: _String2j11sd2yfddrc;
};

export const AssociationStatus = Schema.Struct({
  Date: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Name: AssociationStatusName,
  Message: _String2oj2fnjykfzyz,
  AdditionalInfo: Schema.optionalKey(_String2j11sd2yfddrc),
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

export type _String2969i62xvy3tu = string;

export const _String2969i62xvy3tu = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    identifier: "_String2969i62xvy3tu",
  }),
);

export type ExternalAlarmState = "UNKNOWN" | "ALARM";

export const ExternalAlarmState = Schema.Literals([
  "UNKNOWN",
  "ALARM",
]).annotate({ identifier: "ExternalAlarmState" });

export type AlarmStateInformation = {
  readonly Name: _String290vo3ektxwo7;
  readonly State: ExternalAlarmState;
};

export const AlarmStateInformation = Schema.Struct({
  Name: _String290vo3ektxwo7,
  State: ExternalAlarmState,
}).annotate({ identifier: "AlarmStateInformation" });

export type AssociationDescription = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly Date?: number;
  readonly LastUpdateAssociationDate?: number;
  readonly Status?: AssociationStatus;
  readonly Overview?: AssociationOverview;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly AutomationTargetParameterName?: _String2ncufe0if9xvw;
  readonly Parameters?: Parameters;
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly LastExecutionDate?: number;
  readonly LastSuccessfulExecutionDate?: number;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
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
  readonly AssociationDispatchAssumeRole?: _String24yy6zcsa2d46;
};

export const AssociationDescription = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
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
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  AutomationTargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
  Parameters: Schema.optionalKey(Parameters),
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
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
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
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
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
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
  AssociationDispatchAssumeRole: Schema.optionalKey(_String24yy6zcsa2d46),
}).annotate({ identifier: "AssociationDescription" });

export type _Error2fx1rtorjqcs0 = { readonly Message?: string };

export const _Error2fx1rtorjqcs0 = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2fx1rtorjqcs0" });

export type CreateAssociationBatchRequestEntry = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly Parameters?: Parameters;
  readonly AutomationTargetParameterName?: _String2ncufe0if9xvw;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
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
  Name: _String2bkkuw7g7xdsb,
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  Parameters: Schema.optionalKey(Parameters),
  AutomationTargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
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

export type _String2uwo0gdzbwdhb = string;

export const _String2uwo0gdzbwdhb = Schema.String.check(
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
      identifier: "_String2uwo0gdzbwdhb",
    }),
  );

export type _String2jc915ag8qu65 = string;

export const _String2jc915ag8qu65 = Schema.String.check(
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
      identifier: "_String2jc915ag8qu65",
    }),
  );

export type _String2ha84x7se5f69 = string;

export const _String2ha84x7se5f69 = Schema.String.check(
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
      identifier: "_String2ha84x7se5f69",
    }),
  );

export type _String2pp1r2ttnfnnc = string;

export const _String2pp1r2ttnfnnc = Schema.String.check(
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
      identifier: "_String2pp1r2ttnfnnc",
    }),
  );

export type _String2iiatn3xwpmxu = string;

export const _String2iiatn3xwpmxu = Schema.String.check(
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
      identifier: "_String2iiatn3xwpmxu",
    }),
  );

export type _String22ugef22ugagu = string;

export const _String22ugef22ugagu = Schema.String.check(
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
      identifier: "_String22ugef22ugagu",
    }),
  );

export type AzureSubscription = {
  readonly Id: _String2pp1r2ttnfnnc;
  readonly DisplayName?: _String22ugef22ugagu;
};

export const AzureSubscription = Schema.Struct({
  Id: _String2pp1r2ttnfnnc,
  DisplayName: Schema.optionalKey(_String22ugef22ugagu),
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
  readonly TenantId: _String2pp1r2ttnfnnc;
  readonly TenantDisplayName?: _String2iiatn3xwpmxu;
  readonly ApplicationId: _String2pp1r2ttnfnnc;
  readonly ApplicationDisplayName?: _String2iiatn3xwpmxu;
  readonly Targets?: ConfigurationTargets;
};

export const AzureConfiguration = Schema.Struct({
  TenantId: _String2pp1r2ttnfnnc,
  TenantDisplayName: Schema.optionalKey(_String2iiatn3xwpmxu),
  ApplicationId: _String2pp1r2ttnfnnc,
  ApplicationDisplayName: Schema.optionalKey(_String2iiatn3xwpmxu),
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

export type _String22wxg9msc2k3t = string;

export const _String22wxg9msc2k3t = Schema.String.check(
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
      identifier: "_String22wxg9msc2k3t",
    }),
  );

export type _String2goxnq60en505 = string;

export const _String2goxnq60en505 = Schema.String.check(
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
      identifier: "_String2goxnq60en505",
    }),
  );

export type _Error28vrbol0lckpj = {
  readonly Message: string;
  readonly ResourceId?: string;
  readonly ResourceType?: string;
  readonly QuotaCode: string;
  readonly ServiceCode: string;
};

export const _Error28vrbol0lckpj = Schema.Struct({
  Message: Schema.String,
  ResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
  QuotaCode: Schema.String,
  ServiceCode: Schema.String,
}).annotate({ identifier: "_Error28vrbol0lckpj" });

export type _String28g7bvj0ipi4l = string;

export const _String28g7bvj0ipi4l = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "_String28g7bvj0ipi4l",
  }),
);

export type _String2avf9gde333cz = string;

export const _String2avf9gde333cz = Schema.String.check(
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
      identifier: "_String2avf9gde333cz",
    }),
  );

export type _String2kwd02795acby = string;

export const _String2kwd02795acby = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
    identifier: "_String2kwd02795acby",
  }),
);

export type DocumentRequires = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly Version?: _String2bpn2nfi6wjlr;
  readonly RequireType?: _String2avf9gde333cz;
  readonly VersionName?: _String2kwd02795acby;
};

export const DocumentRequires = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
  Version: Schema.optionalKey(_String2bpn2nfi6wjlr),
  RequireType: Schema.optionalKey(_String2avf9gde333cz),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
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
  readonly Values?: globalThis.ReadonlyArray<_String2oj2fnjykfzyz>;
  readonly Name?: _String2kvvxonmq9yow;
};

export const AttachmentsSource = Schema.Struct({
  Key: Schema.optionalKey(AttachmentsSourceKey),
  Values: Schema.optionalKey(
    Schema.Array(_String2oj2fnjykfzyz)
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
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
}).annotate({ identifier: "AttachmentsSource" });

export type _String2vl1u3yzysm0d = string;

export const _String2vl1u3yzysm0d = Schema.String.check(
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
      identifier: "_String2vl1u3yzysm0d",
    }),
  );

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

export type _String2lqoedcn90f86 = string;

export const _String2lqoedcn90f86 = Schema.String.check(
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
      identifier: "_String2lqoedcn90f86",
    }),
  );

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

export type _String2aia86mt98f1h = string;

export const _String2aia86mt98f1h = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^([0-9]+)\\.([0-9]+)$",
    identifier: "_String2aia86mt98f1h",
  }),
);

export type AttachmentInformation = { readonly Name?: _String2kvvxonmq9yow };

export const AttachmentInformation = Schema.Struct({
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
}).annotate({ identifier: "AttachmentInformation" });

export type ReviewStatus = "APPROVED" | "NOT_REVIEWED" | "PENDING" | "REJECTED";

export const ReviewStatus = Schema.Literals([
  "APPROVED",
  "NOT_REVIEWED",
  "PENDING",
  "REJECTED",
]).annotate({ identifier: "ReviewStatus" });

export type _String209x1wc8btphj = string;

export const _String209x1wc8btphj = Schema.String.check(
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
      identifier: "_String209x1wc8btphj",
    }),
  );

export type ReviewInformation = {
  readonly ReviewedTime?: number;
  readonly Status?: ReviewStatus;
  readonly Reviewer?: _String209x1wc8btphj;
};

export const ReviewInformation = Schema.Struct({
  ReviewedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(ReviewStatus),
  Reviewer: Schema.optionalKey(_String209x1wc8btphj),
}).annotate({ identifier: "ReviewInformation" });

export type _String2hxd0o9c7m80u = string;

export const _String2hxd0o9c7m80u = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "_String2hxd0o9c7m80u",
  }),
);

export type DocumentDescription = {
  readonly Sha1?: string;
  readonly Hash?: _String2pox0cge86s9p;
  readonly HashType?: DocumentHashType;
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly VersionName?: _String2kwd02795acby;
  readonly Owner?: string;
  readonly CreatedDate?: number;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Description?: string;
  readonly Parameters?: globalThis.ReadonlyArray<DocumentParameter>;
  readonly PlatformTypes?: globalThis.ReadonlyArray<PlatformType>;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: _String2aia86mt98f1h;
  readonly LatestVersion?: _String2bpn2nfi6wjlr;
  readonly DefaultVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: _String2lqoedcn90f86;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AttachmentsInformation?: globalThis.ReadonlyArray<AttachmentInformation>;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly Author?: string;
  readonly ReviewInformation?: globalThis.ReadonlyArray<ReviewInformation>;
  readonly ApprovedVersion?: _String2bpn2nfi6wjlr;
  readonly PendingReviewVersion?: _String2bpn2nfi6wjlr;
  readonly ReviewStatus?: ReviewStatus;
  readonly Category?: globalThis.ReadonlyArray<_String2hxd0o9c7m80u>;
  readonly CategoryEnum?: globalThis.ReadonlyArray<_String2hxd0o9c7m80u>;
};

export const DocumentDescription = Schema.Struct({
  Sha1: Schema.optionalKey(Schema.String),
  Hash: Schema.optionalKey(_String2pox0cge86s9p),
  HashType: Schema.optionalKey(DocumentHashType),
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  Owner: Schema.optionalKey(Schema.String),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(DocumentStatus),
  StatusInformation: Schema.optionalKey(Schema.String),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Description: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Array(DocumentParameter)),
  PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
  DocumentType: Schema.optionalKey(DocumentType),
  SchemaVersion: Schema.optionalKey(_String2aia86mt98f1h),
  LatestVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DefaultVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(_String2lqoedcn90f86),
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
  ApprovedVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  PendingReviewVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  ReviewStatus: Schema.optionalKey(ReviewStatus),
  Category: Schema.optionalKey(
    Schema.Array(_String2hxd0o9c7m80u)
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
    Schema.Array(_String2hxd0o9c7m80u)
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

export type _Error2l11dmbu3back = { readonly Message?: string };

export const _Error2l11dmbu3back = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2l11dmbu3back" });

export type _String2nx6xg2xzc1zu = string;

export const _String2nx6xg2xzc1zu = Schema.String.check(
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
      identifier: "_String2nx6xg2xzc1zu",
    }),
  );

export type _String20m4c9l9ycc12 = string;

export const _String20m4c9l9ycc12 = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
      identifier: "_String20m4c9l9ycc12",
    }),
  );

export type _String2929ogn0ivgec = string;

export const _String2929ogn0ivgec = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "_String2929ogn0ivgec",
  }),
);

export type _String2k3qurwjhgove = string;

export const _String2k3qurwjhgove = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u")).annotate({
      expected: "a string matching the RegExp ^mw-[0-9a-f]{17}$",
      identifier: "_String2k3qurwjhgove",
    }),
  );

export type _String2rfhqxruigftz = string;

export const _String2rfhqxruigftz = Schema.String.check(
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
      identifier: "_String2rfhqxruigftz",
    }),
  );

export type _String2lhyat1fsp5a0 = string;

export const _String2lhyat1fsp5a0 = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[\\s\\S]*\\S[\\s\\S]*$",
    identifier: "_String2lhyat1fsp5a0",
  }),
);

export type OpsItemDataType = "SearchableString" | "String";

export const OpsItemDataType = Schema.Literals([
  "SearchableString",
  "String",
]).annotate({ identifier: "OpsItemDataType" });

export type OpsItemDataValue = {
  readonly Value?: _String2lhyat1fsp5a0;
  readonly Type?: OpsItemDataType;
};

export const OpsItemDataValue = Schema.Struct({
  Value: Schema.optionalKey(_String2lhyat1fsp5a0),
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

export type _String1z2imady4srvw = string;

export const _String1z2imady4srvw = Schema.String.check(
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
      identifier: "_String1z2imady4srvw",
    }),
  );

export type _String2pydog45v88jz = string;

export const _String2pydog45v88jz = Schema.String.check(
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
      identifier: "_String2pydog45v88jz",
    }),
  );

export type _String2jphbukvqy1hw = string;

export const _String2jphbukvqy1hw = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "_String2jphbukvqy1hw",
  }),
);

export type _String1yohnmeuzcop9 = string;

export const _String1yohnmeuzcop9 = Schema.String.check(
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
      identifier: "_String1yohnmeuzcop9",
    }),
  );

export type _Error26tg8ankkf1ay = {
  readonly Message?: string;
  readonly OpsItemId?: string;
};

export const _Error26tg8ankkf1ay = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  OpsItemId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error26tg8ankkf1ay" });

export type _String2c6uju5h3pial = string;

export const _String2c6uju5h3pial = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "_String2c6uju5h3pial",
  }),
);

export type MetadataValue = { readonly Value?: _String2c6uju5h3pial };

export const MetadataValue = Schema.Struct({
  Value: Schema.optionalKey(_String2c6uju5h3pial),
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

export type _String2wxi712w4409b = string;

export const _String2wxi712w4409b = Schema.String.check(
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
      identifier: "_String2wxi712w4409b",
    }),
  );

export type _Error2ppvw460fl6gx = { readonly message?: string };

export const _Error2ppvw460fl6gx = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2ppvw460fl6gx" });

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
  readonly Values: globalThis.ReadonlyArray<_String2929ogn0ivgec>;
};

export const PatchFilter = Schema.Struct({
  Key: PatchFilterKey,
  Values: Schema.Array(_String2929ogn0ivgec)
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

export type _String250kh7qy31oxs = string;

export const _String250kh7qy31oxs = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(10).annotate({
    expected: "a string with at most 10 code points",
    identifier: "_String250kh7qy31oxs",
  }),
);

export type PatchRule = {
  readonly PatchFilterGroup: PatchFilterGroup;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApproveAfterDays?: number;
  readonly ApproveUntilDate?: _String250kh7qy31oxs;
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
  ApproveUntilDate: Schema.optionalKey(_String250kh7qy31oxs),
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

export type _String2vx6qll5h6avf = string;

export const _String2vx6qll5h6avf = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "_String2vx6qll5h6avf",
  }),
);

export type PatchAction = "ALLOW_AS_DEPENDENCY" | "BLOCK";

export const PatchAction = Schema.Literals([
  "ALLOW_AS_DEPENDENCY",
  "BLOCK",
]).annotate({ identifier: "PatchAction" });

export type _String1yinpetc0iqs7 = string;

export const _String1yinpetc0iqs7 = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,50}$",
    identifier: "_String1yinpetc0iqs7",
  }),
);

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

export type _String27nq2a7372cnb = string;

export const _String27nq2a7372cnb = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
      identifier: "_String27nq2a7372cnb",
    }),
  );

export type PatchSource = {
  readonly Name: _String1yinpetc0iqs7;
  readonly Products: globalThis.ReadonlyArray<_String2b51q9tud948o>;
  readonly Configuration: _String27nq2a7372cnb;
};

export const PatchSource = Schema.Struct({
  Name: _String1yinpetc0iqs7,
  Products: Schema.Array(_String2b51q9tud948o)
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
  Configuration: _String27nq2a7372cnb,
}).annotate({ identifier: "PatchSource" });

export type PatchComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const PatchComplianceStatus = Schema.Literals([
  "COMPLIANT",
  "NON_COMPLIANT",
]).annotate({ identifier: "PatchComplianceStatus" });

export type _String2t5qlhd4jl9a4 = string;

export const _String2t5qlhd4jl9a4 = Schema.String.check(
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
      identifier: "_String2t5qlhd4jl9a4",
    }),
  );

export type _String2qo1dm7yw2p9q = string;

export const _String2qo1dm7yw2p9q = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String2qo1dm7yw2p9q",
  }),
);

export type ResourceDataSyncS3Format = "JsonSerDe";

export const ResourceDataSyncS3Format = Schema.Literal("JsonSerDe").annotate({
  identifier: "ResourceDataSyncS3Format",
});

export type _String2ti81dd74idax = string;

export const _String2ti81dd74idax = Schema.String.check(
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
      identifier: "_String2ti81dd74idax",
    }),
  );

export type ResourceDataSyncDestinationDataSharing = {
  readonly DestinationDataSharingType?: _String2929ogn0ivgec;
};

export const ResourceDataSyncDestinationDataSharing = Schema.Struct({
  DestinationDataSharingType: Schema.optionalKey(_String2929ogn0ivgec),
}).annotate({ identifier: "ResourceDataSyncDestinationDataSharing" });

export type ResourceDataSyncS3Destination = {
  readonly BucketName: _String2qo1dm7yw2p9q;
  readonly Prefix?: _String2kf2le5wn1rwd;
  readonly SyncFormat: ResourceDataSyncS3Format;
  readonly Region: _String2929ogn0ivgec;
  readonly AWSKMSKeyARN?: _String2ti81dd74idax;
  readonly DestinationDataSharing?: ResourceDataSyncDestinationDataSharing;
};

export const ResourceDataSyncS3Destination = Schema.Struct({
  BucketName: _String2qo1dm7yw2p9q,
  Prefix: Schema.optionalKey(_String2kf2le5wn1rwd),
  SyncFormat: ResourceDataSyncS3Format,
  Region: _String2929ogn0ivgec,
  AWSKMSKeyARN: Schema.optionalKey(_String2ti81dd74idax),
  DestinationDataSharing: Schema.optionalKey(
    ResourceDataSyncDestinationDataSharing,
  ),
}).annotate({ identifier: "ResourceDataSyncS3Destination" });

export type _String2e8ciqzzg6t8g = string;

export const _String2e8ciqzzg6t8g = Schema.String.check(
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
      identifier: "_String2e8ciqzzg6t8g",
    }),
  );

export type ResourceDataSyncOrganizationalUnit = {
  readonly OrganizationalUnitId?: _String2e8ciqzzg6t8g;
};

export const ResourceDataSyncOrganizationalUnit = Schema.Struct({
  OrganizationalUnitId: Schema.optionalKey(_String2e8ciqzzg6t8g),
}).annotate({ identifier: "ResourceDataSyncOrganizationalUnit" });

export type ResourceDataSyncAwsOrganizationsSource = {
  readonly OrganizationSourceType: _String2929ogn0ivgec;
  readonly OrganizationalUnits?: globalThis.ReadonlyArray<ResourceDataSyncOrganizationalUnit>;
};

export const ResourceDataSyncAwsOrganizationsSource = Schema.Struct({
  OrganizationSourceType: _String2929ogn0ivgec,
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
  readonly SourceType: _String2929ogn0ivgec;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions: globalThis.ReadonlyArray<_String2929ogn0ivgec>;
  readonly IncludeFutureRegions?: boolean;
  readonly EnableAllOpsDataSources?: boolean;
};

export const ResourceDataSyncSource = Schema.Struct({
  SourceType: _String2929ogn0ivgec,
  AwsOrganizationsSource: Schema.optionalKey(
    ResourceDataSyncAwsOrganizationsSource,
  ),
  SourceRegions: Schema.Array(_String2929ogn0ivgec),
  IncludeFutureRegions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  EnableAllOpsDataSources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ResourceDataSyncSource" });

export type _Error2abqldeeuws7w = { readonly SyncName?: _String2929ogn0ivgec };

export const _Error2abqldeeuws7w = Schema.Struct({
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
}).annotate({ identifier: "_Error2abqldeeuws7w" });

export type _String21plaeubeztwq = string;

export const _String21plaeubeztwq = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^(AWS|Custom):.*$", "u")).annotate({
      expected: "a string matching the RegExp ^(AWS|Custom):.*$",
      identifier: "_String21plaeubeztwq",
    }),
  );

export type InventorySchemaDeleteOption = "DisableSchema" | "DeleteSchema";

export const InventorySchemaDeleteOption = Schema.Literals([
  "DisableSchema",
  "DeleteSchema",
]).annotate({ identifier: "InventorySchemaDeleteOption" });

export type _String2upskh0vyurbt = string;

export const _String2upskh0vyurbt = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    identifier: "_String2upskh0vyurbt",
  }),
);

export type _String2u8l5u4tsvwtj = string;

export const _String2u8l5u4tsvwtj = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^([0-9]{1,6})(\\.[0-9]{1,6})$",
    identifier: "_String2u8l5u4tsvwtj",
  }),
);

export type InventoryDeletionSummaryItem = {
  readonly Version?: _String2u8l5u4tsvwtj;
  readonly Count?: number;
  readonly RemainingCount?: number;
};

export const InventoryDeletionSummaryItem = Schema.Struct({
  Version: Schema.optionalKey(_String2u8l5u4tsvwtj),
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

export type _Error2s3131nevqg9a = {
  readonly SyncName?: _String2929ogn0ivgec;
  readonly SyncType?: _String2929ogn0ivgec;
  readonly Message?: string;
};

export const _Error2s3131nevqg9a = Schema.Struct({
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
  SyncType: Schema.optionalKey(_String2929ogn0ivgec),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2s3131nevqg9a" });

export type _String299ebkphquevw = string;

export const _String299ebkphquevw = Schema.String.check(
  Schema.isMinCodePoints(20).annotate({
    expected: "a string with at least 20 code points",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String299ebkphquevw",
  }),
);

export type DeletionMode = "RemoveSharing" | "RollbackMigration";

export const DeletionMode = Schema.Literals([
  "RemoveSharing",
  "RollbackMigration",
]).annotate({ identifier: "DeletionMode" });

export type _String2ii6ebyw3ek8h = string;

export const _String2ii6ebyw3ek8h = Schema.String.check(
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
      identifier: "_String2ii6ebyw3ek8h",
    }),
  );

export type _String2a386y6djzdd5 = string;

export const _String2a386y6djzdd5 = Schema.String.check(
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
      identifier: "_String2a386y6djzdd5",
    }),
  );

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
  readonly ActivationId?: _String24sjg152j98nf;
  readonly Description?: _String2pox0cge86s9p;
  readonly DefaultInstanceName?: _String1yg13l2uke3v5;
  readonly IamRole?: _String261bkc0ducdoz;
  readonly RegistrationLimit?: number;
  readonly RegistrationsCount?: number;
  readonly ExpirationDate?: number;
  readonly Expired?: boolean;
  readonly CreatedDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const Activation = Schema.Struct({
  ActivationId: Schema.optionalKey(_String24sjg152j98nf),
  Description: Schema.optionalKey(_String2pox0cge86s9p),
  DefaultInstanceName: Schema.optionalKey(_String1yg13l2uke3v5),
  IamRole: Schema.optionalKey(_String261bkc0ducdoz),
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
  readonly Value: _String28g7bvj0ipi4l;
};

export const AssociationExecutionTargetsFilter = Schema.Struct({
  Key: AssociationExecutionTargetsFilterKey,
  Value: _String28g7bvj0ipi4l,
}).annotate({ identifier: "AssociationExecutionTargetsFilter" });

export type OutputSource = {
  readonly OutputSourceId?: _String2j7q505u4whjf;
  readonly OutputSourceType?: string;
};

export const OutputSource = Schema.Struct({
  OutputSourceId: Schema.optionalKey(_String2j7q505u4whjf),
  OutputSourceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OutputSource" });

export type AssociationExecutionTarget = {
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly ExecutionId?: _String2969i62xvy3tu;
  readonly ResourceId?: _String2vx6qll5h6avf;
  readonly ResourceType?: _String2ncufe0if9xvw;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly LastExecutionDate?: number;
  readonly OutputSource?: OutputSource;
};

export const AssociationExecutionTarget = Schema.Struct({
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  ExecutionId: Schema.optionalKey(_String2969i62xvy3tu),
  ResourceId: Schema.optionalKey(_String2vx6qll5h6avf),
  ResourceType: Schema.optionalKey(_String2ncufe0if9xvw),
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
  readonly Value: _String28g7bvj0ipi4l;
  readonly Type: AssociationFilterOperatorType;
};

export const AssociationExecutionFilter = Schema.Struct({
  Key: AssociationExecutionFilterKey,
  Value: _String28g7bvj0ipi4l,
  Type: AssociationFilterOperatorType,
}).annotate({ identifier: "AssociationExecutionFilter" });

export type AssociationExecution = {
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly ExecutionId?: _String2969i62xvy3tu;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly CreatedTime?: number;
  readonly LastExecutionDate?: number;
  readonly ResourceCountByStatus?: string;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const AssociationExecution = Schema.Struct({
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  ExecutionId: Schema.optionalKey(_String2969i62xvy3tu),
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

export type _String2dtfu58ixpnzi = string;

export const _String2dtfu58ixpnzi = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(150).annotate({
    expected: "a string with at most 150 code points",
    identifier: "_String2dtfu58ixpnzi",
  }),
);

export type AutomationExecutionFilter = {
  readonly Key: AutomationExecutionFilterKey;
  readonly Values: globalThis.ReadonlyArray<_String2dtfu58ixpnzi>;
};

export const AutomationExecutionFilter = Schema.Struct({
  Key: AutomationExecutionFilterKey,
  Values: Schema.Array(_String2dtfu58ixpnzi)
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

export type _String20qavqenj0cma = string;

export const _String20qavqenj0cma = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "_String20qavqenj0cma",
  }),
);

export type AutomationParameterMap = {
  readonly [x: string]: globalThis.ReadonlyArray<_String20qavqenj0cma>;
};

export const AutomationParameterMap = Schema.Record(
  Schema.String,
  Schema.Array(_String20qavqenj0cma)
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

export type _String2r0ui6dwb3znm = string;

export const _String2r0ui6dwb3znm = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
    identifier: "_String2r0ui6dwb3znm",
  }),
);

export type AutomationSubtype = "ChangeRequest" | "AccessRequest";

export const AutomationSubtype = Schema.Literals([
  "ChangeRequest",
  "AccessRequest",
]).annotate({ identifier: "AutomationSubtype" });

export type Runbook = {
  readonly DocumentName: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: _String2ncufe0if9xvw;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
};

export const Runbook = Schema.Struct({
  DocumentName: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  TargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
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
  readonly AutomationExecutionId?: _String2j7q505u4whjf;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly ExecutionStartTime?: number;
  readonly ExecutionEndTime?: number;
  readonly ExecutedBy?: string;
  readonly LogFile?: string;
  readonly Outputs?: AutomationParameterMap;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: _String2j7q505u4whjf;
  readonly CurrentStepName?: string;
  readonly CurrentAction?: string;
  readonly FailureMessage?: string;
  readonly WarningMessage?: string;
  readonly TargetParameterName?: _String2ncufe0if9xvw;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly Target?: string;
  readonly AutomationType?: AutomationType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: _String2r0ui6dwb3znm;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: number;
  readonly Runbooks?: globalThis.ReadonlyArray<Runbook>;
  readonly OpsItemId?: string;
  readonly AssociationId?: string;
  readonly ChangeRequestName?: _String2oj2fnjykfzyz;
};

export const AutomationExecutionMetadata = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  ParentAutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
  CurrentStepName: Schema.optionalKey(Schema.String),
  CurrentAction: Schema.optionalKey(Schema.String),
  FailureMessage: Schema.optionalKey(Schema.String),
  WarningMessage: Schema.optionalKey(Schema.String),
  TargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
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
  TargetLocationsURL: Schema.optionalKey(_String2r0ui6dwb3znm),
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
  ChangeRequestName: Schema.optionalKey(_String2oj2fnjykfzyz),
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
  readonly Values: globalThis.ReadonlyArray<_String2dtfu58ixpnzi>;
};

export const StepExecutionFilter = Schema.Struct({
  Key: StepExecutionFilterKey,
  Values: Schema.Array(_String2dtfu58ixpnzi)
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

export type _String2vmw4p6ql2yws = string;

export const _String2vmw4p6ql2yws = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^aws:[a-zA-Z]{3,25}$", "u")).annotate(
    {
      expected: "a string matching the RegExp ^aws:[a-zA-Z]{3,25}$",
      identifier: "_String2vmw4p6ql2yws",
    },
  ),
);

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

export type _String29psscwpjlxus = string;

export const _String29psscwpjlxus = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(65535).annotate({
    expected: "a string with at most 65535 code points",
    identifier: "_String29psscwpjlxus",
  }),
);

export type ParentStepDetails = {
  readonly StepExecutionId?: string;
  readonly StepName?: string;
  readonly Action?: _String2vmw4p6ql2yws;
  readonly Iteration?: number;
  readonly IteratorValue?: string;
};

export const ParentStepDetails = Schema.Struct({
  StepExecutionId: Schema.optionalKey(Schema.String),
  StepName: Schema.optionalKey(Schema.String),
  Action: Schema.optionalKey(_String2vmw4p6ql2yws),
  Iteration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  IteratorValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ParentStepDetails" });

export type StepExecution = {
  readonly StepName?: string;
  readonly Action?: _String2vmw4p6ql2yws;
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
  readonly ValidNextSteps?: globalThis.ReadonlyArray<_String29psscwpjlxus>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetLocation?: TargetLocation;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly ParentStepDetails?: ParentStepDetails;
};

export const StepExecution = Schema.Struct({
  StepName: Schema.optionalKey(Schema.String),
  Action: Schema.optionalKey(_String2vmw4p6ql2yws),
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
  ValidNextSteps: Schema.optionalKey(Schema.Array(_String29psscwpjlxus)),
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
  readonly Key?: _String2b51q9tud948o;
  readonly Values?: globalThis.ReadonlyArray<_String2kf2le5wn1rwd>;
};

export const PatchOrchestratorFilter = Schema.Struct({
  Key: Schema.optionalKey(_String2b51q9tud948o),
  Values: Schema.optionalKey(Schema.Array(_String2kf2le5wn1rwd)),
}).annotate({ identifier: "PatchOrchestratorFilter" });

export type Patch = {
  readonly Id?: _String2vx6qll5h6avf;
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
  Id: Schema.optionalKey(_String2vx6qll5h6avf),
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

export type _String2nonmp1ump0tr = string;

export const _String2nonmp1ump0tr = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[Aa][Ll][Ll]|[0-9]{12}$",
    identifier: "_String2nonmp1ump0tr",
  }),
);

export type _String2gbm8tqnicu0z = string;

export const _String2gbm8tqnicu0z = Schema.String.check(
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
      expected: "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|[$]ALL)$",
      identifier: "_String2gbm8tqnicu0z",
    }),
  );

export type AccountSharingInfo = {
  readonly AccountId?: _String2nonmp1ump0tr;
  readonly SharedDocumentVersion?: _String2gbm8tqnicu0z;
};

export const AccountSharingInfo = Schema.Struct({
  AccountId: Schema.optionalKey(_String2nonmp1ump0tr),
  SharedDocumentVersion: Schema.optionalKey(_String2gbm8tqnicu0z),
}).annotate({ identifier: "AccountSharingInfo" });

export type InstanceAssociation = {
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly Content?: _String28g7bvj0ipi4l;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
};

export const InstanceAssociation = Schema.Struct({
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  Content: Schema.optionalKey(_String28g7bvj0ipi4l),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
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

export type _String273x5pwcsl1hn = string;

export const _String273x5pwcsl1hn = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(10).annotate({
    expected: "a string with at most 10 code points",
    identifier: "_String273x5pwcsl1hn",
  }),
);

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
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly ExecutionDate?: number;
  readonly Status?: string;
  readonly DetailedStatus?: string;
  readonly ExecutionSummary?: _String20qavqenj0cma;
  readonly ErrorCode?: _String273x5pwcsl1hn;
  readonly OutputUrl?: InstanceAssociationOutputUrl;
  readonly AssociationName?: _String2kvvxonmq9yow;
};

export const InstanceAssociationStatusInfo = Schema.Struct({
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  ExecutionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(Schema.String),
  DetailedStatus: Schema.optionalKey(Schema.String),
  ExecutionSummary: Schema.optionalKey(_String20qavqenj0cma),
  ErrorCode: Schema.optionalKey(_String273x5pwcsl1hn),
  OutputUrl: Schema.optionalKey(InstanceAssociationOutputUrl),
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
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
  readonly valueSet: globalThis.ReadonlyArray<_String28g7bvj0ipi4l>;
};

export const InstanceInformationFilter = Schema.Struct({
  key: InstanceInformationFilterKey,
  valueSet: Schema.Array(_String28g7bvj0ipi4l)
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
  readonly Key: _String28g7bvj0ipi4l;
  readonly Values: globalThis.ReadonlyArray<_String28g7bvj0ipi4l>;
};

export const InstanceInformationStringFilter = Schema.Struct({
  Key: _String28g7bvj0ipi4l,
  Values: Schema.Array(_String28g7bvj0ipi4l)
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

export type _String2c8rb831s421c = string;

export const _String2c8rb831s421c = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$",
    identifier: "_String2c8rb831s421c",
  }),
);

export type ResourceType = "ManagedInstance" | "EC2Instance";

export const ResourceType = Schema.Literals([
  "ManagedInstance",
  "EC2Instance",
]).annotate({ identifier: "ResourceType" });

export type _String2kgec7pz5gtbn = string;

export const _String2kgec7pz5gtbn = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(46).annotate({
      expected: "a string with at most 46 code points",
      identifier: "_String2kgec7pz5gtbn",
    }),
  );

export type _String1y7tp8sjujoxk = string;

export const _String1y7tp8sjujoxk = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "_String1y7tp8sjujoxk",
  }),
);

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

export type _String2o6pzobyswbk7 = string;

export const _String2o6pzobyswbk7 = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9:_-]*$",
      identifier: "_String2o6pzobyswbk7",
    }),
  );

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

export type _String2l0c4zv6o1w37 = string;

export const _String2l0c4zv6o1w37 = Schema.String.check(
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
      identifier: "_String2l0c4zv6o1w37",
    }),
  );

export type InstanceInformation = {
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: number;
  readonly AgentVersion?: _String2c8rb831s421c;
  readonly IsLatestVersion?: boolean;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: string;
  readonly PlatformVersion?: string;
  readonly ActivationId?: _String24sjg152j98nf;
  readonly IamRole?: _String261bkc0ducdoz;
  readonly RegistrationDate?: number;
  readonly ResourceType?: ResourceType;
  readonly Name?: string;
  readonly IPAddress?: _String2kgec7pz5gtbn;
  readonly ComputerName?: _String1y7tp8sjujoxk;
  readonly AssociationStatus?: string;
  readonly LastAssociationExecutionDate?: number;
  readonly LastSuccessfulAssociationExecutionDate?: number;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: _String2o6pzobyswbk7;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: _String2l0c4zv6o1w37;
};

export const InstanceInformation = Schema.Struct({
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  PingStatus: Schema.optionalKey(PingStatus),
  LastPingDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AgentVersion: Schema.optionalKey(_String2c8rb831s421c),
  IsLatestVersion: Schema.optionalKey(Schema.Boolean),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(Schema.String),
  PlatformVersion: Schema.optionalKey(Schema.String),
  ActivationId: Schema.optionalKey(_String24sjg152j98nf),
  IamRole: Schema.optionalKey(_String261bkc0ducdoz),
  RegistrationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceType: Schema.optionalKey(ResourceType),
  Name: Schema.optionalKey(Schema.String),
  IPAddress: Schema.optionalKey(_String2kgec7pz5gtbn),
  ComputerName: Schema.optionalKey(_String1y7tp8sjujoxk),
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
  SourceId: Schema.optionalKey(_String2o6pzobyswbk7),
  SourceType: Schema.optionalKey(SourceType),
  SourceLocation: Schema.optionalKey(_String2l0c4zv6o1w37),
}).annotate({ identifier: "InstanceInformation" });

export type _String29olshas47yut = string;

export const _String29olshas47yut = Schema.String.check(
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
      identifier: "_String29olshas47yut",
    }),
  );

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
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly PatchGroup: _String2a386y6djzdd5;
  readonly BaselineId: _String2t5qlhd4jl9a4;
  readonly SnapshotId?: _String2io9ojqrfmmzb;
  readonly InstallOverrideList?: _String29olshas47yut;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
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
  InstanceId: _String2qkf1jopzhaeg,
  PatchGroup: _String2a386y6djzdd5,
  BaselineId: _String2t5qlhd4jl9a4,
  SnapshotId: Schema.optionalKey(_String2io9ojqrfmmzb),
  InstallOverrideList: Schema.optionalKey(_String29olshas47yut),
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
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

export type _String2lvrmlrkcwnge = string;

export const _String2lvrmlrkcwnge = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(200).annotate({
    expected: "a string with at most 200 code points",
    identifier: "_String2lvrmlrkcwnge",
  }),
);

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
  readonly Key: _String2lvrmlrkcwnge;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type: InstancePatchStateOperatorType;
};

export const InstancePatchStateFilter = Schema.Struct({
  Key: _String2lvrmlrkcwnge,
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

export type _String2wjg3k5b0q08h = string;

export const _String2wjg3k5b0q08h = Schema.String.check(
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
      identifier: "_String2wjg3k5b0q08h",
    }),
  );

export type InstancePropertyFilter = {
  readonly key: InstancePropertyFilterKey;
  readonly valueSet: globalThis.ReadonlyArray<_String2wjg3k5b0q08h>;
};

export const InstancePropertyFilter = Schema.Struct({
  key: InstancePropertyFilterKey,
  valueSet: Schema.Array(_String2wjg3k5b0q08h)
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
  readonly Key: _String2wjg3k5b0q08h;
  readonly Values: globalThis.ReadonlyArray<_String2wjg3k5b0q08h>;
  readonly Operator?: InstancePropertyFilterOperator;
};

export const InstancePropertyStringFilter = Schema.Struct({
  Key: _String2wjg3k5b0q08h,
  Values: Schema.Array(_String2wjg3k5b0q08h)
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

export type _String2gndawza14j3i = string;

export const _String2gndawza14j3i = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "_String2gndawza14j3i",
  }),
);

export type _String2fbj8qd9h0mdy = string;

export const _String2fbj8qd9h0mdy = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(120).annotate({
    expected: "a string with at most 120 code points",
    identifier: "_String2fbj8qd9h0mdy",
  }),
);

export type InstanceProperty = {
  readonly Name?: _String2gndawza14j3i;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly InstanceType?: _String2fbj8qd9h0mdy;
  readonly InstanceRole?: _String2fbj8qd9h0mdy;
  readonly KeyName?: _String2gndawza14j3i;
  readonly InstanceState?: _String2fbj8qd9h0mdy;
  readonly Architecture?: _String2fbj8qd9h0mdy;
  readonly IPAddress?: _String2kgec7pz5gtbn;
  readonly LaunchTime?: number;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: number;
  readonly AgentVersion?: _String2c8rb831s421c;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: _String2fbj8qd9h0mdy;
  readonly PlatformVersion?: _String2fbj8qd9h0mdy;
  readonly ActivationId?: _String24sjg152j98nf;
  readonly IamRole?: _String261bkc0ducdoz;
  readonly RegistrationDate?: number;
  readonly ResourceType?: string;
  readonly ComputerName?: _String1y7tp8sjujoxk;
  readonly AssociationStatus?: string;
  readonly LastAssociationExecutionDate?: number;
  readonly LastSuccessfulAssociationExecutionDate?: number;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: _String2o6pzobyswbk7;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: _String2l0c4zv6o1w37;
  readonly AvailabilityZone?: _String2fbj8qd9h0mdy;
};

export const InstanceProperty = Schema.Struct({
  Name: Schema.optionalKey(_String2gndawza14j3i),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  InstanceType: Schema.optionalKey(_String2fbj8qd9h0mdy),
  InstanceRole: Schema.optionalKey(_String2fbj8qd9h0mdy),
  KeyName: Schema.optionalKey(_String2gndawza14j3i),
  InstanceState: Schema.optionalKey(_String2fbj8qd9h0mdy),
  Architecture: Schema.optionalKey(_String2fbj8qd9h0mdy),
  IPAddress: Schema.optionalKey(_String2kgec7pz5gtbn),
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
  AgentVersion: Schema.optionalKey(_String2c8rb831s421c),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(_String2fbj8qd9h0mdy),
  PlatformVersion: Schema.optionalKey(_String2fbj8qd9h0mdy),
  ActivationId: Schema.optionalKey(_String24sjg152j98nf),
  IamRole: Schema.optionalKey(_String261bkc0ducdoz),
  RegistrationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceType: Schema.optionalKey(Schema.String),
  ComputerName: Schema.optionalKey(_String1y7tp8sjujoxk),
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
  SourceId: Schema.optionalKey(_String2o6pzobyswbk7),
  SourceType: Schema.optionalKey(SourceType),
  SourceLocation: Schema.optionalKey(_String2l0c4zv6o1w37),
  AvailabilityZone: Schema.optionalKey(_String2fbj8qd9h0mdy),
}).annotate({ identifier: "InstanceProperty" });

export type InventoryDeletionStatus = "InProgress" | "Complete";

export const InventoryDeletionStatus = Schema.Literals([
  "InProgress",
  "Complete",
]).annotate({ identifier: "InventoryDeletionStatus" });

export type InventoryDeletionStatusItem = {
  readonly DeletionId?: _String2upskh0vyurbt;
  readonly TypeName?: _String21plaeubeztwq;
  readonly DeletionStartTime?: number;
  readonly LastStatus?: InventoryDeletionStatus;
  readonly LastStatusMessage?: string;
  readonly DeletionSummary?: InventoryDeletionSummary;
  readonly LastStatusUpdateTime?: number;
};

export const InventoryDeletionStatusItem = Schema.Struct({
  DeletionId: Schema.optionalKey(_String2upskh0vyurbt),
  TypeName: Schema.optionalKey(_String21plaeubeztwq),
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
  readonly Key?: _String2b51q9tud948o;
  readonly Values?: globalThis.ReadonlyArray<_String2kf2le5wn1rwd>;
};

export const MaintenanceWindowFilter = Schema.Struct({
  Key: Schema.optionalKey(_String2b51q9tud948o),
  Values: Schema.optionalKey(Schema.Array(_String2kf2le5wn1rwd)),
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

export type _String27rjh8ddym8jr = string;

export const _String27rjh8ddym8jr = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(250).annotate({
    expected: "a string with at most 250 code points",
    identifier: "_String27rjh8ddym8jr",
  }),
);

export type _String2h8990xeziad3 = string;

export const _String2h8990xeziad3 = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "_String2h8990xeziad3",
  }),
);

export type MaintenanceWindowExecutionTaskInvocationIdentity = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskExecutionId?: _String2io9ojqrfmmzb;
  readonly InvocationId?: _String2io9ojqrfmmzb;
  readonly ExecutionId?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly WindowTargetId?: _String2h8990xeziad3;
};

export const MaintenanceWindowExecutionTaskInvocationIdentity = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  InvocationId: Schema.optionalKey(_String2io9ojqrfmmzb),
  ExecutionId: Schema.optionalKey(Schema.String),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  Parameters: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  WindowTargetId: Schema.optionalKey(_String2h8990xeziad3),
}).annotate({ identifier: "MaintenanceWindowExecutionTaskInvocationIdentity" });

export type _String2ko41rhelmhbj = string;

export const _String2ko41rhelmhbj = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(1600).annotate({
    expected: "a string with at most 1600 code points",
    identifier: "_String2ko41rhelmhbj",
  }),
);

export type MaintenanceWindowExecutionTaskIdentity = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskExecutionId?: _String2io9ojqrfmmzb;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowExecutionTaskIdentity = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const MaintenanceWindowExecution = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly ExecutionTime?: string;
};

export const ScheduledWindowExecution = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  ExecutionTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScheduledWindowExecution" });

export type MaintenanceWindowTarget = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTargetId?: _String2io9ojqrfmmzb;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
};

export const MaintenanceWindowTarget = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTargetId: Schema.optionalKey(_String2io9ojqrfmmzb),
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
}).annotate({ identifier: "MaintenanceWindowTarget" });

export type _String2942xtz1l7gji = string;

export const _String2942xtz1l7gji = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
      identifier: "_String2942xtz1l7gji",
    }),
  );

export type MaintenanceWindowTaskParameterValueExpression = {
  readonly Values?: globalThis.ReadonlyArray<_String2942xtz1l7gji>;
};

export const MaintenanceWindowTaskParameterValueExpression = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(_String2942xtz1l7gji).annotate({ format: "password" }),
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
  readonly S3BucketName: _String2leb0usuqq44m;
  readonly S3KeyPrefix?: _String2turubyrqqszd;
  readonly S3Region: _String266rwvuenay6h;
};

export const LoggingInfo = Schema.Struct({
  S3BucketName: _String2leb0usuqq44m,
  S3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
  S3Region: _String266rwvuenay6h,
}).annotate({ identifier: "LoggingInfo" });

export type MaintenanceWindowTaskCutoffBehavior =
  | "CONTINUE_TASK"
  | "CANCEL_TASK";

export const MaintenanceWindowTaskCutoffBehavior = Schema.Literals([
  "CONTINUE_TASK",
  "CANCEL_TASK",
]).annotate({ identifier: "MaintenanceWindowTaskCutoffBehavior" });

export type MaintenanceWindowTask = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTaskId?: _String2io9ojqrfmmzb;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly Type?: MaintenanceWindowTaskType;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly Priority?: number;
  readonly LoggingInfo?: LoggingInfo;
  readonly ServiceRoleArn?: string;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const MaintenanceWindowTask = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTaskId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
}).annotate({ identifier: "MaintenanceWindowTask" });

export type MaintenanceWindowIdentity = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly Enabled?: boolean;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly Schedule?: _String2kf2le5wn1rwd;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly EndDate?: string;
  readonly StartDate?: string;
  readonly NextExecutionTime?: string;
};

export const MaintenanceWindowIdentity = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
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
  Schedule: Schema.optionalKey(_String2kf2le5wn1rwd),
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
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
};

export const MaintenanceWindowIdentityForTarget = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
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
  readonly Source?: _String2945j8q01e6f7;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: _String245hoi0bkhvct;
  readonly Title?: _String1z2imady4srvw;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: _String2pydog45v88jz;
  readonly Severity?: _String2pydog45v88jz;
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
  Source: Schema.optionalKey(_String2945j8q01e6f7),
  Status: Schema.optionalKey(OpsItemStatus),
  OpsItemId: Schema.optionalKey(_String245hoi0bkhvct),
  Title: Schema.optionalKey(_String1z2imady4srvw),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  Category: Schema.optionalKey(_String2pydog45v88jz),
  Severity: Schema.optionalKey(_String2pydog45v88jz),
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
  readonly Values: globalThis.ReadonlyArray<_String2oj2fnjykfzyz>;
};

export const ParametersFilter = Schema.Struct({
  Key: ParametersFilterKey,
  Values: Schema.Array(_String2oj2fnjykfzyz)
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

export type _String2t2koora6djhp = string;

export const _String2t2koora6djhp = Schema.String.check(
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
      identifier: "_String2t2koora6djhp",
    }),
  );

export type ParameterStringFilter = {
  readonly Key: _String2t2koora6djhp;
  readonly Option?: _String250kh7qy31oxs;
  readonly Values?: globalThis.ReadonlyArray<_String2oj2fnjykfzyz>;
};

export const ParameterStringFilter = Schema.Struct({
  Key: _String2t2koora6djhp,
  Option: Schema.optionalKey(_String250kh7qy31oxs),
  Values: Schema.optionalKey(
    Schema.Array(_String2oj2fnjykfzyz)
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

export type _String2q3p81u5vamnp = string;

export const _String2q3p81u5vamnp = Schema.String.check(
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
      identifier: "_String2q3p81u5vamnp",
    }),
  );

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
  readonly Name?: _String2qo1dm7yw2p9q;
  readonly ARN?: string;
  readonly Type?: ParameterType;
  readonly KeyId?: _String2q3p81u5vamnp;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly Description?: _String2j11sd2yfddrc;
  readonly AllowedPattern?: _String2j11sd2yfddrc;
  readonly Version?: number;
  readonly Tier?: ParameterTier;
  readonly Policies?: globalThis.ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: _String2hxd0o9c7m80u;
};

export const ParameterMetadata = Schema.Struct({
  Name: Schema.optionalKey(_String2qo1dm7yw2p9q),
  ARN: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(_String2q3p81u5vamnp),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(_String2j11sd2yfddrc),
  AllowedPattern: Schema.optionalKey(_String2j11sd2yfddrc),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Tier: Schema.optionalKey(ParameterTier),
  Policies: Schema.optionalKey(Schema.Array(ParameterInlinePolicy)),
  DataType: Schema.optionalKey(_String2hxd0o9c7m80u),
}).annotate({ identifier: "ParameterMetadata" });

export type _Error2g9ah3ue031px = { readonly message?: string };

export const _Error2g9ah3ue031px = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2g9ah3ue031px" });

export type PatchBaselineIdentity = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly BaselineName?: _String2nx6xg2xzc1zu;
  readonly OperatingSystem?: OperatingSystem;
  readonly BaselineDescription?: _String2oj2fnjykfzyz;
  readonly DefaultBaseline?: boolean;
};

export const PatchBaselineIdentity = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  BaselineName: Schema.optionalKey(_String2nx6xg2xzc1zu),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  BaselineDescription: Schema.optionalKey(_String2oj2fnjykfzyz),
  DefaultBaseline: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "PatchBaselineIdentity" });

export type PatchGroupPatchBaselineMapping = {
  readonly PatchGroup?: _String2a386y6djzdd5;
  readonly BaselineIdentity?: PatchBaselineIdentity;
};

export const PatchGroupPatchBaselineMapping = Schema.Struct({
  PatchGroup: Schema.optionalKey(_String2a386y6djzdd5),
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

export type _String29vb87ruuj3kf = string;

export const _String29vb87ruuj3kf = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "_String29vb87ruuj3kf",
  }),
);

export type PatchPropertyEntry = { readonly [x: string]: _String29vb87ruuj3kf };

export const PatchPropertyEntry = Schema.Record(
  Schema.String,
  _String29vb87ruuj3kf,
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

export type _String2vkqz8vaiv2rv = string;

export const _String2vkqz8vaiv2rv = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(400).annotate({
    expected: "a string with at most 400 code points",
    identifier: "_String2vkqz8vaiv2rv",
  }),
);

export type SessionFilter = {
  readonly key: SessionFilterKey;
  readonly value: _String2vkqz8vaiv2rv;
};

export const SessionFilter = Schema.Struct({
  key: SessionFilterKey,
  value: _String2vkqz8vaiv2rv,
}).annotate({ identifier: "SessionFilter" });

export type _String2dj4zormu7rt1 = string;

export const _String2dj4zormu7rt1 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(96).annotate({
    expected: "a string with at most 96 code points",
    identifier: "_String2dj4zormu7rt1",
  }),
);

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

export type _String2h1hskrsw0838 = string;

export const _String2h1hskrsw0838 = Schema.String.check(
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
      identifier: "_String2h1hskrsw0838",
    }),
  );

export type _String2wqw4sq8fkyej = string;

export const _String2wqw4sq8fkyej = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(2083).annotate({
    expected: "a string with at most 2083 code points",
    identifier: "_String2wqw4sq8fkyej",
  }),
);

export type SessionManagerOutputUrl = {
  readonly S3OutputUrl?: _String2wqw4sq8fkyej;
  readonly CloudWatchOutputUrl?: _String2wqw4sq8fkyej;
};

export const SessionManagerOutputUrl = Schema.Struct({
  S3OutputUrl: Schema.optionalKey(_String2wqw4sq8fkyej),
  CloudWatchOutputUrl: Schema.optionalKey(_String2wqw4sq8fkyej),
}).annotate({ identifier: "SessionManagerOutputUrl" });

export type _String2jr6ow0sau7xb = string;

export const _String2jr6ow0sau7xb = Schema.String.check(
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
      identifier: "_String2jr6ow0sau7xb",
    }),
  );

export type AccessType = "Standard" | "JustInTime";

export const AccessType = Schema.Literals(["Standard", "JustInTime"]).annotate({
  identifier: "AccessType",
});

export type Session = {
  readonly SessionId?: _String2dj4zormu7rt1;
  readonly Target?: _String2vkqz8vaiv2rv;
  readonly Status?: SessionStatus;
  readonly StartDate?: number;
  readonly EndDate?: number;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly Owner?: _String2kf2le5wn1rwd;
  readonly Reason?: _String2h1hskrsw0838;
  readonly Details?: _String2oj2fnjykfzyz;
  readonly OutputUrl?: SessionManagerOutputUrl;
  readonly MaxSessionDuration?: _String2jr6ow0sau7xb;
  readonly AccessType?: AccessType;
};

export const Session = Schema.Struct({
  SessionId: Schema.optionalKey(_String2dj4zormu7rt1),
  Target: Schema.optionalKey(_String2vkqz8vaiv2rv),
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
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  Owner: Schema.optionalKey(_String2kf2le5wn1rwd),
  Reason: Schema.optionalKey(_String2h1hskrsw0838),
  Details: Schema.optionalKey(_String2oj2fnjykfzyz),
  OutputUrl: Schema.optionalKey(SessionManagerOutputUrl),
  MaxSessionDuration: Schema.optionalKey(_String2jr6ow0sau7xb),
  AccessType: Schema.optionalKey(AccessType),
}).annotate({ identifier: "Session" });

export type _String1ylypuw25loze = string;

export const _String1ylypuw25loze = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^\\w{16,128}$", "u")).annotate({
    expected: "a string matching the RegExp ^\\w{16,128}$",
    identifier: "_String1ylypuw25loze",
  }),
);

export type Credentials = {
  readonly AccessKeyId: _String1ylypuw25loze;
  readonly SecretAccessKey: string;
  readonly SessionToken: string;
  readonly ExpirationTime: number;
};

export const Credentials = Schema.Struct({
  AccessKeyId: _String1ylypuw25loze,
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

export type _Error2pue49jrxxtu3 = { readonly Message: string };

export const _Error2pue49jrxxtu3 = Schema.Struct({
  Message: Schema.String,
}).annotate({ identifier: "_Error2pue49jrxxtu3" });

export type _Error2dqkx3hs28uzm = {
  readonly Message: string;
  readonly QuotaCode?: string;
  readonly ServiceCode?: string;
};

export const _Error2dqkx3hs28uzm = Schema.Struct({
  Message: Schema.String,
  QuotaCode: Schema.optionalKey(Schema.String),
  ServiceCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2dqkx3hs28uzm" });

export type _Error2jgqhpyjzcern = {
  readonly Message?: string;
  readonly ReasonCode?: string;
};

export const _Error2jgqhpyjzcern = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ReasonCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2jgqhpyjzcern" });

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
  readonly AutomationExecutionId?: _String2j7q505u4whjf;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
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
  readonly ParentAutomationExecutionId?: _String2j7q505u4whjf;
  readonly ExecutedBy?: string;
  readonly CurrentStepName?: string;
  readonly CurrentAction?: string;
  readonly TargetParameterName?: _String2ncufe0if9xvw;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly Target?: string;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ProgressCounters?: ProgressCounters;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: _String2r0ui6dwb3znm;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: number;
  readonly Runbooks?: globalThis.ReadonlyArray<Runbook>;
  readonly OpsItemId?: string;
  readonly AssociationId?: string;
  readonly ChangeRequestName?: _String2oj2fnjykfzyz;
  readonly Variables?: AutomationParameterMap;
};

export const AutomationExecution = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  ParentAutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
  ExecutedBy: Schema.optionalKey(Schema.String),
  CurrentStepName: Schema.optionalKey(Schema.String),
  CurrentAction: Schema.optionalKey(Schema.String),
  TargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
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
  TargetLocationsURL: Schema.optionalKey(_String2r0ui6dwb3znm),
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
  ChangeRequestName: Schema.optionalKey(_String2oj2fnjykfzyz),
  Variables: Schema.optionalKey(AutomationParameterMap),
}).annotate({ identifier: "AutomationExecution" });

export type CalendarState = "OPEN" | "CLOSED";

export const CalendarState = Schema.Literals(["OPEN", "CLOSED"]).annotate({
  identifier: "CalendarState",
});

export type _String20n7mxqrittgk = string;

export const _String20n7mxqrittgk = Schema.String.check(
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
      identifier: "_String20n7mxqrittgk",
    }),
  );

export type _String2cxzxew6g8h12 = string;

export const _String2cxzxew6g8h12 = Schema.String.check(
  Schema.isMinCodePoints(4).annotate({
    expected: "a string with at least 4 code points",
    identifier: "_String2cxzxew6g8h12",
  }),
);

export type _String21tf3xlqh32dp = string;

export const _String21tf3xlqh32dp = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "_String21tf3xlqh32dp",
  }),
);

export type _String2ot6wdfkeou52 = string;

export const _String2ot6wdfkeou52 = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
    identifier: "_String2ot6wdfkeou52",
  }),
);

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

export type _String2fb9n64d7uc64 = string;

export const _String2fb9n64d7uc64 = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(24000).annotate({
    expected: "a string with at most 24000 code points",
    identifier: "_String2fb9n64d7uc64",
  }),
);

export type _String1yc36zjtioxjd = string;

export const _String1yc36zjtioxjd = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(8000).annotate({
    expected: "a string with at most 8000 code points",
    identifier: "_String1yc36zjtioxjd",
  }),
);

export type CloudWatchOutputConfig = {
  readonly CloudWatchLogGroupName?: _String20qavqenj0cma;
  readonly CloudWatchOutputEnabled?: boolean;
};

export const CloudWatchOutputConfig = Schema.Struct({
  CloudWatchLogGroupName: Schema.optionalKey(_String20qavqenj0cma),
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
  readonly ApprovedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly RejectedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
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
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  readonly Name?: _String2kvvxonmq9yow;
  readonly Size?: number;
  readonly Hash?: _String2pox0cge86s9p;
  readonly HashType?: AttachmentHashType;
  readonly Url?: string;
};

export const AttachmentContent = Schema.Struct({
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
  Size: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Hash: Schema.optionalKey(_String2pox0cge86s9p),
  HashType: Schema.optionalKey(AttachmentHashType),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AttachmentContent" });

export type _String2gh74hauh1a9l = string;

export const _String2gh74hauh1a9l = Schema.String.check(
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
      identifier: "_String2gh74hauh1a9l",
    }),
  );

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
  readonly Key: _String2lvrmlrkcwnge;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Type?: InventoryQueryOperatorType;
};

export const InventoryFilter = Schema.Struct({
  Key: _String2lvrmlrkcwnge,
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

export type _String28fyhemhx23mx = string;

export const _String28fyhemhx23mx = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "_String28fyhemhx23mx",
  }),
);

export type InventoryGroup = {
  readonly Name: _String2lvrmlrkcwnge;
  readonly Filters: globalThis.ReadonlyArray<InventoryFilter>;
};

export const InventoryGroup = Schema.Struct({
  Name: _String2lvrmlrkcwnge,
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
  readonly Expression?: _String28fyhemhx23mx;
  readonly Aggregators?: globalThis.ReadonlyArray<InventoryAggregator>;
  readonly Groups?: globalThis.ReadonlyArray<InventoryGroup>;
};

export const InventoryAggregator = Schema.Struct({
  Expression: Schema.optionalKey(_String28fyhemhx23mx),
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

export type ResultAttribute = { readonly TypeName: _String21plaeubeztwq };

export const ResultAttribute = Schema.Struct({
  TypeName: _String21plaeubeztwq,
}).annotate({ identifier: "ResultAttribute" });

export type _String27gzj0pbcoagc = string;

export const _String27gzj0pbcoagc = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp ^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
    identifier: "_String27gzj0pbcoagc",
  }),
);

export type InventoryItemEntry = { readonly [x: string]: _String29vb87ruuj3kf };

export const InventoryItemEntry = Schema.Record(
  Schema.String,
  _String29vb87ruuj3kf,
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
  readonly TypeName: _String21plaeubeztwq;
  readonly SchemaVersion: _String2u8l5u4tsvwtj;
  readonly CaptureTime?: _String27gzj0pbcoagc;
  readonly ContentHash?: _String2pox0cge86s9p;
  readonly Content: globalThis.ReadonlyArray<InventoryItemEntry>;
};

export const InventoryResultItem = Schema.Struct({
  TypeName: _String21plaeubeztwq,
  SchemaVersion: _String2u8l5u4tsvwtj,
  CaptureTime: Schema.optionalKey(_String27gzj0pbcoagc),
  ContentHash: Schema.optionalKey(_String2pox0cge86s9p),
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
  readonly TypeName: _String21plaeubeztwq;
  readonly Version?: _String2u8l5u4tsvwtj;
  readonly Attributes: globalThis.ReadonlyArray<InventoryItemAttribute>;
  readonly DisplayName?: string;
};

export const InventoryItemSchema = Schema.Struct({
  TypeName: _String21plaeubeztwq,
  Version: Schema.optionalKey(_String2u8l5u4tsvwtj),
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
  readonly Comment?: _String21tf3xlqh32dp;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly DocumentHash?: _String2pox0cge86s9p;
  readonly DocumentHashType?: DocumentHashType;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly NotificationConfig?: NotificationConfig;
  readonly OutputS3BucketName?: _String2leb0usuqq44m;
  readonly OutputS3KeyPrefix?: _String2turubyrqqszd;
  readonly Parameters?: Parameters;
  readonly ServiceRoleArn?: string;
  readonly TimeoutSeconds?: number;
};

export const MaintenanceWindowRunCommandParameters = Schema.Struct({
  Comment: Schema.optionalKey(_String21tf3xlqh32dp),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  DocumentHash: Schema.optionalKey(_String2pox0cge86s9p),
  DocumentHashType: Schema.optionalKey(DocumentHashType),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  OutputS3BucketName: Schema.optionalKey(_String2leb0usuqq44m),
  OutputS3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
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
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Parameters?: AutomationParameterMap;
};

export const MaintenanceWindowAutomationParameters = Schema.Struct({
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Parameters: Schema.optionalKey(AutomationParameterMap),
}).annotate({ identifier: "MaintenanceWindowAutomationParameters" });

export type _String2c7ihikmdtfon = string;

export const _String2c7ihikmdtfon = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
      identifier: "_String2c7ihikmdtfon",
    }),
  );

export type _String2gwgv7f98smgv = string;

export const _String2gwgv7f98smgv = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(80).annotate({
    expected: "a string with at most 80 code points",
    identifier: "_String2gwgv7f98smgv",
  }),
);

export type MaintenanceWindowStepFunctionsParameters = {
  readonly Input?: _String2c7ihikmdtfon;
  readonly Name?: _String2gwgv7f98smgv;
};

export const MaintenanceWindowStepFunctionsParameters = Schema.Struct({
  Input: Schema.optionalKey(_String2c7ihikmdtfon),
  Name: Schema.optionalKey(_String2gwgv7f98smgv),
}).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" });

export type _String2d166zuiky0jj = string;

export const _String2d166zuiky0jj = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(8000).annotate({
    expected: "a string with at most 8000 code points",
    identifier: "_String2d166zuiky0jj",
  }),
);

export type _String27qf7fcd5jt3n = string;

export const _String27qf7fcd5jt3n = Schema.String.annotate({
  contentEncoding: "byte",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
      identifier: "_String27qf7fcd5jt3n",
    }),
  );

export type MaintenanceWindowLambdaParameters = {
  readonly ClientContext?: _String2d166zuiky0jj;
  readonly Qualifier?: _String2b51q9tud948o;
  readonly Payload?: _String27qf7fcd5jt3n;
};

export const MaintenanceWindowLambdaParameters = Schema.Struct({
  ClientContext: Schema.optionalKey(_String2d166zuiky0jj),
  Qualifier: Schema.optionalKey(_String2b51q9tud948o),
  Payload: Schema.optionalKey(_String27qf7fcd5jt3n),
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
  readonly Description?: _String2rfhqxruigftz;
  readonly LastModifiedBy?: string;
  readonly LastModifiedTime?: number;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: _String245hoi0bkhvct;
  readonly Version?: string;
  readonly Title?: _String1z2imady4srvw;
  readonly Source?: _String2945j8q01e6f7;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: _String2pydog45v88jz;
  readonly Severity?: _String2pydog45v88jz;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly OpsItemArn?: _String1yohnmeuzcop9;
};

export const OpsItem = Schema.Struct({
  CreatedBy: Schema.optionalKey(Schema.String),
  OpsItemType: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Description: Schema.optionalKey(_String2rfhqxruigftz),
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
  OpsItemId: Schema.optionalKey(_String245hoi0bkhvct),
  Version: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(_String1z2imady4srvw),
  Source: Schema.optionalKey(_String2945j8q01e6f7),
  OperationalData: Schema.optionalKey(OpsItemOperationalData),
  Category: Schema.optionalKey(_String2pydog45v88jz),
  Severity: Schema.optionalKey(_String2pydog45v88jz),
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
  OpsItemArn: Schema.optionalKey(_String1yohnmeuzcop9),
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
  readonly Key: _String2lvrmlrkcwnge;
  readonly Values: globalThis.ReadonlyArray<_String2pox0cge86s9p>;
  readonly Type?: OpsFilterOperatorType;
};

export const OpsFilter = Schema.Struct({
  Key: _String2lvrmlrkcwnge,
  Values: Schema.Array(_String2pox0cge86s9p)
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

export type _String27gnzlkja8gka = string;

export const _String27gnzlkja8gka = Schema.String.check(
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
      identifier: "_String27gnzlkja8gka",
    }),
  );

export type _String2ppjpyn5amdds = string;

export const _String2ppjpyn5amdds = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String2ppjpyn5amdds",
  }),
);

export type OpsAggregatorValueMap = {
  readonly [x: string]: _String2ppjpyn5amdds;
};

export const OpsAggregatorValueMap = Schema.Record(
  Schema.String,
  _String2ppjpyn5amdds,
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
  readonly AggregatorType?: _String27gnzlkja8gka;
  readonly TypeName?: _String21plaeubeztwq;
  readonly AttributeName?: _String2b51q9tud948o;
  readonly Values?: OpsAggregatorValueMap;
  readonly Filters?: globalThis.ReadonlyArray<OpsFilter>;
  readonly Aggregators?: globalThis.ReadonlyArray<OpsAggregator>;
};

export const OpsAggregator = Schema.Struct({
  AggregatorType: Schema.optionalKey(_String27gnzlkja8gka),
  TypeName: Schema.optionalKey(_String21plaeubeztwq),
  AttributeName: Schema.optionalKey(_String2b51q9tud948o),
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

export type OpsResultAttribute = { readonly TypeName: _String21plaeubeztwq };

export const OpsResultAttribute = Schema.Struct({
  TypeName: _String21plaeubeztwq,
}).annotate({ identifier: "OpsResultAttribute" });

export type OpsEntityItemEntry = { readonly [x: string]: _String29vb87ruuj3kf };

export const OpsEntityItemEntry = Schema.Record(
  Schema.String,
  _String29vb87ruuj3kf,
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
  readonly CaptureTime?: _String27gzj0pbcoagc;
  readonly Content?: globalThis.ReadonlyArray<OpsEntityItemEntry>;
};

export const OpsEntityItem = Schema.Struct({
  CaptureTime: Schema.optionalKey(_String27gzj0pbcoagc),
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
  readonly Name?: _String2qo1dm7yw2p9q;
  readonly Type?: ParameterType;
  readonly Value?: string;
  readonly Version?: number;
  readonly Selector?: _String2hxd0o9c7m80u;
  readonly SourceResult?: string;
  readonly LastModifiedDate?: number;
  readonly ARN?: string;
  readonly DataType?: _String2hxd0o9c7m80u;
};

export const Parameter = Schema.Struct({
  Name: Schema.optionalKey(_String2qo1dm7yw2p9q),
  Type: Schema.optionalKey(ParameterType),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Selector: Schema.optionalKey(_String2hxd0o9c7m80u),
  SourceResult: Schema.optionalKey(Schema.String),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ARN: Schema.optionalKey(Schema.String),
  DataType: Schema.optionalKey(_String2hxd0o9c7m80u),
}).annotate({ identifier: "Parameter" });

export type ParameterHistory = {
  readonly Name?: _String2qo1dm7yw2p9q;
  readonly Type?: ParameterType;
  readonly KeyId?: _String2q3p81u5vamnp;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly Description?: _String2j11sd2yfddrc;
  readonly Value?: string;
  readonly AllowedPattern?: _String2j11sd2yfddrc;
  readonly Version?: number;
  readonly Labels?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly Tier?: ParameterTier;
  readonly Policies?: globalThis.ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: _String2hxd0o9c7m80u;
};

export const ParameterHistory = Schema.Struct({
  Name: Schema.optionalKey(_String2qo1dm7yw2p9q),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(_String2q3p81u5vamnp),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedUser: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(_String2j11sd2yfddrc),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  AllowedPattern: Schema.optionalKey(_String2j11sd2yfddrc),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Labels: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
  DataType: Schema.optionalKey(_String2hxd0o9c7m80u),
}).annotate({ identifier: "ParameterHistory" });

export type _String25xufqztx5cx2 = string;

export const _String25xufqztx5cx2 = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
    expected: "a string matching the RegExp ^(?!\\s*$).+$",
    identifier: "_String25xufqztx5cx2",
  }),
);

export type GetResourcePoliciesResponseEntry = {
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
  readonly Policy?: _String25xufqztx5cx2;
};

export const GetResourcePoliciesResponseEntry = Schema.Struct({
  PolicyId: Schema.optionalKey(Schema.String),
  PolicyHash: Schema.optionalKey(Schema.String),
  Policy: Schema.optionalKey(_String25xufqztx5cx2),
}).annotate({ identifier: "GetResourcePoliciesResponseEntry" });

export type ServiceSetting = {
  readonly SettingId?: _String28fyhemhx23mx;
  readonly SettingValue?: _String2c6uju5h3pial;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly ARN?: string;
  readonly Status?: string;
};

export const ServiceSetting = Schema.Struct({
  SettingId: Schema.optionalKey(_String28fyhemhx23mx),
  SettingValue: Schema.optionalKey(_String2c6uju5h3pial),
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
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly CreatedDate?: number;
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Parameters?: Parameters;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AssociationDispatchAssumeRole?: _String24yy6zcsa2d46;
};

export const AssociationVersionInfo = Schema.Struct({
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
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
  AssociationDispatchAssumeRole: Schema.optionalKey(_String24yy6zcsa2d46),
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
  readonly value: _String28g7bvj0ipi4l;
};

export const AssociationFilter = Schema.Struct({
  key: AssociationFilterKey,
  value: _String28g7bvj0ipi4l,
}).annotate({ identifier: "AssociationFilter" });

export type Association = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly LastExecutionDate?: number;
  readonly Overview?: AssociationOverview;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
};

export const Association = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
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
  readonly FilterValues?: globalThis.ReadonlyArray<_String2kf2le5wn1rwd>;
};

export const CloudConnectorFilter = Schema.Struct({
  FilterKey: Schema.optionalKey(CloudConnectorFilterKey),
  FilterValues: Schema.optionalKey(
    Schema.Array(_String2kf2le5wn1rwd)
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
  readonly CloudConnectorId?: _String2goxnq60en505;
  readonly DisplayName?: _String2uwo0gdzbwdhb;
  readonly Description?: _String2ha84x7se5f69;
  readonly RoleArn?: _String2jc915ag8qu65;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const CloudConnectorSummary = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(_String2goxnq60en505),
  DisplayName: Schema.optionalKey(_String2uwo0gdzbwdhb),
  Description: Schema.optionalKey(_String2ha84x7se5f69),
  RoleArn: Schema.optionalKey(_String2jc915ag8qu65),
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
  readonly value: _String2b51q9tud948o;
};

export const CommandFilter = Schema.Struct({
  key: CommandFilterKey,
  value: _String2b51q9tud948o,
}).annotate({ identifier: "CommandFilter" });

export type _String2uc1jaocw4reo = string;

export const _String2uc1jaocw4reo = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(2500).annotate({
    expected: "a string with at most 2500 code points",
    identifier: "_String2uc1jaocw4reo",
  }),
);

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
  readonly Name?: _String2cxzxew6g8h12;
  readonly Status?: CommandPluginStatus;
  readonly StatusDetails?: _String21tf3xlqh32dp;
  readonly ResponseCode?: number;
  readonly ResponseStartDateTime?: number;
  readonly ResponseFinishDateTime?: number;
  readonly Output?: _String2uc1jaocw4reo;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorUrl?: string;
  readonly OutputS3Region?: _String266rwvuenay6h;
  readonly OutputS3BucketName?: _String2leb0usuqq44m;
  readonly OutputS3KeyPrefix?: _String2turubyrqqszd;
};

export const CommandPlugin = Schema.Struct({
  Name: Schema.optionalKey(_String2cxzxew6g8h12),
  Status: Schema.optionalKey(CommandPluginStatus),
  StatusDetails: Schema.optionalKey(_String21tf3xlqh32dp),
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
  Output: Schema.optionalKey(_String2uc1jaocw4reo),
  StandardOutputUrl: Schema.optionalKey(Schema.String),
  StandardErrorUrl: Schema.optionalKey(Schema.String),
  OutputS3Region: Schema.optionalKey(_String266rwvuenay6h),
  OutputS3BucketName: Schema.optionalKey(_String2leb0usuqq44m),
  OutputS3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
}).annotate({ identifier: "CommandPlugin" });

export type CommandInvocation = {
  readonly CommandId?: _String2j7q505u4whjf;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly InstanceName?: _String2gndawza14j3i;
  readonly Comment?: _String21tf3xlqh32dp;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly RequestedDateTime?: number;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: _String21tf3xlqh32dp;
  readonly TraceOutput?: _String2uc1jaocw4reo;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorUrl?: string;
  readonly CommandPlugins?: globalThis.ReadonlyArray<CommandPlugin>;
  readonly ServiceRole?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const CommandInvocation = Schema.Struct({
  CommandId: Schema.optionalKey(_String2j7q505u4whjf),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  InstanceName: Schema.optionalKey(_String2gndawza14j3i),
  Comment: Schema.optionalKey(_String21tf3xlqh32dp),
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  RequestedDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(CommandInvocationStatus),
  StatusDetails: Schema.optionalKey(_String21tf3xlqh32dp),
  TraceOutput: Schema.optionalKey(_String2uc1jaocw4reo),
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
  readonly CommandId?: _String2j7q505u4whjf;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Comment?: _String21tf3xlqh32dp;
  readonly ExpiresAfter?: number;
  readonly Parameters?: Parameters;
  readonly InstanceIds?: globalThis.ReadonlyArray<_String2qkf1jopzhaeg>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly RequestedDateTime?: number;
  readonly Status?: CommandStatus;
  readonly StatusDetails?: _String21tf3xlqh32dp;
  readonly OutputS3Region?: _String266rwvuenay6h;
  readonly OutputS3BucketName?: _String2leb0usuqq44m;
  readonly OutputS3KeyPrefix?: _String2turubyrqqszd;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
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
  CommandId: Schema.optionalKey(_String2j7q505u4whjf),
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Comment: Schema.optionalKey(_String21tf3xlqh32dp),
  ExpiresAfter: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Parameters: Schema.optionalKey(Parameters),
  InstanceIds: Schema.optionalKey(
    Schema.Array(_String2qkf1jopzhaeg)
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
  StatusDetails: Schema.optionalKey(_String21tf3xlqh32dp),
  OutputS3Region: Schema.optionalKey(_String266rwvuenay6h),
  OutputS3BucketName: Schema.optionalKey(_String2leb0usuqq44m),
  OutputS3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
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
  readonly Key?: _String2lvrmlrkcwnge;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Type?: ComplianceQueryOperatorType;
};

export const ComplianceStringFilter = Schema.Struct({
  Key: Schema.optionalKey(_String2lvrmlrkcwnge),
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

export type _String2qcdh8qhpq26y = string;

export const _String2qcdh8qhpq26y = Schema.String.check(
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
      identifier: "_String2qcdh8qhpq26y",
    }),
  );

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

export type _String2q1vb73jchsd3 = string;

export const _String2q1vb73jchsd3 = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "_String2q1vb73jchsd3",
  }),
);

export type ComplianceExecutionSummary = {
  readonly ExecutionTime: number;
  readonly ExecutionId?: _String21tf3xlqh32dp;
  readonly ExecutionType?: _String2q1vb73jchsd3;
};

export const ComplianceExecutionSummary = Schema.Struct({
  ExecutionTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ExecutionId: Schema.optionalKey(_String21tf3xlqh32dp),
  ExecutionType: Schema.optionalKey(_String2q1vb73jchsd3),
}).annotate({ identifier: "ComplianceExecutionSummary" });

export type ComplianceItemDetails = {
  readonly [x: string]: _String29vb87ruuj3kf;
};

export const ComplianceItemDetails = Schema.Record(
  Schema.String,
  _String29vb87ruuj3kf,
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
  readonly ComplianceType?: _String2qcdh8qhpq26y;
  readonly ResourceType?: _String2ncufe0if9xvw;
  readonly ResourceId?: _String2vx6qll5h6avf;
  readonly Id?: string;
  readonly Title?: _String2turubyrqqszd;
  readonly Status?: ComplianceStatus;
  readonly Severity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly Details?: ComplianceItemDetails;
};

export const ComplianceItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(_String2qcdh8qhpq26y),
  ResourceType: Schema.optionalKey(_String2ncufe0if9xvw),
  ResourceId: Schema.optionalKey(_String2vx6qll5h6avf),
  Id: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(_String2turubyrqqszd),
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
  readonly ComplianceType?: _String2qcdh8qhpq26y;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ComplianceSummaryItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(_String2qcdh8qhpq26y),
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
  readonly Content?: _String1z2imady4srvw;
};

export const DocumentReviewCommentSource = Schema.Struct({
  Type: Schema.optionalKey(DocumentReviewCommentType),
  Content: Schema.optionalKey(_String1z2imady4srvw),
}).annotate({ identifier: "DocumentReviewCommentSource" });

export type DocumentReviewerResponseSource = {
  readonly CreateTime?: number;
  readonly UpdatedTime?: number;
  readonly ReviewStatus?: ReviewStatus;
  readonly Comment?: globalThis.ReadonlyArray<DocumentReviewCommentSource>;
  readonly Reviewer?: _String209x1wc8btphj;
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
  Reviewer: Schema.optionalKey(_String209x1wc8btphj),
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
  readonly Name?: _String2kvvxonmq9yow;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly VersionName?: _String2kwd02795acby;
  readonly CreatedDate?: number;
  readonly IsDefaultVersion?: boolean;
  readonly DocumentFormat?: DocumentFormat;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly ReviewStatus?: ReviewStatus;
};

export const DocumentVersionInfo = Schema.Struct({
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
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
  readonly value: _String28g7bvj0ipi4l;
};

export const DocumentFilter = Schema.Struct({
  key: DocumentFilterKey,
  value: _String28g7bvj0ipi4l,
}).annotate({ identifier: "DocumentFilter" });

export type DocumentKeyValuesFilter = {
  readonly Key?: _String2b51q9tud948o;
  readonly Values?: globalThis.ReadonlyArray<_String2kf2le5wn1rwd>;
};

export const DocumentKeyValuesFilter = Schema.Struct({
  Key: Schema.optionalKey(_String2b51q9tud948o),
  Values: Schema.optionalKey(Schema.Array(_String2kf2le5wn1rwd)),
}).annotate({ identifier: "DocumentKeyValuesFilter" });

export type DocumentIdentifier = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly CreatedDate?: number;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly Owner?: string;
  readonly VersionName?: _String2kwd02795acby;
  readonly PlatformTypes?: globalThis.ReadonlyArray<PlatformType>;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: _String2aia86mt98f1h;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: _String2lqoedcn90f86;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly ReviewStatus?: ReviewStatus;
  readonly Author?: string;
};

export const DocumentIdentifier = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  Owner: Schema.optionalKey(Schema.String),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentType: Schema.optionalKey(DocumentType),
  SchemaVersion: Schema.optionalKey(_String2aia86mt98f1h),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(_String2lqoedcn90f86),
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

export type _String2obttmooz2pu8 = string;

export const _String2obttmooz2pu8 = Schema.String.check(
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
      identifier: "_String2obttmooz2pu8",
    }),
  );

export type NodeFilterOperatorType = "Equal" | "NotEqual" | "BeginWith";

export const NodeFilterOperatorType = Schema.Literals([
  "Equal",
  "NotEqual",
  "BeginWith",
]).annotate({ identifier: "NodeFilterOperatorType" });

export type NodeFilter = {
  readonly Key: NodeFilterKey;
  readonly Values: globalThis.ReadonlyArray<_String2obttmooz2pu8>;
  readonly Type?: NodeFilterOperatorType;
};

export const NodeFilter = Schema.Struct({
  Key: NodeFilterKey,
  Values: Schema.Array(_String2obttmooz2pu8)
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

export type _String25132bcc6mfju = string;

export const _String25132bcc6mfju = Schema.String.check(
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
      identifier: "_String25132bcc6mfju",
    }),
  );

export type NodeOwnerInfo = {
  readonly AccountId?: _String2jphbukvqy1hw;
  readonly OrganizationalUnitId?: _String25132bcc6mfju;
  readonly OrganizationalUnitPath?: _String20qavqenj0cma;
};

export const NodeOwnerInfo = Schema.Struct({
  AccountId: Schema.optionalKey(_String2jphbukvqy1hw),
  OrganizationalUnitId: Schema.optionalKey(_String25132bcc6mfju),
  OrganizationalUnitPath: Schema.optionalKey(_String20qavqenj0cma),
}).annotate({ identifier: "NodeOwnerInfo" });

export type ManagedStatus = "All" | "Managed" | "Unmanaged";

export const ManagedStatus = Schema.Literals([
  "All",
  "Managed",
  "Unmanaged",
]).annotate({ identifier: "ManagedStatus" });

export type InstanceInfo = {
  readonly AgentType?: _String1y7tp8sjujoxk;
  readonly AgentVersion?: _String2c8rb831s421c;
  readonly ComputerName?: _String1y7tp8sjujoxk;
  readonly InstanceStatus?: _String1y7tp8sjujoxk;
  readonly IpAddress?: _String2kgec7pz5gtbn;
  readonly ManagedStatus?: ManagedStatus;
  readonly Name?: _String1yg13l2uke3v5;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: _String2fbj8qd9h0mdy;
  readonly PlatformVersion?: _String2fbj8qd9h0mdy;
  readonly ResourceType?: ResourceType;
  readonly SourceType?: SourceType;
  readonly SourceId?: _String2o6pzobyswbk7;
  readonly SourceLocation?: _String2l0c4zv6o1w37;
  readonly AvailabilityZone?: _String2fbj8qd9h0mdy;
  readonly AvailabilityZoneId?: _String2q1vb73jchsd3;
};

export const InstanceInfo = Schema.Struct({
  AgentType: Schema.optionalKey(_String1y7tp8sjujoxk),
  AgentVersion: Schema.optionalKey(_String2c8rb831s421c),
  ComputerName: Schema.optionalKey(_String1y7tp8sjujoxk),
  InstanceStatus: Schema.optionalKey(_String1y7tp8sjujoxk),
  IpAddress: Schema.optionalKey(_String2kgec7pz5gtbn),
  ManagedStatus: Schema.optionalKey(ManagedStatus),
  Name: Schema.optionalKey(_String1yg13l2uke3v5),
  PlatformType: Schema.optionalKey(PlatformType),
  PlatformName: Schema.optionalKey(_String2fbj8qd9h0mdy),
  PlatformVersion: Schema.optionalKey(_String2fbj8qd9h0mdy),
  ResourceType: Schema.optionalKey(ResourceType),
  SourceType: Schema.optionalKey(SourceType),
  SourceId: Schema.optionalKey(_String2o6pzobyswbk7),
  SourceLocation: Schema.optionalKey(_String2l0c4zv6o1w37),
  AvailabilityZone: Schema.optionalKey(_String2fbj8qd9h0mdy),
  AvailabilityZoneId: Schema.optionalKey(_String2q1vb73jchsd3),
}).annotate({ identifier: "InstanceInfo" });

export type NodeType = { readonly Instance: InstanceInfo };

export const NodeType = Schema.Union(
  [Schema.Struct({ Instance: InstanceInfo }).annotate({ title: "Instance" })],
  { mode: "oneOf" },
).annotate({ identifier: "NodeType" });

export type Node = {
  readonly CaptureTime?: number;
  readonly Id?: _String2qkf1jopzhaeg;
  readonly Owner?: NodeOwnerInfo;
  readonly Region?: _String2929ogn0ivgec;
  readonly NodeType?: NodeType;
};

export const Node = Schema.Struct({
  CaptureTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Id: Schema.optionalKey(_String2qkf1jopzhaeg),
  Owner: Schema.optionalKey(NodeOwnerInfo),
  Region: Schema.optionalKey(_String2929ogn0ivgec),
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

export type NodeSummary = { readonly [x: string]: _String29vb87ruuj3kf };

export const NodeSummary = Schema.Record(Schema.String, _String29vb87ruuj3kf)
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

export type _String23ce6qx0yoe2l = string;

export const _String23ce6qx0yoe2l = Schema.String.check(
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
      identifier: "_String23ce6qx0yoe2l",
    }),
  );

export type OpsItemEventFilterOperator = "Equal";

export const OpsItemEventFilterOperator = Schema.Literal("Equal").annotate({
  identifier: "OpsItemEventFilterOperator",
});

export type OpsItemEventFilter = {
  readonly Key: OpsItemEventFilterKey;
  readonly Values: globalThis.ReadonlyArray<_String23ce6qx0yoe2l>;
  readonly Operator: OpsItemEventFilterOperator;
};

export const OpsItemEventFilter = Schema.Struct({
  Key: OpsItemEventFilterKey,
  Values: Schema.Array(_String23ce6qx0yoe2l),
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
  readonly OpsItemId?: _String245hoi0bkhvct;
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
  OpsItemId: Schema.optionalKey(_String245hoi0bkhvct),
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
  readonly Key: _String2945j8q01e6f7;
  readonly Values: globalThis.ReadonlyArray<_String2oj2fnjykfzyz>;
};

export const OpsMetadataFilter = Schema.Struct({
  Key: _String2945j8q01e6f7,
  Values: Schema.Array(_String2oj2fnjykfzyz)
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
  readonly ResourceId?: _String1z2imady4srvw;
  readonly OpsMetadataArn?: _String2wxi712w4409b;
  readonly LastModifiedDate?: number;
  readonly LastModifiedUser?: string;
  readonly CreationDate?: number;
};

export const OpsMetadata = Schema.Struct({
  ResourceId: Schema.optionalKey(_String1z2imady4srvw),
  OpsMetadataArn: Schema.optionalKey(_String2wxi712w4409b),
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
  readonly ComplianceType?: _String2qcdh8qhpq26y;
  readonly ResourceType?: _String2ncufe0if9xvw;
  readonly ResourceId?: _String2vx6qll5h6avf;
  readonly Status?: ComplianceStatus;
  readonly OverallSeverity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ResourceComplianceSummaryItem = Schema.Struct({
  ComplianceType: Schema.optionalKey(_String2qcdh8qhpq26y),
  ResourceType: Schema.optionalKey(_String2ncufe0if9xvw),
  ResourceId: Schema.optionalKey(_String2vx6qll5h6avf),
  Status: Schema.optionalKey(ComplianceStatus),
  OverallSeverity: Schema.optionalKey(ComplianceSeverity),
  ExecutionSummary: Schema.optionalKey(ComplianceExecutionSummary),
  CompliantSummary: Schema.optionalKey(CompliantSummary),
  NonCompliantSummary: Schema.optionalKey(NonCompliantSummary),
}).annotate({ identifier: "ResourceComplianceSummaryItem" });

export type ResourceDataSyncSourceWithState = {
  readonly SourceType?: _String2929ogn0ivgec;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions?: globalThis.ReadonlyArray<_String2929ogn0ivgec>;
  readonly IncludeFutureRegions?: boolean;
  readonly State?: _String2929ogn0ivgec;
  readonly EnableAllOpsDataSources?: boolean;
};

export const ResourceDataSyncSourceWithState = Schema.Struct({
  SourceType: Schema.optionalKey(_String2929ogn0ivgec),
  AwsOrganizationsSource: Schema.optionalKey(
    ResourceDataSyncAwsOrganizationsSource,
  ),
  SourceRegions: Schema.optionalKey(Schema.Array(_String2929ogn0ivgec)),
  IncludeFutureRegions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  State: Schema.optionalKey(_String2929ogn0ivgec),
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
  readonly SyncName?: _String2929ogn0ivgec;
  readonly SyncType?: _String2929ogn0ivgec;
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
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
  SyncType: Schema.optionalKey(_String2929ogn0ivgec),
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
  readonly Title?: _String2turubyrqqszd;
  readonly Severity: ComplianceSeverity;
  readonly Status: ComplianceStatus;
  readonly Details?: ComplianceItemDetails;
};

export const ComplianceItemEntry = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(_String2turubyrqqszd),
  Severity: ComplianceSeverity,
  Status: ComplianceStatus,
  Details: Schema.optionalKey(ComplianceItemDetails),
}).annotate({ identifier: "ComplianceItemEntry" });

export type ComplianceUploadType = "COMPLETE" | "PARTIAL";

export const ComplianceUploadType = Schema.Literals([
  "COMPLETE",
  "PARTIAL",
]).annotate({ identifier: "ComplianceUploadType" });

export type _Error2qr6eskiw7og9 = {
  readonly TypeName?: _String21plaeubeztwq;
  readonly Message?: string;
};

export const _Error2qr6eskiw7og9 = Schema.Struct({
  TypeName: Schema.optionalKey(_String21plaeubeztwq),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2qr6eskiw7og9" });

export type InventoryItemContentContext = {
  readonly [x: string]: _String29vb87ruuj3kf;
};

export const InventoryItemContentContext = Schema.Record(
  Schema.String,
  _String29vb87ruuj3kf,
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
  readonly TypeName: _String21plaeubeztwq;
  readonly SchemaVersion: _String2u8l5u4tsvwtj;
  readonly CaptureTime: _String27gzj0pbcoagc;
  readonly ContentHash?: _String2pox0cge86s9p;
  readonly Content?: globalThis.ReadonlyArray<InventoryItemEntry>;
  readonly Context?: InventoryItemContentContext;
};

export const InventoryItem = Schema.Struct({
  TypeName: _String21plaeubeztwq,
  SchemaVersion: _String2u8l5u4tsvwtj,
  CaptureTime: _String27gzj0pbcoagc,
  ContentHash: Schema.optionalKey(_String2pox0cge86s9p),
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

export type _Error2326ufphxtpzu = { readonly message?: string };

export const _Error2326ufphxtpzu = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2326ufphxtpzu" });

export type _Error2cvag9ooe29lf = { readonly message?: string };

export const _Error2cvag9ooe29lf = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2cvag9ooe29lf" });

export type _Error2e36sj60qlpl0 = { readonly message?: string };

export const _Error2e36sj60qlpl0 = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2e36sj60qlpl0" });

export type _Error2oitio49s0uxx = { readonly message?: string };

export const _Error2oitio49s0uxx = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2oitio49s0uxx" });

export type _Error2uh489woguwdf = {
  readonly Limit?: number;
  readonly LimitType?: string;
  readonly Message?: string;
};

export const _Error2uh489woguwdf = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LimitType: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2uh489woguwdf" });

export type _String21w8wva2ti4ag = string;

export const _String21w8wva2ti4ag = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(300).annotate({
    expected: "a string with at most 300 code points",
    identifier: "_String21w8wva2ti4ag",
  }),
);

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

export type _String2l4y0037i5tqq = string;

export const _String2l4y0037i5tqq = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(32768).annotate({
    expected: "a string with at most 32768 code points",
    identifier: "_String2l4y0037i5tqq",
  }),
);

export type AutomationExecutionInputs = {
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: _String2ncufe0if9xvw;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly TargetLocationsURL?: _String2r0ui6dwb3znm;
};

export const AutomationExecutionInputs = Schema.Struct({
  Parameters: Schema.optionalKey(AutomationParameterMap),
  TargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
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
  TargetLocationsURL: Schema.optionalKey(_String2r0ui6dwb3znm),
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
  readonly [x: string]: globalThis.ReadonlyArray<_String29psscwpjlxus>;
};

export const SessionManagerParameters = Schema.Record(
  Schema.String,
  Schema.Array(_String29psscwpjlxus),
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

export type _String2ogrlp79lwtxx = string;

export const _String2ogrlp79lwtxx = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^(^[1-9][0-9]*$)$", "u")).annotate({
    expected: "a string matching the RegExp ^(^[1-9][0-9]*$)$",
    identifier: "_String2ogrlp79lwtxx",
  }),
);

export type DocumentDefaultVersionDescription = {
  readonly Name?: _String2kvvxonmq9yow;
  readonly DefaultVersion?: _String2bpn2nfi6wjlr;
  readonly DefaultVersionName?: _String2kwd02795acby;
};

export const DocumentDefaultVersionDescription = Schema.Struct({
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
  DefaultVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DefaultVersionName: Schema.optionalKey(_String2kwd02795acby),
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

export type _String2hjz8uoeipv6b = string;

export const _String2hjz8uoeipv6b = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
      expected: "a string matching the RegExp ^(?!\\s*$).+$",
      identifier: "_String2hjz8uoeipv6b",
    }),
  );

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

export type InvalidResourceId = _Error2gk8ummlb2853;

export const InvalidResourceId = _Error2gk8ummlb2853;

export type InvalidResourceType = _Error2gk8ummlb2853;

export const InvalidResourceType = _Error2gk8ummlb2853;

export type TooManyTagsError = _Error2gk8ummlb2853;

export const TooManyTagsError = _Error2gk8ummlb2853;

export type TooManyUpdates = _Error2amntzmcc0nwv;

export const TooManyUpdates = _Error2amntzmcc0nwv;

export type InternalServerError = _Error2amntzmcc0nwv;

export const InternalServerError = _Error2amntzmcc0nwv;

export type AssociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: _String245hoi0bkhvct;
  readonly AssociationType: string;
  readonly ResourceType: string;
  readonly ResourceUri: string;
};

export const AssociateOpsItemRelatedItemRequest = Schema.Struct({
  OpsItemId: _String245hoi0bkhvct,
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

export type OpsItemConflictException = _Error2amntzmcc0nwv;

export const OpsItemConflictException = _Error2amntzmcc0nwv;

export type OpsItemInvalidParameterException = _Error2l59okj6ys6mj;

export const OpsItemInvalidParameterException = _Error2l59okj6ys6mj;

export type OpsItemLimitExceededException = _Error2i7dw1h545em1;

export const OpsItemLimitExceededException = _Error2i7dw1h545em1;

export type OpsItemNotFoundException = _Error2amntzmcc0nwv;

export const OpsItemNotFoundException = _Error2amntzmcc0nwv;

export type OpsItemRelatedItemAlreadyExistsException = _Error2ta5eu6j7p3c3;

export const OpsItemRelatedItemAlreadyExistsException = _Error2ta5eu6j7p3c3;

export type CancelCommandRequest = {
  readonly CommandId: _String2j7q505u4whjf;
  readonly InstanceIds?: globalThis.ReadonlyArray<_String2qkf1jopzhaeg>;
};

export const CancelCommandRequest = Schema.Struct({
  CommandId: _String2j7q505u4whjf,
  InstanceIds: Schema.optionalKey(
    Schema.Array(_String2qkf1jopzhaeg)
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

export type DuplicateInstanceId = _Error2gk8ummlb2853;

export const DuplicateInstanceId = _Error2gk8ummlb2853;

export type InvalidCommandId = _Error2gk8ummlb2853;

export const InvalidCommandId = _Error2gk8ummlb2853;

export type InvalidInstanceId = _Error2amntzmcc0nwv;

export const InvalidInstanceId = _Error2amntzmcc0nwv;

export type CancelMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
};

export const CancelMaintenanceWindowExecutionRequest = Schema.Struct({
  WindowExecutionId: _String2io9ojqrfmmzb,
});

export type CancelMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
};

export const CancelMaintenanceWindowExecutionResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
});

export type DoesNotExistException = _Error2amntzmcc0nwv;

export const DoesNotExistException = _Error2amntzmcc0nwv;

export type CreateActivationRequest = {
  readonly Description?: _String2pox0cge86s9p;
  readonly DefaultInstanceName?: _String1yg13l2uke3v5;
  readonly IamRole: _String261bkc0ducdoz;
  readonly RegistrationLimit?: number;
  readonly ExpirationDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly RegistrationMetadata?: globalThis.ReadonlyArray<RegistrationMetadataItem>;
};

export const CreateActivationRequest = Schema.Struct({
  Description: Schema.optionalKey(_String2pox0cge86s9p),
  DefaultInstanceName: Schema.optionalKey(_String1yg13l2uke3v5),
  IamRole: _String261bkc0ducdoz,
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
  readonly ActivationId?: _String24sjg152j98nf;
  readonly ActivationCode?: _String2fit1utw01xk7;
};

export const CreateActivationResult = Schema.Struct({
  ActivationId: Schema.optionalKey(_String24sjg152j98nf),
  ActivationCode: Schema.optionalKey(_String2fit1utw01xk7),
});

export type InvalidParameters = _Error2amntzmcc0nwv;

export const InvalidParameters = _Error2amntzmcc0nwv;

export type CreateAssociationRequest = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly Parameters?: Parameters;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly AutomationTargetParameterName?: _String2ncufe0if9xvw;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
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
  readonly AssociationDispatchAssumeRole?: _String24yy6zcsa2d46;
};

export const CreateAssociationRequest = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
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
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
  AutomationTargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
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
  AssociationDispatchAssumeRole: Schema.optionalKey(_String24yy6zcsa2d46),
});

export type CreateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const CreateAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type AssociationAlreadyExists = _Error2gk8ummlb2853;

export const AssociationAlreadyExists = _Error2gk8ummlb2853;

export type AssociationLimitExceeded = _Error2gk8ummlb2853;

export const AssociationLimitExceeded = _Error2gk8ummlb2853;

export type InvalidDocument = _Error2fx1rtorjqcs0;

export const InvalidDocument = _Error2fx1rtorjqcs0;

export type InvalidDocumentVersion = _Error2amntzmcc0nwv;

export const InvalidDocumentVersion = _Error2amntzmcc0nwv;

export type InvalidOutputLocation = _Error2gk8ummlb2853;

export const InvalidOutputLocation = _Error2gk8ummlb2853;

export type InvalidSchedule = _Error2amntzmcc0nwv;

export const InvalidSchedule = _Error2amntzmcc0nwv;

export type InvalidTag = _Error2amntzmcc0nwv;

export const InvalidTag = _Error2amntzmcc0nwv;

export type InvalidTarget = _Error2amntzmcc0nwv;

export const InvalidTarget = _Error2amntzmcc0nwv;

export type InvalidTargetMaps = _Error2amntzmcc0nwv;

export const InvalidTargetMaps = _Error2amntzmcc0nwv;

export type UnsupportedPlatformType = _Error2amntzmcc0nwv;

export const UnsupportedPlatformType = _Error2amntzmcc0nwv;

export type CreateAssociationBatchRequest = {
  readonly Entries: globalThis.ReadonlyArray<CreateAssociationBatchRequestEntry>;
  readonly AssociationDispatchAssumeRole?: _String24yy6zcsa2d46;
};

export const CreateAssociationBatchRequest = Schema.Struct({
  Entries: Schema.Array(CreateAssociationBatchRequestEntry).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  AssociationDispatchAssumeRole: Schema.optionalKey(_String24yy6zcsa2d46),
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
  readonly DisplayName: _String2uwo0gdzbwdhb;
  readonly RoleArn: _String2jc915ag8qu65;
  readonly Description?: _String2ha84x7se5f69;
  readonly Configuration: CloudConnectorConfiguration;
  readonly ConfigConnectorArn: _String22wxg9msc2k3t;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCloudConnectorRequest = Schema.Struct({
  DisplayName: _String2uwo0gdzbwdhb,
  RoleArn: _String2jc915ag8qu65,
  Description: Schema.optionalKey(_String2ha84x7se5f69),
  Configuration: CloudConnectorConfiguration,
  ConfigConnectorArn: _String22wxg9msc2k3t,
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

export type CreateCloudConnectorResult = {
  readonly CloudConnectorId?: _String2goxnq60en505;
};

export const CreateCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(_String2goxnq60en505),
});

export type ConflictException = _Error2amntzmcc0nwv;

export const ConflictException = _Error2amntzmcc0nwv;

export type ServiceQuotaExceededException = _Error28vrbol0lckpj;

export const ServiceQuotaExceededException = _Error28vrbol0lckpj;

export type CreateDocumentRequest = {
  readonly Content: _String28g7bvj0ipi4l;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly Attachments?: globalThis.ReadonlyArray<AttachmentsSource>;
  readonly Name: _String2kvvxonmq9yow;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly VersionName?: _String2kwd02795acby;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: _String2lqoedcn90f86;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateDocumentRequest = Schema.Struct({
  Content: _String28g7bvj0ipi4l,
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
  Name: _String2kvvxonmq9yow,
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  DocumentType: Schema.optionalKey(DocumentType),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(_String2lqoedcn90f86),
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

export type DocumentAlreadyExists = _Error2amntzmcc0nwv;

export const DocumentAlreadyExists = _Error2amntzmcc0nwv;

export type DocumentLimitExceeded = _Error2amntzmcc0nwv;

export const DocumentLimitExceeded = _Error2amntzmcc0nwv;

export type InvalidDocumentContent = _Error2l11dmbu3back;

export const InvalidDocumentContent = _Error2l11dmbu3back;

export type InvalidDocumentSchemaVersion = _Error2amntzmcc0nwv;

export const InvalidDocumentSchemaVersion = _Error2amntzmcc0nwv;

export type MaxDocumentSizeExceeded = _Error2amntzmcc0nwv;

export const MaxDocumentSizeExceeded = _Error2amntzmcc0nwv;

export type NoLongerSupportedException = _Error2amntzmcc0nwv;

export const NoLongerSupportedException = _Error2amntzmcc0nwv;

export type CreateMaintenanceWindowRequest = {
  readonly Name: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule: _String2kf2le5wn1rwd;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration: number;
  readonly Cutoff: number;
  readonly AllowUnassociatedTargets: boolean;
  readonly ClientToken?: _String2929ogn0ivgec;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateMaintenanceWindowRequest = Schema.Struct({
  Name: _String2nx6xg2xzc1zu,
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: _String2kf2le5wn1rwd,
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
  ClientToken: Schema.optionalKey(_String2929ogn0ivgec),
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

export type CreateMaintenanceWindowResult = {
  readonly WindowId?: _String2k3qurwjhgove;
};

export const CreateMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
});

export type IdempotentParameterMismatch = _Error2amntzmcc0nwv;

export const IdempotentParameterMismatch = _Error2amntzmcc0nwv;

export type ResourceLimitExceededException = _Error2amntzmcc0nwv;

export const ResourceLimitExceededException = _Error2amntzmcc0nwv;

export type CreateOpsItemRequest = {
  readonly Description: _String2rfhqxruigftz;
  readonly OpsItemType?: string;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Source: _String2945j8q01e6f7;
  readonly Title: _String1z2imady4srvw;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Category?: _String2pydog45v88jz;
  readonly Severity?: _String2pydog45v88jz;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly AccountId?: _String2jphbukvqy1hw;
};

export const CreateOpsItemRequest = Schema.Struct({
  Description: _String2rfhqxruigftz,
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
  Source: _String2945j8q01e6f7,
  Title: _String1z2imady4srvw,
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
  Category: Schema.optionalKey(_String2pydog45v88jz),
  Severity: Schema.optionalKey(_String2pydog45v88jz),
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
  AccountId: Schema.optionalKey(_String2jphbukvqy1hw),
});

export type CreateOpsItemResponse = {
  readonly OpsItemId?: string;
  readonly OpsItemArn?: _String1yohnmeuzcop9;
};

export const CreateOpsItemResponse = Schema.Struct({
  OpsItemId: Schema.optionalKey(Schema.String),
  OpsItemArn: Schema.optionalKey(_String1yohnmeuzcop9),
});

export type OpsItemAccessDeniedException = _Error2amntzmcc0nwv;

export const OpsItemAccessDeniedException = _Error2amntzmcc0nwv;

export type OpsItemAlreadyExistsException = _Error26tg8ankkf1ay;

export const OpsItemAlreadyExistsException = _Error26tg8ankkf1ay;

export type CreateOpsMetadataRequest = {
  readonly ResourceId: _String1z2imady4srvw;
  readonly Metadata?: MetadataMap;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOpsMetadataRequest = Schema.Struct({
  ResourceId: _String1z2imady4srvw,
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

export type CreateOpsMetadataResult = {
  readonly OpsMetadataArn?: _String2wxi712w4409b;
};

export const CreateOpsMetadataResult = Schema.Struct({
  OpsMetadataArn: Schema.optionalKey(_String2wxi712w4409b),
});

export type OpsMetadataAlreadyExistsException = _Error2ppvw460fl6gx;

export const OpsMetadataAlreadyExistsException = _Error2ppvw460fl6gx;

export type OpsMetadataInvalidArgumentException = _Error2ppvw460fl6gx;

export const OpsMetadataInvalidArgumentException = _Error2ppvw460fl6gx;

export type OpsMetadataLimitExceededException = _Error2ppvw460fl6gx;

export const OpsMetadataLimitExceededException = _Error2ppvw460fl6gx;

export type OpsMetadataTooManyUpdatesException = _Error2ppvw460fl6gx;

export const OpsMetadataTooManyUpdatesException = _Error2ppvw460fl6gx;

export type CreatePatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
  readonly Name: _String2nx6xg2xzc1zu;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: _String2oj2fnjykfzyz;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly ClientToken?: _String2929ogn0ivgec;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePatchBaselineRequest = Schema.Struct({
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  Name: _String2nx6xg2xzc1zu,
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  Description: Schema.optionalKey(_String2oj2fnjykfzyz),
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
  ClientToken: Schema.optionalKey(_String2929ogn0ivgec),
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

export type CreatePatchBaselineResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
};

export const CreatePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
});

export type CreateResourceDataSyncRequest = {
  readonly SyncName: _String2929ogn0ivgec;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly SyncType?: _String2929ogn0ivgec;
  readonly SyncSource?: ResourceDataSyncSource;
};

export const CreateResourceDataSyncRequest = Schema.Struct({
  SyncName: _String2929ogn0ivgec,
  S3Destination: Schema.optionalKey(ResourceDataSyncS3Destination),
  SyncType: Schema.optionalKey(_String2929ogn0ivgec),
  SyncSource: Schema.optionalKey(ResourceDataSyncSource),
});

export type ResourceDataSyncAlreadyExistsException = _Error2abqldeeuws7w;

export const ResourceDataSyncAlreadyExistsException = _Error2abqldeeuws7w;

export type ResourceDataSyncCountExceededException = _Error2amntzmcc0nwv;

export const ResourceDataSyncCountExceededException = _Error2amntzmcc0nwv;

export type ResourceDataSyncInvalidConfigurationException = _Error2amntzmcc0nwv;

export const ResourceDataSyncInvalidConfigurationException =
  _Error2amntzmcc0nwv;

export type DeleteActivationRequest = {
  readonly ActivationId: _String24sjg152j98nf;
};

export const DeleteActivationRequest = Schema.Struct({
  ActivationId: _String24sjg152j98nf,
});

export type InvalidActivation = _Error2amntzmcc0nwv;

export const InvalidActivation = _Error2amntzmcc0nwv;

export type InvalidActivationId = _Error2amntzmcc0nwv;

export const InvalidActivationId = _Error2amntzmcc0nwv;

export type DeleteAssociationRequest = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly AssociationId?: _String2969i62xvy3tu;
};

export const DeleteAssociationRequest = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
});

export type AssociationDoesNotExist = _Error2amntzmcc0nwv;

export const AssociationDoesNotExist = _Error2amntzmcc0nwv;

export type DeleteCloudConnectorRequest = {
  readonly CloudConnectorId: _String2goxnq60en505;
};

export const DeleteCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: _String2goxnq60en505,
});

export type DeleteCloudConnectorResult = {
  readonly CloudConnectorId?: _String2goxnq60en505;
};

export const DeleteCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(_String2goxnq60en505),
});

export type ResourceNotFoundException = _Error2amntzmcc0nwv;

export const ResourceNotFoundException = _Error2amntzmcc0nwv;

export type DeleteDocumentRequest = {
  readonly Name: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly VersionName?: _String2kwd02795acby;
  readonly Force?: boolean;
};

export const DeleteDocumentRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type AssociatedInstances = _Error2gk8ummlb2853;

export const AssociatedInstances = _Error2gk8ummlb2853;

export type InvalidDocumentOperation = _Error2amntzmcc0nwv;

export const InvalidDocumentOperation = _Error2amntzmcc0nwv;

export type DeleteInventoryRequest = {
  readonly TypeName: _String21plaeubeztwq;
  readonly SchemaDeleteOption?: InventorySchemaDeleteOption;
  readonly DryRun?: boolean;
  readonly ClientToken?: _String2upskh0vyurbt;
};

export const DeleteInventoryRequest = Schema.Struct({
  TypeName: _String21plaeubeztwq,
  SchemaDeleteOption: Schema.optionalKey(InventorySchemaDeleteOption),
  DryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  ClientToken: Schema.optionalKey(_String2upskh0vyurbt),
});

export type DeleteInventoryResult = {
  readonly DeletionId?: _String2upskh0vyurbt;
  readonly TypeName?: _String21plaeubeztwq;
  readonly DeletionSummary?: InventoryDeletionSummary;
};

export const DeleteInventoryResult = Schema.Struct({
  DeletionId: Schema.optionalKey(_String2upskh0vyurbt),
  TypeName: Schema.optionalKey(_String21plaeubeztwq),
  DeletionSummary: Schema.optionalKey(InventoryDeletionSummary),
});

export type InvalidDeleteInventoryParametersException = _Error2amntzmcc0nwv;

export const InvalidDeleteInventoryParametersException = _Error2amntzmcc0nwv;

export type InvalidInventoryRequestException = _Error2amntzmcc0nwv;

export const InvalidInventoryRequestException = _Error2amntzmcc0nwv;

export type InvalidOptionException = _Error2amntzmcc0nwv;

export const InvalidOptionException = _Error2amntzmcc0nwv;

export type InvalidTypeNameException = _Error2amntzmcc0nwv;

export const InvalidTypeNameException = _Error2amntzmcc0nwv;

export type DeleteMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
};

export const DeleteMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
});

export type DeleteMaintenanceWindowResult = {
  readonly WindowId?: _String2k3qurwjhgove;
};

export const DeleteMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
});

export type DeleteOpsItemRequest = { readonly OpsItemId: _String245hoi0bkhvct };

export const DeleteOpsItemRequest = Schema.Struct({
  OpsItemId: _String245hoi0bkhvct,
});

export type DeleteOpsMetadataRequest = {
  readonly OpsMetadataArn: _String2wxi712w4409b;
};

export const DeleteOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: _String2wxi712w4409b,
});

export type OpsMetadataNotFoundException = _Error2ppvw460fl6gx;

export const OpsMetadataNotFoundException = _Error2ppvw460fl6gx;

export type DeleteParameterRequest = { readonly Name: _String2qo1dm7yw2p9q };

export const DeleteParameterRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
});

export type ParameterNotFound = _Error2ppvw460fl6gx;

export const ParameterNotFound = _Error2ppvw460fl6gx;

export type DeleteParametersRequest = {
  readonly Names: globalThis.ReadonlyArray<_String2qo1dm7yw2p9q>;
};

export const DeleteParametersRequest = Schema.Struct({
  Names: Schema.Array(_String2qo1dm7yw2p9q)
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
  readonly DeletedParameters?: globalThis.ReadonlyArray<_String2qo1dm7yw2p9q>;
  readonly InvalidParameters?: globalThis.ReadonlyArray<_String2qo1dm7yw2p9q>;
};

export const DeleteParametersResult = Schema.Struct({
  DeletedParameters: Schema.optionalKey(
    Schema.Array(_String2qo1dm7yw2p9q)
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
    Schema.Array(_String2qo1dm7yw2p9q)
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

export type DeletePatchBaselineRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
};

export const DeletePatchBaselineRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
});

export type DeletePatchBaselineResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
};

export const DeletePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
});

export type ResourceInUseException = _Error2amntzmcc0nwv;

export const ResourceInUseException = _Error2amntzmcc0nwv;

export type DeleteResourceDataSyncRequest = {
  readonly SyncName: _String2929ogn0ivgec;
  readonly SyncType?: _String2929ogn0ivgec;
};

export const DeleteResourceDataSyncRequest = Schema.Struct({
  SyncName: _String2929ogn0ivgec,
  SyncType: Schema.optionalKey(_String2929ogn0ivgec),
});

export type ResourceDataSyncNotFoundException = _Error2s3131nevqg9a;

export const ResourceDataSyncNotFoundException = _Error2s3131nevqg9a;

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: _String299ebkphquevw;
  readonly PolicyId: string;
  readonly PolicyHash: string;
  readonly DeletionMode?: DeletionMode;
};

export const DeleteResourcePolicyRequest = Schema.Struct({
  ResourceArn: _String299ebkphquevw,
  PolicyId: Schema.String,
  PolicyHash: Schema.String,
  DeletionMode: Schema.optionalKey(DeletionMode),
});

export type MalformedResourcePolicyDocumentException = _Error2amntzmcc0nwv;

export const MalformedResourcePolicyDocumentException = _Error2amntzmcc0nwv;

export type ResourcePolicyConflictException = _Error2amntzmcc0nwv;

export const ResourcePolicyConflictException = _Error2amntzmcc0nwv;

export type ResourcePolicyInvalidParameterException = _Error2l59okj6ys6mj;

export const ResourcePolicyInvalidParameterException = _Error2l59okj6ys6mj;

export type ResourcePolicyNotFoundException = _Error2amntzmcc0nwv;

export const ResourcePolicyNotFoundException = _Error2amntzmcc0nwv;

export type DeregisterManagedInstanceRequest = {
  readonly InstanceId: _String2ii6ebyw3ek8h;
};

export const DeregisterManagedInstanceRequest = Schema.Struct({
  InstanceId: _String2ii6ebyw3ek8h,
});

export type DeregisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
  readonly PatchGroup: _String2a386y6djzdd5;
};

export const DeregisterPatchBaselineForPatchGroupRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
  PatchGroup: _String2a386y6djzdd5,
});

export type DeregisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly PatchGroup?: _String2a386y6djzdd5;
};

export const DeregisterPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  PatchGroup: Schema.optionalKey(_String2a386y6djzdd5),
});

export type DeregisterTargetFromMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly WindowTargetId: _String2io9ojqrfmmzb;
  readonly Safe?: boolean;
};

export const DeregisterTargetFromMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  WindowTargetId: _String2io9ojqrfmmzb,
  Safe: Schema.optionalKey(Schema.Boolean),
});

export type DeregisterTargetFromMaintenanceWindowResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTargetId?: _String2io9ojqrfmmzb;
};

export const DeregisterTargetFromMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTargetId: Schema.optionalKey(_String2io9ojqrfmmzb),
});

export type TargetInUseException = _Error2amntzmcc0nwv;

export const TargetInUseException = _Error2amntzmcc0nwv;

export type DeregisterTaskFromMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly WindowTaskId: _String2io9ojqrfmmzb;
};

export const DeregisterTaskFromMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  WindowTaskId: _String2io9ojqrfmmzb,
});

export type DeregisterTaskFromMaintenanceWindowResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTaskId?: _String2io9ojqrfmmzb;
};

export const DeregisterTaskFromMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTaskId: Schema.optionalKey(_String2io9ojqrfmmzb),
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

export type InvalidFilter = _Error2amntzmcc0nwv;

export const InvalidFilter = _Error2amntzmcc0nwv;

export type InvalidNextToken = _Error2amntzmcc0nwv;

export const InvalidNextToken = _Error2amntzmcc0nwv;

export type DescribeAssociationRequest = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly AssociationId?: _String2969i62xvy3tu;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
};

export const DescribeAssociationRequest = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  AssociationId: Schema.optionalKey(_String2969i62xvy3tu),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
});

export type DescribeAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const DescribeAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type InvalidAssociationVersion = _Error2amntzmcc0nwv;

export const InvalidAssociationVersion = _Error2amntzmcc0nwv;

export type DescribeAssociationExecutionTargetsRequest = {
  readonly AssociationId: _String2969i62xvy3tu;
  readonly ExecutionId: _String2969i62xvy3tu;
  readonly Filters?: globalThis.ReadonlyArray<AssociationExecutionTargetsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionTargetsRequest = Schema.Struct({
  AssociationId: _String2969i62xvy3tu,
  ExecutionId: _String2969i62xvy3tu,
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

export type AssociationExecutionDoesNotExist = _Error2amntzmcc0nwv;

export const AssociationExecutionDoesNotExist = _Error2amntzmcc0nwv;

export type DescribeAssociationExecutionsRequest = {
  readonly AssociationId: _String2969i62xvy3tu;
  readonly Filters?: globalThis.ReadonlyArray<AssociationExecutionFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeAssociationExecutionsRequest = Schema.Struct({
  AssociationId: _String2969i62xvy3tu,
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

export type InvalidFilterKey = _Error2gk8ummlb2853;

export const InvalidFilterKey = _Error2gk8ummlb2853;

export type InvalidFilterValue = _Error2amntzmcc0nwv;

export const InvalidFilterValue = _Error2amntzmcc0nwv;

export type DescribeAutomationStepExecutionsRequest = {
  readonly AutomationExecutionId: _String2j7q505u4whjf;
  readonly Filters?: globalThis.ReadonlyArray<StepExecutionFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ReverseOrder?: boolean;
};

export const DescribeAutomationStepExecutionsRequest = Schema.Struct({
  AutomationExecutionId: _String2j7q505u4whjf,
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

export type AutomationExecutionNotFoundException = _Error2amntzmcc0nwv;

export const AutomationExecutionNotFoundException = _Error2amntzmcc0nwv;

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
  readonly Name: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly VersionName?: _String2kwd02795acby;
};

export const DescribeDocumentRequest = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
});

export type DescribeDocumentResult = {
  readonly Document?: DocumentDescription;
};

export const DescribeDocumentResult = Schema.Struct({
  Document: Schema.optionalKey(DocumentDescription),
});

export type DescribeDocumentPermissionRequest = {
  readonly Name: _String2kvvxonmq9yow;
  readonly PermissionType: DocumentPermissionType;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeDocumentPermissionRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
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
  readonly AccountIds?: globalThis.ReadonlyArray<_String2nonmp1ump0tr>;
  readonly AccountSharingInfoList?: globalThis.ReadonlyArray<AccountSharingInfo>;
  readonly NextToken?: string;
};

export const DescribeDocumentPermissionResponse = Schema.Struct({
  AccountIds: Schema.optionalKey(
    Schema.Array(_String2nonmp1ump0tr)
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

export type InvalidPermissionType = _Error2amntzmcc0nwv;

export const InvalidPermissionType = _Error2amntzmcc0nwv;

export type DescribeEffectiveInstanceAssociationsRequest = {
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeEffectiveInstanceAssociationsRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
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
  readonly BaselineId: _String2t5qlhd4jl9a4;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeEffectivePatchesForPatchBaselineRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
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

export type UnsupportedOperatingSystem = _Error2amntzmcc0nwv;

export const UnsupportedOperatingSystem = _Error2amntzmcc0nwv;

export type DescribeInstanceAssociationsStatusRequest = {
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeInstanceAssociationsStatusRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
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

export type InvalidInstanceInformationFilterValue = _Error2ppvw460fl6gx;

export const InvalidInstanceInformationFilterValue = _Error2ppvw460fl6gx;

export type DescribeInstancePatchStatesRequest = {
  readonly InstanceIds: globalThis.ReadonlyArray<_String2qkf1jopzhaeg>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchStatesRequest = Schema.Struct({
  InstanceIds: Schema.Array(_String2qkf1jopzhaeg)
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
  readonly PatchGroup: _String2a386y6djzdd5;
  readonly Filters?: globalThis.ReadonlyArray<InstancePatchStateFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchStatesForPatchGroupRequest = Schema.Struct({
  PatchGroup: _String2a386y6djzdd5,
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
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInstancePatchesRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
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

export type InvalidInstancePropertyFilterValue = _Error2ppvw460fl6gx;

export const InvalidInstancePropertyFilterValue = _Error2ppvw460fl6gx;

export type DescribeInventoryDeletionsRequest = {
  readonly DeletionId?: _String2upskh0vyurbt;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeInventoryDeletionsRequest = Schema.Struct({
  DeletionId: Schema.optionalKey(_String2upskh0vyurbt),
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

export type InvalidDeletionIdException = _Error2amntzmcc0nwv;

export const InvalidDeletionIdException = _Error2amntzmcc0nwv;

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = {
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
  readonly TaskId: _String2io9ojqrfmmzb;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequest =
  Schema.Struct({
    WindowExecutionId: _String2io9ojqrfmmzb,
    TaskId: _String2io9ojqrfmmzb,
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
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionTasksRequest = Schema.Struct({
  WindowExecutionId: _String2io9ojqrfmmzb,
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
  readonly WindowId: _String2k3qurwjhgove;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowExecutionsRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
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
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Filters?: globalThis.ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowScheduleRequest = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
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
  readonly WindowId: _String2k3qurwjhgove;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTargetsRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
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
  readonly WindowId: _String2k3qurwjhgove;
  readonly Filters?: globalThis.ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const DescribeMaintenanceWindowTasksRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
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

export type InvalidFilterOption = _Error2g9ah3ue031px;

export const InvalidFilterOption = _Error2g9ah3ue031px;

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

export type DescribePatchGroupStateRequest = {
  readonly PatchGroup: _String2a386y6djzdd5;
};

export const DescribePatchGroupStateRequest = Schema.Struct({
  PatchGroup: _String2a386y6djzdd5,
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
  readonly OpsItemId: _String245hoi0bkhvct;
  readonly AssociationId: string;
};

export const DisassociateOpsItemRelatedItemRequest = Schema.Struct({
  OpsItemId: _String245hoi0bkhvct,
  AssociationId: Schema.String,
});

export type OpsItemRelatedItemAssociationNotFoundException =
  _Error2amntzmcc0nwv;

export const OpsItemRelatedItemAssociationNotFoundException =
  _Error2amntzmcc0nwv;

export type GetAccessTokenRequest = {
  readonly AccessRequestId: _String245hoi0bkhvct;
};

export const GetAccessTokenRequest = Schema.Struct({
  AccessRequestId: _String245hoi0bkhvct,
});

export type GetAccessTokenResponse = {
  readonly Credentials?: Credentials;
  readonly AccessRequestStatus?: AccessRequestStatus;
};

export const GetAccessTokenResponse = Schema.Struct({
  Credentials: Schema.optionalKey(Credentials),
  AccessRequestStatus: Schema.optionalKey(AccessRequestStatus),
});

export type AccessDeniedException = _Error2pue49jrxxtu3;

export const AccessDeniedException = _Error2pue49jrxxtu3;

export type ThrottlingException = _Error2dqkx3hs28uzm;

export const ThrottlingException = _Error2dqkx3hs28uzm;

export type ValidationException = _Error2jgqhpyjzcern;

export const ValidationException = _Error2jgqhpyjzcern;

export type GetAutomationExecutionRequest = {
  readonly AutomationExecutionId: _String2j7q505u4whjf;
};

export const GetAutomationExecutionRequest = Schema.Struct({
  AutomationExecutionId: _String2j7q505u4whjf,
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

export type InvalidDocumentType = _Error2amntzmcc0nwv;

export const InvalidDocumentType = _Error2amntzmcc0nwv;

export type UnsupportedCalendarException = _Error2amntzmcc0nwv;

export const UnsupportedCalendarException = _Error2amntzmcc0nwv;

export type GetCloudConnectorRequest = {
  readonly CloudConnectorId: _String2goxnq60en505;
};

export const GetCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: _String2goxnq60en505,
});

export type GetCloudConnectorResult = {
  readonly CloudConnectorArn?: _String20n7mxqrittgk;
  readonly DisplayName?: _String2uwo0gdzbwdhb;
  readonly Description?: _String2ha84x7se5f69;
  readonly RoleArn?: _String2jc915ag8qu65;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly ConfigConnectorArn?: _String22wxg9msc2k3t;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
};

export const GetCloudConnectorResult = Schema.Struct({
  CloudConnectorArn: Schema.optionalKey(_String20n7mxqrittgk),
  DisplayName: Schema.optionalKey(_String2uwo0gdzbwdhb),
  Description: Schema.optionalKey(_String2ha84x7se5f69),
  RoleArn: Schema.optionalKey(_String2jc915ag8qu65),
  Configuration: Schema.optionalKey(CloudConnectorConfiguration),
  ConfigConnectorArn: Schema.optionalKey(_String22wxg9msc2k3t),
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
  readonly CommandId: _String2j7q505u4whjf;
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly PluginName?: _String2cxzxew6g8h12;
};

export const GetCommandInvocationRequest = Schema.Struct({
  CommandId: _String2j7q505u4whjf,
  InstanceId: _String2qkf1jopzhaeg,
  PluginName: Schema.optionalKey(_String2cxzxew6g8h12),
});

export type GetCommandInvocationResult = {
  readonly CommandId?: _String2j7q505u4whjf;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly Comment?: _String21tf3xlqh32dp;
  readonly DocumentName?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly PluginName?: _String2cxzxew6g8h12;
  readonly ResponseCode?: number;
  readonly ExecutionStartDateTime?: _String2ot6wdfkeou52;
  readonly ExecutionElapsedTime?: _String2ot6wdfkeou52;
  readonly ExecutionEndDateTime?: _String2ot6wdfkeou52;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: _String21tf3xlqh32dp;
  readonly StandardOutputContent?: _String2fb9n64d7uc64;
  readonly StandardOutputUrl?: string;
  readonly StandardErrorContent?: _String1yc36zjtioxjd;
  readonly StandardErrorUrl?: string;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const GetCommandInvocationResult = Schema.Struct({
  CommandId: Schema.optionalKey(_String2j7q505u4whjf),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  Comment: Schema.optionalKey(_String21tf3xlqh32dp),
  DocumentName: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  PluginName: Schema.optionalKey(_String2cxzxew6g8h12),
  ResponseCode: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ExecutionStartDateTime: Schema.optionalKey(_String2ot6wdfkeou52),
  ExecutionElapsedTime: Schema.optionalKey(_String2ot6wdfkeou52),
  ExecutionEndDateTime: Schema.optionalKey(_String2ot6wdfkeou52),
  Status: Schema.optionalKey(CommandInvocationStatus),
  StatusDetails: Schema.optionalKey(_String21tf3xlqh32dp),
  StandardOutputContent: Schema.optionalKey(_String2fb9n64d7uc64),
  StandardOutputUrl: Schema.optionalKey(Schema.String),
  StandardErrorContent: Schema.optionalKey(_String1yc36zjtioxjd),
  StandardErrorUrl: Schema.optionalKey(Schema.String),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
});

export type InvalidPluginName = _Error2gk8ummlb2853;

export const InvalidPluginName = _Error2gk8ummlb2853;

export type InvocationDoesNotExist = _Error2gk8ummlb2853;

export const InvocationDoesNotExist = _Error2gk8ummlb2853;

export type GetConnectionStatusRequest = {
  readonly Target: _String2vkqz8vaiv2rv;
};

export const GetConnectionStatusRequest = Schema.Struct({
  Target: _String2vkqz8vaiv2rv,
});

export type GetConnectionStatusResponse = {
  readonly Target?: _String2vkqz8vaiv2rv;
  readonly Status?: ConnectionStatus;
};

export const GetConnectionStatusResponse = Schema.Struct({
  Target: Schema.optionalKey(_String2vkqz8vaiv2rv),
  Status: Schema.optionalKey(ConnectionStatus),
});

export type GetDefaultPatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
};

export const GetDefaultPatchBaselineRequest = Schema.Struct({
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetDefaultPatchBaselineResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetDefaultPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetDeployablePatchSnapshotForInstanceRequest = {
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly SnapshotId: _String2io9ojqrfmmzb;
  readonly BaselineOverride?: BaselineOverride;
  readonly UseS3DualStackEndpoint?: boolean;
};

export const GetDeployablePatchSnapshotForInstanceRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
  SnapshotId: _String2io9ojqrfmmzb,
  BaselineOverride: Schema.optionalKey(BaselineOverride),
  UseS3DualStackEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetDeployablePatchSnapshotForInstanceResult = {
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly SnapshotId?: _String2io9ojqrfmmzb;
  readonly SnapshotDownloadUrl?: string;
  readonly Product?: string;
};

export const GetDeployablePatchSnapshotForInstanceResult = Schema.Struct({
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  SnapshotId: Schema.optionalKey(_String2io9ojqrfmmzb),
  SnapshotDownloadUrl: Schema.optionalKey(Schema.String),
  Product: Schema.optionalKey(Schema.String),
});

export type UnsupportedFeatureRequiredException = _Error2amntzmcc0nwv;

export const UnsupportedFeatureRequiredException = _Error2amntzmcc0nwv;

export type GetDocumentRequest = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly VersionName?: _String2kwd02795acby;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentFormat?: DocumentFormat;
};

export const GetDocumentRequest = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
});

export type GetDocumentResult = {
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly CreatedDate?: number;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly VersionName?: _String2kwd02795acby;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: string;
  readonly Content?: _String28g7bvj0ipi4l;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly Requires?: globalThis.ReadonlyArray<DocumentRequires>;
  readonly AttachmentsContent?: globalThis.ReadonlyArray<AttachmentContent>;
  readonly ReviewStatus?: ReviewStatus;
};

export const GetDocumentResult = Schema.Struct({
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Status: Schema.optionalKey(DocumentStatus),
  StatusInformation: Schema.optionalKey(Schema.String),
  Content: Schema.optionalKey(_String28g7bvj0ipi4l),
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
  readonly ExecutionPreviewId: _String2gh74hauh1a9l;
};

export const GetExecutionPreviewRequest = Schema.Struct({
  ExecutionPreviewId: _String2gh74hauh1a9l,
});

export type GetExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: _String2gh74hauh1a9l;
  readonly EndedAt?: number;
  readonly Status?: ExecutionPreviewStatus;
  readonly StatusMessage?: string;
  readonly ExecutionPreview?: ExecutionPreview;
};

export const GetExecutionPreviewResponse = Schema.Struct({
  ExecutionPreviewId: Schema.optionalKey(_String2gh74hauh1a9l),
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

export type InvalidAggregatorException = _Error2amntzmcc0nwv;

export const InvalidAggregatorException = _Error2amntzmcc0nwv;

export type InvalidInventoryGroupException = _Error2amntzmcc0nwv;

export const InvalidInventoryGroupException = _Error2amntzmcc0nwv;

export type InvalidResultAttributeException = _Error2amntzmcc0nwv;

export const InvalidResultAttributeException = _Error2amntzmcc0nwv;

export type GetInventorySchemaRequest = {
  readonly TypeName?: _String21tf3xlqh32dp;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly Aggregator?: boolean;
  readonly SubType?: boolean;
};

export const GetInventorySchemaRequest = Schema.Struct({
  TypeName: Schema.optionalKey(_String21tf3xlqh32dp),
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

export type GetMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
};

export const GetMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
});

export type GetMaintenanceWindowResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: _String2kf2le5wn1rwd;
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
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(_String2kf2le5wn1rwd),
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
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
};

export const GetMaintenanceWindowExecutionRequest = Schema.Struct({
  WindowExecutionId: _String2io9ojqrfmmzb,
});

export type GetMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskIds?: globalThis.ReadonlyArray<_String2io9ojqrfmmzb>;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const GetMaintenanceWindowExecutionResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskIds: Schema.optionalKey(Schema.Array(_String2io9ojqrfmmzb)),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
  readonly TaskId: _String2io9ojqrfmmzb;
};

export const GetMaintenanceWindowExecutionTaskRequest = Schema.Struct({
  WindowExecutionId: _String2io9ojqrfmmzb,
  TaskId: _String2io9ojqrfmmzb,
});

export type GetMaintenanceWindowExecutionTaskResult = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly ServiceRole?: string;
  readonly Type?: MaintenanceWindowTaskType;
  readonly TaskParameters?: globalThis.ReadonlyArray<MaintenanceWindowTaskParameters>;
  readonly Priority?: number;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: globalThis.ReadonlyArray<AlarmStateInformation>;
};

export const GetMaintenanceWindowExecutionTaskResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  readonly WindowExecutionId: _String2io9ojqrfmmzb;
  readonly TaskId: _String2io9ojqrfmmzb;
  readonly InvocationId: _String2io9ojqrfmmzb;
};

export const GetMaintenanceWindowExecutionTaskInvocationRequest = Schema.Struct(
  {
    WindowExecutionId: _String2io9ojqrfmmzb,
    TaskId: _String2io9ojqrfmmzb,
    InvocationId: _String2io9ojqrfmmzb,
  },
);

export type GetMaintenanceWindowExecutionTaskInvocationResult = {
  readonly WindowExecutionId?: _String2io9ojqrfmmzb;
  readonly TaskExecutionId?: _String2io9ojqrfmmzb;
  readonly InvocationId?: _String2io9ojqrfmmzb;
  readonly ExecutionId?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: string;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: _String27rjh8ddym8jr;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly WindowTargetId?: _String2h8990xeziad3;
};

export const GetMaintenanceWindowExecutionTaskInvocationResult = Schema.Struct({
  WindowExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  TaskExecutionId: Schema.optionalKey(_String2io9ojqrfmmzb),
  InvocationId: Schema.optionalKey(_String2io9ojqrfmmzb),
  ExecutionId: Schema.optionalKey(Schema.String),
  TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
  Parameters: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
  StatusDetails: Schema.optionalKey(_String27rjh8ddym8jr),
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  WindowTargetId: Schema.optionalKey(_String2h8990xeziad3),
});

export type GetMaintenanceWindowTaskRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly WindowTaskId: _String2io9ojqrfmmzb;
};

export const GetMaintenanceWindowTaskRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  WindowTaskId: _String2io9ojqrfmmzb,
});

export type GetMaintenanceWindowTaskResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTaskId?: _String2io9ojqrfmmzb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly ServiceRoleArn?: string;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const GetMaintenanceWindowTaskResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTaskId: Schema.optionalKey(_String2io9ojqrfmmzb),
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
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type GetOpsItemRequest = {
  readonly OpsItemId: _String245hoi0bkhvct;
  readonly OpsItemArn?: _String1yohnmeuzcop9;
};

export const GetOpsItemRequest = Schema.Struct({
  OpsItemId: _String245hoi0bkhvct,
  OpsItemArn: Schema.optionalKey(_String1yohnmeuzcop9),
});

export type GetOpsItemResponse = { readonly OpsItem?: OpsItem };

export const GetOpsItemResponse = Schema.Struct({
  OpsItem: Schema.optionalKey(OpsItem),
});

export type GetOpsMetadataRequest = {
  readonly OpsMetadataArn: _String2wxi712w4409b;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: _String2wxi712w4409b,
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
  readonly ResourceId?: _String1z2imady4srvw;
  readonly Metadata?: MetadataMap;
  readonly NextToken?: string;
};

export const GetOpsMetadataResult = Schema.Struct({
  ResourceId: Schema.optionalKey(_String1z2imady4srvw),
  Metadata: Schema.optionalKey(MetadataMap),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetOpsSummaryRequest = {
  readonly SyncName?: _String2929ogn0ivgec;
  readonly Filters?: globalThis.ReadonlyArray<OpsFilter>;
  readonly Aggregators?: globalThis.ReadonlyArray<OpsAggregator>;
  readonly ResultAttributes?: globalThis.ReadonlyArray<OpsResultAttribute>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const GetOpsSummaryRequest = Schema.Struct({
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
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
  readonly Name: _String2qo1dm7yw2p9q;
  readonly WithDecryption?: boolean;
};

export const GetParameterRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
  WithDecryption: Schema.optionalKey(Schema.Boolean),
});

export type GetParameterResult = { readonly Parameter?: Parameter };

export const GetParameterResult = Schema.Struct({
  Parameter: Schema.optionalKey(Parameter),
});

export type InvalidKeyId = _Error2ppvw460fl6gx;

export const InvalidKeyId = _Error2ppvw460fl6gx;

export type ParameterVersionNotFound = _Error2ppvw460fl6gx;

export const ParameterVersionNotFound = _Error2ppvw460fl6gx;

export type GetParameterHistoryRequest = {
  readonly Name: _String2qo1dm7yw2p9q;
  readonly WithDecryption?: boolean;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetParameterHistoryRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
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
  readonly Names: globalThis.ReadonlyArray<_String2qo1dm7yw2p9q>;
  readonly WithDecryption?: boolean;
};

export const GetParametersRequest = Schema.Struct({
  Names: Schema.Array(_String2qo1dm7yw2p9q)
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
  readonly InvalidParameters?: globalThis.ReadonlyArray<_String2qo1dm7yw2p9q>;
};

export const GetParametersResult = Schema.Struct({
  Parameters: Schema.optionalKey(Schema.Array(Parameter)),
  InvalidParameters: Schema.optionalKey(
    Schema.Array(_String2qo1dm7yw2p9q)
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
  readonly Path: _String2qo1dm7yw2p9q;
  readonly Recursive?: boolean;
  readonly ParameterFilters?: globalThis.ReadonlyArray<ParameterStringFilter>;
  readonly WithDecryption?: boolean;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const GetParametersByPathRequest = Schema.Struct({
  Path: _String2qo1dm7yw2p9q,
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

export type GetPatchBaselineRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
};

export const GetPatchBaselineRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
});

export type GetPatchBaselineResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly PatchGroups?: globalThis.ReadonlyArray<_String2a386y6djzdd5>;
  readonly CreatedDate?: number;
  readonly ModifiedDate?: number;
  readonly Description?: _String2oj2fnjykfzyz;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const GetPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  PatchGroups: Schema.optionalKey(Schema.Array(_String2a386y6djzdd5)),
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
  Description: Schema.optionalKey(_String2oj2fnjykfzyz),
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
  readonly PatchGroup: _String2a386y6djzdd5;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupRequest = Schema.Struct({
  PatchGroup: _String2a386y6djzdd5,
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly PatchGroup?: _String2a386y6djzdd5;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  PatchGroup: Schema.optionalKey(_String2a386y6djzdd5),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
});

export type GetResourcePoliciesRequest = {
  readonly ResourceArn: _String299ebkphquevw;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const GetResourcePoliciesRequest = Schema.Struct({
  ResourceArn: _String299ebkphquevw,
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

export type GetServiceSettingRequest = {
  readonly SettingId: _String28fyhemhx23mx;
};

export const GetServiceSettingRequest = Schema.Struct({
  SettingId: _String28fyhemhx23mx,
});

export type GetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const GetServiceSettingResult = Schema.Struct({
  ServiceSetting: Schema.optionalKey(ServiceSetting),
});

export type ServiceSettingNotFound = _Error2amntzmcc0nwv;

export const ServiceSettingNotFound = _Error2amntzmcc0nwv;

export type LabelParameterVersionRequest = {
  readonly Name: _String2qo1dm7yw2p9q;
  readonly ParameterVersion?: number;
  readonly Labels: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
};

export const LabelParameterVersionRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
  ParameterVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Labels: Schema.Array(_String2vx6qll5h6avf)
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
  readonly InvalidLabels?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ParameterVersion?: number;
};

export const LabelParameterVersionResult = Schema.Struct({
  InvalidLabels: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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

export type ParameterVersionLabelLimitExceeded = _Error2ppvw460fl6gx;

export const ParameterVersionLabelLimitExceeded = _Error2ppvw460fl6gx;

export type ListAssociationVersionsRequest = {
  readonly AssociationId: _String2969i62xvy3tu;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAssociationVersionsRequest = Schema.Struct({
  AssociationId: _String2969i62xvy3tu,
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
  readonly CommandId?: _String2j7q505u4whjf;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<CommandFilter>;
  readonly Details?: boolean;
};

export const ListCommandInvocationsRequest = Schema.Struct({
  CommandId: Schema.optionalKey(_String2j7q505u4whjf),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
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
  readonly CommandId?: _String2j7q505u4whjf;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<CommandFilter>;
};

export const ListCommandsRequest = Schema.Struct({
  CommandId: Schema.optionalKey(_String2j7q505u4whjf),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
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
  readonly ResourceIds?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<_String2ncufe0if9xvw>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListComplianceItemsRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
  ResourceIds: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(_String2ncufe0if9xvw).check(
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
  readonly Name: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Metadata: DocumentMetadataEnum;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDocumentMetadataHistoryRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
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
  readonly Name?: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Author?: string;
  readonly Metadata?: DocumentMetadataResponseInfo;
  readonly NextToken?: string;
};

export const ListDocumentMetadataHistoryResponse = Schema.Struct({
  Name: Schema.optionalKey(_String2kvvxonmq9yow),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Author: Schema.optionalKey(Schema.String),
  Metadata: Schema.optionalKey(DocumentMetadataResponseInfo),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDocumentVersionsRequest = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListDocumentVersionsRequest = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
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
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly TypeName: _String21plaeubeztwq;
  readonly Filters?: globalThis.ReadonlyArray<InventoryFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListInventoryEntriesRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
  TypeName: _String21plaeubeztwq,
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
  readonly TypeName?: _String21plaeubeztwq;
  readonly InstanceId?: _String2qkf1jopzhaeg;
  readonly SchemaVersion?: _String2u8l5u4tsvwtj;
  readonly CaptureTime?: _String27gzj0pbcoagc;
  readonly Entries?: globalThis.ReadonlyArray<InventoryItemEntry>;
  readonly NextToken?: string;
};

export const ListInventoryEntriesResult = Schema.Struct({
  TypeName: Schema.optionalKey(_String21plaeubeztwq),
  InstanceId: Schema.optionalKey(_String2qkf1jopzhaeg),
  SchemaVersion: Schema.optionalKey(_String2u8l5u4tsvwtj),
  CaptureTime: Schema.optionalKey(_String27gzj0pbcoagc),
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
  readonly SyncName?: _String2929ogn0ivgec;
  readonly Filters?: globalThis.ReadonlyArray<NodeFilter>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListNodesRequest = Schema.Struct({
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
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

export type UnsupportedOperationException = _Error2amntzmcc0nwv;

export const UnsupportedOperationException = _Error2amntzmcc0nwv;

export type ListNodesSummaryRequest = {
  readonly SyncName?: _String2929ogn0ivgec;
  readonly Filters?: globalThis.ReadonlyArray<NodeFilter>;
  readonly Aggregators: globalThis.ReadonlyArray<NodeAggregator>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListNodesSummaryRequest = Schema.Struct({
  SyncName: Schema.optionalKey(_String2929ogn0ivgec),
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
  readonly OpsItemId?: _String245hoi0bkhvct;
  readonly Filters?: globalThis.ReadonlyArray<OpsItemRelatedItemsFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListOpsItemRelatedItemsRequest = Schema.Struct({
  OpsItemId: Schema.optionalKey(_String245hoi0bkhvct),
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
  readonly SyncType?: _String2929ogn0ivgec;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourceDataSyncRequest = Schema.Struct({
  SyncType: Schema.optionalKey(_String2929ogn0ivgec),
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
  readonly Name: _String2kvvxonmq9yow;
  readonly PermissionType: DocumentPermissionType;
  readonly AccountIdsToAdd?: globalThis.ReadonlyArray<_String2nonmp1ump0tr>;
  readonly AccountIdsToRemove?: globalThis.ReadonlyArray<_String2nonmp1ump0tr>;
  readonly SharedDocumentVersion?: _String2gbm8tqnicu0z;
};

export const ModifyDocumentPermissionRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
  PermissionType: DocumentPermissionType,
  AccountIdsToAdd: Schema.optionalKey(
    Schema.Array(_String2nonmp1ump0tr)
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
    Schema.Array(_String2nonmp1ump0tr)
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
  SharedDocumentVersion: Schema.optionalKey(_String2gbm8tqnicu0z),
});

export type DocumentPermissionLimit = _Error2amntzmcc0nwv;

export const DocumentPermissionLimit = _Error2amntzmcc0nwv;

export type PutComplianceItemsRequest = {
  readonly ResourceId: _String2vx6qll5h6avf;
  readonly ResourceType: _String2ncufe0if9xvw;
  readonly ComplianceType: _String2qcdh8qhpq26y;
  readonly ExecutionSummary: ComplianceExecutionSummary;
  readonly Items: globalThis.ReadonlyArray<ComplianceItemEntry>;
  readonly ItemContentHash?: _String2pox0cge86s9p;
  readonly UploadType?: ComplianceUploadType;
};

export const PutComplianceItemsRequest = Schema.Struct({
  ResourceId: _String2vx6qll5h6avf,
  ResourceType: _String2ncufe0if9xvw,
  ComplianceType: _String2qcdh8qhpq26y,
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
  ItemContentHash: Schema.optionalKey(_String2pox0cge86s9p),
  UploadType: Schema.optionalKey(ComplianceUploadType),
});

export type ComplianceTypeCountLimitExceededException = _Error2amntzmcc0nwv;

export const ComplianceTypeCountLimitExceededException = _Error2amntzmcc0nwv;

export type InvalidItemContentException = _Error2qr6eskiw7og9;

export const InvalidItemContentException = _Error2qr6eskiw7og9;

export type ItemSizeLimitExceededException = _Error2qr6eskiw7og9;

export const ItemSizeLimitExceededException = _Error2qr6eskiw7og9;

export type TotalSizeLimitExceededException = _Error2amntzmcc0nwv;

export const TotalSizeLimitExceededException = _Error2amntzmcc0nwv;

export type PutInventoryRequest = {
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly Items: globalThis.ReadonlyArray<InventoryItem>;
};

export const PutInventoryRequest = Schema.Struct({
  InstanceId: _String2qkf1jopzhaeg,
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

export type CustomSchemaCountLimitExceededException = _Error2amntzmcc0nwv;

export const CustomSchemaCountLimitExceededException = _Error2amntzmcc0nwv;

export type InvalidInventoryItemContextException = _Error2amntzmcc0nwv;

export const InvalidInventoryItemContextException = _Error2amntzmcc0nwv;

export type ItemContentMismatchException = _Error2qr6eskiw7og9;

export const ItemContentMismatchException = _Error2qr6eskiw7og9;

export type SubTypeCountLimitExceededException = _Error2amntzmcc0nwv;

export const SubTypeCountLimitExceededException = _Error2amntzmcc0nwv;

export type UnsupportedInventoryItemContextException = _Error2qr6eskiw7og9;

export const UnsupportedInventoryItemContextException = _Error2qr6eskiw7og9;

export type UnsupportedInventorySchemaVersionException = _Error2amntzmcc0nwv;

export const UnsupportedInventorySchemaVersionException = _Error2amntzmcc0nwv;

export type PutParameterRequest = {
  readonly Name: _String2qo1dm7yw2p9q;
  readonly Description?: _String2j11sd2yfddrc;
  readonly Value: string;
  readonly Type?: ParameterType;
  readonly KeyId?: _String2q3p81u5vamnp;
  readonly Overwrite?: boolean;
  readonly AllowedPattern?: _String2j11sd2yfddrc;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Tier?: ParameterTier;
  readonly Policies?: _String2c6uju5h3pial;
  readonly DataType?: _String2hxd0o9c7m80u;
};

export const PutParameterRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
  Description: Schema.optionalKey(_String2j11sd2yfddrc),
  Value: Schema.String.annotate({ format: "password" }),
  Type: Schema.optionalKey(ParameterType),
  KeyId: Schema.optionalKey(_String2q3p81u5vamnp),
  Overwrite: Schema.optionalKey(Schema.Boolean),
  AllowedPattern: Schema.optionalKey(_String2j11sd2yfddrc),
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
  Policies: Schema.optionalKey(_String2c6uju5h3pial),
  DataType: Schema.optionalKey(_String2hxd0o9c7m80u),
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

export type HierarchyLevelLimitExceededException = _Error2326ufphxtpzu;

export const HierarchyLevelLimitExceededException = _Error2326ufphxtpzu;

export type HierarchyTypeMismatchException = _Error2cvag9ooe29lf;

export const HierarchyTypeMismatchException = _Error2cvag9ooe29lf;

export type IncompatiblePolicyException = _Error2ppvw460fl6gx;

export const IncompatiblePolicyException = _Error2ppvw460fl6gx;

export type InvalidAllowedPatternException = _Error2e36sj60qlpl0;

export const InvalidAllowedPatternException = _Error2e36sj60qlpl0;

export type InvalidPolicyAttributeException = _Error2ppvw460fl6gx;

export const InvalidPolicyAttributeException = _Error2ppvw460fl6gx;

export type InvalidPolicyTypeException = _Error2ppvw460fl6gx;

export const InvalidPolicyTypeException = _Error2ppvw460fl6gx;

export type ParameterAlreadyExists = _Error2ppvw460fl6gx;

export const ParameterAlreadyExists = _Error2ppvw460fl6gx;

export type ParameterLimitExceeded = _Error2ppvw460fl6gx;

export const ParameterLimitExceeded = _Error2ppvw460fl6gx;

export type ParameterMaxVersionLimitExceeded = _Error2ppvw460fl6gx;

export const ParameterMaxVersionLimitExceeded = _Error2ppvw460fl6gx;

export type ParameterPatternMismatchException = _Error2oitio49s0uxx;

export const ParameterPatternMismatchException = _Error2oitio49s0uxx;

export type PoliciesLimitExceededException = _Error2ppvw460fl6gx;

export const PoliciesLimitExceededException = _Error2ppvw460fl6gx;

export type UnsupportedParameterType = _Error2ppvw460fl6gx;

export const UnsupportedParameterType = _Error2ppvw460fl6gx;

export type PutResourcePolicyRequest = {
  readonly ResourceArn: _String299ebkphquevw;
  readonly Policy: _String25xufqztx5cx2;
  readonly PolicyId?: string;
  readonly PolicyHash?: string;
};

export const PutResourcePolicyRequest = Schema.Struct({
  ResourceArn: _String299ebkphquevw,
  Policy: _String25xufqztx5cx2,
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

export type ResourcePolicyLimitExceededException = _Error2uh489woguwdf;

export const ResourcePolicyLimitExceededException = _Error2uh489woguwdf;

export type RegisterDefaultPatchBaselineRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
};

export const RegisterDefaultPatchBaselineRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
});

export type RegisterDefaultPatchBaselineResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
};

export const RegisterDefaultPatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
});

export type RegisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
  readonly PatchGroup: _String2a386y6djzdd5;
};

export const RegisterPatchBaselineForPatchGroupRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
  PatchGroup: _String2a386y6djzdd5,
});

export type RegisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly PatchGroup?: _String2a386y6djzdd5;
};

export const RegisterPatchBaselineForPatchGroupResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  PatchGroup: Schema.optionalKey(_String2a386y6djzdd5),
});

export type AlreadyExistsException = _Error2amntzmcc0nwv;

export const AlreadyExistsException = _Error2amntzmcc0nwv;

export type RegisterTargetWithMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly Targets: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly ClientToken?: _String2929ogn0ivgec;
};

export const RegisterTargetWithMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  ClientToken: Schema.optionalKey(_String2929ogn0ivgec),
});

export type RegisterTargetWithMaintenanceWindowResult = {
  readonly WindowTargetId?: _String2io9ojqrfmmzb;
};

export const RegisterTargetWithMaintenanceWindowResult = Schema.Struct({
  WindowTargetId: Schema.optionalKey(_String2io9ojqrfmmzb),
});

export type RegisterTaskWithMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn: _String2ko41rhelmhbj;
  readonly ServiceRoleArn?: string;
  readonly TaskType: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly ClientToken?: _String2929ogn0ivgec;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const RegisterTaskWithMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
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
  TaskArn: _String2ko41rhelmhbj,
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  ClientToken: Schema.optionalKey(_String2929ogn0ivgec),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type RegisterTaskWithMaintenanceWindowResult = {
  readonly WindowTaskId?: _String2io9ojqrfmmzb;
};

export const RegisterTaskWithMaintenanceWindowResult = Schema.Struct({
  WindowTaskId: Schema.optionalKey(_String2io9ojqrfmmzb),
});

export type FeatureNotAvailableException = _Error2amntzmcc0nwv;

export const FeatureNotAvailableException = _Error2amntzmcc0nwv;

export type RemoveTagsFromResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: string;
  readonly TagKeys: globalThis.ReadonlyArray<_String2qejpkgoc2jon>;
};

export const RemoveTagsFromResourceRequest = Schema.Struct({
  ResourceType: ResourceTypeForTagging,
  ResourceId: Schema.String,
  TagKeys: Schema.Array(_String2qejpkgoc2jon),
});

export type ResetServiceSettingRequest = {
  readonly SettingId: _String28fyhemhx23mx;
};

export const ResetServiceSettingRequest = Schema.Struct({
  SettingId: _String28fyhemhx23mx,
});

export type ResetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const ResetServiceSettingResult = Schema.Struct({
  ServiceSetting: Schema.optionalKey(ServiceSetting),
});

export type ResumeSessionRequest = { readonly SessionId: _String2dj4zormu7rt1 };

export const ResumeSessionRequest = Schema.Struct({
  SessionId: _String2dj4zormu7rt1,
});

export type ResumeSessionResponse = {
  readonly SessionId?: _String2dj4zormu7rt1;
  readonly TokenValue?: _String21w8wva2ti4ag;
  readonly StreamUrl?: string;
};

export const ResumeSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(_String2dj4zormu7rt1),
  TokenValue: Schema.optionalKey(_String21w8wva2ti4ag),
  StreamUrl: Schema.optionalKey(Schema.String),
});

export type SendAutomationSignalRequest = {
  readonly AutomationExecutionId: _String2j7q505u4whjf;
  readonly SignalType: SignalType;
  readonly Payload?: AutomationParameterMap;
};

export const SendAutomationSignalRequest = Schema.Struct({
  AutomationExecutionId: _String2j7q505u4whjf,
  SignalType: SignalType,
  Payload: Schema.optionalKey(AutomationParameterMap),
});

export type AutomationStepNotFoundException = _Error2amntzmcc0nwv;

export const AutomationStepNotFoundException = _Error2amntzmcc0nwv;

export type InvalidAutomationSignalException = _Error2amntzmcc0nwv;

export const InvalidAutomationSignalException = _Error2amntzmcc0nwv;

export type SendCommandRequest = {
  readonly InstanceIds?: globalThis.ReadonlyArray<_String2qkf1jopzhaeg>;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly DocumentName: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentHash?: _String2pox0cge86s9p;
  readonly DocumentHashType?: DocumentHashType;
  readonly TimeoutSeconds?: number;
  readonly Comment?: _String21tf3xlqh32dp;
  readonly Parameters?: Parameters;
  readonly OutputS3Region?: _String266rwvuenay6h;
  readonly OutputS3BucketName?: _String2leb0usuqq44m;
  readonly OutputS3KeyPrefix?: _String2turubyrqqszd;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly ServiceRoleArn?: string;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const SendCommandRequest = Schema.Struct({
  InstanceIds: Schema.optionalKey(
    Schema.Array(_String2qkf1jopzhaeg)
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
  DocumentName: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentHash: Schema.optionalKey(_String2pox0cge86s9p),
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
  Comment: Schema.optionalKey(_String21tf3xlqh32dp),
  Parameters: Schema.optionalKey(Parameters),
  OutputS3Region: Schema.optionalKey(_String266rwvuenay6h),
  OutputS3BucketName: Schema.optionalKey(_String2leb0usuqq44m),
  OutputS3KeyPrefix: Schema.optionalKey(_String2turubyrqqszd),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  ServiceRoleArn: Schema.optionalKey(Schema.String),
  NotificationConfig: Schema.optionalKey(NotificationConfig),
  CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type SendCommandResult = { readonly Command?: Command };

export const SendCommandResult = Schema.Struct({
  Command: Schema.optionalKey(Command),
});

export type InvalidNotificationConfig = _Error2amntzmcc0nwv;

export const InvalidNotificationConfig = _Error2amntzmcc0nwv;

export type InvalidOutputFolder = _Error2gk8ummlb2853;

export const InvalidOutputFolder = _Error2gk8ummlb2853;

export type InvalidRole = _Error2amntzmcc0nwv;

export const InvalidRole = _Error2amntzmcc0nwv;

export type StartAccessRequestRequest = {
  readonly Reason: _String2kf2le5wn1rwd;
  readonly Targets: globalThis.ReadonlyArray<Target>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const StartAccessRequestRequest = Schema.Struct({
  Reason: _String2kf2le5wn1rwd,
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

export type StartAccessRequestResponse = {
  readonly AccessRequestId?: _String245hoi0bkhvct;
};

export const StartAccessRequestResponse = Schema.Struct({
  AccessRequestId: Schema.optionalKey(_String245hoi0bkhvct),
});

export type StartAssociationsOnceRequest = {
  readonly AssociationIds: globalThis.ReadonlyArray<_String2969i62xvy3tu>;
};

export const StartAssociationsOnceRequest = Schema.Struct({
  AssociationIds: Schema.Array(_String2969i62xvy3tu)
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

export type InvalidAssociation = _Error2amntzmcc0nwv;

export const InvalidAssociation = _Error2amntzmcc0nwv;

export type StartAutomationExecutionRequest = {
  readonly DocumentName: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Parameters?: AutomationParameterMap;
  readonly ClientToken?: _String2gh74hauh1a9l;
  readonly Mode?: ExecutionMode;
  readonly TargetParameterName?: _String2ncufe0if9xvw;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TargetLocationsURL?: _String2r0ui6dwb3znm;
};

export const StartAutomationExecutionRequest = Schema.Struct({
  DocumentName: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  ClientToken: Schema.optionalKey(_String2gh74hauh1a9l),
  Mode: Schema.optionalKey(ExecutionMode),
  TargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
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
  TargetLocationsURL: Schema.optionalKey(_String2r0ui6dwb3znm),
});

export type StartAutomationExecutionResult = {
  readonly AutomationExecutionId?: _String2j7q505u4whjf;
};

export const StartAutomationExecutionResult = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
});

export type AutomationDefinitionNotFoundException = _Error2amntzmcc0nwv;

export const AutomationDefinitionNotFoundException = _Error2amntzmcc0nwv;

export type AutomationDefinitionVersionNotFoundException = _Error2amntzmcc0nwv;

export const AutomationDefinitionVersionNotFoundException = _Error2amntzmcc0nwv;

export type AutomationExecutionLimitExceededException = _Error2amntzmcc0nwv;

export const AutomationExecutionLimitExceededException = _Error2amntzmcc0nwv;

export type InvalidAutomationExecutionParametersException = _Error2amntzmcc0nwv;

export const InvalidAutomationExecutionParametersException =
  _Error2amntzmcc0nwv;

export type StartChangeRequestExecutionRequest = {
  readonly ScheduledTime?: number;
  readonly DocumentName: _String2bkkuw7g7xdsb;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly Parameters?: AutomationParameterMap;
  readonly ChangeRequestName?: _String2oj2fnjykfzyz;
  readonly ClientToken?: _String2gh74hauh1a9l;
  readonly AutoApprove?: boolean;
  readonly Runbooks: globalThis.ReadonlyArray<Runbook>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ScheduledEndTime?: number;
  readonly ChangeDetails?: _String2l4y0037i5tqq;
};

export const StartChangeRequestExecutionRequest = Schema.Struct({
  ScheduledTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DocumentName: _String2bkkuw7g7xdsb,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  Parameters: Schema.optionalKey(AutomationParameterMap),
  ChangeRequestName: Schema.optionalKey(_String2oj2fnjykfzyz),
  ClientToken: Schema.optionalKey(_String2gh74hauh1a9l),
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
  ChangeDetails: Schema.optionalKey(_String2l4y0037i5tqq),
});

export type StartChangeRequestExecutionResult = {
  readonly AutomationExecutionId?: _String2j7q505u4whjf;
};

export const StartChangeRequestExecutionResult = Schema.Struct({
  AutomationExecutionId: Schema.optionalKey(_String2j7q505u4whjf),
});

export type AutomationDefinitionNotApprovedException = _Error2amntzmcc0nwv;

export const AutomationDefinitionNotApprovedException = _Error2amntzmcc0nwv;

export type StartExecutionPreviewRequest = {
  readonly DocumentName: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly ExecutionInputs?: ExecutionInputs;
};

export const StartExecutionPreviewRequest = Schema.Struct({
  DocumentName: _String2kvvxonmq9yow,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  ExecutionInputs: Schema.optionalKey(ExecutionInputs),
});

export type StartExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: _String2gh74hauh1a9l;
};

export const StartExecutionPreviewResponse = Schema.Struct({
  ExecutionPreviewId: Schema.optionalKey(_String2gh74hauh1a9l),
});

export type StartSessionRequest = {
  readonly Target: _String2vkqz8vaiv2rv;
  readonly DocumentName?: _String2bkkuw7g7xdsb;
  readonly Reason?: _String2h1hskrsw0838;
  readonly Parameters?: SessionManagerParameters;
};

export const StartSessionRequest = Schema.Struct({
  Target: _String2vkqz8vaiv2rv,
  DocumentName: Schema.optionalKey(_String2bkkuw7g7xdsb),
  Reason: Schema.optionalKey(_String2h1hskrsw0838),
  Parameters: Schema.optionalKey(SessionManagerParameters),
});

export type StartSessionResponse = {
  readonly SessionId?: _String2dj4zormu7rt1;
  readonly TokenValue?: _String21w8wva2ti4ag;
  readonly StreamUrl?: string;
};

export const StartSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(_String2dj4zormu7rt1),
  TokenValue: Schema.optionalKey(_String21w8wva2ti4ag),
  StreamUrl: Schema.optionalKey(Schema.String),
});

export type TargetNotConnected = _Error2amntzmcc0nwv;

export const TargetNotConnected = _Error2amntzmcc0nwv;

export type StopAutomationExecutionRequest = {
  readonly AutomationExecutionId: _String2j7q505u4whjf;
  readonly Type?: StopType;
};

export const StopAutomationExecutionRequest = Schema.Struct({
  AutomationExecutionId: _String2j7q505u4whjf,
  Type: Schema.optionalKey(StopType),
});

export type InvalidAutomationStatusUpdateException = _Error2amntzmcc0nwv;

export const InvalidAutomationStatusUpdateException = _Error2amntzmcc0nwv;

export type TerminateSessionRequest = {
  readonly SessionId: _String2dj4zormu7rt1;
};

export const TerminateSessionRequest = Schema.Struct({
  SessionId: _String2dj4zormu7rt1,
});

export type TerminateSessionResponse = {
  readonly SessionId?: _String2dj4zormu7rt1;
};

export const TerminateSessionResponse = Schema.Struct({
  SessionId: Schema.optionalKey(_String2dj4zormu7rt1),
});

export type UnlabelParameterVersionRequest = {
  readonly Name: _String2qo1dm7yw2p9q;
  readonly ParameterVersion: number;
  readonly Labels: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
};

export const UnlabelParameterVersionRequest = Schema.Struct({
  Name: _String2qo1dm7yw2p9q,
  ParameterVersion: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  Labels: Schema.Array(_String2vx6qll5h6avf)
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
  readonly RemovedLabels?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly InvalidLabels?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
};

export const UnlabelParameterVersionResult = Schema.Struct({
  RemovedLabels: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  readonly AssociationId: _String2969i62xvy3tu;
  readonly Parameters?: Parameters;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly ScheduleExpression?: _String2kf2le5wn1rwd;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly Name?: _String2bkkuw7g7xdsb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly AssociationName?: _String2kvvxonmq9yow;
  readonly AssociationVersion?: _String2vm7z6pu1ebfq;
  readonly AutomationTargetParameterName?: _String2ncufe0if9xvw;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: boolean;
  readonly CalendarNames?: globalThis.ReadonlyArray<string>;
  readonly TargetLocations?: globalThis.ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly TargetMaps?: globalThis.ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: _String24yy6zcsa2d46;
};

export const UpdateAssociationRequest = Schema.Struct({
  AssociationId: _String2969i62xvy3tu,
  Parameters: Schema.optionalKey(Parameters),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  ScheduleExpression: Schema.optionalKey(_String2kf2le5wn1rwd),
  OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
  Name: Schema.optionalKey(_String2bkkuw7g7xdsb),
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
  AssociationName: Schema.optionalKey(_String2kvvxonmq9yow),
  AssociationVersion: Schema.optionalKey(_String2vm7z6pu1ebfq),
  AutomationTargetParameterName: Schema.optionalKey(_String2ncufe0if9xvw),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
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
  AssociationDispatchAssumeRole: Schema.optionalKey(_String24yy6zcsa2d46),
});

export type UpdateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type AssociationVersionLimitExceeded = _Error2amntzmcc0nwv;

export const AssociationVersionLimitExceeded = _Error2amntzmcc0nwv;

export type InvalidUpdate = _Error2amntzmcc0nwv;

export const InvalidUpdate = _Error2amntzmcc0nwv;

export type UpdateAssociationStatusRequest = {
  readonly Name: _String2bkkuw7g7xdsb;
  readonly InstanceId: _String2qkf1jopzhaeg;
  readonly AssociationStatus: AssociationStatus;
};

export const UpdateAssociationStatusRequest = Schema.Struct({
  Name: _String2bkkuw7g7xdsb,
  InstanceId: _String2qkf1jopzhaeg,
  AssociationStatus: AssociationStatus,
});

export type UpdateAssociationStatusResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationStatusResult = Schema.Struct({
  AssociationDescription: Schema.optionalKey(AssociationDescription),
});

export type StatusUnchanged = _Error2gk8ummlb2853;

export const StatusUnchanged = _Error2gk8ummlb2853;

export type UpdateCloudConnectorRequest = {
  readonly CloudConnectorId: _String2goxnq60en505;
  readonly DisplayName?: _String2uwo0gdzbwdhb;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly Description?: _String2ha84x7se5f69;
};

export const UpdateCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: _String2goxnq60en505,
  DisplayName: Schema.optionalKey(_String2uwo0gdzbwdhb),
  Configuration: Schema.optionalKey(CloudConnectorConfiguration),
  Description: Schema.optionalKey(_String2ha84x7se5f69),
});

export type UpdateCloudConnectorResult = {
  readonly CloudConnectorId?: _String2goxnq60en505;
};

export const UpdateCloudConnectorResult = Schema.Struct({
  CloudConnectorId: Schema.optionalKey(_String2goxnq60en505),
});

export type UpdateDocumentRequest = {
  readonly Content: _String28g7bvj0ipi4l;
  readonly Attachments?: globalThis.ReadonlyArray<AttachmentsSource>;
  readonly Name: _String2kvvxonmq9yow;
  readonly DisplayName?: _String2vl1u3yzysm0d;
  readonly VersionName?: _String2kwd02795acby;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: _String2lqoedcn90f86;
};

export const UpdateDocumentRequest = Schema.Struct({
  Content: _String28g7bvj0ipi4l,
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
  Name: _String2kvvxonmq9yow,
  DisplayName: Schema.optionalKey(_String2vl1u3yzysm0d),
  VersionName: Schema.optionalKey(_String2kwd02795acby),
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentFormat: Schema.optionalKey(DocumentFormat),
  TargetType: Schema.optionalKey(_String2lqoedcn90f86),
});

export type UpdateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const UpdateDocumentResult = Schema.Struct({
  DocumentDescription: Schema.optionalKey(DocumentDescription),
});

export type DocumentVersionLimitExceeded = _Error2amntzmcc0nwv;

export const DocumentVersionLimitExceeded = _Error2amntzmcc0nwv;

export type DuplicateDocumentContent = _Error2amntzmcc0nwv;

export const DuplicateDocumentContent = _Error2amntzmcc0nwv;

export type DuplicateDocumentVersionName = _Error2amntzmcc0nwv;

export const DuplicateDocumentVersionName = _Error2amntzmcc0nwv;

export type UpdateDocumentDefaultVersionRequest = {
  readonly Name: _String2kvvxonmq9yow;
  readonly DocumentVersion: _String2ogrlp79lwtxx;
};

export const UpdateDocumentDefaultVersionRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
  DocumentVersion: _String2ogrlp79lwtxx,
});

export type UpdateDocumentDefaultVersionResult = {
  readonly Description?: DocumentDefaultVersionDescription;
};

export const UpdateDocumentDefaultVersionResult = Schema.Struct({
  Description: Schema.optionalKey(DocumentDefaultVersionDescription),
});

export type UpdateDocumentMetadataRequest = {
  readonly Name: _String2kvvxonmq9yow;
  readonly DocumentVersion?: _String2bpn2nfi6wjlr;
  readonly DocumentReviews: DocumentReviews;
};

export const UpdateDocumentMetadataRequest = Schema.Struct({
  Name: _String2kvvxonmq9yow,
  DocumentVersion: Schema.optionalKey(_String2bpn2nfi6wjlr),
  DocumentReviews: DocumentReviews,
});

export type UpdateMaintenanceWindowRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: _String2kf2le5wn1rwd;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly AllowUnassociatedTargets?: boolean;
  readonly Enabled?: boolean;
  readonly Replace?: boolean;
};

export const UpdateMaintenanceWindowRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(_String2kf2le5wn1rwd),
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
  readonly WindowId?: _String2k3qurwjhgove;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly StartDate?: string;
  readonly EndDate?: string;
  readonly Schedule?: _String2kf2le5wn1rwd;
  readonly ScheduleTimezone?: string;
  readonly ScheduleOffset?: number;
  readonly Duration?: number;
  readonly Cutoff?: number;
  readonly AllowUnassociatedTargets?: boolean;
  readonly Enabled?: boolean;
};

export const UpdateMaintenanceWindowResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  StartDate: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(_String2kf2le5wn1rwd),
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
  readonly WindowId: _String2k3qurwjhgove;
  readonly WindowTargetId: _String2io9ojqrfmmzb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly Replace?: boolean;
};

export const UpdateMaintenanceWindowTargetRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  WindowTargetId: _String2io9ojqrfmmzb,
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  Replace: Schema.optionalKey(Schema.Boolean),
});

export type UpdateMaintenanceWindowTargetResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTargetId?: _String2io9ojqrfmmzb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly OwnerInformation?: _String20m4c9l9ycc12;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
};

export const UpdateMaintenanceWindowTargetResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTargetId: Schema.optionalKey(_String2io9ojqrfmmzb),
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
  OwnerInformation: Schema.optionalKey(_String20m4c9l9ycc12),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
});

export type UpdateMaintenanceWindowTaskRequest = {
  readonly WindowId: _String2k3qurwjhgove;
  readonly WindowTaskId: _String2io9ojqrfmmzb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly ServiceRoleArn?: string;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly Replace?: boolean;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskRequest = Schema.Struct({
  WindowId: _String2k3qurwjhgove,
  WindowTaskId: _String2io9ojqrfmmzb,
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
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  Replace: Schema.optionalKey(Schema.Boolean),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type UpdateMaintenanceWindowTaskResult = {
  readonly WindowId?: _String2k3qurwjhgove;
  readonly WindowTaskId?: _String2io9ojqrfmmzb;
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly TaskArn?: _String2ko41rhelmhbj;
  readonly ServiceRoleArn?: string;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: number;
  readonly MaxConcurrency?: _String2chvl61ejrwuc;
  readonly MaxErrors?: _String2kg5k1uhty2vw;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly Description?: _String20m4c9l9ycc12;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskResult = Schema.Struct({
  WindowId: Schema.optionalKey(_String2k3qurwjhgove),
  WindowTaskId: Schema.optionalKey(_String2io9ojqrfmmzb),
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
  TaskArn: Schema.optionalKey(_String2ko41rhelmhbj),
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
  MaxConcurrency: Schema.optionalKey(_String2chvl61ejrwuc),
  MaxErrors: Schema.optionalKey(_String2kg5k1uhty2vw),
  LoggingInfo: Schema.optionalKey(LoggingInfo),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  Description: Schema.optionalKey(_String20m4c9l9ycc12),
  CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
  AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
});

export type UpdateManagedInstanceRoleRequest = {
  readonly InstanceId: _String2ii6ebyw3ek8h;
  readonly IamRole: _String261bkc0ducdoz;
};

export const UpdateManagedInstanceRoleRequest = Schema.Struct({
  InstanceId: _String2ii6ebyw3ek8h,
  IamRole: _String261bkc0ducdoz,
});

export type UpdateOpsItemRequest = {
  readonly Description?: _String2rfhqxruigftz;
  readonly OperationalData?: OpsItemOperationalData;
  readonly OperationalDataToDelete?: globalThis.ReadonlyArray<string>;
  readonly Notifications?: globalThis.ReadonlyArray<OpsItemNotification>;
  readonly Priority?: number;
  readonly RelatedOpsItems?: globalThis.ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId: _String245hoi0bkhvct;
  readonly Title?: _String1z2imady4srvw;
  readonly Category?: _String2pydog45v88jz;
  readonly Severity?: _String2pydog45v88jz;
  readonly ActualStartTime?: number;
  readonly ActualEndTime?: number;
  readonly PlannedStartTime?: number;
  readonly PlannedEndTime?: number;
  readonly OpsItemArn?: _String1yohnmeuzcop9;
};

export const UpdateOpsItemRequest = Schema.Struct({
  Description: Schema.optionalKey(_String2rfhqxruigftz),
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
  OpsItemId: _String245hoi0bkhvct,
  Title: Schema.optionalKey(_String1z2imady4srvw),
  Category: Schema.optionalKey(_String2pydog45v88jz),
  Severity: Schema.optionalKey(_String2pydog45v88jz),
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
  OpsItemArn: Schema.optionalKey(_String1yohnmeuzcop9),
});

export type UpdateOpsMetadataRequest = {
  readonly OpsMetadataArn: _String2wxi712w4409b;
  readonly MetadataToUpdate?: MetadataMap;
  readonly KeysToDelete?: globalThis.ReadonlyArray<_String2hjz8uoeipv6b>;
};

export const UpdateOpsMetadataRequest = Schema.Struct({
  OpsMetadataArn: _String2wxi712w4409b,
  MetadataToUpdate: Schema.optionalKey(MetadataMap),
  KeysToDelete: Schema.optionalKey(
    Schema.Array(_String2hjz8uoeipv6b)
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

export type UpdateOpsMetadataResult = {
  readonly OpsMetadataArn?: _String2wxi712w4409b;
};

export const UpdateOpsMetadataResult = Schema.Struct({
  OpsMetadataArn: Schema.optionalKey(_String2wxi712w4409b),
});

export type OpsMetadataKeyLimitExceededException = _Error2ppvw460fl6gx;

export const OpsMetadataKeyLimitExceededException = _Error2ppvw460fl6gx;

export type UpdatePatchBaselineRequest = {
  readonly BaselineId: _String2t5qlhd4jl9a4;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: _String2oj2fnjykfzyz;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly Replace?: boolean;
};

export const UpdatePatchBaselineRequest = Schema.Struct({
  BaselineId: _String2t5qlhd4jl9a4,
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  Description: Schema.optionalKey(_String2oj2fnjykfzyz),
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
  readonly BaselineId?: _String2t5qlhd4jl9a4;
  readonly Name?: _String2nx6xg2xzc1zu;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly RejectedPatches?: globalThis.ReadonlyArray<_String2vx6qll5h6avf>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly CreatedDate?: number;
  readonly ModifiedDate?: number;
  readonly Description?: _String2oj2fnjykfzyz;
  readonly Sources?: globalThis.ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const UpdatePatchBaselineResult = Schema.Struct({
  BaselineId: Schema.optionalKey(_String2t5qlhd4jl9a4),
  Name: Schema.optionalKey(_String2nx6xg2xzc1zu),
  OperatingSystem: Schema.optionalKey(OperatingSystem),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  ApprovalRules: Schema.optionalKey(PatchRuleGroup),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(_String2vx6qll5h6avf)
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
    Schema.Array(_String2vx6qll5h6avf)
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
  Description: Schema.optionalKey(_String2oj2fnjykfzyz),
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
  readonly SyncName: _String2929ogn0ivgec;
  readonly SyncType: _String2929ogn0ivgec;
  readonly SyncSource: ResourceDataSyncSource;
};

export const UpdateResourceDataSyncRequest = Schema.Struct({
  SyncName: _String2929ogn0ivgec,
  SyncType: _String2929ogn0ivgec,
  SyncSource: ResourceDataSyncSource,
});

export type ResourceDataSyncConflictException = _Error2amntzmcc0nwv;

export const ResourceDataSyncConflictException = _Error2amntzmcc0nwv;

export type UpdateServiceSettingRequest = {
  readonly SettingId: _String28fyhemhx23mx;
  readonly SettingValue: _String2c6uju5h3pial;
};

export const UpdateServiceSettingRequest = Schema.Struct({
  SettingId: _String28fyhemhx23mx,
  SettingValue: _String2c6uju5h3pial,
});

export type ValidateCloudConnectorRequest = {
  readonly CloudConnectorId: _String2goxnq60en505;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ValidateCloudConnectorRequest = Schema.Struct({
  CloudConnectorId: _String2goxnq60en505,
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
