// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type JobStatus =
  | "Created"
  | "Queued"
  | "Dispatched"
  | "InProgress"
  | "TimedOut"
  | "Succeeded"
  | "Failed";

export const JobStatus = Schema.Literals([
  "Created",
  "Queued",
  "Dispatched",
  "InProgress",
  "TimedOut",
  "Succeeded",
  "Failed",
]).annotate({ identifier: "JobStatus" });

export type ActionCategory =
  | "Source"
  | "Build"
  | "Deploy"
  | "Test"
  | "Invoke"
  | "Approval"
  | "Compute";

export const ActionCategory = Schema.Literals([
  "Source",
  "Build",
  "Deploy",
  "Test",
  "Invoke",
  "Approval",
  "Compute",
]).annotate({ identifier: "ActionCategory" });

export type ActionTypeSettings = {
  readonly thirdPartyConfigurationUrl?: string;
  readonly entityUrlTemplate?: string;
  readonly executionUrlTemplate?: string;
  readonly revisionUrlTemplate?: string;
};

export const ActionTypeSettings = Schema.Struct({
  thirdPartyConfigurationUrl: Schema.optionalKey(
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
  entityUrlTemplate: Schema.optionalKey(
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
  executionUrlTemplate: Schema.optionalKey(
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
  revisionUrlTemplate: Schema.optionalKey(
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
}).annotate({ identifier: "ActionTypeSettings" });

export type ActionConfigurationPropertyType = "String" | "Number" | "Boolean";

export const ActionConfigurationPropertyType = Schema.Literals([
  "String",
  "Number",
  "Boolean",
]).annotate({ identifier: "ActionConfigurationPropertyType" });

export type ActionConfigurationProperty = {
  readonly name: string;
  readonly required: boolean;
  readonly key: boolean;
  readonly secret: boolean;
  readonly queryable?: boolean;
  readonly description?: string;
  readonly type?: ActionConfigurationPropertyType;
};

export const ActionConfigurationProperty = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  required: Schema.Boolean.annotate({ default: false }),
  key: Schema.Boolean.annotate({ default: false }),
  secret: Schema.Boolean.annotate({ default: false }),
  queryable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(160).annotate({
        expected: "a string with at most 160 code points",
      }),
    ),
  ),
  type: Schema.optionalKey(ActionConfigurationPropertyType),
}).annotate({ identifier: "ActionConfigurationProperty" });

export type ArtifactDetails = {
  readonly minimumCount: number;
  readonly maximumCount: number;
};

export const ArtifactDetails = Schema.Struct({
  minimumCount: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
  maximumCount: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
}).annotate({ identifier: "ArtifactDetails" });

export type Tag = { readonly key: string; readonly value: string };

export const Tag = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type ActionOwner = "AWS" | "ThirdParty" | "Custom";

export const ActionOwner = Schema.Literals([
  "AWS",
  "ThirdParty",
  "Custom",
]).annotate({ identifier: "ActionOwner" });

export type ActionTypeId = {
  readonly category: ActionCategory;
  readonly owner: ActionOwner;
  readonly provider: string;
  readonly version: string;
};

export const ActionTypeId = Schema.Struct({
  category: ActionCategory,
  owner: ActionOwner,
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
}).annotate({ identifier: "ActionTypeId" });

export type ActionType = {
  readonly id: ActionTypeId;
  readonly settings?: ActionTypeSettings;
  readonly actionConfigurationProperties?: globalThis.ReadonlyArray<ActionConfigurationProperty>;
  readonly inputArtifactDetails: ArtifactDetails;
  readonly outputArtifactDetails: ArtifactDetails;
};

export const ActionType = Schema.Struct({
  id: ActionTypeId,
  settings: Schema.optionalKey(ActionTypeSettings),
  actionConfigurationProperties: Schema.optionalKey(
    Schema.Array(ActionConfigurationProperty)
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
  inputArtifactDetails: ArtifactDetails,
  outputArtifactDetails: ArtifactDetails,
}).annotate({ identifier: "ActionType" });

export type ArtifactStoreType = "S3";

export const ArtifactStoreType = Schema.Literal("S3").annotate({
  identifier: "ArtifactStoreType",
});

export type EncryptionKeyType = "KMS";

export const EncryptionKeyType = Schema.Literal("KMS").annotate({
  identifier: "EncryptionKeyType",
});

export type EncryptionKey = {
  readonly id: string;
  readonly type: EncryptionKeyType;
};

export const EncryptionKey = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
  ),
  type: EncryptionKeyType,
}).annotate({ identifier: "EncryptionKey" });

export type ArtifactStore = {
  readonly type: ArtifactStoreType;
  readonly location: string;
  readonly encryptionKey?: EncryptionKey;
};

export const ArtifactStore = Schema.Struct({
  type: ArtifactStoreType,
  location: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-\\.]+$",
      }),
    ),
  encryptionKey: Schema.optionalKey(EncryptionKey),
}).annotate({ identifier: "ArtifactStore" });

export type ArtifactStoreMap = { readonly [x: string]: ArtifactStore };

export const ArtifactStoreMap = Schema.Record(
  Schema.String,
  ArtifactStore,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ArtifactStoreMap",
  }),
);

export type BlockerType = "Schedule";

export const BlockerType = Schema.Literal("Schedule").annotate({
  identifier: "BlockerType",
});

export type BlockerDeclaration = {
  readonly name: string;
  readonly type: BlockerType;
};

export const BlockerDeclaration = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  type: BlockerType,
}).annotate({ identifier: "BlockerDeclaration" });

export type ActionConfigurationMap = { readonly [x: string]: string };

export const ActionConfigurationMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
).check(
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
    identifier: "ActionConfigurationMap",
  }),
);

export type OutputArtifact = {
  readonly name: string;
  readonly files?: globalThis.ReadonlyArray<string>;
};

export const OutputArtifact = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
      }),
    ),
  files: Schema.optionalKey(
    Schema.Array(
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
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "OutputArtifact" });

export type InputArtifact = { readonly name: string };

export const InputArtifact = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
      }),
    ),
}).annotate({ identifier: "InputArtifact" });

export type EnvironmentVariableType = "PLAINTEXT" | "SECRETS_MANAGER";

export const EnvironmentVariableType = Schema.Literals([
  "PLAINTEXT",
  "SECRETS_MANAGER",
]).annotate({ identifier: "EnvironmentVariableType" });

export type EnvironmentVariable = {
  readonly name: string;
  readonly value: string;
  readonly type?: EnvironmentVariableType;
};

export const EnvironmentVariable = Schema.Struct({
  name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_]+$",
      }),
    ),
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
  type: Schema.optionalKey(EnvironmentVariableType),
}).annotate({ identifier: "EnvironmentVariable" });

export type ActionDeclaration = {
  readonly name: string;
  readonly actionTypeId: ActionTypeId;
  readonly runOrder?: number;
  readonly configuration?: ActionConfigurationMap;
  readonly commands?: globalThis.ReadonlyArray<string>;
  readonly outputArtifacts?: globalThis.ReadonlyArray<OutputArtifact>;
  readonly inputArtifacts?: globalThis.ReadonlyArray<InputArtifact>;
  readonly outputVariables?: globalThis.ReadonlyArray<string>;
  readonly roleArn?: string;
  readonly region?: string;
  readonly namespace?: string;
  readonly timeoutInMinutes?: number;
  readonly environmentVariables?: globalThis.ReadonlyArray<EnvironmentVariable>;
};

export const ActionDeclaration = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  actionTypeId: ActionTypeId,
  runOrder: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(999).annotate({
          expected: "a value less than or equal to 999",
        }),
      ),
  ),
  configuration: Schema.optionalKey(ActionConfigurationMap),
  commands: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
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
  outputArtifacts: Schema.optionalKey(Schema.Array(OutputArtifact)),
  inputArtifacts: Schema.optionalKey(Schema.Array(InputArtifact)),
  outputVariables: Schema.optionalKey(
    Schema.Array(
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
        Schema.isMaxLength(15).annotate({
          expected: "a value with a length of at most 15",
        }),
      ),
  ),
  roleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
        }),
      ),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  namespace: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9@\\-_]+$",
        }),
      ),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
  environmentVariables: Schema.optionalKey(
    Schema.Array(EnvironmentVariable)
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
}).annotate({ identifier: "ActionDeclaration" });

export type Result = "ROLLBACK" | "FAIL" | "RETRY" | "SKIP";

export const Result = Schema.Literals([
  "ROLLBACK",
  "FAIL",
  "RETRY",
  "SKIP",
]).annotate({ identifier: "Result" });

export type StageRetryMode = "FAILED_ACTIONS" | "ALL_ACTIONS";

export const StageRetryMode = Schema.Literals([
  "FAILED_ACTIONS",
  "ALL_ACTIONS",
]).annotate({ identifier: "StageRetryMode" });

export type RetryConfiguration = { readonly retryMode?: StageRetryMode };

export const RetryConfiguration = Schema.Struct({
  retryMode: Schema.optionalKey(StageRetryMode),
}).annotate({ identifier: "RetryConfiguration" });

export type RuleCategory = "Rule";

export const RuleCategory = Schema.Literal("Rule").annotate({
  identifier: "RuleCategory",
});

export type RuleOwner = "AWS";

export const RuleOwner = Schema.Literal("AWS").annotate({
  identifier: "RuleOwner",
});

export type RuleTypeId = {
  readonly category: RuleCategory;
  readonly owner?: RuleOwner;
  readonly provider: string;
  readonly version?: string;
};

export const RuleTypeId = Schema.Struct({
  category: RuleCategory,
  owner: Schema.optionalKey(RuleOwner),
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(9).annotate({
          expected: "a string with at most 9 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "RuleTypeId" });

export type RuleConfigurationMap = { readonly [x: string]: string };

export const RuleConfigurationMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
)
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
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RuleConfigurationMap",
    }),
  );

export type RuleDeclaration = {
  readonly name: string;
  readonly ruleTypeId: RuleTypeId;
  readonly configuration?: RuleConfigurationMap;
  readonly commands?: globalThis.ReadonlyArray<string>;
  readonly inputArtifacts?: globalThis.ReadonlyArray<InputArtifact>;
  readonly roleArn?: string;
  readonly region?: string;
  readonly timeoutInMinutes?: number;
};

export const RuleDeclaration = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  ruleTypeId: RuleTypeId,
  configuration: Schema.optionalKey(RuleConfigurationMap),
  commands: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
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
  inputArtifacts: Schema.optionalKey(Schema.Array(InputArtifact)),
  roleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
        }),
      ),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  timeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
}).annotate({ identifier: "RuleDeclaration" });

export type Condition = {
  readonly result?: Result;
  readonly rules?: globalThis.ReadonlyArray<RuleDeclaration>;
};

export const Condition = Schema.Struct({
  result: Schema.optionalKey(Result),
  rules: Schema.optionalKey(
    Schema.Array(RuleDeclaration)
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
}).annotate({ identifier: "Condition" });

export type FailureConditions = {
  readonly result?: Result;
  readonly retryConfiguration?: RetryConfiguration;
  readonly conditions?: globalThis.ReadonlyArray<Condition>;
};

export const FailureConditions = Schema.Struct({
  result: Schema.optionalKey(Result),
  retryConfiguration: Schema.optionalKey(RetryConfiguration),
  conditions: Schema.optionalKey(
    Schema.Array(Condition)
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
}).annotate({ identifier: "FailureConditions" });

export type SuccessConditions = {
  readonly conditions: globalThis.ReadonlyArray<Condition>;
};

export const SuccessConditions = Schema.Struct({
  conditions: Schema.Array(Condition)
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
}).annotate({ identifier: "SuccessConditions" });

export type BeforeEntryConditions = {
  readonly conditions: globalThis.ReadonlyArray<Condition>;
};

export const BeforeEntryConditions = Schema.Struct({
  conditions: Schema.Array(Condition)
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
}).annotate({ identifier: "BeforeEntryConditions" });

export type StageDeclaration = {
  readonly name: string;
  readonly blockers?: globalThis.ReadonlyArray<BlockerDeclaration>;
  readonly actions: globalThis.ReadonlyArray<ActionDeclaration>;
  readonly onFailure?: FailureConditions;
  readonly onSuccess?: SuccessConditions;
  readonly beforeEntry?: BeforeEntryConditions;
};

export const StageDeclaration = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  blockers: Schema.optionalKey(Schema.Array(BlockerDeclaration)),
  actions: Schema.Array(ActionDeclaration),
  onFailure: Schema.optionalKey(FailureConditions),
  onSuccess: Schema.optionalKey(SuccessConditions),
  beforeEntry: Schema.optionalKey(BeforeEntryConditions),
}).annotate({ identifier: "StageDeclaration" });

export type ExecutionMode = "QUEUED" | "SUPERSEDED" | "PARALLEL";

export const ExecutionMode = Schema.Literals([
  "QUEUED",
  "SUPERSEDED",
  "PARALLEL",
]).annotate({ identifier: "ExecutionMode" });

export type PipelineType = "V1" | "V2";

export const PipelineType = Schema.Literals(["V1", "V2"]).annotate({
  identifier: "PipelineType",
});

export type PipelineVariableDeclaration = {
  readonly name: string;
  readonly defaultValue?: string;
  readonly description?: string;
};

export const PipelineVariableDeclaration = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9@\\-_]+$",
      }),
    ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  description: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
}).annotate({ identifier: "PipelineVariableDeclaration" });

export type PipelineTriggerProviderType = "CodeStarSourceConnection";

export const PipelineTriggerProviderType = Schema.Literal(
  "CodeStarSourceConnection",
).annotate({ identifier: "PipelineTriggerProviderType" });

export type GitTagFilterCriteria = {
  readonly includes?: globalThis.ReadonlyArray<string>;
  readonly excludes?: globalThis.ReadonlyArray<string>;
};

export const GitTagFilterCriteria = Schema.Struct({
  includes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
}).annotate({ identifier: "GitTagFilterCriteria" });

export type GitBranchFilterCriteria = {
  readonly includes?: globalThis.ReadonlyArray<string>;
  readonly excludes?: globalThis.ReadonlyArray<string>;
};

export const GitBranchFilterCriteria = Schema.Struct({
  includes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
}).annotate({ identifier: "GitBranchFilterCriteria" });

export type GitFilePathFilterCriteria = {
  readonly includes?: globalThis.ReadonlyArray<string>;
  readonly excludes?: globalThis.ReadonlyArray<string>;
};

export const GitFilePathFilterCriteria = Schema.Struct({
  includes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
}).annotate({ identifier: "GitFilePathFilterCriteria" });

export type GitPushFilter = {
  readonly tags?: GitTagFilterCriteria;
  readonly branches?: GitBranchFilterCriteria;
  readonly filePaths?: GitFilePathFilterCriteria;
};

export const GitPushFilter = Schema.Struct({
  tags: Schema.optionalKey(GitTagFilterCriteria),
  branches: Schema.optionalKey(GitBranchFilterCriteria),
  filePaths: Schema.optionalKey(GitFilePathFilterCriteria),
}).annotate({ identifier: "GitPushFilter" });

export type GitPullRequestEventType = "OPEN" | "UPDATED" | "CLOSED";

export const GitPullRequestEventType = Schema.Literals([
  "OPEN",
  "UPDATED",
  "CLOSED",
]).annotate({ identifier: "GitPullRequestEventType" });

export type GitPullRequestFilter = {
  readonly events?: globalThis.ReadonlyArray<GitPullRequestEventType>;
  readonly branches?: GitBranchFilterCriteria;
  readonly filePaths?: GitFilePathFilterCriteria;
};

export const GitPullRequestFilter = Schema.Struct({
  events: Schema.optionalKey(
    Schema.Array(GitPullRequestEventType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  branches: Schema.optionalKey(GitBranchFilterCriteria),
  filePaths: Schema.optionalKey(GitFilePathFilterCriteria),
}).annotate({ identifier: "GitPullRequestFilter" });

export type GitConfiguration = {
  readonly sourceActionName: string;
  readonly push?: globalThis.ReadonlyArray<GitPushFilter>;
  readonly pullRequest?: globalThis.ReadonlyArray<GitPullRequestFilter>;
};

export const GitConfiguration = Schema.Struct({
  sourceActionName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  push: Schema.optionalKey(
    Schema.Array(GitPushFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  pullRequest: Schema.optionalKey(
    Schema.Array(GitPullRequestFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
}).annotate({ identifier: "GitConfiguration" });

export type PipelineTriggerDeclaration = {
  readonly providerType: PipelineTriggerProviderType;
  readonly gitConfiguration: GitConfiguration;
};

export const PipelineTriggerDeclaration = Schema.Struct({
  providerType: PipelineTriggerProviderType,
  gitConfiguration: GitConfiguration,
}).annotate({ identifier: "PipelineTriggerDeclaration" });

export type PipelineDeclaration = {
  readonly name: string;
  readonly roleArn: string;
  readonly artifactStore?: ArtifactStore;
  readonly artifactStores?: ArtifactStoreMap;
  readonly stages: globalThis.ReadonlyArray<StageDeclaration>;
  readonly version?: number;
  readonly executionMode?: ExecutionMode;
  readonly pipelineType?: PipelineType;
  readonly variables?: globalThis.ReadonlyArray<PipelineVariableDeclaration>;
  readonly triggers?: globalThis.ReadonlyArray<PipelineTriggerDeclaration>;
};

export const PipelineDeclaration = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  roleArn: Schema.String.check(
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
        new globalThis.RegExp("^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
      }),
    ),
  artifactStore: Schema.optionalKey(ArtifactStore),
  artifactStores: Schema.optionalKey(ArtifactStoreMap),
  stages: Schema.Array(StageDeclaration),
  version: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  executionMode: Schema.optionalKey(ExecutionMode),
  pipelineType: Schema.optionalKey(PipelineType),
  variables: Schema.optionalKey(
    Schema.Array(PipelineVariableDeclaration)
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
  triggers: Schema.optionalKey(
    Schema.Array(PipelineTriggerDeclaration)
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
}).annotate({ identifier: "PipelineDeclaration" });

export type StageTransitionType = "Inbound" | "Outbound";

export const StageTransitionType = Schema.Literals([
  "Inbound",
  "Outbound",
]).annotate({ identifier: "StageTransitionType" });

export type LambdaExecutorConfiguration = {
  readonly lambdaFunctionArn: string;
};

export const LambdaExecutorConfiguration = Schema.Struct({
  lambdaFunctionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[\\w]+)*:lambda:.+:[0-9]{12}:function:.+$",
      }),
    ),
}).annotate({ identifier: "LambdaExecutorConfiguration" });

export type JobWorkerExecutorConfiguration = {
  readonly pollingAccounts?: globalThis.ReadonlyArray<string>;
  readonly pollingServicePrincipals?: globalThis.ReadonlyArray<string>;
};

export const JobWorkerExecutorConfiguration = Schema.Struct({
  pollingAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    )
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
  pollingServicePrincipals: Schema.optionalKey(
    Schema.Array(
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
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "JobWorkerExecutorConfiguration" });

export type ExecutorConfiguration = {
  readonly lambdaExecutorConfiguration?: LambdaExecutorConfiguration;
  readonly jobWorkerExecutorConfiguration?: JobWorkerExecutorConfiguration;
};

export const ExecutorConfiguration = Schema.Struct({
  lambdaExecutorConfiguration: Schema.optionalKey(LambdaExecutorConfiguration),
  jobWorkerExecutorConfiguration: Schema.optionalKey(
    JobWorkerExecutorConfiguration,
  ),
}).annotate({ identifier: "ExecutorConfiguration" });

export type ExecutorType = "JobWorker" | "Lambda";

export const ExecutorType = Schema.Literals(["JobWorker", "Lambda"]).annotate({
  identifier: "ExecutorType",
});

export type ActionTypeExecutor = {
  readonly configuration: ExecutorConfiguration;
  readonly type: ExecutorType;
  readonly policyStatementsTemplate?: string;
  readonly jobTimeout?: number;
};

export const ActionTypeExecutor = Schema.Struct({
  configuration: ExecutorConfiguration,
  type: ExecutorType,
  policyStatementsTemplate: Schema.optionalKey(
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
  jobTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
  ),
}).annotate({ identifier: "ActionTypeExecutor" });

export type ActionTypeIdentifier = {
  readonly category: ActionCategory;
  readonly owner: string;
  readonly provider: string;
  readonly version: string;
};

export const ActionTypeIdentifier = Schema.Struct({
  category: ActionCategory,
  owner: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^AWS|ThirdParty$", "u")).annotate({
      expected: "a string matching the RegExp ^AWS|ThirdParty$",
    }),
  ),
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
}).annotate({ identifier: "ActionTypeIdentifier" });

export type ActionTypeArtifactDetails = {
  readonly minimumCount: number;
  readonly maximumCount: number;
};

export const ActionTypeArtifactDetails = Schema.Struct({
  minimumCount: Schema.Number.annotate({ default: 0, format: "int32" })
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
  maximumCount: Schema.Number.annotate({ default: 0, format: "int32" })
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
}).annotate({ identifier: "ActionTypeArtifactDetails" });

export type ActionTypePermissions = {
  readonly allowedAccounts: globalThis.ReadonlyArray<string>;
};

export const ActionTypePermissions = Schema.Struct({
  allowedAccounts: Schema.Array(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}|\\*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}|\\*$",
      }),
    ),
  )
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
}).annotate({ identifier: "ActionTypePermissions" });

export type ActionTypeProperty = {
  readonly name: string;
  readonly optional: boolean;
  readonly key: boolean;
  readonly noEcho: boolean;
  readonly queryable?: boolean;
  readonly description?: string;
};

export const ActionTypeProperty = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  optional: Schema.Boolean.annotate({ default: false }),
  key: Schema.Boolean.annotate({ default: false }),
  noEcho: Schema.Boolean.annotate({ default: false }),
  queryable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ActionTypeProperty" });

export type ActionTypeUrls = {
  readonly configurationUrl?: string;
  readonly entityUrlTemplate?: string;
  readonly executionUrlTemplate?: string;
  readonly revisionUrlTemplate?: string;
};

export const ActionTypeUrls = Schema.Struct({
  configurationUrl: Schema.optionalKey(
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
  entityUrlTemplate: Schema.optionalKey(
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
  executionUrlTemplate: Schema.optionalKey(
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
  revisionUrlTemplate: Schema.optionalKey(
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
}).annotate({ identifier: "ActionTypeUrls" });

export type ActionTypeDeclaration = {
  readonly description?: string;
  readonly executor: ActionTypeExecutor;
  readonly id: ActionTypeIdentifier;
  readonly inputArtifactDetails: ActionTypeArtifactDetails;
  readonly outputArtifactDetails: ActionTypeArtifactDetails;
  readonly permissions?: ActionTypePermissions;
  readonly properties?: globalThis.ReadonlyArray<ActionTypeProperty>;
  readonly urls?: ActionTypeUrls;
};

export const ActionTypeDeclaration = Schema.Struct({
  description: Schema.optionalKey(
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
  executor: ActionTypeExecutor,
  id: ActionTypeIdentifier,
  inputArtifactDetails: ActionTypeArtifactDetails,
  outputArtifactDetails: ActionTypeArtifactDetails,
  permissions: Schema.optionalKey(ActionTypePermissions),
  properties: Schema.optionalKey(
    Schema.Array(ActionTypeProperty)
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
  urls: Schema.optionalKey(ActionTypeUrls),
}).annotate({ identifier: "ActionTypeDeclaration" });

export type ActionConfiguration = {
  readonly configuration?: ActionConfigurationMap;
};

export const ActionConfiguration = Schema.Struct({
  configuration: Schema.optionalKey(ActionConfigurationMap),
}).annotate({ identifier: "ActionConfiguration" });

export type StageContext = { readonly name?: string };

export const StageContext = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
}).annotate({ identifier: "StageContext" });

export type ActionContext = {
  readonly name?: string;
  readonly actionExecutionId?: string;
};

export const ActionContext = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  actionExecutionId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ActionContext" });

export type PipelineContext = {
  readonly pipelineName?: string;
  readonly stage?: StageContext;
  readonly action?: ActionContext;
  readonly pipelineArn?: string;
  readonly pipelineExecutionId?: string;
};

export const PipelineContext = Schema.Struct({
  pipelineName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  stage: Schema.optionalKey(StageContext),
  action: Schema.optionalKey(ActionContext),
  pipelineArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
      }),
    ),
  ),
  pipelineExecutionId: Schema.optionalKey(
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
}).annotate({ identifier: "PipelineContext" });

export type ArtifactLocationType = "S3";

export const ArtifactLocationType = Schema.Literal("S3").annotate({
  identifier: "ArtifactLocationType",
});

export type S3ArtifactLocation = {
  readonly bucketName: string;
  readonly objectKey: string;
};

export const S3ArtifactLocation = Schema.Struct({
  bucketName: Schema.String,
  objectKey: Schema.String,
}).annotate({ identifier: "S3ArtifactLocation" });

export type ArtifactLocation = {
  readonly type?: ArtifactLocationType;
  readonly s3Location?: S3ArtifactLocation;
};

export const ArtifactLocation = Schema.Struct({
  type: Schema.optionalKey(ArtifactLocationType),
  s3Location: Schema.optionalKey(S3ArtifactLocation),
}).annotate({ identifier: "ArtifactLocation" });

export type Artifact = {
  readonly name?: string;
  readonly revision?: string;
  readonly location?: ArtifactLocation;
};

export const Artifact = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  revision: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  location: Schema.optionalKey(ArtifactLocation),
}).annotate({ identifier: "Artifact" });

export type AWSSessionCredentials = {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken: string;
};

export const AWSSessionCredentials = Schema.Struct({
  accessKeyId: Schema.String.annotate({ format: "password" }),
  secretAccessKey: Schema.String.annotate({ format: "password" }),
  sessionToken: Schema.String.annotate({ format: "password" }),
}).annotate({ format: "password", identifier: "AWSSessionCredentials" });

export type JobData = {
  readonly actionTypeId?: ActionTypeId;
  readonly actionConfiguration?: ActionConfiguration;
  readonly pipelineContext?: PipelineContext;
  readonly inputArtifacts?: globalThis.ReadonlyArray<Artifact>;
  readonly outputArtifacts?: globalThis.ReadonlyArray<Artifact>;
  readonly artifactCredentials?: AWSSessionCredentials;
  readonly continuationToken?: string;
  readonly encryptionKey?: EncryptionKey;
};

export const JobData = Schema.Struct({
  actionTypeId: Schema.optionalKey(ActionTypeId),
  actionConfiguration: Schema.optionalKey(ActionConfiguration),
  pipelineContext: Schema.optionalKey(PipelineContext),
  inputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
  outputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
  artifactCredentials: Schema.optionalKey(AWSSessionCredentials),
  continuationToken: Schema.optionalKey(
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
  encryptionKey: Schema.optionalKey(EncryptionKey),
}).annotate({ identifier: "JobData" });

export type JobDetails = {
  readonly id?: string;
  readonly data?: JobData;
  readonly accountId?: string;
};

export const JobDetails = Schema.Struct({
  id: Schema.optionalKey(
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
  data: Schema.optionalKey(JobData),
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
}).annotate({ identifier: "JobDetails" });

export type PipelineMetadata = {
  readonly pipelineArn?: string;
  readonly created?: number;
  readonly updated?: number;
  readonly pollingDisabledAt?: number;
};

export const PipelineMetadata = Schema.Struct({
  pipelineArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updated: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  pollingDisabledAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PipelineMetadata" });

export type PipelineExecutionStatus =
  | "Cancelled"
  | "InProgress"
  | "Stopped"
  | "Stopping"
  | "Succeeded"
  | "Superseded"
  | "Failed";

export const PipelineExecutionStatus = Schema.Literals([
  "Cancelled",
  "InProgress",
  "Stopped",
  "Stopping",
  "Succeeded",
  "Superseded",
  "Failed",
]).annotate({ identifier: "PipelineExecutionStatus" });

export type ArtifactRevision = {
  readonly name?: string;
  readonly revisionId?: string;
  readonly revisionChangeIdentifier?: string;
  readonly revisionSummary?: string;
  readonly created?: number;
  readonly revisionUrl?: string;
};

export const ArtifactRevision = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  revisionChangeIdentifier: Schema.optionalKey(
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
  revisionSummary: Schema.optionalKey(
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
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  revisionUrl: Schema.optionalKey(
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
}).annotate({ identifier: "ArtifactRevision" });

export type ResolvedPipelineVariable = {
  readonly name?: string;
  readonly resolvedValue?: string;
};

export const ResolvedPipelineVariable = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  resolvedValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResolvedPipelineVariable" });

export type TriggerType =
  | "CreatePipeline"
  | "StartPipelineExecution"
  | "PollForSourceChanges"
  | "Webhook"
  | "CloudWatchEvent"
  | "PutActionRevision"
  | "WebhookV2"
  | "ManualRollback"
  | "AutomatedRollback";

export const TriggerType = Schema.Literals([
  "CreatePipeline",
  "StartPipelineExecution",
  "PollForSourceChanges",
  "Webhook",
  "CloudWatchEvent",
  "PutActionRevision",
  "WebhookV2",
  "ManualRollback",
  "AutomatedRollback",
]).annotate({ identifier: "TriggerType" });

export type ExecutionTrigger = {
  readonly triggerType?: TriggerType;
  readonly triggerDetail?: string;
};

export const ExecutionTrigger = Schema.Struct({
  triggerType: Schema.optionalKey(TriggerType),
  triggerDetail: Schema.optionalKey(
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
}).annotate({ identifier: "ExecutionTrigger" });

export type ExecutionType = "STANDARD" | "ROLLBACK";

export const ExecutionType = Schema.Literals(["STANDARD", "ROLLBACK"]).annotate(
  { identifier: "ExecutionType" },
);

export type PipelineRollbackMetadata = {
  readonly rollbackTargetPipelineExecutionId?: string;
};

export const PipelineRollbackMetadata = Schema.Struct({
  rollbackTargetPipelineExecutionId: Schema.optionalKey(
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
}).annotate({ identifier: "PipelineRollbackMetadata" });

export type PipelineExecution = {
  readonly pipelineName?: string;
  readonly pipelineVersion?: number;
  readonly pipelineExecutionId?: string;
  readonly status?: PipelineExecutionStatus;
  readonly statusSummary?: string;
  readonly artifactRevisions?: globalThis.ReadonlyArray<ArtifactRevision>;
  readonly variables?: globalThis.ReadonlyArray<ResolvedPipelineVariable>;
  readonly trigger?: ExecutionTrigger;
  readonly executionMode?: ExecutionMode;
  readonly executionType?: ExecutionType;
  readonly rollbackMetadata?: PipelineRollbackMetadata;
};

export const PipelineExecution = Schema.Struct({
  pipelineName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  pipelineVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  pipelineExecutionId: Schema.optionalKey(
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
  status: Schema.optionalKey(PipelineExecutionStatus),
  statusSummary: Schema.optionalKey(Schema.String),
  artifactRevisions: Schema.optionalKey(Schema.Array(ArtifactRevision)),
  variables: Schema.optionalKey(Schema.Array(ResolvedPipelineVariable)),
  trigger: Schema.optionalKey(ExecutionTrigger),
  executionMode: Schema.optionalKey(ExecutionMode),
  executionType: Schema.optionalKey(ExecutionType),
  rollbackMetadata: Schema.optionalKey(PipelineRollbackMetadata),
}).annotate({ identifier: "PipelineExecution" });

export type StageExecutionStatus =
  | "Cancelled"
  | "InProgress"
  | "Failed"
  | "Stopped"
  | "Stopping"
  | "Succeeded"
  | "Skipped";

export const StageExecutionStatus = Schema.Literals([
  "Cancelled",
  "InProgress",
  "Failed",
  "Stopped",
  "Stopping",
  "Succeeded",
  "Skipped",
]).annotate({ identifier: "StageExecutionStatus" });

export type StageExecution = {
  readonly pipelineExecutionId: string;
  readonly status: StageExecutionStatus;
  readonly type?: ExecutionType;
};

export const StageExecution = Schema.Struct({
  pipelineExecutionId: Schema.String.check(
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
  status: StageExecutionStatus,
  type: Schema.optionalKey(ExecutionType),
}).annotate({ identifier: "StageExecution" });

export type TransitionState = {
  readonly enabled?: boolean;
  readonly lastChangedBy?: string;
  readonly lastChangedAt?: number;
  readonly disabledReason?: string;
};

export const TransitionState = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  lastChangedBy: Schema.optionalKey(Schema.String),
  lastChangedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  disabledReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "TransitionState" });

export type ActionRevision = {
  readonly revisionId: string;
  readonly revisionChangeId: string;
  readonly created: number;
};

export const ActionRevision = Schema.Struct({
  revisionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1500).annotate({
      expected: "a string with at most 1500 code points",
    }),
  ),
  revisionChangeId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  created: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ActionRevision" });

export type ActionExecutionStatus =
  | "InProgress"
  | "Abandoned"
  | "Succeeded"
  | "Failed";

export const ActionExecutionStatus = Schema.Literals([
  "InProgress",
  "Abandoned",
  "Succeeded",
  "Failed",
]).annotate({ identifier: "ActionExecutionStatus" });

export type ErrorDetails = {
  readonly code?: string;
  readonly message?: string;
};

export const ErrorDetails = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ErrorDetails" });

export type ActionExecution = {
  readonly actionExecutionId?: string;
  readonly status?: ActionExecutionStatus;
  readonly summary?: string;
  readonly lastStatusChange?: number;
  readonly token?: string;
  readonly lastUpdatedBy?: string;
  readonly externalExecutionId?: string;
  readonly externalExecutionUrl?: string;
  readonly percentComplete?: number;
  readonly errorDetails?: ErrorDetails;
  readonly logStreamARN?: string;
};

export const ActionExecution = Schema.Struct({
  actionExecutionId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ActionExecutionStatus),
  summary: Schema.optionalKey(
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
  lastStatusChange: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  token: Schema.optionalKey(Schema.String),
  lastUpdatedBy: Schema.optionalKey(Schema.String),
  externalExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  externalExecutionUrl: Schema.optionalKey(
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
  percentComplete: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  errorDetails: Schema.optionalKey(ErrorDetails),
  logStreamARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ActionExecution" });

export type ActionState = {
  readonly actionName?: string;
  readonly currentRevision?: ActionRevision;
  readonly latestExecution?: ActionExecution;
  readonly entityUrl?: string;
  readonly revisionUrl?: string;
};

export const ActionState = Schema.Struct({
  actionName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  currentRevision: Schema.optionalKey(ActionRevision),
  latestExecution: Schema.optionalKey(ActionExecution),
  entityUrl: Schema.optionalKey(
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
  revisionUrl: Schema.optionalKey(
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
}).annotate({ identifier: "ActionState" });

export type ConditionExecutionStatus =
  | "InProgress"
  | "Failed"
  | "Errored"
  | "Succeeded"
  | "Cancelled"
  | "Abandoned"
  | "Overridden";

export const ConditionExecutionStatus = Schema.Literals([
  "InProgress",
  "Failed",
  "Errored",
  "Succeeded",
  "Cancelled",
  "Abandoned",
  "Overridden",
]).annotate({ identifier: "ConditionExecutionStatus" });

export type StageConditionsExecution = {
  readonly status?: ConditionExecutionStatus;
  readonly summary?: string;
};

export const StageConditionsExecution = Schema.Struct({
  status: Schema.optionalKey(ConditionExecutionStatus),
  summary: Schema.optionalKey(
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
}).annotate({ identifier: "StageConditionsExecution" });

export type ConditionExecution = {
  readonly status?: ConditionExecutionStatus;
  readonly summary?: string;
  readonly lastStatusChange?: number;
};

export const ConditionExecution = Schema.Struct({
  status: Schema.optionalKey(ConditionExecutionStatus),
  summary: Schema.optionalKey(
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
  lastStatusChange: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ConditionExecution" });

export type RuleRevision = {
  readonly revisionId: string;
  readonly revisionChangeId: string;
  readonly created: number;
};

export const RuleRevision = Schema.Struct({
  revisionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1500).annotate({
      expected: "a string with at most 1500 code points",
    }),
  ),
  revisionChangeId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  created: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "RuleRevision" });

export type RuleExecutionStatus =
  | "InProgress"
  | "Abandoned"
  | "Succeeded"
  | "Failed";

export const RuleExecutionStatus = Schema.Literals([
  "InProgress",
  "Abandoned",
  "Succeeded",
  "Failed",
]).annotate({ identifier: "RuleExecutionStatus" });

export type RuleExecution = {
  readonly ruleExecutionId?: string;
  readonly status?: RuleExecutionStatus;
  readonly summary?: string;
  readonly lastStatusChange?: number;
  readonly token?: string;
  readonly lastUpdatedBy?: string;
  readonly externalExecutionId?: string;
  readonly externalExecutionUrl?: string;
  readonly errorDetails?: ErrorDetails;
};

export const RuleExecution = Schema.Struct({
  ruleExecutionId: Schema.optionalKey(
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
  status: Schema.optionalKey(RuleExecutionStatus),
  summary: Schema.optionalKey(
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
  lastStatusChange: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  token: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-\\.]+$",
        }),
      ),
  ),
  lastUpdatedBy: Schema.optionalKey(Schema.String),
  externalExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  externalExecutionUrl: Schema.optionalKey(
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
  errorDetails: Schema.optionalKey(ErrorDetails),
}).annotate({ identifier: "RuleExecution" });

export type RuleState = {
  readonly ruleName?: string;
  readonly currentRevision?: RuleRevision;
  readonly latestExecution?: RuleExecution;
  readonly entityUrl?: string;
  readonly revisionUrl?: string;
};

export const RuleState = Schema.Struct({
  ruleName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  currentRevision: Schema.optionalKey(RuleRevision),
  latestExecution: Schema.optionalKey(RuleExecution),
  entityUrl: Schema.optionalKey(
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
  revisionUrl: Schema.optionalKey(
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
}).annotate({ identifier: "RuleState" });

export type ConditionState = {
  readonly latestExecution?: ConditionExecution;
  readonly ruleStates?: globalThis.ReadonlyArray<RuleState>;
};

export const ConditionState = Schema.Struct({
  latestExecution: Schema.optionalKey(ConditionExecution),
  ruleStates: Schema.optionalKey(Schema.Array(RuleState)),
}).annotate({ identifier: "ConditionState" });

export type StageConditionState = {
  readonly latestExecution?: StageConditionsExecution;
  readonly conditionStates?: globalThis.ReadonlyArray<ConditionState>;
};

export const StageConditionState = Schema.Struct({
  latestExecution: Schema.optionalKey(StageConditionsExecution),
  conditionStates: Schema.optionalKey(Schema.Array(ConditionState)),
}).annotate({ identifier: "StageConditionState" });

export type RetryTrigger = "AutomatedStageRetry" | "ManualStageRetry";

export const RetryTrigger = Schema.Literals([
  "AutomatedStageRetry",
  "ManualStageRetry",
]).annotate({ identifier: "RetryTrigger" });

export type RetryStageMetadata = {
  readonly autoStageRetryAttempt?: number;
  readonly manualStageRetryAttempt?: number;
  readonly latestRetryTrigger?: RetryTrigger;
};

export const RetryStageMetadata = Schema.Struct({
  autoStageRetryAttempt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  manualStageRetryAttempt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  latestRetryTrigger: Schema.optionalKey(RetryTrigger),
}).annotate({ identifier: "RetryStageMetadata" });

export type StageState = {
  readonly stageName?: string;
  readonly inboundExecution?: StageExecution;
  readonly inboundExecutions?: globalThis.ReadonlyArray<StageExecution>;
  readonly inboundTransitionState?: TransitionState;
  readonly actionStates?: globalThis.ReadonlyArray<ActionState>;
  readonly latestExecution?: StageExecution;
  readonly beforeEntryConditionState?: StageConditionState;
  readonly onSuccessConditionState?: StageConditionState;
  readonly onFailureConditionState?: StageConditionState;
  readonly retryStageMetadata?: RetryStageMetadata;
};

export const StageState = Schema.Struct({
  stageName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  inboundExecution: Schema.optionalKey(StageExecution),
  inboundExecutions: Schema.optionalKey(Schema.Array(StageExecution)),
  inboundTransitionState: Schema.optionalKey(TransitionState),
  actionStates: Schema.optionalKey(Schema.Array(ActionState)),
  latestExecution: Schema.optionalKey(StageExecution),
  beforeEntryConditionState: Schema.optionalKey(StageConditionState),
  onSuccessConditionState: Schema.optionalKey(StageConditionState),
  onFailureConditionState: Schema.optionalKey(StageConditionState),
  retryStageMetadata: Schema.optionalKey(RetryStageMetadata),
}).annotate({ identifier: "StageState" });

export type ThirdPartyJobData = {
  readonly actionTypeId?: ActionTypeId;
  readonly actionConfiguration?: ActionConfiguration;
  readonly pipelineContext?: PipelineContext;
  readonly inputArtifacts?: globalThis.ReadonlyArray<Artifact>;
  readonly outputArtifacts?: globalThis.ReadonlyArray<Artifact>;
  readonly artifactCredentials?: AWSSessionCredentials;
  readonly continuationToken?: string;
  readonly encryptionKey?: EncryptionKey;
};

export const ThirdPartyJobData = Schema.Struct({
  actionTypeId: Schema.optionalKey(ActionTypeId),
  actionConfiguration: Schema.optionalKey(ActionConfiguration),
  pipelineContext: Schema.optionalKey(PipelineContext),
  inputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
  outputArtifacts: Schema.optionalKey(Schema.Array(Artifact)),
  artifactCredentials: Schema.optionalKey(AWSSessionCredentials),
  continuationToken: Schema.optionalKey(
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
  encryptionKey: Schema.optionalKey(EncryptionKey),
}).annotate({ identifier: "ThirdPartyJobData" });

export type ThirdPartyJobDetails = {
  readonly id?: string;
  readonly data?: ThirdPartyJobData;
  readonly nonce?: string;
};

export const ThirdPartyJobDetails = Schema.Struct({
  id: Schema.optionalKey(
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
  data: Schema.optionalKey(ThirdPartyJobData),
  nonce: Schema.optionalKey(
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
}).annotate({ identifier: "ThirdPartyJobDetails" });

export type StartTimeRange = "Latest" | "All";

export const StartTimeRange = Schema.Literals(["Latest", "All"]).annotate({
  identifier: "StartTimeRange",
});

export type LatestInPipelineExecutionFilter = {
  readonly pipelineExecutionId: string;
  readonly startTimeRange: StartTimeRange;
};

export const LatestInPipelineExecutionFilter = Schema.Struct({
  pipelineExecutionId: Schema.String.check(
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
  startTimeRange: StartTimeRange,
}).annotate({ identifier: "LatestInPipelineExecutionFilter" });

export type ActionExecutionFilter = {
  readonly pipelineExecutionId?: string;
  readonly latestInPipelineExecution?: LatestInPipelineExecutionFilter;
};

export const ActionExecutionFilter = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
  latestInPipelineExecution: Schema.optionalKey(
    LatestInPipelineExecutionFilter,
  ),
}).annotate({ identifier: "ActionExecutionFilter" });

export type ResolvedActionConfigurationMap = { readonly [x: string]: string };

export const ResolvedActionConfigurationMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResolvedActionConfigurationMap",
  }),
);

export type S3Location = { readonly bucket?: string; readonly key?: string };

export const S3Location = Schema.Struct({
  bucket: Schema.optionalKey(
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
  key: Schema.optionalKey(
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
}).annotate({ identifier: "S3Location" });

export type ArtifactDetail = {
  readonly name?: string;
  readonly s3location?: S3Location;
};

export const ArtifactDetail = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  s3location: Schema.optionalKey(S3Location),
}).annotate({ identifier: "ArtifactDetail" });

export type ActionExecutionInput = {
  readonly actionTypeId?: ActionTypeId;
  readonly configuration?: ActionConfigurationMap;
  readonly resolvedConfiguration?: ResolvedActionConfigurationMap;
  readonly roleArn?: string;
  readonly region?: string;
  readonly inputArtifacts?: globalThis.ReadonlyArray<ArtifactDetail>;
  readonly namespace?: string;
};

export const ActionExecutionInput = Schema.Struct({
  actionTypeId: Schema.optionalKey(ActionTypeId),
  configuration: Schema.optionalKey(ActionConfigurationMap),
  resolvedConfiguration: Schema.optionalKey(ResolvedActionConfigurationMap),
  roleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
        }),
      ),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  inputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
  namespace: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9@\\-_]+$",
        }),
      ),
  ),
}).annotate({ identifier: "ActionExecutionInput" });

export type ActionExecutionResult = {
  readonly externalExecutionId?: string;
  readonly externalExecutionSummary?: string;
  readonly externalExecutionUrl?: string;
  readonly errorDetails?: ErrorDetails;
  readonly logStreamARN?: string;
};

export const ActionExecutionResult = Schema.Struct({
  externalExecutionId: Schema.optionalKey(Schema.String),
  externalExecutionSummary: Schema.optionalKey(Schema.String),
  externalExecutionUrl: Schema.optionalKey(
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
  errorDetails: Schema.optionalKey(ErrorDetails),
  logStreamARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(250).annotate({
        expected: "a string with at most 250 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ActionExecutionResult" });

export type OutputVariablesMap = { readonly [x: string]: string };

export const OutputVariablesMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9@\\-_]+$",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "OutputVariablesMap",
  }),
);

export type ActionExecutionOutput = {
  readonly outputArtifacts?: globalThis.ReadonlyArray<ArtifactDetail>;
  readonly executionResult?: ActionExecutionResult;
  readonly outputVariables?: OutputVariablesMap;
};

export const ActionExecutionOutput = Schema.Struct({
  outputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
  executionResult: Schema.optionalKey(ActionExecutionResult),
  outputVariables: Schema.optionalKey(OutputVariablesMap),
}).annotate({ identifier: "ActionExecutionOutput" });

export type ActionExecutionDetail = {
  readonly pipelineExecutionId?: string;
  readonly actionExecutionId?: string;
  readonly pipelineVersion?: number;
  readonly stageName?: string;
  readonly actionName?: string;
  readonly startTime?: number;
  readonly lastUpdateTime?: number;
  readonly updatedBy?: string;
  readonly status?: ActionExecutionStatus;
  readonly input?: ActionExecutionInput;
  readonly output?: ActionExecutionOutput;
};

export const ActionExecutionDetail = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
  actionExecutionId: Schema.optionalKey(Schema.String),
  pipelineVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  stageName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  actionName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedBy: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ActionExecutionStatus),
  input: Schema.optionalKey(ActionExecutionInput),
  output: Schema.optionalKey(ActionExecutionOutput),
}).annotate({ identifier: "ActionExecutionDetail" });

export type TargetFilterName = "TARGET_STATUS";

export const TargetFilterName = Schema.Literal("TARGET_STATUS").annotate({
  identifier: "TargetFilterName",
});

export type TargetFilter = {
  readonly name?: TargetFilterName;
  readonly values?: globalThis.ReadonlyArray<string>;
};

export const TargetFilter = Schema.Struct({
  name: Schema.optionalKey(TargetFilterName),
  values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "TargetFilter" });

export type DeployTargetEventContext = {
  readonly ssmCommandId?: string;
  readonly message?: string;
};

export const DeployTargetEventContext = Schema.Struct({
  ssmCommandId: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DeployTargetEventContext" });

export type DeployTargetEvent = {
  readonly name?: string;
  readonly status?: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly context?: DeployTargetEventContext;
};

export const DeployTargetEvent = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  context: Schema.optionalKey(DeployTargetEventContext),
}).annotate({ identifier: "DeployTargetEvent" });

export type DeployActionExecutionTarget = {
  readonly targetId?: string;
  readonly targetType?: string;
  readonly status?: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly events?: globalThis.ReadonlyArray<DeployTargetEvent>;
};

export const DeployActionExecutionTarget = Schema.Struct({
  targetId: Schema.optionalKey(Schema.String),
  targetType: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  events: Schema.optionalKey(Schema.Array(DeployTargetEvent)),
}).annotate({ identifier: "DeployActionExecutionTarget" });

export type SucceededInStageFilter = { readonly stageName?: string };

export const SucceededInStageFilter = Schema.Struct({
  stageName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
}).annotate({ identifier: "SucceededInStageFilter" });

export type PipelineExecutionFilter = {
  readonly succeededInStage?: SucceededInStageFilter;
};

export const PipelineExecutionFilter = Schema.Struct({
  succeededInStage: Schema.optionalKey(SucceededInStageFilter),
}).annotate({ identifier: "PipelineExecutionFilter" });

export type SourceRevision = {
  readonly actionName: string;
  readonly revisionId?: string;
  readonly revisionSummary?: string;
  readonly revisionUrl?: string;
};

export const SourceRevision = Schema.Struct({
  actionName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  revisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  revisionSummary: Schema.optionalKey(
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
  revisionUrl: Schema.optionalKey(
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
}).annotate({ identifier: "SourceRevision" });

export type StopExecutionTrigger = { readonly reason?: string };

export const StopExecutionTrigger = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    ),
  ),
}).annotate({ identifier: "StopExecutionTrigger" });

export type PipelineExecutionSummary = {
  readonly pipelineExecutionId?: string;
  readonly status?: PipelineExecutionStatus;
  readonly statusSummary?: string;
  readonly startTime?: number;
  readonly lastUpdateTime?: number;
  readonly sourceRevisions?: globalThis.ReadonlyArray<SourceRevision>;
  readonly trigger?: ExecutionTrigger;
  readonly stopTrigger?: StopExecutionTrigger;
  readonly executionMode?: ExecutionMode;
  readonly executionType?: ExecutionType;
  readonly rollbackMetadata?: PipelineRollbackMetadata;
};

export const PipelineExecutionSummary = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
  status: Schema.optionalKey(PipelineExecutionStatus),
  statusSummary: Schema.optionalKey(Schema.String),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  sourceRevisions: Schema.optionalKey(Schema.Array(SourceRevision)),
  trigger: Schema.optionalKey(ExecutionTrigger),
  stopTrigger: Schema.optionalKey(StopExecutionTrigger),
  executionMode: Schema.optionalKey(ExecutionMode),
  executionType: Schema.optionalKey(ExecutionType),
  rollbackMetadata: Schema.optionalKey(PipelineRollbackMetadata),
}).annotate({ identifier: "PipelineExecutionSummary" });

export type PipelineSummary = {
  readonly name?: string;
  readonly version?: number;
  readonly pipelineType?: PipelineType;
  readonly executionMode?: ExecutionMode;
  readonly created?: number;
  readonly updated?: number;
};

export const PipelineSummary = Schema.Struct({
  name: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  version: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  pipelineType: Schema.optionalKey(PipelineType),
  executionMode: Schema.optionalKey(ExecutionMode),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updated: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PipelineSummary" });

export type RuleExecutionFilter = {
  readonly pipelineExecutionId?: string;
  readonly latestInPipelineExecution?: LatestInPipelineExecutionFilter;
};

export const RuleExecutionFilter = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
  latestInPipelineExecution: Schema.optionalKey(
    LatestInPipelineExecutionFilter,
  ),
}).annotate({ identifier: "RuleExecutionFilter" });

export type ResolvedRuleConfigurationMap = { readonly [x: string]: string };

export const ResolvedRuleConfigurationMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResolvedRuleConfigurationMap",
  }),
);

export type RuleExecutionInput = {
  readonly ruleTypeId?: RuleTypeId;
  readonly configuration?: RuleConfigurationMap;
  readonly resolvedConfiguration?: ResolvedRuleConfigurationMap;
  readonly roleArn?: string;
  readonly region?: string;
  readonly inputArtifacts?: globalThis.ReadonlyArray<ArtifactDetail>;
};

export const RuleExecutionInput = Schema.Struct({
  ruleTypeId: Schema.optionalKey(RuleTypeId),
  configuration: Schema.optionalKey(RuleConfigurationMap),
  resolvedConfiguration: Schema.optionalKey(ResolvedRuleConfigurationMap),
  roleArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/",
        }),
      ),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
  inputArtifacts: Schema.optionalKey(Schema.Array(ArtifactDetail)),
}).annotate({ identifier: "RuleExecutionInput" });

export type RuleExecutionResult = {
  readonly externalExecutionId?: string;
  readonly externalExecutionSummary?: string;
  readonly externalExecutionUrl?: string;
  readonly errorDetails?: ErrorDetails;
};

export const RuleExecutionResult = Schema.Struct({
  externalExecutionId: Schema.optionalKey(Schema.String),
  externalExecutionSummary: Schema.optionalKey(Schema.String),
  externalExecutionUrl: Schema.optionalKey(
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
  errorDetails: Schema.optionalKey(ErrorDetails),
}).annotate({ identifier: "RuleExecutionResult" });

export type RuleExecutionOutput = {
  readonly executionResult?: RuleExecutionResult;
};

export const RuleExecutionOutput = Schema.Struct({
  executionResult: Schema.optionalKey(RuleExecutionResult),
}).annotate({ identifier: "RuleExecutionOutput" });

export type RuleExecutionDetail = {
  readonly pipelineExecutionId?: string;
  readonly ruleExecutionId?: string;
  readonly pipelineVersion?: number;
  readonly stageName?: string;
  readonly ruleName?: string;
  readonly startTime?: number;
  readonly lastUpdateTime?: number;
  readonly updatedBy?: string;
  readonly status?: RuleExecutionStatus;
  readonly input?: RuleExecutionInput;
  readonly output?: RuleExecutionOutput;
};

export const RuleExecutionDetail = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
  ruleExecutionId: Schema.optionalKey(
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
  pipelineVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  stageName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  ruleName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updatedBy: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(RuleExecutionStatus),
  input: Schema.optionalKey(RuleExecutionInput),
  output: Schema.optionalKey(RuleExecutionOutput),
}).annotate({ identifier: "RuleExecutionDetail" });

export type RuleTypeSettings = {
  readonly thirdPartyConfigurationUrl?: string;
  readonly entityUrlTemplate?: string;
  readonly executionUrlTemplate?: string;
  readonly revisionUrlTemplate?: string;
};

export const RuleTypeSettings = Schema.Struct({
  thirdPartyConfigurationUrl: Schema.optionalKey(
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
  entityUrlTemplate: Schema.optionalKey(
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
  executionUrlTemplate: Schema.optionalKey(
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
  revisionUrlTemplate: Schema.optionalKey(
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
}).annotate({ identifier: "RuleTypeSettings" });

export type RuleConfigurationPropertyType = "String" | "Number" | "Boolean";

export const RuleConfigurationPropertyType = Schema.Literals([
  "String",
  "Number",
  "Boolean",
]).annotate({ identifier: "RuleConfigurationPropertyType" });

export type RuleConfigurationProperty = {
  readonly name: string;
  readonly required: boolean;
  readonly key: boolean;
  readonly secret: boolean;
  readonly queryable?: boolean;
  readonly description?: string;
  readonly type?: RuleConfigurationPropertyType;
};

export const RuleConfigurationProperty = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  required: Schema.Boolean.annotate({ default: false }),
  key: Schema.Boolean.annotate({ default: false }),
  secret: Schema.Boolean.annotate({ default: false }),
  queryable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(160).annotate({
        expected: "a string with at most 160 code points",
      }),
    ),
  ),
  type: Schema.optionalKey(RuleConfigurationPropertyType),
}).annotate({ identifier: "RuleConfigurationProperty" });

export type RuleType = {
  readonly id: RuleTypeId;
  readonly settings?: RuleTypeSettings;
  readonly ruleConfigurationProperties?: globalThis.ReadonlyArray<RuleConfigurationProperty>;
  readonly inputArtifactDetails: ArtifactDetails;
};

export const RuleType = Schema.Struct({
  id: RuleTypeId,
  settings: Schema.optionalKey(RuleTypeSettings),
  ruleConfigurationProperties: Schema.optionalKey(
    Schema.Array(RuleConfigurationProperty)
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
  inputArtifactDetails: ArtifactDetails,
}).annotate({ identifier: "RuleType" });

export type WebhookFilterRule = {
  readonly jsonPath: string;
  readonly matchEquals?: string;
};

export const WebhookFilterRule = Schema.Struct({
  jsonPath: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(150).annotate({
      expected: "a string with at most 150 code points",
    }),
  ),
  matchEquals: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
  ),
}).annotate({ identifier: "WebhookFilterRule" });

export type WebhookAuthenticationType =
  | "GITHUB_HMAC"
  | "IP"
  | "UNAUTHENTICATED";

export const WebhookAuthenticationType = Schema.Literals([
  "GITHUB_HMAC",
  "IP",
  "UNAUTHENTICATED",
]).annotate({ identifier: "WebhookAuthenticationType" });

export type WebhookAuthConfiguration = {
  readonly AllowedIPRange?: string;
  readonly SecretToken?: string;
};

export const WebhookAuthConfiguration = Schema.Struct({
  AllowedIPRange: Schema.optionalKey(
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
  SecretToken: Schema.optionalKey(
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
}).annotate({ identifier: "WebhookAuthConfiguration" });

export type WebhookDefinition = {
  readonly name: string;
  readonly targetPipeline: string;
  readonly targetAction: string;
  readonly filters: globalThis.ReadonlyArray<WebhookFilterRule>;
  readonly authentication: WebhookAuthenticationType;
  readonly authenticationConfiguration: WebhookAuthConfiguration;
};

export const WebhookDefinition = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  targetPipeline: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  targetAction: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  filters: Schema.Array(WebhookFilterRule)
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
  authentication: WebhookAuthenticationType,
  authenticationConfiguration: WebhookAuthConfiguration,
}).annotate({ identifier: "WebhookDefinition" });

export type ListWebhookItem = {
  readonly definition: WebhookDefinition;
  readonly url: string;
  readonly errorMessage?: string;
  readonly errorCode?: string;
  readonly lastTriggered?: number;
  readonly arn?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListWebhookItem = Schema.Struct({
  definition: WebhookDefinition,
  url: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  errorMessage: Schema.optionalKey(Schema.String),
  errorCode: Schema.optionalKey(Schema.String),
  lastTriggered: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  arn: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "ListWebhookItem" });

export type ConditionType = "BEFORE_ENTRY" | "ON_SUCCESS";

export const ConditionType = Schema.Literals([
  "BEFORE_ENTRY",
  "ON_SUCCESS",
]).annotate({ identifier: "ConditionType" });

export type QueryParamMap = { readonly [x: string]: string };

export const QueryParamMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$" },
      ),
    ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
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
      identifier: "QueryParamMap",
    }),
  );

export type Job = {
  readonly id?: string;
  readonly data?: JobData;
  readonly nonce?: string;
  readonly accountId?: string;
};

export const Job = Schema.Struct({
  id: Schema.optionalKey(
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
  data: Schema.optionalKey(JobData),
  nonce: Schema.optionalKey(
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
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
}).annotate({ identifier: "Job" });

export type ThirdPartyJob = {
  readonly clientId?: string;
  readonly jobId?: string;
};

export const ThirdPartyJob = Schema.Struct({
  clientId: Schema.optionalKey(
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
  jobId: Schema.optionalKey(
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
}).annotate({ identifier: "ThirdPartyJob" });

export type ApprovalStatus = "Approved" | "Rejected";

export const ApprovalStatus = Schema.Literals([
  "Approved",
  "Rejected",
]).annotate({ identifier: "ApprovalStatus" });

export type ApprovalResult = {
  readonly summary: string;
  readonly status: ApprovalStatus;
};

export const ApprovalResult = Schema.Struct({
  summary: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  status: ApprovalStatus,
}).annotate({ identifier: "ApprovalResult" });

export type FailureType =
  | "JobFailed"
  | "ConfigurationError"
  | "PermissionError"
  | "RevisionOutOfSync"
  | "RevisionUnavailable"
  | "SystemUnavailable";

export const FailureType = Schema.Literals([
  "JobFailed",
  "ConfigurationError",
  "PermissionError",
  "RevisionOutOfSync",
  "RevisionUnavailable",
  "SystemUnavailable",
]).annotate({ identifier: "FailureType" });

export type FailureDetails = {
  readonly type: FailureType;
  readonly message: string;
  readonly externalExecutionId?: string;
};

export const FailureDetails = Schema.Struct({
  type: FailureType,
  message: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
  externalExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FailureDetails" });

export type CurrentRevision = {
  readonly revision: string;
  readonly changeIdentifier: string;
  readonly created?: number;
  readonly revisionSummary?: string;
};

export const CurrentRevision = Schema.Struct({
  revision: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1500).annotate({
      expected: "a string with at most 1500 code points",
    }),
  ),
  changeIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  revisionSummary: Schema.optionalKey(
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
}).annotate({ identifier: "CurrentRevision" });

export type ExecutionDetails = {
  readonly summary?: string;
  readonly externalExecutionId?: string;
  readonly percentComplete?: number;
};

export const ExecutionDetails = Schema.Struct({
  summary: Schema.optionalKey(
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
  externalExecutionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1500).annotate({
        expected: "a string with at most 1500 code points",
      }),
    ),
  ),
  percentComplete: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "ExecutionDetails" });

export type PipelineVariable = {
  readonly name: string;
  readonly value: string;
};

export const PipelineVariable = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9@\\-_]+$",
      }),
    ),
  value: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
}).annotate({ identifier: "PipelineVariable" });

export type SourceRevisionType =
  | "COMMIT_ID"
  | "IMAGE_DIGEST"
  | "S3_OBJECT_VERSION_ID"
  | "S3_OBJECT_KEY";

export const SourceRevisionType = Schema.Literals([
  "COMMIT_ID",
  "IMAGE_DIGEST",
  "S3_OBJECT_VERSION_ID",
  "S3_OBJECT_KEY",
]).annotate({ identifier: "SourceRevisionType" });

export type SourceRevisionOverride = {
  readonly actionName: string;
  readonly revisionType: SourceRevisionType;
  readonly revisionValue: string;
};

export const SourceRevisionOverride = Schema.Struct({
  actionName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  revisionType: SourceRevisionType,
  revisionValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1500).annotate({
      expected: "a string with at most 1500 code points",
    }),
  ),
}).annotate({ identifier: "SourceRevisionOverride" });

export type AcknowledgeJobInput = {
  readonly jobId: string;
  readonly nonce: string;
};

export const AcknowledgeJobInput = Schema.Struct({
  jobId: Schema.String.check(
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
  nonce: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
});

export type AcknowledgeJobOutput = { readonly status?: JobStatus };

export const AcknowledgeJobOutput = Schema.Struct({
  status: Schema.optionalKey(JobStatus),
});

export type InvalidNonceException = { readonly message?: string };

export const InvalidNonceException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type JobNotFoundException = { readonly message?: string };

export const JobNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type AcknowledgeThirdPartyJobInput = {
  readonly jobId: string;
  readonly nonce: string;
  readonly clientToken: string;
};

export const AcknowledgeThirdPartyJobInput = Schema.Struct({
  jobId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  nonce: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
  clientToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type AcknowledgeThirdPartyJobOutput = { readonly status?: JobStatus };

export const AcknowledgeThirdPartyJobOutput = Schema.Struct({
  status: Schema.optionalKey(JobStatus),
});

export type InvalidClientTokenException = { readonly message?: string };

export const InvalidClientTokenException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type CreateCustomActionTypeInput = {
  readonly category: ActionCategory;
  readonly provider: string;
  readonly version: string;
  readonly settings?: ActionTypeSettings;
  readonly configurationProperties?: globalThis.ReadonlyArray<ActionConfigurationProperty>;
  readonly inputArtifactDetails: ArtifactDetails;
  readonly outputArtifactDetails: ArtifactDetails;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCustomActionTypeInput = Schema.Struct({
  category: ActionCategory,
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  settings: Schema.optionalKey(ActionTypeSettings),
  configurationProperties: Schema.optionalKey(
    Schema.Array(ActionConfigurationProperty)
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
  inputArtifactDetails: ArtifactDetails,
  outputArtifactDetails: ArtifactDetails,
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateCustomActionTypeOutput = {
  readonly actionType: ActionType;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateCustomActionTypeOutput = Schema.Struct({
  actionType: ActionType,
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidTagsException = { readonly message?: string };

export const InvalidTagsException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type TooManyTagsException = { readonly message?: string };

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type CreatePipelineInput = {
  readonly pipeline: PipelineDeclaration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePipelineInput = Schema.Struct({
  pipeline: PipelineDeclaration,
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreatePipelineOutput = {
  readonly pipeline?: PipelineDeclaration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePipelineOutput = Schema.Struct({
  pipeline: Schema.optionalKey(PipelineDeclaration),
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type InvalidActionDeclarationException = { readonly message?: string };

export const InvalidActionDeclarationException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidBlockerDeclarationException = { readonly message?: string };

export const InvalidBlockerDeclarationException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidStageDeclarationException = { readonly message?: string };

export const InvalidStageDeclarationException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidStructureException = { readonly message?: string };

export const InvalidStructureException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PipelineNameInUseException = { readonly message?: string };

export const PipelineNameInUseException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type DeleteCustomActionTypeInput = {
  readonly category: ActionCategory;
  readonly provider: string;
  readonly version: string;
};

export const DeleteCustomActionTypeInput = Schema.Struct({
  category: ActionCategory,
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
});

export type DeletePipelineInput = { readonly name: string };

export const DeletePipelineInput = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
});

export type DeleteWebhookInput = { readonly name: string };

export const DeleteWebhookInput = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
});

export type DeregisterWebhookWithThirdPartyInput = {
  readonly webhookName?: string;
};

export const DeregisterWebhookWithThirdPartyInput = Schema.Struct({
  webhookName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
});

export type WebhookNotFoundException = { readonly [x: string]: Schema.Json };

export const WebhookNotFoundException = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DisableStageTransitionInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly transitionType: StageTransitionType;
  readonly reason: string;
};

export const DisableStageTransitionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  transitionType: StageTransitionType,
  reason: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9!@ \\(\\)\\.\\*\\?\\-]+$",
      }),
    ),
});

export type PipelineNotFoundException = { readonly message?: string };

export const PipelineNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type StageNotFoundException = { readonly message?: string };

export const StageNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type EnableStageTransitionInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly transitionType: StageTransitionType;
};

export const EnableStageTransitionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  transitionType: StageTransitionType,
});

export type GetActionTypeInput = {
  readonly category: ActionCategory;
  readonly owner: string;
  readonly provider: string;
  readonly version: string;
};

export const GetActionTypeInput = Schema.Struct({
  category: ActionCategory,
  owner: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^AWS|ThirdParty$", "u")).annotate({
      expected: "a string matching the RegExp ^AWS|ThirdParty$",
    }),
  ),
  provider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(35).annotate({
        expected: "a string with at most 35 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
  version: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[0-9A-Za-z_-]+$" },
      ),
    ),
});

export type GetActionTypeOutput = {
  readonly actionType?: ActionTypeDeclaration;
};

export const GetActionTypeOutput = Schema.Struct({
  actionType: Schema.optionalKey(ActionTypeDeclaration),
});

export type ActionTypeNotFoundException = { readonly message?: string };

export const ActionTypeNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type GetJobDetailsInput = { readonly jobId: string };

export const GetJobDetailsInput = Schema.Struct({
  jobId: Schema.String.check(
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

export type GetJobDetailsOutput = { readonly jobDetails?: JobDetails };

export const GetJobDetailsOutput = Schema.Struct({
  jobDetails: Schema.optionalKey(JobDetails),
});

export type GetPipelineInput = {
  readonly name: string;
  readonly version?: number;
};

export const GetPipelineInput = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  version: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type GetPipelineOutput = {
  readonly pipeline?: PipelineDeclaration;
  readonly metadata?: PipelineMetadata;
};

export const GetPipelineOutput = Schema.Struct({
  pipeline: Schema.optionalKey(PipelineDeclaration),
  metadata: Schema.optionalKey(PipelineMetadata),
});

export type PipelineVersionNotFoundException = { readonly message?: string };

export const PipelineVersionNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type GetPipelineExecutionInput = {
  readonly pipelineName: string;
  readonly pipelineExecutionId: string;
};

export const GetPipelineExecutionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  pipelineExecutionId: Schema.String.check(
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

export type GetPipelineExecutionOutput = {
  readonly pipelineExecution?: PipelineExecution;
};

export const GetPipelineExecutionOutput = Schema.Struct({
  pipelineExecution: Schema.optionalKey(PipelineExecution),
});

export type PipelineExecutionNotFoundException = { readonly message?: string };

export const PipelineExecutionNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type GetPipelineStateInput = { readonly name: string };

export const GetPipelineStateInput = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
});

export type GetPipelineStateOutput = {
  readonly pipelineName?: string;
  readonly pipelineVersion?: number;
  readonly stageStates?: globalThis.ReadonlyArray<StageState>;
  readonly created?: number;
  readonly updated?: number;
};

export const GetPipelineStateOutput = Schema.Struct({
  pipelineName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  pipelineVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  stageStates: Schema.optionalKey(Schema.Array(StageState)),
  created: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  updated: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetThirdPartyJobDetailsInput = {
  readonly jobId: string;
  readonly clientToken: string;
};

export const GetThirdPartyJobDetailsInput = Schema.Struct({
  jobId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  clientToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type GetThirdPartyJobDetailsOutput = {
  readonly jobDetails?: ThirdPartyJobDetails;
};

export const GetThirdPartyJobDetailsOutput = Schema.Struct({
  jobDetails: Schema.optionalKey(ThirdPartyJobDetails),
});

export type InvalidJobException = { readonly message?: string };

export const InvalidJobException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListActionExecutionsInput = {
  readonly pipelineName: string;
  readonly filter?: ActionExecutionFilter;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListActionExecutionsInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  filter: Schema.optionalKey(ActionExecutionFilter),
  maxResults: Schema.optionalKey(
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
  nextToken: Schema.optionalKey(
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
});

export type ListActionExecutionsOutput = {
  readonly actionExecutionDetails?: globalThis.ReadonlyArray<ActionExecutionDetail>;
  readonly nextToken?: string;
};

export const ListActionExecutionsOutput = Schema.Struct({
  actionExecutionDetails: Schema.optionalKey(
    Schema.Array(ActionExecutionDetail),
  ),
  nextToken: Schema.optionalKey(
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
});

export type InvalidNextTokenException = { readonly message?: string };

export const InvalidNextTokenException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListActionTypesInput = {
  readonly actionOwnerFilter?: ActionOwner;
  readonly nextToken?: string;
  readonly regionFilter?: string;
};

export const ListActionTypesInput = Schema.Struct({
  actionOwnerFilter: Schema.optionalKey(ActionOwner),
  nextToken: Schema.optionalKey(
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
  regionFilter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
});

export type ListActionTypesOutput = {
  readonly actionTypes: globalThis.ReadonlyArray<ActionType>;
  readonly nextToken?: string;
};

export const ListActionTypesOutput = Schema.Struct({
  actionTypes: Schema.Array(ActionType),
  nextToken: Schema.optionalKey(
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
});

export type ListDeployActionExecutionTargetsInput = {
  readonly pipelineName?: string;
  readonly actionExecutionId: string;
  readonly filters?: globalThis.ReadonlyArray<TargetFilter>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListDeployActionExecutionTargetsInput = Schema.Struct({
  pipelineName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
  actionExecutionId: Schema.String,
  filters: Schema.optionalKey(Schema.Array(TargetFilter)),
  maxResults: Schema.optionalKey(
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
  nextToken: Schema.optionalKey(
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
});

export type ListDeployActionExecutionTargetsOutput = {
  readonly targets?: globalThis.ReadonlyArray<DeployActionExecutionTarget>;
  readonly nextToken?: string;
};

export const ListDeployActionExecutionTargetsOutput = Schema.Struct({
  targets: Schema.optionalKey(Schema.Array(DeployActionExecutionTarget)),
  nextToken: Schema.optionalKey(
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
});

export type ActionExecutionNotFoundException = { readonly message?: string };

export const ActionExecutionNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListPipelineExecutionsInput = {
  readonly pipelineName: string;
  readonly maxResults?: number;
  readonly filter?: PipelineExecutionFilter;
  readonly nextToken?: string;
};

export const ListPipelineExecutionsInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  maxResults: Schema.optionalKey(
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
  filter: Schema.optionalKey(PipelineExecutionFilter),
  nextToken: Schema.optionalKey(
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
});

export type ListPipelineExecutionsOutput = {
  readonly pipelineExecutionSummaries?: globalThis.ReadonlyArray<PipelineExecutionSummary>;
  readonly nextToken?: string;
};

export const ListPipelineExecutionsOutput = Schema.Struct({
  pipelineExecutionSummaries: Schema.optionalKey(
    Schema.Array(PipelineExecutionSummary),
  ),
  nextToken: Schema.optionalKey(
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
});

export type ListPipelinesInput = {
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListPipelinesInput = Schema.Struct({
  nextToken: Schema.optionalKey(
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
  maxResults: Schema.optionalKey(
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

export type ListPipelinesOutput = {
  readonly pipelines?: globalThis.ReadonlyArray<PipelineSummary>;
  readonly nextToken?: string;
};

export const ListPipelinesOutput = Schema.Struct({
  pipelines: Schema.optionalKey(Schema.Array(PipelineSummary)),
  nextToken: Schema.optionalKey(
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
});

export type ListRuleExecutionsInput = {
  readonly pipelineName: string;
  readonly filter?: RuleExecutionFilter;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListRuleExecutionsInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  filter: Schema.optionalKey(RuleExecutionFilter),
  maxResults: Schema.optionalKey(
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
  nextToken: Schema.optionalKey(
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
});

export type ListRuleExecutionsOutput = {
  readonly ruleExecutionDetails?: globalThis.ReadonlyArray<RuleExecutionDetail>;
  readonly nextToken?: string;
};

export const ListRuleExecutionsOutput = Schema.Struct({
  ruleExecutionDetails: Schema.optionalKey(Schema.Array(RuleExecutionDetail)),
  nextToken: Schema.optionalKey(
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
});

export type ListRuleTypesInput = {
  readonly ruleOwnerFilter?: RuleOwner;
  readonly regionFilter?: string;
};

export const ListRuleTypesInput = Schema.Struct({
  ruleOwnerFilter: Schema.optionalKey(RuleOwner),
  regionFilter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
});

export type ListRuleTypesOutput = {
  readonly ruleTypes: globalThis.ReadonlyArray<RuleType>;
};

export const ListRuleTypesOutput = Schema.Struct({
  ruleTypes: Schema.Array(RuleType),
});

export type ListTagsForResourceInput = {
  readonly resourceArn: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListTagsForResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
    }),
  ),
  nextToken: Schema.optionalKey(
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
  maxResults: Schema.optionalKey(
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
});

export type ListTagsForResourceOutput = {
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly nextToken?: string;
};

export const ListTagsForResourceOutput = Schema.Struct({
  tags: Schema.optionalKey(Schema.Array(Tag)),
  nextToken: Schema.optionalKey(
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
});

export type InvalidArnException = { readonly message?: string };

export const InvalidArnException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ListWebhooksInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListWebhooksInput = Schema.Struct({
  NextToken: Schema.optionalKey(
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
});

export type ListWebhooksOutput = {
  readonly webhooks?: globalThis.ReadonlyArray<ListWebhookItem>;
  readonly NextToken?: string;
};

export const ListWebhooksOutput = Schema.Struct({
  webhooks: Schema.optionalKey(Schema.Array(ListWebhookItem)),
  NextToken: Schema.optionalKey(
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
});

export type OverrideStageConditionInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly pipelineExecutionId: string;
  readonly conditionType: ConditionType;
};

export const OverrideStageConditionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  pipelineExecutionId: Schema.String.check(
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
  conditionType: ConditionType,
});

export type ConcurrentPipelineExecutionsLimitExceededException = {
  readonly message?: string;
};

export const ConcurrentPipelineExecutionsLimitExceededException = Schema.Struct(
  {
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
  },
);

export type ConditionNotOverridableException = { readonly message?: string };

export const ConditionNotOverridableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NotLatestPipelineExecutionException = { readonly message?: string };

export const NotLatestPipelineExecutionException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PollForJobsInput = {
  readonly actionTypeId: ActionTypeId;
  readonly maxBatchSize?: number;
  readonly queryParam?: QueryParamMap;
};

export const PollForJobsInput = Schema.Struct({
  actionTypeId: ActionTypeId,
  maxBatchSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  queryParam: Schema.optionalKey(QueryParamMap),
});

export type PollForJobsOutput = {
  readonly jobs?: globalThis.ReadonlyArray<Job>;
};

export const PollForJobsOutput = Schema.Struct({
  jobs: Schema.optionalKey(Schema.Array(Job)),
});

export type PollForThirdPartyJobsInput = {
  readonly actionTypeId: ActionTypeId;
  readonly maxBatchSize?: number;
};

export const PollForThirdPartyJobsInput = Schema.Struct({
  actionTypeId: ActionTypeId,
  maxBatchSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type PollForThirdPartyJobsOutput = {
  readonly jobs?: globalThis.ReadonlyArray<ThirdPartyJob>;
};

export const PollForThirdPartyJobsOutput = Schema.Struct({
  jobs: Schema.optionalKey(Schema.Array(ThirdPartyJob)),
});

export type PutActionRevisionInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly actionName: string;
  readonly actionRevision: ActionRevision;
};

export const PutActionRevisionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  actionName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  actionRevision: ActionRevision,
});

export type PutActionRevisionOutput = {
  readonly newRevision?: boolean;
  readonly pipelineExecutionId?: string;
};

export const PutActionRevisionOutput = Schema.Struct({
  newRevision: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  pipelineExecutionId: Schema.optionalKey(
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
});

export type ActionNotFoundException = { readonly message?: string };

export const ActionNotFoundException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PutApprovalResultInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly actionName: string;
  readonly result: ApprovalResult;
  readonly token: string;
};

export const PutApprovalResultInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  actionName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  result: ApprovalResult,
  token: Schema.String.check(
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

export type PutApprovalResultOutput = { readonly approvedAt?: number };

export const PutApprovalResultOutput = Schema.Struct({
  approvedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ApprovalAlreadyCompletedException = { readonly message?: string };

export const ApprovalAlreadyCompletedException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidApprovalTokenException = { readonly message?: string };

export const InvalidApprovalTokenException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PutJobFailureResultInput = {
  readonly jobId: string;
  readonly failureDetails: FailureDetails;
};

export const PutJobFailureResultInput = Schema.Struct({
  jobId: Schema.String.check(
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
  failureDetails: FailureDetails,
});

export type InvalidJobStateException = { readonly message?: string };

export const InvalidJobStateException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PutJobSuccessResultInput = {
  readonly jobId: string;
  readonly currentRevision?: CurrentRevision;
  readonly continuationToken?: string;
  readonly executionDetails?: ExecutionDetails;
  readonly outputVariables?: OutputVariablesMap;
};

export const PutJobSuccessResultInput = Schema.Struct({
  jobId: Schema.String.check(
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
  currentRevision: Schema.optionalKey(CurrentRevision),
  continuationToken: Schema.optionalKey(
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
  executionDetails: Schema.optionalKey(ExecutionDetails),
  outputVariables: Schema.optionalKey(OutputVariablesMap),
});

export type OutputVariablesSizeExceededException = {
  readonly message?: string;
};

export const OutputVariablesSizeExceededException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PutThirdPartyJobFailureResultInput = {
  readonly jobId: string;
  readonly clientToken: string;
  readonly failureDetails: FailureDetails;
};

export const PutThirdPartyJobFailureResultInput = Schema.Struct({
  jobId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  clientToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  failureDetails: FailureDetails,
});

export type PutThirdPartyJobSuccessResultInput = {
  readonly jobId: string;
  readonly clientToken: string;
  readonly currentRevision?: CurrentRevision;
  readonly continuationToken?: string;
  readonly executionDetails?: ExecutionDetails;
};

export const PutThirdPartyJobSuccessResultInput = Schema.Struct({
  jobId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  clientToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  currentRevision: Schema.optionalKey(CurrentRevision),
  continuationToken: Schema.optionalKey(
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
  executionDetails: Schema.optionalKey(ExecutionDetails),
});

export type PutWebhookInput = {
  readonly webhook: WebhookDefinition;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutWebhookInput = Schema.Struct({
  webhook: WebhookDefinition,
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PutWebhookOutput = { readonly webhook?: ListWebhookItem };

export const PutWebhookOutput = Schema.Struct({
  webhook: Schema.optionalKey(ListWebhookItem),
});

export type InvalidWebhookAuthenticationParametersException = {
  readonly message?: string;
};

export const InvalidWebhookAuthenticationParametersException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type InvalidWebhookFilterPatternException = {
  readonly message?: string;
};

export const InvalidWebhookFilterPatternException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type RegisterWebhookWithThirdPartyInput = {
  readonly webhookName?: string;
};

export const RegisterWebhookWithThirdPartyInput = Schema.Struct({
  webhookName: Schema.optionalKey(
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
          new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
        }),
      ),
  ),
});

export type RetryStageExecutionInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly pipelineExecutionId: string;
  readonly retryMode: StageRetryMode;
};

export const RetryStageExecutionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  pipelineExecutionId: Schema.String.check(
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
  retryMode: StageRetryMode,
});

export type RetryStageExecutionOutput = {
  readonly pipelineExecutionId?: string;
};

export const RetryStageExecutionOutput = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
});

export type StageNotRetryableException = { readonly message?: string };

export const StageNotRetryableException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type RollbackStageInput = {
  readonly pipelineName: string;
  readonly stageName: string;
  readonly targetPipelineExecutionId: string;
};

export const RollbackStageInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  stageName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  targetPipelineExecutionId: Schema.String.check(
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

export type RollbackStageOutput = { readonly pipelineExecutionId: string };

export const RollbackStageOutput = Schema.Struct({
  pipelineExecutionId: Schema.String.check(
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

export type PipelineExecutionOutdatedException = { readonly message?: string };

export const PipelineExecutionOutdatedException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type UnableToRollbackStageException = { readonly message?: string };

export const UnableToRollbackStageException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartPipelineExecutionInput = {
  readonly name: string;
  readonly variables?: globalThis.ReadonlyArray<PipelineVariable>;
  readonly clientRequestToken?: string;
  readonly sourceRevisions?: globalThis.ReadonlyArray<SourceRevisionOverride>;
};

export const StartPipelineExecutionInput = Schema.Struct({
  name: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  variables: Schema.optionalKey(
    Schema.Array(PipelineVariable)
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
  clientRequestToken: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]+$",
        }),
      ),
  ),
  sourceRevisions: Schema.optionalKey(
    Schema.Array(SourceRevisionOverride)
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

export type StartPipelineExecutionOutput = {
  readonly pipelineExecutionId?: string;
};

export const StartPipelineExecutionOutput = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
});

export type StopPipelineExecutionInput = {
  readonly pipelineName: string;
  readonly pipelineExecutionId: string;
  readonly abandon?: boolean;
  readonly reason?: string;
};

export const StopPipelineExecutionInput = Schema.Struct({
  pipelineName: Schema.String.check(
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
        new globalThis.RegExp("^[A-Za-z0-9.@\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9.@\\-_]+$",
      }),
    ),
  pipelineExecutionId: Schema.String.check(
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
  abandon: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    ),
  ),
});

export type StopPipelineExecutionOutput = {
  readonly pipelineExecutionId?: string;
};

export const StopPipelineExecutionOutput = Schema.Struct({
  pipelineExecutionId: Schema.optionalKey(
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
});

export type DuplicatedStopRequestException = { readonly message?: string };

export const DuplicatedStopRequestException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type PipelineExecutionNotStoppableException = {
  readonly message?: string;
};

export const PipelineExecutionNotStoppableException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type TagResourceInput = {
  readonly resourceArn: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
    }),
  ),
  tags: Schema.Array(Tag),
});

export type UntagResourceInput = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-[\\w]+)*:codepipeline:.+:[0-9]{12}:.+$",
    }),
  ),
  tagKeys: Schema.Array(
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
});

export type UpdateActionTypeInput = {
  readonly actionType: ActionTypeDeclaration;
};

export const UpdateActionTypeInput = Schema.Struct({
  actionType: ActionTypeDeclaration,
});

export type RequestFailedException = { readonly message?: string };

export const RequestFailedException = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ),
});

export type UpdatePipelineInput = { readonly pipeline: PipelineDeclaration };

export const UpdatePipelineInput = Schema.Struct({
  pipeline: PipelineDeclaration,
});

export type UpdatePipelineOutput = { readonly pipeline?: PipelineDeclaration };

export const UpdatePipelineOutput = Schema.Struct({
  pipeline: Schema.optionalKey(PipelineDeclaration),
});
