// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type FilterNameStringType =
  | "description"
  | "name"
  | "tag-key"
  | "tag-value"
  | "primary-region"
  | "owning-service"
  | "all";

export const FilterNameStringType = Schema.Literals([
  "description",
  "name",
  "tag-key",
  "tag-value",
  "primary-region",
  "owning-service",
  "all",
]).annotate({ identifier: "FilterNameStringType" });

export type Filter = {
  readonly Key?: FilterNameStringType;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Key: Schema.optionalKey(FilterNameStringType),
  Values: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^!?[a-zA-Z0-9 :_@\\/\\+=\\.\\-!]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^!?[a-zA-Z0-9 :_@\\/\\+=\\.\\-!]*$",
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
}).annotate({ identifier: "Filter" });

export type SecretValueEntry = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
  readonly SecretBinary?: string;
  readonly SecretString?: string;
  readonly VersionStages?: globalThis.ReadonlyArray<string>;
  readonly CreatedDate?: number;
};

export const SecretValueEntry = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SecretBinary: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  VersionStages: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SecretValueEntry" });

export type APIErrorType = {
  readonly SecretId?: string;
  readonly ErrorCode?: string;
  readonly Message?: string;
};

export const APIErrorType = Schema.Struct({
  SecretId: Schema.optionalKey(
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
  ErrorCode: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "APIErrorType" });

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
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
  Value: Schema.optionalKey(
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
}).annotate({ identifier: "Tag" });

export type ReplicaRegionType = {
  readonly Region?: string;
  readonly KmsKeyId?: string;
};

export const ReplicaRegionType = Schema.Struct({
  Region: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-)+\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-)+\\d+$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ReplicaRegionType" });

export type StatusType = "InSync" | "Failed" | "InProgress";

export const StatusType = Schema.Literals([
  "InSync",
  "Failed",
  "InProgress",
]).annotate({ identifier: "StatusType" });

export type ReplicationStatusType = {
  readonly Region?: string;
  readonly KmsKeyId?: string;
  readonly Status?: StatusType;
  readonly StatusMessage?: string;
  readonly LastAccessedDate?: number;
};

export const ReplicationStatusType = Schema.Struct({
  Region: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-)+\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-)+\\d+$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(StatusType),
  StatusMessage: Schema.optionalKey(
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
  LastAccessedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ReplicationStatusType" });

export type RotationRulesType = {
  readonly AutomaticallyAfterDays?: number;
  readonly Duration?: string;
  readonly ScheduleExpression?: string;
};

export const RotationRulesType = Schema.Struct({
  AutomaticallyAfterDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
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
  Duration: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(3).annotate({
          expected: "a string with at most 3 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]+h$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+h$",
        }),
      ),
  ),
  ScheduleExpression: Schema.optionalKey(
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
          new globalThis.RegExp("^[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+$",
        }),
      ),
  ),
}).annotate({ identifier: "RotationRulesType" });

export type ExternalSecretRotationMetadataItem = {
  readonly Key?: string;
  readonly Value?: string;
};

export const ExternalSecretRotationMetadataItem = Schema.Struct({
  Key: Schema.optionalKey(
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
  Value: Schema.optionalKey(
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
}).annotate({ identifier: "ExternalSecretRotationMetadataItem" });

export type SecretVersionsToStagesMapType = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const SecretVersionsToStagesMapType = Schema.Record(
  Schema.String,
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
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "SecretVersionsToStagesMapType",
  }),
);

export type SecretVersionsListEntry = {
  readonly VersionId?: string;
  readonly VersionStages?: globalThis.ReadonlyArray<string>;
  readonly LastAccessedDate?: number;
  readonly CreatedDate?: number;
  readonly KmsKeyIds?: globalThis.ReadonlyArray<string>;
};

export const SecretVersionsListEntry = Schema.Struct({
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  VersionStages: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  LastAccessedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  KmsKeyIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "SecretVersionsListEntry" });

export type SortOrderType = "asc" | "desc";

export const SortOrderType = Schema.Literals(["asc", "desc"]).annotate({
  identifier: "SortOrderType",
});

export type SortByType =
  | "created-date"
  | "last-accessed-date"
  | "last-changed-date"
  | "name";

export const SortByType = Schema.Literals([
  "created-date",
  "last-accessed-date",
  "last-changed-date",
  "name",
]).annotate({ identifier: "SortByType" });

export type SecretListEntry = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly Type?: string;
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly RotationEnabled?: boolean;
  readonly RotationLambdaARN?: string;
  readonly RotationRules?: RotationRulesType;
  readonly ExternalSecretRotationMetadata?: globalThis.ReadonlyArray<ExternalSecretRotationMetadataItem>;
  readonly ExternalSecretRotationRoleArn?: string;
  readonly LastRotatedDate?: number;
  readonly LastChangedDate?: number;
  readonly LastAccessedDate?: number;
  readonly DeletedDate?: number;
  readonly NextRotationDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly SecretVersionsToStages?: SecretVersionsToStagesMapType;
  readonly OwningService?: string;
  readonly CreatedDate?: number;
  readonly PrimaryRegion?: string;
};

export const SecretListEntry = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  Type: Schema.optionalKey(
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
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationEnabled: Schema.optionalKey(Schema.Boolean),
  RotationLambdaARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationRules: Schema.optionalKey(RotationRulesType),
  ExternalSecretRotationMetadata: Schema.optionalKey(
    Schema.Array(ExternalSecretRotationMetadataItem),
  ),
  ExternalSecretRotationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  LastRotatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastChangedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAccessedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DeletedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NextRotationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  SecretVersionsToStages: Schema.optionalKey(SecretVersionsToStagesMapType),
  OwningService: Schema.optionalKey(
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
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PrimaryRegion: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-)+\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-)+\\d+$",
        }),
      ),
  ),
}).annotate({ identifier: "SecretListEntry" });

export type ValidationErrorsEntry = {
  readonly CheckName?: string;
  readonly ErrorMessage?: string;
};

export const ValidationErrorsEntry = Schema.Struct({
  CheckName: Schema.optionalKey(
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
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ValidationErrorsEntry" });

export type BatchGetSecretValueRequest = {
  readonly SecretIdList?: globalThis.ReadonlyArray<string>;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const BatchGetSecretValueRequest = Schema.Struct({
  SecretIdList: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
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
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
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
});

export type BatchGetSecretValueResponse = {
  readonly SecretValues?: globalThis.ReadonlyArray<SecretValueEntry>;
  readonly NextToken?: string;
  readonly Errors?: globalThis.ReadonlyArray<APIErrorType>;
};

export const BatchGetSecretValueResponse = Schema.Struct({
  SecretValues: Schema.optionalKey(Schema.Array(SecretValueEntry)),
  NextToken: Schema.optionalKey(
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
  Errors: Schema.optionalKey(Schema.Array(APIErrorType)),
});

export type DecryptionFailure = { readonly Message?: string };

export const DecryptionFailure = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidNextTokenException = { readonly Message?: string };

export const InvalidNextTokenException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidParameterException = { readonly Message?: string };

export const InvalidParameterException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidRequestException = { readonly Message?: string };

export const InvalidRequestException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InternalServiceError = { readonly Message?: string };

export const InternalServiceError = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CancelRotateSecretRequest = { readonly SecretId: string };

export const CancelRotateSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type CancelRotateSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
};

export const CancelRotateSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type CreateSecretRequest = {
  readonly Name: string;
  readonly ClientRequestToken?: string;
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly SecretBinary?: string;
  readonly SecretString?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AddReplicaRegions?: globalThis.ReadonlyArray<ReplicaRegionType>;
  readonly ForceOverwriteReplicaSecret?: boolean;
  readonly Type?: string;
};

export const CreateSecretRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SecretBinary: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AddReplicaRegions: Schema.optionalKey(
    Schema.Array(ReplicaRegionType).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ForceOverwriteReplicaSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Type: Schema.optionalKey(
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
});

export type CreateSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
  readonly ReplicationStatus?: globalThis.ReadonlyArray<ReplicationStatusType>;
};

export const CreateSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
});

export type EncryptionFailure = { readonly Message?: string };

export const EncryptionFailure = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly Message?: string };

export const LimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type MalformedPolicyDocumentException = { readonly Message?: string };

export const MalformedPolicyDocumentException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PreconditionNotMetException = { readonly Message?: string };

export const PreconditionNotMetException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceExistsException = { readonly Message?: string };

export const ResourceExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteResourcePolicyRequest = { readonly SecretId: string };

export const DeleteResourcePolicyRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DeleteResourcePolicyResponse = {
  readonly ARN?: string;
  readonly Name?: string;
};

export const DeleteResourcePolicyResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
});

export type DeleteSecretRequest = {
  readonly SecretId: string;
  readonly RecoveryWindowInDays?: number;
  readonly ForceDeleteWithoutRecovery?: boolean;
};

export const DeleteSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  RecoveryWindowInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ForceDeleteWithoutRecovery: Schema.optionalKey(Schema.Boolean),
});

export type DeleteSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly DeletionDate?: number;
};

export const DeleteSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  DeletionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeSecretRequest = { readonly SecretId: string };

export const DescribeSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DescribeSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly Type?: string;
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly RotationEnabled?: boolean;
  readonly RotationLambdaARN?: string;
  readonly RotationRules?: RotationRulesType;
  readonly ExternalSecretRotationMetadata?: globalThis.ReadonlyArray<ExternalSecretRotationMetadataItem>;
  readonly ExternalSecretRotationRoleArn?: string;
  readonly LastRotatedDate?: number;
  readonly LastChangedDate?: number;
  readonly LastAccessedDate?: number;
  readonly DeletedDate?: number;
  readonly NextRotationDate?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly VersionIdsToStages?: SecretVersionsToStagesMapType;
  readonly OwningService?: string;
  readonly CreatedDate?: number;
  readonly PrimaryRegion?: string;
  readonly ReplicationStatus?: globalThis.ReadonlyArray<ReplicationStatusType>;
};

export const DescribeSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  Type: Schema.optionalKey(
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
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationEnabled: Schema.optionalKey(Schema.Boolean),
  RotationLambdaARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationRules: Schema.optionalKey(RotationRulesType),
  ExternalSecretRotationMetadata: Schema.optionalKey(
    Schema.Array(ExternalSecretRotationMetadataItem),
  ),
  ExternalSecretRotationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  LastRotatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastChangedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAccessedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DeletedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NextRotationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  VersionIdsToStages: Schema.optionalKey(SecretVersionsToStagesMapType),
  OwningService: Schema.optionalKey(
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
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  PrimaryRegion: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-)+\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-)+\\d+$",
        }),
      ),
  ),
  ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
});

export type GetRandomPasswordRequest = {
  readonly PasswordLength?: number;
  readonly ExcludeCharacters?: string;
  readonly ExcludeNumbers?: boolean;
  readonly ExcludePunctuation?: boolean;
  readonly ExcludeUppercase?: boolean;
  readonly ExcludeLowercase?: boolean;
  readonly IncludeSpace?: boolean;
  readonly RequireEachIncludedType?: boolean;
};

export const GetRandomPasswordRequest = Schema.Struct({
  PasswordLength: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
  ),
  ExcludeCharacters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  ExcludeNumbers: Schema.optionalKey(Schema.Boolean),
  ExcludePunctuation: Schema.optionalKey(Schema.Boolean),
  ExcludeUppercase: Schema.optionalKey(Schema.Boolean),
  ExcludeLowercase: Schema.optionalKey(Schema.Boolean),
  IncludeSpace: Schema.optionalKey(Schema.Boolean),
  RequireEachIncludedType: Schema.optionalKey(Schema.Boolean),
});

export type GetRandomPasswordResponse = { readonly RandomPassword?: string };

export const GetRandomPasswordResponse = Schema.Struct({
  RandomPassword: Schema.optionalKey(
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
});

export type GetResourcePolicyRequest = { readonly SecretId: string };

export const GetResourcePolicyRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetResourcePolicyResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly ResourcePolicy?: string;
};

export const GetResourcePolicyResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  ResourcePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(20480).annotate({
        expected: "a string with at most 20480 code points",
      }),
    ),
  ),
});

export type GetSecretValueRequest = {
  readonly SecretId: string;
  readonly VersionId?: string;
  readonly VersionStage?: string;
};

export const GetSecretValueRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  VersionStage: Schema.optionalKey(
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
});

export type GetSecretValueResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
  readonly SecretBinary?: string;
  readonly SecretString?: string;
  readonly VersionStages?: globalThis.ReadonlyArray<string>;
  readonly CreatedDate?: number;
};

export const GetSecretValueResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SecretBinary: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  VersionStages: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ListSecretVersionIdsRequest = {
  readonly SecretId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly IncludeDeprecated?: boolean;
};

export const ListSecretVersionIdsRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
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
  NextToken: Schema.optionalKey(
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
  IncludeDeprecated: Schema.optionalKey(Schema.Boolean),
});

export type ListSecretVersionIdsResponse = {
  readonly Versions?: globalThis.ReadonlyArray<SecretVersionsListEntry>;
  readonly NextToken?: string;
  readonly ARN?: string;
  readonly Name?: string;
};

export const ListSecretVersionIdsResponse = Schema.Struct({
  Versions: Schema.optionalKey(Schema.Array(SecretVersionsListEntry)),
  NextToken: Schema.optionalKey(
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
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
});

export type ListSecretsRequest = {
  readonly IncludePlannedDeletion?: boolean;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly SortOrder?: SortOrderType;
  readonly SortBy?: SortByType;
};

export const ListSecretsRequest = Schema.Struct({
  IncludePlannedDeletion: Schema.optionalKey(Schema.Boolean),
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
  NextToken: Schema.optionalKey(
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
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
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
  SortOrder: Schema.optionalKey(SortOrderType),
  SortBy: Schema.optionalKey(SortByType),
});

export type ListSecretsResponse = {
  readonly SecretList?: globalThis.ReadonlyArray<SecretListEntry>;
  readonly NextToken?: string;
};

export const ListSecretsResponse = Schema.Struct({
  SecretList: Schema.optionalKey(Schema.Array(SecretListEntry)),
  NextToken: Schema.optionalKey(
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
});

export type PutResourcePolicyRequest = {
  readonly SecretId: string;
  readonly ResourcePolicy: string;
  readonly BlockPublicPolicy?: boolean;
};

export const PutResourcePolicyRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ResourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
  BlockPublicPolicy: Schema.optionalKey(Schema.Boolean),
});

export type PutResourcePolicyResponse = {
  readonly ARN?: string;
  readonly Name?: string;
};

export const PutResourcePolicyResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
});

export type PublicPolicyException = { readonly Message?: string };

export const PublicPolicyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutSecretValueRequest = {
  readonly SecretId: string;
  readonly ClientRequestToken?: string;
  readonly SecretBinary?: string;
  readonly SecretString?: string;
  readonly VersionStages?: globalThis.ReadonlyArray<string>;
  readonly RotationToken?: string;
};

export const PutSecretValueRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SecretBinary: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  VersionStages: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  RotationToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
        }),
      ),
  ),
});

export type PutSecretValueResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
  readonly VersionStages?: globalThis.ReadonlyArray<string>;
};

export const PutSecretValueResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  VersionStages: Schema.optionalKey(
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
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type RemoveRegionsFromReplicationRequest = {
  readonly SecretId: string;
  readonly RemoveReplicaRegions: globalThis.ReadonlyArray<string>;
};

export const RemoveRegionsFromReplicationRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  RemoveReplicaRegions: Schema.Array(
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
          new globalThis.RegExp("^([a-z]+-)+\\d+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-)+\\d+$",
        }),
      ),
  ).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type RemoveRegionsFromReplicationResponse = {
  readonly ARN?: string;
  readonly ReplicationStatus?: globalThis.ReadonlyArray<ReplicationStatusType>;
};

export const RemoveRegionsFromReplicationResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
});

export type ReplicateSecretToRegionsRequest = {
  readonly SecretId: string;
  readonly AddReplicaRegions: globalThis.ReadonlyArray<ReplicaRegionType>;
  readonly ForceOverwriteReplicaSecret?: boolean;
};

export const ReplicateSecretToRegionsRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  AddReplicaRegions: Schema.Array(ReplicaRegionType).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  ForceOverwriteReplicaSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type ReplicateSecretToRegionsResponse = {
  readonly ARN?: string;
  readonly ReplicationStatus?: globalThis.ReadonlyArray<ReplicationStatusType>;
};

export const ReplicateSecretToRegionsResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
});

export type RestoreSecretRequest = { readonly SecretId: string };

export const RestoreSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type RestoreSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
};

export const RestoreSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
});

export type RotateSecretRequest = {
  readonly SecretId: string;
  readonly ClientRequestToken?: string;
  readonly RotationLambdaARN?: string;
  readonly RotationRules?: RotationRulesType;
  readonly ExternalSecretRotationMetadata?: globalThis.ReadonlyArray<ExternalSecretRotationMetadataItem>;
  readonly ExternalSecretRotationRoleArn?: string;
  readonly RotateImmediately?: boolean;
};

export const RotateSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  RotationLambdaARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotationRules: Schema.optionalKey(RotationRulesType),
  ExternalSecretRotationMetadata: Schema.optionalKey(
    Schema.Array(ExternalSecretRotationMetadataItem),
  ),
  ExternalSecretRotationRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RotateImmediately: Schema.optionalKey(Schema.Boolean),
});

export type RotateSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
};

export const RotateSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type StopReplicationToReplicaRequest = { readonly SecretId: string };

export const StopReplicationToReplicaRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type StopReplicationToReplicaResponse = { readonly ARN?: string };

export const StopReplicationToReplicaResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type TagResourceRequest = {
  readonly SecretId: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type UntagResourceRequest = {
  readonly SecretId: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  TagKeys: Schema.Array(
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

export type UpdateSecretRequest = {
  readonly SecretId: string;
  readonly ClientRequestToken?: string;
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly SecretBinary?: string;
  readonly SecretString?: string;
  readonly Type?: string;
};

export const UpdateSecretRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  SecretBinary: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(65536).annotate({
          expected: "a string with at most 65536 code points",
        }),
      ),
  ),
  Type: Schema.optionalKey(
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
});

export type UpdateSecretResponse = {
  readonly ARN?: string;
  readonly Name?: string;
  readonly VersionId?: string;
};

export const UpdateSecretResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
  VersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type UpdateSecretVersionStageRequest = {
  readonly SecretId: string;
  readonly VersionStage: string;
  readonly RemoveFromVersionId?: string;
  readonly MoveToVersionId?: string;
};

export const UpdateSecretVersionStageRequest = Schema.Struct({
  SecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  VersionStage: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  RemoveFromVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  MoveToVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type UpdateSecretVersionStageResponse = {
  readonly ARN?: string;
  readonly Name?: string;
};

export const UpdateSecretVersionStageResponse = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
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
});

export type ValidateResourcePolicyRequest = {
  readonly SecretId?: string;
  readonly ResourcePolicy: string;
};

export const ValidateResourcePolicyRequest = Schema.Struct({
  SecretId: Schema.optionalKey(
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
  ResourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
});

export type ValidateResourcePolicyResponse = {
  readonly PolicyValidationPassed?: boolean;
  readonly ValidationErrors?: globalThis.ReadonlyArray<ValidationErrorsEntry>;
};

export const ValidateResourcePolicyResponse = Schema.Struct({
  PolicyValidationPassed: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  ValidationErrors: Schema.optionalKey(Schema.Array(ValidationErrorsEntry)),
});
