// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov):iam::[a-z0-9-]+:role\\/(.+)$",
      "u",
    ),
  ),
);

export const GetSearchJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchJobIdentifier: Schema_String,
  }),
);

export type GetSearchJobInput = {
  readonly SearchJobIdentifier: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const GetSearchResultExportJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExportJobIdentifier: Schema_String,
    }),
);

export type GetSearchResultExportJobInput = {
  readonly ExportJobIdentifier: typeof Schema_String.Type;
};

export const ListSearchJobBackupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchJobIdentifier: Schema_String,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1000 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListSearchJobBackupsInput = {
  readonly SearchJobIdentifier: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListSearchJobResultsInput = ListSearchJobBackupsInput;

export type ListSearchJobResultsInput = {
  readonly SearchJobIdentifier: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly quotaCode: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
};

export const StartSearchJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SearchJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SearchJobIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type StartSearchJobResponseContent = {
  readonly SearchJobArn?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly SearchJobIdentifier?: typeof Schema_String.Type;
};

export const ConflictException = ResourceNotFoundException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const StartSearchResultExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExportJobIdentifier: Schema_String,
    }),
  );

export type StartSearchResultExportJobResponseContent = {
  readonly ExportJobArn?: typeof Schema_String.Type;
  readonly ExportJobIdentifier: typeof Schema_String.Type;
};

export const StopSearchJobInput = GetSearchJobInput;

export type StopSearchJobInput = {
  readonly SearchJobIdentifier: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const SearchScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalRecoveryPointsToScanCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalItemsToScanCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SearchScopeSummary" }),
);

export type SearchScopeSummary = {
  readonly TotalRecoveryPointsToScanCount?: typeof Schema_Number.Type;
  readonly TotalItemsToScanCount?: typeof Schema_Number.Type;
};

export const CurrentSearchProgress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecoveryPointsScannedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ItemsScannedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ItemsMatchedCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CurrentSearchProgress" }),
);

export type CurrentSearchProgress = {
  readonly RecoveryPointsScannedCount?: typeof Schema_Number.Type;
  readonly ItemsScannedCount?: typeof Schema_Number.Type;
  readonly ItemsMatchedCount?: typeof Schema_Number.Type;
};

export const SearchJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchJobState" }),
);

export type SearchJobState = typeof Schema_String.Type;

export const ExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportJobStatus" }),
);

export type ExportJobStatus = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const BackupCreationTimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BackupCreationTimeFilter" }),
);

export type BackupCreationTimeFilter = {
  readonly CreatedAfter?: typeof Schema_Number.Type;
  readonly CreatedBefore?: typeof Schema_Number.Type;
};

export const S3ExportSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationBucket: Schema_String,
    DestinationPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "S3ExportSpecification" }),
);

export type S3ExportSpecification = {
  readonly DestinationBucket: typeof Schema_String.Type;
  readonly DestinationPrefix?: typeof Schema_String.Type;
};

export const S3ResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SourceResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    BackupVaultName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ObjectKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ObjectSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ETag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VersionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3ResultItem" }),
);

export type S3ResultItem = {
  readonly BackupResourceArn?: typeof Schema_String.Type;
  readonly SourceResourceArn?: typeof Schema_String.Type;
  readonly BackupVaultName?: typeof Schema_String.Type;
  readonly ObjectKey?: typeof Schema_String.Type;
  readonly ObjectSize?: typeof Schema_Number.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly ETag?: typeof Schema_String.Type;
  readonly VersionId?: typeof Schema_String.Type;
};

export const EBSResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SourceResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    BackupVaultName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FileSystemIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FilePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    FileSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EBSResultItem" }),
);

export type EBSResultItem = {
  readonly BackupResourceArn?: typeof Schema_String.Type;
  readonly SourceResourceArn?: typeof Schema_String.Type;
  readonly BackupVaultName?: typeof Schema_String.Type;
  readonly FileSystemIdentifier?: typeof Schema_String.Type;
  readonly FilePath?: typeof Schema_String.Type;
  readonly FileSize?: typeof Schema_Number.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const StringCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String,
    Operator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<StringConditionOperator> => StringConditionOperator,
        ).annotate({ default: "EQUALS_TO" }),
      ),
    ),
  }).annotate({ identifier: "StringCondition" }),
);

export type StringCondition = {
  readonly Value: typeof Schema_String.Type;
  readonly Operator?: StringConditionOperator;
};

export const LongCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.check(Schema_isFinite()),
    Operator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<LongConditionOperator> => LongConditionOperator,
        ).annotate({ default: "EQUALS_TO" }),
      ),
    ),
  }).annotate({ identifier: "LongCondition" }),
);

export type LongCondition = {
  readonly Value: typeof Schema_Number.Type;
  readonly Operator?: LongConditionOperator;
};

export const TimeCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Operator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<TimeConditionOperator> => TimeConditionOperator,
        ).annotate({ default: "EQUALS_TO" }),
      ),
    ),
  }).annotate({ identifier: "TimeCondition" }),
);

export type TimeCondition = {
  readonly Value: typeof Schema_Number.Type;
  readonly Operator?: TimeConditionOperator;
};

export const StringConditionOperator: Schema_Codec<StringConditionOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "StringConditionOperator" }),
  );

export type StringConditionOperator = typeof Schema_String.Type;

export const LongConditionOperator: Schema_Codec<LongConditionOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "LongConditionOperator" }),
  );

export type LongConditionOperator = typeof Schema_String.Type;

export const TimeConditionOperator: Schema_Codec<TimeConditionOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TimeConditionOperator" }),
  );

export type TimeConditionOperator = typeof Schema_String.Type;

export const ListSearchJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByStatus: Schema_optionalKey(optionalRestJsonMember(SearchJobState)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1000 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListSearchJobsInput = {
  readonly ByStatus?: SearchJobState;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const SearchJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchJobIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SearchJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(SearchJobState)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SearchScopeSummary: Schema_optionalKey(
      optionalRestJsonMember(SearchScopeSummary),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SearchJobSummary" }),
);

export type SearchJobSummary = {
  readonly SearchJobIdentifier?: typeof Schema_String.Type;
  readonly SearchJobArn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: SearchJobState;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly CompletionTime?: typeof Schema_Number.Type;
  readonly SearchScopeSummary?: SearchScopeSummary;
  readonly StatusMessage?: typeof Schema_String.Type;
};

export const ListSearchResultExportJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(ExportJobStatus)),
      SearchJobIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 1000 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListSearchResultExportJobsInput = {
  readonly Status?: ExportJobStatus;
  readonly SearchJobIdentifier?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportJobIdentifier: Schema_String,
    ExportJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(ExportJobStatus)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SearchJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExportJobSummary" }),
);

export type ExportJobSummary = {
  readonly ExportJobIdentifier: typeof Schema_String.Type;
  readonly ExportJobArn?: typeof Schema_String.Type;
  readonly Status?: ExportJobStatus;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly CompletionTime?: typeof Schema_Number.Type;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly SearchJobArn?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly Tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly Tags: TagMap;
};

export const SearchJobBackupsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(SearchJobState)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    BackupResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SourceResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    IndexCreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    BackupCreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SearchJobBackupsResult" }),
);

export type SearchJobBackupsResult = {
  readonly Status?: SearchJobState;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly ResourceType?: ResourceType;
  readonly BackupResourceArn?: typeof Schema_String.Type;
  readonly SourceResourceArn?: typeof Schema_String.Type;
  readonly IndexCreationTime?: typeof Schema_Number.Type;
  readonly BackupCreationTime?: typeof Schema_Number.Type;
};

export const SearchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackupResourceTypes: Schema_Array(ResourceType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    BackupResourceCreationTime: Schema_optionalKey(
      optionalRestJsonMember(BackupCreationTimeFilter),
    ),
    SourceResourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    BackupResourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    BackupResourceTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "SearchScope" }),
);

export type SearchScope = {
  readonly BackupResourceTypes: ReadonlyArray<ResourceType>;
  readonly BackupResourceCreationTime?: BackupCreationTimeFilter;
  readonly SourceResourceArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BackupResourceArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BackupResourceTags?: TagMap;
};

export const ExportSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3ExportSpecification: S3ExportSpecification,
      }).annotate({ title: "s3ExportSpecification" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExportSpecification" }),
);

export type ExportSpecification = {
  readonly s3ExportSpecification: S3ExportSpecification;
};

export const ResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        S3ResultItem: S3ResultItem,
      }).annotate({ title: "S3ResultItem" }),
      Schema_Struct({
        EBSResultItem: EBSResultItem,
      }).annotate({ title: "EBSResultItem" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResultItem" }),
);

export type ResultItem =
  | {
      readonly S3ResultItem: S3ResultItem;
    }
  | {
      readonly EBSResultItem: EBSResultItem;
    };

export const S3ItemFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    Sizes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LongCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    CreationTimes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    VersionIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    ETags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "S3ItemFilter" }),
);

export type S3ItemFilter = {
  readonly ObjectKeys?: ReadonlyArray<StringCondition>;
  readonly Sizes?: ReadonlyArray<LongCondition>;
  readonly CreationTimes?: ReadonlyArray<TimeCondition>;
  readonly VersionIds?: ReadonlyArray<StringCondition>;
  readonly ETags?: ReadonlyArray<StringCondition>;
};

export const EBSItemFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilePaths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    Sizes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LongCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    CreationTimes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    LastModificationTimes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "EBSItemFilter" }),
);

export type EBSItemFilter = {
  readonly FilePaths?: ReadonlyArray<StringCondition>;
  readonly Sizes?: ReadonlyArray<LongCondition>;
  readonly CreationTimes?: ReadonlyArray<TimeCondition>;
  readonly LastModificationTimes?: ReadonlyArray<TimeCondition>;
};

export const ListSearchJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SearchJobs: Schema_Array(SearchJobSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSearchJobsResponseContent = {
  readonly SearchJobs: ReadonlyArray<SearchJobSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSearchResultExportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportJobs: Schema_Array(ExportJobSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSearchResultExportJobsResponseContent = {
  readonly ExportJobs: ReadonlyArray<ExportJobSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSearchJobBackupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(SearchJobBackupsResult),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSearchJobBackupsResponseContent = {
  readonly Results: ReadonlyArray<SearchJobBackupsResult>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetSearchResultExportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExportJobIdentifier: Schema_String,
      ExportJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(optionalRestJsonMember(ExportJobStatus)),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExportSpecification: Schema_optionalKey(
        optionalRestJsonMember(ExportSpecification),
      ),
      SearchJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSearchResultExportJobResponseContent = {
  readonly ExportJobIdentifier: typeof Schema_String.Type;
  readonly ExportJobArn?: typeof Schema_String.Type;
  readonly Status?: ExportJobStatus;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly CompletionTime?: typeof Schema_Number.Type;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly ExportSpecification?: ExportSpecification;
  readonly SearchJobArn?: typeof Schema_String.Type;
};

export const StartSearchResultExportJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SearchJobIdentifier: Schema_String,
      ExportSpecification: ExportSpecification,
      ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type StartSearchResultExportJobInput = {
  readonly SearchJobIdentifier: typeof Schema_String.Type;
  readonly ExportSpecification: ExportSpecification;
  readonly ClientToken?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly RoleArn?: typeof Schema_String.Type;
};

export const ListSearchJobResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_Array(ResultItem),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSearchJobResultsResponseContent = {
  readonly Results: ReadonlyArray<ResultItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ItemFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3ItemFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(S3ItemFilter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    EBSItemFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EBSItemFilter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "ItemFilters" }),
);

export type ItemFilters = {
  readonly S3ItemFilters?: ReadonlyArray<S3ItemFilter>;
  readonly EBSItemFilters?: ReadonlyArray<EBSItemFilter>;
};

export const GetSearchJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SearchScopeSummary: Schema_optionalKey(
        optionalRestJsonMember(SearchScopeSummary),
      ),
      CurrentSearchProgress: Schema_optionalKey(
        optionalRestJsonMember(CurrentSearchProgress),
      ),
      StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CompletionTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: SearchJobState,
      SearchScope: SearchScope,
      ItemFilters: ItemFilters,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SearchJobIdentifier: Schema_String,
      SearchJobArn: Schema_String,
    }),
);

export type GetSearchJobResponseContent = {
  readonly Name?: typeof Schema_String.Type;
  readonly SearchScopeSummary?: SearchScopeSummary;
  readonly CurrentSearchProgress?: CurrentSearchProgress;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
  readonly CompletionTime?: typeof Schema_Number.Type;
  readonly Status: SearchJobState;
  readonly SearchScope: SearchScope;
  readonly ItemFilters: ItemFilters;
  readonly CreationTime: typeof Schema_Number.Type;
  readonly SearchJobIdentifier: typeof Schema_String.Type;
  readonly SearchJobArn: typeof Schema_String.Type;
};

export const StartSearchJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    EncryptionKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SearchScope: SearchScope,
    ItemFilters: Schema_optionalKey(optionalRestJsonMember(ItemFilters)),
  }),
);

export type StartSearchJobInput = {
  readonly Tags?: TagMap;
  readonly Name?: typeof Schema_String.Type;
  readonly EncryptionKeyArn?: typeof Schema_String.Type;
  readonly ClientToken?: typeof Schema_String.Type;
  readonly SearchScope: SearchScope;
  readonly ItemFilters?: ItemFilters;
};
